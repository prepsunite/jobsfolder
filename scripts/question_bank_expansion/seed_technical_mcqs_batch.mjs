import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createClient } = require('../../frontend/node_modules/@supabase/supabase-js');

function loadEnv() {
  const raw = fs.readFileSync(path.resolve(process.cwd(), '.env'), 'utf8');
  const env = {};
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const eq = t.indexOf('=');
    if (eq < 0) continue;
    const k = t.slice(0, eq).trim();
    let v = t.slice(eq + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    env[k] = v;
  }
  return env;
}

function normQ(s) {
  return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

export async function runTechMcqSeeder({ modulePath, apply = false }) {
  const mod = await import(modulePath);
  const items = mod.TECH_MCQS || mod.default;
  assert.ok(Array.isArray(items) && items.length > 0, 'Module must export TECH_MCQS array');

  const seenIds = new Set();
  const seenQuestions = new Set();
  const counts = {};

  for (let i = 0; i < items.length; i++) {
    const m = items[i];
    const tag = `[${m.id || i + 1}]`;
    assert.ok(m.id && typeof m.id === 'string', `${tag} missing id`);
    assert.ok(!seenIds.has(m.id), `${tag} duplicate id`);
    seenIds.add(m.id);

    assert.ok(m.topic_id && m.topic_id.startsWith('mcq-'), `${tag} topic_id must start with mcq-`);
    assert.ok(m.topic_name && m.topic_category, `${tag} missing topic_name/topic_category`);
    assert.ok(m.question && m.question.trim().length >= 15, `${tag} question too short`);

    const nq = normQ(m.question);
    assert.ok(!seenQuestions.has(nq), `${tag} duplicate question text`);
    seenQuestions.add(nq);

    assert.ok(Array.isArray(m.options) && m.options.length === 4, `${tag} must have 4 options`);
    const cleaned = m.options.map((o) => String(o ?? '').trim());
    assert.ok(cleaned.every((o) => o.length > 0), `${tag} empty option`);
    assert.equal(new Set(cleaned.map((o) => o.toLowerCase())).size, 4, `${tag} duplicate options`);

    assert.ok(Number.isInteger(m.correct_option_index) && m.correct_option_index >= 0 && m.correct_option_index <= 3, `${tag} invalid correct_option_index`);
    assert.ok(m.explanation && m.explanation.trim().length >= 12, `${tag} missing explanation`);
    assert.ok(['BASIC', 'MEDIUM', 'HARD'].includes(m.difficulty), `${tag} invalid difficulty`);

    counts[m.topic_id] = (counts[m.topic_id] || 0) + 1;
  }

  console.log('Validated technical_mcqs by topic:', counts);

  if (!apply) {
    console.log(`[DRY-RUN] Ready to upsert ${items.length} technical_mcqs. Re-run with --apply to write.`);
    return;
  }

  const env = loadEnv();
  const sb = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  if (Array.isArray(mod.TECH_TOPICS_META) && mod.TECH_TOPICS_META.length > 0) {
    const { error: topicErr } = await sb
      .from('technical_topics')
      .upsert(mod.TECH_TOPICS_META, { onConflict: 'id' });
    if (topicErr) {
      throw new Error(`Upsert technical_topics failed: ${topicErr.message}`);
    }
    console.log(`Synced ${mod.TECH_TOPICS_META.length} parent technical_topics rows.`);
  }

  const rows = items.map((m, idx) => ({
    id: m.id,
    topic_id: m.topic_id,
    topic_name: m.topic_name,
    topic_category: m.topic_category,
    question: m.question.trim(),
    code_snippet: m.code_snippet ?? null,
    options: m.options.map((o) => String(o).trim()),
    correct_option_index: m.correct_option_index,
    explanation: m.explanation.trim(),
    company_tags: Array.isArray(m.company_tags) ? m.company_tags : ['Campus Drive'],
    difficulty: m.difficulty,
    is_hidden: false,
    is_deleted: false,
    sort_order: m.sort_order ?? idx + 1,
  }));

  for (let i = 0; i < rows.length; i += 50) {
    const chunk = rows.slice(i, i + 50);
    const { error } = await sb.from('technical_mcqs').upsert(chunk, { onConflict: 'id' });
    if (error) throw new Error(`Upsert technical_mcqs failed: ${error.message}`);
  }
  console.log(`SUCCESS: Upserted ${rows.length} verified rows into technical_mcqs.`);
}

if (process.argv[1] && process.argv[1].endsWith('seed_technical_mcqs_batch.mjs')) {
  const fileArg = process.argv[2];
  if (!fileArg) {
    console.error('Usage: node scripts/question_bank_expansion/seed_technical_mcqs_batch.mjs <data_file> [--apply]');
    process.exit(1);
  }
  const resolved = path.isAbsolute(fileArg) ? fileArg : path.resolve(process.cwd(), fileArg);
  const urlPath = new URL(`file:///${resolved.replace(/\\/g, '/')}`).href;
  const apply = process.argv.includes('--apply');
  runTechMcqSeeder({ modulePath: urlPath, apply }).catch((e) => {
    console.error('FATAL:', e.message || e);
    process.exit(1);
  });
}
