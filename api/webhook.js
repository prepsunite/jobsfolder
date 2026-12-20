import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

function safeTimingEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'hex');
  const bufB = Buffer.from(b, 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export const config = {
  api: {
    bodyParser: false,
  },
};

async function getRawBody(readable) {
  const chunks = [];
  for await (const chunk of readable) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

const cleanEnv = (val) => (val ? String(val).trim().replace(/^["']|["']$/g, '').trim() : '');

const TERMINAL_REVOKED_STATES = new Set(['REVOKED', 'REFUNDED', 'DISPUTED', 'CHARGEBACK', 'CANCELLED']);

function isMissingRpcError(err) {
  if (!err) return false;
  const code = String(err.code || '');
  const msg = String(err.message || '');
  return code === '42883' || msg.includes('does not exist') || msg.includes('could not find the function');
}

export function resolveWebhookEventId(reqHeaders, rawBuffer, event) {
  const headerId = String(reqHeaders?.['x-razorpay-event-id'] || reqHeaders?.['X-Razorpay-Event-Id'] || '').trim();
  if (headerId) return headerId;
  if (event?.event_id) return String(event.event_id).trim();
  if (event?.id) return String(event.id).trim();
  // Deterministic content hash fallback (never random/timestamp so duplicate deliveries collide properly)
  return `sha256_${crypto.createHash('sha256').update(rawBuffer).digest('hex')}`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).send('Method not allowed');
  }

  try {
    const webhookSecret = cleanEnv(process.env.RAZORPAY_WEBHOOK_SECRET);
    const signature = req.headers['x-razorpay-signature'];

    if (!webhookSecret) {
      console.error('[api/webhook] RAZORPAY_WEBHOOK_SECRET is not configured.');
      return res.status(500).send('Webhook Secret Not Configured');
    }

    if (!signature) {
      return res.status(400).send('Missing webhook signature');
    }

    let rawBuffer;
    if (Buffer.isBuffer(req.body)) {
      rawBuffer = req.body;
    } else if (typeof req.body === 'string') {
      rawBuffer = Buffer.from(req.body, 'utf8');
    } else if (req.rawBody && Buffer.isBuffer(req.rawBody)) {
      rawBuffer = req.rawBody;
    } else {
      rawBuffer = await getRawBody(req);
    }

    // Mandatory constant-time HMAC SHA-256 verification
    const expectedSig = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawBuffer)
      .digest('hex');

    if (!safeTimingEqual(expectedSig, signature)) {
      console.warn('[api/webhook] Invalid webhook signature attempt');
      return res.status(400).send('Invalid webhook signature');
    }

    let event;
    try {
      event = JSON.parse(rawBuffer.toString('utf8'));
    } catch (parseErr) {
      console.error('[api/webhook] Failed to parse JSON event:', parseErr.message);
      return res.status(400).send('Invalid JSON payload');
    }

    const eventType = event?.event;
    const eventId = resolveWebhookEventId(req.headers, rawBuffer, event);

    // Initialize Supabase Admin Client
    const supabaseUrl = cleanEnv(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL);
    const supabaseServiceKey = cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY);

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('[api/webhook] Supabase service role credentials missing.');
      return res.status(500).send('Database credentials missing');
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    // 1. Webhook Deduplication & Idempotency Store [S07]
    let insertedDedupRow = false;
    const { error: dedupError } = await supabaseAdmin.from('webhook_events').insert([
      {
        event_id: eventId,
        event_type: eventType || 'unknown',
        payload: event,
        processed_at: new Date().toISOString(),
      },
    ]);

    if (dedupError) {
      if (dedupError.code === '23505' || dedupError.message?.includes('duplicate key')) {
        console.log(`[api/webhook] Duplicate event ${eventId} already processed. Returning 200 OK.`);
        return res.status(200).send('OK');
      }
      console.error('[api/webhook] Failed to record webhook event receipt:', dedupError.message);
      return res.status(500).send('Webhook receipt persistence failed');
    }
    insertedDedupRow = true;

    const releaseDedupForRetry = async () => {
      if (!insertedDedupRow) return;
      try {
        await supabaseAdmin.from('webhook_events').delete().eq('event_id', eventId);
      } catch {}
    };

    // 2. Process Events
    if (eventType === 'payment.captured') {
      const payment = event.payload?.payment?.entity;
      if (payment) {
        const orderId = payment.order_id;
        const paymentId = payment.id;
        // Prefer verified account email locked in order notes over Razorpay checkout billing/UPI email
        const userEmail = (payment.notes?.userEmail || payment.email || '').toLowerCase().trim();

        if (orderId && userEmail) {
          // Attempt authoritative fulfillment via RPC [P0-01, P1-02]
          const { error: rpcError } = await supabaseAdmin.rpc('fulfill_payment_order', {
            p_order_id: orderId,
            p_payment_id: paymentId,
            p_user_email: userEmail,
          });

          if (rpcError) {
            if (!isMissingRpcError(rpcError)) {
              // Business/security rejection from ledger RPC: NEVER fall back to weaker payment.notes!
              console.error('[api/webhook] fulfill_payment_order RPC rejected:', rpcError.message);
              await releaseDedupForRetry();
              return res.status(409).send('Order fulfillment rejected');
            }

            // Fallback strictly when RPC is not yet deployed: still verify authoritative payment_orders ledger
            const { data: orderRecord, error: orderFetchErr } = await supabaseAdmin
              .from('payment_orders')
              .select('*')
              .eq('order_id', orderId)
              .maybeSingle();

            if (orderFetchErr || !orderRecord) {
              console.error('[api/webhook] Authoritative payment_order not found:', orderId, orderFetchErr?.message);
              await releaseDedupForRetry();
              return res.status(500).send('Order ledger lookup failed');
            }

            if (TERMINAL_REVOKED_STATES.has(String(orderRecord.status || '').toUpperCase().trim())) {
              return res.status(200).send('OK');
            }

            const { data: existingTx } = await supabaseAdmin
              .from('transactions')
              .select('id, payment_id, status')
              .eq('payment_id', paymentId)
              .maybeSingle();

            if (existingTx) {
              console.log(`[api/webhook] Transaction ${paymentId} already recorded (${existingTx.status}). Skipping.`);
              return res.status(200).send('OK');
            }

            const normalizedItemType = String(orderRecord.item_type || '').toUpperCase().trim();
            const amount = Number(orderRecord.amount_inr || 0);
            const examId = orderRecord.exam_id || null;
            const ledgerEmail = String(orderRecord.user_email || userEmail).toLowerCase().trim();

            if (!normalizedItemType || !Number.isFinite(amount) || amount <= 0) {
              await releaseDedupForRetry();
              return res.status(400).send('Invalid order ledger metadata');
            }

            const { data: lockedOrder, error: orderUpErr } = await supabaseAdmin
              .from('payment_orders')
              .update({ status: 'PAID', payment_id: paymentId, updated_at: new Date().toISOString() })
              .eq('order_id', orderId)
              .not('status', 'in', '("REVOKED","REFUNDED","DISPUTED","CHARGEBACK","CANCELLED")')
              .select('order_id')
              .maybeSingle();

            if (orderUpErr || !lockedOrder) {
              await releaseDedupForRetry();
              return res.status(409).send('Order state transition rejected');
            }

            const { error: txErr } = await supabaseAdmin.from('transactions').upsert(
              [
                {
                  user_email: ledgerEmail,
                  payment_id: paymentId,
                  order_id: orderId,
                  amount,
                  currency: 'INR',
                  status: 'SUCCESS',
                  item_type: normalizedItemType,
                  exam_id: examId,
                },
              ],
              { onConflict: 'payment_id' }
            );
            if (txErr) {
              console.error('[api/webhook] Transaction upsert failed:', txErr.message);
              await releaseDedupForRetry();
              return res.status(500).send('Transaction write failed');
            }

            if ((normalizedItemType === 'SINGLE_PAPER' || normalizedItemType === 'SINGLE') && examId) {
              const paperExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
              const { error: paperErr } = await supabaseAdmin.from('user_paper_purchases').upsert(
                [
                  {
                    user_email: ledgerEmail,
                    exam_id: examId,
                    payment_id: paymentId,
                    amount_paid: amount,
                    expires_at: paperExpiresAt,
                  },
                ],
                { onConflict: 'payment_id' }
              );
              if (paperErr) {
                console.error('[api/webhook] Paper purchase upsert failed:', paperErr.message);
                await releaseDedupForRetry();
                return res.status(500).send('Paper entitlement write failed');
              }
            } else {
              let days = 30;
              let planName = 'MockFolder Pro (5 Mock Exams/mo)';
              if (normalizedItemType.startsWith('ULTRA')) {
                if (normalizedItemType.includes('6M')) {
                  days = 180;
                  planName = 'MockFolder Ultra 6-Month Pass (Unlimited)';
                } else if (normalizedItemType.includes('1Y') || normalizedItemType.includes('YEARLY')) {
                  days = 365;
                  planName = 'MockFolder Ultra 1-Year Pass (Unlimited)';
                } else {
                  days = 30;
                  planName = 'MockFolder Ultra (Unlimited)';
                }
              } else if (normalizedItemType.startsWith('PRO')) {
                if (normalizedItemType.includes('6M')) {
                  days = 180;
                  planName = 'MockFolder Pro 6-Month Pass (5 Mock Exams/mo)';
                } else if (normalizedItemType.includes('1Y') || normalizedItemType.includes('YEARLY')) {
                  days = 365;
                  planName = 'MockFolder Pro 1-Year Pass (5 Mock Exams/mo)';
                } else {
                  days = 30;
                  planName = 'MockFolder Pro (5 Mock Exams/mo)';
                }
              }

              // Atomic extension fallback
              let baseTime = Date.now();
              const { data: existingSub } = await supabaseAdmin
                .from('user_subscriptions')
                .select('expires_at')
                .eq('user_email', ledgerEmail)
                .eq('status', 'ACTIVE')
                .gt('expires_at', new Date().toISOString())
                .order('expires_at', { ascending: false })
                .limit(1)
                .maybeSingle();

              if (existingSub?.expires_at) {
                const expMs = new Date(existingSub.expires_at).getTime();
                if (expMs > baseTime) baseTime = expMs;
              }

              const expiresAt = new Date(baseTime + days * 24 * 60 * 60 * 1000).toISOString();
              const { error: subErr } = await supabaseAdmin.from('user_subscriptions').upsert(
                [
                  {
                    user_email: ledgerEmail,
                    plan_name: planName,
                    payment_id: paymentId,
                    status: 'ACTIVE',
                    expires_at: expiresAt,
                  },
                ],
                { onConflict: 'payment_id' }
              );
              if (subErr) {
                console.error('[api/webhook] Subscription upsert failed:', subErr.message);
                await releaseDedupForRetry();
                return res.status(500).send('Subscription write failed');
              }
            }
          } else {
            console.log(`[api/webhook] Successfully fulfilled order ${orderId} via RPC for ${userEmail}`);
          }
        }
      }
    } else if (eventType === 'refund.processed' || eventType === 'refund.created') {
      // 3. Handle Refunds [P1-03, S07]
      const refund = event.payload?.refund?.entity;
      const paymentId = refund?.payment_id || event.payload?.payment?.entity?.id;

      if (paymentId) {
        console.log(`[api/webhook] Processing refund for payment ${paymentId}`);
        const { error: revokeError } = await supabaseAdmin.rpc('revoke_payment_entitlement', {
          p_payment_id: paymentId,
          p_reason: 'REFUND_PROCESSED',
        });

        if (revokeError) {
          if (!isMissingRpcError(revokeError)) {
            console.error('[api/webhook] revoke_payment_entitlement RPC error:', revokeError.message);
            await releaseDedupForRetry();
            return res.status(500).send('Refund revocation failed');
          }
          // Fallback revocation: verify every update succeeds before returning 200 OK
          const nowIso = new Date().toISOString();
          const [{ error: sErr }, { error: pErr }, { error: tErr }, { error: oErr }] = await Promise.all([
            supabaseAdmin.from('user_subscriptions').update({ status: 'REVOKED', expires_at: nowIso }).eq('payment_id', paymentId),
            supabaseAdmin.from('user_paper_purchases').update({ expires_at: nowIso }).eq('payment_id', paymentId),
            supabaseAdmin.from('transactions').update({ status: 'REFUNDED' }).eq('payment_id', paymentId),
            supabaseAdmin.from('payment_orders').update({ status: 'REFUNDED', updated_at: nowIso }).eq('payment_id', paymentId),
          ]);
          if (sErr || pErr || tErr || oErr) {
            console.error('[api/webhook] Partial refund revocation failure:', { sErr, pErr, tErr, oErr });
            await releaseDedupForRetry();
            return res.status(500).send('Partial refund revocation failed');
          }
        }
      }
    } else if (eventType === 'payment.dispute.created' || eventType === 'dispute.created') {
      // 4. Handle Disputes / Chargebacks [P1-03, S07]
      const dispute = event.payload?.dispute?.entity;
      const paymentId = dispute?.payment_id;

      if (paymentId) {
        console.log(`[api/webhook] Processing dispute for payment ${paymentId}`);
        const { error: revokeError } = await supabaseAdmin.rpc('revoke_payment_entitlement', {
          p_payment_id: paymentId,
          p_reason: 'DISPUTE_FILED',
        });

        if (revokeError) {
          if (!isMissingRpcError(revokeError)) {
            console.error('[api/webhook] Dispute revoke RPC error:', revokeError.message);
            await releaseDedupForRetry();
            return res.status(500).send('Dispute revocation failed');
          }
          const nowIso = new Date().toISOString();
          const [{ error: sErr }, { error: pErr }, { error: tErr }, { error: oErr }] = await Promise.all([
            supabaseAdmin.from('user_subscriptions').update({ status: 'REVOKED', expires_at: nowIso }).eq('payment_id', paymentId),
            supabaseAdmin.from('user_paper_purchases').update({ expires_at: nowIso }).eq('payment_id', paymentId),
            supabaseAdmin.from('transactions').update({ status: 'DISPUTED' }).eq('payment_id', paymentId),
            supabaseAdmin.from('payment_orders').update({ status: 'DISPUTED', updated_at: nowIso }).eq('payment_id', paymentId),
          ]);
          if (sErr || pErr || tErr || oErr) {
            console.error('[api/webhook] Partial dispute revocation failure:', { sErr, pErr, tErr, oErr });
            await releaseDedupForRetry();
            return res.status(500).send('Partial dispute revocation failed');
          }
        }
      }
    }

    return res.status(200).send('OK');
  } catch (error) {
    console.error('[api/webhook] Error processing webhook:', error?.message || 'Unknown error');
    return res.status(500).send('Webhook Processing Error');
  }
}
