/**
 * Seed all topic_questions JSON files from topic_qbank/ into Supabase.
 * Run after all JSON files are generated and validated.
 * Idempotent via upsert — safe to re-run.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

function detUuid(topicId, qNum) {
  const hex = crypto.createHash('md5').update(`prepunite::${topicId}::${qNum}`).digest('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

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

async function main() {
  loadEnv();
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  const QBANK_DIR = path.resolve('scripts/mock_expansion/topic_qbank');
  const defs = JSON.parse(fs.readFileSync('scripts/mock_expansion/topic_deficits.json', 'utf8'));
  const defMap = Object.fromEntries(defs.map((d) => [d.topic_id, d]));

  const files = fs.readdirSync(QBANK_DIR).filter((f) => f.endsWith('.json'));
  let totalInserted = 0;
  let totalFailed = 0;

  for (const fname of files) {
    const tid = fname.replace('.json', '');
    const def = defMap[tid];
    if (!def) {
      console.log(`SKIP ${tid}: not in deficits manifest`);
      continue;
    }

    let arr;
    try {
      arr = JSON.parse(fs.readFileSync(path.join(QBANK_DIR, fname), 'utf8'));
    } catch (e) {
      console.error(`BROKEN JSON ${tid}:`, e.message);
      totalFailed++;
      continue;
    }

    // Normalize rows for Supabase
    const rows = arr.map((q, i) => {
      const qNum = q.question_number ?? (def.start_qnum + i);
      return {
        id: q.id ?? detUuid(tid, qNum),
        topic_id: tid,
        company_slug: q.company_slug ?? 'general',
        statement: q.statement,
        options: typeof q.options === 'string' ? q.options : JSON.stringify(q.options),
        correct_answer: q.correct_answer,
        explanation: q.explanation ?? '',
        structured_explanation: typeof q.structured_explanation === 'string'
          ? q.structured_explanation
          : JSON.stringify(q.structured_explanation ?? {}),
        difficulty: ['MEDIUM', 'HARD'].includes(q.difficulty) ? q.difficulty : 'MEDIUM',
        difficulty_level: q.difficulty_level ?? (q.difficulty === 'HARD' ? 3 : 2),
        question_number: qNum,
        is_hidden: false,
        is_deleted: false,
      };
    });

    // Upsert in chunks of 100
    for (let i = 0; i < rows.length; i += 100) {
      const chunk = rows.slice(i, i + 100);
      const { error } = await sb
        .from('topic_questions')
        .upsert(chunk, { onConflict: 'id' });
      if (error) {
        console.error(`UPSERT ERROR ${tid} chunk ${i}: ${error.message}`);
        totalFailed += chunk.length;
      } else {
        totalInserted += chunk.length;
      }
    }
    console.log(`Seeded ${rows.length} questions for ${tid}`);
  }

  console.log(`\n=== SEED COMPLETE ===`);
  console.log(`Inserted: ${totalInserted}, Failed: ${totalFailed}`);

  // Post-seed audit
  let allTq = [];
  let from = 0;
  while (true) {
    const { data, error } = await sb
      .from('topic_questions')
      .select('topic_id')
      .eq('is_hidden', false)
      .eq('is_deleted', false)
      .range(from, from + 999);
    if (error) throw error;
    if (!data || !data.length) break;
    allTq = allTq.concat(data);
    if (data.length < 1000) break;
    from += 1000;
  }

  const counts = {};
  for (const r of allTq) counts[r.topic_id] = (counts[r.topic_id] || 0) + 1;
  const under100 = Object.entries(counts).filter(([, c]) => c < 100);

  console.log(`\n=== POST-SEED AUDIT ===`);
  console.log(`Total active topic_questions: ${allTq.length}`);
  console.log(`Topics at 100+: ${Object.keys(counts).length - under100.length}`);
  if (under100.length) {
    console.log(`Still under 100 (${under100.length}):`, under100.map(([t, c]) => `${t}:${c}`).join(', '));
  } else {
    console.log(`VERDICT: PASS — All topics >= 100 questions`);
  }
}

main().catch((e) => {
  console.error('SEED FAILED:', e.message || e);
  process.exit(1);
});
