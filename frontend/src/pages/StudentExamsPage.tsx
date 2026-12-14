import { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  GraduationCap,
  Building2,
  Search,
  Clock,
  Award,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Calendar,
  TrendingUp,
  X,
  Sparkles,
  FileText,
  Layers,
  Check,
  RotateCcw,
  BookOpen,
  Filter,
  Eye,
  EyeOff,
  AlertCircle,
  BarChart3,
  Database,
  SlidersHorizontal,
  Lock,
  ExternalLink,
  User,
  Users,
  Hash,
  Briefcase,
  Share2,
  Globe,
  ChevronDown,
  ChevronUp,
  Code2,
  Cpu,
  Trash2,
} from 'lucide-react';
import LogoLoader from '@/components/LogoLoader';
import CompanyLogo from '@/components/CompanyLogo';
import GenerateMockExamModal from '@/components/mock-exams/GenerateMockExamModal';
import BlueprintInspectModal from '@/components/mock-exams/BlueprintInspectModal';
import StudentExamReviewModal from '@/components/mock-exams/StudentExamReviewModal';
import AdminBlueprintManager from '@/components/admin/AdminBlueprintManager';
import AdminQuestionBankPage from '@/pages/AdminQuestionBankPage';
import CreateMockExamModal from '@/components/tpo/CreateMockExamModal';
import ShareMockExamModal from '@/components/tpo/ShareMockExamModal';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { supabase } from '@/lib/supabase';
import { dataStore } from '@/services/dataStore';
import { companyService } from '@/services/company.service';
import { tpoService, isAttemptCompleted, getExamTimingStatus, canReviewSolutions, isStudentEligibleForExam } from '@/services/tpo.service';
import { mockExamSubscriptionService } from '@/services/mockExamSubscription.service';
import {
  mockExamBlueprintService,
  getBlueprintSectionDomain,
  BUILTIN_BLUEPRINTS,
  COMPANY_BLUEPRINT_META,
  type CompanyBlueprintCluster,
} from '@/services/mockExamBlueprint.service';
import { questionBankService, type TopicInventoryItem } from '@/services/questionBank.service';
import type { MockExam, MockExamTemplate, StudentExamAttempt } from '@/types/tpo';

type ExamFilterTab = 'ACTIVE' | 'COMPLETED' | 'UPCOMING' | 'ALL';

export default function StudentExamsPage() {
  const { user, isAdmin, isTpoAdmin } = useAuth();
  const { toast, confirmModal } = useToast();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();

  // Admin Tab State (URL synced)
  const initialAdminTab = searchParams.get('tab');
  const [adminActiveTab, setAdminActiveTab] = useState<'BLUEPRINTS' | 'QUESTION_BANK' | 'EXAMS'>(() => {
    if (initialAdminTab === 'bank' || initialAdminTab === 'question-bank') return 'QUESTION_BANK';
    if (initialAdminTab === 'exams') return 'EXAMS';
    return 'BLUEPRINTS';
  });
  const [previewAsStudent, setPreviewAsStudent] = useState<boolean>(false);

  const handleAdminTabChange = (tab: 'BLUEPRINTS' | 'QUESTION_BANK' | 'EXAMS') => {
    setAdminActiveTab(tab);
    const newParams = new URLSearchParams(searchParams);
    if (tab === 'BLUEPRINTS') newParams.set('tab', 'blueprints');
    else if (tab === 'QUESTION_BANK') newParams.set('tab', 'bank');
    else if (tab === 'EXAMS') newParams.set('tab', 'exams');
    setSearchParams(newParams, { replace: true });
  };

  // Keep adminActiveTab synced if searchParams change externally
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'bank' || tabParam === 'question-bank') {
      setAdminActiveTab('QUESTION_BANK');
    } else if (tabParam === 'exams') {
      setAdminActiveTab('EXAMS');
    } else if (tabParam === 'blueprints') {
      setAdminActiveTab('BLUEPRINTS');
    }
  }, [searchParams]);

  // Admin Data Queries (Cached & Instant)
  const { data: adminBlueprints = [], refetch: refetchBlueprints } = useQuery({
    queryKey: ['admin-blueprints'],
    queryFn: () => mockExamBlueprintService.getAllBlueprints(),
    enabled: !!isAdmin,
    staleTime: 30 * 1000,
  });

  const { data: topicInventory = [], refetch: refetchInventory } = useQuery<TopicInventoryItem[]>({
    queryKey: ['admin-topic-inventory'],
    queryFn: () => questionBankService.getTopicInventories(),
    enabled: !!isAdmin,
    staleTime: 30 * 1000,
  });

  const totalBankQuestions = useMemo(() => {
    return topicInventory.reduce((acc: number, t: TopicInventoryItem) => acc + t.count, 0);
  }, [topicInventory]);

  // Tab State
  const [activeTab, setActiveTab] = useState<ExamFilterTab>('ACTIVE');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState<string>('ALL');
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [modalInitialCompanySlug, setModalInitialCompanySlug] = useState<string | null>(null);
  const [companyMockSearch, setCompanyMockSearch] = useState('');
  const [companyClusterFilter, setCompanyClusterFilter] = useState<'ALL' | CompanyBlueprintCluster>('ALL');
  const [isCompanyPickerOpen, setIsCompanyPickerOpen] = useState<boolean>(false);
  const [showAllCompanyBlueprints, setShowAllCompanyBlueprints] = useState<boolean>(false);
  const [inspectingCompanyBp, setInspectingCompanyBp] = useState<{ slug: string; bp: MockExamTemplate } | null>(null);
  const [isCreatePublicModalOpen, setIsCreatePublicModalOpen] = useState(false);
  const [deletingExamId, setDeletingExamId] = useState<string | null>(null);

  // Company logos lookup for blueprint cards
  const { data: liveCompaniesList = [] } = useQuery({
    queryKey: ['live-companies'],
    queryFn: async () => {
      const res = await companyService.getCompanies(undefined, 0, 100);
      return res.content || [];
    },
    staleTime: 5 * 60 * 1000,
  });

  const companyLogoBySlug = useMemo(() => {
    const map = new Map<string, string>();
    liveCompaniesList.forEach(c => {
      if (c.slug && c.logoUrl) map.set(c.slug.toLowerCase(), c.logoUrl);
    });
    return map;
  }, [liveCompaniesList]);

  const clusterCounts = useMemo(() => {
    const counts: Record<'ALL' | CompanyBlueprintCluster, number> = {
      ALL: COMPANY_BLUEPRINT_META.length,
      IT_SERVICES: 0,
      PRODUCT_FAANG: 0,
      FINTECH_SAAS: 0,
      CORE_EMBEDDED: 0,
    };
    COMPANY_BLUEPRINT_META.forEach(m => {
      counts[m.cluster] += 1;
    });
    return counts;
  }, []);

  // Sync deep-link ?company=<slug> (e.g. from "Write Mock Test" on CompanyDetailPage)
  useEffect(() => {
    const companyParam = searchParams.get('company');
    if (companyParam && companyParam.trim()) {
      setModalInitialCompanySlug(companyParam.trim());
      setIsGenerateModalOpen(true);
    }
  }, [searchParams]);

  const companyCardsList = useMemo(() => {
    const bpById = new Map(BUILTIN_BLUEPRINTS.map(b => [b.id, b]));
    const q = companyMockSearch.trim().toLowerCase();
    return COMPANY_BLUEPRINT_META.map(meta => {
      const bp = bpById.get(meta.blueprintId);
      const qCount = bp ? bp.sections.reduce((acc, s) => acc + (Number(s.question_count) || 0), 0) : 0;
      return { meta, bp, qCount };
    }).filter(item => {
      if (!item.bp) return false;
      if (companyClusterFilter !== 'ALL' && item.meta.cluster !== companyClusterFilter) return false;
      if (!q) return true;
      return (
        item.meta.companyName.toLowerCase().includes(q) ||
        item.meta.slug.toLowerCase().includes(q) ||
        (item.bp.badge || '').toLowerCase().includes(q) ||
        item.bp.sections.some(s => s.name.toLowerCase().includes(q) || String(s.section_type || '').toLowerCase().includes(q))
      );
    });
  }, [companyMockSearch, companyClusterFilter]);
  const [selectedShareExam, setSelectedShareExam] = useState<MockExam | null>(null);
  const [isInstitutionalHeaderExpanded, setIsInstitutionalHeaderExpanded] = useState<boolean>(() => {
    try {
      return localStorage.getItem('prepunite_exam_header_expanded') === 'true';
    } catch {
      return false;
    }
  });
  const toggleInstitutionalHeader = () => {
    setIsInstitutionalHeaderExpanded(prev => {
      const next = !prev;
      try {
        localStorage.setItem('prepunite_exam_header_expanded', String(next));
      } catch {}
      return next;
    });
  };

  // Scorecard Modal State
  const [selectedScorecardExam, setSelectedScorecardExam] = useState<
    (MockExam & { attempt?: StudentExamAttempt | null }) | null
  >(null);
  const [reviewAttemptId, setReviewAttemptId] = useState<string | null>(null);
  const [reviewExamTitle, setReviewExamTitle] = useState<string>('');

  // User Mock Exam Subscription & Usage Quota
  const { data: usageInfo, refetch: refetchUsage } = useQuery({
    queryKey: ['student-mock-exam-quota', user?.email],
    queryFn: () => mockExamSubscriptionService.getMonthlyUsage(user?.email),
    enabled: !!user?.email,
    staleTime: 15 * 1000,
  });

  // 1. Fetch Campus Placement Mock Drives for Enrolled Student
  const {
    data: campusExamsData,
    isLoading: isExamsLoading,
    refetch: refetchExams,
  } = useQuery({
    queryKey: ['student-campus-mock-exams', user?.email, user?.collegeId, isAdmin || isTpoAdmin],
    queryFn: async () => {
      if (!user?.email) return { college: null, exams: [] };
      return await tpoService.getStudentMockExams(user.email, user?.collegeId, {
        bypassCohortFilter: isAdmin || isTpoAdmin,
      });
    },
    enabled: !!user?.email,
    staleTime: 0,
    refetchOnMount: 'always',
  });

  // 🚦 STUDENT COLLEGE REMOVAL WATCHDOG:
  // When a TPO deletes a student from a batch or removes the entire batch, AuthContext fires
  // 'prepunite-college-removed'. We listen here and immediately refetch campus exams and quota
  // so the campus section disappears in real-time without needing a manual page reload.
  useEffect(() => {
    const handleCollegeRemoved = () => {
      refetchUsage();
      refetchExams();
    };
    window.addEventListener('prepunite-college-removed', handleCollegeRemoved);
    return () => window.removeEventListener('prepunite-college-removed', handleCollegeRemoved);
  }, [refetchUsage, refetchExams]);

  const enrolledCollege = campusExamsData?.college;
  const campusExams = useMemo(() => campusExamsData?.exams || [], [campusExamsData]);

  // 2. Query Student's Enrollment Profile (department, cohort batch, roll number)
  const { data: studentRecord } = useQuery({
    queryKey: ['candidate-student-record-profile', user?.email, enrolledCollege?.id],
    queryFn: async () => {
      if (!user?.email) return null;
      return await tpoService.getStudentRecordForStudent(user.email, enrolledCollege?.id);
    },
    enabled: !!user?.email,
    staleTime: 60 * 1000,
  });

  // Always preserve the logged-in user's email for self-practice exam ownership checks
  // even when they do not have an enrolled college tpo_students record (e.g., individual Pro Pass).
  const effectiveStudentProfile = useMemo(
    () =>
      studentRecord
        ? { ...studentRecord, email: studentRecord.email || user?.email || undefined }
        : user?.email
        ? { email: user.email }
        : null,
    [studentRecord, user?.email]
  );

  // 3. User Subscription Status (Campus Pro Pass vs Free)
  const { data: subData } = useQuery({
    queryKey: ['user-subscription-info', user?.email],
    queryFn: async () => {
      if (!user?.email) return null;
      const cleanEmail = user.email.trim().toLowerCase();

      // Check Campus Pass live against Supabase
      const entitlement = await tpoService.verifyStudentEntitlementLive(cleanEmail);
      if (entitlement && entitlement.isEntitled) {
        return {
          isPro: true,
          planName: 'Campus Pro Pass',
          expiresAt: entitlement.expiresAt,
          collegeId: entitlement.collegeId,
        };
      }

      try {
        const { data } = await supabase
          .from('user_subscriptions')
          .select('*')
          .eq('user_email', cleanEmail)
          .eq('status', 'ACTIVE')
          .gt('expires_at', new Date().toISOString())
          .order('expires_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (data) {
          return { isPro: true, planName: data.plan_name || 'MockFolder Pro Pass', expiresAt: data.expires_at };
        }
      } catch {}

      return { isPro: false, planName: 'Free Tier' };
    },
    enabled: !!user?.email,
  });

  const isUserPro = subData?.isPro ?? false;

  // 4. Categorize Exams
  const completedExams = useMemo(() => {
    return campusExams.filter(
      e => isAttemptCompleted(e.attempt) || getExamTimingStatus(e) === 'CONCLUDED'
    );
  }, [campusExams]);

  const upcomingExams = useMemo(() => {
    return campusExams.filter(e => {
      if (isAttemptCompleted(e.attempt)) return false;
      return getExamTimingStatus(e) === 'UPCOMING';
    });
  }, [campusExams]);

  const activeExams = useMemo(() => {
    return campusExams.filter(e => {
      if (isAttemptCompleted(e.attempt)) return false;
      return getExamTimingStatus(e) === 'LIVE';
    });
  }, [campusExams]);

  const inProgressExams = useMemo(() => {
    return campusExams.filter(
      e => e.attempt && e.attempt.status === 'IN_PROGRESS' && getExamTimingStatus(e) === 'LIVE'
    );
  }, [campusExams]);

  // Overall Score Calculation
  const avgCampusScore = useMemo(() => {
    const scoredAttempts = campusExams
      .map(e => e.attempt)
      .filter((a): a is StudentExamAttempt => !!a && isAttemptCompleted(a) && typeof a.percentage === 'number' && !isNaN(a.percentage));
    if (scoredAttempts.length === 0) return null;
    const sum = scoredAttempts.reduce((acc, a) => acc + (a.percentage || 0), 0);
    return Math.round(sum / scoredAttempts.length);
  }, [campusExams]);

  // Unique Companies for Filter Chips
  const availableCompanies = useMemo(() => {
    const set = new Set<string>();
    campusExams.forEach(e => {
      if (e.target_company) set.add(e.target_company);
    });
    return Array.from(set).sort();
  }, [campusExams]);

  // Filtered List based on Current Tab, Search, and Company Filter
  const displayedExams = useMemo(() => {
    let list: Array<MockExam & { attempt?: StudentExamAttempt | null }> = [];

    switch (activeTab) {
      case 'ACTIVE':
        list = activeExams;
        break;
      case 'COMPLETED':
        list = completedExams;
        break;
      case 'UPCOMING':
        list = upcomingExams;
        break;
      case 'ALL':
      default:
        list = campusExams;
        break;
    }

    if (selectedCompanyFilter !== 'ALL') {
      list = list.filter(e => e.target_company.toLowerCase() === selectedCompanyFilter.toLowerCase());
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        e =>
          e.title.toLowerCase().includes(q) ||
          e.target_company.toLowerCase().includes(q) ||
          (e.description && e.description.toLowerCase().includes(q))
      );
    }

    // For regular students, strictly hide exams restricted to other batches/streams unless they already completed it
    if (!isAdmin && !isTpoAdmin) {
      list = list.filter(e => {
        if (e.attempt && isAttemptCompleted(e.attempt)) return true;
        return isStudentEligibleForExam(e, effectiveStudentProfile, {
          isSuperAdmin: false,
          isCollegeTpo: false,
          hasAttempt: Boolean(e.attempt),
        });
      });
    }

    return list;
  }, [activeTab, activeExams, completedExams, upcomingExams, campusExams, selectedCompanyFilter, searchQuery, isAdmin, isTpoAdmin, effectiveStudentProfile]);

  const renderStudentExamsContent = () => (
    <div className="space-y-8 animate-fadeIn">
      {/* ── Tier 1: Page Header & Pass Status ── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-300 dark:border-[#17181F]">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-display font-black text-[#121417] dark:text-white tracking-tight">
              Placement Mock Drives
            </h1>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-[#FD4A32]/10 text-[#FD4A32] border border-[#FD4A32]/20">
              {campusExams.length}
            </span>
          </div>
          <p className="text-xs text-[#868E96] dark:text-[#A1A1AA] font-sans mt-0.5">
            Standardized campus recruitment tests, company-specific mock papers, and proctored CRT assessments
          </p>
        </div>

        {/* Action / Pro Pass Status */}
        <div className="flex items-center gap-2.5 flex-wrap lg:flex-nowrap shrink-0">
          {isUserPro ? (
            <div className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center gap-2 text-xs font-bold shadow-2xs whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>
                Campus Pro Pass Active
                {subData?.expiresAt
                  ? ` · ${Math.max(0, Math.ceil((new Date(subData.expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))}d left`
                  : ''}
              </span>
            </div>
          ) : (
            <Link
              to="/pricing"
              className="px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 flex items-center gap-2 text-xs font-bold hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors shadow-2xs whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>Upgrade Pass</span>
            </Link>
          )}

          {usageInfo && usageInfo.limit > 0 && (
            <div className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#191a1e] border border-slate-300 dark:border-[#27292e] text-slate-700 dark:text-slate-200 text-xs font-mono font-bold shadow-2xs whitespace-nowrap">
              {usageInfo.remaining} of {usageInfo.limit} remaining
            </div>
          )}

          {isAdmin && (
            <button
              onClick={() => setIsCreatePublicModalOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-[#121417] dark:bg-white text-white dark:text-black text-xs font-display font-bold uppercase tracking-wider shadow-xs transition-all cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap"
              title="Commission an open national mock assessment"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Create Open Mock Exam</span>
            </button>
          )}

          <button
            onClick={() => setIsGenerateModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg bg-[#FD4A32] hover:bg-[#E0351D] text-white text-xs font-display font-bold uppercase tracking-wider shadow-xs transition-all cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Blueprint Exam</span>
          </button>
        </div>
      </div>

      {/* ── INSTITUTIONAL ENROLLMENT & KPI INTELLIGENCE CARD ── */}
      {enrolledCollege && (
        <div className="rounded-3xl p-6 sm:p-7 border border-[#FD4A32]/30 dark:border-[#FD4A32]/25 bg-gradient-to-br from-orange-50/50 via-white to-orange-50/15 dark:from-[#1a1311] dark:via-[#141517] dark:to-[#121316] shadow-sm relative overflow-hidden space-y-6">
          {/* Compact Collapsible Header Row */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FD4A32] to-[#FF6B4A] text-white flex items-center justify-center font-bold shadow-sm shadow-[#FD4A32]/20 shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FD4A32] text-white">
                    <ShieldCheck className="w-3 h-3" />
                    Authorized Portal
                  </span>
                  {enrolledCollege.code && (
                    <span className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-gray-100 dark:bg-[#202226] text-gray-700 dark:text-gray-300 border border-gray-200/60 dark:border-white/10">
                      {enrolledCollege.code}
                    </span>
                  )}
                  <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white tracking-tight truncate">
                    {enrolledCollege.name}
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 flex-wrap">
                  <span className="font-semibold text-gray-700 dark:text-gray-300">
                    {user?.name || user?.email?.split('@')[0]}
                  </span>
                  <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800">
                    Enrolled
                  </span>
                  {studentRecord?.roll_number && (
                    <>
                      <span>&bull;</span>
                      <span className="font-mono font-semibold text-gray-700 dark:text-gray-300">{studentRecord.roll_number}</span>
                    </>
                  )}
                  <span>&bull;</span>
                  <span>{studentRecord?.department || 'Engineering'}</span>
                  <span>&bull;</span>
                  <span>
                    {studentRecord?.batch_name || 'Class'} {studentRecord?.batch_year ? `'${String(studentRecord.batch_year).slice(-2)}` : ''}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Inline Summary Pills (when collapsed) + Collapse Toggle */}
            <div className="flex items-center gap-2 flex-wrap lg:shrink-0">
              {!isInstitutionalHeaderExpanded && (
                <div className="flex items-center gap-1.5 flex-wrap text-[11px] font-semibold">
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#18191c] border border-orange-200 dark:border-[#2a2220] text-gray-700 dark:text-gray-200 shadow-2xs">
                    <strong className="font-bold">{campusExams.length}</strong> Drives
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#18191c] border border-orange-200 dark:border-[#2a2220] text-[#FD4A32] shadow-2xs">
                    <strong className="font-bold">{activeExams.length}</strong> Active
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#18191c] border border-orange-200 dark:border-[#2a2220] text-emerald-600 dark:text-emerald-400 shadow-2xs">
                    <strong className="font-bold">{completedExams.length}/{campusExams.length}</strong> Done
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#18191c] border border-orange-200 dark:border-[#2a2220] text-blue-600 dark:text-blue-400 shadow-2xs">
                    {avgCampusScore !== null ? (
                      <>
                        <strong className="font-bold">{avgCampusScore}%</strong> Avg
                      </>
                    ) : (
                      'Pending'
                    )}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={toggleInstitutionalHeader}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#1a1b20] hover:bg-orange-50 dark:hover:bg-[#23242b] border border-orange-300/80 dark:border-[#2e2c32] text-[11px] font-semibold text-gray-700 dark:text-gray-300 transition-colors cursor-pointer shadow-2xs"
                title={isInstitutionalHeaderExpanded ? 'Collapse summary' : 'Expand placement summary'}
              >
                <span>{isInstitutionalHeaderExpanded ? 'Hide Details' : 'Summary'}</span>
                {isInstitutionalHeaderExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Collapsible 4 Performance KPI Cards (compact typography) */}
          {isInstitutionalHeaderExpanded && (
            <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-orange-200/80 dark:border-[#282525]">
              <div className="p-3 rounded-xl bg-white dark:bg-[#18191c]/85 border border-orange-200 dark:border-[#2a2220] shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Assigned Drives
                  </span>
                  <GraduationCap className="w-3.5 h-3.5 text-[#FD4A32]" />
                </div>
                <div className="text-lg font-bold text-gray-900 dark:text-white mt-0.5">
                  {campusExams.length}
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400">
                  Total college exams
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-[#18191c]/85 border border-orange-200 dark:border-[#2a2220] shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Active &amp; Ongoing
                  </span>
                  <Clock className="w-3.5 h-3.5 text-[#FD4A32]" />
                </div>
                <div className="text-lg font-bold text-[#FD4A32] mt-0.5 flex items-center gap-2">
                  <span>{activeExams.length}</span>
                  {inProgressExams.length > 0 && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      {inProgressExams.length} In Progress
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400">
                  Available to attempt now
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-[#18191c]/85 border border-orange-200 dark:border-[#2a2220] shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Completed Drives
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                </div>
                <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {completedExams.length}
                  <span className="text-xs font-medium text-gray-400 ml-1">/ {campusExams.length}</span>
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400">
                  Evaluated submissions
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white dark:bg-[#18191c]/85 border border-orange-200 dark:border-[#2a2220] shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    Placement Readiness
                  </span>
                  <Award className="w-3.5 h-3.5 text-blue-500" />
                </div>
                <div className="mt-0.5 flex items-center gap-1.5">
                  {avgCampusScore !== null ? (
                    avgCampusScore >= 70 ? (
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                        Day-1 Ready ({avgCampusScore}%)
                      </span>
                    ) : avgCampusScore >= 50 ? (
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 dark:text-blue-400">
                        Near Ready ({avgCampusScore}%)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-rose-600 dark:text-rose-400">
                        Remedial ({avgCampusScore}%)
                      </span>
                    )
                  ) : (
                    <span className="text-sm font-semibold text-gray-400">Pending Attempt</span>
                  )}
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400">
                  {avgCampusScore !== null ? 'Based on verified drives' : 'Take first mock test to calibrate'}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── WRITE MOCK BY COMPANY (BLUEPRINT CATALOG) ── */}
      <div className="rounded-2xl border border-slate-300 dark:border-[#24262c] bg-white dark:bg-[#131417] p-5 shadow-sm space-y-5">
        <button
          type="button"
          onClick={() => setIsCompanyPickerOpen(prev => !prev)}
          aria-expanded={isCompanyPickerOpen}
          className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer group focus:outline-hidden"
        >
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FD4A32]/10 text-[#FD4A32] text-[10px] font-display font-bold uppercase tracking-wider">
              <Layers className="w-3 h-3" />
              <span>{COMPANY_BLUEPRINT_META.length} Official Company Blueprints</span>
            </div>
            <h2 className="text-base sm:text-lg font-display font-black text-gray-900 dark:text-white flex items-center gap-2">
              <span>Write Mock by Company</span>
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Select any target company to inspect its exact rounds or generate a timed mock matching its official test blueprint.
            </p>
          </div>
          <span className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-[#27292e] bg-slate-50 group-hover:bg-slate-100 dark:bg-transparent dark:group-hover:bg-[#1c1d22] text-xs font-bold text-gray-700 dark:text-gray-300 transition-colors shrink-0 shadow-2xs">
            <span>{isCompanyPickerOpen ? 'Collapse Catalog' : `Browse ${COMPANY_BLUEPRINT_META.length} Blueprints`}</span>
            {isCompanyPickerOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </span>
        </button>

        {isCompanyPickerOpen && (
          <div className="space-y-4 pt-1 border-t border-slate-200 dark:border-[#22242a]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-3">
              <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
                {(
                  [
                    { id: 'ALL', label: `All (${clusterCounts.ALL})` },
                    { id: 'IT_SERVICES', label: `IT Services (${clusterCounts.IT_SERVICES})` },
                    { id: 'PRODUCT_FAANG', label: `Product & FAANG (${clusterCounts.PRODUCT_FAANG})` },
                    { id: 'FINTECH_SAAS', label: `FinTech & SaaS (${clusterCounts.FINTECH_SAAS})` },
                    { id: 'CORE_EMBEDDED', label: `Core & Embedded (${clusterCounts.CORE_EMBEDDED})` },
                  ] as const
                ).map(pill => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => {
                      setCompanyClusterFilter(pill.id);
                      setShowAllCompanyBlueprints(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-colors cursor-pointer ${
                      companyClusterFilter === pill.id
                        ? 'bg-[#FD4A32] text-white shadow-xs shadow-[#FD4A32]/20'
                        : 'bg-slate-100 dark:bg-[#1c1d22] text-gray-700 dark:text-gray-300 border border-slate-300/80 dark:border-[#27292e] hover:bg-slate-200/80 dark:hover:bg-[#25272d]'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
              <div className="relative w-full lg:w-72">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={companyMockSearch}
                  onChange={e => setCompanyMockSearch(e.target.value)}
                  placeholder="Search company or skill (SQL, Coding, Essay)..."
                  className="w-full pl-8 pr-8 py-2 rounded-xl border border-slate-300 dark:border-[#24262c] bg-[#F8FAFC] dark:bg-[#0e0f12] text-xs text-gray-900 dark:text-white placeholder-gray-500 shadow-2xs focus:outline-hidden focus:border-[#FD4A32]"
                />
                {companyMockSearch && (
                  <button
                    type="button"
                    onClick={() => setCompanyMockSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {companyCardsList.length === 0 ? (
              <div className="py-10 text-center text-xs text-gray-500 rounded-xl border border-dashed border-slate-300 dark:border-[#27292e]">
                No company blueprints match "{companyMockSearch}".
              </div>
            ) : (
              <>
                {(() => {
                  const isFiltering = companyClusterFilter !== 'ALL' || companyMockSearch.trim().length > 0;
                  const visibleCards =
                    isFiltering || showAllCompanyBlueprints
                      ? companyCardsList
                      : companyCardsList.slice(0, 9);

                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {visibleCards.map(({ meta, bp, qCount }) => {
                        if (!bp) return null;
                        const hasCoding = bp.sections.some(s => getBlueprintSectionDomain(s) === 'CODING');
                        const hasSql = bp.sections.some(s => getBlueprintSectionDomain(s) === 'SQL');
                        const hasEssay = bp.sections.some(s => getBlueprintSectionDomain(s) === 'ESSAY');
                        const hasTechnicalMcq = bp.sections.some(s => getBlueprintSectionDomain(s) === 'TECHNICAL_MCQ');

                        return (
                          <div
                            key={meta.slug}
                            className="p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#17181c] border border-slate-300 dark:border-[#27292e] shadow-xs hover:border-[#FD4A32]/60 hover:bg-white dark:hover:bg-[#17181c] hover:shadow-md transition-all flex flex-col justify-between gap-4"
                          >
                            <div className="space-y-3">
                              {/* Top Identity & Domain Badges */}
                              <div className="flex items-start gap-3">
                                <CompanyLogo
                                  logoUrl={companyLogoBySlug.get(meta.slug)}
                                  companyName={meta.companyName}
                                  size="sm"
                                />
                                <div className="min-w-0 flex-1 space-y-1">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white truncate">
                                      {meta.companyName}
                                    </h3>
                                    {bp.badge && (
                                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#FD4A32]/10 text-[#FD4A32]">
                                        {bp.badge}
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-1 flex-wrap">
                                    {hasTechnicalMcq && (
                                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-500 inline-flex items-center gap-1">
                                        <Cpu className="w-2.5 h-2.5" /> Tech MCQs
                                      </span>
                                    )}
                                    {hasCoding && (
                                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 inline-flex items-center gap-1">
                                        <Code2 className="w-2.5 h-2.5" /> Coding
                                      </span>
                                    )}
                                    {hasSql && (
                                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 inline-flex items-center gap-1">
                                        <Database className="w-2.5 h-2.5" /> SQL
                                      </span>
                                    )}
                                    {hasEssay && (
                                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 inline-flex items-center gap-1">
                                        <BookOpen className="w-2.5 h-2.5" /> Essay
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
                                {bp.description || 'Official multi-section campus assessment blueprint.'}
                              </p>

                              {/* Section Breakdown Chips */}
                              <div className="space-y-1.5 pt-2.5 border-t border-slate-200 dark:border-[#24262c]">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                  Sections ({bp.sections.length})
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {bp.sections.map((sec, sIdx) => {
                                    const d = getBlueprintSectionDomain(sec);
                                    const isCoding = d === 'CODING' || d === 'SQL';
                                    const isEssay = d === 'ESSAY';
                                    const isTechnical = d === 'TECHNICAL_MCQ';
                                    return (
                                      <span
                                        key={sIdx}
                                        className={`text-[10px] font-medium px-2 py-0.5 rounded-md border inline-flex items-center gap-1 ${
                                          isCoding
                                            ? 'bg-blue-50 dark:bg-blue-500/5 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-500/20'
                                            : isEssay
                                            ? 'bg-indigo-50 dark:bg-indigo-500/5 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/20'
                                            : isTechnical
                                            ? 'bg-violet-50 dark:bg-violet-500/5 text-violet-700 dark:text-violet-400 border-violet-200 dark:border-violet-500/20'
                                            : 'bg-white dark:bg-[#1c1d22] text-gray-700 dark:text-gray-300 border-slate-300 dark:border-[#2c2f38]'
                                        }`}
                                      >
                                        {isCoding ? (
                                          <Code2 className="w-2.5 h-2.5 shrink-0" />
                                        ) : isTechnical ? (
                                          <Cpu className="w-2.5 h-2.5 shrink-0" />
                                        ) : (
                                          <BookOpen className="w-2.5 h-2.5 shrink-0" />
                                        )}
                                        <span>
                                          {sec.name.split(':')[0].substring(0, 18)} ({sec.question_count} Qs)
                                        </span>
                                      </span>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>

                            {/* Footer Metrics & Actions */}
                            <div className="pt-3 border-t border-slate-200 dark:border-[#24262c] flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5 text-[11px] font-mono text-gray-600 dark:text-gray-400">
                                <span className="flex items-center gap-1 font-bold text-[#FD4A32]">
                                  <Clock className="w-3 h-3" />
                                  {bp.duration_minutes}m
                                </span>
                                <span>{qCount} Qs</span>
                                <span>Pass {bp.passing_percentage}%</span>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => setInspectingCompanyBp({ slug: meta.slug, bp })}
                                  title="Inspect Pattern Breakdown"
                                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#202228] border border-slate-300 dark:border-[#2c2f38] hover:border-slate-400 hover:bg-slate-50 dark:hover:bg-[#3c404a] text-gray-700 dark:text-gray-200 text-xs font-semibold transition-colors inline-flex items-center gap-1 cursor-pointer shadow-2xs"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>Inspect</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setModalInitialCompanySlug(meta.slug);
                                    setIsGenerateModalOpen(true);
                                  }}
                                  className="px-3 py-1.5 rounded-lg bg-[#FD4A32] hover:bg-[#e03e28] text-white text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer shadow-xs"
                                >
                                  <span>Write Mock</span>
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}

                {companyClusterFilter === 'ALL' &&
                  !companyMockSearch.trim() &&
                  companyCardsList.length > 9 && (
                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={() => setShowAllCompanyBlueprints(prev => !prev)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-[#27292e] bg-slate-50 dark:bg-[#17181c] hover:bg-slate-100 hover:border-[#FD4A32]/60 text-xs font-bold text-gray-700 dark:text-gray-200 transition-colors cursor-pointer shadow-xs"
                      >
                        <span>
                          {showAllCompanyBlueprints
                            ? 'Show Fewer Companies'
                            : `Show All ${companyCardsList.length} Company Blueprints`}
                        </span>
                        {showAllCompanyBlueprints ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  )}
              </>
            )}
          </div>
        )}
      </div>

      {/* ── FILTER & TABS BAR ── */}
      <div className="space-y-4">
        {/* Navigation Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-300 dark:border-[#242424] pb-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 custom-scrollbar">
            <button
              onClick={() => setActiveTab('ACTIVE')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'ACTIVE'
                  ? 'bg-[#FD4A32] text-white shadow-sm shadow-[#FD4A32]/25'
                  : 'bg-slate-100 dark:bg-[#18191c] border border-slate-300/80 dark:border-[#27292e] text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-[#202226]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Active Assessments</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  activeTab === 'ACTIVE' ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-[#27292e] text-gray-700 dark:text-gray-300'
                }`}
              >
                {activeExams.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('COMPLETED')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'COMPLETED'
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/25'
                  : 'bg-slate-100 dark:bg-[#18191c] border border-slate-300/80 dark:border-[#27292e] text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-[#202226]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Completed & Scorecards</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  activeTab === 'COMPLETED' ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-[#27292e] text-gray-700 dark:text-gray-300'
                }`}
              >
                {completedExams.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('UPCOMING')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'UPCOMING'
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/25'
                  : 'bg-slate-100 dark:bg-[#18191c] border border-slate-300/80 dark:border-[#27292e] text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-[#202226]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Upcoming Scheduled</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  activeTab === 'UPCOMING' ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-[#27292e] text-gray-700 dark:text-gray-300'
                }`}
              >
                {upcomingExams.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('ALL')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'ALL'
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-black shadow-sm'
                  : 'bg-slate-100 dark:bg-[#18191c] border border-slate-300/80 dark:border-[#27292e] text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-[#202226]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>All Drives</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  activeTab === 'ALL' ? 'bg-white/20 dark:bg-black/20' : 'bg-gray-200 dark:bg-[#27292e] text-gray-700 dark:text-gray-300'
                }`}
              >
                {campusExams.length}
              </span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search assessment or company..."
              className="w-full pl-9 pr-8 py-1.5 rounded-lg border border-slate-300 dark:border-[#17181F] bg-white dark:bg-[#0D0E12] text-xs text-[#121417] dark:text-white placeholder-[#868E96] dark:placeholder-[#71717A] shadow-2xs focus:outline-none focus:border-[#FD4A32] dark:focus:border-[#FD4A32]/60 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Company Quick Filter Chips */}
        {availableCompanies.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar text-xs">
            <span className="text-gray-400 font-bold uppercase text-[10px] flex items-center gap-1 shrink-0">
              <Filter className="w-3 h-3" /> Company:
            </span>
            <button
              onClick={() => setSelectedCompanyFilter('ALL')}
              className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors shrink-0 cursor-pointer ${
                selectedCompanyFilter === 'ALL'
                  ? 'bg-[#FD4A32]/10 text-[#FD4A32] border border-[#FD4A32]/30'
                  : 'bg-slate-100 dark:bg-[#1c1d22] border border-slate-300/80 dark:border-[#27292e] text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              All Companies
            </button>
            {availableCompanies.map(comp => (
              <button
                key={comp}
                onClick={() => setSelectedCompanyFilter(comp)}
                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors shrink-0 cursor-pointer ${
                  selectedCompanyFilter.toLowerCase() === comp.toLowerCase()
                    ? 'bg-[#FD4A32]/10 text-[#FD4A32] border border-[#FD4A32]/30'
                    : 'bg-slate-100 dark:bg-[#1c1d22] border border-slate-300/80 dark:border-[#27292e] text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {comp}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── EXAMS GRID / EMPTY STATE ── */}
      {isExamsLoading ? (
        <div className="py-24 flex items-center justify-center">
          <LogoLoader size="md" />
        </div>
      ) : displayedExams.length === 0 ? (
        <div className="py-16 px-4 text-center rounded-2xl bg-[#F8FAFC] dark:bg-[#141517] border border-slate-300 dark:border-[#27292e] shadow-xs space-y-3 max-w-2xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-950/40 text-[#FD4A32] flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-gray-900 dark:text-white">
            {activeTab === 'ACTIVE'
              ? 'No Active Mock Drives Right Now'
              : activeTab === 'COMPLETED'
              ? 'No Completed Assessments Found'
              : activeTab === 'UPCOMING'
              ? 'No Upcoming Drives Scheduled'
              : 'No Mock Exams Found'}
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            {activeTab === 'ACTIVE'
              ? 'Great job! You have submitted all assigned drives, or your placement cell is preparing upcoming assessment schedules.'
              : activeTab === 'COMPLETED'
              ? 'Once you complete and submit an active mock drive, your performance scorecard and accuracy analytics will appear here.'
              : 'Keep practicing aptitude modules and company pattern blueprints while your college adds new recruitment rounds.'}
          </p>
          <div className="pt-2 flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={() => setIsGenerateModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#FD4A32] text-white text-xs font-bold hover:bg-[#e03f29] transition-colors flex items-center gap-1.5 shadow-md shadow-[#FD4A32]/25 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Generate Blueprint Mock Exam</span>
            </button>
            <Link
              to="/companies"
              className="px-4 py-2 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-black text-xs font-bold hover:opacity-90 transition-opacity"
            >
              Browse Company Blueprints
            </Link>
            <Link
              to="/questions"
              className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-[#202226] text-gray-800 dark:text-gray-200 text-xs font-bold hover:bg-gray-200 dark:hover:bg-[#282a30] transition-colors"
            >
              Practice OA Papers
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedExams.map(exam => {
            const attempt = exam.attempt;
            const isFinished = isAttemptCompleted(attempt);
            const timingStatus = getExamTimingStatus(exam);
            const isInProgressRaw = attempt && attempt.status === 'IN_PROGRESS' && timingStatus === 'LIVE';
            const personalDeadlineMs = attempt?.server_deadline_at
              ? new Date(attempt.server_deadline_at).getTime()
              : (attempt?.responses as any)?.__server_meta?.server_deadline_at
              ? new Date((attempt?.responses as any).__server_meta.server_deadline_at).getTime()
              : attempt?.started_at
              ? new Date(attempt.started_at).getTime() + (exam.duration_minutes || 90) * 60 * 1000
              : null;
            const isPersonalSessionExpired = Boolean(
              isInProgressRaw && personalDeadlineMs && Number.isFinite(personalDeadlineMs) && Date.now() >= personalDeadlineMs
            );
            const isInProgress = Boolean(isInProgressRaw && !isPersonalSessionExpired);
            const isMalpractice = attempt && attempt.status === 'TERMINATED_MALPRACTICE';
            const isUpcoming = !isFinished && timingStatus === 'UPCOMING';
            const isConcluded = !isFinished && timingStatus === 'CONCLUDED';
            const isLive = !isFinished && timingStatus === 'LIVE';

            const targetDepts = exam.target_departments?.length
              ? exam.target_departments.join(', ')
              : 'All Branches';

            const isPassed =
              isFinished &&
              !isMalpractice &&
              !!attempt &&
              (attempt.passed ?? (attempt.percentage >= (exam.passing_percentage || 50)));

            const isPublicAdminExam = exam.college_id === 'PUBLIC' || exam.college_id === 'OPEN';
            const isStudentPracticeExam = exam.college_id === 'SELF' || exam.college_id === 'INDIVIDUAL';
            const isCollegeTpoExam = !isPublicAdminExam && !isStudentPracticeExam;

            const isEligible = isStudentEligibleForExam(exam, effectiveStudentProfile, {
              isSuperAdmin: isAdmin,
              isCollegeTpo: isTpoAdmin,
              hasAttempt: Boolean(exam.attempt),
            });
            const isRestrictedForStudent = !isEligible;
            const isCampusPassInactive = Boolean(
              isCollegeTpoExam &&
              !isAdmin &&
              !isTpoAdmin &&
              enrolledCollege &&
              enrolledCollege.isPassActive === false
            );

            const targetBatchLabel = exam.target_batches?.length && !exam.target_batches.some(b => b.toUpperCase() === 'ALL')
              ? exam.target_batches.join(', ')
              : null;
            const cohortRestrictionLabel = targetBatchLabel || targetDepts;

            const isDeptsAll = !exam.target_departments || exam.target_departments.length === 0 || exam.target_departments.some(d => d.toUpperCase() === 'ALL');
            const isBatchesAll = !exam.target_batches || exam.target_batches.length === 0 || exam.target_batches.some(b => b.toUpperCase() === 'ALL');
            const isOpenToAll = isDeptsAll && isBatchesAll;

            // Resolve company branding from dataStore
            const cleanComp = (exam.target_company || '').trim().toLowerCase();
            const matchedComp = dataStore.getCompanies().find(
              c =>
                (c.slug && c.slug.toLowerCase() === cleanComp) ||
                (c.name && c.name.toLowerCase() === cleanComp) ||
                (c.name && cleanComp.includes(c.name.toLowerCase())) ||
                (c.slug && cleanComp.includes(c.slug.toLowerCase()))
            );
            const companyLogo = matchedComp?.logoUrl;
            const companyIndustry = matchedComp?.industry || 'Campus Recruitment Drive';

            return (
              <div
                key={exam.id}
                className="bg-white dark:bg-[#141517] rounded-3xl border border-slate-300 dark:border-[#27292e] p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-[#FD4A32]/55 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Subtle top-right ambient glow on hover */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-[#FD4A32]/5 group-hover:bg-[#FD4A32]/10 blur-2xl rounded-full pointer-events-none transition-all duration-300" />

                <div className="space-y-4 relative z-10">
                  {/* Company Hero Header & Status Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {companyLogo ? (
                        <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[#1a1b1f] border border-slate-300 dark:border-[#2a2c33] p-1.5 shadow-2xs flex items-center justify-center shrink-0">
                          <img
                            src={companyLogo}
                            alt={exam.target_company}
                            className="w-full h-full object-contain rounded-xl"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FD4A32] to-[#FF7A59] text-white flex items-center justify-center font-black text-sm tracking-wider shadow-md shadow-[#FD4A32]/20 shrink-0">
                          {(exam.target_company || 'EX').slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-black text-xs uppercase tracking-wider text-[#FD4A32] truncate">
                            {exam.target_company}
                          </span>
                          {isPublicAdminExam ? (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800 flex items-center gap-1">
                              <Globe className="w-2.5 h-2.5" />
                              Open National
                            </span>
                          ) : !isStudentPracticeExam ? (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-gray-100 dark:bg-[#202228] text-gray-600 dark:text-gray-400 border border-gray-200/50 dark:border-white/5 flex items-center gap-1">
                              <Building2 className="w-2.5 h-2.5" />
                              Campus Drive
                            </span>
                          ) : null}
                        </div>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate mt-0.5">
                          {isPublicAdminExam ? 'Open National Mock Challenge' : isStudentPracticeExam ? 'Private Student Blueprint Practice' : companyIndustry}
                        </p>
                      </div>
                    </div>

                    {/* Status Pill + Admin Delete */}
                    <div className="shrink-0 flex items-center gap-1.5">
                      {isAdmin && !previewAsStudent && isPublicAdminExam && (
                        <button
                          type="button"
                          disabled={deletingExamId === exam.id}
                          onClick={async () => {
                            const ok = await confirmModal({
                              title: 'Delete Nationwide Exam',
                              message: `Permanently delete "${exam.title}" and all associated student attempts and scorecards? This action cannot be undone.`,
                              confirmText: 'Delete Exam',
                              isDanger: true,
                            });
                            if (!ok) return;
                            setDeletingExamId(exam.id);
                            try {
                              const deleted = await tpoService.deleteMockExam(exam.id, exam.college_id);
                              if (deleted) {
                                toast.success(`Deleted "${exam.title}".`);
                                queryClient.invalidateQueries({ queryKey: ['student-campus-mock-exams'] });
                                queryClient.invalidateQueries({ queryKey: ['dashboard-campus-mock-exams'] });
                                queryClient.invalidateQueries({ queryKey: ['tpo-mock-exams'] });
                                refetchExams();
                              } else {
                                toast.error('Could not delete exam. Please try again.');
                              }
                            } catch (err: any) {
                              toast.error(err?.message || 'Failed to delete exam.');
                            } finally {
                              setDeletingExamId(null);
                            }
                          }}
                          className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50/80 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors cursor-pointer disabled:opacity-50"
                          title="Delete Open National Exam (Super Admin)"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {isMalpractice ? (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 border border-rose-200 dark:border-rose-800 flex items-center gap-1 shadow-2xs">
                          <ShieldAlert className="w-3 h-3 text-rose-500" />
                          <span>Terminated ({attempt?.tab_switch_count || 3} Violations)</span>
                        </span>
                      ) : isFinished ? (
                        <span
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1.5 shadow-2xs ${
                            isPassed
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                              : 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                          }`}
                        >
                          {isPassed ? (
                            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <XCircle className="w-3 h-3 text-rose-500" />
                          )}
                          <span>
                            {isPassed ? 'Passed' : 'Completed'} ({attempt?.percentage || 0}%)
                          </span>
                        </span>
                      ) : isCampusPassInactive ? (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 border border-rose-200 dark:border-rose-800 flex items-center gap-1.5 shadow-2xs">
                          <Lock className="w-3 h-3 text-rose-500" />
                          <span>Pass Inactive</span>
                        </span>
                      ) : isPersonalSessionExpired ? (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 border border-rose-200 dark:border-rose-800 flex items-center gap-1.5 shadow-2xs">
                          <Clock className="w-3 h-3 text-rose-500" />
                          <span>Time Expired</span>
                        </span>
                      ) : isInProgress ? (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1.5 animate-pulse shadow-2xs">
                          <Clock className="w-3 h-3 text-amber-500" />
                          <span>In Progress</span>
                        </span>
                      ) : isUpcoming ? (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 border border-blue-200 dark:border-blue-800 flex items-center gap-1.5 shadow-2xs">
                          <Calendar className="w-3 h-3 text-blue-500" />
                          <span>Scheduled</span>
                        </span>
                      ) : isConcluded ? (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 shadow-2xs">
                          <Clock className="w-3 h-3 text-slate-500" />
                          <span>Concluded</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5 shadow-2xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                          <span>Active Drive</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="pt-1">
                    <h3 className="font-black text-base text-gray-900 dark:text-white leading-snug group-hover:text-[#FD4A32] transition-colors">
                      {exam.title}
                    </h3>
                    {exam.description && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-1.5 leading-relaxed">
                        {exam.description}
                      </p>
                    )}
                  </div>

                  {/* Key Metrics / Specs Bar */}
                  <div className="grid grid-cols-3 gap-2.5 py-3 px-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#191a1e] border border-slate-300/80 dark:border-[#26282e] text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        <Clock className="w-3 h-3" />
                        <span>Duration</span>
                      </div>
                      <div className="text-sm font-black text-gray-800 dark:text-gray-200 mt-0.5">
                        {exam.duration_minutes}m
                      </div>
                    </div>
                    <div className="flex flex-col items-center justify-center border-x border-slate-300/80 dark:border-[#27292f] px-2">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        <Award className="w-3 h-3" />
                        <span>{isFinished ? 'Your Score' : 'Total Marks'}</span>
                      </div>
                      <div className="text-sm font-black text-gray-800 dark:text-gray-200 mt-0.5">
                        {isFinished && attempt ? (
                          <span className={isMalpractice ? 'text-rose-600' : isPassed ? 'text-emerald-600' : 'text-rose-600'}>
                            {attempt.total_score} / {attempt.max_possible_score || exam.total_marks}
                          </span>
                        ) : (
                          `${exam.total_marks} pts`
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        <TrendingUp className="w-3 h-3" />
                        <span>Cutoff</span>
                      </div>
                      <div className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                        {exam.passing_percentage}%
                      </div>
                    </div>
                  </div>

                  {/* Eligibility Badge (Campus & National drives only) */}
                  {!isStudentPracticeExam && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {isPublicAdminExam ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-xl bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/20">
                          <Globe className="w-3 h-3 text-blue-500" />
                          <span>Open to Any Student Nationwide</span>
                        </span>
                      ) : isOpenToAll ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                          <Users className="w-3 h-3" />
                          <span>Open to All Students</span>
                        </span>
                      ) : isRestrictedForStudent ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20">
                          <Lock className="w-3 h-3" />
                          <span>Cohort: {cohortRestrictionLabel}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-xl bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/20">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Target: {targetDepts}</span>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Timing Banner strip (if scheduled or active closing window) */}
                  {(isUpcoming || isConcluded || (isLive && exam.end_time)) && (
                    <div className="pt-1">
                      {isLive && exam.end_time && (
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 px-3 py-1.5 rounded-xl border border-amber-200/80 dark:border-amber-800/40">
                          <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>Live Window Closes: {new Date(exam.end_time).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      )}
                      {isUpcoming && exam.start_time && (
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 px-3 py-1.5 rounded-xl border border-blue-200/80 dark:border-blue-800/40">
                          <Calendar className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          <span>Scheduled Window Opens: {new Date(exam.start_time).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      )}
                      {isConcluded && exam.end_time && (
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                          <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          <span>Assessment Window Concluded: {new Date(exam.end_time).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-4 border-t border-slate-200 dark:border-[#27292e] mt-4 space-y-2">
                  {isFinished && attempt ? (
                    <>
                    <div className="flex items-center gap-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
                        <button
                          onClick={() => setSelectedScorecardExam(exam)}
                          className="w-full py-2.5 rounded-xl bg-gray-100 dark:bg-[#202226] hover:bg-gray-200 dark:hover:bg-[#282a30] text-gray-800 dark:text-gray-200 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          title="View Summary Scorecard"
                        >
                          <Eye className="w-3.5 h-3.5 text-blue-500" />
                          <span>Scorecard</span>
                        </button>
                        {(attempt.responses as any)?.__answer_sheet_pruned ? (
                          <button
                            onClick={() => setSelectedScorecardExam(exam)}
                            className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                            title="Detailed answer sheet archived after retention window; your scorecard is saved permanently"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>Archived</span>
                          </button>
                        ) : canReviewSolutions(exam) ? (
                          <a
                            href={`/student/exams/attempt/${attempt.id}/answersheet`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            title="Open complete question-by-question answer sheet & solutions in a new tab"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Answer Sheet</span>
                            <ExternalLink className="w-3 h-3 opacity-70" />
                          </a>
                        ) : (
                          <button
                            onClick={() => setSelectedScorecardExam(exam)}
                            className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-500/20 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            title="Verified answer key and solutions unlock once the entire exam window concludes for all candidates"
                          >
                            <Lock className="w-3.5 h-3.5 text-amber-500" />
                            <span>Key Locked</span>
                          </button>
                        )}
                      </div>
                      {!isStudentPracticeExam && (
                        <button
                          type="button"
                          onClick={() => setSelectedShareExam(exam)}
                          className="p-2.5 rounded-xl border border-slate-300 dark:border-[#27292e] bg-slate-50 dark:bg-[#191a1e] text-gray-600 dark:text-gray-300 hover:text-[#FD4A32] hover:border-[#FD4A32]/50 transition-colors cursor-pointer shrink-0 shadow-2xs"
                          title={isPublicAdminExam ? "Share Open National Exam link" : "Share Campus Mock Exam link"}
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 text-center">
                      {(attempt.responses as any)?.__answer_sheet_pruned
                        ? 'Answer sheet archived after retention window · Scorecard saved permanently.'
                        : `Detailed answer sheet & solutions retained for ${isStudentPracticeExam ? 30 : 90} days · Scorecard saved permanently.`}
                    </p>
                    </>
                  ) : isCampusPassInactive ? (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed border border-rose-500/20"
                      title="Your college's PrepUnite campus pass is inactive or expired. Please contact your TPO / PrepUnite administrator."
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Campus Pass Inactive — Contact TPO</span>
                    </button>
                  ) : isPersonalSessionExpired ? (
                    <Link
                      to={`/exam/${exam.id}`}
                      className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md shadow-rose-500/20"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>Finalize &amp; View Scorecard &rarr;</span>
                    </Link>
                  ) : isInProgress ? (
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/exam/${exam.id}`}
                        className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md shadow-amber-500/20"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Resume In-Progress →</span>
                      </Link>
                      {!isStudentPracticeExam && (
                        <button
                          type="button"
                          onClick={() => setSelectedShareExam(exam)}
                          className="p-2.5 rounded-xl border border-slate-300 dark:border-[#27292e] bg-slate-50 dark:bg-[#191a1e] text-gray-600 dark:text-gray-300 hover:text-[#FD4A32] hover:border-[#FD4A32]/50 transition-colors cursor-pointer shrink-0 shadow-2xs"
                          title={isPublicAdminExam ? "Share Open National Exam link" : "Share Campus Mock Exam link"}
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ) : isRestrictedForStudent ? (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-[#1a1b1f] text-gray-500 dark:text-gray-500 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed border border-slate-300 dark:border-gray-800"
                      title={`Restricted to: ${cohortRestrictionLabel} (Your cohort: ${studentRecord?.batch_name || 'Standard Batch'})`}
                    >
                      <Lock className="w-3.5 h-3.5 text-gray-400" />
                      <span>Cohort Restricted — {cohortRestrictionLabel}</span>
                    </button>
                  ) : isUpcoming ? (
                    <div className="flex items-center gap-2">
                      <button
                        disabled
                        className="flex-1 py-2.5 rounded-xl bg-gray-100 dark:bg-[#1a1b1f] text-gray-400 dark:text-gray-600 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Scheduled — Opens {exam.start_time ? new Date(exam.start_time).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Soon'}</span>
                      </button>
                      {!isStudentPracticeExam && (
                        <button
                          type="button"
                          onClick={() => setSelectedShareExam(exam)}
                          className="p-2.5 rounded-xl border border-slate-300 dark:border-[#27292e] bg-slate-50 dark:bg-[#191a1e] text-gray-600 dark:text-gray-300 hover:text-[#FD4A32] hover:border-[#FD4A32]/50 transition-colors cursor-pointer shrink-0 shadow-2xs"
                          title={isPublicAdminExam ? "Share Open National Exam link" : "Share Campus Mock Exam link"}
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ) : isConcluded ? (
                    <div className="flex items-center gap-2">
                      <button
                        disabled
                        className="flex-1 py-2.5 rounded-xl bg-gray-100 dark:bg-[#1a1b1f] text-gray-400 dark:text-gray-600 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Window Closed — Concluded</span>
                      </button>
                      {!isStudentPracticeExam && (
                        <button
                          type="button"
                          onClick={() => setSelectedShareExam(exam)}
                          className="p-2.5 rounded-xl border border-slate-300 dark:border-[#27292e] bg-slate-50 dark:bg-[#191a1e] text-gray-600 dark:text-gray-300 hover:text-[#FD4A32] hover:border-[#FD4A32]/50 transition-colors cursor-pointer shrink-0 shadow-2xs"
                          title={isPublicAdminExam ? "Share Open National Exam link" : "Share Campus Mock Exam link"}
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/exam/${exam.id}`}
                        className="flex-1 py-2.5 rounded-xl bg-[#FD4A32] hover:bg-[#e03f29] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#FD4A32]/25 group-hover:scale-[1.01]"
                      >
                        <span>{isPublicAdminExam ? 'Take National Challenge →' : isStudentPracticeExam ? 'Take Practice Test →' : 'Take Mock Exam →'}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                      {!isStudentPracticeExam && (
                        <button
                          type="button"
                          onClick={() => setSelectedShareExam(exam)}
                          className="p-2.5 rounded-xl border border-slate-300 dark:border-[#27292e] bg-slate-50 dark:bg-[#191a1e] text-gray-600 dark:text-gray-300 hover:text-[#FD4A32] hover:border-[#FD4A32]/50 transition-colors cursor-pointer shrink-0 shadow-2xs"
                          title={isPublicAdminExam ? "Share Open National Exam link with anyone" : "Share Campus Mock Exam link"}
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {isAdmin && !previewAsStudent ? (
        <div className="space-y-8">
          {/* ── APPLE-GRADE ADMIN CONTROL STUDIO HEADER ── */}
          <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-white to-slate-50/90 dark:from-[#16171a] dark:to-[#111215] border border-slate-300 dark:border-white/10 shadow-sm backdrop-blur-xl">
            {/* Ambient accent lighting */}
            <div className="absolute top-0 right-1/4 w-96 h-32 bg-[#FD4A32]/10 dark:bg-[#FD4A32]/15 blur-3xl pointer-events-none rounded-full" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-black text-white dark:bg-white dark:text-black shadow-xs">
                    <Sparkles className="w-3 h-3 text-[#FD4A32]" />
                    ADMIN CONTROL HUB
                  </span>
                  <span className="text-xs font-mono font-bold text-gray-400 dark:text-gray-500">
                    Mock Assessment Engine
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-gray-900 dark:text-white font-display">
                  Mock Exam Studio &amp; Patterns
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
                  Design multi-section company blueprints (TCS, Accenture, Amazon, Infosys), manage the 500-question topic repository, and govern candidate assessment drives with real-time sync.
                </p>
              </div>

              {/* Action Switchers */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setPreviewAsStudent(true)}
                  className="group px-4 py-2.5 rounded-2xl bg-white dark:bg-[#1e2025] hover:bg-slate-50 dark:hover:bg-[#252830] border border-slate-300 dark:border-white/10 text-gray-800 dark:text-gray-200 text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                  title="Preview candidate student view"
                >
                  <Eye className="w-4 h-4 text-[#FD4A32] group-hover:scale-110 transition-transform" />
                  <span>Preview Student View</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsGenerateModalOpen(true)}
                  className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#FD4A32] to-[#FF6B4A] hover:from-[#e03f29] hover:to-[#FD4A32] text-white text-xs font-display font-bold uppercase tracking-wider shadow-md shadow-[#FD4A32]/25 hover:shadow-lg hover:shadow-[#FD4A32]/35 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>Generate Test Paper</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    refetchBlueprints();
                    refetchInventory();
                    refetchExams();
                  }}
                  className="p-2.5 rounded-2xl border border-slate-300 dark:border-[#2c2e33] bg-white dark:bg-[#141414] text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer shadow-2xs"
                  title="Refresh all data"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Apple-grade Metric Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-slate-200 dark:border-white/5">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-300/90 dark:border-white/5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono font-bold text-gray-400">Active Blueprints</div>
                  <div className="text-sm font-bold text-gray-900 dark:text-white">
                    {adminBlueprints.length} Exam Patterns Configured
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-300/90 dark:border-white/5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono font-bold text-gray-400">Question Bank Inventory</div>
                  <div className="text-sm font-bold text-gray-900 dark:text-white">
                    {totalBankQuestions} Questions Stocked
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-300/90 dark:border-white/5 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-[#FD4A32]/10 text-[#FD4A32] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono font-bold text-gray-400">Mock Assessments &amp; Drives</div>
                  <div className="text-sm font-bold text-gray-900 dark:text-white">
                    {campusExams.length} Candidate Sessions
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── APPLE SEGMENTED CONTROL BAR ── */}
          <div className="flex items-center justify-center">
            <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 dark:bg-[#16171b] border border-slate-300 dark:border-[#26282e] shadow-inner max-w-full overflow-x-auto custom-scrollbar">
              <button
                type="button"
                onClick={() => handleAdminTabChange('BLUEPRINTS')}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  adminActiveTab === 'BLUEPRINTS'
                    ? 'bg-white dark:bg-[#24262c] text-gray-900 dark:text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Layers className="w-4 h-4 text-blue-500" />
                <span>Blueprint Studio &amp; Patterns</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold">
                  {adminBlueprints.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleAdminTabChange('QUESTION_BANK')}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  adminActiveTab === 'QUESTION_BANK'
                    ? 'bg-white dark:bg-[#24262c] text-gray-900 dark:text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Database className="w-4 h-4 text-emerald-500" />
                <span>Question Bank Workspace</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">
                  500 Qs/Topic
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleAdminTabChange('EXAMS')}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  adminActiveTab === 'EXAMS'
                    ? 'bg-white dark:bg-[#24262c] text-gray-900 dark:text-white shadow-sm font-black'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <GraduationCap className="w-4 h-4 text-[#FD4A32]" />
                <span>Candidate Mock Exams &amp; Drives</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FD4A32]/10 text-[#FD4A32] font-bold">
                  {campusExams.length}
                </span>
              </button>
            </div>
          </div>

          {/* ── SUB-TAB CONTENTS ── */}
          {adminActiveTab === 'BLUEPRINTS' && <AdminBlueprintManager />}
          {adminActiveTab === 'QUESTION_BANK' && <AdminQuestionBankPage />}
          {adminActiveTab === 'EXAMS' && renderStudentExamsContent()}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Admin Preview Mode Alert Banner */}
          {isAdmin && previewAsStudent && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Eye className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <span>Candidate Experience Preview Mode</span>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold">
                      Preview Active
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400">
                    You are previewing how enrolled students interact with mock exams. Blueprints and question bank questions configured in admin studio determine the generated exams.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewAsStudent(false)}
                className="px-4 py-2 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-black text-xs font-bold hover:opacity-90 transition-opacity shrink-0 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Return to Admin Studio</span>
              </button>
            </div>
          )}

          {renderStudentExamsContent()}
        </div>
      )}

      {/* ── QUICK SCORECARD MODAL ── */}
      {selectedScorecardExam && selectedScorecardExam.attempt && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div
            className="bg-white dark:bg-[#141517] rounded-3xl border border-slate-300 dark:border-[#27292e] shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar p-6 sm:p-7 space-y-6 animate-scaleIn"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Top Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#27292e] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#FD4A32]/10 text-[#FD4A32]">
                  {selectedScorecardExam.target_company}
                </span>
                <h3 className="text-lg font-black text-gray-900 dark:text-white tracking-tight">
                  Assessment Scorecard
                </h3>
              </div>
              <button
                onClick={() => setSelectedScorecardExam(null)}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#202226] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Exam Title */}
            <div>
              <h4 className="text-xl font-black text-gray-900 dark:text-white">
                {selectedScorecardExam.title}
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {enrolledCollege?.name || 'Institutional Mock Assessment'}
              </p>
            </div>

            {/* Primary Score Banner */}
            {selectedScorecardExam.attempt.status === 'TERMINATED_MALPRACTICE' ? (
              <div className="rounded-2xl p-5 border bg-rose-50/90 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold shrink-0 shadow-md">
                    <ShieldAlert className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black uppercase tracking-wider text-rose-700 dark:text-rose-300">
                        Disqualified for Proctoring Violations
                      </span>
                    </div>
                    <div className="text-xl font-black text-rose-900 dark:text-white mt-0.5">
                      Malpractice Terminated
                    </div>
                    <div className="text-xs text-rose-700 dark:text-rose-300 font-medium">
                      Exceeded maximum allowed window/tab switches ({selectedScorecardExam.attempt.tab_switch_count || 3} recorded).
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 block">
                    Placement Standing
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-black text-rose-600 dark:text-rose-400 mt-0.5">
                    <AlertTriangle className="w-4 h-4" />
                    Disqualified / Remedial
                  </span>
                </div>
              </div>
            ) : (
              <div
                className={`rounded-2xl p-5 border flex flex-col sm:flex-row items-center justify-between gap-4 ${
                  (selectedScorecardExam.attempt.passed ??
                  selectedScorecardExam.attempt.percentage >= (selectedScorecardExam.passing_percentage || 50))
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold shrink-0 ${
                      (selectedScorecardExam.attempt.passed ??
                      selectedScorecardExam.attempt.percentage >= (selectedScorecardExam.passing_percentage || 50))
                        ? 'bg-emerald-500 text-white'
                        : 'bg-rose-500 text-white'
                    }`}
                  >
                    {(selectedScorecardExam.attempt.passed ??
                    selectedScorecardExam.attempt.percentage >= (selectedScorecardExam.passing_percentage || 50)) ? (
                      <CheckCircle2 className="w-8 h-8" />
                    ) : (
                      <XCircle className="w-8 h-8" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black uppercase tracking-wider">
                        {(selectedScorecardExam.attempt.passed ??
                        selectedScorecardExam.attempt.percentage >= (selectedScorecardExam.passing_percentage || 50))
                          ? 'Passed Assessment'
                          : 'Below Cutoff'}
                      </span>
                      <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">
                        (Cutoff: {selectedScorecardExam.passing_percentage}%)
                      </span>
                    </div>
                    <div className="text-3xl font-black text-gray-900 dark:text-white mt-0.5">
                      {selectedScorecardExam.attempt.percentage}%
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                      Total Score: <strong>{selectedScorecardExam.attempt.total_score}</strong> out of{' '}
                      <strong>
                        {selectedScorecardExam.attempt.max_possible_score || selectedScorecardExam.total_marks}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Placement Readiness Badge */}
                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                    Readiness Caliber
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-black text-[#FD4A32] mt-0.5">
                    <Award className="w-4 h-4" />
                    {selectedScorecardExam.attempt.percentage >= 70
                      ? 'Day-1 Placement Ready'
                      : selectedScorecardExam.attempt.percentage >= 50
                      ? 'Near Industry Ready'
                      : 'Requires Remedial Prep'}
                  </span>
                </div>
              </div>
            )}

            {/* Quick Metrics (Time Spent, Integrity, Total Attempted) */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1c1d22] border border-slate-300 dark:border-[#27292e]">
                <div className="text-[10px] font-bold uppercase text-gray-400">Time Spent</div>
                <div className="text-sm font-black text-gray-900 dark:text-white mt-0.5">
                  {Math.floor((selectedScorecardExam.attempt.time_spent_seconds || 0) / 60)}m{' '}
                  {(selectedScorecardExam.attempt.time_spent_seconds || 0) % 60}s
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1c1d22] border border-slate-300 dark:border-[#27292e]">
                <div className="text-[10px] font-bold uppercase text-gray-400">Proctor Integrity</div>
                <div className="text-sm font-black mt-0.5">
                  {selectedScorecardExam.attempt.status === 'TERMINATED_MALPRACTICE' ? (
                    <span className="text-rose-600 dark:text-rose-400 font-bold">
                      {selectedScorecardExam.attempt.tab_switch_count || 3} Switches (Disqualified)
                    </span>
                  ) : (selectedScorecardExam.attempt.tab_switch_count || 0) === 0 ? (
                    <span className="text-emerald-600 dark:text-emerald-400">Clean (0 Switches)</span>
                  ) : (
                    <span className="text-amber-600 dark:text-amber-400">
                      {selectedScorecardExam.attempt.tab_switch_count} Tab Switches
                    </span>
                  )}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#1c1d22] border border-slate-300 dark:border-[#27292e]">
                <div className="text-[10px] font-bold uppercase text-gray-400">Submitted At</div>
                <div className="text-xs font-bold text-gray-900 dark:text-white mt-1">
                  {selectedScorecardExam.attempt.submitted_at
                    ? new Date(selectedScorecardExam.attempt.submitted_at).toLocaleDateString([], {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : 'Recently'}
                </div>
              </div>
            </div>

            {/* Section Breakdown if available */}
            {selectedScorecardExam.attempt.result_summary?.sections &&
              selectedScorecardExam.attempt.result_summary.sections.length > 0 && (
                <div className="space-y-3">
                  <h5 className="text-xs font-black uppercase tracking-wider text-gray-400">
                    Section Performance Analysis
                  </h5>
                  <div className="border border-slate-300 dark:border-[#27292e] rounded-xl overflow-hidden text-xs">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 dark:bg-[#1c1d22] text-gray-600 dark:text-gray-400 text-[10px] uppercase font-bold border-b border-slate-300 dark:border-[#27292e]">
                        <tr>
                          <th className="py-2.5 px-3">Section</th>
                          <th className="py-2.5 px-3 text-center">Attempted</th>
                          <th className="py-2.5 px-3 text-center">Accuracy</th>
                          <th className="py-2.5 px-3 text-right">Score</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-[#27292e]">
                        {selectedScorecardExam.attempt.result_summary.sections.map((sec, i) => (
                          <tr key={i} className="hover:bg-gray-50/50 dark:hover:bg-[#1a1b1f]">
                            <td className="py-2.5 px-3 font-bold text-gray-900 dark:text-white">
                              {sec.section_name}
                            </td>
                            <td className="py-2.5 px-3 text-center text-gray-600 dark:text-gray-400 font-mono">
                              {sec.attempted} / {sec.total_questions}
                            </td>
                            <td className="py-2.5 px-3 text-center">
                              <span
                                className={`font-bold font-mono ${
                                  sec.accuracy >= 70
                                    ? 'text-emerald-600'
                                    : sec.accuracy >= 50
                                    ? 'text-blue-600'
                                    : 'text-rose-600'
                                }`}
                              >
                                {sec.accuracy}%
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right font-black font-mono text-gray-900 dark:text-white">
                              {sec.score} / {sec.max_score}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-[#27292e]">
              <div className="flex items-center gap-2">
                {(() => {
                  const canReview = canReviewSolutions(selectedScorecardExam);

                  if (canReview) {
                    return (
                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          onClick={() => {
                            setReviewAttemptId(selectedScorecardExam.attempt!.id);
                            setReviewExamTitle(selectedScorecardExam.title);
                          }}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>Review Solutions</span>
                        </button>
                        <a
                          href={`/student/exams/attempt/${selectedScorecardExam.attempt!.id}/answersheet`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                          title="Open complete question-by-question answer sheet in a new tab"
                        >
                          <FileText className="w-4 h-4 text-emerald-600" />
                          <span>Answer Sheet (New Tab)</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                        </a>
                      </div>
                    );
                  }

                  return (
                    <div
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 text-xs font-semibold border border-amber-200 dark:border-amber-800/40"
                      title="Verified answer key and solutions unlock once the entire exam window concludes for all candidates"
                    >
                      <Lock className="w-3.5 h-3.5 text-amber-500" />
                      <span>Solutions unlock once entire exam concludes</span>
                    </div>
                  );
                })()}
              </div>

              <button
                onClick={() => setSelectedScorecardExam(null)}
                className="px-5 py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-colors cursor-pointer text-center"
              >
                Close Scorecard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── GENERATE BLUEPRINT MOCK EXAM MODAL ── */}
      <GenerateMockExamModal
        isOpen={isGenerateModalOpen}
        initialCompanySlug={modalInitialCompanySlug}
        navigateOnCreate={Boolean(modalInitialCompanySlug)}
        onClose={() => {
          setIsGenerateModalOpen(false);
          setModalInitialCompanySlug(null);
          if (searchParams.get('company')) {
            const nextParams = new URLSearchParams(searchParams);
            nextParams.delete('company');
            setSearchParams(nextParams, { replace: true });
          }
        }}
        onExamCreated={() => {
          refetchExams();
          refetchUsage();
        }}
      />

      {/* Student Post-Assessment Editorial & Solution Review Modal */}
      <StudentExamReviewModal
        isOpen={!!reviewAttemptId}
        onClose={() => setReviewAttemptId(null)}
        attemptId={reviewAttemptId}
        examTitle={reviewExamTitle}
      />

      {/* ── CREATE OPEN NATIONAL MOCK EXAM MODAL (SUPER ADMIN) ── */}
      {isAdmin && (
        <CreateMockExamModal
          isOpen={isCreatePublicModalOpen}
          onClose={() => setIsCreatePublicModalOpen(false)}
          collegeId="PUBLIC"
          onSuccess={() => {
            queryClient.invalidateQueries({ queryKey: ['student-mock-exams'] });
            refetchExams();
          }}
        />
      )}

      {/* ── INSPECT COMPANY BLUEPRINT MODAL ── */}
      <BlueprintInspectModal
        blueprint={inspectingCompanyBp?.bp || null}
        onClose={() => setInspectingCompanyBp(null)}
        primaryActionLabel="Write This Mock"
        onPrimaryAction={() => {
          if (!inspectingCompanyBp) return;
          const slug = inspectingCompanyBp.slug;
          setInspectingCompanyBp(null);
          setModalInitialCompanySlug(slug);
          setIsGenerateModalOpen(true);
        }}
      />

      {/* ── SHARE MOCK EXAM MODAL ── */}
      {selectedShareExam && (
        <ShareMockExamModal
          isOpen={!!selectedShareExam}
          onClose={() => setSelectedShareExam(null)}
          exam={selectedShareExam}
        />
      )}
    </div>
  );
}
