import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createClient } = require('../frontend/node_modules/@supabase/supabase-js');

function loadEnv(filePath) {
  return Object.fromEntries(
    fs.readFileSync(filePath, 'utf8')
      .split(/\r?\n/)
      .filter(Boolean)
      .filter((l) => !l.startsWith('#'))
      .map((l) => {
        const i = l.indexOf('=');
        return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^['"]|['"]$/g, '')];
      })
  );
}

const env = {
  ...(fs.existsSync('frontend/.env') ? loadEnv('frontend/.env') : {}),
  ...loadEnv('.env'),
};
const sb = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

async function fetchAll(table, select, filterFn) {
  const rows = [];
  const PAGE = 1000;
  let page = 0;
  while (true) {
    let q = sb.from(table).select(select).range(page * PAGE, (page + 1) * PAGE - 1);
    if (filterFn) q = filterFn(q);
    const { data, error } = await q;
    assert.ifError(error);
    if (!data || data.length === 0) break;
    rows.push(...data);
    if (data.length < PAGE) break;
    page++;
  }
  return rows;
}

async function runTests() {
  console.log('=== Verifying Full Question Bank Topic Completeness (Step 1) ===');

  const [aptTopics, topicQs, techMcqs, techTopics] = await Promise.all([
    fetchAll('aptitude_topics', 'id,name,category_slug,is_hidden'),
    fetchAll('topic_questions', 'id,topic_id,options,correct_answer,explanation,is_deleted,is_hidden', (q) =>
      q.or('is_deleted.is.null,is_deleted.eq.false').or('is_hidden.is.null,is_hidden.eq.false')
    ),
    fetchAll('technical_mcqs', 'id,topic_id,options,correct_option_index,explanation,is_deleted', (q) =>
      q.eq('is_deleted', false)
    ),
    fetchAll('technical_topics', 'id,track,category,name', (q) => q.eq('track', 'TECHNICAL_MCQS')),
  ]);

  // 1. Check ALL aptitude_topics are visible and have >= 12 active questions (zero 0-question gaps!)
  const qCounts = new Map();
  for (const q of topicQs) {
    qCounts.set(q.topic_id, (qCounts.get(q.topic_id) || 0) + 1);
  }

  const hiddenTopics = aptTopics.filter((t) => Boolean(t.is_hidden));
  assert.equal(
    hiddenTopics.length,
    0,
    `Found populated aptitude_topics still marked is_hidden=true: ${hiddenTopics.map((t) => t.id).join(', ')}`
  );

  const zeroOrLow = [];
  for (const t of aptTopics) {
    const cnt = qCounts.get(t.id) || 0;
    if (cnt < 12) zeroOrLow.push(`${t.id} (${t.category_slug}): ${cnt}`);
  }
  assert.equal(
    zeroOrLow.length,
    0,
    `Found aptitude topics with < 12 questions: ${zeroOrLow.join(', ')}`
  );

  // 1b. Check live get_aptitude_category_stats RPC reports >= 12 for EVERY topic
  const sbAnon = createClient(
    env.SUPABASE_URL || env.VITE_SUPABASE_URL,
    env.SUPABASE_ANON_KEY || env.VITE_SUPABASE_ANON_KEY,
    { auth: { persistSession: false } }
  );
  const categories = [...new Set(aptTopics.map((t) => t.category_slug))];
  const rpcCountsAll = {};
  for (const cat of categories) {
    const { data: rpcStats, error: rpcErr } = await sbAnon.rpc('get_aptitude_category_stats', {
      p_category_slug: cat,
    });
    assert.ifError(rpcErr);
    Object.assign(rpcCountsAll, rpcStats?.topic_counts || {});
  }
  const zeroRpc = aptTopics.filter((t) => Number(rpcCountsAll[t.id] || 0) < 12).map((t) => `${t.id}:${rpcCountsAll[t.id] || 0}`);
  assert.equal(
    zeroRpc.length,
    0,
    `Found aptitude topics with < 12 questions in get_aptitude_category_stats RPC: ${zeroRpc.join(', ')}`
  );

  // 2. Check ALL 14 Technical MCQ subjects exist in both technical_topics and technical_mcqs with >= 15 Qs
  const expectedTechMcqSubjects = [
    'mcq-c-programming',
    'mcq-cpp-programming',
    'mcq-java-programming',
    'mcq-python-programming',
    'mcq-oops-concepts',
    'mcq-database-systems',
    'mcq-operating-systems',
    'mcq-computer-networks',
    'mcq-data-structures',
    'mcq-pseudo-code',
    'mcq-behavioral-sjt',
    'mcq-cloud-security-office',
    'mcq-embedded-vlsi-arch',
    'mcq-quant-math',
  ];

  const techTopicSet = new Set(techTopics.map((t) => t.id));
  const techMcqCounts = new Map();
  for (const m of techMcqs) {
    techMcqCounts.set(m.topic_id, (techMcqCounts.get(m.topic_id) || 0) + 1);
    assert.ok(Array.isArray(m.options) && m.options.length === 4, `${m.id}: options invalid`);
    assert.ok(
      Number.isInteger(m.correct_option_index) && m.correct_option_index >= 0 && m.correct_option_index <= 3,
      `${m.id}: invalid correct_option_index`
    );
  }

  for (const subj of expectedTechMcqSubjects) {
    assert.ok(techTopicSet.has(subj), `Missing parent technical_topics row for ${subj}`);
    const cnt = techMcqCounts.get(subj) || 0;
    assert.ok(cnt >= 15, `Expected >= 15 MCQs for ${subj}, found ${cnt}`);
  }

  console.log(`VERDICT: PASS`);
  console.log(`- Aptitude Topics Populated: ${aptTopics.length}/${aptTopics.length} (0 empty topics)`);
  console.log(`- Active topic_questions: ${topicQs.length}`);
  console.log(`- Technical MCQ Subjects Populated: ${expectedTechMcqSubjects.length}/${expectedTechMcqSubjects.length}`);
  console.log(`- Active technical_mcqs: ${techMcqs.length}`);
}

runTests().catch((err) => {
  console.error('VERDICT: FAIL -', err.message || err);
  process.exit(1);
});
