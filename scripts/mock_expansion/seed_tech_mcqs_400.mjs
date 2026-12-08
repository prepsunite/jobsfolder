import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

function loadEnv() {
  const raw = fs.readFileSync(path.resolve(process.cwd(), '.env'), 'utf8');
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

async function main() {
  const dir = path.resolve(process.cwd(), 'scripts/mock_expansion/tech_mcqs');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
  const allRows = [];
  const seenIds = new Set();
  const failures = [];

  for (const f of files) {
    const arr = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!Array.isArray(arr)) {
      failures.push(`${f}: not an array`);
      continue;
    }
    for (const m of arr) {
      if (!m.id || seenIds.has(m.id)) failures.push(`${f}: duplicate or missing id ${m.id}`);
      seenIds.add(m.id);
      if (!Array.isArray(m.options) || m.options.length !== 4) {
        failures.push(`${m.id}: must have 4 options`);
      } else if (new Set(m.options.map((x) => String(x).trim())).size !== 4) {
        failures.push(`${m.id}: duplicate option text`);
      }
      if (!Number.isInteger(m.correct_option_index) || m.correct_option_index < 0 || m.correct_option_index > 3) {
        failures.push(`${m.id}: invalid correct_option_index ${m.correct_option_index}`);
      }
      if (!m.explanation || String(m.explanation).trim().length < 5) {
        failures.push(`${m.id}: missing explanation`);
      }
      if (!['MEDIUM', 'HARD'].includes(m.difficulty)) {
        failures.push(`${m.id}: invalid difficulty ${m.difficulty}`);
      }
      allRows.push({
        id: m.id,
        topic_id: m.topic_id,
        topic_name: m.topic_name,
        topic_category: m.topic_category,
        question: m.question,
        code_snippet: m.code_snippet ?? null,
        options: m.options.map((o) => String(o)),
        correct_option_index: m.correct_option_index,
        explanation: m.explanation,
        company_tags: Array.isArray(m.company_tags) ? m.company_tags : ['Google', 'Amazon'],
        difficulty: m.difficulty,
        is_hidden: false,
        is_deleted: false,
        sort_order: m.sort_order,
      });
    }
  }

  console.log(`Validated ${allRows.length} MCQs across ${files.length} files. Failures: ${failures.length}`);
  if (failures.length) {
    for (const err of failures.slice(0, 20)) console.error('  FAIL:', err);
    process.exit(1);
  }

  loadEnv();
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  for (let i = 0; i < allRows.length; i += 50) {
    const chunk = allRows.slice(i, i + 50);
    const { error } = await sb.from('technical_mcqs').upsert(chunk, { onConflict: 'id' });
    if (error) throw new Error(`Upsert failed at ${i}: ${error.message}`);
  }

  const { data: audit, error: aErr } = await sb
    .from('technical_mcqs')
    .select('topic_id, difficulty')
    .eq('is_hidden', false)
    .eq('is_deleted', false);
  if (aErr) throw aErr;

  const byTopic = {};
  const byDiff = {};
  for (const r of audit) {
    byTopic[r.topic_id] = (byTopic[r.topic_id] || 0) + 1;
    byDiff[r.difficulty] = (byDiff[r.difficulty] || 0) + 1;
  }

  console.log('=== POST-SEED technical_mcqs AUDIT ===');
  console.log('Total active:', audit.length);
  console.log('By difficulty:', byDiff);
  console.log('By topic:', byTopic);
  const under100 = Object.entries(byTopic).filter(([, c]) => c < 100);
  if (under100.length > 0) {
    throw new Error(`Topics still under 100: ${JSON.stringify(under100)}`);
  }
  console.log('VERDICT: PASS (All 10 technical_mcqs topics >= 100)');
}

main().catch((e) => {
  console.error('VERDICT: FAIL ->', e.message || e);
  process.exit(1);
});
