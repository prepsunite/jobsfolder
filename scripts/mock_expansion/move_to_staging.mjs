import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

function loadEnv() {
  const raw = fs.readFileSync(path.resolve(process.cwd(), '.env'), 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const eq = t.indexOf('=');
    if (eq < 0) continue;
    const k = t.slice(0, eq).trim();
    let v = t.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (!process.env[k]) process.env[k] = v;
  }
}

function detUuid(topicId, qNum) {
  const hex = crypto.createHash('md5').update(`prepunite::${topicId}::${qNum}`).digest('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

async function main() {
  loadEnv();
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  const STAGING_ROOT = path.resolve('scripts/staging_review');
  const STAGING_TQ = path.join(STAGING_ROOT, 'topic_questions');
  const STAGING_TM = path.join(STAGING_ROOT, 'technical_mcqs');
  fs.mkdirSync(STAGING_TQ, { recursive: true });
  fs.mkdirSync(STAGING_TM, { recursive: true });

  // 1. Collect exact IDs & rows of the 5,001 added topic_questions from Supabase
  const defs = JSON.parse(fs.readFileSync('scripts/mock_expansion/topic_deficits.json', 'utf8'));
  const expectedTqIds = new Set();
  for (const d of defs) {
    const p = path.resolve('scripts/mock_expansion/topic_qbank', `${d.topic_id}.json`);
    if (!fs.existsSync(p)) continue;
    const arr = JSON.parse(fs.readFileSync(p, 'utf8'));
    arr.forEach((q, i) => {
      const qn = q.question_number ?? (d.start_qnum + i);
      expectedTqIds.add(q.id ?? detUuid(d.topic_id, qn));
    });
  }

  // Fetch all >= 2026-11-28 rows from topic_questions in Supabase so staging captures live DB state
  let stagedTqRows = [];
  let from = 0;
  while (true) {
    const { data, error } = await sb
      .from('topic_questions')
      .select('*')
      .gte('created_at', '2026-11-28T00:00:00Z')
      .range(from, from + 999);
    if (error) throw error;
    if (!data || !data.length) break;
    stagedTqRows = stagedTqRows.concat(data);
    if (data.length < 1000) break;
    from += 1000;
  }

  // Cross-verify every fetched row is indeed one of our deterministic IDs
  const unexpectedTq = stagedTqRows.filter((r) => !expectedTqIds.has(r.id));
  if (unexpectedTq.length > 0) {
    throw new Error(`Safety abort: found ${unexpectedTq.length} rows created >= 2026-11-28 not in our expansion set!`);
  }
  console.log(`Verified ${stagedTqRows.length} topic_questions rows match our deterministic expansion IDs.`);

  // Write per-topic staging JSONs
  const tqByTopic = {};
  for (const r of stagedTqRows) {
    if (!tqByTopic[r.topic_id]) tqByTopic[r.topic_id] = [];
    tqByTopic[r.topic_id].push(r);
  }
  for (const [tid, rows] of Object.entries(tqByTopic)) {
    rows.sort((a, b) => (a.question_number || 0) - (b.question_number || 0));
    fs.writeFileSync(path.join(STAGING_TQ, `${tid}.json`), JSON.stringify(rows, null, 2));
  }

  // 2. Fetch all 400 *-exp-* technical_mcqs from Supabase
  const { data: stagedTmRows, error: tmErr } = await sb
    .from('technical_mcqs')
    .select('*')
    .like('id', '%-exp-%');
  if (tmErr) throw tmErr;
  console.log(`Verified ${stagedTmRows.length} technical_mcqs (*-exp-*) rows to stage.`);

  const tmByTopic = {};
  for (const r of stagedTmRows) {
    if (!tmByTopic[r.topic_id]) tmByTopic[r.topic_id] = [];
    tmByTopic[r.topic_id].push(r);
  }
  for (const [tid, rows] of Object.entries(tmByTopic)) {
    rows.sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
    fs.writeFileSync(path.join(STAGING_TM, `${tid}.json`), JSON.stringify(rows, null, 2));
  }

  // 3. Build single offline JS bundle for review_portal.html (zero CORS over file://)
  const portalBundle = {
    generatedAt: new Date().toISOString(),
    topicQuestionsCount: stagedTqRows.length,
    technicalMcqsCount: stagedTmRows.length,
    topicQuestions: tqByTopic,
    technicalMcqs: tmByTopic,
  };
  fs.writeFileSync(
    path.join(STAGING_ROOT, 'staged_data.js'),
    `window.STAGED_BANK = ${JSON.stringify(portalBundle)};\n`
  );
  console.log(`Wrote offline review bundle -> scripts/staging_review/staged_data.js`);

  // 4. Delete staged rows from live Supabase tables in safe chunks
  const tqIds = stagedTqRows.map((r) => r.id);
  for (let i = 0; i < tqIds.length; i += 200) {
    const chunk = tqIds.slice(i, i + 200);
    const { error } = await sb.from('topic_questions').delete().in('id', chunk);
    if (error) throw new Error(`Delete topic_questions chunk ${i} failed: ${error.message}`);
  }
  console.log(`Removed ${tqIds.length} added rows from live topic_questions.`);

  const tmIds = stagedTmRows.map((r) => r.id);
  for (let i = 0; i < tmIds.length; i += 100) {
    const chunk = tmIds.slice(i, i + 100);
    const { error } = await sb.from('technical_mcqs').delete().in('id', chunk);
    if (error) throw new Error(`Delete technical_mcqs chunk ${i} failed: ${error.message}`);
  }
  console.log(`Removed ${tmIds.length} *-exp-* rows from live technical_mcqs.`);

  // 5. Post-cleanup audit on live Supabase
  let remTq = [];
  from = 0;
  while (true) {
    const { data, error } = await sb
      .from('topic_questions')
      .select('topic_id')
      .eq('is_hidden', false)
      .eq('is_deleted', false)
      .range(from, from + 999);
    if (error) throw error;
    if (!data || !data.length) break;
    remTq = remTq.concat(data);
    if (data.length < 1000) break;
    from += 1000;
  }
  const remTqTopics = new Set(remTq.map((r) => r.topic_id)).size;

  const { data: remTm, error: remTmErr } = await sb
    .from('technical_mcqs')
    .select('topic_id, difficulty')
    .eq('is_hidden', false)
    .eq('is_deleted', false);
  if (remTmErr) throw remTmErr;

  const tmByDiff = {};
  for (const r of remTm) tmByDiff[r.difficulty] = (tmByDiff[r.difficulty] || 0) + 1;

  console.log('\n=== POST-ROLLBACK LIVE SUPABASE AUDIT ===');
  console.log(`topic_questions active: ${remTq.length} across ${remTqTopics} topics (expected original: 4999 across 100 topics)`);
  console.log(`technical_mcqs active: ${remTm.length} (${JSON.stringify(tmByDiff)}) (expected: 600)`);
  if (remTq.length !== 4999 || remTm.length !== 600) {
    throw new Error(`Unexpected post-rollback counts: tq=${remTq.length}, tm=${remTm.length}`);
  }
  console.log('VERDICT: PASS');
}

main().catch((e) => {
  console.error('ROLLBACK FAILED:', e.message || e);
  process.exit(1);
});
