import type { AdminCommerceAnalytics } from '../types/analytics.ts';

export function resolveTransactionPlanCode(tx: Record<string, any>): string {
  return String(tx?.item_type || tx?.plan_type || 'OTHER').trim().toUpperCase() || 'OTHER';
}

export function isSuccessfulTransaction(tx: Record<string, any>): boolean {
  const s = String(tx?.status || '').trim().toUpperCase();
  return s === 'SUCCESS' || s === 'CAPTURED';
}

export function isSinglePaperPlan(planCode: string): boolean {
  const c = String(planCode || '').toUpperCase();
  return c === 'SINGLE_PAPER' || c === 'SINGLE';
}

export function formatPlanLabel(planCode: string): string {
  const c = String(planCode || '').toUpperCase();
  if (c === 'SINGLE_PAPER' || c === 'SINGLE') return 'Single Paper Pass (₹59)';
  if (c === 'MONTHLY' || c === 'PRO' || c === 'PRO_1M' || c === 'PRO_MONTHLY') return 'Pro Monthly Pass (₹129)';
  if (c === 'QUARTERLY' || c === 'PRO_6M') return 'Pro 6-Month / Quarterly';
  if (c === 'PRO_1Y' || c === 'PRO_YEARLY') return 'Pro 1-Year Pass (₹1,299)';
  if (c === 'ULTRA' || c === 'ULTRA_1M' || c === 'ULTRA_MONTHLY') return 'Ultra Monthly Pass (₹169)';
  if (c === 'ULTRA_6M') return 'Ultra 6-Month Pass (₹899)';
  if (c === 'YEARLY' || c === 'ULTRA_1Y' || c === 'ULTRA_YEARLY') return 'Ultra 1-Year Pass (₹1,799)';
  return c || 'Other';
}

function toIstDateKey(isoStr?: string | null): string {
  const dt = isoStr ? new Date(isoStr) : new Date();
  if (Number.isNaN(dt.getTime())) return new Date().toISOString().slice(0, 10);
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(dt);
  } catch {
    return dt.toISOString().slice(0, 10);
  }
}

function toIstHour(isoStr?: string | null): number {
  const dt = isoStr ? new Date(isoStr) : new Date();
  if (Number.isNaN(dt.getTime())) return 0;
  try {
    const h = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      hour12: false,
    }).format(dt);
    const num = Number(h);
    return Number.isFinite(num) ? num % 24 : 0;
  } catch {
    return dt.getUTCHours();
  }
}

export function computeCommerceAnalyticsFallback(params: {
  daysBack: number;
  transactions: Record<string, any>[];
  purchases: Record<string, any>[];
  subscriptions: Record<string, any>[];
  exams: { id: string; name?: string; companySlug?: string; companyName?: string }[];
  companies: { slug: string; name: string }[];
  nowMs?: number;
}): AdminCommerceAnalytics {
  const daysBack = Math.max(1, Math.min(params.daysBack || 30, 365));
  const nowMs = params.nowMs ?? Date.now();
  const todayStr = toIstDateKey(new Date(nowMs).toISOString());

  const windowStartMs = nowMs - daysBack * 24 * 60 * 60 * 1000;
  const prevWindowStartMs = nowMs - daysBack * 2 * 24 * 60 * 60 * 1000;

  const examById = new Map<string, { id: string; name?: string; companySlug?: string; companyName?: string }>();
  for (const e of params.exams || []) {
    if (e?.id) examById.set(String(e.id), e);
  }
  const companyBySlug = new Map<string, string>();
  for (const c of params.companies || []) {
    if (c?.slug) companyBySlug.set(c.slug.toLowerCase(), c.name);
  }

  const successTx = (params.transactions || []).filter(isSuccessfulTransaction);

  let grossAll = 0;
  let windowRev = 0;
  let prevRev = 0;
  let todayRev = 0;
  let todayOrders = 0;
  let windowOrders = 0;

  const dailyMap = new Map<
    string,
    { date: string; revenue: number; orders: number; single_paper_orders: number; pass_orders: number }
  >();
  for (let i = daysBack - 1; i >= 0; i--) {
    const dStr = toIstDateKey(new Date(nowMs - i * 24 * 60 * 60 * 1000).toISOString());
    dailyMap.set(dStr, { date: dStr, revenue: 0, orders: 0, single_paper_orders: 0, pass_orders: 0 });
  }

  const hourlyMap = new Map<number, { hour_ist: number; orders: number; revenue: number }>();
  const planMap = new Map<string, { plan_code: string; orders: number; revenue: number }>();

  for (const tx of successTx) {
    const amt = Number(tx.amount) || 0;
    const planCode = resolveTransactionPlanCode(tx);
    const tsMs = tx.created_at ? new Date(tx.created_at).getTime() : 0;
    const dateKey = toIstDateKey(tx.created_at);

    grossAll += amt;

    if (dateKey === todayStr) {
      todayRev += amt;
      todayOrders += 1;
    }

    if (tsMs >= windowStartMs) {
      windowRev += amt;
      windowOrders += 1;

      const dayBucket = dailyMap.get(dateKey);
      if (dayBucket) {
        dayBucket.revenue += amt;
        dayBucket.orders += 1;
        if (isSinglePaperPlan(planCode)) dayBucket.single_paper_orders += 1;
        else dayBucket.pass_orders += 1;
      }

      const h = toIstHour(tx.created_at);
      const hBucket = hourlyMap.get(h) || { hour_ist: h, orders: 0, revenue: 0 };
      hBucket.orders += 1;
      hBucket.revenue += amt;
      hourlyMap.set(h, hBucket);

      const pBucket = planMap.get(planCode) || { plan_code: planCode, orders: 0, revenue: 0 };
      pBucket.orders += 1;
      pBucket.revenue += amt;
      planMap.set(planCode, pBucket);
    } else if (tsMs >= prevWindowStartMs && tsMs < windowStartMs) {
      prevRev += amt;
    }
  }

  // Top Purchased Old Papers (combining user_paper_purchases + single-paper transactions if purchases table is sparse)
  const paperMap = new Map<
    string,
    {
      exam_id: string;
      exam_name: string;
      company_slug: string;
      company_name: string;
      total_unlocks: number;
      active_unlocks: number;
      window_unlocks: number;
      total_revenue: number;
      last_purchased_at: string | null;
    }
  >();

  for (const p of params.purchases || []) {
    const examId = String(p.exam_id || '').trim();
    if (!examId) continue;
    const examMeta = examById.get(examId);
    const slug = (p.company_slug || examMeta?.companySlug || examId.split('-')[0] || 'other').toLowerCase();
    const companyName = companyBySlug.get(slug) || examMeta?.companyName || slug.toUpperCase();
    const examName = examMeta?.name || examId;
    const boughtAt = p.purchased_at || p.created_at || null;
    const boughtMs = boughtAt ? new Date(boughtAt).getTime() : 0;
    const isActive = p.expires_at ? new Date(p.expires_at).getTime() > nowMs : true;
    const paid = Number(p.amount_paid ?? p.amount ?? 59) || 0;

    const existing = paperMap.get(examId) || {
      exam_id: examId,
      exam_name: examName,
      company_slug: slug,
      company_name: companyName,
      total_unlocks: 0,
      active_unlocks: 0,
      window_unlocks: 0,
      total_revenue: 0,
      last_purchased_at: null,
    };

    existing.total_unlocks += 1;
    if (isActive) existing.active_unlocks += 1;
    if (boughtMs >= windowStartMs) existing.window_unlocks += 1;
    existing.total_revenue += paid;
    if (boughtAt && (!existing.last_purchased_at || boughtAt > existing.last_purchased_at)) {
      existing.last_purchased_at = boughtAt;
    }

    paperMap.set(examId, existing);
  }

  const activeSubs = (params.subscriptions || []).filter(
    (s) => String(s.status || '').toUpperCase() === 'ACTIVE' && (!s.expires_at || new Date(s.expires_at).getTime() > nowMs)
  ).length;

  const activePaperPasses = (params.purchases || []).filter(
    (p) => !p.expires_at || new Date(p.expires_at).getTime() > nowMs
  ).length;

  const revenueGrowthPct =
    prevRev > 0
      ? Number((((windowRev - prevRev) / prevRev) * 100).toFixed(1))
      : windowRev > 0
        ? 100
        : 0;

  return {
    window_days: daysBack,
    gross_revenue_all_time: grossAll,
    window_revenue: windowRev,
    prev_window_revenue: prevRev,
    revenue_growth_pct: revenueGrowthPct,
    today_revenue: todayRev,
    today_orders: todayOrders,
    window_orders: windowOrders,
    orders_created: windowOrders,
    orders_paid: windowOrders,
    checkout_completion_pct: windowOrders > 0 ? 100 : 0,
    active_subscriptions: activeSubs,
    active_paper_passes: activePaperPasses,
    daily_trend: Array.from(dailyMap.values()),
    hourly_distribution: Array.from(hourlyMap.values()).sort((a, b) => b.orders - a.orders || b.revenue - a.revenue),
    top_papers: Array.from(paperMap.values())
      .sort((a, b) => b.total_unlocks - a.total_unlocks || b.total_revenue - a.total_revenue)
      .slice(0, 20),
    plan_mix: Array.from(planMap.values()).sort((a, b) => b.revenue - a.revenue || b.orders - a.orders),
    paper_demand: [],
  };
}
