import { createClient } from '@supabase/supabase-js';

export const ALLOWED_MODULES = new Set([
  'landing',
  'auth',
  'dashboard',
  'profile',
  'settings',
  'pricing',
  'about_contact_policy',
  'jobs_board',
  'companies_old_papers',
  'aptitude',
  'technical_programming_150',
  'technical_campus_dsa',
  'technical_sql_lab',
  'technical_mcqs',
  'mock_exams',
  'interview_prep',
  'experiences',
  'tpo_portal',
  'admin',
]);

export const ALLOWED_MILESTONE_EVENTS = new Set([
  'aptitude_solved',
  'aptitude_revealed',
  'code_run',
  'code_accepted',
  'sql_run',
  'sql_passed',
  'compiler_overloaded',
  'interview_mastered',
  'exam_started',
  'exam_submitted',
  'job_viewed',
  'job_apply_clicked',
  'job_saved',
  'jobs_auth_gate_shown',
  'jobs_zero_results',
  'paper_viewed',
  'paywall_viewed',
  'checkout_started',
  'signup_completed',
]);

function parseJsonBody(rawBody) {
  if (!rawBody) return {};
  if (typeof rawBody === 'object') return rawBody;
  if (typeof rawBody === 'string') {
    try {
      return JSON.parse(rawBody);
    } catch {
      return {};
    }
  }
  return {};
}

function clampInt(val, min, max) {
  const num = Number(val);
  if (!Number.isFinite(num)) return min;
  return Math.max(min, Math.min(max, Math.round(num)));
}

function sanitizeActorKey(raw) {
  const clean = String(raw || '')
    .trim()
    .replace(/[^a-zA-Z0-9:_-]/g, '')
    .slice(0, 80);
  return clean || null;
}

export function sanitizeAnalyticsPath(rawPath) {
  if (typeof rawPath !== 'string') return null;
  const trimmed = rawPath.trim();
  if (!trimmed) return null;
  try {
    // Parse relative or absolute URLs safely and keep ONLY pathname (strip query tokens/emails and hashes)
    const parsed = new URL(trimmed, 'https://prepunite.local');
    const cleanPath = (parsed.pathname || '/').replace(/\/+/g, '/');
    if (!cleanPath.startsWith('/')) return null;
    // Redact obvious email-like or token-like path segments
    const safeSegments = cleanPath.split('/').map((seg) => {
      if (!seg) return '';
      if (seg.includes('@')) return '[redacted]';
      return seg.slice(0, 80);
    });
    return safeSegments.join('/').slice(0, 200) || '/';
  } catch {
    const noQuery = trimmed.split('?')[0].split('#')[0];
    return noQuery.startsWith('/') ? noQuery.slice(0, 200) : null;
  }
}

function getIstDateString() {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const supabaseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
    const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY || '').trim();

    if (!supabaseUrl || !serviceKey) {
      return res.status(200).json({ ok: true, skipped: 'missing_server_config' });
    }

    const body = parseJsonBody(req.body);

    const supabaseAdmin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    // Resolve authenticated identity solely from verified Bearer JWT
    let authUser = null;
    let profileCollegeId = null;
    let consentStatus = null;

    const authHeader = req.headers.authorization || req.headers.Authorization;
    const token =
      authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.substring(7).trim()
        : (typeof body.accessToken === 'string' ? body.accessToken.trim() : '');

    if (token) {
      try {
        const { data } = await supabaseAdmin.auth.getUser(token);
        if (data?.user?.id) {
          authUser = data.user;
          const { data: prof } = await supabaseAdmin
            .from('profiles')
            .select('college_id, consent_status')
            .eq('id', authUser.id)
            .maybeSingle();
          if (prof) {
            profileCollegeId = prof.college_id || null;
            consentStatus = prof.consent_status || null;
          }
        }
      } catch {
        // Ignore invalid/expired token and treat as unauthenticated
      }
    }

    // DPDP Act 2023 compliance: never store identified usage if user declined or withdrew consent
    if (authUser && (consentStatus === 'declined' || consentStatus === 'withdrawn')) {
      return res.status(200).json({ ok: true, skipped: 'consent_declined' });
    }

    const anonKey = sanitizeActorKey(body.anonSessionId);
    const actorKey = authUser
      ? `uid:${authUser.id}`
      : (anonKey ? `anon:${anonKey}` : null);

    if (!actorKey) {
      return res.status(400).json({ error: 'Missing valid session identifier' });
    }

    const usageDate = /^\d{4}-\d{2}-\d{2}$/.test(String(body.usageDate || ''))
      ? String(body.usageDate)
      : getIstDateString();

    const moduleId = String(body.moduleId || '').trim();
    const activeSeconds = clampInt(body.activeSeconds, 0, 300);
    const visitIncrement = clampInt(body.visitIncrement, 0, 20);
    const actionIncrement = clampInt(body.actionIncrement, 0, 100);
    const lastPath = sanitizeAnalyticsPath(body.lastPath);

    if (moduleId && ALLOWED_MODULES.has(moduleId) && (activeSeconds > 0 || visitIncrement > 0 || actionIncrement > 0)) {
      const { error: upsertErr } = await supabaseAdmin.rpc('upsert_module_usage', {
        p_usage_date: usageDate,
        p_actor_key: actorKey,
        p_user_id: authUser ? authUser.id : null,
        p_user_email: authUser?.email ? authUser.email.toLowerCase().trim() : null,
        p_college_id: profileCollegeId,
        p_is_authenticated: Boolean(authUser),
        p_module_id: moduleId,
        p_active_seconds: activeSeconds,
        p_visit_increment: visitIncrement,
        p_action_increment: actionIncrement,
        p_last_path: lastPath,
      });

      if (upsertErr) {
        // Gracefully degrade if migration has not yet been applied
        if (String(upsertErr.code) === '42883' || String(upsertErr.message || '').includes('does not exist')) {
          return res.status(200).json({ ok: true, skipped: 'migration_pending' });
        }
        console.warn('[api/track-usage] upsert_module_usage error:', upsertErr.message);
      }
    }

    // Optional first-touch attribution sync
    if (body.attribution && typeof body.attribution === 'object') {
      const attr = body.attribution;
      const { error: attrErr } = await supabaseAdmin.rpc('upsert_acquisition_attribution', {
        p_actor_key: actorKey,
        p_user_id: authUser ? authUser.id : null,
        p_user_email: authUser?.email ? authUser.email.toLowerCase().trim() : null,
        p_channel: String(attr.channel || 'direct').slice(0, 60),
        p_utm_source: attr.utmSource ? String(attr.utmSource).slice(0, 100) : null,
        p_utm_medium: attr.utmMedium ? String(attr.utmMedium).slice(0, 100) : null,
        p_utm_campaign: attr.utmCampaign ? String(attr.utmCampaign).slice(0, 150) : null,
        p_referrer_host: attr.referrerHost ? String(attr.referrerHost).slice(0, 150) : null,
        p_landing_path: sanitizeAnalyticsPath(attr.landingPath),
      });
      if (attrErr && !String(attrErr.message || '').includes('does not exist')) {
        console.warn('[api/track-usage] attribution warning:', attrErr.message);
      }
    }

    // Batch insert validated milestone events
    const rawEvents = Array.isArray(body.events) ? body.events.slice(0, 25) : [];
    const validRows = [];

    for (const evt of rawEvents) {
      const eventName = String(evt?.eventName || '').trim();
      const evtModule = String(evt?.moduleId || moduleId || '').trim();
      if (!ALLOWED_MILESTONE_EVENTS.has(eventName) || !ALLOWED_MODULES.has(evtModule)) {
        continue;
      }
      const meta = evt?.metadata && typeof evt.metadata === 'object' && !Array.isArray(evt.metadata)
        ? evt.metadata
        : {};
      validRows.push({
        user_id: authUser ? authUser.id : null,
        actor_key: actorKey,
        event_name: eventName,
        module_id: evtModule,
        metadata: meta,
      });
    }

    if (validRows.length > 0) {
      const { error: evtErr } = await supabaseAdmin
        .from('product_milestone_events')
        .insert(validRows);
      if (evtErr && !String(evtErr.message || '').includes('does not exist')) {
        console.warn('[api/track-usage] milestone insert warning:', evtErr.message);
      }
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.warn('[api/track-usage] non-fatal error:', err?.message || err);
    return res.status(200).json({ ok: true, skipped: 'handled_error' });
  }
}
