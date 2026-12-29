import { supabase } from '@/lib/supabase';
import { dataStore } from '@/services/dataStore';
import { auditService } from '@/services/audit.service';
import type {
  AdminDashboardStats,
} from '@/types/admin';
import type {
  AdminRetentionMetrics,
  AdminCommerceAnalytics,
  AdminDeepAnalytics,
  GuestJobSessionRow,
  GuestJobsFunnelAnalytics,
} from '@/types/analytics';

export interface AdminUserStudyStats {
  weeklySeconds: number;
  totalSeconds: number;
  lastActiveDate: string | null;
  topModuleId: string | null;
  currentStreak: number;
}

export interface AdminUserStudySummary {
  byUserId: Record<string, AdminUserStudyStats>;
  byEmail: Record<string, AdminUserStudyStats>;
}

function getIstDateDaysAgo(daysAgo: number): string {
  const istNowMs = Date.now() - daysAgo * 86_400_000;
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(istNowMs));
}

export const adminService = {
  getDashboardStats: async (): Promise<AdminDashboardStats> => {
    try {
      const [compRes, questRes, expRes, pendRes, usersRes, colRes, examsRes] = await Promise.all([
        supabase.from('companies').select('id', { count: 'exact', head: true }).or('is_deleted.is.null,is_deleted.eq.false'),
        supabase.from('topic_questions').select('id', { count: 'exact', head: true }).or('is_deleted.is.null,is_deleted.eq.false'),
        supabase.from('experiences').select('id', { count: 'exact', head: true }).or('is_deleted.is.null,is_deleted.eq.false'),
        supabase.from('experiences').select('id', { count: 'exact', head: true }).or('is_deleted.is.null,is_deleted.eq.false').eq('status', 'PENDING'),
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('colleges').select('id', { count: 'exact', head: true }).or('is_deleted.is.null,is_deleted.eq.false'),
        supabase.from('mock_exams').select('id', { count: 'exact', head: true }).or('is_deleted.is.null,is_deleted.eq.false'),
      ]);

      return {
        totalCompanies: compRes.count ?? dataStore.getCompanies().length,
        totalQuestions: questRes.count ?? dataStore.getQuestions().length,
        totalExperiences: expRes.count ?? dataStore.getExperiences().length,
        pendingApprovals: pendRes.count ?? dataStore.getExperiences().filter(e => e.status === 'PENDING').length,
        totalUsers: usersRes.count ?? 0,
        totalResources: examsRes.count ?? dataStore.getResources().length,
        totalRoadmaps: colRes.count ?? 0,
      };
    } catch {
      return {
        totalCompanies: dataStore.getCompanies().length,
        totalQuestions: dataStore.getQuestions().length,
        totalExperiences: dataStore.getExperiences().length,
        pendingApprovals: dataStore.getExperiences().filter(e => e.status === 'PENDING').length,
        totalUsers: 0,
        totalResources: dataStore.getResources().length,
        totalRoadmaps: 0,
      };
    }
  },

  getRegisteredUsers: async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, email, name, role, is_tpo_admin, college_id, created_at, updated_at')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  getAllTransactions: async () => {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  getAllPaperPurchases: async () => {
    const { data, error } = await supabase
      .from('user_paper_purchases')
      .select('*');
    if (error) throw error;
    return (data || []).sort((a: any, b: any) => {
      const tA = new Date(a.purchased_at || a.created_at || 0).getTime();
      const tB = new Date(b.purchased_at || b.created_at || 0).getTime();
      return tB - tA;
    });
  },

  getAllSubscriptions: async () => {
    const { data, error } = await supabase
      .from('user_subscriptions')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  updateCollegeLicenses: async (collegeId: string, newMaxLicenses: number): Promise<boolean> => {
    // Guard against license downsizing below active enrolled students
    const { count, error: countErr } = await supabase
      .from('college_students')
      .select('id', { count: 'exact', head: true })
      .eq('college_id', collegeId)
      .eq('is_deleted', false);

    if (countErr) throw countErr;
    const currentEnrolled = count || 0;

    if (newMaxLicenses < currentEnrolled) {
      throw new Error(
        `Cannot reduce license limit to ${newMaxLicenses}. The college currently has ${currentEnrolled} active enrolled students.`
      );
    }

    const { error } = await supabase
      .from('colleges')
      .update({ max_licenses: newMaxLicenses, updated_at: new Date().toISOString() })
      .eq('id', collegeId);

    if (error) throw error;

    await auditService.logAction({
      action: 'UPDATE_COLLEGE_LICENSES',
      targetEntity: 'colleges',
      targetId: collegeId,
      afterData: { max_licenses: newMaxLicenses, enrolledStudents: currentEnrolled },
    });

    return true;
  },

  getRetentionMetrics: async (daysBack = 30): Promise<AdminRetentionMetrics | null> => {
    const { data, error } = await supabase.rpc('get_admin_retention_metrics', {
      p_days_back: daysBack,
    });
    if (error) throw error;
    return (data as AdminRetentionMetrics) || null;
  },

  getCommerceAnalytics: async (daysBack = 30): Promise<AdminCommerceAnalytics | null> => {
    const { data, error } = await supabase.rpc('get_admin_commerce_analytics', {
      p_days_back: daysBack,
    });
    if (error) throw error;
    return (data as AdminCommerceAnalytics) || null;
  },

  getDeepAnalytics: async (daysBack = 30): Promise<AdminDeepAnalytics | null> => {
    const { data, error } = await supabase.rpc('get_admin_deep_analytics', {
      p_days_back: daysBack,
    });
    if (error) throw error;
    return (data as AdminDeepAnalytics) || null;
  },

  getUserStudySummary: async (): Promise<AdminUserStudySummary> => {
    const sevenDaysAgoIst = getIstDateDaysAgo(7);
    const nonStudyModules = new Set(['landing', 'auth', 'dashboard', 'profile', 'settings', 'admin', 'tpo_portal']);

    const [usageRes, streakRes] = await Promise.all([
      supabase
        .from('user_module_daily_usage')
        .select('user_id, user_email, usage_date, active_seconds, module_id')
        .or('user_id.not.is.null,user_email.not.is.null')
        .order('usage_date', { ascending: false })
        .limit(10000),
      supabase
        .from('user_daily_streaks')
        .select('user_id, user_email, current_streak, last_active_date')
        .limit(5000),
    ]);

    if (usageRes.error) throw usageRes.error;

    type Accum = AdminUserStudyStats & {
      moduleSeconds: Record<string, number>;
      studyModuleSeconds: Record<string, number>;
    };

    const accByKey = new Map<string, Accum>();
    const emailToPrimaryKey = new Map<string, string>();

    const ensureAccum = (primaryKey: string): Accum => {
      let entry = accByKey.get(primaryKey);
      if (!entry) {
        entry = {
          weeklySeconds: 0,
          totalSeconds: 0,
          lastActiveDate: null,
          topModuleId: null,
          currentStreak: 0,
          moduleSeconds: {},
          studyModuleSeconds: {},
        };
        accByKey.set(primaryKey, entry);
      }
      return entry;
    };

    for (const row of usageRes.data || []) {
      const uid = row.user_id ? String(row.user_id) : '';
      const email = row.user_email ? String(row.user_email).trim().toLowerCase() : '';
      const key = uid ? `id:${uid}` : email ? `email:${email}` : '';
      if (!key) continue;

      if (uid && email && !emailToPrimaryKey.has(email)) {
        emailToPrimaryKey.set(email, key);
      }

      const acc = ensureAccum(key);
      const sec = Math.max(0, Number(row.active_seconds) || 0);
      const dateStr = row.usage_date ? String(row.usage_date) : '';
      const mod = row.module_id ? String(row.module_id) : '';

      acc.totalSeconds += sec;
      if (dateStr && dateStr >= sevenDaysAgoIst) {
        acc.weeklySeconds += sec;
      }
      if (dateStr && (!acc.lastActiveDate || dateStr > acc.lastActiveDate)) {
        acc.lastActiveDate = dateStr;
      }
      if (mod && sec > 0) {
        acc.moduleSeconds[mod] = (acc.moduleSeconds[mod] || 0) + sec;
        if (!nonStudyModules.has(mod)) {
          acc.studyModuleSeconds[mod] = (acc.studyModuleSeconds[mod] || 0) + sec;
        }
      }
    }

    for (const sRow of streakRes.data || []) {
      const uid = sRow.user_id ? String(sRow.user_id) : '';
      const email = sRow.user_email ? String(sRow.user_email).trim().toLowerCase() : '';
      const key = uid ? `id:${uid}` : email ? emailToPrimaryKey.get(email) || `email:${email}` : '';
      if (!key) continue;
      const acc = ensureAccum(key);
      acc.currentStreak = Math.max(acc.currentStreak, Number(sRow.current_streak) || 0);
      const lastD = sRow.last_active_date ? String(sRow.last_active_date) : '';
      if (lastD && (!acc.lastActiveDate || lastD > acc.lastActiveDate)) {
        acc.lastActiveDate = lastD;
      }
    }

    const byUserId: Record<string, AdminUserStudyStats> = {};
    const byEmail: Record<string, AdminUserStudyStats> = {};

    const finalize = (acc: Accum): AdminUserStudyStats => {
      const studyEntries = Object.entries(acc.studyModuleSeconds);
      const pool = studyEntries.length > 0 ? studyEntries : Object.entries(acc.moduleSeconds);
      pool.sort((a, b) => b[1] - a[1]);
      return {
        weeklySeconds: acc.weeklySeconds,
        totalSeconds: acc.totalSeconds,
        lastActiveDate: acc.lastActiveDate,
        topModuleId: pool[0]?.[0] || null,
        currentStreak: acc.currentStreak,
      };
    };

    for (const [key, acc] of accByKey.entries()) {
      const stats = finalize(acc);
      if (key.startsWith('id:')) {
        byUserId[key.slice(3)] = stats;
      } else if (key.startsWith('email:')) {
        byEmail[key.slice(6)] = stats;
      }
    }
    for (const [email, key] of emailToPrimaryKey.entries()) {
      if (!byEmail[email] && key.startsWith('id:') && byUserId[key.slice(3)]) {
        byEmail[email] = byUserId[key.slice(3)];
      }
    }

    return { byUserId, byEmail };
  },

  getGuestJobsFunnelAnalytics: async (daysBack = 30): Promise<GuestJobsFunnelAnalytics> => {
    const startDateIst = getIstDateDaysAgo(Math.max(0, daysBack - 1));
    const startIso = new Date(Date.now() - daysBack * 86_400_000).toISOString();

    const [attrRes, usageRes, eventsRes] = await Promise.all([
      supabase
        .from('user_acquisition_attribution')
        .select('actor_key, user_id, channel, utm_source, utm_campaign, referrer_host, landing_path, first_seen_at, updated_at')
        .gte('updated_at', startIso)
        .order('updated_at', { ascending: false })
        .limit(3000),
      supabase
        .from('user_module_daily_usage')
        .select('actor_key, user_id, is_authenticated, module_id, active_seconds, visit_count, last_path, usage_date, updated_at')
        .gte('usage_date', startDateIst)
        .order('updated_at', { ascending: false })
        .limit(5000),
      supabase
        .from('product_milestone_events')
        .select('actor_key, user_id, event_name, metadata, created_at')
        .eq('module_id', 'jobs_board')
        .in('event_name', ['job_viewed', 'jobs_auth_gate_shown', 'job_apply_clicked', 'job_saved'])
        .gte('created_at', startIso)
        .order('created_at', { ascending: false })
        .limit(5000),
    ]);

    if (attrRes.error) throw attrRes.error;
    if (usageRes.error) throw usageRes.error;
    if (eventsRes.error) throw eventsRes.error;

    const map = new Map<string, GuestJobSessionRow & { touchedJobs: boolean }>();

    const ensure = (actorKey: string): GuestJobSessionRow & { touchedJobs: boolean } => {
      let row = map.get(actorKey);
      if (!row) {
        row = {
          actor_key: actorKey,
          channel: 'direct',
          utm_source: null,
          utm_campaign: null,
          referrer_host: null,
          landing_path: '/',
          is_guest: actorKey.startsWith('anon:'),
          converted_signup: false,
          jobs_active_seconds: 0,
          total_active_seconds: 0,
          jobs_visits: 0,
          listings_opened: 0,
          auth_gates_hit: 0,
          last_job_company: null,
          last_job_title: null,
          last_seen_at: '',
          touchedJobs: false,
        };
        map.set(actorKey, row);
      }
      return row;
    };

    for (const a of attrRes.data || []) {
      const key = String(a.actor_key || '');
      if (!key) continue;
      const r = ensure(key);
      r.channel = String(a.channel || 'direct');
      r.utm_source = a.utm_source || null;
      r.utm_campaign = a.utm_campaign || null;
      r.referrer_host = a.referrer_host || null;
      r.landing_path = String(a.landing_path || '/');
      if (a.user_id) {
        r.converted_signup = true;
        r.is_guest = false;
      }
      if (r.landing_path.startsWith('/jobs')) {
        r.touchedJobs = true;
      }
      const ts = String(a.updated_at || a.first_seen_at || '');
      if (ts && (!r.last_seen_at || ts > r.last_seen_at)) {
        r.last_seen_at = ts;
      }
    }

    for (const u of usageRes.data || []) {
      const key = String(u.actor_key || '');
      if (!key) continue;
      const r = ensure(key);
      const sec = Math.max(0, Number(u.active_seconds) || 0);
      r.total_active_seconds += sec;
      if (u.is_authenticated || u.user_id) {
        r.is_guest = false;
        if (key.startsWith('anon:')) r.converted_signup = true;
      }
      if (u.module_id === 'jobs_board') {
        r.touchedJobs = true;
        r.jobs_active_seconds += sec;
        r.jobs_visits += Math.max(0, Number(u.visit_count) || 0);
      }
      const ts = String(u.updated_at || u.usage_date || '');
      if (ts && (!r.last_seen_at || ts > r.last_seen_at)) {
        r.last_seen_at = ts;
      }
    }

    for (const e of eventsRes.data || []) {
      const key = String(e.actor_key || '');
      if (!key) continue;
      const r = ensure(key);
      r.touchedJobs = true;
      if (e.user_id) {
        r.is_guest = false;
        if (key.startsWith('anon:')) r.converted_signup = true;
      }
      if (e.event_name === 'job_viewed') {
        r.listings_opened += 1;
        if (!r.last_job_title && e.metadata && typeof e.metadata === 'object') {
          const meta = e.metadata as Record<string, unknown>;
          r.last_job_company = meta.company ? String(meta.company) : null;
          r.last_job_title = meta.title ? String(meta.title) : null;
        }
      } else if (e.event_name === 'jobs_auth_gate_shown') {
        r.auth_gates_hit += 1;
      }
      const ts = String(e.created_at || '');
      if (ts && (!r.last_seen_at || ts > r.last_seen_at)) {
        r.last_seen_at = ts;
      }
    }

    const sessions = Array.from(map.values())
      .filter((s) => s.touchedJobs || s.channel === 'instagram')
      .map(({ touchedJobs: _ignored, ...rest }) => rest)
      .sort((a, b) => (b.last_seen_at || '').localeCompare(a.last_seen_at || ''));

    return {
      window_days: daysBack,
      sessions,
    };
  },
};
