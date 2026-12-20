import assert from 'assert';
import fs from 'fs';
import {
  assignSectionQuestionSubset,
  computeReviewReleaseState,
  hashPasscodePinKeyed,
  isTabSwitchLimitExceeded,
  verifyPasscodePinHash,
} from '../api/_examSecurity.js';
import { poolSectionQuestionsServer } from '../api/_examPooling.js';
import { buildJudge0HostChain, runSqlInIsolatedWorker } from '../api/execute-code.js';
import { resolveWebhookEventId } from '../api/webhook.js';
import { sanitizeAnalyticsPath } from '../api/track-usage.js';

let passed = 0;
let failed = 0;

function check(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}:`, err.message);
    failed++;
  }
}

async function checkAsync(name, fn) {
  try {
    await fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}:`, err.message);
    failed++;
  }
}

async function main() {
  console.log('==================================================================');
  console.log('PREPUNITE AUDIT REMEDIATION VERIFICATION SUITE');
  console.log('==================================================================\n');

  // 1. S11 / Check 12: Solution release & assignment checks
  check('S11/Check 12: computeReviewReleaseState blocks solutions when show_results_immediately=false', () => {
    const concludedWithheld = computeReviewReleaseState(
      {
        college_id: 'COL1',
        start_time: new Date(Date.now() - 7_200_000).toISOString(),
        end_time: new Date(Date.now() - 60_000).toISOString(),
        show_results_immediately: false,
      },
      { isPrivileged: false }
    );
    assert.strictEqual(concludedWithheld.isWindowLive, false);
    assert.strictEqual(concludedWithheld.solutionsWithheldByFlag, true);
    assert.strictEqual(concludedWithheld.canReleaseSolutions, false);

    const selfWithheld = computeReviewReleaseState(
      { college_id: 'SELF', show_results_immediately: false },
      { isPrivileged: false }
    );
    assert.strictEqual(selfWithheld.canReleaseSolutions, false);

    const tpoOverride = computeReviewReleaseState(
      { college_id: 'COL1', show_results_immediately: false },
      { isPrivileged: true }
    );
    assert.strictEqual(tpoOverride.canReleaseSolutions, true);
  });

  // 2. Check 09: Zero tab switches must NOT terminate clean attempt; 1st switch terminates at limit=0
  check('Check 09: isTabSwitchLimitExceeded preserves 0 without self-terminating clean attempts', () => {
    assert.strictEqual(isTabSwitchLimitExceeded(0, 0, true), false);
    assert.strictEqual(isTabSwitchLimitExceeded(1, 0, true), true);
    assert.strictEqual(isTabSwitchLimitExceeded(0, 3, true), false);
    assert.strictEqual(isTabSwitchLimitExceeded(2, 3, true), false);
    assert.strictEqual(isTabSwitchLimitExceeded(3, 3, true), true);
    assert.strictEqual(isTabSwitchLimitExceeded(5, 0, false), false);
  });

  // 3. S12: Keyed passcode verifier & legacy migration compatibility
  check('S12: Keyed HMAC passcode hash verifies case-insensitively and rejects wrong PINs', () => {
    const secret = 'test-passcode-hmac-secret';
    const keyed = hashPasscodePinKeyed('  lab2026 ', secret);
    assert(keyed.startsWith('hmac-v1:'));
    assert(!keyed.includes('LAB2026'));
    assert.strictEqual(verifyPasscodePinHash('lab2026', keyed, secret), true);
    assert.strictEqual(verifyPasscodePinHash('WRONG99', keyed, secret), false);
    assert.strictEqual(verifyPasscodePinHash('lab2026', keyed, 'different-secret'), false);
  });

  // 4. S13: Judge0 failover credential boundary & graded public-CE prohibition
  check('S13: public-ce host receives NO JUDGE0_API_KEY and is excluded when allowPublicFailover=false', () => {
    const prevUrl = process.env.JUDGE0_URL;
    const prevKey = process.env.JUDGE0_API_KEY;
    const prevRapidUrl = process.env.RAPIDAPI_JUDGE0_URL;
    const prevRapidKey = process.env.RAPIDAPI_KEY;
    process.env.JUDGE0_URL = 'https://compiler.internal.example';
    process.env.JUDGE0_API_KEY = 'super-secret-private-token';
    delete process.env.RAPIDAPI_JUDGE0_URL;
    delete process.env.RAPIDAPI_KEY;

    try {
      const publicAllowed = buildJudge0HostChain({ allowPublicFailover: true });
      const priv = publicAllowed.find((h) => h.label === 'private');
      const pub = publicAllowed.find((h) => h.label === 'public-ce');
      assert(priv && priv.authToken === 'super-secret-private-token');
      assert(pub && pub.authToken === null, 'public-ce must never receive private authToken');

      const gradedOnly = buildJudge0HostChain({ allowPublicFailover: false });
      assert.strictEqual(gradedOnly.some((h) => h.label === 'public-ce'), false);
      assert.strictEqual(gradedOnly.length, 1);
    } finally {
      if (prevUrl === undefined) delete process.env.JUDGE0_URL;
      else process.env.JUDGE0_URL = prevUrl;
      if (prevKey === undefined) delete process.env.JUDGE0_API_KEY;
      else process.env.JUDGE0_API_KEY = prevKey;
      if (prevRapidUrl !== undefined) process.env.RAPIDAPI_JUDGE0_URL = prevRapidUrl;
      if (prevRapidKey !== undefined) process.env.RAPIDAPI_KEY = prevRapidKey;
    }
  });

  // 5. S16: Telemetry path sanitization strips sensitive query/hash/email segments
  check('S16: sanitizeAnalyticsPath strips tokens, query strings, hashes, and emails', () => {
    assert.strictEqual(
      sanitizeAnalyticsPath('/mock-exam/exam-1?token=secret123&email=a@b.com#access_token=xyz'),
      '/mock-exam/exam-1'
    );
    assert.strictEqual(
      sanitizeAnalyticsPath('/profile/student@college.edu/overview?foo=bar'),
      '/profile/[redacted]/overview'
    );
    assert.strictEqual(sanitizeAnalyticsPath(null), null);
  });

  // 6. Check 03: Atomic passage groups never split across oversized blocks
  check('Check 03: assignSectionQuestionSubset skips oversized passage blocks instead of slicing', () => {
    const pool = ['p1', 'p2', 'p3', 'p4', 'p5', 's1', 's2', 's3'];
    const meta = new Map();
    for (let i = 1; i <= 5; i++) {
      meta.set(`p${i}`, {
        id: `p${i}`,
        topic_id: 'reading-comprehension',
        question_number: i,
        structured_explanation: { passage: 'Long RC passage', passageTitle: 'Passage 1' },
      });
    }
    for (let i = 1; i <= 3; i++) {
      meta.set(`s${i}`, { id: `s${i}`, topic_id: 'numbers', question_number: i });
    }
    const picked = assignSectionQuestionSubset(pool, meta, 3, 'seed-oversized', false);
    assert.strictEqual(picked.length, 3);
    assert.deepStrictEqual(picked, ['s1', 's2', 's3']);
  });

  // 7. Check 02: Explicit unknown domain fails closed with 0 IDs
  await checkAsync('Check 02: poolSectionQuestionsServer rejects unknown explicit topic/domain without expanding', async () => {
    const stubSupabase = {
      from() {
        return {
          select() { return this; },
          in() { return this; },
          eq() { return this; },
          or() { return this; },
          limit() { return Promise.resolve({ data: [] }); },
        };
      },
    };
    const res = await poolSectionQuestionsServer(
      stubSupabase,
      {
        name: 'Technical Domain',
        section_type: 'TECHNICAL_MCQ',
        category: 'nonexistent-domain-xyz',
        topic_ids: ['nonexistent-topic-xyz'],
      },
      10,
      new Set(),
      5
    );
    assert.strictEqual(res.questionIds.length, 0);
  });

  // 8. Check 18 / S14 / S15 / S17 static source assertions
  check('S14/S15/S17/Check 07/10/18 static contract guards verified', () => {
    const ogSrc = fs.readFileSync('api/og-preview.js', 'utf8');
    assert(!ogSrc.includes('SUPABASE_SERVICE_ROLE_KEY'), 'og-preview.js must not fall back to service role key');
    assert(ogSrc.includes("in('college_id', ['PUBLIC', 'OPEN'])"), 'og-preview.js must restrict to public open exams');

    const uploadSrc = fs.readFileSync('api/upload-support-attachment.js', 'utf8');
    assert(!uploadSrc.includes("from('public_assets')"), 'upload-support-attachment.js must not use public_assets');
    assert(uploadSrc.includes("'support_attachments'"), 'upload-support-attachment.js must use private support_attachments');

    const execSrc = fs.readFileSync('api/execute-code.js', 'utf8');
    assert(execSrc.includes('runRes.statusId !== 3'), 'execute-code.js must require statusId === 3 before comparing');

    const authSrc = fs.readFileSync('frontend/src/contexts/AuthContext.tsx', 'utf8');
    assert(authSrc.includes('clearTpoLocalSessionCaches'), 'AuthContext must clear TPO local caches');

    const qrcSrc = fs.readFileSync('frontend/src/components/QuestionRichContent.tsx', 'utf8');
    assert(qrcSrc.includes("replace(/</g, '&lt;')"), 'Non-browser fallback must HTML-escape rather than partial regex strip');

    const shieldSrc = fs.readFileSync('frontend/src/utils/examBrowserShield.ts', 'utf8');
    assert(!shieldSrc.includes("el.tagName === 'INPUT'"), 'Exam shield must not blanket-exempt all INPUTs');
    assert(!shieldSrc.includes("el.tagName === 'TEXTAREA'"), 'Exam shield must not blanket-exempt all TEXTAREAs');
  });

  // 9. S01: Isolated SQL worker runs valid queries and enforces row limits & rejects client setup
  await checkAsync('S01: Isolated SQL worker executes safely and enforces max row limit', async () => {
    const okRes = await runSqlInIsolatedWorker({
      setupSql: 'CREATE TABLE t (id INT); INSERT INTO t VALUES (1), (2), (3);',
      cleanExec: 'SELECT id FROM t ORDER BY id',
      timeoutMs: 1000,
    });
    assert.strictEqual(okRes.ok, true);
    assert.deepStrictEqual(okRes.cols, ['id']);
    assert.deepStrictEqual(okRes.rows, [[1], [2], [3]]);

    const overflowRes = await runSqlInIsolatedWorker({
      setupSql: '',
      cleanExec: 'WITH RECURSIVE cnt(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM cnt WHERE x < 1000) SELECT x FROM cnt',
      timeoutMs: 1000,
    });
    assert.strictEqual(overflowRes.ok, false);
    assert(overflowRes.error && overflowRes.error.includes('maximum row limit'), `Unexpected error: ${overflowRes.error}`);
  });

  // 10. S07: Deterministic webhook event ID derivation
  check('S07: resolveWebhookEventId prefers x-razorpay-event-id and falls back deterministically', () => {
    const raw = Buffer.from('{"event":"payment.captured"}', 'utf8');
    assert.strictEqual(
      resolveWebhookEventId({ 'x-razorpay-event-id': 'evt_hdr_123' }, raw, { id: 'evt_body' }),
      'evt_hdr_123'
    );
    const h1 = resolveWebhookEventId({}, raw, {});
    const h2 = resolveWebhookEventId({}, raw, {});
    assert.strictEqual(h1, h2);
    assert(h1.startsWith('sha256_'));
  });

  // 11. S02/S06/S08/S09/S12/S16/CSP static contract guards
  check('S02/S06/S07/S08/S09/S12/S16/CSP static contract guards verified', () => {
    const campusSrc = fs.readFileSync('api/campus-exams.js', 'utf8');
    assert(!campusSrc.includes(".ilike('subject', `%${examId}%`)"), 'campus-exams must not delete contact_messages by substring');
    assert(!campusSrc.includes('const examCollegeId = existingExam?.college_id || targetCollegeId'), 'campus-exams must not fall back to caller collegeId');

    const verifySrc = fs.readFileSync('api/verify-payment.js', 'utf8');
    assert(verifySrc.includes('TERMINAL_REVOKED_STATES'), 'verify-payment must guard terminal revoked states');

    const webhookSrc = fs.readFileSync('api/webhook.js', 'utf8');
    assert(webhookSrc.includes('isMissingRpcError'), 'webhook must distinguish business rejection from missing RPC');
    assert(webhookSrc.includes('Partial refund revocation failure'), 'webhook must fail on partial refund errors');

    const likeSrc = fs.readFileSync('api/toggle-like.js', 'utf8');
    assert(!likeSrc.includes('req.query.userEmail'), 'toggle-like GET must not trust query userEmail');
    assert(!likeSrc.includes('userEmail } = req.body'), 'toggle-like POST must not trust body userEmail');

    const papersSrc = fs.readFileSync('api/get-papers.js', 'utf8');
    assert(!papersSrc.includes('is_free: idx === 0'), 'get-papers must not mark first legacy tab free by position');

    const vercelSrc = fs.readFileSync('vercel.json', 'utf8');
    assert(vercelSrc.includes('Content-Security-Policy-Report-Only'), 'vercel.json should include CSP report-only header');

    const consentSrc = fs.readFileSync('frontend/src/contexts/ConsentContext.tsx', 'utf8');
    assert(!consentSrc.includes('    localStorage.setItem(storageKey, JSON.stringify(r));\n    setRecord(r);'), 'ConsentContext persist must wrap localStorage.setItem in try/catch');

    const tpoSrc = fs.readFileSync('frontend/src/services/tpo.service.ts', 'utf8');
    assert(!tpoSrc.includes('access_passcode_hash: await sha256Text'), 'tpo.service.ts must not write unkeyed passcode hash');
    assert(!tpoSrc.includes("email: 'system-exam-backup@prepunite.internal'"), 'tpo.service.ts must not insert B2B_EXAM contact_messages backup');

    const examPageSrc = fs.readFileSync('frontend/src/pages/MockExamTestPage.tsx', 'utf8');
    assert(examPageSrc.includes('visibleSamplesOnly'), 'MockExamTestPage must strip hidden test cases from enriched exam problems');

    const codingWsSrc = fs.readFileSync('frontend/src/components/mock-exams/MockExamCodingWorkspace.tsx', 'utf8');
    assert(!codingWsSrc.includes('...(sqlSuite.hiddenCases'), 'MockExamCodingWorkspace must not flatten hidden SQL cases in exam UI');

    const targetKSql = fs.readFileSync('database/migrations/TARGET_K_DB_PERMISSIONS_AND_POLICIES.sql', 'utf8');
    assert(targetKSql.includes("'record_verified_coding_submission'"), 'TARGET_K must lock record_verified_coding_submission to service_role');
    assert(targetKSql.includes("'fulfill_payment_order'"), 'TARGET_K must lock fulfill_payment_order to service_role');
    assert(targetKSql.includes('trg_prevent_profile_insert_privilege_escalation'), 'TARGET_K must guard profile inserts');
    assert(targetKSql.includes("DROP POLICY IF EXISTS \"paper_tab_nodes_select_policy\""), 'TARGET_K must replace permissive paper_tab_nodes policy');
  });

  console.log('\n==================================================================');
  console.log(`VERDICT: ${failed === 0 ? 'PASS' : 'FAIL'} (${passed} passed, ${failed} failed)`);
  console.log('==================================================================');
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error('Unhandled error in test_audit_remediation:', err);
  process.exit(1);
});
