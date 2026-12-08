import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createClient } from '@supabase/supabase-js';
import { CODING_GRAPHS_TREES_20 } from './data_coding_graphs_trees_20.mjs';
import { CODING_DP_DS_20 } from './data_coding_dp_ds_20.mjs';
import { MCQS_100 } from './data_mcqs_100.mjs';

function loadEnv() {
  const envPath = path.resolve(process.cwd(), '.env');
  const raw = fs.readFileSync(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    let v = trimmed.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    if (!process.env[k]) process.env[k] = v;
  }
}

function norm(s) {
  return String(s ?? '')
    .replace(/\r\n/g, '\n')
    .trim();
}

function verifyCodingProblems(problems) {
  console.log(`\n=== Verifying ${problems.length} Coding Problems (stdin -> stdout) ===`);
  const seenIds = new Set();
  const seenSlugs = new Set();
  let totalCases = 0;
  const failures = [];

  for (const p of problems) {
    if (seenIds.has(p.id)) failures.push(`Duplicate coding id: ${p.id}`);
    seenIds.add(p.id);
    if (seenSlugs.has(p.slug)) failures.push(`Duplicate coding slug: ${p.slug}`);
    seenSlugs.add(p.slug);

    if (!p.solutions?.python) {
      failures.push(`${p.id}: missing solutions.python`);
      continue;
    }

    const cases = [...(p.sample_cases || []), ...(p.hidden_test_cases || [])];
    if (cases.length !== 5) {
      failures.push(`${p.id}: expected 5 test cases, got ${cases.length}`);
    }

    for (let idx = 0; idx < cases.length; idx++) {
      totalCases++;
      const tc = cases[idx];
      const res = spawnSync('python', ['-c', p.solutions.python], {
        input: tc.input,
        encoding: 'utf8',
        timeout: 5000,
      });
      if (res.error) {
        failures.push(`${p.id} case #${idx + 1}: spawn error ${res.error.message}`);
        continue;
      }
      if (res.status !== 0) {
        failures.push(`${p.id} case #${idx + 1}: exit ${res.status} stderr=${norm(res.stderr)}`);
        continue;
      }
      const actual = norm(res.stdout);
      const expected = norm(tc.output);
      if (actual !== expected) {
        failures.push(`${p.id} case #${idx + 1}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
      }
    }
  }

  console.log(`Checked ${problems.length} problems / ${totalCases} test cases. Failures: ${failures.length}`);
  if (failures.length > 0) {
    for (const f of failures) console.error('  FAIL:', f);
    throw new Error(`Coding verification failed with ${failures.length} errors.`);
  }
}

function verifyMcqs(mcqs) {
  console.log(`\n=== Verifying ${mcqs.length} MCQs ===`);
  const seenIds = new Set();
  const failures = [];
  const byTopic = {};

  for (const m of mcqs) {
    if (seenIds.has(m.id)) failures.push(`Duplicate mcq id: ${m.id}`);
    seenIds.add(m.id);
    if (!Array.isArray(m.options) || m.options.length !== 4) {
      failures.push(`${m.id}: must have 4 options`);
    } else if (new Set(m.options.map((o) => String(o).trim())).size !== 4) {
      failures.push(`${m.id}: duplicate option text`);
    }
    if (!Number.isInteger(m.correct_option_index) || m.correct_option_index < 0 || m.correct_option_index > 3) {
      failures.push(`${m.id}: invalid correct_option_index ${m.correct_option_index}`);
    }
    if (!m.explanation || m.explanation.trim().length < 10) {
      failures.push(`${m.id}: missing or too-short explanation`);
    }
    if (!['MEDIUM', 'HARD'].includes(m.difficulty)) {
      failures.push(`${m.id}: invalid difficulty ${m.difficulty}`);
    }
    byTopic[m.topic_id] = (byTopic[m.topic_id] || 0) + 1;
  }

  console.log('MCQ topic breakdown:', byTopic);
  if (failures.length > 0) {
    for (const f of failures) console.error('  FAIL:', f);
    throw new Error(`MCQ verification failed with ${failures.length} errors.`);
  }
}

async function seedAndAudit(problems, mcqs) {
  loadEnv();
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');

  const supabase = createClient(url, key, { auth: { persistSession: false } });

  const codingRows = problems.map((p) => ({
    ...p,
    test_cases: p.sample_cases,
  }));

  console.log(`\nUpserting ${codingRows.length} rows into technical_problems...`);
  for (let i = 0; i < codingRows.length; i += 20) {
    const chunk = codingRows.slice(i, i + 20);
    const { error } = await supabase.from('technical_problems').upsert(chunk, { onConflict: 'id' });
    if (error) throw new Error(`technical_problems upsert error: ${error.message}`);
  }

  console.log(`Upserting ${mcqs.length} rows into technical_mcqs...`);
  for (let i = 0; i < mcqs.length; i += 50) {
    const chunk = mcqs.slice(i, i + 50);
    const { error } = await supabase.from('technical_mcqs').upsert(chunk, { onConflict: 'id' });
    if (error) throw new Error(`technical_mcqs upsert error: ${error.message}`);
  }

  // Post-seed audit
  const { data: tpRows, error: tpErr } = await supabase
    .from('technical_problems')
    .select('id, level, category, is_hidden, is_deleted')
    .eq('is_hidden', false)
    .eq('is_deleted', false);
  if (tpErr) throw tpErr;

  const { data: mcqRows, error: mcqErr } = await supabase
    .from('technical_mcqs')
    .select('id, topic_id, difficulty, is_hidden, is_deleted')
    .eq('is_hidden', false)
    .eq('is_deleted', false);
  if (mcqErr) throw mcqErr;

  const tpByLevel = {};
  const tpByCat = {};
  for (const r of tpRows) {
    tpByLevel[r.level] = (tpByLevel[r.level] || 0) + 1;
    tpByCat[r.category] = (tpByCat[r.category] || 0) + 1;
  }

  const mcqByDiff = {};
  const mcqByTopic = {};
  for (const r of mcqRows) {
    mcqByDiff[r.difficulty] = (mcqByDiff[r.difficulty] || 0) + 1;
    mcqByTopic[r.topic_id] = (mcqByTopic[r.topic_id] || 0) + 1;
  }

  console.log('\n=== POST-SEED SUPABASE AUDIT ===');
  console.log(`technical_problems active: ${tpRows.length}`);
  console.log('  by level:', tpByLevel);
  console.log('  by category:', tpByCat);
  console.log(`technical_mcqs active: ${mcqRows.length}`);
  console.log('  by difficulty:', mcqByDiff);
  console.log('  by topic_id:', mcqByTopic);
  console.log('\nVERDICT: PASS');
}

const CATEGORY_TO_TOPIC_ID = {
  NETWORK_GRAPH_ALGORITHMS: 'stage-10-graphs',
  HIERARCHICAL_STRUCTURES: 'stage-6-trees-bst',
  EXHAUSTIVE_SEARCH_DP: 'stage-9-dp-classics',
  SEARCH_INTERVALS: 'stage-5-binary-search',
  LINEAR_STRUCTURES: 'stage-4-stacks-queues',
};

function normalizeCodingProblem(raw, idx) {
  const { python, ...rest } = raw;
  const solutions = raw.solutions ? { ...raw.solutions } : { python };
  const normCase = (tc, isHidden) => ({
    input: tc.input,
    output: tc.output,
    expected_output: tc.expected_output ?? tc.output,
    is_hidden: tc.is_hidden ?? isHidden,
    ...(tc.explanation ? { explanation: tc.explanation } : {}),
  });
  const sample_cases = (raw.sample_cases || []).map((tc) => normCase(tc, false));
  const hidden_test_cases = (raw.hidden_test_cases || []).map((tc) => normCase(tc, true));
  return {
    ...rest,
    topic_id: CATEGORY_TO_TOPIC_ID[raw.category] ?? null,
    sample_input: raw.sample_input ?? sample_cases[0]?.input ?? '',
    sample_output: raw.sample_output ?? sample_cases[0]?.output ?? '',
    solutions,
    sample_cases,
    hidden_test_cases,
    test_cases: sample_cases,
    hints: raw.hints ?? [],
    company_tags: raw.company_tags ?? ['Google', 'Amazon', 'Microsoft'],
    is_hidden: false,
    is_deleted: false,
    sort_order: raw.sort_order ?? 980 + idx,
  };
}

async function main() {
  const allCoding = [...CODING_GRAPHS_TREES_20, ...CODING_DP_DS_20].map(normalizeCodingProblem);
  verifyCodingProblems(allCoding);
  verifyMcqs(MCQS_100);
  await seedAndAudit(allCoding, MCQS_100);
}

main().catch((err) => {
  console.error('VERDICT: FAIL ->', err.message || err);
  process.exit(1);
});
