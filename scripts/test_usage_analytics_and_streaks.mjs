/**
 * Verification Suite: Usage Telemetry, Module Taxonomy, Streak Engine & /api/track-usage
 */
import assert from 'node:assert/strict';
import * as trackUsageMod from '../api/track-usage.js';

const handler = typeof trackUsageMod.default === 'function' ? trackUsageMod.default : trackUsageMod.default?.default;
const { ALLOWED_MODULES, ALLOWED_MILESTONE_EVENTS } = trackUsageMod;

// Import TS pure logic via tsx
import { resolveModuleFromRoute, getModuleLabel } from '../frontend/src/utils/moduleTaxonomy.ts';
import { computeStreakStateFromDates, buildWeeklyCalendar } from '../frontend/src/utils/streakCalc.ts';
import {
  computeCommerceAnalyticsFallback,
  isSinglePaperPlan,
  resolveTransactionPlanCode,
} from '../frontend/src/utils/commerceAnalytics.ts';
import {
  classifyAttributionChannel,
  extractAttributionFromUrl,
} from '../frontend/src/utils/attribution.ts';

let passed = 0;
let total = 0;

function check(name, fn) {
  total++;
  try {
    fn();
    passed++;
    console.log(`  PASS: ${name}`);
  } catch (err) {
    console.error(`  FAIL: ${name}\n    -> ${err.message}`);
    process.exitCode = 1;
  }
}

async function checkAsync(name, fn) {
  total++;
  try {
    await fn();
    passed++;
    console.log(`  PASS: ${name}`);
  } catch (err) {
    console.error(`  FAIL: ${name}\n    -> ${err.message}`);
    process.exitCode = 1;
  }
}

function createMockRes() {
  const res = {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(k, v) {
      this.headers[k] = v;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

async function run() {
  console.log('=== PrepUnite Usage Analytics & Streak Verification ===');

  // 1. Route-to-module taxonomy coverage
  check('Maps all core routes to canonical modules', () => {
    assert.equal(resolveModuleFromRoute('/'), 'landing');
    assert.equal(resolveModuleFromRoute('/jobs'), 'jobs_board');
    assert.equal(resolveModuleFromRoute('/companies/tcs/oldpapers'), 'companies_old_papers');
    assert.equal(resolveModuleFromRoute('/aptitude/arithmetic-aptitude/topic/numbers'), 'aptitude');
    assert.equal(resolveModuleFromRoute('/technical', '?track=sql'), 'technical_sql_lab');
    assert.equal(resolveModuleFromRoute('/technical', '?track=campus-dsa'), 'technical_campus_dsa');
    assert.equal(resolveModuleFromRoute('/technical', '?track=mcqs'), 'technical_mcqs');
    assert.equal(resolveModuleFromRoute('/technical'), 'technical_programming_150');
    assert.equal(resolveModuleFromRoute('/technical/solve/sql-emp-top-salary'), 'technical_sql_lab');
    assert.equal(resolveModuleFromRoute('/technical/solve/two-sum'), 'technical_programming_150');
    assert.equal(resolveModuleFromRoute('/exam/123'), 'mock_exams');
    assert.equal(resolveModuleFromRoute('/exam/attempt/abc/answersheet'), 'mock_exams');
    assert.equal(resolveModuleFromRoute('/tpo/analytics'), 'tpo_portal');
    assert.equal(resolveModuleFromRoute('/admin/jobs'), 'admin');
    assert.equal(getModuleLabel('technical_sql_lab'), 'SQL Query Lab');
  });

  // 2. Server allowlist parity
  check('Server ALLOWED_MODULES matches frontend canonical modules', () => {
    const expected = [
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
    ];
    for (const id of expected) {
      assert.ok(ALLOWED_MODULES.has(id), `Missing ${id} in ALLOWED_MODULES`);
    }
    assert.ok(ALLOWED_MILESTONE_EVENTS.has('sql_passed'));
    assert.ok(ALLOWED_MILESTONE_EVENTS.has('exam_submitted'));
    assert.ok(ALLOWED_MILESTONE_EVENTS.has('paywall_viewed'));
  });

  // 3. Streak engine computation
  check('Computes active streak, yesterday grace window, and longest streak', () => {
    const today = '2026-12-03';
    // Practiced today + yesterday + day before = 3-day active streak, plus older 4-day run
    const s1 = computeStreakStateFromDates(
      ['2026-11-10', '2026-11-11', '2026-11-12', '2026-11-13', '2026-12-01', '2026-12-02', '2026-12-03'],
      today
    );
    assert.equal(s1.currentStreak, 3);
    assert.equal(s1.longestStreak, 4);
    assert.equal(s1.isPracticedToday, true);
    assert.equal(s1.totalActiveDays, 7);

    // Grace window: practiced yesterday, not yet today -> streak remains alive (2)
    const s2 = computeStreakStateFromDates(['2026-12-01', '2026-12-02'], today);
    assert.equal(s2.currentStreak, 2);
    assert.equal(s2.isPracticedToday, false);

    // Broken streak: last practiced 2 days ago -> currentStreak resets to 0
    const s3 = computeStreakStateFromDates(['2026-12-01'], today);
    assert.equal(s3.currentStreak, 0);
    assert.equal(s3.longestStreak, 1);

    // 7-day calendar starts on Monday (2026-11-30) through Sunday (2026-12-06)
    const cal = buildWeeklyCalendar(new Set(['2026-12-01', '2026-12-03']), today);
    assert.equal(cal.length, 7);
    assert.equal(cal[0].dateStr, '2026-11-30');
    assert.equal(cal[3].dateStr, '2026-12-03');
    assert.equal(cal[3].isToday, true);
    assert.equal(cal[3].isCompleted, true);
    assert.equal(cal[4].isFuture, true);
  });

  // 4. API handler contract tests
  await checkAsync('/api/track-usage rejects GET with 405', async () => {
    const res = createMockRes();
    await handler({ method: 'GET', headers: {} }, res);
    assert.equal(res.statusCode, 405);
  });

  await checkAsync('/api/track-usage degrades cleanly when server env vars are absent', async () => {
    const prevUrl = process.env.SUPABASE_URL;
    const prevViteUrl = process.env.VITE_SUPABASE_URL;
    const prevKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const prevServiceKey = process.env.SUPABASE_SERVICE_KEY;
    delete process.env.SUPABASE_URL;
    delete process.env.VITE_SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    delete process.env.SUPABASE_SERVICE_KEY;

    const res = createMockRes();
    await handler(
      {
        method: 'POST',
        headers: {},
        body: { anonSessionId: 'test-anon-1', moduleId: 'jobs_board', activeSeconds: 45 },
      },
      res
    );

    if (prevUrl !== undefined) process.env.SUPABASE_URL = prevUrl;
    if (prevViteUrl !== undefined) process.env.VITE_SUPABASE_URL = prevViteUrl;
    if (prevKey !== undefined) process.env.SUPABASE_SERVICE_ROLE_KEY = prevKey;
    if (prevServiceKey !== undefined) process.env.SUPABASE_SERVICE_KEY = prevServiceKey;

    assert.equal(res.statusCode, 200);
    assert.equal(res.body?.ok, true);
  });

  // 5. Commerce & Old Paper analytics verification
  check('Resolves item_type/plan_type, top old papers by exam_id, and revenue growth %', () => {
    assert.equal(resolveTransactionPlanCode({ item_type: 'SINGLE_PAPER' }), 'SINGLE_PAPER');
    assert.equal(resolveTransactionPlanCode({ plan_type: 'PRO_6M' }), 'PRO_6M');
    assert.equal(isSinglePaperPlan('SINGLE_PAPER'), true);
    assert.equal(isSinglePaperPlan('PRO_MONTHLY'), false);

    const nowMs = new Date('2026-12-03T10:00:00Z').getTime();
    const res = computeCommerceAnalyticsFallback({
      daysBack: 7,
      nowMs,
      exams: [
        { id: 'ex-acc-1', name: 'Accenture Cognitive & Coding', companySlug: 'accenture', companyName: 'Accenture' },
        { id: 'ex-tcs-1', name: 'TCS NQT Prime 2026', companySlug: 'tcs', companyName: 'TCS' },
      ],
      companies: [
        { slug: 'accenture', name: 'Accenture' },
        { slug: 'tcs', name: 'TCS' },
      ],
      transactions: [
        // Current 7d: 59 + 59 + 129 = 247
        { status: 'SUCCESS', item_type: 'SINGLE_PAPER', amount: 59, exam_id: 'ex-acc-1', created_at: '2026-12-03T08:00:00Z' },
        { status: 'captured', item_type: 'SINGLE_PAPER', amount: 59, exam_id: 'ex-acc-1', created_at: '2026-12-02T08:00:00Z' },
        { status: 'SUCCESS', item_type: 'PRO_MONTHLY', amount: 129, created_at: '2026-12-01T14:00:00Z' },
        // Prior 7d: 100 -> growth = +147%
        { status: 'SUCCESS', item_type: 'PRO', amount: 100, created_at: '2026-11-23T08:00:00Z' },
      ],
      purchases: [
        { exam_id: 'ex-acc-1', amount_paid: 59, created_at: '2026-12-03T08:00:00Z', expires_at: '2027-01-02T00:00:00Z' },
        { exam_id: 'ex-acc-1', amount_paid: 59, created_at: '2026-12-02T08:00:00Z', expires_at: '2027-01-01T00:00:00Z' },
        { exam_id: 'ex-tcs-1', amount_paid: 59, created_at: '2026-11-20T08:00:00Z', expires_at: '2026-12-20T00:00:00Z' },
      ],
      subscriptions: [
        { status: 'ACTIVE', expires_at: '2027-01-01T00:00:00Z' },
      ],
    });

    assert.equal(res.window_revenue, 247);
    assert.equal(res.prev_window_revenue, 100);
    assert.equal(res.revenue_growth_pct, 147);
    assert.equal(res.today_revenue, 59);
    assert.equal(res.today_orders, 1);
    assert.equal(res.top_papers[0].exam_id, 'ex-acc-1');
    assert.equal(res.top_papers[0].company_name, 'Accenture');
    assert.equal(res.top_papers[0].total_unlocks, 2);
    assert.equal(res.top_papers[0].total_revenue, 118);
    assert.equal(res.plan_mix.length, 2);
  });

  // 6. Acquisition attribution & new milestone events verification
  check('Extracts UTM / referrer attribution channels and allows friction/jobs events', () => {
    assert.equal(classifyAttributionChannel({ utmSource: 'tg_channel', referrerHost: null }), 'tg_channel');
    assert.equal(classifyAttributionChannel({ utmSource: 'telegram', referrerHost: null }), 'telegram');
    assert.equal(classifyAttributionChannel({ utmSource: null, referrerHost: 'www.google.com' }), 'google_organic');
    assert.equal(classifyAttributionChannel({ utmSource: null, referrerHost: 't.me' }), 'telegram');
    assert.equal(classifyAttributionChannel({ utmSource: null, referrerHost: null }), 'direct');

    const attr = extractAttributionFromUrl({
      pathname: '/jobs',
      search: '?utm_source=whatsapp&utm_medium=group&utm_campaign=dec_fresher',
      referrer: 'https://wa.me/',
      currentHost: 'mockfolder.in',
    });
    assert.equal(attr.channel, 'whatsapp');
    assert.equal(attr.utmCampaign, 'dec_fresher');
    assert.equal(attr.referrerHost, 'wa.me');

    for (const evt of ['jobs_zero_results', 'jobs_auth_gate_shown', 'compiler_overloaded', 'aptitude_revealed', 'signup_completed']) {
      assert.ok(ALLOWED_MILESTONE_EVENTS.has(evt), `Missing ${evt} in ALLOWED_MILESTONE_EVENTS`);
    }
  });

  console.log(`\nSummary: ${passed}/${total} checks passed.`);
}

run();
