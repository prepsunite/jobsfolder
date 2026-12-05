#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import {
  ESSAY_PROMPTS as API_ESSAY_PROMPTS,
  evaluateEssayResponse,
  getEssayPromptById,
  sanitizeEssayPromptForExam,
} from '../api/_essayPrompts.js';
import { poolSectionQuestionsServer } from '../api/_examPooling.js';
import { executeProblemAgainstDb } from '../api/execute-code.js';
import { sanitizeExamQuestionRow, verifyCodingVerdict } from '../api/_examSecurity.js';

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const out = {};
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const idx = line.indexOf('=');
    if (idx > 0 && !line.trim().startsWith('#')) {
      out[line.slice(0, idx).trim()] = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
    }
  }
  return out;
}

const env = {
  ...parseEnvFile('frontend/.env'),
  ...parseEnvFile('.env'),
  ...parseEnvFile('.env.vercel'),
  ...process.env,
};

const supabaseUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY || env.VITE_SUPABASE_ANON_KEY;
assert(supabaseUrl && supabaseKey, 'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');

const supabaseAdmin = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

console.log('=== Step 2 Mock SQL & Essay Engine Verification ===');

// 1. Verify API vs Frontend essay prompt parity
const feEssaySource = fs.readFileSync('frontend/src/services/essayPromptsData.ts', 'utf8');
const feIds = Array.from(feEssaySource.matchAll(/id:\s*'(essay-[a-z0-9-]+)'/g)).map((m) => m[1]);
const apiIds = API_ESSAY_PROMPTS.map((p) => p.id);
assert.equal(apiIds.length, 28, `Expected 28 API essay prompts, got ${apiIds.length}`);
assert.deepEqual(feIds, apiIds, 'Frontend essayPromptsData.ts IDs must match api/_essayPrompts.js 1:1');
console.log('PASS [1/6]: Essay Prompt Bank parity verified (28/28 IDs match between api/ and frontend/)');

// 2. Verify Essay & Email rubric evaluation (empty, spam, valid essay, valid email)
const essayPrompt = getEssayPromptById('essay-tech-1');
const emailPrompt = getEssayPromptById('essay-email-1');
assert(essayPrompt && emailPrompt, 'Prompt lookup failed');

const emptyRes = evaluateEssayResponse(essayPrompt, '', 20);
assert.equal(emptyRes.marksEarned, 0);
assert.equal(emptyRes.isPassed, false);

const spamRes = evaluateEssayResponse(essayPrompt, 'the '.repeat(190), 20);
assert.equal(spamRes.isPassed, false, 'Spam repetition should not pass');
assert(spamRes.marksEarned <= 4, `Spam should be heavily penalized, got ${spamRes.marksEarned}`);

const goodEssay = `Generative AI coding assistants have reshaped software engineering workflows for recent graduates. On one hand, automated code scaffolding and boilerplate generation improve daily productivity and accelerate testing cycles. Teams can iterate faster while exploring unfamiliar APIs with clear documentation support.

However, relying uncritically on AI suggestions can weaken foundational debugging intuition and problem decomposition skills. When generated snippets contain subtle edge-case flaws or security vulnerabilities, engineers must understand underlying data structures, control flow, and system constraints to diagnose issues effectively.

Therefore, early-career developers should adopt disciplined engineering habits: review every generated line carefully, write adversarial unit tests independently, and practice core problem-solving manually. Balanced with strong code review culture and mentorship, AI co-pilots amplify human judgment rather than replacing fundamental learning.`;

const goodEssayRes = evaluateEssayResponse(essayPrompt, goodEssay, 20);
assert.equal(goodEssayRes.isPassed, true, `Expected well-structured essay to pass, got feedback: ${goodEssayRes.feedback.join('; ')}`);
assert(goodEssayRes.marksEarned >= 12, `Expected strong marks >= 12/20, got ${goodEssayRes.marksEarned}`);

const goodEmail = `Subject: Revised Timeline for Payment Webhook Integration

Dear Arjun,

I am writing to share a 3-day schedule adjustment for the payment webhook module. Yesterday our integration test suite encountered sustained downtime in the partner sandbox environment, preventing end-to-end signature verification.

To mitigate further delay, I have already completed local mock handlers and unit assertions for retry idempotency. Additionally, our QA lead has prioritized automated staging verification as soon as the sandbox stabilizes tomorrow morning. We now target final delivery and test sign-off by Friday at 4:00 PM.

Please let me know if you would like to review our interim test logs ahead of Friday's release window.

Best regards,
Rohan`;

const goodEmailRes = evaluateEssayResponse(emailPrompt, goodEmail, 20);
assert.equal(goodEmailRes.isPassed, true, `Expected well-structured email to pass, got feedback: ${goodEmailRes.feedback.join('; ')}`);

const hiddenPromptSanitized = sanitizeEssayPromptForExam(essayPrompt, false);
assert.equal('sample_outline' in hiddenPromptSanitized, false, 'Exam prompt must omit reference sample_outline during test');
const reviewPromptSanitized = sanitizeEssayPromptForExam(essayPrompt, true);
assert(reviewPromptSanitized.sample_outline.length > 20, 'Review prompt must expose sample_outline post-submission');
console.log(`PASS [2/6]: Deterministic Essay & Email rubric scoring verified (Good essay: ${goodEssayRes.marksEarned}/20, Good email: ${goodEmailRes.marksEarned}/20, Spam blocked: ${spamRes.marksEarned}/20)`);

// 3. Verify server Essay pooling
const usedEssayIds = new Set();
const pooledEssay = await poolSectionQuestionsServer(
  supabaseAdmin,
  { name: 'Written Communication', section_type: 'ESSAY', category: 'essay', topic_ids: ['EMAIL_WRITING', 'TECHNOLOGY_ETHICS'] },
  4,
  usedEssayIds,
  2
);
assert.equal(pooledEssay.isEssaySection, true);
assert.equal(pooledEssay.questionIds.length, 4);
assert(pooledEssay.questionIds.every((id) => id.startsWith('essay-')), 'Pooled essay IDs must start with essay-');
console.log(`PASS [3/6]: Server Essay section pooling verified (${pooledEssay.questionIds.join(', ')})`);

// 4. Verify live SQL section pooling from Supabase technical_problems (track = SQL_PRACTICE)
const usedSqlIds = new Set();
const pooledSql = await poolSectionQuestionsServer(
  supabaseAdmin,
  {
    name: 'SQL Database Assessment',
    section_type: 'SQL',
    coding_track: 'SQL_PRACTICE',
    category: 'sql',
    topic_ids: ['SQL_JOINS', 'SQL_WINDOW_FUNCTIONS', 'SQL_ADVANCED'],
  },
  6,
  usedSqlIds,
  3
);
assert.equal(pooledSql.isCodingSection, true);
assert.equal(pooledSql.isSqlSection, true);
assert.equal(pooledSql.questionIds.length, 6, `Expected 6 SQL problems pooled, got ${pooledSql.questionIds.length}`);
assert(pooledSql.questionIds.every((id) => id.startsWith('sql-')), `Expected sql-* problem IDs, got ${pooledSql.questionIds.join(', ')}`);
console.log(`PASS [4/6]: Live SQL section pooling verified (${pooledSql.questionIds.join(', ')})`);

// 5. Verify sanitizeExamQuestionRow preserves SQL track and hides hidden cases
const { data: sqlAdvRow, error: sqlFetchErr } = await supabaseAdmin
  .from('technical_problems')
  .select('id, track, title, description, constraints, sample_input, sample_output, sample_cases, hidden_test_cases, test_cases, explanation, solutions, level, category')
  .eq('id', 'sql-adv-5')
  .single();
assert(!sqlFetchErr && sqlAdvRow, `Failed to fetch sql-adv-5: ${sqlFetchErr?.message}`);
const sanitizedSql = sanitizeExamQuestionRow(sqlAdvRow, 'technical_problems');
assert.equal(sanitizedSql.track, 'SQL_PRACTICE');
assert.equal(sanitizedSql.isSqlProblem, true);
assert.equal(sanitizedSql.test_cases.length, 2, 'Sanitized exam SQL problem should expose only the 2 visible sample cases');
console.log('PASS [5/6]: SQL problem sanitization preserves SQL_PRACTICE track without leaking hidden datasets');

// 6. Verify authoritative SQL execution + HMAC verdictToken signing & verification
const validSqlSolution = sqlAdvRow.solutions.sql;
const execPass = await executeProblemAgainstDb({
  supabaseAdmin,
  problemId: 'sql-adv-5',
  language: 'sql',
  sourceCode: validSqlSolution,
  userEmail: 'test-candidate@prepunite.in',
  attemptId: 'att-sql-verify-1',
  examMode: true,
  isSubmit: true,
});
assert.equal(execPass.status, 'ACCEPTED', `Expected ACCEPTED for sql-adv-5 reference solution, got ${execPass.status}`);
assert.equal(execPass.passedCount, 5, `Expected 5/5 SQL test cases passed, got ${execPass.passedCount}/${execPass.totalCount}`);
assert.equal(execPass.totalCount, 5);
if (execPass.verdictToken) {
  const tokenCheck = verifyCodingVerdict(execPass.verdictToken, {
    attemptId: 'att-sql-verify-1',
    problemId: 'sql-adv-5',
    sourceCode: validSqlSolution,
    userEmail: 'test-candidate@prepunite.in',
  });
  assert.equal(tokenCheck.valid, true, `Expected valid HMAC SQL verdictToken: ${tokenCheck.reason}`);
  assert.equal(tokenCheck.passedCount, 5);
}

const execForbidden = await executeProblemAgainstDb({
  supabaseAdmin,
  problemId: 'sql-adv-5',
  language: 'sql',
  sourceCode: 'DROP TABLE game_activity;',
  userEmail: 'test-candidate@prepunite.in',
  attemptId: 'att-sql-verify-1',
  examMode: true,
  isSubmit: true,
});
assert.equal(execForbidden.status, 'COMPILATION_ERROR');
assert.equal(execForbidden.passedCount, 0);

const execWrong = await executeProblemAgainstDb({
  supabaseAdmin,
  problemId: 'sql-adv-5',
  language: 'sql',
  sourceCode: 'SELECT 0.0 AS d1_retention_pct;',
  userEmail: 'test-candidate@prepunite.in',
  attemptId: 'att-sql-verify-1',
  examMode: true,
  isSubmit: true,
});
assert.equal(execWrong.status, 'WRONG_ANSWER');
assert(execWrong.passedCount < 5);

console.log(`PASS [6/6]: Server SQLite engine executed sql-adv-5 (${execPass.passedCount}/5 PASS, DROP blocked, wrong answer rejected)`);
console.log('\nVERDICT: PASS');
