import { supabase } from '@/lib/supabase';
import { GUEST_EMAIL } from '@/contexts/AuthContext';
import type { ProgrammingProblem, TechnicalMcq, TechnicalMcqProgress, ProblemLevel, ProblemCategory, ProgrammingTopic, TechnicalTrack, CampusDsaStage, CampusDsaProblem } from '@/types/technical';
import { PROGRAMMING_TOPICS, PROGRAMMING_150_STAGES, CAMPUS_DSA_TOPICS, TECHNICAL_MCQ_TOPICS, STAGE_SUBTOPIC_TO_STAGE_MAP } from './programmingTopicsData';
import { SQL_PRACTICE_TOPICS } from './sqlTopicsData';
import { CAMPUS_DSA_ROADMAP_STAGES } from './campusDsaRoadmapData';
import { computeSha256Hex } from '@/utils/questionParser';
import { enrichCodingProblemForExam } from './campusDsaExamDataset';
import { getProgramming150TestCases } from './programming150TestCases';
import { getSqlPracticeTestCases } from './sqlPracticeTestCases';

import type { TechnicalProblemRow, TechnicalMcqRow } from '@/lib/database.types';
import { auditService } from './audit.service';
import { streakService } from './streak.service';

export interface TechnicalImportReport {
  success: number;
  importedCount: number;
  duplicates: number;
  invalid: number;
  errors: { itemIndex: number; title?: string; reason: string }[];
  supabaseSynced: boolean;
}
const SOLVED_PROBLEMS_KEY = 'prepunite_solved_coding_problems';
const SOLVED_MCQS_KEY = 'prepunite_solved_technical_mcqs';

const TECHNICAL_PROBLEM_COLUMNS = 'id, topic_id, track, title, slug, level, category, category_label, description, constraints, test_cases, sample_input, sample_output, explanation, solutions, time_complexity, space_complexity, hints, company_tags, is_hidden, is_deleted, sort_order, created_at, updated_at';

type RawDbProblem = Partial<TechnicalProblemRow> & Partial<ProgrammingProblem> & {
  id: string;
  title: string;
};

type RawDbMcq = Partial<TechnicalMcqRow> & Partial<TechnicalMcq> & {
  id: string;
};

const normalizeDbProblem = (rawD: RawDbProblem, solvedSet: Set<string>): ProgrammingProblem => {
  const d: any = (rawD.id?.startsWith('lc-') || rawD.track === 'CAMPUS_DSA')
    ? enrichCodingProblemForExam(rawD)
    : rawD;
  const solutionsObj = (typeof d.solutions === 'object' && d.solutions !== null) ? d.solutions as any : {};
  const leetcodeUrl =
    (d as any).leetcode_url ||
    d.leetcodeUrl ||
    solutionsObj.leetcodeUrl ||
    (Array.isArray(d.constraints) ? (d.constraints as string[]).find((c: string) => typeof c === 'string' && c.startsWith('LC_URL:'))?.replace('LC_URL:', '') : '') ||
    '';
  const leetcodeNumber =
    (d as any).leetcode_number ||
    d.leetcodeNumber ||
    solutionsObj.leetcodeNumber ||
    (Array.isArray(d.constraints)
      ? parseInt((d.constraints as string[]).find((c: string) => typeof c === 'string' && c.startsWith('LC_NUM:'))?.replace('LC_NUM:', '') || '0', 10) || undefined
      : undefined);
  const pattern = d.pattern || solutionsObj.pattern || d.category_label || d.categoryLabel || '';
  const keyIntuition = d.keyIntuition || solutionsObj.keyIntuition || d.explanation || d.description || '';
  const resolvedCategoryLabel = pattern || d.category_label || d.categoryLabel;
  const resolvedTopicId = d.topic_id || d.topicId;
  const rawTestCases = Array.isArray((d as any).sample_cases) && (d as any).sample_cases.length > 0
    ? (d as any).sample_cases
    : (Array.isArray(d.test_cases) ? d.test_cases : (Array.isArray(d.testCases) ? d.testCases : []));

  const p150Bundle = (d.track === 'PROGRAMMING_150' || !d.track)
    ? getProgramming150TestCases(d.id, rawTestCases)
    : d.track === 'SQL_PRACTICE'
    ? getSqlPracticeTestCases(d.id, rawTestCases)
    : null;

  const resolvedSampleCases = p150Bundle
    ? p150Bundle.sampleCases
    : (Array.isArray((d as any).sample_cases) && (d as any).sample_cases.length > 0
        ? (d as any).sample_cases
        : rawTestCases.filter((tc: any) => !tc.is_hidden));

  const resolvedHiddenCases = p150Bundle
    ? p150Bundle.hiddenCases
    : (Array.isArray((d as any).hidden_test_cases) && (d as any).hidden_test_cases.length > 0
        ? (d as any).hidden_test_cases
        : rawTestCases.filter((tc: any) => tc.is_hidden));

  const resolvedTestCases = resolvedSampleCases.length > 0 ? resolvedSampleCases : rawTestCases;
  const resolvedSampleInput = d.sample_input || d.sampleInput || (resolvedSampleCases[0]?.input || '');
  const resolvedSampleOutput = d.sample_output || d.sampleOutput || (resolvedSampleCases[0]?.output || '');
  const resolvedTimeComplexity = d.time_complexity || d.timeComplexity || 'O(N)';
  const resolvedSpaceComplexity = d.space_complexity || d.spaceComplexity || 'O(1)';
  const resolvedCompanyTags = Array.isArray(d.company_tags) ? (d.company_tags as string[]) : (Array.isArray(d.companyTags) ? d.companyTags : []);

  return {
    id: d.id,
    title: d.title,
    slug: d.slug || d.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    track: (d.track as 'PROGRAMMING_150' | 'CAMPUS_DSA' | 'SQL_PRACTICE') || 'PROGRAMMING_150',
    level: d.level === 'BASIC' ? 'BASIC' : ((d.level as ProblemLevel) || 'MEDIUM'),
    category: (d.category as ProblemCategory) || 'SYNTAX_BASICS',
    categoryLabel: resolvedCategoryLabel,
    category_label: resolvedCategoryLabel,
    topicId: resolvedTopicId,
    topic_id: resolvedTopicId,
    description: d.description || keyIntuition || '',
    constraints: Array.isArray(d.constraints)
      ? (d.constraints as string[]).filter((c: string) => typeof c === 'string' && !c.startsWith('LC_URL:') && !c.startsWith('LC_NUM:'))
      : [],
    testCases: resolvedTestCases,
    test_cases: resolvedTestCases,
    sampleCases: resolvedSampleCases,
    hiddenTestCases: resolvedHiddenCases,
    sampleInput: resolvedSampleInput,
    sample_input: resolvedSampleInput,
    sampleOutput: resolvedSampleOutput,
    sample_output: resolvedSampleOutput,
    explanation: d.explanation || keyIntuition || '',
    solutions: (d.solutions as any) || { java: '', python: '', cpp: '', c: '' },
    timeComplexity: resolvedTimeComplexity,
    time_complexity: resolvedTimeComplexity,
    spaceComplexity: resolvedSpaceComplexity,
    space_complexity: resolvedSpaceComplexity,
    hints: Array.isArray(d.hints) ? (d.hints as string[]) : [],
    companyTags: resolvedCompanyTags,
    company_tags: resolvedCompanyTags,
    is_hidden: d.is_hidden || false,
    is_deleted: d.is_deleted || false,
    sort_order: d.sort_order || 0,
    solved: solvedSet.has(d.id),
    created_at: d.created_at,
    updated_at: d.updated_at,
    leetcodeUrl,
    leetcodeNumber,
    pattern,
    keyIntuition,
  };
};

const normalizeDbMcq = (d: RawDbMcq): TechnicalMcq => {
  const rawTags: string[] = Array.isArray(d.company_tags)
    ? (d.company_tags as string[])
    : (Array.isArray(d.companyTags) ? d.companyTags : []);
  const typeTag = rawTags.find((t: string) => t.startsWith('TYPE:'))?.replace('TYPE:', '') as any;
  const companyTags = rawTags.filter((t: string) => !t.startsWith('TYPE:'));
  const questionType = d.question_type || d.questionType || typeTag || (d.code_snippet ? 'OUTPUT_PREDICTION' : 'CONCEPTUAL');
  const resolvedCategory = d.topic_category || d.topicCategory || 'C_PROGRAMMING';
  const resolvedTopicId = d.topic_id || d.topicId;
  const resolvedCodeSnippet = d.code_snippet || d.codeSnippet || '';
  const resolvedCorrectOption =
    typeof d.correct_option_index === 'number'
      ? d.correct_option_index
      : (typeof d.correctOptionIndex === 'number' ? d.correctOptionIndex : -1);

  return {
    id: d.id,
    topic: (d as any).topic_name || (d as any).topic || 'General',
    topicCategory: resolvedCategory as any,
    topic_category: resolvedCategory,
    topicId: resolvedTopicId,
    topic_id: resolvedTopicId,
    questionType,
    question_type: questionType,
    question: d.question || '',
    codeSnippet: resolvedCodeSnippet,
    code_snippet: resolvedCodeSnippet,
    options: Array.isArray(d.options) ? (d.options as string[]) : ['A', 'B', 'C', 'D'],
    correctOptionIndex: resolvedCorrectOption,
    correct_option_index: resolvedCorrectOption,
    explanation: d.explanation || '',
    companyTags,
    company_tags: companyTags,
    difficulty: d.difficulty || 'MEDIUM',
    is_hidden: d.is_hidden || false,
    is_deleted: d.is_deleted || false,
    sort_order: d.sort_order || 0,
    created_at: d.created_at,
    updated_at: d.updated_at,
  };
};

export const technicalService = {
  // ─── Technical MCQ Progress Management ────────────────────────────────────
  getMcqProgress(): Record<string, TechnicalMcqProgress> {
    if (typeof window === 'undefined') return {};
    try {
      const stored = localStorage.getItem(SOLVED_MCQS_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  },

  saveMcqProgress(mcqId: string, progress: TechnicalMcqProgress, userEmail?: string): void {
    const existing = this.getMcqProgress();
    existing[mcqId] = progress;
    try {
      localStorage.setItem(SOLVED_MCQS_KEY, JSON.stringify(existing));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('prepunite-storage-update'));
      }
    } catch (e) {
      console.error('Failed to save MCQ progress to localStorage:', e);
    }

    if (userEmail && userEmail !== GUEST_EMAIL) {
      supabase
        .from('user_mcq_progress')
        .upsert({
          user_email: userEmail,
          mcq_id: mcqId,
          is_solved: !!progress.solved,
          selected_option: typeof progress.selectedOption === 'number' ? progress.selectedOption : null,
          wrong_picks: progress.wrongPicks || [],
          last_attempted_at: new Date().toISOString(),
        }, { onConflict: 'user_email,mcq_id' })
        .then(({ error }) => {
          if (error) console.warn('Supabase MCQ progress sync failed:', error.message);
        });
    }
  },

  // ─── Solved Problem State Management ─────────────────────────────────────
  getSolvedProblemIds(): Set<string> {
    if (typeof window === 'undefined') return new Set();
    const set = new Set<string>();
    try {
      const stored = localStorage.getItem(SOLVED_PROBLEMS_KEY);
      if (stored) {
        JSON.parse(stored).forEach((id: string) => set.add(id));
      }
      const legacy = localStorage.getItem('prepunite_solved_problems');
      if (legacy) {
        JSON.parse(legacy).forEach((id: string) => set.add(id));
      }
    } catch {
      return new Set();
    }
    return set;
  },


  toggleCampusDsaProblemSolved(problemId: string, userEmail?: string): boolean {
    const solvedSet = this.getSolvedProblemIds();
    let isNowSolved = false;
    if (solvedSet.has(problemId)) {
      solvedSet.delete(problemId);
      isNowSolved = false;
    } else {
      solvedSet.add(problemId);
      isNowSolved = true;
    }
    try {
      const arr = Array.from(solvedSet);
      localStorage.setItem(SOLVED_PROBLEMS_KEY, JSON.stringify(arr));
      localStorage.setItem('prepunite_solved_problems', JSON.stringify(arr));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('prepunite-storage-update'));
      }
    } catch {}

    if (userEmail && userEmail !== GUEST_EMAIL) {
      if (isNowSolved) {
        supabase
          .from('user_technical_progress')
          .upsert({
            user_email: userEmail,
            problem_id: problemId,
            track: 'CAMPUS_DSA',
            is_solved: true,
            completed_at: new Date().toISOString(),
            last_attempted_at: new Date().toISOString(),
          }, { onConflict: 'user_email,problem_id' })
          .then(({ error }) => {
            if (error) console.warn('Supabase Campus DSA progress sync failed:', error.message);
          });
      } else {
        supabase
          .from('user_technical_progress')
          .delete()
          .eq('user_email', userEmail)
          .eq('problem_id', problemId)
          .then(({ error }) => {
            if (error) console.warn('Supabase Campus DSA progress delete failed:', error.message);
          });
      }
    }

    return isNowSolved;
  },

  markProblemSolved(problemId: string, userEmail?: string, track: TechnicalTrack = 'PROGRAMMING_150'): void {
    const solvedSet = this.getSolvedProblemIds();
    if (!solvedSet.has(problemId)) {
      solvedSet.add(problemId);
      try {
        const arr = Array.from(solvedSet);
        localStorage.setItem(SOLVED_PROBLEMS_KEY, JSON.stringify(arr));
        localStorage.setItem('prepunite_solved_problems', JSON.stringify(arr));
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('prepunite-storage-update'));
        }
      } catch {}

      void streakService.recordDailyActivity(userEmail);

      if (userEmail && userEmail !== GUEST_EMAIL) {
        supabase
          .from('user_technical_progress')
          .upsert({
            user_email: userEmail,
            problem_id: problemId,
            track,
            is_solved: true,
            completed_at: new Date().toISOString(),
            last_attempted_at: new Date().toISOString(),
          }, { onConflict: 'user_email,problem_id' })
          .then(({ error }) => {
            if (error) console.warn('Supabase technical problem progress sync failed:', error.message);
          });
      }
    }
  },

  /**
   * Fetches the user's latest code submission for a given problem
   * Checks local storage cache first, then Supabase user_technical_submissions ledger
   */
  async getUserLatestSubmission(problemId: string, userEmail?: string): Promise<{
    language: string;
    sourceCode: string;
    status: string;
    passedCases: number;
    totalCases: number;
    createdAt?: string;
  } | null> {
    // 1. Fast local cache check
    let localResult: any = null;
    if (typeof window !== 'undefined') {
      try {
        const local = localStorage.getItem(`prepunite_submission_${problemId}`);
        if (local) {
          const parsed = JSON.parse(local);
          if (parsed && typeof parsed.sourceCode === 'string' && parsed.sourceCode.trim().length > 0) {
            localResult = parsed;
          }
        }
      } catch {}
    }

    // 2. Fetch from cloud ledger if user is signed in (Hydrates new device / new browser)
    if (userEmail && userEmail !== GUEST_EMAIL) {
      try {
        const cleanEmail = userEmail.toLowerCase().trim();
        const { data, error } = await supabase
          .from('user_technical_submissions')
          .select('language, source_code, status, passed_cases, total_cases, created_at')
          .eq('problem_id', problemId)
          .eq('user_email', cleanEmail)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (!error && data && data.source_code) {
          const cloudRes = {
            language: data.language || 'python',
            sourceCode: data.source_code,
            status: data.status || 'ACCEPTED',
            passedCases: data.passed_cases || 0,
            totalCases: data.total_cases || 0,
            createdAt: data.created_at,
          };

          // Reconcile: If local is missing OR cloud record is newer/equal, sync cloud to local disk
          const cloudTime = new Date(data.created_at).getTime();
          const localTime = localResult?.createdAt ? new Date(localResult.createdAt).getTime() : 0;
          if (!localResult || cloudTime >= localTime) {
            if (typeof window !== 'undefined') {
              try {
                localStorage.setItem(`prepunite_submission_${problemId}`, JSON.stringify(cloudRes));
                localStorage.setItem(`prepunite_ide_draft_${problemId}_${cloudRes.language}`, cloudRes.sourceCode);
              } catch {}
            }
            return cloudRes;
          }
        }
      } catch (e) {
        console.warn('Failed to load user submission from Supabase:', e);
      }
    }

    return localResult;
  },

  /**
   * Debounced cloud draft persistence (Tier 2 in LeetCode/GfG architecture)
   */
  async saveUserDraft(
    problemId: string,
    language: string,
    sourceCode: string,
    userEmail?: string
  ): Promise<void> {
    if (!problemId || !sourceCode) return;
    const cleanEmail = userEmail ? userEmail.toLowerCase().trim() : GUEST_EMAIL;

    // 1. Instant local persistence
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(`prepunite_ide_draft_${problemId}_${language}`, sourceCode);
        localStorage.setItem(`paper_code_${problemId}_${language}`, sourceCode);
        localStorage.setItem(`prepunite_draft_time_${problemId}_${language}`, Date.now().toString());
      } catch {}
    }

    // 2. Cloud draft sync for authenticated users
    if (userEmail && userEmail !== GUEST_EMAIL) {
      try {
        await supabase.from('user_technical_submissions').insert({
          user_email: cleanEmail,
          problem_id: problemId,
          language,
          source_code: sourceCode,
          status: 'DRAFT',
          runtime_ms: 0,
          memory_kb: 0,
          passed_cases: 0,
          total_cases: 0,
          error_output: null,
        });
      } catch (err) {
        console.warn('Cloud draft auto-save fallback:', err);
      }
    }
  },

  /**
   * Persists a completed or submitted code solution both locally and to Supabase
   */
  async saveUserSubmission(
    problemId: string,
    language: string,
    sourceCode: string,
    status: string,
    passedCases: number,
    totalCases: number,
    userEmail?: string,
    track: TechnicalTrack = 'PROGRAMMING_150'
  ): Promise<void> {
    const payload = {
      language,
      sourceCode,
      status,
      passedCases,
      totalCases,
      createdAt: new Date().toISOString(),
    };

    // 1. Persist locally for instant hydration across tabs & reloads
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(`prepunite_submission_${problemId}`, JSON.stringify(payload));
        localStorage.setItem(`prepunite_ide_draft_${problemId}_${language}`, sourceCode);
        localStorage.setItem(`paper_code_${problemId}_${language}`, sourceCode);
      } catch {}
    }

    // 2. If all test cases passed, mark solved in local and DB state
    const isAccepted = status === 'ACCEPTED' && passedCases === totalCases && totalCases > 0;
    if (isAccepted) {
      this.markProblemSolved(problemId, userEmail, track);
    }

    // 3. Persist to Supabase ledger if authenticated
    if (userEmail && userEmail !== GUEST_EMAIL) {
      const cleanEmail = userEmail.toLowerCase().trim();
      try {
        const { error: rpcErr } = await supabase.rpc('record_verified_coding_submission', {
          p_user_email: cleanEmail,
          p_problem_id: problemId,
          p_language: language,
          p_source_code: sourceCode,
          p_status: status,
          p_runtime_ms: 0,
          p_memory_kb: 0,
          p_passed_cases: passedCases,
          p_total_cases: totalCases,
          p_error_output: null,
        });

        if (rpcErr) {
          // Direct table insert fallback if RPC is not present
          await supabase.from('user_technical_submissions').insert({
            user_email: cleanEmail,
            problem_id: problemId,
            language,
            source_code: sourceCode,
            status,
            runtime_ms: 0,
            memory_kb: 0,
            passed_cases: passedCases,
            total_cases: totalCases,
            error_output: null,
          });
        }
      } catch {
        // Direct table insert fallback
        try {
          await supabase.from('user_technical_submissions').insert({
            user_email: cleanEmail,
            problem_id: problemId,
            language,
            source_code: sourceCode,
            status,
            runtime_ms: 0,
            memory_kb: 0,
            passed_cases: passedCases,
            total_cases: totalCases,
            error_output: null,
          });
        } catch {}
      }
    }
  },

  async fetchAndSyncFromSupabase(userEmail?: string): Promise<void> {
    if (!userEmail || userEmail === GUEST_EMAIL || typeof window === 'undefined') return;

    try {
      // Sync Solved Problems — track-aware:
      // - PROGRAMMING_150: always restore from Supabase (user directly solves these)
      // - CAMPUS_DSA: only restore if a LeetCode account is actively linked.
      //   Without a linked account, campus DSA solved state should be 0 (source of
      //   truth is LeetCode, not a stale Supabase row). This prevents ghost-restoring
      //   manually-marked rows after the user de-links their LeetCode account.
      const { data: probData } = await supabase
        .from('user_technical_progress')
        .select('problem_id, track')
        .eq('user_email', userEmail)
        .eq('is_solved', true);

      if (probData && probData.length > 0) {
        // Check if a LeetCode profile is currently linked
        const lcProfile = (() => {
          try {
            const raw = localStorage.getItem('prepunite_leetcode_profile');
            return raw ? JSON.parse(raw) : null;
          } catch { return null; }
        })();
        const isLeetCodeLinked = !!lcProfile?.username;

        const currentSet = this.getSolvedProblemIds();
        probData.forEach(r => {
          // Skip CAMPUS_DSA rows when no LeetCode account is linked
          if (r.track === 'CAMPUS_DSA' && !isLeetCodeLinked) return;
          currentSet.add(r.problem_id);
        });
        localStorage.setItem(SOLVED_PROBLEMS_KEY, JSON.stringify(Array.from(currentSet)));
      }

      // Sync MCQ Progress
      const { data: mcqData } = await supabase
        .from('user_mcq_progress')
        .select('*')
        .eq('user_email', userEmail);

      if (mcqData && mcqData.length > 0) {
        const currentMcqMap = this.getMcqProgress();
        mcqData.forEach(r => {
          currentMcqMap[r.mcq_id] = {
            solved: r.is_solved,
            selectedOption: r.selected_option,
            wrongPicks: Array.isArray(r.wrong_picks) ? r.wrong_picks : [],
          };
        });
        localStorage.setItem(SOLVED_MCQS_KEY, JSON.stringify(currentMcqMap));
      }
    } catch (e) {
      console.warn('Failed to fetch technical progress from Supabase:', e);
    }
  },

  // ─── Direct Supabase Sync & LocalStorage Migration ────────────────────────
  async syncPendingLocalStorageToSupabase(): Promise<void> {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem('prepunite_imported_programming_problems');
      if (stored) {
        const raw = JSON.parse(stored);
        if (Array.isArray(raw) && raw.length > 0) {
          const payloads = raw.map(p => ({
            id: p.id,
            topic_id: p.topicId || p.topic_id || 'syntax-operators',
            track: p.track || 'PROGRAMMING_150',
            title: p.title,
            slug: p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
            level: p.level || 'MEDIUM',
            category: p.category || 'SYNTAX_BASICS',
            category_label: p.categoryLabel || p.category_label || 'General Programming',
            description: p.description || '',
            constraints: Array.isArray(p.constraints) ? p.constraints : [],
            test_cases: p.testCases || p.test_cases || [],
            sample_input: p.sampleInput || p.sample_input || '',
            sample_output: p.sampleOutput || p.sample_output || '',
            explanation: p.explanation || '',
            solutions: p.solutions || {},
            time_complexity: p.timeComplexity || p.time_complexity || 'O(N)',
            space_complexity: p.spaceComplexity || p.space_complexity || 'O(1)',
            hints: Array.isArray(p.hints) ? p.hints : [],
            company_tags: [],
            is_hidden: !!p.is_hidden,
            is_deleted: false,
            sort_order: p.sort_order || 0,
          }));
          const { error } = await supabase.from('technical_problems').upsert(payloads, { onConflict: 'id' });
          if (!error) {
            localStorage.removeItem('prepunite_imported_programming_problems');
          }
        } else {
          localStorage.removeItem('prepunite_imported_programming_problems');
        }
      }

      const storedMcqs = localStorage.getItem('prepunite_imported_technical_mcqs');
      if (storedMcqs) {
        const rawMcqs = JSON.parse(storedMcqs);
        if (Array.isArray(rawMcqs) && rawMcqs.length > 0) {
          const payloads = rawMcqs.map(m => ({
            id: m.id,
            topic_id: m.topicId || m.topic_id,
            category: m.category || 'C_PROGRAMMING',
            category_label: m.categoryLabel || m.category_label || 'C Programming',
            question: m.question,
            options: m.options,
            correct_option_index: m.correctOptionIndex ?? m.correct_option_index ?? 0,
            explanation: m.explanation || '',
            difficulty: m.difficulty || 'MEDIUM',
            company_tags: [],
            is_hidden: !!m.is_hidden,
            is_deleted: false,
            sort_order: m.sort_order || 0,
          }));
          const { error } = await supabase.from('technical_mcqs').upsert(payloads, { onConflict: 'id' });
          if (!error) {
            localStorage.removeItem('prepunite_imported_technical_mcqs');
          }
        } else {
          localStorage.removeItem('prepunite_imported_technical_mcqs');
        }
      }
    } catch (e) {
      console.warn('Local storage sync to Supabase note:', e);
    }
  },

  // ─── TOPIC CRUD (Supabase-First with Seed Fallback) ─────────────────────────
  async getTopicsForTrack(track: TechnicalTrack): Promise<ProgrammingTopic[]> {
    if (track === 'PROGRAMMING_150') {
      try {
        const { data, error } = await supabase
          .from('technical_topics')
          .select('*')
          .eq('track', 'PROGRAMMING_150')
          .order('sort_order', { ascending: true });

        if (!error && data && data.length > 0) {
          const stageRows = data.filter((d: any) => d.id?.startsWith('stage-'));
          if (stageRows.length > 0) {
            return stageRows.map((d: any) => {
              const staticStage = PROGRAMMING_150_STAGES.find(s => s.id === d.id);
              return {
                id: d.id,
                title: d.name || d.title || staticStage?.title || d.id,
                name: d.name || d.title || staticStage?.title || d.id,
                cluster: d.cluster || staticStage?.cluster || 'Stage',
                description: d.description || staticStage?.description || '',
                iconName: d.icon_name || d.iconName || staticStage?.iconName || 'Terminal',
                icon_name: d.icon_name || staticStage?.iconName || 'Terminal',
                category: d.category || staticStage?.category || 'SYNTAX_BASICS',
                track: 'PROGRAMMING_150' as TechnicalTrack,
                order: d.sort_order || staticStage?.order || 0,
                sort_order: d.sort_order || staticStage?.order || 0,
                is_hidden: d.is_hidden || false,
                tips: Array.isArray(d.tips) && d.tips.length > 0 ? d.tips : staticStage?.tips || [],
                subtopicIds: staticStage?.subtopicIds || [],
                subtopics: staticStage?.subtopics || [],
                stageNumber: staticStage?.stageNumber,
                created_at: d.created_at,
                updated_at: d.updated_at,
              };
            });
          }
        }
      } catch (err) {
        console.warn('Failed to query technical_topics from Supabase, using fallback stages:', err);
      }
      return PROGRAMMING_150_STAGES;
    }

    if (track === 'CAMPUS_DSA') {
      try {
        const { data, error } = await supabase
          .from('technical_topics')
          .select('*')
          .eq('track', 'CAMPUS_DSA')
          .order('sort_order', { ascending: true });

        const dbMap = new Map<string, any>();
        if (!error && Array.isArray(data)) {
          for (const d of data) {
            dbMap.set(d.id, d);
          }
        }

        return CAMPUS_DSA_ROADMAP_STAGES.map((s, idx) => {
          const d = dbMap.get(s.id);
          return {
            id: s.id,
            title: s.title,
            name: s.title,
            cluster: s.cluster,
            description: s.description,
            iconName: s.iconName || d?.icon_name || 'Sliders',
            icon_name: s.iconName || d?.icon_name || 'Sliders',
            category: 'DSA' as ProblemCategory,
            track: 'CAMPUS_DSA' as TechnicalTrack,
            order: s.stageNumber || idx + 1,
            sort_order: s.stageNumber || idx + 1,
            is_hidden: d?.is_hidden || false,
            tips: [`Core Pattern: ${s.corePattern}`, `Estimated Time: ${s.estimatedHours}`],
            created_at: d?.created_at,
            updated_at: d?.updated_at,
          };
        });
      } catch (err) {
        console.warn('Failed to query technical_topics for Campus DSA, using fallback stages:', err);
      }

      return CAMPUS_DSA_ROADMAP_STAGES.map((s, idx) => ({
        id: s.id,
        title: s.title,
        name: s.title,
        cluster: s.cluster,
        description: s.description,
        iconName: s.iconName || 'Sliders',
        icon_name: s.iconName || 'Sliders',
        category: 'DSA' as ProblemCategory,
        track: 'CAMPUS_DSA' as TechnicalTrack,
        order: s.stageNumber || idx + 1,
        sort_order: s.stageNumber || idx + 1,
        is_hidden: false,
        tips: [`Core Pattern: ${s.corePattern}`, `Estimated Time: ${s.estimatedHours}`],
      }));
    }

    try {
      const { data, error } = await supabase
        .from('technical_topics')
        .select('*')
        .eq('track', track)
        .order('sort_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((d: any) => ({
          id: d.id,
          title: d.name || d.title,
          name: d.name || d.title,
          cluster: d.cluster,
          description: d.description || '',
          iconName: d.icon_name || d.iconName || 'Code2',
          icon_name: d.icon_name || 'Code2',
          category: d.category,
          track: d.track,
          order: d.sort_order || 0,
          sort_order: d.sort_order || 0,
          is_hidden: d.is_hidden || false,
          tips: Array.isArray(d.tips) ? d.tips : [],
          created_at: d.created_at,
          updated_at: d.updated_at,
        }));
      }
    } catch (err) {
      console.warn('Failed to query technical_topics from Supabase, using fallback seed:', err);
    }

    if (track === 'TECHNICAL_MCQS') return TECHNICAL_MCQ_TOPICS;
    if (track === 'SQL_PRACTICE') return SQL_PRACTICE_TOPICS;
    return PROGRAMMING_150_STAGES;
  },

  async getAllTopics(): Promise<ProgrammingTopic[]> {
    try {
      const { data, error } = await supabase
        .from('technical_topics')
        .select('*')
        .order('sort_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((d: any) => ({
          id: d.id,
          title: d.name || d.title,
          name: d.name || d.title,
          cluster: d.cluster,
          description: d.description || '',
          iconName: d.icon_name || d.iconName || 'Code2',
          icon_name: d.icon_name || 'Code2',
          category: d.category,
          track: d.track,
          order: d.sort_order || 0,
          sort_order: d.sort_order || 0,
          is_hidden: d.is_hidden || false,
          tips: Array.isArray(d.tips) ? d.tips : [],
          created_at: d.created_at,
          updated_at: d.updated_at,
        }));
      }
    } catch {}

    return [...PROGRAMMING_TOPICS, ...CAMPUS_DSA_TOPICS, ...SQL_PRACTICE_TOPICS, ...TECHNICAL_MCQ_TOPICS];
  },

  async saveTopic(topic: Partial<ProgrammingTopic>): Promise<{ success: boolean; error?: string }> {
    if (!topic.id || !(topic.name || topic.title)) {
      return { success: false, error: 'Topic ID and Name are required.' };
    }

    const payload = {
      id: topic.id.trim(),
      track: topic.track || 'PROGRAMMING_150',
      category: topic.category || 'SYNTAX_BASICS',
      name: (topic.name || topic.title || '').trim(),
      cluster: (topic.cluster || 'General').trim(),
      description: topic.description || '',
      icon_name: topic.icon_name || topic.iconName || 'Code2',
      sort_order: topic.sort_order ?? topic.order ?? 0,
      is_hidden: !!topic.is_hidden,
      tips: Array.isArray(topic.tips) ? topic.tips : [],
    };

    try {
      const { error } = await supabase
        .from('technical_topics')
        .upsert(payload, { onConflict: 'id' });

      if (error) throw error;
      return { success: true };
    } catch (err: any) {
      console.error('Error saving technical topic to Supabase:', err);
      return { success: false, error: err.message };
    }
  },

  async toggleTopicVisibility(id: string, is_hidden: boolean): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('technical_topics')
        .update({ is_hidden })
        .eq('id', id);

      if (error) throw error;
      return true;
    } catch (e) {
      console.error('Failed to toggle topic visibility in Supabase:', e);
      return false;
    }
  },

  async deleteTopic(id: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('technical_topics')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    } catch (e) {
      console.error('Failed to delete topic from Supabase:', e);
      return false;
    }
  },

  // ─── PROGRAMMING PROBLEMS CRUD (Pure Supabase, matching Aptitude) ─────────
  async getProgramming150Problems(): Promise<ProgrammingProblem[]> {
    await this.syncPendingLocalStorageToSupabase();
    const solvedSet = this.getSolvedProblemIds();

    // 1. Prefer safe non-solution RPC (post-hardening)
    try {
      const { data: rpcData, error: rpcErr } = await supabase.rpc('get_practice_technical_problems', {
        p_track: 'PROGRAMMING_150',
        p_category: null,
      });
      if (!rpcErr && Array.isArray(rpcData) && rpcData.length > 0) {
        return rpcData.map((d: any) => normalizeDbProblem(d, solvedSet));
      }
    } catch {}

    // 2. Fallback to direct query for admins or pre-migration environments
    try {
      const { data, error } = await supabase
        .from('technical_problems')
        .select(TECHNICAL_PROBLEM_COLUMNS)
        .eq('track', 'PROGRAMMING_150')
        .or('is_deleted.is.null,is_deleted.eq.false')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true });

      if (error) throw error;
      if (data && data.length > 0) {
        return data.map(d => normalizeDbProblem(d, solvedSet));
      }
    } catch (e) {
      console.error('Failed to query technical_problems from Supabase:', e);
    }

    return [];
  },

  async getSqlPracticeProblems(): Promise<ProgrammingProblem[]> {
    await this.syncPendingLocalStorageToSupabase();
    const solvedSet = this.getSolvedProblemIds();

    try {
      const { data: rpcData, error: rpcErr } = await supabase.rpc('get_practice_technical_problems', {
        p_track: 'SQL_PRACTICE',
        p_category: null,
      });
      if (!rpcErr && Array.isArray(rpcData) && rpcData.length > 0) {
        return rpcData.map((d: any) => normalizeDbProblem(d, solvedSet));
      }
    } catch {}

    try {
      const { data, error } = await supabase
        .from('technical_problems')
        .select(TECHNICAL_PROBLEM_COLUMNS)
        .eq('track', 'SQL_PRACTICE')
        .or('is_deleted.is.null,is_deleted.eq.false')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true });

      if (error) throw error;
      if (data && data.length > 0) {
        return data.map(d => normalizeDbProblem(d, solvedSet));
      }
    } catch (e) {
      console.error('Failed to query SQL practice problems from Supabase:', e);
    }

    return [];
  },

  async getCampusDsaProblems(): Promise<ProgrammingProblem[]> {
    const solvedSet = this.getSolvedProblemIds();

    const dbProblemMap = new Map<string, any>();
    let loadedViaRpc = false;
    try {
      const { data: rpcData, error: rpcErr } = await supabase.rpc('get_practice_technical_problems', {
        p_track: 'CAMPUS_DSA',
        p_category: null,
      });
      if (!rpcErr && Array.isArray(rpcData) && rpcData.length > 0) {
        rpcData.forEach((d: any) => dbProblemMap.set(d.id, d));
        loadedViaRpc = true;
      }
    } catch {}

    if (!loadedViaRpc) {
      try {
        const { data, error } = await supabase
          .from('technical_problems')
          .select(TECHNICAL_PROBLEM_COLUMNS)
          .eq('track', 'CAMPUS_DSA')
          .or('is_deleted.is.null,is_deleted.eq.false');

        if (!error && data && data.length > 0) {
          data.forEach(d => dbProblemMap.set(d.id, d));
        }
      } catch (e) {
        console.warn('Notice querying Campus DSA problems from Supabase, using roadmap data:', e);
      }
    }

    return CAMPUS_DSA_ROADMAP_STAGES.flatMap(s => s.problems).map((p, idx) => {
      const dbRow = dbProblemMap.get(p.id);
      const enriched = enrichCodingProblemForExam({
        ...p,
        ...dbRow,
        id: p.id,
        title: p.title,
        keyIntuition: p.keyIntuition,
      });

      return {
        id: p.id,
        title: enriched.title || p.title,
        slug: p.slug,
        track: 'CAMPUS_DSA' as const,
        level: p.difficulty === 'EASY' ? 'BASIC' : p.difficulty,
        category: (enriched.category || dbRow?.category || 'POINTERS_ARRAYS') as ProblemCategory,
        categoryLabel: p.pattern,
        topicId: p.stageId,
        description: enriched.description || p.keyIntuition,
        statement: enriched.statement || enriched.description || p.keyIntuition,
        constraints: Array.isArray(enriched.constraints) ? enriched.constraints : [`LC_URL:${p.leetcodeUrl}`, `LC_NUM:${p.leetcodeNumber}`],
        testCases: enriched.testCases || enriched.test_cases || dbRow?.test_cases || [],
        test_cases: enriched.test_cases || enriched.testCases || dbRow?.test_cases || [],
        sampleInput: enriched.sample_input || enriched.sampleInput || dbRow?.sample_input || '',
        sampleOutput: enriched.sample_output || enriched.sampleOutput || dbRow?.sample_output || '',
        explanation: enriched.explanation || p.keyIntuition,
        solutions: dbRow?.solutions || {
          java: `// LeetCode ${p.leetcodeNumber}: ${p.title}\n// Pattern: ${p.pattern}`,
          python: `# LeetCode ${p.leetcodeNumber}: ${p.title}\n# Pattern: ${p.pattern}`,
          cpp: `// LeetCode ${p.leetcodeNumber}: ${p.title}\n// Pattern: ${p.pattern}`,
          c: `// LeetCode ${p.leetcodeNumber}: ${p.title}\n// Pattern: ${p.pattern}`,
        },
        timeComplexity: dbRow?.time_complexity || 'O(N)',
        spaceComplexity: dbRow?.space_complexity || 'O(1)',
        hints: [p.keyIntuition],
        companyTags: p.companyTags,
        is_hidden: false,
        is_deleted: false,
        sort_order: p.order || idx + 1,
        solved: solvedSet.has(p.id),
        leetcodeUrl: p.leetcodeUrl,
        leetcodeNumber: p.leetcodeNumber,
        pattern: p.pattern,
        keyIntuition: p.keyIntuition,
      };
    });
  },

  async getProblemById(problemIdOrSlug: string): Promise<ProgrammingProblem | null> {
    if (!problemIdOrSlug) return null;
    const solvedSet = this.getSolvedProblemIds();

    try {
      const { data, error } = await supabase
        .from('technical_problems')
        .select(TECHNICAL_PROBLEM_COLUMNS)
        .or(`id.eq.${problemIdOrSlug},slug.eq.${problemIdOrSlug}`)
        .or('is_deleted.is.null,is_deleted.eq.false')
        .maybeSingle();

      if (data && !error) {
        return normalizeDbProblem(data, solvedSet);
      }
    } catch (e) {
      console.warn('Error fetching problem by id from Supabase:', e);
    }

    // Check Programming 150 local / imported
    const p150 = await this.getProgramming150Problems();
    const foundP150 = p150.find(p => p.id === problemIdOrSlug || p.slug === problemIdOrSlug);
    if (foundP150) return foundP150;

    // Check Campus DSA
    const dsa = await this.getCampusDsaProblems();
    const foundDsa = dsa.find(p => p.id === problemIdOrSlug || p.slug === problemIdOrSlug);
    if (foundDsa) return foundDsa;

    // Check SQL Practice
    const sqlProbs = await this.getSqlPracticeProblems();
    const foundSql = sqlProbs.find(p => p.id === problemIdOrSlug || p.slug === problemIdOrSlug);
    if (foundSql) return foundSql;

    return null;
  },

  async getProblemsByTopic(topicId: string): Promise<ProgrammingProblem[]> {
    const [p150, sqlProbs] = await Promise.all([
      this.getProgramming150Problems(),
      this.getSqlPracticeProblems(),
    ]);
    return [...p150, ...sqlProbs].filter(p => p.topicId === topicId);
  },

  async saveProgrammingProblem(p: Partial<ProgrammingProblem>): Promise<{ success: boolean; error?: string }> {
    if (!p.title) {
      return { success: false, error: 'Problem title is required.' };
    }

    const id = p.id || `custom-${p.track ? p.track.toLowerCase() : 'p150'}-${Date.now()}`;
    const slug = p.slug || p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const testCases = p.testCases || (p as any).test_cases || (p.sampleInput || p.sampleOutput ? [{ input: p.sampleInput || '', output: p.sampleOutput || '', explanation: p.explanation || '' }] : []);

    const constraints = Array.isArray(p.constraints) ? [...p.constraints] : [];
    if (p.leetcodeUrl && !constraints.some(c => c.startsWith('LC_URL:'))) {
      constraints.push(`LC_URL:${p.leetcodeUrl}`);
    }
    if (p.leetcodeNumber && !constraints.some(c => c.startsWith('LC_NUM:'))) {
      constraints.push(`LC_NUM:${p.leetcodeNumber}`);
    }

    const solutionsObj = typeof p.solutions === 'object' && p.solutions !== null ? { ...p.solutions } : { java: '// Java solution', python: '# Python solution', cpp: '// C++ solution', c: '// C solution' };
    if (p.leetcodeUrl) (solutionsObj as any).leetcodeUrl = p.leetcodeUrl;
    if (p.leetcodeNumber) (solutionsObj as any).leetcodeNumber = p.leetcodeNumber;
    if (p.pattern) (solutionsObj as any).pattern = p.pattern;
    if (p.keyIntuition) (solutionsObj as any).keyIntuition = p.keyIntuition;

    const payload = {
      id,
      topic_id: p.topicId || (p as any).topic_id || (p.track === 'CAMPUS_DSA' ? 'stage-1-two-pointers' : 'syntax-operators'),
      track: p.track || 'PROGRAMMING_150',
      title: p.title.trim(),
      slug,
      level: p.level || 'MEDIUM',
      category: p.category || 'SYNTAX_BASICS',
      category_label: p.pattern || p.categoryLabel || (p as any).category_label || 'General Programming',
      description: p.description || p.keyIntuition || '',
      constraints,
      test_cases: testCases,
      sample_input: testCases[0]?.input || p.sampleInput || (p as any).sample_input || '',
      sample_output: testCases[0]?.output || p.sampleOutput || (p as any).sample_output || '',
      explanation: p.explanation || p.keyIntuition || '',
      solutions: solutionsObj,
      time_complexity: p.timeComplexity || (p as any).time_complexity || 'O(N)',
      space_complexity: p.spaceComplexity || (p as any).space_complexity || 'O(1)',
      hints: Array.isArray(p.hints) ? p.hints : (p.keyIntuition ? [p.keyIntuition] : []),
      company_tags: Array.isArray(p.companyTags) ? p.companyTags : (Array.isArray((p as any).company_tags) ? (p as any).company_tags : []),
      is_hidden: !!p.is_hidden,
      is_deleted: false,
      sort_order: p.sort_order || 0,
    };

    try {
      const { error } = await supabase
        .from('technical_problems')
        .upsert(payload, { onConflict: 'id' });

      if (error) throw error;
      return { success: true };
    } catch (err: any) {
      console.error('Supabase problem upsert error:', err);
      return { success: false, error: err.message || 'Failed to save to Supabase' };
    }
  },

  async deleteProgrammingProblem(problemId: string): Promise<boolean> {
    try {
      // 1. Guard against referential invalidation: check if question is in active exams
      const { data: activeSecs } = await supabase
        .from('mock_exam_sections')
        .select('id, mock_exam_id, name')
        .contains('question_ids', [problemId]);

      if (activeSecs && activeSecs.length > 0) {
        throw new Error(
          `Cannot delete coding problem "${problemId}": It is currently assigned to ${activeSecs.length} mock exam section(s). Remove it from exams first.`
        );
      }

      const { error } = await supabase
        .from('technical_problems')
        .update({ is_deleted: true })
        .eq('id', problemId);

      if (error) throw error;

      await auditService.logAction({
        action: 'DELETE_PROGRAMMING_PROBLEM',
        targetEntity: 'technical_problems',
        targetId: problemId,
      });

      return true;
    } catch (e: any) {
      console.error('Failed to delete problem from Supabase:', e);
      if (e.message?.includes('Cannot delete coding problem')) {
        throw e;
      }
      return false;
    }
  },

  async bulkDeleteProgrammingProblems(problemIds: string[]): Promise<boolean> {
    if (!problemIds || problemIds.length === 0) return true;
    try {
      const { error } = await supabase
        .from('technical_problems')
        .update({ is_deleted: true })
        .in('id', problemIds);

      if (error) throw error;

      await auditService.logAction({
        action: 'BULK_DELETE_PROGRAMMING_PROBLEMS',
        targetEntity: 'technical_problems',
        afterData: { count: problemIds.length, ids: problemIds },
      });

      return true;
    } catch (e) {
      console.error('Failed to bulk delete problems from Supabase:', e);
      return false;
    }
  },

  async importProgrammingProblems(
    newProblems: Partial<ProgrammingProblem>[],
    track: 'PROGRAMMING_150' | 'CAMPUS_DSA' | 'SQL_PRACTICE' = 'PROGRAMMING_150'
  ): Promise<TechnicalImportReport> {
    const report: TechnicalImportReport = {
      success: 0,
      importedCount: 0,
      duplicates: 0,
      invalid: 0,
      errors: [],
      supabaseSynced: true,
    };

    if (!Array.isArray(newProblems) || newProblems.length === 0) {
      report.invalid = 1;
      report.errors.push({ itemIndex: 1, reason: 'Empty problems array provided.' });
      return report;
    }

    // 1. Fetch current problems from Supabase for duplicate detection (lightweight projection)
    let existingTitles = new Set<string>();
    let existingFingerprints = new Set<string>();
    let existingLcNumbers = new Set<number>();
    let maxSortOrder = 0;

    const { data: existingRows, error: fetchErr } = await supabase
      .from('technical_problems')
      .select('title, description, constraints, sort_order')
      .eq('track', track)
      .or('is_deleted.is.null,is_deleted.eq.false');

    if (!fetchErr && existingRows) {
      existingRows.forEach((p: any) => {
        if (p.title) existingTitles.add(p.title.trim().toLowerCase());
        const desc = p.description || '';
        if (p.title) {
          existingFingerprints.add(computeSha256Hex(`${p.title.trim()}:${desc.trim()}`));
        }
        if (Array.isArray(p.constraints)) {
          const lcNumStr = p.constraints.find((c: string) => typeof c === 'string' && c.startsWith('LC_NUM:'))?.replace('LC_NUM:', '');
          const parsed = lcNumStr ? parseInt(lcNumStr, 10) : NaN;
          if (!isNaN(parsed) && parsed > 0) {
            existingLcNumbers.add(parsed);
          }
        }
        if (typeof p.sort_order === 'number' && p.sort_order > maxSortOrder) {
          maxSortOrder = p.sort_order;
        }
      });
    } else {
      const fallbackProblems = track === 'CAMPUS_DSA'
        ? await this.getCampusDsaProblems()
        : await this.getProgramming150Problems();
      existingTitles = new Set(fallbackProblems.map(p => p.title.trim().toLowerCase()));
      existingFingerprints = new Set(
        fallbackProblems.map(p => computeSha256Hex(`${p.title.trim()}:${p.description?.trim() || ''}`))
      );
      existingLcNumbers = new Set(
        fallbackProblems
          .map(p => p.leetcodeNumber || (p.solutions as any)?.leetcodeNumber)
          .filter((n): n is number => typeof n === 'number' && n > 0)
      );
      maxSortOrder = fallbackProblems.length > 0
        ? Math.max(...fallbackProblems.map(p => p.sort_order || 0))
        : 0;
    }

    const dbPayloads: any[] = [];

    newProblems.forEach((p, idx) => {
      const itemIndex = idx + 1;
      if (!p || !p.title || !p.title.trim()) {
        report.invalid++;
        report.errors.push({ itemIndex, reason: 'Missing problem title.' });
        return;
      }

      const cleanTitle = p.title.trim();
      const normTitle = cleanTitle.toLowerCase();
      const resolvedDescription = p.description || (p as any).problemStatement || (p as any).statement || (p as any).problem_statement || '';
      const fingerprint = computeSha256Hex(`${cleanTitle}:${resolvedDescription.trim()}`);
      const lcNum = p.leetcodeNumber || (p as any).leetcode_number || (p.solutions as any)?.leetcodeNumber;
      const lcUrl = p.leetcodeUrl || (p as any).leetcode_url || (p.solutions as any)?.leetcodeUrl || '';
      const pattern = p.pattern || (p as any).pattern || (p.solutions as any)?.pattern || p.categoryLabel || (p as any).category_label || '';
      const keyIntuition = p.keyIntuition || (p as any).key_intuition || (p.solutions as any)?.keyIntuition || p.explanation || '';

      // Deduplication Check (Title, Fingerprint, and LeetCode Number)
      if (track === 'CAMPUS_DSA' && lcNum && existingLcNumbers.has(lcNum)) {
        report.duplicates++;
        report.errors.push({
          itemIndex,
          title: cleanTitle,
          reason: `Duplicate problem (LeetCode #${lcNum} already exists in Campus DSA)`,
        });
        return;
      }

      if (existingTitles.has(normTitle) || existingFingerprints.has(fingerprint)) {
        report.duplicates++;
        report.errors.push({
          itemIndex,
          title: cleanTitle,
          reason: 'Duplicate problem (already exists in track syllabus)',
        });
        return;
      }

      existingTitles.add(normTitle);
      existingFingerprints.add(fingerprint);
      if (lcNum) existingLcNumbers.add(lcNum);
      maxSortOrder++;

      const fallbackTopic = track === 'CAMPUS_DSA' ? 'stage-1-two-pointers' : 'syntax-operators';
      const resolvedTopicId = p.topicId || (p as any).topic_id || fallbackTopic;
      const resolvedLevel = ((p.level || (p as any).difficulty || 'MEDIUM') as string).toUpperCase() as ProblemLevel;
      const resolvedSolutions: any = typeof p.solutions === 'object' && p.solutions !== null
        ? { ...p.solutions }
        : (p as any).solution || {
          java: lcNum ? `// LeetCode #${lcNum}: ${cleanTitle}\nclass Solution {\n    // Solve on LeetCode\n}` : '// Java solution',
          python: lcNum ? `# LeetCode #${lcNum}: ${cleanTitle}\nclass Solution:\n    pass` : '# Python solution',
          cpp: lcNum ? `// LeetCode #${lcNum}: ${cleanTitle}\nclass Solution {\npublic:\n};` : '// C++ solution',
          c: '// C solution',
        };

      if (lcUrl) resolvedSolutions.leetcodeUrl = lcUrl;
      if (lcNum) resolvedSolutions.leetcodeNumber = lcNum;
      if (pattern) resolvedSolutions.pattern = pattern;
      if (keyIntuition) resolvedSolutions.keyIntuition = keyIntuition;

      const resolvedConstraints = Array.isArray(p.constraints)
        ? [...p.constraints]
        : (typeof p.constraints === 'string' ? (p.constraints as string).split('\n').map(s => s.trim()).filter(Boolean) : []);
      if (lcUrl && !resolvedConstraints.some(c => c.startsWith('LC_URL:'))) {
        resolvedConstraints.push(`LC_URL:${lcUrl}`);
      }
      if (lcNum && !resolvedConstraints.some(c => c.startsWith('LC_NUM:'))) {
        resolvedConstraints.push(`LC_NUM:${lcNum}`);
      }

      const testCases = p.testCases || (p as any).test_cases || (p.sampleInput || p.sampleOutput ? [{ input: p.sampleInput || '', output: p.sampleOutput || '', explanation: p.explanation || '' }] : []);

      let resolvedCategory: ProblemCategory = (p.category || 'SYNTAX_BASICS') as ProblemCategory;
      let resolvedCategoryLabel = pattern || p.categoryLabel || (p as any).category_label || 'General Programming';
      if (resolvedTopicId.includes('string')) {
        resolvedCategory = 'STRINGS';
        if (!pattern) resolvedCategoryLabel = 'Strings & Text Processing';
      } else if (resolvedTopicId.includes('matri') || resolvedTopicId.includes('grid')) {
        resolvedCategory = 'MATRICES';
        if (!pattern) resolvedCategoryLabel = '2D Arrays & Matrices';
      } else if (resolvedTopicId.includes('array') || resolvedTopicId.includes('pointer')) {
        resolvedCategory = 'ARRAYS';
        if (!pattern) resolvedCategoryLabel = 'Arrays & Two Pointers';
      } else if (resolvedTopicId.includes('tree')) {
        resolvedCategory = 'DATA_STRUCTURES';
        if (!pattern) resolvedCategoryLabel = 'Binary Trees & BSTs';
      } else if (resolvedTopicId.includes('graph')) {
        resolvedCategory = 'DATA_STRUCTURES';
        if (!pattern) resolvedCategoryLabel = 'Graphs & BFS/DFS';
      } else if (resolvedTopicId.includes('pattern')) {
        resolvedCategory = 'PATTERNS';
        if (!pattern) resolvedCategoryLabel = 'Pattern Programming';
      } else if (resolvedTopicId.includes('digit') || resolvedTopicId.includes('prime') || resolvedTopicId.includes('special-numbers')) {
        resolvedCategory = 'MATH_LOGIC';
        if (!pattern) resolvedCategoryLabel = 'Number Logic & Math';
      }

      const newId = p.id || (track === 'CAMPUS_DSA' && lcNum ? `lc-${lcNum}` : `custom-${track.toLowerCase()}-${Date.now()}-${idx}-${Math.floor(Math.random() * 1000)}`);

      dbPayloads.push({
        id: newId,
        topic_id: resolvedTopicId,
        track,
        title: cleanTitle,
        slug: p.slug || cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        level: resolvedLevel,
        category: resolvedCategory,
        category_label: resolvedCategoryLabel,
        description: resolvedDescription || keyIntuition,
        constraints: resolvedConstraints,
        test_cases: testCases,
        sample_input: testCases[0]?.input || p.sampleInput || (p as any).sample_input || '',
        sample_output: testCases[0]?.output || p.sampleOutput || (p as any).sample_output || '',
        explanation: p.explanation || keyIntuition,
        solutions: resolvedSolutions,
        time_complexity: p.timeComplexity || (p as any).time_complexity || 'O(N)',
        space_complexity: p.spaceComplexity || (p as any).space_complexity || 'O(1)',
        hints: Array.isArray(p.hints) ? p.hints : (keyIntuition ? [keyIntuition] : []),
        company_tags: Array.isArray(p.companyTags) ? p.companyTags : (Array.isArray((p as any).company_tags) ? (p as any).company_tags : []),
        is_hidden: !!p.is_hidden,
        is_deleted: false,
        sort_order: p.sort_order || maxSortOrder,
      });
    });

    // 2. Insert/Upsert DIRECTLY to Supabase (pure Supabase single source of truth, matching Aptitude)
    if (dbPayloads.length > 0) {
      try {
        const { error } = await supabase
          .from('technical_problems')
          .upsert(dbPayloads, { onConflict: 'id' });

        if (error) {
          console.error('Supabase technical_problems upsert error:', error);
          report.invalid += dbPayloads.length;
          report.errors.push({
            itemIndex: 1,
            reason: `Supabase database error: ${error.message || error.details || error}`,
          });
          report.supabaseSynced = false;
          return report;
        }

        report.success = dbPayloads.length;
        report.importedCount = report.success;
        report.supabaseSynced = true;
      } catch (syncErr: any) {
        console.error('Supabase technical_problems sync exception:', syncErr);
        report.invalid += dbPayloads.length;
        report.errors.push({
          itemIndex: 1,
          reason: `Supabase sync failure: ${syncErr.message || syncErr}`,
        });
        report.supabaseSynced = false;
        return report;
      }
    }

    return report;
  },

  // ─── TECHNICAL MCQS CRUD (Pure Supabase, matching Aptitude) ───────────────
  async getTechnicalMcqs(topicId?: string): Promise<TechnicalMcq[]> {
    // 1. Prefer safe non-solution RPC (never leaks correct_option_index during live exams)
    try {
      const { data: rpcData, error: rpcErr } = await supabase.rpc('get_practice_technical_mcqs', {
        p_topic_id: topicId || null,
      });
      if (!rpcErr && Array.isArray(rpcData) && rpcData.length > 0) {
        return rpcData.map(normalizeDbMcq);
      }
    } catch {}

    try {
      let query = supabase
        .from('technical_mcqs')
        .select('*')
        .or('is_deleted.is.null,is_deleted.eq.false')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true });

      if (topicId) {
        query = query.eq('topic_id', topicId);
      }

      const { data, error } = await query;
      if (error) throw error;
      if (data && data.length > 0) {
        return data.map(normalizeDbMcq);
      }
    } catch (e) {
      console.error('Failed to query technical_mcqs from Supabase:', e);
    }

    // High-quality offline / hydration fallback (Dynamically loaded on demand to prevent bundle bloat)
    try {
      const { ALL_TECHNICAL_MCQ_SEEDS } = await import('./technicalMcqSeedData');
      const fallbackList = ALL_TECHNICAL_MCQ_SEEDS;
      if (topicId) {
        return fallbackList.filter(m => m.topicId === topicId);
      }
      return fallbackList;
    } catch {
      return [];
    }
  },

  async verifyTechnicalMcqAnswer(
    mcqId: string,
    selectedIndex: number | null,
    reveal: boolean = false
  ): Promise<{ locked: boolean; is_correct: boolean; correct_option_index?: number | null; explanation?: string | null; message?: string }> {
    try {
      const { data, error } = await supabase.rpc('verify_technical_mcq_answer', {
        p_mcq_id: mcqId,
        p_selected_index: selectedIndex,
        p_reveal: reveal,
      });
      if (!error && data) {
        return data as any;
      }
    } catch {}
    return { locked: false, is_correct: false, correct_option_index: null, explanation: null };
  },

  async getPracticeProblemSolution(
    problemId: string
  ): Promise<{ locked: boolean; explanation?: string; solutions?: Record<string, string>; time_complexity?: string; space_complexity?: string; message?: string }> {
    try {
      const { data, error } = await supabase.rpc('get_practice_problem_solution', {
        p_problem_id: problemId,
      });
      if (!error && data) {
        return data as any;
      }
    } catch {}
    return { locked: false };
  },

  async saveTechnicalMcq(m: Partial<TechnicalMcq>): Promise<{ success: boolean; error?: string }> {
    if (!m.question) {
      return { success: false, error: 'MCQ Question statement is required.' };
    }

    const id = m.id || `custom-mcq-${Date.now()}`;
    const payload = {
      id,
      topic_id: m.topicId || (m as any).topic_id || 'mcq-c-programming',
      topic_name: m.topic || (m as any).topic_name || 'General',
      topic_category: m.topicCategory || (m as any).topic_category || 'C_PROGRAMMING',
      question: m.question.trim(),
      code_snippet: m.codeSnippet || (m as any).code_snippet || null,
      options: Array.isArray(m.options) ? m.options : ['A', 'B', 'C', 'D'],
      correct_option_index: typeof m.correctOptionIndex === 'number' ? m.correctOptionIndex : ((m as any).correct_option_index ?? 0),
      explanation: m.explanation || '',
      company_tags: Array.isArray(m.companyTags) ? m.companyTags : (Array.isArray((m as any).company_tags) ? (m as any).company_tags : []),
      difficulty: m.difficulty || 'MEDIUM',
      is_hidden: !!m.is_hidden,
      is_deleted: false,
      sort_order: m.sort_order || 0,
    };

    try {
      const { error } = await supabase
        .from('technical_mcqs')
        .upsert(payload, { onConflict: 'id' });

      if (error) throw error;
      return { success: true };
    } catch (err: any) {
      console.error('Supabase MCQ upsert error:', err);
      return { success: false, error: err.message || 'Failed to save MCQ to Supabase' };
    }
  },

  async deleteTechnicalMcq(mcqId: string): Promise<boolean> {
    try {
      // 1. Guard against referential invalidation: check if MCQ is in active exams
      const { data: activeSecs } = await supabase
        .from('mock_exam_sections')
        .select('id, mock_exam_id, name')
        .contains('question_ids', [mcqId]);

      if (activeSecs && activeSecs.length > 0) {
        throw new Error(
          `Cannot delete technical MCQ "${mcqId}": It is currently assigned to ${activeSecs.length} mock exam section(s). Remove it from exams first.`
        );
      }

      const { error } = await supabase
        .from('technical_mcqs')
        .update({ is_deleted: true })
        .eq('id', mcqId);

      if (error) throw error;

      await auditService.logAction({
        action: 'DELETE_TECHNICAL_MCQ',
        targetEntity: 'technical_mcqs',
        targetId: mcqId,
      });

      return true;
    } catch (e: any) {
      console.error('Failed to delete technical MCQ from Supabase:', e);
      if (e.message?.includes('Cannot delete technical MCQ')) {
        throw e;
      }
      return false;
    }
  },

  async bulkDeleteTechnicalMcqs(mcqIds: string[]): Promise<boolean> {
    if (!mcqIds || mcqIds.length === 0) return true;
    try {
      const { error } = await supabase
        .from('technical_mcqs')
        .update({ is_deleted: true })
        .in('id', mcqIds);

      if (error) throw error;

      await auditService.logAction({
        action: 'BULK_DELETE_TECHNICAL_MCQS',
        targetEntity: 'technical_mcqs',
        afterData: { count: mcqIds.length, ids: mcqIds },
      });

      return true;
    } catch (e) {
      console.error('Failed to bulk delete MCQs from Supabase:', e);
      return false;
    }
  },

  async importTechnicalMcqs(newMcqs: Partial<TechnicalMcq>[]): Promise<TechnicalImportReport> {
    const report: TechnicalImportReport = {
      success: 0,
      importedCount: 0,
      duplicates: 0,
      invalid: 0,
      errors: [],
      supabaseSynced: true,
    };

    if (!Array.isArray(newMcqs) || newMcqs.length === 0) {
      report.invalid = 1;
      report.errors.push({ itemIndex: 1, reason: 'Empty MCQs array provided.' });
      return report;
    }

    // Deduplicate against existing MCQs
    const existingMcqs = await this.getTechnicalMcqs();
    const existingQuestions = new Set(existingMcqs.map(m => m.question.trim().toLowerCase()));

    const dbPayloads: any[] = [];
    let maxSortOrder = existingMcqs.length > 0
      ? Math.max(...existingMcqs.map(m => m.sort_order || 0))
      : 0;

    newMcqs.forEach((m, idx) => {
      const itemIndex = idx + 1;
      if (!m || !m.question || !m.question.trim()) {
        report.invalid++;
        report.errors.push({ itemIndex, reason: 'Missing question text.' });
        return;
      }

      const cleanQ = m.question.trim();
      const normQ = cleanQ.toLowerCase();

      if (existingQuestions.has(normQ)) {
        report.duplicates++;
        report.errors.push({
          itemIndex,
          title: cleanQ.slice(0, 60),
          reason: 'Duplicate MCQ (already exists in syllabus)',
        });
        return;
      }

      existingQuestions.add(normQ);
      maxSortOrder++;

      const id = m.id || `custom-mcq-${Date.now()}-${idx}-${Math.floor(Math.random() * 1000)}`;
      dbPayloads.push({
        id,
        topic_id: m.topicId || (m as any).topic_id || 'mcq-c-programming',
        topic_name: m.topic || (m as any).topic_name || 'General',
        topic_category: m.topicCategory || (m as any).topic_category || 'C_PROGRAMMING',
        question: cleanQ,
        code_snippet: m.codeSnippet || (m as any).code_snippet || null,
        options: Array.isArray(m.options) ? m.options : ['A', 'B', 'C', 'D'],
        correct_option_index: typeof m.correctOptionIndex === 'number' ? m.correctOptionIndex : ((m as any).correct_option_index ?? 0),
        explanation: m.explanation || '',
        company_tags: Array.isArray(m.companyTags) ? m.companyTags : (Array.isArray((m as any).company_tags) ? (m as any).company_tags : []),
        difficulty: m.difficulty || 'MEDIUM',
        is_hidden: !!m.is_hidden,
        is_deleted: false,
        sort_order: m.sort_order || maxSortOrder,
      });
    });

    if (dbPayloads.length > 0) {
      try {
        const { error } = await supabase
          .from('technical_mcqs')
          .upsert(dbPayloads, { onConflict: 'id' });

        if (error) {
          console.error('Supabase technical_mcqs upsert error:', error);
          report.invalid += dbPayloads.length;
          report.errors.push({
            itemIndex: 1,
            reason: `Supabase database error: ${error.message || error.details || error}`,
          });
          report.supabaseSynced = false;
          return report;
        }

        report.success = dbPayloads.length;
        report.importedCount = report.success;
        report.supabaseSynced = true;
      } catch (syncErr: any) {
        console.error('Supabase technical_mcqs sync exception:', syncErr);
        report.invalid += dbPayloads.length;
        report.errors.push({
          itemIndex: 1,
          reason: `Supabase sync failure: ${syncErr.message || syncErr}`,
        });
        report.supabaseSynced = false;
        return report;
      }
    }

    return report;
  },

  // ─── LIVE TOPIC QUESTION COUNTS MAP ───────────────────────────────────────
  async getTopicCountsMap(track: TechnicalTrack): Promise<Record<string, number>> {
    const countMap: Record<string, number> = {};

    try {
      if (track === 'TECHNICAL_MCQS') {
        const mcqs = await this.getTechnicalMcqs();
        mcqs.forEach(m => {
          if (m.topicId) {
            countMap[m.topicId] = (countMap[m.topicId] || 0) + 1;
          }
        });
      } else {
        const problems = track === 'PROGRAMMING_150'
          ? await this.getProgramming150Problems()
          : track === 'SQL_PRACTICE'
          ? await this.getSqlPracticeProblems()
          : await this.getCampusDsaProblems();

        problems.forEach(p => {
          if (p.topicId) {
            countMap[p.topicId] = (countMap[p.topicId] || 0) + 1;
            if (track === 'PROGRAMMING_150') {
              const stageId = STAGE_SUBTOPIC_TO_STAGE_MAP[p.topicId];
              if (stageId && stageId !== p.topicId) {
                countMap[stageId] = (countMap[stageId] || 0) + 1;
              }
            }
          }
        });
      }
    } catch (err) {
      console.warn('Failed to calculate live topic counts map:', err);
    }

    return countMap;
  },

  getCampusDsaRoadmap(): CampusDsaStage[] {
    const solvedSet = this.getSolvedProblemIds();
    return CAMPUS_DSA_ROADMAP_STAGES.map(stage => ({
      ...stage,
      problemCount: stage.problems.length,
      problems: stage.problems.map(p => ({
        ...p,
        solved: solvedSet.has(p.id),
      })),
    }));
  },

  getCampusDsaStats() {
    const solvedSet = this.getSolvedProblemIds();
    const allProblems = CAMPUS_DSA_ROADMAP_STAGES.flatMap(s => s.problems);
    const total = allProblems.length;
    let solved = 0;
    const byDifficulty: Record<string, { total: number; solved: number }> = {
      EASY: { total: 0, solved: 0 },
      MEDIUM: { total: 0, solved: 0 },
      HARD: { total: 0, solved: 0 },
    };

    allProblems.forEach(p => {
      const isSolved = solvedSet.has(p.id);
      if (isSolved) solved++;
      if (byDifficulty[p.difficulty]) {
        byDifficulty[p.difficulty].total++;
        if (isSolved) byDifficulty[p.difficulty].solved++;
      }
    });

    return {
      total,
      solved,
      percentage: total > 0 ? Math.round((solved / total) * 100) : 0,
      byDifficulty,
    };
  },

  async getStats(userEmail?: string) {
    if (userEmail && userEmail !== GUEST_EMAIL) {
      await this.fetchAndSyncFromSupabase(userEmail).catch(err =>
        console.warn('[technicalService.getStats] fetchAndSync error:', err)
      );
    }
    const solvedSet = this.getSolvedProblemIds();
    const dsaStats = this.getCampusDsaStats();
    const mcqProgress = this.getMcqProgress();
    const mcqSolved = Object.values(mcqProgress).filter(p => p.solved).length;

    try {
      // Parallel lightweight queries: ID-only for P150 solved check, head count for MCQs
      const [p150Res, mcqCountRes] = await Promise.all([
        supabase
          .from('technical_problems')
          .select('id')
          .eq('track', 'PROGRAMMING_150')
          .or('is_deleted.is.null,is_deleted.eq.false'),
        supabase
          .from('technical_mcqs')
          .select('id', { count: 'exact', head: true })
          .or('is_deleted.is.null,is_deleted.eq.false'),
      ]);

      let p150Total = 0;
      let p150Solved = 0;

      if (!p150Res.error && p150Res.data && p150Res.data.length > 0) {
        p150Total = p150Res.data.length;
        p150Solved = p150Res.data.filter(r => solvedSet.has(r.id)).length;
      } else {
        p150Total = 150;
      }

      let mcqTotal = 0;
      if (!mcqCountRes.error && mcqCountRes.count !== null && mcqCountRes.count !== undefined) {
        mcqTotal = mcqCountRes.count;
      } else {
        const mcqs = await this.getTechnicalMcqs();
        mcqTotal = mcqs.length;
      }

      const dsaSolved = dsaStats.solved;
      const totalCoding = p150Total + dsaStats.total;
      const totalSolved = p150Solved + dsaSolved;

      return {
        p150Total,
        p150Solved,
        dsaTotal: dsaStats.total,
        dsaSolved,
        mcqTotal,
        mcqSolved,
        totalCoding,
        totalSolved,
        percentage: totalCoding > 0 ? Math.round((totalSolved / totalCoding) * 100) : 0,
      };
    } catch (e) {
      console.warn('[technicalService.getStats] Live query exception, using local calculation:', e);
      const dsaSolved = dsaStats.solved;
      const totalCoding = 150 + dsaStats.total;
      const totalSolved = dsaSolved;
      return {
        p150Total: 150,
        p150Solved: 0,
        dsaTotal: dsaStats.total,
        dsaSolved,
        mcqTotal: 100,
        mcqSolved,
        totalCoding,
        totalSolved,
        percentage: totalCoding > 0 ? Math.round((totalSolved / totalCoding) * 100) : 0,
      };
    }
  },
};

const PROGRAMMING_150_SEED: ProgrammingProblem[] = [];
const CAMPUS_DSA_SEED: ProgrammingProblem[] = [];
const TECHNICAL_MCQS_SEED: TechnicalMcq[] = [];
