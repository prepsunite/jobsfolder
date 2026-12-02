import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { poolSectionQuestionsServer } from '../../api/_examPooling.js';

function loadEnv() {
  for (const rel of ['.env', 'frontend/.env']) {
    const p = path.resolve(process.cwd(), rel);
    if (!fs.existsSync(p)) continue;
    const raw = fs.readFileSync(p, 'utf8');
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
}

loadEnv();

const SUPABASE_URL = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '').trim();
const SUPABASE_SERVICE_KEY = (
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SERVICE_KEY ||
  ''
).trim();

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env');
  process.exit(1);
}

const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const PUBLIC_CORE_EXAMS = [
  {
    id: 'exam-public-aptitude-only-v1',
    title: 'Aptitude-Only Full Mock Test (Quant, Reasoning, DI & Verbal)',
    target_company: 'Aptitude Standard',
    description:
      'Dedicated 100% Aptitude mock test covering Quantitative Aptitude (25 Qs/30m), Logical & Analytical Reasoning (20 Qs/25m), Data Interpretation (15 Qs/15m), and Verbal Ability & Reading Comprehension (20 Qs/20m). Total 90 Minutes, 80 Questions.',
    duration_minutes: 90,
    passing_percentage: 50,
    enable_sectional_lock: false,
    sections: [
      {
        name: 'Quantitative Aptitude',
        section_type: 'MCQ',
        question_count: 25,
        marks_per_correct: 1,
        negative_marking: 0,
        duration_minutes: 30,
        category: 'arithmetic-aptitude',
        topic_ids: [
          'numbers',
          'percentage',
          'profit-and-loss',
          'ratio-and-proportion',
          'time-and-work',
          'time-and-distance',
          'average',
          'simple-interest',
          'compound-interest',
          'alligation-or-mixture',
          'permutation-and-combination',
          'probability',
        ],
      },
      {
        name: 'Logical & Analytical Reasoning',
        section_type: 'MCQ',
        question_count: 20,
        marks_per_correct: 1,
        negative_marking: 0,
        duration_minutes: 25,
        category: 'logical-reasoning',
        topic_ids: [
          'number-series',
          'letter-and-symbol-series',
          'logical-deduction',
          'seating-arrangement',
          'blood-relations',
          'direction-sense',
          'data-sufficiency',
          'inequalities',
        ],
      },
      {
        name: 'Data Interpretation',
        section_type: 'MCQ',
        question_count: 15,
        marks_per_correct: 1,
        negative_marking: 0,
        duration_minutes: 15,
        category: 'data-interpretation',
        topic_ids: ['table-charts', 'bar-charts', 'pie-charts', 'line-charts', 'caselet-di', 'missing-di'],
      },
      {
        name: 'Verbal Ability & Reading Comprehension',
        section_type: 'MCQ',
        question_count: 20,
        marks_per_correct: 1,
        negative_marking: 0,
        duration_minutes: 20,
        category: 'verbal-ability',
        topic_ids: [
          'reading-comprehension',
          'spotting-errors',
          'cloze-test',
          'synonyms',
          'antonyms',
          'ordering-of-sentences',
          'completing-statements',
          'double-fillers',
        ],
      },
    ],
  },
  {
    id: 'exam-public-technical-only-v1',
    title: 'Technical-Only Full Mock Test (Core CS MCQs + Hands-on Coding)',
    target_company: 'Technical Standard',
    description:
      'Dedicated 100% Technical assessment combining Core CS Fundamentals (OS, DBMS, Networks, OOPs - 20 Qs/25m), Programming, DSA & Pseudocode MCQs (20 Qs/25m), and Hands-on DSA Coding (2 Problems/70m). Total 120 Minutes, 42 Questions.',
    duration_minutes: 120,
    passing_percentage: 50,
    enable_sectional_lock: false,
    sections: [
      {
        name: 'Core CS Fundamentals (OS, DBMS, CN & OOPs)',
        section_type: 'TECHNICAL_MCQ',
        question_count: 20,
        marks_per_correct: 1,
        negative_marking: 0,
        duration_minutes: 25,
        category: 'technical-mcqs',
        topic_ids: ['mcq-database-systems', 'mcq-operating-systems', 'mcq-computer-networks', 'mcq-oops-concepts'],
      },
      {
        name: 'Programming, DSA & Pseudocode MCQs',
        section_type: 'TECHNICAL_MCQ',
        question_count: 20,
        marks_per_correct: 1,
        negative_marking: 0,
        duration_minutes: 25,
        category: 'technical-mcqs',
        topic_ids: [
          'mcq-data-structures',
          'mcq-pseudo-code',
          'mcq-c-programming',
          'mcq-cpp-programming',
          'mcq-java-programming',
          'mcq-python-programming',
        ],
      },
      {
        name: 'Hands-on DSA Coding Assessment',
        section_type: 'CODING',
        question_count: 2,
        marks_per_correct: 20,
        negative_marking: 0,
        duration_minutes: 70,
        category: 'coding',
        coding_track: 'CAMPUS_DSA',
        topic_ids: [
          'POINTERS_ARRAYS',
          'LINEAR_STRUCTURES',
          'HIERARCHICAL_STRUCTURES',
          'EXHAUSTIVE_SEARCH_DP',
          'SEARCH_INTERVALS',
        ],
      },
    ],
  },
  {
    id: 'exam-public-tcs-nqt-new-v1',
    title: 'TCS NQT New Exam Pattern (Part A Foundation + Part B Advanced)',
    target_company: 'TCS NQT',
    description:
      'Official 5-section TCS NQT Integrated Test Pattern (ITP) for Ninja, Digital & Prime roles: Part A Foundation (Numerical 20 Qs/25m, Verbal 25 Qs/25m, Reasoning 20 Qs/25m) + Part B Advanced (Adv Quant & Reasoning 15 Qs/25m, Advanced Coding 2 Qs/90m). Strict sectional timers, zero negative marking. Total 190 Minutes, 82 Questions.',
    duration_minutes: 190,
    passing_percentage: 50,
    enable_sectional_lock: true,
    sections: [
      {
        name: 'Part A: Numerical Ability',
        section_type: 'MCQ',
        question_count: 20,
        marks_per_correct: 1,
        negative_marking: 0,
        duration_minutes: 25,
        category: 'arithmetic-aptitude',
        topic_ids: [
          'numbers',
          'percentage',
          'ratio-and-proportion',
          'profit-and-loss',
          'time-and-work',
          'time-and-distance',
          'average',
          'simple-interest',
          'compound-interest',
          'simplification',
          'hcf-lcm',
        ],
      },
      {
        name: 'Part A: Verbal Ability',
        section_type: 'MCQ',
        question_count: 25,
        marks_per_correct: 1,
        negative_marking: 0,
        duration_minutes: 25,
        category: 'verbal-ability',
        topic_ids: [
          'reading-comprehension',
          'spotting-errors',
          'cloze-test',
          'synonyms',
          'antonyms',
          'ordering-of-sentences',
          'completing-statements',
          'double-fillers',
        ],
      },
      {
        name: 'Part A: Reasoning Ability',
        section_type: 'MCQ',
        question_count: 20,
        marks_per_correct: 1,
        negative_marking: 0,
        duration_minutes: 25,
        category: 'logical-reasoning',
        topic_ids: [
          'number-series',
          'letter-and-symbol-series',
          'seating-arrangement',
          'blood-relations',
          'direction-sense',
          'logical-deduction',
          'data-sufficiency',
          'venn-diagrams',
        ],
      },
      {
        name: 'Part B: Advanced Quantitative & Reasoning Ability',
        section_type: 'MCQ',
        question_count: 15,
        marks_per_correct: 2,
        negative_marking: 0,
        duration_minutes: 25,
        category: 'all',
        topic_ids: [
          'permutation-and-combination',
          'probability',
          'caselet-di',
          'pie-charts',
          'table-charts',
          'numbers',
          'data-sufficiency',
          'logical-deduction',
          'course-of-action',
        ],
      },
      {
        name: 'Part B: Advanced Coding Ability',
        section_type: 'CODING',
        question_count: 2,
        marks_per_correct: 15,
        negative_marking: 0,
        duration_minutes: 90,
        category: 'coding',
        coding_track: 'CAMPUS_DSA',
        topic_ids: [
          'POINTERS_ARRAYS',
          'EXHAUSTIVE_SEARCH_DP',
          'SEARCH_INTERVALS',
          'LINEAR_STRUCTURES',
          'STRINGS',
          'NUMBER_LOGIC',
        ],
      },
    ],
  },
];

async function seedPublicMockExams() {
  const startIso = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const endIso = '2027-12-31T18:29:59.000Z';

  for (const def of PUBLIC_CORE_EXAMS) {
    console.log(`\n=== Seeding PUBLIC Exam: ${def.title} (${def.id}) ===`);
    const usedIds = new Set();
    const sectionRows = [];
    const serveMap = {};

    for (let idx = 0; idx < def.sections.length; idx++) {
      const sec = def.sections[idx];
      const serveCount = sec.question_count;
      const poolTarget = serveCount * 2;
      const pooled = await poolSectionQuestionsServer(
        supabaseAdmin,
        sec,
        poolTarget,
        usedIds,
        serveCount
      );

      if (!pooled.questionIds || pooled.questionIds.length < serveCount) {
        throw new Error(
          `Underfilled section "${sec.name}" in ${def.id}: needed >= ${serveCount}, got ${pooled.questionIds?.length || 0}`
        );
      }

      const secId = `sec-${def.id}-${idx + 1}`;
      serveMap[secId] = serveCount;
      serveMap[sec.name] = serveCount;

      sectionRows.push({
        id: secId,
        mock_exam_id: def.id,
        name: sec.name,
        section_order: idx + 1,
        section_type: sec.section_type,
        category: sec.category || null,
        coding_track: sec.coding_track || null,
        difficulty: 'ALL',
        serve_count: serveCount,
        duration_minutes: sec.duration_minutes,
        marks_per_correct: sec.marks_per_correct,
        negative_marking: sec.negative_marking,
        question_ids: pooled.questionIds,
        topic_ids: sec.topic_ids,
      });

      console.log(
        `  Sec ${idx + 1}: "${sec.name}" [${sec.section_type}] -> serve=${serveCount}, pool=${pooled.questionIds.length}, duration=${sec.duration_minutes}m`
      );
    }

    const totalMarks = sectionRows.reduce(
      (sum, s) => sum + s.serve_count * s.marks_per_correct,
      0
    );
    const totalServeQuestions = sectionRows.reduce((sum, s) => sum + s.serve_count, 0);

    const baseInstructions =
      '1. Test must be taken in Fullscreen Mode.\n2. Switching tabs or minimizing browser will be flagged by proctor.\n3. Test will auto-submit when the countdown expires.' +
      (def.enable_sectional_lock
        ? '\n4. Strict sectional timers apply: once a section closes, you cannot revisit it.'
        : '');
    const instructions =
      (def.enable_sectional_lock ? '<!--SECTIONAL_LOCK-->\n' : '') +
      `<!--SECTION_SERVE_COUNTS:${JSON.stringify(serveMap)}-->\n` +
      baseInstructions;

    const examRow = {
      id: def.id,
      college_id: 'PUBLIC',
      title: def.title,
      target_company: def.target_company,
      description: def.description,
      instructions,
      duration_minutes: def.duration_minutes,
      total_marks: totalMarks,
      passing_percentage: def.passing_percentage,
      start_time: startIso,
      end_time: endIso,
      is_active: true,
      is_deleted: false,
      enable_tab_switch_detection: true,
      max_tab_switches_allowed: 3,
      enable_fullscreen_lock: true,
      shuffle_questions: true,
      shuffle_options: true,
      show_results_immediately: true,
      enable_sectional_lock: def.enable_sectional_lock,
      enable_passcode_lock: false,
      access_passcode_hash: null,
      target_departments: [],
      target_batches: [],
      target_batch_year: null,
    };

    const { error: exErr } = await supabaseAdmin.from('mock_exams').upsert(examRow, { onConflict: 'id' });
    if (exErr) throw new Error(`Failed upsert mock_exams ${def.id}: ${exErr.message}`);

    const { error: secErr } = await supabaseAdmin.from('mock_exam_sections').upsert(sectionRows, { onConflict: 'id' });
    if (secErr) throw new Error(`Failed upsert mock_exam_sections ${def.id}: ${secErr.message}`);

    console.log(
      `  ✅ Upserted ${def.id}: ${totalServeQuestions} Qs served, ${totalMarks} marks, ${def.duration_minutes}m, sectionalLock=${def.enable_sectional_lock}`
    );
  }

  // Verify live queryback
  const { data: verifyExams, error: vErr } = await supabaseAdmin
    .from('mock_exams')
    .select('id, college_id, title, duration_minutes, total_marks, enable_sectional_lock, is_active, is_deleted')
    .eq('college_id', 'PUBLIC')
    .eq('is_deleted', false)
    .order('id');
  if (vErr) throw vErr;

  console.log('\n=== Verified PUBLIC mock_exams in Supabase ===');
  for (const e of verifyExams || []) {
    const { data: secs } = await supabaseAdmin
      .from('mock_exam_sections')
      .select('id, name, section_type, serve_count, duration_minutes, question_ids')
      .eq('mock_exam_id', e.id)
      .order('section_order');
    const servedTotal = (secs || []).reduce((a, s) => a + (s.serve_count || 0), 0);
    const poolTotal = (secs || []).reduce((a, s) => a + (s.question_ids?.length || 0), 0);
    console.log(
      ` - ${e.id} | ${e.title} | ${e.duration_minutes}m | ${e.total_marks}mks | lock=${e.enable_sectional_lock} | sections=${secs?.length} | served=${servedTotal} Qs (pooled=${poolTotal})`
    );
  }
}

seedPublicMockExams().catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
