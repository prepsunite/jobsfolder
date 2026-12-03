import { supabase } from '@/lib/supabase';
import { GUEST_EMAIL } from '@/contexts/AuthContext';
import type { InterviewQuestion, CoreCsSubject, InterviewCategory, InterviewTopic } from '@/types/interview';
import { ALL_INTERVIEW_TOPICS, CORE_CS_TOPICS, HR_BEHAVIORAL_TOPICS, PROJECT_DEFENSE_TOPICS } from './interviewTopicsData';

import type { InterviewQuestionRow } from '@/lib/database.types';
import { analyticsService } from '@/services/analytics.service';
import { streakService } from '@/services/streak.service';

let cachedOfflineSeed: InterviewQuestion[] | null = null;
async function getOfflineSeedQuestions(): Promise<InterviewQuestion[]> {
  if (cachedOfflineSeed) return cachedOfflineSeed;
  try {
    const mod = await import('./interviewSeedData');
    cachedOfflineSeed = mod.ALL_INTERVIEW_SEED_QUESTIONS || [];
    return cachedOfflineSeed;
  } catch (err) {
    console.error('Failed to dynamically load interview seed data:', err);
    return [];
  }
}

const MASTERED_INTERVIEW_KEY = 'prepunite_mastered_interview_questions';

const INTERVIEW_QUESTION_COLUMNS = 'id, topic_id, category, subject, subject_label, title, answer, difficulty, bullet_points, code_snippet, pro_tip, company_tags, frequency, is_hidden, is_deleted, sort_order, created_at, updated_at';

type RawDbQuestion = Partial<InterviewQuestionRow> & Partial<InterviewQuestion> & {
  id: string;
  title: string;
};

export const DIFFICULTY_WEIGHT: Record<string, number> = {
  EASY: 1,
  MEDIUM: 2,
  HARD: 3,
};

export const CANONICAL_DIFFICULTY_OVERRIDES: Record<string, 'EASY' | 'MEDIUM' | 'HARD'> = {
  // DBMS Easy (introductory & fundamental definitions: 30)
  'int-dbms-001': 'EASY', 'int-dbms-002': 'EASY', 'int-dbms-003': 'EASY', 'int-dbms-004': 'EASY',
  'int-dbms-005': 'EASY', 'int-dbms-006': 'EASY', 'int-dbms-007': 'EASY', 'int-dbms-008': 'EASY',
  'int-dbms-009': 'EASY', 'int-dbms-010': 'EASY', 'int-dbms-011': 'EASY', 'int-dbms-012': 'EASY',
  'int-dbms-013': 'EASY', 'int-dbms-014': 'EASY', 'int-dbms-015': 'EASY', 'int-dbms-020': 'EASY',
  'int-dbms-021': 'EASY', 'int-dbms-022': 'EASY', 'int-dbms-026': 'EASY', 'int-dbms-037': 'EASY',
  'int-dbms-040': 'EASY', 'int-dbms-041': 'EASY', 'int-dbms-058': 'EASY', 'int-dbms-059': 'EASY',
  'int-dbms-065': 'EASY', 'int-dbms-067': 'EASY', 'int-dbms-068': 'EASY', 'int-dbms-087': 'EASY',
  'int-dbms-088': 'EASY', 'int-dbms-089': 'EASY',

  // DBMS Hard (deep storage, distributed, recovery & concurrency internals: 31)
  'int-dbms-016': 'HARD', 'int-dbms-017': 'HARD', 'int-dbms-018': 'HARD', 'int-dbms-025': 'HARD',
  'int-dbms-028': 'HARD', 'int-dbms-032': 'HARD', 'int-dbms-033': 'HARD', 'int-dbms-035': 'HARD',
  'int-dbms-039': 'HARD', 'int-dbms-042': 'HARD', 'int-dbms-043': 'HARD', 'int-dbms-045': 'HARD',
  'int-dbms-046': 'HARD', 'int-dbms-049': 'HARD', 'int-dbms-060': 'HARD', 'int-dbms-063': 'HARD',
  'int-dbms-066': 'HARD', 'int-dbms-069': 'HARD', 'int-dbms-070': 'HARD', 'int-dbms-071': 'HARD',
  'int-dbms-072': 'HARD', 'int-dbms-073': 'HARD', 'int-dbms-074': 'HARD', 'int-dbms-075': 'HARD',
  'int-dbms-076': 'HARD', 'int-dbms-085': 'HARD', 'int-dbms-090': 'HARD', 'int-dbms-094': 'HARD',
  'int-dbms-096': 'HARD', 'int-dbms-098': 'HARD', 'int-dbms-100': 'HARD',

  // OS Easy (foundations: 22)
  'int-os-001': 'EASY', 'int-os-002': 'EASY', 'int-os-004': 'EASY', 'int-os-005': 'EASY',
  'int-os-006': 'EASY', 'int-os-007': 'EASY', 'int-os-008': 'EASY', 'int-os-010': 'EASY',
  'int-os-013': 'EASY', 'int-os-018': 'EASY', 'int-os-019': 'EASY', 'int-os-024': 'EASY',
  'int-os-030': 'EASY', 'int-os-031': 'EASY', 'int-os-032': 'EASY', 'int-os-033': 'EASY',
  'int-os-034': 'EASY', 'int-os-040': 'EASY', 'int-os-045': 'EASY', 'int-os-047': 'EASY',
  'int-os-049': 'EASY', 'int-os-090': 'EASY',

  // SQL Easy (foundations: 20)
  'int-sql-001': 'EASY', 'int-sql-003': 'EASY', 'int-sql-007': 'EASY', 'int-sql-010': 'EASY',
  'int-sql-013': 'EASY', 'int-sql-016': 'EASY', 'int-sql-017': 'EASY', 'int-sql-018': 'EASY',
  'int-sql-020': 'EASY', 'int-sql-021': 'EASY', 'int-sql-022': 'EASY', 'int-sql-024': 'EASY',
  'int-sql-028': 'EASY', 'int-sql-032': 'EASY', 'int-sql-035': 'EASY', 'int-sql-037': 'EASY',
  'int-sql-041': 'EASY', 'int-sql-042': 'EASY', 'int-sql-046': 'EASY', 'int-sql-052': 'EASY',

  // OOPs Easy (foundations: 15)
  'int-oops-004': 'EASY', 'int-oops-006': 'EASY', 'int-oops-008': 'EASY', 'int-oops-010': 'EASY',
  'int-oops-011': 'EASY', 'int-oops-013': 'EASY', 'int-oops-022': 'EASY', 'int-oops-023': 'EASY',
  'int-oops-025': 'EASY', 'int-oops-027': 'EASY', 'int-oops-029': 'EASY', 'int-oops-032': 'EASY',
  'int-oops-033': 'EASY', 'int-oops-038': 'EASY', 'int-oops-039': 'EASY',

  // OOPs Hard (advanced internals & LLD: 12)
  'int-oops-077': 'HARD', 'int-oops-078': 'HARD', 'int-oops-079': 'HARD', 'int-oops-080': 'HARD',
  'int-oops-081': 'HARD', 'int-oops-083': 'HARD', 'int-oops-085': 'HARD', 'int-oops-096': 'HARD',
  'int-oops-097': 'HARD', 'int-oops-098': 'HARD', 'int-oops-099': 'HARD', 'int-oops-100': 'HARD',

  // CN Easy (foundations: 12)
  'int-cn-004': 'EASY', 'int-cn-012': 'EASY', 'int-cn-014': 'EASY', 'int-cn-017': 'EASY',
  'int-cn-018': 'EASY', 'int-cn-022': 'EASY', 'int-cn-023': 'EASY', 'int-cn-024': 'EASY',
  'int-cn-025': 'EASY', 'int-cn-033': 'EASY', 'int-cn-037': 'EASY', 'int-cn-048': 'EASY',

  // HR Traps Easy (5)
  'int-hr-traps-001': 'EASY', 'int-hr-traps-002': 'EASY', 'int-hr-traps-009': 'EASY',
  'int-hr-traps-010': 'EASY', 'int-hr-traps-020': 'EASY',

  // Project Viva Easy (6)
  'int-proj-viva-003': 'EASY', 'int-proj-viva-007': 'EASY', 'int-proj-viva-008': 'EASY',
  'int-proj-viva-009': 'EASY', 'int-proj-viva-010': 'EASY', 'int-proj-viva-022': 'EASY',
};

export const sortQuestionsProgressive = <T extends { difficulty?: 'EASY' | 'MEDIUM' | 'HARD'; sort_order?: number }>(
  items: T[]
): T[] => {
  return [...items].sort((a, b) => {
    const diffA = DIFFICULTY_WEIGHT[a.difficulty || 'MEDIUM'] ?? 2;
    const diffB = DIFFICULTY_WEIGHT[b.difficulty || 'MEDIUM'] ?? 2;
    if (diffA !== diffB) {
      return diffA - diffB;
    }
    return (a.sort_order ?? 0) - (b.sort_order ?? 0);
  });
};

const normalizeDbQuestion = (d: RawDbQuestion, masteredSet: Set<string>): InterviewQuestion => {
  const resolvedTopicId = d.topic_id || d.topicId;
  const resolvedSubjectLabel = d.subject_label || d.subjectLabel;
  const resolvedBulletPoints = Array.isArray(d.bullet_points)
    ? (d.bullet_points as string[])
    : (Array.isArray(d.bulletPoints) ? d.bulletPoints : []);
  const resolvedCodeSnippet = d.codeSnippet || (typeof d.code_snippet === 'object' && d.code_snippet !== null ? d.code_snippet as any : undefined);
  const resolvedProTip = d.pro_tip || d.proTip || '';
  const resolvedCompanyTags = Array.isArray(d.company_tags)
    ? (d.company_tags as string[])
    : (Array.isArray(d.companyTags) ? d.companyTags : []);

  const rawDifficulty = (d.difficulty as 'EASY' | 'MEDIUM' | 'HARD') || 'MEDIUM';
  const resolvedDifficulty = CANONICAL_DIFFICULTY_OVERRIDES[d.id] || rawDifficulty;

  return {
    id: d.id,
    topicId: resolvedTopicId,
    topic_id: resolvedTopicId,
    title: d.title,
    category: (d.category as InterviewCategory) || 'CORE_CS',
    subject: d.subject as CoreCsSubject,
    subjectLabel: resolvedSubjectLabel,
    subject_label: resolvedSubjectLabel,
    bulletPoints: resolvedBulletPoints,
    bullet_points: resolvedBulletPoints,
    answer: d.answer || '',
    codeSnippet: resolvedCodeSnippet,
    code_snippet: resolvedCodeSnippet,
    proTip: resolvedProTip,
    pro_tip: resolvedProTip,
    companyTags: resolvedCompanyTags,
    company_tags: resolvedCompanyTags,
    frequency: (d.frequency as 'VERY_HIGH' | 'HIGH' | 'MEDIUM') || 'MEDIUM',
    difficulty: resolvedDifficulty,
    mastered: masteredSet.has(d.id),
    is_hidden: d.is_hidden || false,
    is_deleted: d.is_deleted || false,
    sort_order: d.sort_order || 0,
    created_at: d.created_at,
    updated_at: d.updated_at,
  };
};

export const interviewService = {
  // ─── Mastery State Management ─────────────────────────────────────────────
  getMasteredQuestionIds(): Set<string> {
    if (typeof window === 'undefined') return new Set();
    try {
      const stored = localStorage.getItem(MASTERED_INTERVIEW_KEY);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  },

  toggleQuestionMastered(questionId: string, userEmail?: string): boolean {
    const masteredSet = this.getMasteredQuestionIds();
    let isNowMastered = false;
    if (masteredSet.has(questionId)) {
      masteredSet.delete(questionId);
      isNowMastered = false;
    } else {
      masteredSet.add(questionId);
      isNowMastered = true;
    }
    try {
      localStorage.setItem(MASTERED_INTERVIEW_KEY, JSON.stringify(Array.from(masteredSet)));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('prepunite-storage-update'));
      }
    } catch {}

    if (isNowMastered) {
      analyticsService.trackMilestone('interview_mastered', { questionId }, 'interview_prep');
      void streakService.recordDailyActivity(userEmail);
    }

    if (userEmail && userEmail !== GUEST_EMAIL) {
      if (isNowMastered) {
        supabase
          .from('user_interview_progress')
          .upsert({
            user_email: userEmail,
            question_id: questionId,
            is_mastered: true,
            mastered_at: new Date().toISOString(),
          }, { onConflict: 'user_email,question_id' })
          .then(({ error }) => {
            if (error) console.warn('Supabase interview progress sync failed:', error.message);
          });
      } else {
        supabase
          .from('user_interview_progress')
          .delete()
          .eq('user_email', userEmail)
          .eq('question_id', questionId)
          .then(({ error }) => {
            if (error) console.warn('Supabase interview progress delete failed:', error.message);
          });
      }
    }

    return isNowMastered;
  },

  async fetchAndSyncFromSupabase(userEmail?: string): Promise<void> {
    if (!userEmail || userEmail === GUEST_EMAIL || typeof window === 'undefined') return;

    try {
      const { data } = await supabase
        .from('user_interview_progress')
        .select('question_id')
        .eq('user_email', userEmail)
        .eq('is_mastered', true);

      if (data && data.length > 0) {
        const currentSet = this.getMasteredQuestionIds();
        data.forEach(r => currentSet.add(r.question_id));
        localStorage.setItem(MASTERED_INTERVIEW_KEY, JSON.stringify(Array.from(currentSet)));
      }
    } catch (e) {
      console.warn('Failed to fetch interview progress from Supabase:', e);
    }
  },

  // ─── TOPIC CRUD (Supabase-First with Seed Fallback) ─────────────────────────
  async getTopicsForCategory(category: InterviewCategory): Promise<InterviewTopic[]> {
    let topics: InterviewTopic[] = [];

    try {
      const { data, error } = await supabase
        .from('interview_topics')
        .select('*')
        .eq('category', category)
        .order('sort_order', { ascending: true });

      if (!error && data && data.length > 0) {
        topics = data.map((d: any) => ({
          id: d.id,
          title: d.name || d.title,
          name: d.name || d.title,
          category: d.category,
          cluster: d.cluster,
          description: d.description || '',
          iconName: d.icon_name || d.iconName || 'BookOpen',
          icon_name: d.icon_name || 'BookOpen',
          is_hidden: d.is_hidden || false,
          formulas: Array.isArray(d.formulas) ? d.formulas : [],
          sort_order: d.sort_order || 0,
          created_at: d.created_at,
          updated_at: d.updated_at,
        }));
      }
    } catch (err) {
      console.warn('Failed to query interview_topics from Supabase, falling back:', err);
    }

    // Fallback seed
    if (!topics.length) {
      topics = ALL_INTERVIEW_TOPICS.filter(t => t.category === category);
    }

    // Fetch live question counts
    const countMap = await this.getTopicCountsMap(category);
    return topics.map(topic => ({
      ...topic,
      totalQuestions: countMap[topic.id] ?? topic.totalQuestions ?? 0,
    }));
  },

  async getAllTopics(): Promise<InterviewTopic[]> {
    try {
      const { data, error } = await supabase
        .from('interview_topics')
        .select('*')
        .order('sort_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((d: any) => ({
          id: d.id,
          title: d.name || d.title,
          name: d.name || d.title,
          category: d.category,
          cluster: d.cluster,
          description: d.description || '',
          iconName: d.icon_name || d.iconName || 'BookOpen',
          icon_name: d.icon_name || 'BookOpen',
          is_hidden: d.is_hidden || false,
          formulas: Array.isArray(d.formulas) ? d.formulas : [],
          sort_order: d.sort_order || 0,
          created_at: d.created_at,
          updated_at: d.updated_at,
        }));
      }
    } catch {}

    return ALL_INTERVIEW_TOPICS;
  },

  async saveTopic(topic: Partial<InterviewTopic>): Promise<{ success: boolean; error?: string }> {
    if (!topic.id || !(topic.name || topic.title)) {
      return { success: false, error: 'Topic ID and Name are required.' };
    }

    const payload = {
      id: topic.id.trim(),
      category: topic.category || 'CORE_CS',
      name: (topic.name || topic.title || '').trim(),
      cluster: (topic.cluster || 'General').trim(),
      description: topic.description || '',
      icon_name: topic.icon_name || topic.iconName || 'BookOpen',
      sort_order: topic.sort_order ?? 0,
      is_hidden: !!topic.is_hidden,
      formulas: Array.isArray(topic.formulas) ? topic.formulas : [],
    };

    try {
      const { error } = await supabase
        .from('interview_topics')
        .upsert(payload, { onConflict: 'id' });

      if (error) throw error;
      return { success: true };
    } catch (err: any) {
      console.error('Error saving interview topic to Supabase:', err);
      return { success: false, error: err.message };
    }
  },

  async toggleTopicVisibility(id: string, is_hidden: boolean): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('interview_topics')
        .update({ is_hidden })
        .eq('id', id);

      if (error) throw error;
      return true;
    } catch (e) {
      console.error('Failed to toggle interview topic visibility in Supabase:', e);
      return false;
    }
  },

  async deleteTopic(id: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('interview_topics')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    } catch (e) {
      console.error('Failed to delete interview topic from Supabase:', e);
      return false;
    }
  },

  // ─── Direct Supabase Sync & LocalStorage Migration ────────────────────────
  async syncPendingLocalStorageToSupabase(): Promise<void> {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem('prepunite_imported_interview_questions');
      if (stored) {
        const raw = JSON.parse(stored);
        if (Array.isArray(raw) && raw.length > 0) {
          const payloads = raw.map(q => ({
            id: q.id,
            topic_id: q.topic_id || q.topicId || 'topic-dbms',
            title: q.title?.trim() || '',
            category: q.category || 'CORE_CS',
            subject: q.subject || null,
            subject_label: q.subject_label || q.subjectLabel || null,
            answer: q.answer?.trim() || '',
            bullet_points: Array.isArray(q.bullet_points) ? q.bullet_points : (Array.isArray(q.bulletPoints) ? q.bulletPoints : []),
            code_snippet: q.code_snippet || q.codeSnippet || null,
            pro_tip: q.pro_tip || q.proTip || '',
            company_tags: Array.isArray(q.company_tags) ? q.company_tags : (Array.isArray(q.companyTags) ? q.companyTags : []),
            frequency: q.frequency || 'MEDIUM',
            difficulty: q.difficulty || 'MEDIUM',
            is_hidden: !!q.is_hidden,
            is_deleted: false,
            sort_order: q.sort_order || 0,
          }));
          const { error } = await supabase.from('interview_questions').upsert(payloads, { onConflict: 'id' });
          if (!error) {
            localStorage.removeItem('prepunite_imported_interview_questions');
          }
        } else {
          localStorage.removeItem('prepunite_imported_interview_questions');
        }
      }
    } catch (e) {
      console.warn('Interview local storage sync to Supabase note:', e);
    }
  },

  // ─── QUESTIONS CRUD (Pure Supabase, matching Aptitude) ─────────────────────
  async getAllQuestions(): Promise<InterviewQuestion[]> {
    await this.syncPendingLocalStorageToSupabase();
    const masteredSet = this.getMasteredQuestionIds();

    try {
      let allData: any[] = [];
      let from = 0;
      const pageSize = 1000;
      let hasMore = true;

      while (hasMore) {
        const { data, error } = await supabase
          .from('interview_questions')
          .select(INTERVIEW_QUESTION_COLUMNS)
          .or('is_deleted.is.null,is_deleted.eq.false')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true })
          .range(from, from + pageSize - 1);

        if (error) throw error;
        if (data && data.length > 0) {
          allData = allData.concat(data);
          if (data.length < pageSize) {
            hasMore = false;
          } else {
            from += pageSize;
          }
        } else {
          hasMore = false;
        }
      }

      if (allData.length > 0) {
        return sortQuestionsProgressive(allData.map(d => normalizeDbQuestion(d, masteredSet)));
      }
    } catch (e) {
      console.error('Failed to query interview_questions from Supabase:', e);
    }

    // Offline seed fallback for zero latency and offline resilience (lazy loaded)
    const seed = await getOfflineSeedQuestions();
    const normalizedSeed = seed.map(q => normalizeDbQuestion(q as any, masteredSet));
    return sortQuestionsProgressive(normalizedSeed);
  },

  async getQuestionsForTopic(topicId: string): Promise<InterviewQuestion[]> {
    const masteredSet = this.getMasteredQuestionIds();
    try {
      const { data, error } = await supabase
        .from('interview_questions')
        .select(INTERVIEW_QUESTION_COLUMNS)
        .eq('topic_id', topicId)
        .or('is_deleted.is.null,is_deleted.eq.false')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true });

      if (!error && data && data.length > 0) {
        return sortQuestionsProgressive(data.map(d => normalizeDbQuestion(d, masteredSet)));
      }
    } catch (e) {
      console.error('Failed to query questions for topic:', e);
    }
    const seed = await getOfflineSeedQuestions();
    const normalizedSeed = seed.map(q => normalizeDbQuestion(q as any, masteredSet));
    return sortQuestionsProgressive(
      normalizedSeed.filter(q => q.topicId === topicId || (q as any).topic_id === topicId)
    );
  },

  async getQuestionsForCategory(category: InterviewCategory): Promise<InterviewQuestion[]> {
    const masteredSet = this.getMasteredQuestionIds();
    try {
      const { data, error } = await supabase
        .from('interview_questions')
        .select(INTERVIEW_QUESTION_COLUMNS)
        .eq('category', category)
        .or('is_deleted.is.null,is_deleted.eq.false')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true });

      if (!error && data && data.length > 0) {
        return sortQuestionsProgressive(data.map(d => normalizeDbQuestion(d, masteredSet)));
      }
    } catch (e) {
      console.error('Failed to query questions for category:', category, e);
    }
    const seed = await getOfflineSeedQuestions();
    const normalizedSeed = seed.map(q => normalizeDbQuestion(q as any, masteredSet));
    return sortQuestionsProgressive(
      normalizedSeed.filter(q => q.category === category)
    );
  },

  async getCoreCsQuestions(subject?: CoreCsSubject): Promise<InterviewQuestion[]> {
    const masteredSet = this.getMasteredQuestionIds();
    try {
      let query = supabase
        .from('interview_questions')
        .select(INTERVIEW_QUESTION_COLUMNS)
        .eq('category', 'CORE_CS')
        .or('is_deleted.is.null,is_deleted.eq.false')
        .order('sort_order', { ascending: true });

      if (subject) {
        query = query.eq('subject', subject);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return sortQuestionsProgressive(data.map(d => normalizeDbQuestion(d, masteredSet)));
      }
    } catch (e) {
      console.error('Failed to query Core CS questions:', e);
    }
    const seed = await getOfflineSeedQuestions();
    const normalizedSeed = seed.map(q => normalizeDbQuestion(q as any, masteredSet));
    return sortQuestionsProgressive(
      normalizedSeed.filter(q => q.category === 'CORE_CS' && (!subject || q.subject === subject))
    );
  },

  async getHrQuestions(): Promise<InterviewQuestion[]> {
    const masteredSet = this.getMasteredQuestionIds();
    try {
      const { data, error } = await supabase
        .from('interview_questions')
        .select(INTERVIEW_QUESTION_COLUMNS)
        .eq('category', 'HR_BEHAVIORAL')
        .or('is_deleted.is.null,is_deleted.eq.false')
        .order('sort_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return sortQuestionsProgressive(data.map(d => normalizeDbQuestion(d, masteredSet)));
      }
    } catch (e) {
      console.error('Failed to query HR questions:', e);
    }
    const seed = await getOfflineSeedQuestions();
    const normalizedSeed = seed.map(q => normalizeDbQuestion(q as any, masteredSet));
    return sortQuestionsProgressive(
      normalizedSeed.filter(q => q.category === 'HR_BEHAVIORAL')
    );
  },

  async getProjectDefenseQuestions(): Promise<InterviewQuestion[]> {
    const masteredSet = this.getMasteredQuestionIds();
    try {
      const { data, error } = await supabase
        .from('interview_questions')
        .select(INTERVIEW_QUESTION_COLUMNS)
        .eq('category', 'PROJECT_DEFENSE')
        .or('is_deleted.is.null,is_deleted.eq.false')
        .order('sort_order', { ascending: true });

      if (!error && data && data.length > 0) {
        return sortQuestionsProgressive(data.map(d => normalizeDbQuestion(d, masteredSet)));
      }
    } catch (e) {
      console.error('Failed to query Project Defense questions:', e);
    }
    const seed = await getOfflineSeedQuestions();
    const normalizedSeed = seed.map(q => normalizeDbQuestion(q as any, masteredSet));
    return sortQuestionsProgressive(
      normalizedSeed.filter(q => q.category === 'PROJECT_DEFENSE')
    );
  },

  async saveInterviewQuestion(q: Partial<InterviewQuestion>): Promise<{ success: boolean; error?: string }> {
    if (!q.title || !q.answer) {
      return { success: false, error: 'Question title and answer are required.' };
    }

    const id = q.id || `custom-int-${Date.now()}`;
    const payload = {
      id,
      topic_id: q.topicId || (q as any).topic_id || 'topic-dbms',
      title: q.title.trim(),
      category: q.category || 'CORE_CS',
      subject: q.subject || null,
      subject_label: q.subjectLabel || (q as any).subject_label || null,
      answer: q.answer.trim(),
      bullet_points: Array.isArray(q.bulletPoints) ? q.bulletPoints : (Array.isArray((q as any).bullet_points) ? (q as any).bullet_points : []),
      code_snippet: q.codeSnippet || (q as any).code_snippet || null,
      pro_tip: q.proTip || (q as any).pro_tip || '',
      company_tags: Array.isArray(q.companyTags) ? q.companyTags : (Array.isArray((q as any).company_tags) ? (q as any).company_tags : []),
      frequency: q.frequency || 'MEDIUM',
      difficulty: q.difficulty || 'MEDIUM',
      is_hidden: !!q.is_hidden,
      is_deleted: false,
      sort_order: q.sort_order || 0,
    };

    try {
      const { error } = await supabase
        .from('interview_questions')
        .upsert(payload, { onConflict: 'id' });

      if (error) throw error;
      return { success: true };
    } catch (err: any) {
      console.error('Supabase interview question upsert error:', err);
      return { success: false, error: err.message || 'Failed to save question to Supabase' };
    }
  },

  async deleteInterviewQuestion(questionId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('interview_questions')
        .update({ is_deleted: true })
        .eq('id', questionId);

      if (error) throw error;
      return true;
    } catch (e) {
      console.error('Failed to delete interview question from Supabase:', e);
      return false;
    }
  },

  async bulkDeleteInterviewQuestions(questionIds: string[]): Promise<boolean> {
    if (!questionIds || questionIds.length === 0) return true;
    try {
      const { error } = await supabase
        .from('interview_questions')
        .update({ is_deleted: true })
        .in('id', questionIds);

      if (error) throw error;
      return true;
    } catch (e) {
      console.error('Failed to bulk delete interview questions from Supabase:', e);
      return false;
    }
  },

  async importInterviewQuestions(newQuestions: Partial<InterviewQuestion>[]): Promise<{ importedCount: number }> {
    if (!Array.isArray(newQuestions) || newQuestions.length === 0) {
      return { importedCount: 0 };
    }

    let existingTitles = new Set<string>();
    let maxSortOrder = 0;

    const { data: titleData, error: titleErr } = await supabase
      .from('interview_questions')
      .select('title, sort_order')
      .or('is_deleted.is.null,is_deleted.eq.false');

    if (!titleErr && titleData) {
      titleData.forEach((r: any) => {
        if (r.title) existingTitles.add(r.title.trim().toLowerCase());
        if (typeof r.sort_order === 'number' && r.sort_order > maxSortOrder) {
          maxSortOrder = r.sort_order;
        }
      });
    } else {
      const fallbackQuestions = await this.getAllQuestions();
      existingTitles = new Set(fallbackQuestions.map(q => q.title.trim().toLowerCase()));
      maxSortOrder = fallbackQuestions.length > 0
        ? Math.max(...fallbackQuestions.map(q => q.sort_order || 0))
        : 0;
    }

    const dbPayloads: any[] = [];

    newQuestions.forEach((q, idx) => {
      if (!q || !q.title || !q.answer || !q.title.trim() || !q.answer.trim()) return;
      const cleanTitle = q.title.trim();
      const normTitle = cleanTitle.toLowerCase();

      if (existingTitles.has(normTitle)) {
        return;
      }
      existingTitles.add(normTitle);
      maxSortOrder++;

      const id = q.id || `custom-int-${Date.now()}-${idx}-${Math.floor(Math.random() * 1000)}`;
      dbPayloads.push({
        id,
        topic_id: q.topicId || (q as any).topic_id || 'topic-dbms',
        title: cleanTitle,
        category: q.category || 'CORE_CS',
        subject: q.subject || null,
        subject_label: q.subjectLabel || (q as any).subject_label || null,
        bullet_points: Array.isArray(q.bulletPoints) ? q.bulletPoints : (Array.isArray((q as any).bullet_points) ? (q as any).bullet_points : []),
        answer: q.answer.trim(),
        code_snippet: q.codeSnippet || (q as any).code_snippet || null,
        pro_tip: q.proTip || (q as any).pro_tip || '',
        company_tags: Array.isArray(q.companyTags) ? q.companyTags : (Array.isArray((q as any).company_tags) ? (q as any).company_tags : []),
        frequency: q.frequency || 'MEDIUM',
        difficulty: q.difficulty || 'MEDIUM',
        is_hidden: !!q.is_hidden,
        is_deleted: false,
        sort_order: q.sort_order || maxSortOrder,
      });
    });

    if (dbPayloads.length > 0) {
      const { error } = await supabase
        .from('interview_questions')
        .upsert(dbPayloads, { onConflict: 'id' });

      if (error) {
        console.error('Supabase interview_questions upsert error:', error);
        throw new Error(`Supabase database error: ${error.message || (error as any).details || error}`);
      }
    }

    return { importedCount: dbPayloads.length };
  },

  // ─── LIVE TOPIC QUESTION COUNTS MAP ───────────────────────────────────────
  async getTopicCountsMap(category: InterviewCategory): Promise<Record<string, number>> {
    const countMap: Record<string, number> = {};

    // 1. Initialize with offline seed questions baseline
    try {
      const seed = await getOfflineSeedQuestions();
      seed.forEach(q => {
        if (q.category === category && (q.topic_id || (q as any).topicId)) {
          const tid = (q.topic_id || (q as any).topicId) as string;
          countMap[tid] = (countMap[tid] || 0) + 1;
        }
      });
    } catch {}

    // 2. Fetch live counts from Supabase and merge
    try {
      const { data, error } = await supabase
        .from('interview_questions')
        .select('topic_id')
        .eq('category', category)
        .or('is_deleted.is.null,is_deleted.eq.false');

      if (!error && data && data.length > 0) {
        const dbCounts: Record<string, number> = {};
        data.forEach((row: any) => {
          if (row.topic_id) {
            dbCounts[row.topic_id] = (dbCounts[row.topic_id] || 0) + 1;
          }
        });
        Object.keys(dbCounts).forEach(tid => {
          countMap[tid] = dbCounts[tid];
        });
      }
    } catch (err) {
      console.warn('Failed to calculate interview topic counts map:', err);
    }

    return countMap;
  },

  async getStats(userEmail?: string) {
    if (userEmail && userEmail !== GUEST_EMAIL) {
      await this.fetchAndSyncFromSupabase(userEmail).catch(err =>
        console.warn('[interviewService.getStats] fetchAndSync error:', err)
      );
    }
    const masteredSet = this.getMasteredQuestionIds();

    try {
      // Execute 4 lightweight HTTP HEAD count queries in parallel (0 bytes payload over wire)
      const [totalRes, coreCsRes, hrRes, projectRes] = await Promise.all([
        supabase.from('interview_questions').select('id', { count: 'exact', head: true }).or('is_deleted.is.null,is_deleted.eq.false'),
        supabase.from('interview_questions').select('id', { count: 'exact', head: true }).or('is_deleted.is.null,is_deleted.eq.false').eq('category', 'CORE_CS'),
        supabase.from('interview_questions').select('id', { count: 'exact', head: true }).or('is_deleted.is.null,is_deleted.eq.false').eq('category', 'HR_BEHAVIORAL'),
        supabase.from('interview_questions').select('id', { count: 'exact', head: true }).or('is_deleted.is.null,is_deleted.eq.false').eq('category', 'PROJECT_DEFENSE'),
      ]);

      if (!totalRes.error && totalRes.count !== null && totalRes.count !== undefined) {
        const total = totalRes.count || 0;
        const coreCsTotal = coreCsRes.count || 0;
        const hrTotal = hrRes.count || 0;
        const projectTotal = projectRes.count || 0;

        // Fetch lightweight category-to-id mapping for mastered calculation only for mastered items
        let coreCsMastered = 0;
        let hrMastered = 0;
        let projectMastered = 0;
        const masteredIds = Array.from(masteredSet);

        if (masteredIds.length > 0) {
          const { data: masteredRows } = await supabase
            .from('interview_questions')
            .select('id, category')
            .or('is_deleted.is.null,is_deleted.eq.false')
            .in('id', masteredIds);

          const activeMasteredRows = masteredRows || [];
          coreCsMastered = activeMasteredRows.filter(r => r.category === 'CORE_CS').length;
          hrMastered = activeMasteredRows.filter(r => r.category === 'HR_BEHAVIORAL').length;
          projectMastered = activeMasteredRows.filter(r => r.category === 'PROJECT_DEFENSE').length;
        }

        const masteredCount = coreCsMastered + hrMastered + projectMastered;

        return {
          totalQuestions: total,
          masteredCount,
          coreCsTotal,
          coreCsMastered,
          hrTotal,
          hrMastered,
          projectTotal,
          projectMastered,
          percentage: total > 0 ? Math.round((masteredCount / total) * 100) : 0,
        };
      }
    } catch (e) {
      console.warn('[interviewService.getStats] Live count query exception, falling back to seed:', e);
    }

    // Offline / seed fallback
    const seed = await getOfflineSeedQuestions();
    const coreCs = seed.filter(q => q.category === 'CORE_CS');
    const hr = seed.filter(q => q.category === 'HR_BEHAVIORAL');
    const project = seed.filter(q => q.category === 'PROJECT_DEFENSE');
    const masteredCount = seed.filter(q => masteredSet.has(q.id)).length;
    return {
      totalQuestions: seed.length,
      masteredCount,
      coreCsTotal: coreCs.length,
      coreCsMastered: coreCs.filter(q => masteredSet.has(q.id)).length,
      hrTotal: hr.length,
      hrMastered: hr.filter(q => masteredSet.has(q.id)).length,
      projectTotal: project.length,
      projectMastered: project.filter(q => masteredSet.has(q.id)).length,
      percentage: seed.length > 0 ? Math.round((masteredCount / seed.length) * 100) : 0,
    };
  },
};
