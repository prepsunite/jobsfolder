/**
 * Read-Only Live Analytics Reporter for PrepUnite
 * Usage: npx tsx scripts/report_live_analytics.mjs [daysBack=30]
 *
 * Queries live Supabase tables via service_role (read-only) and prints
 * aggregated Traffic, Retention, Feature Usage, Old Paper Sales, Acquisition,
 * Payment Health/LTV, B2B College Health, Jobs Demand, and Compiler Friction.
 */
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { computeCommerceAnalyticsFallback, formatPlanLabel } from '../frontend/src/utils/commerceAnalytics.ts';
import { getModuleLabel } from '../frontend/src/utils/moduleTaxonomy.ts';

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFile('.env');
loadEnvFile('.env.vercel');

const supabaseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY || '').trim();

if (!supabaseUrl || !serviceKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env / .env.vercel');
  process.exit(1);
}

const daysBack = Math.max(1, Math.min(365, Number(process.argv[2] || 30) || 30));
const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

function getIstDate(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

async function safeSelect(table, cols = '*', limit = 5000) {
  const { data, error } = await supabase.from(table).select(cols).limit(limit);
  if (error) return { rows: [], error: error.message };
  return { rows: data || [], error: null };
}

async function run() {
  const nowMs = Date.now();
  const todayStr = getIstDate(new Date(nowMs));
  const startDateStr = getIstDate(new Date(nowMs - (daysBack - 1) * 86400_000));
  const startIso = new Date(nowMs - daysBack * 86400_000).toISOString();

  const [
    profilesRes,
    usageRes,
    eventsRes,
    attrRes,
    txRes,
    purchasesRes,
    subsRes,
    ordersRes,
    examsRes,
    companiesRes,
    collegesRes,
    collegeStudentsRes,
    mockExamsRes,
    attemptsRes,
    streaksRes,
  ] = await Promise.all([
    safeSelect('profiles', 'id, created_at, role, college_id'),
    safeSelect('user_module_daily_usage', '*'),
    safeSelect('product_milestone_events', 'event_name, module_id, metadata, created_at', 10000),
    safeSelect('user_acquisition_attribution', 'channel, user_id, first_seen_at'),
    safeSelect('transactions', '*'),
    safeSelect('user_paper_purchases', '*'),
    safeSelect('user_subscriptions', '*'),
    safeSelect('payment_orders', 'order_id, item_type, amount_inr, exam_id, status, created_at'),
    safeSelect('exams', 'id, name, company_slug'),
    safeSelect('companies', 'slug, name'),
    safeSelect('colleges', '*'),
    safeSelect('college_students', 'id, college_id'),
    safeSelect('mock_exams', 'id, college_id'),
    safeSelect('student_exam_attempts', 'id, college_id, status, submitted_at, started_at, created_at', 10000),
    safeSelect('user_daily_streaks', 'current_streak, longest_streak, last_active_date'),
  ]);

  // 1. Traffic & Usage
  const usageRows = usageRes.rows;
  const dauActors = new Set();
  const wauActors = new Set();
  const mauActors = new Set();
  const wauCutoff = getIstDate(new Date(nowMs - 6 * 86400_000));
  const mauCutoff = getIstDate(new Date(nowMs - 29 * 86400_000));
  const moduleAgg = new Map();
  let totalSecWindow = 0;
  const userDaySec = new Map();

  for (const r of usageRows) {
    const d = String(r.usage_date || '');
    const actor = String(r.actor_key || '');
    if (!actor || !d) continue;
    if (d === todayStr) dauActors.add(actor);
    if (d >= wauCutoff) wauActors.add(actor);
    if (d >= mauCutoff) mauActors.add(actor);

    if (d >= startDateStr) {
      const sec = Number(r.active_seconds) || 0;
      const visits = Number(r.visit_count) || 0;
      const actions = Number(r.action_count) || 0;
      totalSecWindow += sec;
      const udKey = `${d}|${actor}`;
      userDaySec.set(udKey, (userDaySec.get(udKey) || 0) + sec);

      const mod = String(r.module_id || 'unknown');
      const cur = moduleAgg.get(mod) || { mod, actors: new Set(), visits: 0, actions: 0, sec: 0 };
      cur.actors.add(actor);
      cur.visits += visits;
      cur.actions += actions;
      cur.sec += sec;
      moduleAgg.set(mod, cur);
    }
  }

  const avgDailyMin =
    userDaySec.size > 0
      ? Number((Array.from(userDaySec.values()).reduce((a, b) => a + b, 0) / userDaySec.size / 60).toFixed(1))
      : 0;

  // 2. Commerce & Old Papers
  const examRows = examsRes.rows.map((e) => ({
    id: String(e.id),
    name: e.name,
    companySlug: e.company_slug,
  }));
  const commerce = computeCommerceAnalyticsFallback({
    daysBack,
    transactions: txRes.rows,
    purchases: purchasesRes.rows,
    subscriptions: subsRes.rows,
    exams: examRows,
    companies: companiesRes.rows,
    nowMs,
  });

  const ordersWindow = ordersRes.rows.filter((o) => String(o.created_at || '') >= startIso);
  const ordersCreated = ordersWindow.length;
  const ordersPaid = ordersWindow.filter((o) => String(o.status || '').toUpperCase() === 'PAID').length;
  const ordersFailed = ordersWindow.filter((o) => String(o.status || '').toUpperCase() === 'FAILED').length;
  const ordersRefunded = ordersWindow.filter((o) => String(o.status || '').toUpperCase() === 'REFUNDED').length;
  const ordersAbandoned = ordersWindow.filter(
    (o) =>
      String(o.status || '').toUpperCase() === 'CREATED' &&
      nowMs - new Date(o.created_at).getTime() > 3600_000
  ).length;

  // 3. Milestones & Friction
  const eventsWindow = eventsRes.rows.filter((e) => String(e.created_at || '') >= startIso);
  const eventCounts = {};
  const zeroQueries = new Map();
  for (const e of eventsWindow) {
    eventCounts[e.event_name] = (eventCounts[e.event_name] || 0) + 1;
    if (e.event_name === 'jobs_zero_results') {
      const q = String(e.metadata?.query || '(filter only)').toLowerCase().trim();
      const loc = String(e.metadata?.location || 'any').toLowerCase().trim();
      const k = `${q} [${loc}]`;
      zeroQueries.set(k, (zeroQueries.get(k) || 0) + 1);
    }
  }

  // 4. Print structured report
  const out = {
    generated_at_ist: new Date(nowMs).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    window_days: daysBack,
    users: {
      total_registered: profilesRes.rows.length,
      new_signups_window: profilesRes.rows.filter((p) => String(p.created_at || '') >= startIso).length,
      active_streaks_count: streaksRes.rows.filter((s) => (Number(s.current_streak) || 0) > 0).length,
    },
    traffic_and_engagement: {
      table_status: usageRes.error ? `ERR: ${usageRes.error}` : 'OK',
      dau: dauActors.size,
      wau: wauActors.size,
      mau: mauActors.size,
      stickiness_pct: mauActors.size > 0 ? Number(((dauActors.size / mauActors.size) * 100).toFixed(1)) : 0,
      total_study_hours: Number((totalSecWindow / 3600).toFixed(2)),
      avg_daily_minutes_per_user: avgDailyMin,
      modules: Array.from(moduleAgg.values())
        .map((m) => ({
          module: getModuleLabel(m.mod),
          unique_users: m.actors.size,
          visits: m.visits,
          actions: m.actions,
          hours: Number((m.sec / 3600).toFixed(2)),
        }))
        .sort((a, b) => b.hours - a.hours || b.visits - a.visits),
    },
    commerce_and_old_papers: {
      gross_revenue_all_time_inr: commerce.gross_revenue_all_time,
      window_revenue_inr: commerce.window_revenue,
      prev_window_revenue_inr: commerce.prev_window_revenue,
      revenue_growth_pct: commerce.revenue_growth_pct,
      today_revenue_inr: commerce.today_revenue,
      today_orders: commerce.today_orders,
      window_orders: commerce.window_orders,
      active_subscriptions: commerce.active_subscriptions,
      active_paper_passes: commerce.active_paper_passes,
      payment_orders_window: {
        created: ordersCreated,
        paid: ordersPaid,
        abandoned_gt_1h: ordersAbandoned,
        failed: ordersFailed,
        refunded: ordersRefunded,
      },
      top_purchased_old_papers: commerce.top_papers.slice(0, 10).map((p) => ({
        exam_name: p.exam_name,
        company: p.company_name,
        total_unlocks: p.total_unlocks,
        window_unlocks: p.window_unlocks,
        active_unlocks: p.active_unlocks,
        revenue_inr: p.total_revenue,
      })),
      plan_mix: commerce.plan_mix.map((pm) => ({
        plan: formatPlanLabel(pm.plan_code),
        orders: pm.orders,
        revenue_inr: pm.revenue,
      })),
    },
    attribution: {
      table_status: attrRes.error ? `ERR: ${attrRes.error}` : 'OK',
      channels: Object.entries(
        attrRes.rows.reduce((acc, r) => {
          const ch = r.channel || 'direct';
          if (!acc[ch]) acc[ch] = { visitors: 0, signups: 0 };
          acc[ch].visitors += 1;
          if (r.user_id) acc[ch].signups += 1;
          return acc;
        }, {})
      ).map(([channel, stats]) => ({ channel, ...stats })),
    },
    milestones_and_friction: {
      table_status: eventsRes.error ? `ERR: ${eventsRes.error}` : 'OK',
      counts: eventCounts,
      top_zero_result_job_searches: Array.from(zeroQueries.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([query, hits]) => ({ query, hits })),
    },
    b2b_colleges: {
      total_colleges: collegesRes.rows.filter((c) => !c.is_deleted).length,
      total_enrolled_students: collegeStudentsRes.rows.length,
      total_mock_exams: mockExamsRes.rows.filter((m) => !m.is_deleted).length,
      attempts_window: attemptsRes.rows.filter(
        (a) => String(a.submitted_at || a.started_at || a.created_at || '') >= startIso
      ).length,
    },
  };

  console.log(JSON.stringify(out, null, 2));
}

run().catch((err) => {
  console.error('Reporter failed:', err?.message || err);
  process.exit(1);
});
