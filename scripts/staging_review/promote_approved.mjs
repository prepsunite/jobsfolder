/**
 * Promote reviewed & approved questions from scripts/staging_review/ back into live Supabase.
 * Usage:
 *   node scripts/staging_review/promote_approved.mjs --file approved_questions.json
 *   node scripts/staging_review/promote_approved.mjs --topic time-and-work
 */
import fs from 'node:fs';
import path from 'node:path';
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

async function main() {
  loadEnv();
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  const args = process.argv.slice(2);
  const fileIdx = args.indexOf('--file');
  const topicIdx = args.indexOf('--topic');

  let tqRows = [];
  let tmRows = [];

  if (fileIdx !== -1 && args[fileIdx + 1]) {
    const payload = JSON.parse(fs.readFileSync(path.resolve(args[fileIdx + 1]), 'utf8'));
    tqRows = payload.topic_questions || [];
    tmRows = payload.technical_mcqs || [];
  } else if (topicIdx !== -1 && args[topicIdx + 1]) {
    const tid = args[topicIdx + 1];
    const tqFile = path.resolve('scripts/staging_review/topic_questions', `${tid}.json`);
    const tmFile = path.resolve('scripts/staging_review/technical_mcqs', `${tid}.json`);
    if (fs.existsSync(tqFile)) tqRows = JSON.parse(fs.readFileSync(tqFile, 'utf8'));
    if (fs.existsSync(tmFile)) tmRows = JSON.parse(fs.readFileSync(tmFile, 'utf8'));
  } else {
    console.log('Usage:\n  node scripts/staging_review/promote_approved.mjs --file <approved_questions.json>\n  node scripts/staging_review/promote_approved.mjs --topic <topic_id>');
    process.exit(1);
  }

  for (let i = 0; i < tqRows.length; i += 100) {
    const { error } = await sb.from('topic_questions').upsert(tqRows.slice(i, i + 100), { onConflict: 'id' });
    if (error) throw error;
  }
  for (let i = 0; i < tmRows.length; i += 50) {
    const { error } = await sb.from('technical_mcqs').upsert(tmRows.slice(i, i + 50), { onConflict: 'id' });
    if (error) throw error;
  }

  console.log(`Promoted ${tqRows.length} topic_questions and ${tmRows.length} technical_mcqs to live Supabase.`);
}

main().catch((e) => {
  console.error('PROMOTE FAILED:', e.message || e);
  process.exit(1);
});
