import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createClient } = require('../../frontend/node_modules/@supabase/supabase-js');

export function detUuid(topicId, qNum) {
  const hex = crypto.createHash('md5').update(`prepunite::curated::${topicId}::${qNum}`).digest('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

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

function normStmt(s) {
  return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

export function validateQuestionItems(items, expectedTopicIds) {
  const seenStmts = new Set();
  const counts = {};

  for (let i = 0; i < items.length; i++) {
    const q = items[i];
    const tag = `[${q.topic_id || '?'} #${i + 1}]`;
    assert.ok(q.topic_id && typeof q.topic_id === 'string', `${tag} missing topic_id`);
    if (expectedTopicIds) {
      assert.ok(expectedTopicIds.has(q.topic_id), `${tag} unknown topic_id: ${q.topic_id}`);
    }
    assert.ok(q.statement && q.statement.trim().length >= 15, `${tag} statement too short`);
    const ns = normStmt(q.statement);
    assert.ok(!seenStmts.has(ns), `${tag} duplicate statement in batch: ${q.statement.slice(0, 60)}`);
    seenStmts.add(ns);

    assert.ok(Array.isArray(q.options) && q.options.length === 4, `${tag} must have 4 options`);
    const cleanedOpts = q.options.map((o) => String(o ?? '').trim());
    assert.ok(cleanedOpts.every((o) => o.length > 0), `${tag} empty option`);
    assert.equal(new Set(cleanedOpts.map((o) => o.toLowerCase())).size, 4, `${tag} duplicate options`);

    assert.ok(
      Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 3,
      `${tag} invalid correctIndex: ${q.correctIndex}`
    );
    assert.ok(q.explanation && q.explanation.trim().length >= 25, `${tag} explanation too short (<25 chars)`);
    assert.ok(!/\b(TODO|TBD|FIXME)\b|\?\?\?/.test(q.statement + ' ' + q.explanation), `${tag} placeholder text found`);
    assert.ok(['EASY', 'MEDIUM', 'HARD'].includes(q.difficulty), `${tag} invalid difficulty: ${q.difficulty}`);

    if (q.structured?.finalAnswer !== undefined) {
      assert.equal(
        String(q.structured.finalAnswer).trim(),
        cleanedOpts[q.correctIndex],
        `${tag} finalAnswer mismatch: expected "${cleanedOpts[q.correctIndex]}", got "${q.structured.finalAnswer}"`
      );
    }

    counts[q.topic_id] = (counts[q.topic_id] || 0) + 1;
  }

  return counts;
}

export async function runTopicSeeder({ modulePath, apply = false }) {
  const mod = await import(modulePath);
  const items = mod.QUESTIONS || mod.default;
  const slotStartByTopic = mod.SLOT_START_BY_TOPIC || {};
  assert.ok(Array.isArray(items) && items.length > 0, 'Module must export QUESTIONS array');

  const env = loadEnv();
  const sb = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  const { data: topics, error: topErr } = await sb.from('aptitude_topics').select('id');
  if (topErr) throw topErr;
  const validTopicIds = new Set(topics.map((t) => t.id));

  const counts = validateQuestionItems(items, validTopicIds);
  console.log('Validated local items by topic:', counts);

  // Per-topic question numbering starting from max existing + 1 OR deterministic slot
  const byTopic = new Map();
  for (const q of items) {
    if (!byTopic.has(q.topic_id)) byTopic.set(q.topic_id, []);
    byTopic.get(q.topic_id).push(q);
  }

  const rowsToUpsert = [];
  for (const [topicId, list] of byTopic.entries()) {
    const { data: existing, error: exErr } = await sb
      .from('topic_questions')
      .select('id,statement,question_number')
      .eq('topic_id', topicId)
      .or('is_deleted.is.null,is_deleted.eq.false');
    if (exErr) throw exErr;

    const existingStmts = new Set((existing || []).map((e) => normStmt(e.statement)));
    const usedQNums = new Set();
    let nextNum = (existing || []).reduce((mx, r) => Math.max(mx, r.question_number || 0), 0) + 1;
    const slotBase = Number.isInteger(slotStartByTopic[topicId]) ? slotStartByTopic[topicId] : 1;

    for (let idx = 0; idx < list.length; idx++) {
      const q = list[idx];
      const qNum = Number.isInteger(q.questionNumber) ? q.questionNumber : slotBase + idx;
      assert.ok(!usedQNums.has(qNum), `Duplicate questionNumber ${qNum} for ${topicId}`);
      usedQNums.add(qNum);
      const id = detUuid(topicId, qNum);
      const alreadyHasId = (existing || []).some((e) => e.id === id);
      if (!alreadyHasId && existingStmts.has(normStmt(q.statement))) {
        throw new Error(`Statement already exists in DB for ${topicId}: ${q.statement.slice(0, 60)}`);
      }

      const optsJson = JSON.stringify(
        q.options.map((text, k) => ({
          key: ['A', 'B', 'C', 'D'][k],
          text: String(text).trim(),
        }))
      );
      const correctText = String(q.options[q.correctIndex]).trim();
      const structuredObj = {
        given: q.structured?.given || [`Topic: ${topicId}`],
        steps: q.structured?.steps || [{ title: 'Analysis', content: q.explanation.trim() }],
        shortcut: q.structured?.shortcut || q.explanation.trim(),
        formulaUsed: q.structured?.formulaUsed || [],
        finalAnswer: correctText,
      };

      rowsToUpsert.push({
        id,
        topic_id: topicId,
        company_slug: q.company_slug || 'general',
        statement: q.statement.trim(),
        options: optsJson,
        correct_answer: q.correctIndex,
        explanation: q.explanation.trim(),
        structured_explanation: JSON.stringify(structuredObj),
        difficulty: q.difficulty,
        difficulty_level: q.difficulty === 'EASY' ? 1 : q.difficulty === 'HARD' ? 3 : 2,
        question_number: alreadyHasId ? qNum : nextNum++,
        is_hidden: false,
        is_deleted: false,
      });
    }
  }

  if (!apply) {
    console.log(`[DRY-RUN] Ready to upsert ${rowsToUpsert.length} validated rows. Re-run with --apply to write.`);
    return;
  }

  for (let i = 0; i < rowsToUpsert.length; i += 50) {
    const chunk = rowsToUpsert.slice(i, i + 50);
    const { error } = await sb.from('topic_questions').upsert(chunk, { onConflict: 'id' });
    if (error) throw new Error(`Upsert failed: ${error.message}`);
  }
  const seededTopicIds = [...byTopic.keys()];
  const { error: unhideErr } = await sb
    .from('aptitude_topics')
    .update({ is_hidden: false })
    .in('id', seededTopicIds);
  if (unhideErr) throw new Error(`Unhide aptitude_topics failed: ${unhideErr.message}`);

  console.log(`SUCCESS: Upserted ${rowsToUpsert.length} verified rows into topic_questions and ensured ${seededTopicIds.length} topics are visible.`);
}

if (process.argv[1] && process.argv[1].endsWith('seed_topic_questions_batch.mjs')) {
  const fileArg = process.argv[2];
  if (!fileArg) {
    console.error('Usage: node scripts/question_bank_expansion/seed_topic_questions_batch.mjs <data_file_path> [--apply]');
    process.exit(1);
  }
  const resolved = path.isAbsolute(fileArg) ? fileArg : path.resolve(process.cwd(), fileArg);
  const urlPath = new URL(`file:///${resolved.replace(/\\/g, '/')}`).href;
  const apply = process.argv.includes('--apply');
  runTopicSeeder({ modulePath: urlPath, apply }).catch((e) => {
    console.error('FATAL:', e.message || e);
    process.exit(1);
  });
}
