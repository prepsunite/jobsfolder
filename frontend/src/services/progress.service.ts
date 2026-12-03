import { supabase } from '@/lib/supabase';
import { GUEST_EMAIL } from '@/contexts/AuthContext';
import { analyticsService } from '@/services/analytics.service';
import { streakService } from '@/services/streak.service';
import stringify from 'fast-json-stable-stringify';

export interface QuestionProgressRecord {
  questionId: string;
  topicId: string;
  categorySlug?: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  selectedOption: string;
  correctOption: string;
  wrongAttempts: number;
  isSolved: boolean;
  isRevealed: boolean;
  firstTryCorrect: boolean;
  completedAt?: string;
  lastAttemptedAt: string;
}

export interface ProgressSummaryStats {
  totalQuestions: number;
  totalSolved: number;
  totalAttempted: number;
  easySolved: number;
  easyTotal: number;
  mediumSolved: number;
  mediumTotal: number;
  hardSolved: number;
  hardTotal: number;
  accuracyRate: number; // percentage 0 - 100
  firstTryAccuracyRate: number; // percentage 0 - 100
  streakDays: number;
  lastActiveDate?: string;
  topicMastery: Record<string, { solved: number; total: number; percentage: number }>;
}

const STORAGE_PREFIX = 'prepunite_aptitude_progress_';

function getStorageKey(userEmail?: string): string {
  const normalized = userEmail ? userEmail.trim().toLowerCase() : GUEST_EMAIL;
  return `${STORAGE_PREFIX}${normalized}`;
}

function getLocalRecords(userEmail?: string): Record<string, QuestionProgressRecord> {
  try {
    const raw = localStorage.getItem(getStorageKey(userEmail));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveLocalRecords(records: Record<string, QuestionProgressRecord>, userEmail?: string): void {
  try {
    const key = getStorageKey(userEmail);
    const serialized = stringify(records);
    if (localStorage.getItem(key) === serialized) {
      return; // Data unchanged (key-order independent), avoid unnecessary disk write
    }
    localStorage.setItem(key, serialized);
  } catch (e) {
    console.warn('[progressService] Failed to persist progress to localStorage:', e);
  }
}

/**
 * Format date to YYYY-MM-DD in local system time to prevent UTC midnight skew
 */
export function formatLocalDate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function computeStreak(records: QuestionProgressRecord[]): number {
  if (records.length === 0) return 0;

  // Extract unique active calendar days (YYYY-MM-DD in local time)
  const activeDays = new Set<string>();
  records.forEach((r) => {
    if (r.isSolved && r.completedAt) {
      const dateStr = formatLocalDate(new Date(r.completedAt));
      activeDays.add(dateStr);
    }
  });

  if (activeDays.size === 0) return 0;

  const sortedDays = Array.from(activeDays).sort().reverse();
  const today = formatLocalDate(new Date());
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = formatLocalDate(yesterdayDate);

  // If user hasn't practiced today or yesterday, streak is broken
  const mostRecentDay = sortedDays[0];
  if (mostRecentDay !== today && mostRecentDay !== yesterday) {
    return 0;
  }

  let streak = 0;
  const [y, m, d] = mostRecentDay.split('-').map(Number);
  const checkDate = new Date(y, m - 1, d);

  for (let i = 0; i < sortedDays.length; i++) {
    const currentExpectedStr = formatLocalDate(checkDate);
    if (activeDays.has(currentExpectedStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

export const progressService = {
  /**
   * Record or update an attempt on a question
   */
  recordAttempt: async (params: {
    questionId: string;
    topicId: string;
    categorySlug?: string;
    difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
    selectedOption: string;
    correctOption: string;
    userEmail?: string;
  }): Promise<{ isCorrect: boolean; record: QuestionProgressRecord }> => {
    const { questionId, topicId, categorySlug, difficulty = 'MEDIUM', selectedOption, correctOption, userEmail } = params;

    const normalizedSelected = selectedOption.trim().toUpperCase();
    const normalizedCorrect = correctOption.trim().toUpperCase();
    const isCorrect = normalizedSelected === normalizedCorrect;
    const nowIso = new Date().toISOString();

    const localMap = getLocalRecords(userEmail);
    const existing = localMap[questionId];

    let wrongAttempts = existing?.wrongAttempts ?? 0;
    let isSolved = existing?.isSolved ?? false;
    let firstTryCorrect = existing?.firstTryCorrect ?? false;
    let completedAt = existing?.completedAt;

    if (isCorrect) {
      if (!isSolved) {
        isSolved = true;
        completedAt = nowIso;
        if (wrongAttempts === 0 && !existing?.isRevealed) {
          firstTryCorrect = true;
        } else {
          firstTryCorrect = false;
        }
      }
    } else {
      // Wrong option chosen
      firstTryCorrect = false;
      if (!isSolved) {
        wrongAttempts += 1;
      }
    }

    const updatedRecord: QuestionProgressRecord = {
      questionId,
      topicId,
      categorySlug: categorySlug || existing?.categorySlug,
      difficulty,
      selectedOption: normalizedSelected,
      correctOption: normalizedCorrect,
      wrongAttempts,
      isSolved,
      isRevealed: existing?.isRevealed ?? false,
      firstTryCorrect,
      completedAt,
      lastAttemptedAt: nowIso,
    };

    localMap[questionId] = updatedRecord;
    saveLocalRecords(localMap, userEmail);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('prepunite_progress_synced', { detail: { email: userEmail } }));
    }

    // Sync with Supabase asynchronously for logged-in users
    if (userEmail && userEmail !== GUEST_EMAIL) {
      try {
        const { error } = await supabase.from('user_question_progress').upsert(
          {
            user_email: userEmail.trim().toLowerCase(),
            question_id: questionId,
            topic_id: topicId,
            category_slug: categorySlug || null,
            difficulty,
            selected_option: normalizedSelected,
            correct_option: normalizedCorrect,
            wrong_attempts: wrongAttempts,
            is_solved: isSolved,
            is_revealed: updatedRecord.isRevealed,
            first_try_correct: firstTryCorrect,
            completed_at: completedAt || null,
            last_attempted_at: nowIso,
          },
          { onConflict: 'user_email,question_id' }
        );
        if (error) {
          console.warn('[progressService] Supabase sync notice:', error.message);
        }
      } catch (err) {
        console.warn('[progressService] Supabase sync notice:', err);
      }
    }

    if (isCorrect) {
      analyticsService.trackMilestone('aptitude_solved', { topicId, categorySlug: categorySlug || null, difficulty }, 'aptitude');
      void streakService.recordDailyActivity(userEmail);
    }

    return { isCorrect, record: updatedRecord };
  },

  /**
   * Mark a question as having its answer revealed via the "Show Answer" button
   */
  markRevealed: async (questionId: string, userEmail?: string): Promise<void> => {
    const localMap = getLocalRecords(userEmail);
    if (localMap[questionId]) {
      localMap[questionId].isRevealed = true;
      if (!localMap[questionId].isSolved) {
        localMap[questionId].firstTryCorrect = false;
      }
      saveLocalRecords(localMap, userEmail);
      analyticsService.trackMilestone(
        'aptitude_revealed',
        { questionId, topicId: localMap[questionId].topicId },
        'aptitude'
      );

      if (userEmail && userEmail !== GUEST_EMAIL) {
        try {
          const { error } = await supabase
            .from('user_question_progress')
            .update({ is_revealed: true })
            .eq('user_email', userEmail.trim().toLowerCase())
            .eq('question_id', questionId);
          if (error) {
            console.warn('[progressService] Reveal sync error:', error.message);
          }
        } catch (e) {
          console.warn('[progressService] Reveal sync exception:', e);
        }
      }
    }
  },

  /**
   * Get all progress records for a user
   */
  getAllRecords: (userEmail?: string): Record<string, QuestionProgressRecord> => {
    return getLocalRecords(userEmail);
  },

  /**
   * Get a single question's progress record
   */
  getRecord: (questionId: string, userEmail?: string): QuestionProgressRecord | undefined => {
    return getLocalRecords(userEmail)[questionId];
  },

  /**
   * High-speed category mastery calculation without fetching question rows.
   * Joins client-side user records with server-aggregated category totals.
   */
  computeCategoryStats: (
    categoryTotals: {
      total_questions?: number;
      easy_total?: number;
      medium_total?: number;
      hard_total?: number;
      topic_counts?: Record<string, number>;
    } | null | undefined,
    recordsMap: Record<string, QuestionProgressRecord>,
    categorySlug?: string
  ): ProgressSummaryStats => {
    const recordsList = Object.values(recordsMap || {});
    const topicCounts = categoryTotals?.topic_counts || {};
    const topicIdSet = new Set(Object.keys(topicCounts));

    // Filter records belonging to this category either by explicit categorySlug or topicId membership
    const catRecords = recordsList.filter((r) => {
      if (categorySlug && r.categorySlug === categorySlug) return true;
      if (r.topicId && topicIdSet.has(r.topicId)) return true;
      return false;
    });

    let totalAttempted = 0;
    let totalWrongAttempts = 0;
    let totalSolved = 0;
    let easySolved = 0;
    let mediumSolved = 0;
    let hardSolved = 0;
    let firstTryCount = 0;

    const topicMastery: Record<string, { solved: number; total: number; percentage: number }> = {};
    Object.entries(topicCounts).forEach(([tId, count]) => {
      topicMastery[tId] = { solved: 0, total: count, percentage: 0 };
    });

    catRecords.forEach((r) => {
      const hasAttempt = r.isSolved || (r.wrongAttempts || 0) > 0 || Boolean(r.selectedOption);
      if (hasAttempt) {
        totalAttempted++;
      }

      totalWrongAttempts += (r.wrongAttempts || 0);

      if (r.isSolved) {
        totalSolved++;
        if (r.firstTryCorrect && (r.wrongAttempts || 0) === 0 && !r.isRevealed) {
          firstTryCount++;
        }

        const diff = (r.difficulty || 'MEDIUM').toUpperCase();
        if (diff === 'EASY') easySolved++;
        else if (diff === 'HARD') hardSolved++;
        else mediumSolved++;

        const tId = r.topicId;
        if (tId) {
          if (!topicMastery[tId]) {
            topicMastery[tId] = { solved: 0, total: 0, percentage: 0 };
          }
          topicMastery[tId].solved++;
        }
      }
    });

    Object.keys(topicMastery).forEach((tId) => {
      const entry = topicMastery[tId];
      entry.percentage = entry.total > 0 ? Math.round((entry.solved / entry.total) * 100) : 0;
    });

    const totalSubmissions = totalSolved + totalWrongAttempts;
    const accuracyRate = totalSubmissions > 0
      ? Math.round((totalSolved / totalSubmissions) * 1000) / 10
      : 0;

    const firstTryAccuracyRate = totalAttempted > 0
      ? Math.round((firstTryCount / totalAttempted) * 1000) / 10
      : 0;

    const streakDays = computeStreak(catRecords.filter((r) => r.isSolved));

    return {
      totalQuestions: categoryTotals?.total_questions || 0,
      totalSolved,
      totalAttempted,
      easySolved,
      easyTotal: categoryTotals?.easy_total || 0,
      mediumSolved,
      mediumTotal: categoryTotals?.medium_total || 0,
      hardSolved,
      hardTotal: categoryTotals?.hard_total || 0,
      accuracyRate,
      firstTryAccuracyRate,
      streakDays,
      topicMastery,
    };
  },

  /**
   * Aggregate high-level LeetCode-style statistics directly from an in-memory or query records map
   */
  computeStatsFromRecords: (
    allQuestions: { id: string; difficulty?: string; difficultyLevel?: number; topicId?: string; topic_id?: string }[],
    recordsMap: Record<string, QuestionProgressRecord>
  ): ProgressSummaryStats => {
    const recordsList = Object.values(recordsMap || {});
    const questionIdSet = new Set(allQuestions.map((q) => q.id));

    let easyTotal = 0;
    let mediumTotal = 0;
    let hardTotal = 0;

    allQuestions.forEach((q) => {
      const diff = q.difficultyLevel === 1 ? 'EASY' : q.difficultyLevel === 3 ? 'HARD' : (q.difficulty || 'MEDIUM').toUpperCase();
      if (diff === 'EASY') easyTotal++;
      else if (diff === 'HARD') hardTotal++;
      else mediumTotal++;
    });

    let easySolved = 0;
    let mediumSolved = 0;
    let hardSolved = 0;
    let totalSolved = 0;
    let totalAttempted = 0;
    let totalWrongAttempts = 0;
    let firstTryCount = 0;

    const topicMastery: Record<string, { solved: number; total: number; percentage: number }> = {};

    // Initialize topic mastery totals for all questions in scope
    allQuestions.forEach((q) => {
      const tId = q.topicId || q.topic_id || 'general';
      if (!topicMastery[tId]) {
        topicMastery[tId] = { solved: 0, total: 0, percentage: 0 };
      }
      topicMastery[tId].total++;
    });

    recordsList.forEach((r) => {
      if (questionIdSet.size > 0 && !questionIdSet.has(r.questionId)) {
        return;
      }

      const hasAttempt = r.isSolved || (r.wrongAttempts || 0) > 0 || Boolean(r.selectedOption);
      if (hasAttempt) {
        totalAttempted++;
      }

      totalWrongAttempts += (r.wrongAttempts || 0);

      if (r.isSolved) {
        totalSolved++;
        if (r.firstTryCorrect && (r.wrongAttempts || 0) === 0 && !r.isRevealed) {
          firstTryCount++;
        }

        const diff = (r.difficulty || 'MEDIUM').toUpperCase();
        if (diff === 'EASY') easySolved++;
        else if (diff === 'HARD') hardSolved++;
        else mediumSolved++;

        const tId = r.topicId || (r as any).topic_id;
        if (tId && topicMastery[tId]) {
          topicMastery[tId].solved++;
        }
      }
    });

    // Compute topic percentages
    Object.keys(topicMastery).forEach((tId) => {
      const entry = topicMastery[tId];
      entry.percentage = entry.total > 0 ? Math.round((entry.solved / entry.total) * 100) : 0;
    });

    const totalSubmissions = totalSolved + totalWrongAttempts;

    const accuracyRate = totalSubmissions > 0
      ? Math.round((totalSolved / totalSubmissions) * 1000) / 10
      : 0;

    const firstTryAccuracyRate = totalAttempted > 0
      ? Math.round((firstTryCount / totalAttempted) * 1000) / 10
      : 0;
    
    const streakDays = computeStreak(recordsList.filter((r) => r.isSolved));

    return {
      totalQuestions: allQuestions.length,
      totalSolved,
      totalAttempted,
      easySolved,
      easyTotal,
      mediumSolved,
      mediumTotal,
      hardSolved,
      hardTotal,
      accuracyRate,
      firstTryAccuracyRate,
      streakDays,
      topicMastery,
    };
  },

  /**
   * Aggregate high-level LeetCode-style statistics from question list and user progress
   */
  computeStats: (
    allQuestions: { id: string; difficulty?: string; difficultyLevel?: number; topicId?: string; topic_id?: string }[],
    userEmail?: string
  ): ProgressSummaryStats => {
    const recordsMap = getLocalRecords(userEmail);
    return progressService.computeStatsFromRecords(allQuestions, recordsMap);
  },

  /**
   * Fetch all records from Supabase database, sync to localStorage, and return full records map
   */
  fetchAndSyncFromSupabase: async (userEmail?: string): Promise<Record<string, QuestionProgressRecord>> => {
    if (!userEmail || userEmail === GUEST_EMAIL) {
      return getLocalRecords(userEmail);
    }

    const normalized = userEmail.trim().toLowerCase();
    const localMap = getLocalRecords(normalized);

    try {
      let allRows: any[] = [];
      let page = 0;
      const PAGE_SIZE = 1000;
      let hasMore = true;

      while (hasMore) {
        const { data, error } = await supabase
          .from('user_question_progress')
          .select('question_id, topic_id, category_slug, difficulty, selected_option, correct_option, wrong_attempts, is_solved, is_revealed, first_try_correct, completed_at, last_attempted_at')
          .eq('user_email', normalized)
          .range(page * PAGE_SIZE, (page + 1) * PAGE_SIZE - 1);

        if (error) {
          console.warn('[progressService] Supabase fetch notice:', error.message);
          hasMore = false;
        } else if (data && data.length > 0) {
          allRows = allRows.concat(data);
          if (data.length < PAGE_SIZE) {
            hasMore = false;
          } else {
            page++;
          }
        } else {
          hasMore = false;
        }
      }

      if (allRows.length > 0) {
        allRows.forEach((row: any) => {
          const wrongAttempts = row.wrong_attempts || 0;
          const isSolved = row.is_solved || false;
          const isRevealed = row.is_revealed || false;
          const firstTryCorrect = isSolved && !isRevealed && wrongAttempts === 0 && Boolean(row.first_try_correct);

          localMap[row.question_id] = {
            questionId: row.question_id,
            topicId: row.topic_id,
            categorySlug: row.category_slug,
            difficulty: row.difficulty || 'MEDIUM',
            selectedOption: row.selected_option,
            correctOption: row.correct_option,
            wrongAttempts,
            isSolved,
            isRevealed,
            firstTryCorrect,
            completedAt: row.completed_at,
            lastAttemptedAt: row.last_attempted_at,
          };
        });

        saveLocalRecords(localMap, normalized);
      }

      return localMap;
    } catch (err) {
      console.warn('[progressService] fetchAndSyncFromSupabase notice:', err);
      return localMap;
    }
  },

  /**
   * Sync remote records from Supabase on initial login
   */
  hydrateFromSupabase: async (userEmail: string): Promise<void> => {
    await progressService.fetchAndSyncFromSupabase(userEmail);
  },

  /**
   * Automatically migrate any practice questions solved as guest to the user's permanent Supabase account.
   * Executes in a single batched atomic upsert rather than N serial network roundtrips.
   */
  migrateGuestProgress: async (userEmail: string): Promise<void> => {
    if (!userEmail || userEmail === GUEST_EMAIL) return;

    try {
      const guestRecords = getLocalRecords(GUEST_EMAIL);
      const guestKeys = Object.keys(guestRecords);
      if (guestKeys.length === 0) return;

      const normalized = userEmail.trim().toLowerCase();
      const userRecords = getLocalRecords(normalized);
      const batchToUpsert: any[] = [];

      for (const qId of guestKeys) {
        const gRec = guestRecords[qId];
        if (!userRecords[qId]) {
          userRecords[qId] = gRec;
          batchToUpsert.push({
            user_email: normalized,
            question_id: gRec.questionId,
            topic_id: gRec.topicId,
            category_slug: gRec.categorySlug || null,
            difficulty: gRec.difficulty,
            selected_option: gRec.selectedOption,
            correct_option: gRec.correctOption,
            wrong_attempts: gRec.wrongAttempts,
            is_solved: gRec.isSolved,
            is_revealed: gRec.isRevealed,
            first_try_correct: gRec.firstTryCorrect,
            completed_at: gRec.completedAt || null,
            last_attempted_at: gRec.lastAttemptedAt || new Date().toISOString(),
          });
        }
      }

      if (batchToUpsert.length > 0) {
        try {
          const { error: migErr } = await supabase.from('user_question_progress').upsert(
            batchToUpsert,
            { onConflict: 'user_email,question_id' }
          );
          if (migErr) {
            console.warn('[progressService] Guest migration batch upsert notice:', migErr.message);
          }
        } catch (e) {
          console.warn('[progressService] Guest migration batch upsert notice:', e);
        }
      }

      saveLocalRecords(userRecords, normalized);
      localStorage.removeItem(getStorageKey(GUEST_EMAIL));
      localStorage.removeItem(getStorageKey('guest'));

      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('prepunite_progress_synced', { detail: { email: normalized } }));
      }
    } catch (err) {
      console.warn('[progressService] migrateGuestProgress notice:', err);
    }
  },
};
