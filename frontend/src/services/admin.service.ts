import { supabase } from '@/lib/supabase';
import { dataStore } from '@/services/dataStore';
import { auditService } from '@/services/audit.service';
import type { AdminDashboardStats } from '@/types/admin';
import type { AdminRetentionMetrics, AdminCommerceAnalytics, AdminDeepAnalytics } from '@/types/analytics';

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
};
