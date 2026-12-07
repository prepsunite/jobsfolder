import { supabase } from '../lib/supabase';
import type { MockExamTemplate, TemplateSectionDraft } from '../types/tpo';

export type BlueprintSectionDomain = 'MCQ' | 'TECHNICAL_MCQ' | 'CODING' | 'SQL' | 'ESSAY';

export function getBlueprintSectionDomain(sec: TemplateSectionDraft): BlueprintSectionDomain {
  if (sec.section_type === 'ESSAY' || sec.category === 'essay' || sec.category === 'written-communication') {
    return 'ESSAY';
  }
  if (sec.section_type === 'SQL' || sec.coding_track === 'SQL_PRACTICE' || sec.category === 'sql') {
    return 'SQL';
  }
  if (sec.section_type === 'CODING' || sec.category === 'coding') {
    return 'CODING';
  }
  if (
    sec.section_type === 'TECHNICAL_MCQ' ||
    sec.category === 'technical-mcqs' ||
    sec.category?.startsWith('mcq-') ||
    (sec.topic_ids && sec.topic_ids.some(t => t.startsWith('mcq-')))
  ) {
    return 'TECHNICAL_MCQ';
  }
  return 'MCQ';
}
import {
  COMPANY_BLUEPRINT_META,
  COMPANY_SPECIFIC_BLUEPRINTS,
  type CompanyBlueprintCluster,
  type CompanyBlueprintMeta,
} from './companyMockBlueprints';

export { COMPANY_BLUEPRINT_META, COMPANY_SPECIFIC_BLUEPRINTS };
export type { CompanyBlueprintCluster, CompanyBlueprintMeta };

const BLUEPRINTS_STORAGE_KEY = 'prepunite_mock_exam_blueprints';

const CORE_BUILTIN_BLUEPRINTS: MockExamTemplate[] = [
  {
    id: 'tmpl-aptitude-only',
    name: 'Aptitude-Only Full Mock Test (Quant, Reasoning, DI & Verbal)',
    target_company: 'Aptitude Standard',
    badge: 'Aptitude Only',
    description: 'Dedicated 100% Aptitude mock test covering Quantitative Aptitude (25 Qs/30m), Logical & Analytical Reasoning (20 Qs/25m), Data Interpretation (15 Qs/15m), and Verbal Ability & Reading Comprehension (20 Qs/20m). Total 90 Minutes, 80 Questions.',
    duration_minutes: 90,
    passing_percentage: 50,
    enable_fullscreen_lock: true,
    enable_tab_switch_detection: true,
    max_tab_switches_allowed: 3,
    shuffle_questions: true,
    shuffle_options: true,
    show_results_immediately: true,
    enable_sectional_lock: false,
    is_default: true,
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
        random_sampling: true,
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
        random_sampling: true,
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
        random_sampling: true,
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
        random_sampling: true,
      },
    ],
  },
  {
    id: 'tmpl-technical-only',
    name: 'Technical-Only Full Mock Test (Core CS MCQs + Hands-on Coding)',
    target_company: 'Technical Standard',
    badge: 'Technical Only',
    description: 'Dedicated 100% Technical assessment combining Core CS Fundamentals (OS, DBMS, Networks, OOPs - 20 Qs/25m), Programming, DSA & Pseudocode MCQs (20 Qs/25m), and Hands-on DSA Coding (2 Problems/70m). Total 120 Minutes, 42 Questions.',
    duration_minutes: 120,
    passing_percentage: 50,
    enable_fullscreen_lock: true,
    enable_tab_switch_detection: true,
    max_tab_switches_allowed: 3,
    shuffle_questions: true,
    shuffle_options: true,
    show_results_immediately: true,
    enable_sectional_lock: false,
    is_default: true,
    sections: [
      {
        name: 'Core CS Fundamentals (OS, DBMS, CN & OOPs)',
        section_type: 'TECHNICAL_MCQ',
        question_count: 20,
        marks_per_correct: 1,
        negative_marking: 0,
        duration_minutes: 25,
        category: 'technical-mcqs',
        topic_ids: [
          'mcq-database-systems',
          'mcq-operating-systems',
          'mcq-computer-networks',
          'mcq-oops-concepts',
        ],
        random_sampling: true,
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
        random_sampling: true,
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
        random_sampling: true,
      },
    ],
  },
  {
    id: 'tmpl-tcs-nqt-2027',
    name: 'TCS NQT New Exam Pattern (Part A Foundation + Part B Advanced)',
    target_company: 'TCS NQT',
    badge: 'TCS New ITP Pattern',
    description: 'Official 5-section TCS NQT Integrated Test Pattern (ITP) for Ninja, Digital & Prime roles: Part A Foundation (Numerical 20 Qs/25m, Verbal 25 Qs/25m, Reasoning 20 Qs/25m) + Part B Advanced (Adv Quant & Reasoning 15 Qs/25m, Advanced Coding 2 Qs/90m). Strict sectional timers, zero negative marking. Total 190 Minutes, 82 Questions.',
    duration_minutes: 190,
    passing_percentage: 50,
    enable_fullscreen_lock: true,
    enable_tab_switch_detection: true,
    max_tab_switches_allowed: 3,
    shuffle_questions: true,
    shuffle_options: true,
    show_results_immediately: true,
    enable_sectional_lock: true,
    is_default: true,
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
        random_sampling: true,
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
        random_sampling: true,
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
        random_sampling: true,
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
        random_sampling: true,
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
        random_sampling: true,
      },
    ],
  },
];

export const BUILTIN_BLUEPRINTS: MockExamTemplate[] = [
  ...CORE_BUILTIN_BLUEPRINTS,
  ...COMPANY_SPECIFIC_BLUEPRINTS,
];

export function getBlueprintForCompany(slugOrName?: string | null): MockExamTemplate | null {
  if (!slugOrName) return null;
  const clean = String(slugOrName).trim().toLowerCase();
  if (!clean) return null;
  const meta = COMPANY_BLUEPRINT_META.find(
    (m) =>
      m.slug.toLowerCase() === clean ||
      m.companyName.toLowerCase() === clean ||
      m.blueprintId.toLowerCase() === clean ||
      m.companyName.toLowerCase().replace(/[^a-z0-9]/g, '') === clean.replace(/[^a-z0-9]/g, '')
  );
  if (meta) {
    return BUILTIN_BLUEPRINTS.find((b) => b.id === meta.blueprintId) || null;
  }
  return (
    BUILTIN_BLUEPRINTS.find(
      (b) =>
        b.id.toLowerCase() === clean ||
        b.target_company.toLowerCase() === clean ||
        b.target_company.toLowerCase().includes(clean)
    ) || null
  );
}

export const EXAM_PRESET_TEMPLATES = BUILTIN_BLUEPRINTS;

export const APTITUDE_CATEGORIES = [
  { id: 'arithmetic-aptitude', name: 'Arithmetic Aptitude' },
  { id: 'data-interpretation', name: 'Data Interpretation' },
  { id: 'logical-reasoning', name: 'Logical Reasoning' },
  { id: 'verbal-reasoning', name: 'Verbal Reasoning' },
  { id: 'verbal-ability', name: 'Verbal Ability' },
  { id: 'nonverbal-reasoning', name: 'Nonverbal Reasoning' },
  { id: 'technical-aptitude', name: 'Technical & Cognitive Aptitude' },
];

export const TECHNICAL_MCQ_SUBJECTS = [
  { id: 'mcq-c-programming', name: 'C Language', category: 'C_PROGRAMMING', cluster: 'Core Languages' },
  { id: 'mcq-cpp-programming', name: 'C++ Language', category: 'CPP_PROGRAMMING', cluster: 'Core Languages' },
  { id: 'mcq-java-programming', name: 'Java Language', category: 'JAVA_PROGRAMMING', cluster: 'Core Languages' },
  { id: 'mcq-python-programming', name: 'Python Language', category: 'SYNTAX_BASICS', cluster: 'Core Languages' },
  { id: 'mcq-oops-concepts', name: 'OOPs Concepts', category: 'SYNTAX_BASICS', cluster: 'Core CS Subjects' },
  { id: 'mcq-database-systems', name: 'DBMS & SQL', category: 'DATABASE', cluster: 'Core CS Subjects' },
  { id: 'mcq-operating-systems', name: 'Operating Systems', category: 'OPERATING_SYSTEMS', cluster: 'Core CS Subjects' },
  { id: 'mcq-computer-networks', name: 'Computer Networks', category: 'NETWORKING', cluster: 'Core CS Subjects' },
  { id: 'mcq-data-structures', name: 'Data Structures & Algorithms', category: 'DATA_STRUCTURES', cluster: 'Data Structures & Logic' },
  { id: 'mcq-pseudo-code', name: 'Campus OA Pseudo-Code', category: 'PSEUDO_CODE', cluster: 'Data Structures & Logic' },
  { id: 'mcq-behavioral-sjt', name: 'Behavioral & Situational Judgment', category: 'BEHAVIORAL_SJT', cluster: 'Company Assessment Specialties' },
  { id: 'mcq-cloud-security-office', name: 'Cloud, Security & MS Office', category: 'CLOUD_SECURITY_OFFICE', cluster: 'Company Assessment Specialties' },
  { id: 'mcq-embedded-vlsi-arch', name: 'Embedded C, Digital & Architecture', category: 'EMBEDDED_VLSI_ARCH', cluster: 'Company Assessment Specialties' },
  { id: 'mcq-quant-math', name: 'Engineering Quant Math', category: 'QUANT_MATH', cluster: 'Company Assessment Specialties' },
];

export const CODING_CATEGORIES = [
  { id: 'SYNTAX_BASICS', name: 'Syntax & Language Fundamentals', track: 'PROGRAMMING_150' },
  { id: 'NUMBER_LOGIC', name: 'Number Logic & Math', track: 'PROGRAMMING_150' },
  { id: 'PATTERNS', name: 'Pattern Printing', track: 'PROGRAMMING_150' },
  { id: 'ARRAYS', name: 'Arrays & Subarrays', track: 'PROGRAMMING_150' },
  { id: 'STRINGS', name: 'Strings & Character Manipulation', track: 'PROGRAMMING_150' },
  { id: 'MATRICES', name: '2D Arrays & Matrices', track: 'CAMPUS_DSA' },
  { id: 'RECURSION', name: 'Recursion & Backtracking', track: 'PROGRAMMING_150' },
  { id: 'BIT_MANIPULATION', name: 'Bit Manipulation', track: 'CAMPUS_DSA' },
  { id: 'SEARCHING', name: 'Searching & Sorting Algorithms', track: 'PROGRAMMING_150' },
  { id: 'POINTERS_ARRAYS', name: 'Two Pointers & Sliding Window', track: 'CAMPUS_DSA' },
  { id: 'LINEAR_STRUCTURES', name: 'Stacks, Queues & Linked Lists', track: 'CAMPUS_DSA' },
  { id: 'HIERARCHICAL_STRUCTURES', name: 'Trees, BST & Heaps', track: 'CAMPUS_DSA' },
  { id: 'SEARCH_INTERVALS', name: 'Binary Search & Intervals', track: 'CAMPUS_DSA' },
  { id: 'EXHAUSTIVE_SEARCH_DP', name: 'Dynamic Programming & Exhaustive Search', track: 'CAMPUS_DSA' },
  { id: 'NETWORK_GRAPH_ALGORITHMS', name: 'Graph Algorithms & Traversal', track: 'CAMPUS_DSA' },
  // Compatibility Aliases
  { id: 'TWO_POINTERS', name: 'Two Pointers Technique', track: 'CAMPUS_DSA' },
  { id: 'SLIDING_WINDOW', name: 'Sliding Window', track: 'CAMPUS_DSA' },
  { id: 'STACKS_QUEUES', name: 'Stacks & Queues', track: 'CAMPUS_DSA' },
  { id: 'LINKED_LISTS', name: 'Linked Lists', track: 'CAMPUS_DSA' },
  { id: 'TREES_BINARY_TREES', name: 'Trees & Binary Search Trees', track: 'CAMPUS_DSA' },
  { id: 'DYNAMIC_PROGRAMMING', name: 'Dynamic Programming', track: 'CAMPUS_DSA' },
  { id: 'SEARCHING_SORTING', name: 'Searching & Sorting Algorithms', track: 'PROGRAMMING_150' },
  // SQL Practice Track Categories (6 Stages)
  { id: 'SQL_SELECT', name: 'SQL: SELECT, Filtering & Sorting', track: 'SQL_PRACTICE' },
  { id: 'SQL_AGGREGATION', name: 'SQL: Aggregations, GROUP BY & HAVING', track: 'SQL_PRACTICE' },
  { id: 'SQL_JOINS', name: 'SQL: Joins, Self-Joins & Multi-Table', track: 'SQL_PRACTICE' },
  { id: 'SQL_SUBQUERIES', name: 'SQL: Subqueries, EXISTS & CTEs', track: 'SQL_PRACTICE' },
  { id: 'SQL_WINDOW_FUNCTIONS', name: 'SQL: Window Functions (RANK, LAG, Running Totals)', track: 'SQL_PRACTICE' },
  { id: 'SQL_ADVANCED', name: 'SQL: Advanced Cohort & Reporting Challenges', track: 'SQL_PRACTICE' },
];

export const FALLBACK_APTITUDE_TOPICS = [
  // ── 1. Arithmetic Aptitude (41 Topics) ──
  { id: 'numbers', name: 'Numbers & Number System', category_slug: 'arithmetic-aptitude' },
  { id: 'problems-on-numbers', name: 'Problems on Numbers', category_slug: 'arithmetic-aptitude' },
  { id: 'hcf-lcm', name: 'HCF and LCM', category_slug: 'arithmetic-aptitude' },
  { id: 'decimal-fraction', name: 'Decimal Fractions', category_slug: 'arithmetic-aptitude' },
  { id: 'simplification', name: 'Simplification', category_slug: 'arithmetic-aptitude' },
  { id: 'square-cube-root', name: 'Square Root & Cube Root', category_slug: 'arithmetic-aptitude' },
  { id: 'percentage', name: 'Percentage', category_slug: 'arithmetic-aptitude' },
  { id: 'profit-and-loss', name: 'Profit and Loss', category_slug: 'arithmetic-aptitude' },
  { id: 'ratio-and-proportion', name: 'Ratio and Proportion', category_slug: 'arithmetic-aptitude' },
  { id: 'partnership', name: 'Partnership', category_slug: 'arithmetic-aptitude' },
  { id: 'chain-rule', name: 'Chain Rule', category_slug: 'arithmetic-aptitude' },
  { id: 'time-and-work', name: 'Time and Work', category_slug: 'arithmetic-aptitude' },
  { id: 'pipes-and-cistern', name: 'Pipes and Cistern', category_slug: 'arithmetic-aptitude' },
  { id: 'time-and-distance', name: 'Time and Distance', category_slug: 'arithmetic-aptitude' },
  { id: 'problems-on-trains', name: 'Problems on Trains', category_slug: 'arithmetic-aptitude' },
  { id: 'boats-and-streams', name: 'Boats and Streams', category_slug: 'arithmetic-aptitude' },
  { id: 'alligation-or-mixture', name: 'Alligation or Mixture', category_slug: 'arithmetic-aptitude' },
  { id: 'simple-interest', name: 'Simple Interest', category_slug: 'arithmetic-aptitude' },
  { id: 'compound-interest', name: 'Compound Interest', category_slug: 'arithmetic-aptitude' },
  { id: 'stocks-and-shares', name: 'Stocks and Shares', category_slug: 'arithmetic-aptitude' },
  { id: 'true-discount', name: 'True Discount', category_slug: 'arithmetic-aptitude' },
  { id: 'bankers-discount', name: 'Banker\'s Discount', category_slug: 'arithmetic-aptitude' },
  { id: 'geometry-theorems', name: 'Geometry & Polygons', category_slug: 'arithmetic-aptitude' },
  { id: 'height-and-distance', name: 'Height and Distance', category_slug: 'arithmetic-aptitude' },
  { id: 'area', name: 'Area & Perimeter', category_slug: 'arithmetic-aptitude' },
  { id: 'volume-and-surface-area', name: 'Volume and Surface Area', category_slug: 'arithmetic-aptitude' },
  { id: 'coordinate-geometry', name: 'Coordinate Geometry', category_slug: 'arithmetic-aptitude' },
  { id: 'trigonometry', name: 'Trigonometry & Identities', category_slug: 'arithmetic-aptitude' },
  { id: 'algebra-quadratic-equations', name: 'Algebra & Quadratic Equations', category_slug: 'arithmetic-aptitude' },
  { id: 'progressions-ap-gp-hp', name: 'Progressions (AP, GP, HP)', category_slug: 'arithmetic-aptitude' },
  { id: 'set-theory', name: 'Set Theory & Venn Math', category_slug: 'arithmetic-aptitude' },
  { id: 'races-and-games', name: 'Races and Games', category_slug: 'arithmetic-aptitude' },
  { id: 'permutation-and-combination', name: 'Permutation and Combination', category_slug: 'arithmetic-aptitude' },
  { id: 'probability', name: 'Probability', category_slug: 'arithmetic-aptitude' },
  { id: 'average', name: 'Average', category_slug: 'arithmetic-aptitude' },
  { id: 'problems-on-ages', name: 'Problems on Ages', category_slug: 'arithmetic-aptitude' },
  { id: 'calendar', name: 'Calendar', category_slug: 'arithmetic-aptitude' },
  { id: 'clock', name: 'Clock', category_slug: 'arithmetic-aptitude' },
  { id: 'odd-man-out-and-series', name: 'Odd Man Out and Series', category_slug: 'arithmetic-aptitude' },
  { id: 'surds-and-indices', name: 'Surds and Indices', category_slug: 'arithmetic-aptitude' },
  { id: 'surds-indices', name: 'Surds and Indices', category_slug: 'arithmetic-aptitude' },
  { id: 'logarithm', name: 'Logarithm', category_slug: 'arithmetic-aptitude' },

  // ── 2. Data Interpretation (8 Topics) ──
  { id: 'table-charts', name: 'Table Charts', category_slug: 'data-interpretation' },
  { id: 'bar-charts', name: 'Bar Charts', category_slug: 'data-interpretation' },
  { id: 'pie-charts', name: 'Pie Charts', category_slug: 'data-interpretation' },
  { id: 'line-charts', name: 'Line Charts', category_slug: 'data-interpretation' },
  { id: 'caselet-di', name: 'Caselet & Mixed DI', category_slug: 'data-interpretation' },
  { id: 'missing-di', name: 'Missing Data Interpretation', category_slug: 'data-interpretation' },
  { id: 'radar-web-charts', name: 'Radar & Spider Web Charts', category_slug: 'data-interpretation' },
  { id: 'scatter-bubble-charts', name: 'Scatter & Bubble Charts', category_slug: 'data-interpretation' },
  { id: 'scatter-plots', name: 'Scatter Plots', category_slug: 'data-interpretation' },

  // ── 3. Logical Reasoning (23 Topics) ──
  { id: 'number-series', name: 'Number Series', category_slug: 'logical-reasoning' },
  { id: 'letter-and-symbol-series', name: 'Letter and Symbol Series', category_slug: 'logical-reasoning' },
  { id: 'verbal-classification', name: 'Verbal Classification', category_slug: 'logical-reasoning' },
  { id: 'analogies', name: 'Analogies', category_slug: 'logical-reasoning' },
  { id: 'matching-definitions', name: 'Matching Definitions', category_slug: 'logical-reasoning' },
  { id: 'verbal-reasoning', name: 'Verbal Reasoning Logic', category_slug: 'logical-reasoning' },
  { id: 'logical-games', name: 'Logical Games', category_slug: 'logical-reasoning' },
  { id: 'cryptarithmetic', name: 'Cryptarithmetic (Alphametics)', category_slug: 'logical-reasoning' },
  { id: 'machine-input-output', name: 'Machine Input-Output', category_slug: 'logical-reasoning' },
  { id: 'inequalities', name: 'Mathematical & Coded Inequalities', category_slug: 'logical-reasoning' },
  { id: 'order-and-ranking', name: 'Order and Ranking', category_slug: 'logical-reasoning' },
  { id: 'floor-scheduling-puzzles', name: 'Floor & Scheduling Puzzles', category_slug: 'logical-reasoning' },
  { id: 'games-and-tournaments', name: 'Games and Tournaments', category_slug: 'logical-reasoning' },
  { id: 'truth-tellers-liars', name: 'Truth-Tellers and Liars', category_slug: 'logical-reasoning' },
  { id: 'eligibility-test', name: 'Eligibility Test & Decision Making', category_slug: 'logical-reasoning' },
  { id: 'statement-and-assumption', name: 'Statement and Assumption', category_slug: 'logical-reasoning' },
  { id: 'statement-and-conclusion', name: 'Statement and Conclusion', category_slug: 'logical-reasoning' },
  { id: 'cause-and-effect', name: 'Cause and Effect', category_slug: 'logical-reasoning' },
  { id: 'essential-part', name: 'Essential Part', category_slug: 'logical-reasoning' },
  { id: 'artificial-language', name: 'Artificial Language', category_slug: 'logical-reasoning' },
  { id: 'making-judgments', name: 'Making Judgments', category_slug: 'logical-reasoning' },
  { id: 'logical-problems', name: 'Logical Problems', category_slug: 'logical-reasoning' },
  { id: 'analyzing-arguments', name: 'Analyzing Arguments', category_slug: 'logical-reasoning' },
  { id: 'course-of-action', name: 'Course of Action', category_slug: 'logical-reasoning' },
  { id: 'theme-detection', name: 'Theme Detection', category_slug: 'logical-reasoning' },
  { id: 'statement-and-argument', name: 'Statement and Argument', category_slug: 'logical-reasoning' },
  { id: 'logical-deduction', name: 'Logical Deduction', category_slug: 'logical-reasoning' },
  { id: 'logical-sequence-of-words', name: 'Logical Sequence of Words', category_slug: 'logical-reasoning' },
  { id: 'syllogisms', name: 'Syllogisms', category_slug: 'logical-reasoning' },
  { id: 'blood-relations', name: 'Blood Relations', category_slug: 'logical-reasoning' },
  { id: 'cubes-and-dice', name: 'Cubes and Dice', category_slug: 'logical-reasoning' },
  { id: 'seating-arrangement', name: 'Seating Arrangement', category_slug: 'logical-reasoning' },
  { id: 'direction-sense', name: 'Direction Sense Test', category_slug: 'logical-reasoning' },

  // ── 4. Verbal Reasoning (17 Topics) ──
  { id: 'vr-blood-relations', name: 'Blood Relations Test', category_slug: 'verbal-reasoning' },
  { id: 'vr-seating-arrangement', name: 'Seating Arrangement', category_slug: 'verbal-reasoning' },
  { id: 'vr-direction-sense', name: 'Direction Sense Test', category_slug: 'verbal-reasoning' },
  { id: 'vr-dice-cube', name: 'Dice, Cube and Cuboid', category_slug: 'verbal-reasoning' },
  { id: 'vr-logical-sequence', name: 'Logical Sequence of Words', category_slug: 'verbal-reasoning' },
  { id: 'series-completion', name: 'Series Completion', category_slug: 'verbal-reasoning' },
  { id: 'character-puzzles', name: 'Character Puzzles', category_slug: 'verbal-reasoning' },
  { id: 'classification', name: 'Classification', category_slug: 'verbal-reasoning' },
  { id: 'vr-analogy', name: 'Analogy', category_slug: 'verbal-reasoning' },
  { id: 'vr-syllogism', name: 'Syllogisms & Premises', category_slug: 'verbal-reasoning' },
  { id: 'venn-diagrams', name: 'Venn Diagrams', category_slug: 'verbal-reasoning' },
  { id: 'vr-cause-effect', name: 'Cause & Effect Analysis', category_slug: 'verbal-reasoning' },
  { id: 'data-sufficiency', name: 'Data Sufficiency', category_slug: 'verbal-reasoning' },
  { id: 'arithmetic-reasoning', name: 'Arithmetic Reasoning', category_slug: 'verbal-reasoning' },
  { id: 'verification-of-truth', name: 'Verification of Truth', category_slug: 'verbal-reasoning' },
  { id: 'assertion-and-reason', name: 'Assertion and Reason', category_slug: 'verbal-reasoning' },
  { id: 'statement-and-inferences', name: 'Statement and Inferences', category_slug: 'verbal-reasoning' },
  { id: 'vr-arguments', name: 'Statement & Arguments', category_slug: 'verbal-reasoning' },
  { id: 'vr-assumptions', name: 'Statement & Assumptions', category_slug: 'verbal-reasoning' },
  { id: 'vr-conclusions', name: 'Statement & Conclusions', category_slug: 'verbal-reasoning' },
  { id: 'vr-critical-reasoning', name: 'Critical Reasoning', category_slug: 'verbal-reasoning' },

  // ── 5. Verbal Ability / English (21 Topics) ──
  { id: 'synonyms', name: 'Synonyms', category_slug: 'verbal-ability' },
  { id: 'antonyms', name: 'Antonyms', category_slug: 'verbal-ability' },
  { id: 'spellings', name: 'Spellings', category_slug: 'verbal-ability' },
  { id: 'one-word-substitutes', name: 'One Word Substitutes', category_slug: 'verbal-ability' },
  { id: 'idioms-and-phrases', name: 'Idioms and Phrases', category_slug: 'verbal-ability' },
  { id: 'confusing-words', name: 'Confusing Words & Homophones', category_slug: 'verbal-ability' },
  { id: 'spotting-errors', name: 'Spotting Errors', category_slug: 'verbal-ability' },
  { id: 'sentence-correction', name: 'Sentence Correction', category_slug: 'verbal-ability' },
  { id: 'sentence-improvement', name: 'Sentence Improvement', category_slug: 'verbal-ability' },
  { id: 'change-of-voice', name: 'Change of Voice', category_slug: 'verbal-ability' },
  { id: 'change-of-speech', name: 'Change of Speech', category_slug: 'verbal-ability' },
  { id: 'ordering-of-words', name: 'Ordering of Words', category_slug: 'verbal-ability' },
  { id: 'ordering-of-sentences', name: 'Ordering of Sentences', category_slug: 'verbal-ability' },
  { id: 'sentence-formation', name: 'Sentence Formation', category_slug: 'verbal-ability' },
  { id: 'paragraph-formation', name: 'Paragraph Formation', category_slug: 'verbal-ability' },
  { id: 'completing-statements', name: 'Completing Statements', category_slug: 'verbal-ability' },
  { id: 'selecting-words', name: 'Selecting Words', category_slug: 'verbal-ability' },
  { id: 'double-fillers', name: 'Double Fillers & Connectors', category_slug: 'verbal-ability' },
  { id: 'cloze-test', name: 'Cloze Test', category_slug: 'verbal-ability' },
  { id: 'reading-comprehension', name: 'Reading Comprehension', category_slug: 'verbal-ability' },
  { id: 'verbal-analogies', name: 'Verbal Analogies', category_slug: 'verbal-ability' },

  // ── 6. Nonverbal Reasoning (12 Topics) ──
  { id: 'pattern-completion', name: 'Visual Series & Pattern Completion', category_slug: 'nonverbal-reasoning' },
  { id: 'mirror-images', name: 'Mirror & Water Images', category_slug: 'nonverbal-reasoning' },
  { id: 'figure-matrix', name: 'Figure Matrix', category_slug: 'nonverbal-reasoning' },
  { id: 'rule-detection', name: 'Rule Detection', category_slug: 'nonverbal-reasoning' },
  { id: 'dot-situation', name: 'Dot Situation', category_slug: 'nonverbal-reasoning' },
  { id: 'embedded-images', name: 'Embedded Images', category_slug: 'nonverbal-reasoning' },
  { id: 'counting-of-figures', name: 'Counting of Figures', category_slug: 'nonverbal-reasoning' },
  { id: 'grouping-of-images', name: 'Grouping of Identical Figures', category_slug: 'nonverbal-reasoning' },
  { id: 'shape-construction', name: 'Shape Construction & Reconstruction', category_slug: 'nonverbal-reasoning' },
  { id: 'nonverbal-analogy', name: 'Nonverbal Analogy', category_slug: 'nonverbal-reasoning' },
  { id: 'nonverbal-classification', name: 'Nonverbal Classification', category_slug: 'nonverbal-reasoning' },

  // ── 7. Technical & Cognitive Aptitude (6 Topics) ──
  { id: 'pseudocode-tracing', name: 'Pseudocode & Variable Tracing', category_slug: 'technical-aptitude' },
  { id: 'bitwise-operators', name: 'Bitwise Operators & Logic', category_slug: 'technical-aptitude' },
  { id: 'recursion-functions', name: 'Recursion & Function Scope', category_slug: 'technical-aptitude' },
  { id: 'attention-to-detail', name: 'Attention to Detail & Visual Checking', category_slug: 'technical-aptitude' },
  { id: 'code-debugging-logic', name: 'Code Debugging & Automata Fix', category_slug: 'technical-aptitude' },
  { id: 'cloud-networking-basics', name: 'General Tech, OS & Cloud Basics', category_slug: 'technical-aptitude' },
  { id: 'automata-theory-basics', name: 'Automata Theory Basics', category_slug: 'technical-aptitude' },
];

export const BUILTIN_BLUEPRINT_IDS = new Set(BUILTIN_BLUEPRINTS.map(b => b.id));

export const mockExamBlueprintService = {
  /**
   * Returns all active blueprints, merging immutable built-in patterns with saved custom blueprints.
   */
  async getAllBlueprints(): Promise<MockExamTemplate[]> {
    const map = new Map<string, MockExamTemplate>();

    // 1. Built-in defaults (always active and protected)
    BUILTIN_BLUEPRINTS.forEach(b => {
      map.set(b.id, { ...b, sections: b.sections.map(s => ({ ...s })) });
    });

    // 2. Custom blueprints from local storage cache
    if (typeof window !== 'undefined') {
      try {
        const cached = localStorage.getItem(BLUEPRINTS_STORAGE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed)) {
            parsed.forEach((b: MockExamTemplate) => {
              // Only load valid custom templates (built-ins cannot be overwritten from local cache)
              if (b && b.id && !BUILTIN_BLUEPRINT_IDS.has(b.id)) {
                map.set(b.id, b);
              }
            });
          }
        }
      } catch (e) {
        console.warn('[mockExamBlueprintService.getAllBlueprints] Cache read error:', e);
      }
    }

    return Array.from(map.values());
  },

  async getBlueprintById(id: string): Promise<MockExamTemplate | null> {
    const all = await this.getAllBlueprints();
    return all.find(b => b.id === id) || null;
  },

  async saveBlueprint(blueprint: MockExamTemplate): Promise<MockExamTemplate> {
    // Prevent overriding built-in official blueprints
    if (blueprint.id && BUILTIN_BLUEPRINT_IDS.has(blueprint.id)) {
      throw new Error(
        'Built-in enterprise blueprints are official standards and cannot be modified. Please duplicate the blueprint to create a custom variation.'
      );
    }

    const toSave: MockExamTemplate = {
      ...blueprint,
      id: blueprint.id || `bp-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      is_default: false,
      updated_at: new Date().toISOString(),
    };

    // Update local cache
    if (typeof window !== 'undefined') {
      try {
        const cached = localStorage.getItem(BLUEPRINTS_STORAGE_KEY);
        const currentCustom: MockExamTemplate[] = cached ? JSON.parse(cached) : [];
        const idx = currentCustom.findIndex(b => b.id === toSave.id);
        if (idx >= 0) {
          currentCustom[idx] = toSave;
        } else {
          currentCustom.unshift(toSave);
        }
        localStorage.setItem(BLUEPRINTS_STORAGE_KEY, JSON.stringify(currentCustom));
        window.dispatchEvent(new CustomEvent('prepunite_blueprints_updated', { detail: toSave }));
      } catch (e) {
        console.warn('[mockExamBlueprintService.saveBlueprint] Cache save error:', e);
      }
    }

    return toSave;
  },

  async deleteBlueprint(id: string): Promise<boolean> {
    if (BUILTIN_BLUEPRINT_IDS.has(id)) {
      throw new Error('Built-in enterprise blueprint cannot be deleted.');
    }

    // Update local cache
    if (typeof window !== 'undefined') {
      try {
        const cached = localStorage.getItem(BLUEPRINTS_STORAGE_KEY);
        if (cached) {
          const currentCustom: MockExamTemplate[] = JSON.parse(cached);
          const filtered = currentCustom.filter(b => b.id !== id);
          localStorage.setItem(BLUEPRINTS_STORAGE_KEY, JSON.stringify(filtered));
        }
        window.dispatchEvent(new CustomEvent('prepunite_blueprints_updated', { detail: { id, deleted: true } }));
      } catch (e) {
        console.warn('[mockExamBlueprintService.deleteBlueprint] Cache delete error:', e);
      }
    }

    return true;
  },

  async resetToDefaults(): Promise<MockExamTemplate[]> {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(BLUEPRINTS_STORAGE_KEY);
        window.dispatchEvent(new CustomEvent('prepunite_blueprints_updated', { detail: BUILTIN_BLUEPRINTS }));
      } catch {}
    }
    return BUILTIN_BLUEPRINTS;
  },

  /**
   * Returns all aptitude topics grouped by category, merging database topics with fallbacks
   */
  async getAptitudeTopics(): Promise<{ id: string; name: string; category_slug: string }[]> {
    const topicMap = new Map<string, { id: string; name: string; category_slug: string }>();

    // 1. Seed with curated topics
    FALLBACK_APTITUDE_TOPICS.forEach(t => topicMap.set(t.id, t));

    // 2. Overlay live DB topics from Supabase
    try {
      const { data, error } = await supabase
        .from('aptitude_topics')
        .select('id, name, category_slug')
        .order('name', { ascending: true });

      if (!error && data && data.length > 0) {
        data.forEach(d => {
          if (d.id && d.name) {
            topicMap.set(d.id, {
              id: d.id,
              name: d.name,
              category_slug: d.category_slug || 'arithmetic-aptitude',
            });
          }
        });
      }
    } catch {}

    return Array.from(topicMap.values()).sort((a, b) => a.name.localeCompare(b.name));
  },

  getTechnicalMcqTopics() {
    return TECHNICAL_MCQ_SUBJECTS;
  },

  getCodingTopics(track?: string) {
    if (!track || track === 'ALL') return CODING_CATEGORIES;
    return CODING_CATEGORIES.filter(c => c.track === track);
  },
};
