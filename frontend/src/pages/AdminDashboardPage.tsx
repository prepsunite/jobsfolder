import { useState, useMemo, useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { adminService, type AdminUserStudyStats } from '@/services/admin.service';
import { getModuleLabel } from '@/utils/moduleTaxonomy';
import { companyService } from '@/services/company.service';
import { examService } from '@/services/exam.service';
import { questionService } from '@/services/question.service';
import { experienceService } from '@/services/experience.service';
import { dataStore, type CompanyItem, type ExamItem, type ExperienceItem } from '@/services/dataStore';
import { useAuth, isSuperAdminEmail } from '@/contexts/AuthContext';
import NotFoundPage from '@/pages/NotFoundPage';
import { Link, Navigate } from 'react-router';
import RichTextEditor from '@/components/RichTextEditor';
import ContentRenderer from '@/components/ContentRenderer';
import { feedbackService } from '@/services/feedback.service';
import type { QuestionReport, ContactMessage, ReportStatus, ContactMessageStatus } from '@/types/feedback';
import CollegesTpoManager from '@/components/admin/CollegesTpoManager';
import AdminRetentionPanel from '@/components/admin/AdminRetentionPanel';
import AdminCommercePanel from '@/components/admin/AdminCommercePanel';
import AdminDeepAnalyticsPanel from '@/components/admin/AdminDeepAnalyticsPanel';
import {
  isSuccessfulTransaction,
  isSinglePaperPlan,
  resolveTransactionPlanCode,
} from '@/utils/commerceAnalytics';
import { tpoService } from '@/services/tpo.service';
import {
  Building2,
  BookOpen,
  Layers,
  ShieldCheck,
  Users,
  Bookmark,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Trash2,
  Edit3,
  GraduationCap,
  FileText,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Activity,
  AlertTriangle,
  Mail,
  IndianRupee,
  CreditCard,
  Eye,
  EyeOff,
  Database,
  Sparkles,
} from 'lucide-react';
import { useToast } from '@/contexts/ToastContext';
import AdminBlueprintManager from '@/components/admin/AdminBlueprintManager';
import AdminQuestionBankPage from '@/pages/AdminQuestionBankPage';

function ProtectedSupportAttachment({ rawUrl }: { rawUrl: string }) {
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(
    rawUrl.startsWith('/api/upload-support-attachment') ? null : rawUrl
  );
  const [loadErr, setLoadErr] = useState(false);

  useEffect(() => {
    let active = true;
    if (!rawUrl.startsWith('/api/upload-support-attachment')) {
      setResolvedUrl(rawUrl);
      return;
    }
    (async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const token = session?.access_token;
        if (!token) {
          if (active) setLoadErr(true);
          return;
        }
        const res = await fetch(rawUrl, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          if (active) setLoadErr(true);
          return;
        }
        const data = await res.json();
        if (active && data?.signedUrl) {
          setResolvedUrl(data.signedUrl);
        } else if (active) {
          setLoadErr(true);
        }
      } catch {
        if (active) setLoadErr(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [rawUrl]);

  if (loadErr) {
    return (
      <span className="text-[11px] text-rose-500 font-medium">
        Protected attachment could not be loaded (expired or unauthorized).
      </span>
    );
  }
  if (!resolvedUrl) {
    return (
      <span className="text-[11px] text-gray-500 font-medium">
        Authorizing protected attachment...
      </span>
    );
  }

  return (
    <a
      href={resolvedUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-block group relative rounded-md overflow-hidden border border-[#E9ECEF] dark:border-[#2E2E2E] hover:border-[#FD4A32] transition-colors"
    >
      <img
        src={resolvedUrl}
        alt="Attachment"
        className="max-h-56 rounded object-contain bg-black/5 dark:bg-white/5"
      />
      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-black/80 text-white flex items-center gap-1 group-hover:bg-[#FD4A32] group-hover:text-black transition-colors">
        View Full Image ↗
      </span>
    </a>
  );
}

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const isAdmin = isSuperAdminEmail(user?.email);
  const queryClient = useQueryClient();
  const { toast, confirmModal } = useToast();

  const [adminTab, setAdminTab] = useState<
    'create-company' | 'create-question' | 'create-resource' | 'manage-exams' | 'moderation' | 'question-reports' | 'contact-messages' | 'users' | 'metrics' | 'colleges-tpo' | 'mock-blueprints' | 'question-bank'
  >('manage-exams');
  const [selectedCompanySlug, setSelectedCompanySlug] = useState('tcs');
  const [usersSubTab, setUsersSubTab] = useState<'users' | 'transactions' | 'purchases' | 'subscriptions'>('users');

  // Moderation filter state
  const [moderationFilter, setModerationFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('PENDING');
  // Reports & Contact filter states
  const [reportsFilter, setReportsFilter] = useState<'ALL' | 'OPEN' | 'RESOLVED' | 'DISMISSED'>('OPEN');
  const [contactFilter, setContactFilter] = useState<'ALL' | 'NEW' | 'IN_PROGRESS' | 'RESOLVED'>('NEW');

  // Company Overview edit state
  const [adminOverviewInput, setAdminOverviewInput] = useState('');
  const [overviewSavedNotice, setOverviewSavedNotice] = useState(false);

  // --- React Query: Companies list from Supabase ---
  const { data: allCompanies = [] } = useQuery<CompanyItem[]>({
    queryKey: ['live-companies'],
    queryFn: async () => {
      const res = await companyService.getCompanies();
      return (res.content || []).map(c => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description || '',
        industry: c.industry || 'IT Services & Consulting',
        companySize: c.companySize || 'Pan-India',
        headquarters: c.headquarters || 'India & Global',
        website: c.website,
        logoUrl: c.logoUrl,
        examsList: [],
        aboutCompany: c.aboutCompany,
        isActive: c.isActive ?? true,
        createdAt: c.createdAt || new Date().toISOString(),
      }));
    },
    enabled: isAdmin,
    staleTime: 0,
  });

  // --- React Query: Exams for selected company from Supabase ---
  const { data: companyExamsList = [] } = useQuery<ExamItem[]>({
    queryKey: ['live-exams', selectedCompanySlug],
    queryFn: () => examService.getExamsByCompany(selectedCompanySlug, undefined, true),
    enabled: isAdmin && !!selectedCompanySlug,
    staleTime: 0,
  });

  // --- React Query: Experiences (all statuses) from Supabase ---
  const { data: experiencesPage } = useQuery({
    queryKey: ['admin-experiences'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('experiences')
        .select('*')
        .eq('is_deleted', false)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    },
    enabled: isAdmin,
    staleTime: 0,
  });
  const experiencesList: ExperienceItem[] = (experiencesPage || []).map((e: any) => {
    let parsedRounds: any[] = [];
    if (Array.isArray(e.rounds) && e.rounds.length > 0) {
      parsedRounds = e.rounds;
    } else if (typeof e.rounds === 'string') {
      try {
        parsedRounds = JSON.parse(e.rounds);
      } catch {
        parsedRounds = [];
      }
    }

    if (!parsedRounds || parsedRounds.length === 0) {
      parsedRounds = [
        {
          roundTitle: 'Overall Interview Breakdown',
          details: e.overall_experience || 'No experience details entered.',
        },
      ];
      if (e.tips && e.tips.trim()) {
        parsedRounds.push({
          roundTitle: 'Candidate Tips & Preparation Strategy',
          details: e.tips,
        });
      }
    }

    return {
      id: e.id,
      companyName: (e.company_slug || 'tcs').toUpperCase(),
      role: e.role_title || 'Software Engineer',
      studentName: e.student_name || 'Student Explorer',
      college: e.college || 'Engineering College',
      year: e.year || 2026,
      difficulty: e.difficulty || 'MEDIUM',
      verdict: e.verdict || 'SELECTED',
      rounds: parsedRounds,
      status: e.status || 'PENDING',
    };
  });

  // --- React Query: Question Reports from feedbackService ---
  const { data: questionReportsList = [], isLoading: reportsLoading } = useQuery<QuestionReport[]>({
    queryKey: ['admin-question-reports'],
    queryFn: () => feedbackService.getQuestionReports('ALL'),
    enabled: isAdmin,
    staleTime: 0,
  });

  // --- React Query: Contact Messages from feedbackService ---
  const { data: contactMessagesList = [], isLoading: contactLoading } = useQuery<ContactMessage[]>({
    queryKey: ['admin-contact-messages'],
    queryFn: () => feedbackService.getContactMessages('ALL'),
    enabled: isAdmin,
    staleTime: 0,
  });

  // --- React Query: All Exams Global from Supabase ---
  const { data: allExamsGlobal = [] } = useQuery({
    queryKey: ['live-all-exams'],
    queryFn: () => examService.getAllExams(true),
    enabled: isAdmin,
    staleTime: 0,
  });

  // --- React Query: Live Registered Users from Supabase ---
  const { data: registeredUsersList = [] } = useQuery({
    queryKey: ['admin-users'],
    queryFn: adminService.getRegisteredUsers,
    enabled: isAdmin,
    staleTime: 0,
  });

  const { data: userStudySummary } = useQuery({
    queryKey: ['admin-user-study-summary'],
    queryFn: adminService.getUserStudySummary,
    enabled: isAdmin,
    staleTime: 30_000,
  });

  const [userSortBy, setUserSortBy] = useState<'recent' | 'study7d' | 'studyTotal'>('recent');

  // --- React Query: Live Transactions from Supabase ---
  const { data: allTransactionsList = [] } = useQuery({
    queryKey: ['admin-transactions'],
    queryFn: adminService.getAllTransactions,
    enabled: isAdmin,
    staleTime: 0,
  });

  // --- React Query: Live Purchases from Supabase ---
  const { data: allPurchasesList = [] } = useQuery({
    queryKey: ['admin-purchases'],
    queryFn: adminService.getAllPaperPurchases,
    enabled: isAdmin,
    staleTime: 0,
  });

  // --- React Query: Live Subscriptions from Supabase ---
  const { data: allSubscriptionsList = [] } = useQuery({
    queryKey: ['admin-subscriptions'],
    queryFn: adminService.getAllSubscriptions,
    enabled: isAdmin,
    staleTime: 0,
  });

  // Revenue & Transaction Analytics
  const totalGrossRevenue = useMemo(() => {
    return allTransactionsList
      .filter((t: any) => isSuccessfulTransaction(t))
      .reduce((sum: number, t: any) => sum + (Number(t.amount) || 0), 0);
  }, [allTransactionsList]);

  const singlePaperRevenue = useMemo(() => {
    return allTransactionsList
      .filter((t: any) => isSuccessfulTransaction(t) && isSinglePaperPlan(resolveTransactionPlanCode(t)))
      .reduce((sum: number, t: any) => sum + (Number(t.amount) || 0), 0);
  }, [allTransactionsList]);

  const proPassRevenue = useMemo(() => {
    return allTransactionsList
      .filter((t: any) => isSuccessfulTransaction(t) && !isSinglePaperPlan(resolveTransactionPlanCode(t)))
      .reduce((sum: number, t: any) => sum + (Number(t.amount) || 0), 0);
  }, [allTransactionsList]);

  const companyUnlocks = useMemo(() => {
    const examById = new Map(allExamsGlobal.map((e: any) => [String(e.id), e]));
    const map: Record<string, number> = {};
    allPurchasesList.forEach((p: any) => {
      const matchedExam = p.exam_id ? examById.get(String(p.exam_id)) : undefined;
      const slug = (
        p.company_slug ||
        matchedExam?.companySlug ||
        (p.exam_id ? String(p.exam_id).split('-')[0] : 'other')
      ).toLowerCase();
      map[slug] = (map[slug] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [allPurchasesList, allExamsGlobal]);

  // Invalidate all relevant queries (replaces reloadDataStoreLists)
  const reloadDataStoreLists = (slug: string = selectedCompanySlug) => {
    queryClient.invalidateQueries({ queryKey: ['live-companies'] });
    queryClient.invalidateQueries({ queryKey: ['live-exams', slug] });
    queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
    queryClient.invalidateQueries({ queryKey: ['admin-experiences'] });
    queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
  };

  // STREAMLINED 2-STEP GUIDED COMPANY CREATION WIZARD STATE
  const [creationStep, setCreationStep] = useState<number>(1);
  const [companyForm, setCompanyForm] = useState({
    name: '',
    slug: '',
    industry: 'IT Services & Consulting',
    companySize: 'Pan-India Recruitment Drive',
    headquarters: 'India & Global',
    website: '',
    logoUrl: '',
    description: '',
    // Exam Details
    examName: '',
    examBadge: 'Official Campus Drive 2026',
    examContent: '### Exam Pattern & Syllabus Overview\n\n- **Round 1:** Quantitative, Verbal & Reasoning MCQs (90 Mins)\n- **Round 2:** Advanced Coding & Hands-on Pseudocode (60 Mins)\n- **Round 3:** Technical & HR Interview',
    oldPapersContent: '### Old Papers & Memory Questions\n\n1. **Coding Problem 1:** Find longest palindromic substring.\n2. **Coding Problem 2:** Array subset sum with dynamic programming.\n3. **Pseudocode:** Loop tracing & recursion depth.'
  });

  // Form State for Adding New OA Question
  const [questionForm, setQuestionForm] = useState({
    title: '',
    companyName: 'TCS NQT',
    companySlug: 'tcs',
    role: 'Digital Tier',
    category: 'CODING',
    difficulty: 'MEDIUM',
    problemStatement: '',
    inputFormat: '',
    outputFormat: '',
    sampleInput: '',
    sampleOutput: '',
    explanation: '',
  });

  // Form State for Adding New Resource
  const [resourceForm, setResourceForm] = useState({
    title: '',
    companyName: 'TCS',
    category: 'PDF',
    fileType: 'PDF Document',
    url: '',
  });

  const [questionSuccess, setQuestionSuccess] = useState<boolean>(false);
  const [resourceSuccess, setResourceSuccess] = useState<boolean>(false);

  // Sub-Section Tab inside Manage Exams
  const [crudSection, setCrudSection] = useState<'exams' | 'overview'>('exams');

  // Edit Modal State for Exam
  const [editingExam, setEditingExam] = useState<ExamItem | null>(null);

  // New Exam Card Form state under active company
  const [newExamCard, setNewExamCard] = useState({
    name: '',
    badge: 'Official Campus Drive 2026',
    content: '### Exam Pattern & Syllabus Overview\n\n- **Round 1:** Aptitude & Reasoning MCQs\n- **Round 2:** Technical Coding Assessment',
    oldPapers: '### Memory Papers & PYQs\n\n1. **Previous Year Question 1:** Array manipulation\n2. **Previous Year Question 2:** SQL Inner Join query',
    isHidden: false,
  });

  const { data } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: adminService.getDashboardStats,
    enabled: isAdmin,
    retry: 1,
  });

  const handleNameChange = (name: string) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
    const examName = name ? `${name} Placement Papers 2026` : '';
    setCompanyForm((prev) => ({ ...prev, name, slug, examName }));
  };

  // STREAMLINED COMPANY & EXAM PUBLISHING FLOW
  const handlePublishCompanyPackage = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = companyForm.slug || companyForm.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const examTitle = companyForm.examName || `${companyForm.name} Placement Papers 2026`;

    try {
      // 1. Create Company Profile in Supabase
      await companyService.createCompany({
        name: companyForm.name,
        slug: slug,
        industry: companyForm.industry,
        companySize: companyForm.companySize,
        headquarters: companyForm.headquarters,
        website: companyForm.website,
        logoUrl: companyForm.logoUrl || undefined,
        description: companyForm.description,
      });

      // 2. Create Exam Object in Supabase
      await examService.createExam({
        companySlug: slug,
        name: examTitle,
        badge: companyForm.examBadge || 'Official Campus Drive 2026',
        content: companyForm.examContent,
        oldPapers: companyForm.oldPapersContent,
      });

      queryClient.invalidateQueries({ queryKey: ['companies'] });
      queryClient.invalidateQueries({ queryKey: ['live-companies'] });
      queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
      setSelectedCompanySlug(slug);
      setAdminTab('manage-exams');
      reloadDataStoreLists(slug);
      toast.success(`Published ${companyForm.name} package successfully`);
    } catch (err: any) {
      toast.error(`Failed to publish company package: ${err.message || err}`);
    }
  };

  const handleSaveCompanyOverviewAdmin = async () => {
    const activeCompany = allCompanies.find(c => c.slug === selectedCompanySlug);
    if (!activeCompany) return;

    try {
      await companyService.updateCompany(activeCompany.slug || selectedCompanySlug, {
        description: adminOverviewInput
      });

      queryClient.invalidateQueries({ queryKey: ['companies'] });
      queryClient.invalidateQueries({ queryKey: ['live-companies'] });
      queryClient.invalidateQueries({ queryKey: ['company', selectedCompanySlug] });
      setOverviewSavedNotice(true);
      setTimeout(() => setOverviewSavedNotice(false), 3000);
      toast.success('Company overview updated successfully');
    } catch (err: any) {
      toast.error(`Failed to update company overview: ${err.message || err}`);
    }
  };

  const handleQuestionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await questionService.createQuestion({
        title: questionForm.title,
        companySlug: questionForm.companySlug,
        questionType: questionForm.category as any,
        difficulty: questionForm.difficulty as any,
        description: questionForm.problemStatement,
        explanation: questionForm.explanation,
      });

      queryClient.invalidateQueries({ queryKey: ['topic-questions'] });
      queryClient.invalidateQueries({ queryKey: ['live-questions'] });
      setQuestionSuccess(true);
      setTimeout(() => setQuestionSuccess(false), 4000);
      toast.success('Question created successfully');
    } catch (err: any) {
      toast.error(`Failed to create question: ${err.message || err}`);
    }
  };

  const handleResourceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    (dataStore as any).addResource({
      title: resourceForm.title,
      companyName: resourceForm.companyName,
      category: resourceForm.category,
      fileType: resourceForm.fileType,
      url: resourceForm.url,
      downloadsCount: 500,
    });

    queryClient.invalidateQueries({ queryKey: ['live-resources'] });
    setResourceSuccess(true);
    setTimeout(() => setResourceSuccess(false), 4000);
  };

  // --- EXAM CARDS CRUD ---
  const handleAddExamCardAdmin = async () => {
    if (!newExamCard.name) return;
    try {
      await examService.createExam({
        companySlug: selectedCompanySlug,
        name: newExamCard.name,
        badge: newExamCard.badge || 'Official Campus Drive 2026',
        content: newExamCard.content,
        oldPapers: newExamCard.oldPapers,
        isHidden: newExamCard.isHidden,
      });
      queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
      queryClient.invalidateQueries({ queryKey: ['live-exams', selectedCompanySlug] });
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      reloadDataStoreLists(selectedCompanySlug);
      setNewExamCard({
        name: '',
        badge: 'Official Campus Drive 2026',
        content: '### Exam Pattern & Syllabus Overview\n\n- **Round 1:** Aptitude & Reasoning MCQs\n- **Round 2:** Technical Coding Assessment',
        oldPapers: '### Memory Papers & PYQs\n\n1. **Previous Year Question 1:** Array manipulation\n2. **Previous Year Question 2:** SQL Inner Join query',
        isHidden: false,
      });
      toast.success('Exam module created successfully');
    } catch (err: any) {
      toast.error(`Failed to add exam card: ${err.message || err}`);
    }
  };

  const handleSaveEditedExam = async () => {
    if (!editingExam) return;
    try {
      await examService.updateExam(editingExam.id, editingExam);
      queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
      queryClient.invalidateQueries({ queryKey: ['live-exams', selectedCompanySlug] });
      reloadDataStoreLists(selectedCompanySlug);
      setEditingExam(null);
      toast.success('Exam module updated successfully');
    } catch (err: any) {
      toast.error(`Failed to update exam: ${err.message || err}`);
    }
  };

  const handleDeleteExam = async (id: string) => {
    const confirmed = await confirmModal({
      title: 'Delete Exam Module',
      message: 'Are you sure you want to delete this exam module?',
      confirmText: 'Delete',
      isDanger: true,
    });
    if (!confirmed) return;

    try {
      await examService.deleteExam(id);
      queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
      queryClient.invalidateQueries({ queryKey: ['live-exams', selectedCompanySlug] });
      reloadDataStoreLists(selectedCompanySlug);
      toast.success('Exam module deleted successfully');
    } catch (err: any) {
      toast.error(`Failed to delete exam: ${err.message || err}`);
    }
  };

  // --- MODERATION ACTIONS (APPROVE / DISAPPROVE / REJECT) ---
  const handleUpdateExperienceStatus = async (
    id: string,
    status: 'APPROVED' | 'REJECTED' | 'PENDING',
    reason?: string
  ) => {
    try {
      await experienceService.updateExperienceStatus(id, status, reason);
      queryClient.invalidateQueries({ queryKey: ['admin-experiences'] });
      queryClient.invalidateQueries({ queryKey: ['live-experiences'] });
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      reloadDataStoreLists();
      toast.success(`Experience marked as ${status}`);
    } catch (err: any) {
      toast.error(`Failed to update experience status: ${err.message || err}`);
    }
  };

  const handleDeclineExperiencePrompt = (id: string) => {
    const reason = prompt(
      'Enter decline rationale / note for this submission (optional):',
      'Needs more specific details on round questions and company pattern'
    );
    if (reason !== null) {
      handleUpdateExperienceStatus(id, 'REJECTED', reason || undefined);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    const confirmed = await confirmModal({
      title: 'Delete Student Experience',
      message: 'Are you sure you want to delete this student experience submission?',
      confirmText: 'Delete',
      isDanger: true,
    });
    if (!confirmed) return;

    try {
      await supabase.from('experiences').update({ is_deleted: true, deleted_at: new Date().toISOString() }).eq('id', id);
      queryClient.invalidateQueries({ queryKey: ['admin-experiences'] });
      reloadDataStoreLists();
      toast.success('Experience deleted successfully');
    } catch (err: any) {
      toast.error(`Failed to delete experience: ${err.message || err}`);
    }
  };

  // --- QUESTION REPORT ACTIONS ---
  const handleUpdateReportStatus = async (
    id: string,
    status: ReportStatus,
    adminNotes?: string
  ) => {
    try {
      await feedbackService.updateReportStatus(id, status, adminNotes);
      queryClient.invalidateQueries({ queryKey: ['admin-question-reports'] });
      toast.success(`Report marked as ${status}`);
    } catch (err: any) {
      toast.error(`Failed to update report status: ${err.message || err}`);
    }
  };

  const handleDeleteReport = async (id: string) => {
    const confirmed = await confirmModal({
      title: 'Delete Question Report',
      message: 'Delete this question report permanently?',
      confirmText: 'Delete',
      isDanger: true,
    });
    if (!confirmed) return;

    try {
      await feedbackService.deleteQuestionReport(id);
      queryClient.invalidateQueries({ queryKey: ['admin-question-reports'] });
      toast.success('Report deleted successfully');
    } catch (err: any) {
      toast.error(`Failed to delete report: ${err.message || err}`);
    }
  };

  // --- CONTACT MESSAGE ACTIONS ---
  const handleUpdateContactStatus = async (
    id: string,
    status: ContactMessageStatus,
    adminNotes?: string
  ) => {
    try {
      await feedbackService.updateContactStatus(id, status, adminNotes);
      queryClient.invalidateQueries({ queryKey: ['admin-contact-messages'] });
      toast.success(`Message marked as ${status}`);
    } catch (err: any) {
      toast.error(`Failed to update message status: ${err.message || err}`);
    }
  };

  const handleDeleteContactMessage = async (id: string) => {
    const confirmed = await confirmModal({
      title: 'Delete Contact Message',
      message: 'Delete this contact message permanently?',
      confirmText: 'Delete',
      isDanger: true,
    });
    if (!confirmed) return;

    try {
      await feedbackService.deleteContactMessage(id);
      queryClient.invalidateQueries({ queryKey: ['admin-contact-messages'] });
      toast.success('Message deleted successfully');
    } catch (err: any) {
      toast.error(`Failed to delete message: ${err.message || err}`);
    }
  };

  // 🛡️ STRICT ADMIN ACCESS PROTECTION: NON-ADMINS GET A 404 PAGE
  if (!isAdmin) {
    return <NotFoundPage />;
  }

  const allExamsCount = companyExamsList.length;
  const pendingExperiencesCount = experiencesList.filter(e => e.status === 'PENDING').length;
  const approvedExperiencesCount = experiencesList.filter(e => e.status === 'APPROVED').length;
  const rejectedExperiencesCount = experiencesList.filter(e => e.status === 'REJECTED').length;

  const openReportsCount = questionReportsList.filter(r => r.status === 'OPEN').length;
  const newContactsCount = contactMessagesList.filter(c => c.status === 'NEW').length;

  const stats = data || {
    totalUsers: registeredUsersList.length || 0,
    totalCompanies: allCompanies.length,
    totalQuestions: dataStore.getQuestions().length,
    totalExperiences: experiencesList.length,
    pendingApprovals: pendingExperiencesCount,
    totalResources: companyExamsList.length || 0,
    totalRoadmaps: 0,
  };

  const statCards = [
    { label: 'Gross Revenue', value: totalGrossRevenue > 0 ? `₹${totalGrossRevenue.toLocaleString('en-IN')}` : '₹0', icon: IndianRupee, color: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/30' },
    { label: 'Registered Students', value: stats.totalUsers, icon: Users, color: 'text-[#0284c7] dark:text-[#38bdf8] bg-[#38bdf8]/15 border-[#38bdf8]/30' },
    { label: 'Target Companies', value: stats.totalCompanies, icon: Building2, color: 'text-[#FD4A32] bg-[#FD4A32]/10 border-[#FD4A32]/25' },
    { label: 'Live Exam Cards', value: allExamsCount, icon: GraduationCap, color: 'text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/30 border-purple-300 dark:border-purple-800' },
    { label: 'OA Questions', value: stats.totalQuestions, icon: BookOpen, color: 'text-[#FD4A32] bg-[#FD4A32]/10 border-[#FD4A32]/25' },
    { label: 'Pending Approvals', value: pendingExperiencesCount, icon: Clock, color: 'text-amber-700 dark:text-amber-400 bg-amber-500/10 border-amber-500/30' },
    { label: 'Question Reports', value: openReportsCount, icon: AlertTriangle, color: 'text-rose-700 dark:text-rose-400 bg-rose-500/10 border-rose-500/30' },
    { label: 'Approved Exp.', value: approvedExperiencesCount, icon: ThumbsUp, color: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/30' },
  ];

  const filteredExperiences = experiencesList.filter(e => {
    if (moderationFilter === 'ALL') return true;
    return e.status === moderationFilter;
  });

  const filteredReports = questionReportsList.filter(r => {
    if (reportsFilter === 'ALL') return true;
    return r.status === reportsFilter;
  });

  const filteredContacts = contactMessagesList.filter(c => {
    if (contactFilter === 'ALL') return true;
    return c.status === contactFilter;
  });

  // 🛡️ Defense-in-Depth Super Admin Protection
  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Header Banner */}
      <div className="relative rounded-[24px] bg-[#F8F9FA] dark:bg-[#1e1f22] p-6 sm:p-8 border border-[#E9ECEF] dark:border-[#2b2d31] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 border border-purple-300 dark:border-purple-700 text-purple-900 dark:text-purple-300 text-[11px] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-700 dark:text-purple-300" />
            Authenticated Administrator Master Management Center
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1f1b17] dark:text-[#e3e3e3] tracking-tight">
            MockFolder Master Admin Console
          </h1>
          <p className="text-[#444748] dark:text-[#a6adbb] text-sm leading-relaxed font-sans">
            Full control center for company papers, student experience moderation, question reports, contact inquiries, and analytics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/colleges"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all shrink-0"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Colleges &amp; TPOs</span>
          </Link>
          <Link
            to="/admin/bulk-import"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-purple-700 hover:bg-purple-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Bulk Import</span>
          </Link>
          <Link
            to="/admin/technical"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-indigo-700 hover:bg-indigo-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all shrink-0"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Technical Hub</span>
          </Link>
          <Link
            to="/admin/interview"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-teal-700 hover:bg-teal-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all shrink-0"
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Interview Prep</span>
          </Link>
          <button
            onClick={() => setAdminTab('moderation')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all shrink-0"
          >
            <Clock className="w-3.5 h-3.5 text-amber-200" />
            <span>Moderation ({pendingExperiencesCount})</span>
          </button>
          <button
            onClick={() => setAdminTab('question-reports')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all shrink-0"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-200" />
            <span>Reports ({openReportsCount})</span>
          </button>
          <button
            onClick={() => setAdminTab('mock-blueprints')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
            <span>Blueprints</span>
          </button>
          <button
            onClick={() => setAdminTab('question-bank')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-cyan-700 hover:bg-cyan-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all shrink-0 cursor-pointer"
          >
            <Database className="w-3.5 h-3.5 text-cyan-200" />
            <span>Question Bank (500/Topic)</span>
          </button>
          <button
            onClick={() => setAdminTab('contact-messages')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all shrink-0"
          >
            <Mail className="w-3.5 h-3.5 text-blue-200" />
            <span>Inquiries ({newContactsCount})</span>
          </button>
        </div>
      </div>

      {/* Primary Control Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto bg-[#ffffff] dark:bg-[#1e1f22] p-2 rounded-[18px] border border-[#E9ECEF] dark:border-[#2b2d31] shadow-sm">
        <button
          onClick={() => setAdminTab('manage-exams')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
            adminTab === 'manage-exams'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <Layers className={`w-3.5 h-3.5 ${adminTab === 'manage-exams' ? 'text-purple-300' : 'text-purple-600 dark:text-purple-400'}`} />
          <span>Company &amp; Exam Modules</span>
        </button>

        <button
          onClick={() => setAdminTab('mock-blueprints')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            adminTab === 'mock-blueprints'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${adminTab === 'mock-blueprints' ? 'text-purple-300' : 'text-emerald-600 dark:text-emerald-400'}`} />
          <span>Mock Exam Blueprints</span>
        </button>

        <button
          onClick={() => setAdminTab('question-bank')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            adminTab === 'question-bank'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <Database className={`w-3.5 h-3.5 ${adminTab === 'question-bank' ? 'text-purple-300' : 'text-cyan-600 dark:text-cyan-400'}`} />
          <span>Question Bank Workspace</span>
        </button>

        <Link
          to="/admin/colleges"
          className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap text-[#FD4A32] hover:bg-orange-50 dark:hover:bg-orange-950/30 border border-orange-500/20"
        >
          <Building2 className="w-3.5 h-3.5 text-[#FD4A32]" />
          <span className="font-extrabold">Colleges &amp; TPO Admins</span>
          <ArrowRight className="w-3 h-3 ml-0.5 text-[#FD4A32]" />
        </Link>

        <button
          onClick={() => setAdminTab('moderation')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
            adminTab === 'moderation'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <ShieldCheck className={`w-3.5 h-3.5 ${adminTab === 'moderation' ? 'text-purple-300' : 'text-purple-600 dark:text-purple-400'}`} />
          <span>Experiences Queue</span>
          {pendingExperiencesCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500 text-black font-extrabold">
              {pendingExperiencesCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setAdminTab('question-reports')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
            adminTab === 'question-reports'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <AlertTriangle className={`w-3.5 h-3.5 ${adminTab === 'question-reports' ? 'text-rose-200' : 'text-rose-600 dark:text-rose-400'}`} />
          <span>Question Reports</span>
          {openReportsCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500 text-white font-extrabold">
              {openReportsCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setAdminTab('contact-messages')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
            adminTab === 'contact-messages'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <Mail className={`w-3.5 h-3.5 ${adminTab === 'contact-messages' ? 'text-blue-200' : 'text-blue-600 dark:text-blue-400'}`} />
          <span>Contact Inquiries</span>
          {newContactsCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-blue-500 text-white font-extrabold">
              {newContactsCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setAdminTab('create-company')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
            adminTab === 'create-company'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <Building2 className={`w-3.5 h-3.5 ${adminTab === 'create-company' ? 'text-purple-300' : 'text-purple-600 dark:text-purple-400'}`} />
          <span>Add Company & Exam Card</span>
        </button>

        <button
          onClick={() => setAdminTab('create-question')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
            adminTab === 'create-question'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <BookOpen className={`w-3.5 h-3.5 ${adminTab === 'create-question' ? 'text-purple-300' : 'text-purple-600 dark:text-purple-400'}`} />
          <span>Add OA Question</span>
        </button>

        <button
          onClick={() => setAdminTab('create-resource')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
            adminTab === 'create-resource'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${adminTab === 'create-resource' ? 'text-purple-300' : 'text-purple-600 dark:text-purple-400'}`} />
          <span>Add Resource</span>
        </button>

        <button
          onClick={() => setAdminTab('users')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
            adminTab === 'users'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <Users className={`w-3.5 h-3.5 ${adminTab === 'users' ? 'text-purple-300' : 'text-purple-600 dark:text-purple-400'}`} />
          <span>Users &amp; Purchases</span>
          {registeredUsersList.length > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-purple-200 dark:bg-purple-800 text-purple-900 dark:text-purple-100 font-extrabold">
              {registeredUsersList.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setAdminTab('metrics')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
            adminTab === 'metrics'
              ? 'bg-purple-900 text-white shadow-sm'
              : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
          }`}
        >
          <Activity className={`w-3.5 h-3.5 ${adminTab === 'metrics' ? 'text-purple-300' : 'text-purple-600 dark:text-purple-400'}`} />
          <span>Platform Metrics</span>
        </button>
      </div>

      {/* 🥞 TAB 1: MANAGE EXAM SUB-MODULES & COMPANY DIRECTORY */}
      {adminTab === 'manage-exams' && (
        <div className="space-y-6">
          {/* Company Quick Selector Cards */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">
              Choose Target Company to Edit:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {allCompanies.map((c) => {
                const isSelected = c.slug === selectedCompanySlug;
                return (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCompanySlug(c.slug)}
                    className={`p-3.5 rounded-[18px] border text-left transition-all ${
                      isSelected
                        ? 'bg-purple-900 text-white border-purple-900 shadow-md scale-[1.02]'
                        : 'bg-[#ffffff] dark:bg-[#1e1f22] text-[#1f1b17] dark:text-[#e3e3e3] border-[#E9ECEF] dark:border-[#2b2d31] hover:border-purple-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm block truncate">{c.name}</span>
                      {isSelected && <span className="text-[10px] bg-purple-700 text-white px-2 py-0.5 rounded-full font-bold">Selected</span>}
                    </div>
                    <span className={`text-[11px] block truncate ${isSelected ? 'text-purple-200' : 'text-[#747878] dark:text-[#6e7278]'}`}>
                      {c.industry || 'IT Services'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Selected Company Management Toolbar */}
          <div className="bg-[#F8F9FA] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[24px] p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-[#747878] dark:text-[#6e7278] uppercase tracking-wider block">Editing Company:</span>
                <h3 className="font-display text-lg font-black text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-tight">
                  {selectedCompanySlug}
                </h3>
              </div>
            </div>

            <Link
              to={`/companies/${selectedCompanySlug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-purple-900 hover:bg-purple-800 text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0 shadow-md"
            >
              <span>Open Public Page for {selectedCompanySlug.toUpperCase()}</span>
              <ArrowRight className="w-3.5 h-3.5 text-purple-300" />
            </Link>
          </div>

          {/* Sub-Module CRUD Navigation Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto bg-[#ffffff] dark:bg-[#1e1f22] p-2 rounded-[18px] border border-[#E9ECEF] dark:border-[#2b2d31] shadow-sm">
            {[
              { id: 'exams', label: '🎓 Exam Cards & Text Editors (Shown on /questions)', count: companyExamsList.length },
              { id: 'overview', label: '🏢 Company Overview', count: 1 },
            ].map((tab) => {
              const isActive = crudSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCrudSection(tab.id as any)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-purple-900 text-white shadow-sm'
                      : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] hover:bg-[#F8F9FA] dark:hover:bg-[#2b2d31]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-purple-700 text-white' : 'bg-[#E9ECEF] dark:bg-[#383a40] text-[#1f1b17] dark:text-[#e3e3e3]'}`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* SECTION 1: EXAM CARDS & TEXT-BASED MARKDOWN CRUD */}
          {crudSection === 'exams' && (
            <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 space-y-6 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#1f1b17] dark:text-[#e3e3e3]">
                    Exam Cards & Markdown Content for {selectedCompanySlug.toUpperCase()}
                  </h3>
                  <p className="text-xs text-[#747878] dark:text-[#a6adbb]">
                    Exam cards automatically display on the <strong>/questions</strong> page. Click edit to modify the exam syllabus markdown and old papers content.
                  </p>
                </div>
              </div>

              {/* Current Exam Cards List */}
              <div className="space-y-4">
                {companyExamsList.map((exam) => (
                  <div key={exam.id} className="p-5 bg-[#F8F9FA]/60 dark:bg-[#141517]/60 rounded-[20px] border border-[#E9ECEF] dark:border-[#2b2d31] space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
                      <div>
                        <h4 className="font-bold text-base text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-2">
                          <GraduationCap className="w-5 h-5 text-[#FD4A32] dark:text-[#FD4A32]" />
                          <span>{exam.name}</span>
                          {exam.isHidden && (
                            <span className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30 text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1">
                              <EyeOff className="w-3 h-3" /> Draft / Hidden
                            </span>
                          )}
                        </h4>
                        <span className="text-xs text-[#747878] dark:text-[#a6adbb]">{exam.badge || 'Official Campus Drive'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={async () => {
                            await examService.toggleExamVisibility(exam.id, !exam.isHidden);
                            queryClient.invalidateQueries({ queryKey: ['live-exams'] });
                            queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
                          }}
                          className={`px-3 py-1.5 text-[11px] font-bold rounded-full transition-colors flex items-center gap-1 shadow-xs cursor-pointer ${
                            exam.isHidden
                              ? 'bg-amber-600 hover:bg-amber-700 text-white'
                              : 'bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700'
                          }`}
                          title={exam.isHidden ? "Click to make this exam visible to students" : "Click to hide this exam from students"}
                        >
                          {exam.isHidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          <span>{exam.isHidden ? 'Publish' : 'Hide'}</span>
                        </button>
                        <Link
                          to={`/companies/${exam.companySlug}/oldpapers`}
                          className="px-3.5 py-1.5 bg-[#FD4A32] hover:bg-[#005237] text-white text-[11px] font-bold rounded-full transition-colors flex items-center gap-1"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>View Old Papers ➔</span>
                        </Link>
                        <button onClick={() => setEditingExam(exam)} className="px-3 py-1.5 bg-purple-900 hover:bg-purple-800 text-white text-[11px] font-bold rounded-full transition-colors flex items-center gap-1">
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Markdown</span>
                        </button>
                        <button onClick={() => handleDeleteExam(exam.id)} className="text-rose-600 hover:text-rose-800 p-1.5" title="Delete Exam Module">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-[#ffffff] dark:bg-[#1e1f22] rounded-xl border border-[#E9ECEF] dark:border-[#2b2d31] space-y-1">
                        <span className="font-bold text-[#1f1b17] dark:text-[#e3e3e3] block">About Exam (Syllabus & Pattern):</span>
                        <p className="text-[#444748] dark:text-[#a6adbb] line-clamp-3 font-mono text-[11px]">{exam.content}</p>
                      </div>
                      <div className="p-3 bg-[#ffffff] dark:bg-[#1e1f22] rounded-xl border border-[#E9ECEF] dark:border-[#2b2d31] space-y-1">
                        <span className="font-bold text-[#1f1b17] dark:text-[#e3e3e3] block">Old Papers & PYQs:</span>
                        <p className="text-[#444748] dark:text-[#a6adbb] line-clamp-3 font-mono text-[11px]">{exam.oldPapers}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Exam Card Form */}
              <div className="p-5 bg-[#F8F9FA] dark:bg-[#141517] rounded-[22px] border border-[#E9ECEF] dark:border-[#2b2d31] space-y-4">
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#1f1b17] dark:text-[#e3e3e3]">
                  + Add New Exam Card to {selectedCompanySlug.toUpperCase()}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Exam Name (e.g. TCS NQT 2026 Placement Papers)"
                    value={newExamCard.name}
                    onChange={(e) => setNewExamCard({ ...newExamCard, name: e.target.value })}
                    className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3 py-2 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]"
                  />
                  <input
                    type="text"
                    placeholder="Drive Badge (e.g. Official Campus Drive 2026)"
                    value={newExamCard.badge}
                    onChange={(e) => setNewExamCard({ ...newExamCard, badge: e.target.value })}
                    className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3 py-2 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]"
                  />
                </div>
                <div className="pt-1">
                  <label className="flex items-center gap-2 text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newExamCard.isHidden}
                      onChange={(e) => setNewExamCard({ ...newExamCard, isHidden: e.target.checked })}
                      className="rounded border-[#c4c7c7] text-[#FD4A32] focus:ring-[#FD4A32]"
                    />
                    <span>Hide Exam from Students (Draft Mode - Admin only)</span>
                  </label>
                </div>
                <RichTextEditor
                  title="About Exam Markdown (Syllabus & Pattern)"
                  value={newExamCard.content}
                  onChange={(val) => setNewExamCard({ ...newExamCard, content: val })}
                  placeholder="Write exam pattern, syllabus, and selection stages..."
                />
                <RichTextEditor
                  title="Old Papers & PYQs Markdown"
                  value={newExamCard.oldPapers}
                  onChange={(val) => setNewExamCard({ ...newExamCard, oldPapers: val })}
                  placeholder="Write memory-based questions, old papers, and solutions..."
                />
                <button
                  onClick={handleAddExamCardAdmin}
                  className="px-5 py-2.5 bg-[#FD4A32] hover:bg-[#005237] text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
                >
                  + Add Exam Card Live to /questions
                </button>
              </div>
            </div>
          )}

          {/* SECTION 2: COMPANY OVERVIEW */}
          {crudSection === 'overview' && (
            <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between pb-2 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#1f1b17] dark:text-[#e3e3e3]">Company Overview & Description</h3>
                  <p className="text-xs text-[#747878] dark:text-[#a6adbb]">Edit company overview text for {selectedCompanySlug.toUpperCase()}</p>
                </div>
                {overviewSavedNotice && (
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Saved Live!
                  </span>
                )}
              </div>

              <RichTextEditor
                title={`Company Overview & Markdown Content (${selectedCompanySlug.toUpperCase()})`}
                value={adminOverviewInput}
                onChange={setAdminOverviewInput}
                placeholder="Enter company description overview..."
              />
              <button
                onClick={handleSaveCompanyOverviewAdmin}
                className="px-5 py-2.5 bg-[#FD4A32] hover:bg-[#E0351D] text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
              >
                ✔ Save Overview Live
              </button>
            </div>
          )}
        </div>
      )}

      {/* 🛡️ TAB 2: STUDENT EXPERIENCES MODERATION QUEUE */}
      {adminTab === 'moderation' && (
        <div className="bg-white dark:bg-[#141414] border border-[#E9ECEF] dark:border-[#242424] rounded-lg p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="space-y-1 pb-3 border-b border-[#E9ECEF] dark:border-[#242424]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#121417] dark:text-[#FFFFFF] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                Student Experiences Moderation Queue
              </h2>
              <span className="text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded border border-amber-500/20">
                {pendingExperiencesCount} Action Required
              </span>
            </div>
            <p className="text-xs text-[#868E96] dark:text-[#555555] font-sans">
              Review student interview submissions. Approving a submission makes it immediately live for all students on the <strong>/experiences</strong> feed.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto bg-[#F8F9FA] dark:bg-[#0C0C0C] p-1 rounded-md border border-[#E9ECEF] dark:border-[#242424]">
            {[
              { id: 'PENDING', label: `Pending Approvals (${pendingExperiencesCount})` },
              { id: 'APPROVED', label: `Approved Live (${approvedExperiencesCount})` },
              { id: 'REJECTED', label: `Disapproved (${rejectedExperiencesCount})` },
              { id: 'ALL', label: `All Submissions (${experiencesList.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setModerationFilter(tab.id as any)}
                className={`px-3 py-1 rounded text-xs font-display font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  moderationFilter === tab.id
                    ? 'bg-[#121417] dark:bg-white text-white dark:text-black shadow-xs'
                    : 'text-[#868E96] dark:text-[#555555] hover:text-[#121417] dark:hover:text-[#FFFFFF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Submissions List */}
          {filteredExperiences.length === 0 ? (
            <div className="py-12 text-center space-y-1.5 bg-[#F8F9FA] dark:bg-[#0C0C0C] rounded-lg border border-[#E9ECEF] dark:border-[#242424]">
              <CheckCircle2 className="w-6 h-6 text-[#FD4A32] dark:text-[#FD4A32] mx-auto" />
              <h4 className="font-display font-bold text-xs text-[#121417] dark:text-[#FFFFFF]">No Submissions in this Filter</h4>
              <p className="text-xs text-[#868E96] dark:text-[#555555]">All student interview submissions have been moderated!</p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredExperiences.map((exp) => (
                <div key={exp.id} className="p-4 bg-white dark:bg-[#141414] rounded-lg border border-[#E9ECEF] dark:border-[#242424] space-y-3 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#E9ECEF] dark:border-[#242424]">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-display font-extrabold text-sm text-[#121417] dark:text-[#FFFFFF]">{exp.companyName} - {exp.role}</span>
                        <span className={`text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                          exp.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20' :
                          exp.status === 'REJECTED' ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20' :
                          'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20'
                        }`}>
                          {exp.status}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#868E96] dark:text-[#555555] font-sans">
                        Submitted by <strong>{exp.studentName}</strong> ({exp.college}) • Class of {exp.year}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {exp.status !== 'APPROVED' && (
                        <button
                          onClick={() => handleUpdateExperienceStatus(exp.id, 'APPROVED')}
                          className="px-3 py-1.5 bg-[#FD4A32] hover:bg-[#E0351D] text-black text-xs font-display font-bold uppercase tracking-wider rounded-md transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
                        >
                          <ThumbsUp className="w-3 h-3" />
                          <span>Approve & Publish</span>
                        </button>
                      )}
                      {exp.status !== 'REJECTED' && (
                        <button
                          onClick={() => handleDeclineExperiencePrompt(exp.id)}
                          className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-display font-bold uppercase tracking-wider rounded-md transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
                          title="Decline submission with optional note"
                        >
                          <ThumbsDown className="w-3 h-3" />
                          <span>Decline</span>
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteExperience(exp.id)}
                        className="text-rose-600 hover:text-rose-700 p-1.5 rounded transition-colors"
                        title="Delete Experience"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Rounds Detail Preview */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-display font-bold text-[#868E96] dark:text-[#555555] block uppercase tracking-wider">Interview Breakdown & Rounds Details:</span>
                    <div className="space-y-2">
                      {exp.rounds.map((r, rIdx) => {
                        const isGeneric = !r.roundTitle || ['Interview Rounds & Details', 'Interview Breakdown & Rounds Details'].includes(r.roundTitle);
                        return (
                          <div key={rIdx} className="p-3 bg-[#F8F9FA] dark:bg-[#0C0C0C] rounded-md border border-[#E9ECEF] dark:border-[#242424] space-y-1">
                            {!isGeneric && (
                              <span className="font-display font-bold text-xs text-[#FD4A32] dark:text-[#FD4A32] block uppercase tracking-wider">{r.roundTitle}</span>
                            )}
                            <ContentRenderer
                              content={r.details}
                              className="text-xs font-sans text-[#121417] dark:text-[#FFFFFF]"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ⚠️ TAB: QUESTION ISSUE REPORTS */}
      {adminTab === 'question-reports' && (
        <div className="bg-white dark:bg-[#141414] border border-[#E9ECEF] dark:border-[#242424] rounded-lg p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="space-y-1 pb-3 border-b border-[#E9ECEF] dark:border-[#242424]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#121417] dark:text-[#FFFFFF] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                Reported Question Issues & Corrections
              </h2>
              <span className="text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded border border-rose-500/20">
                {openReportsCount} Open Reports
              </span>
            </div>
            <p className="text-xs text-[#868E96] dark:text-[#555555] font-sans">
              Review issues flagged by students (wrong answers, unclear explanations, typos, or outdated patterns).
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto bg-[#F8F9FA] dark:bg-[#0C0C0C] p-1 rounded-md border border-[#E9ECEF] dark:border-[#242424]">
            {[
              { id: 'OPEN', label: `Open Issues (${openReportsCount})` },
              { id: 'RESOLVED', label: `Resolved (${questionReportsList.filter(r => r.status === 'RESOLVED').length})` },
              { id: 'DISMISSED', label: `Dismissed (${questionReportsList.filter(r => r.status === 'DISMISSED').length})` },
              { id: 'ALL', label: `All Reports (${questionReportsList.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setReportsFilter(tab.id as any)}
                className={`px-3 py-1 rounded text-xs font-display font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  reportsFilter === tab.id
                    ? 'bg-[#121417] dark:bg-white text-white dark:text-black shadow-xs'
                    : 'text-[#868E96] dark:text-[#555555] hover:text-[#121417] dark:hover:text-[#FFFFFF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Reports List */}
          {reportsLoading ? (
            <div className="py-12 text-center text-xs text-[#868E96]">Loading reports...</div>
          ) : filteredReports.length === 0 ? (
            <div className="py-12 text-center space-y-1.5 bg-[#F8F9FA] dark:bg-[#0C0C0C] rounded-lg border border-[#E9ECEF] dark:border-[#242424]">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto" />
              <h4 className="font-display font-bold text-xs text-[#121417] dark:text-[#FFFFFF]">
                No Question Reports Found
              </h4>
              <p className="text-xs text-[#868E96] dark:text-[#555555]">
                {reportsFilter === 'OPEN' ? 'All reported question issues are resolved!' : 'No reports in this category.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredReports.map((report) => (
                <div
                  key={report.id}
                  className="p-4 bg-white dark:bg-[#141414] rounded-lg border border-[#E9ECEF] dark:border-[#242424] space-y-3 shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#E9ECEF] dark:border-[#242424]">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-display font-bold text-xs px-2 py-0.5 rounded bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20">
                          {report.issue_type.replace(/_/g, ' ')}
                        </span>
                        {report.company_slug && (
                          <span className="text-[10px] font-bold text-[#FD4A32] bg-[#FD4A32]/10 px-2 py-0.5 rounded uppercase">
                            {report.company_slug}
                          </span>
                        )}
                        {report.topic_id && (
                          <span className="text-[10px] font-semibold text-[#868E96] dark:text-[#555555]">
                            Topic: {report.topic_id}
                          </span>
                        )}
                        <span
                          className={`text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            report.status === 'RESOLVED'
                              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20'
                              : report.status === 'DISMISSED'
                              ? 'bg-gray-500/10 text-gray-700 dark:text-gray-300 border-gray-500/20'
                              : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20'
                          }`}
                        >
                          {report.status}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#868E96] dark:text-[#555555] font-sans mt-1 block">
                        Reported by: <strong>{report.reporter_email || 'Anonymous Student'}</strong> • {new Date(report.created_at).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {report.status === 'OPEN' && (
                        <>
                          <button
                            onClick={() => handleUpdateReportStatus(report.id, 'RESOLVED')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-display font-bold uppercase tracking-wider rounded-md transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Mark Resolved</span>
                          </button>
                          <button
                            onClick={() => handleUpdateReportStatus(report.id, 'DISMISSED')}
                            className="px-3 py-1.5 bg-[#F8F9FA] dark:bg-[#242424] hover:bg-[#E9ECEF] text-[#121417] dark:text-[#FFFFFF] text-xs font-display font-bold uppercase tracking-wider rounded-md border border-[#E9ECEF] dark:border-[#383838] transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <XCircle className="w-3 h-3 text-[#868E96]" />
                            <span>Dismiss</span>
                          </button>
                        </>
                      )}
                      {report.status !== 'OPEN' && (
                        <button
                          onClick={() => handleUpdateReportStatus(report.id, 'OPEN')}
                          className="px-3 py-1.5 bg-[#F8F9FA] dark:bg-[#242424] text-xs font-bold text-[#868E96] hover:text-[#121417] dark:hover:text-[#FFFFFF] rounded-md border border-[#E9ECEF] dark:border-[#383838] transition-colors cursor-pointer"
                        >
                          Reopen
                        </button>
                      )}
                      {report.reporter_email && (
                        <a
                          href={`mailto:${encodeURIComponent(report.reporter_email)}?subject=${encodeURIComponent('MockFolder: Issue Resolved for Reported Question')}&body=${encodeURIComponent(`Hi,\n\nThank you for reporting the issue on MockFolder regarding:\n"${report.question_statement || 'Question'}"\n\nOur curriculum team has reviewed and resolved the question.\n\nBest regards,\nMockFolder Editorial Team`)}`}
                          className="px-2.5 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-md border border-blue-500/30 flex items-center gap-1.5 transition-colors"
                          title="Notify student via email"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Email Student</span>
                        </a>
                      )}
                      <button
                        onClick={() => handleDeleteReport(report.id)}
                        className="text-rose-600 hover:text-rose-700 p-1.5 rounded transition-colors cursor-pointer"
                        title="Delete Report"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Question Statement */}
                  <div className="p-3 bg-[#F8F9FA] dark:bg-[#0C0C0C] rounded-md border border-[#E9ECEF] dark:border-[#242424] space-y-1">
                    <span className="text-[9px] font-display font-bold text-[#868E96] dark:text-[#555555] block uppercase tracking-wider">
                      Question Statement:
                    </span>
                    <p className="text-xs text-[#121417] dark:text-[#FFFFFF] font-sans">
                      {report.question_statement}
                    </p>
                  </div>

                  {/* User Note / Details */}
                  {report.details && (
                    <div className="p-3 bg-amber-500/5 dark:bg-amber-500/5 rounded-md border border-amber-500/20 space-y-1">
                      <span className="text-[9px] font-display font-bold text-amber-600 dark:text-amber-400 block uppercase tracking-wider">
                        Student Explanation / Feedback:
                      </span>
                      <p className="text-xs text-[#121417] dark:text-[#e3e3e3] font-sans">
                        {report.details}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 📬 TAB: CONTACT INQUIRIES */}
      {adminTab === 'contact-messages' && (
        <div className="bg-white dark:bg-[#141414] border border-[#E9ECEF] dark:border-[#242424] rounded-lg p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="space-y-1 pb-3 border-b border-[#E9ECEF] dark:border-[#242424]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#121417] dark:text-[#FFFFFF] flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500" />
                Contact Inquiries & Student Messages
              </h2>
              <span className="text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded border border-blue-500/20">
                {newContactsCount} New Inquiries
              </span>
            </div>
            <p className="text-xs text-[#868E96] dark:text-[#555555] font-sans">
              Direct inquiries from the <strong>/contact</strong> page regarding payment activation, company requests, or platform support.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto bg-[#F8F9FA] dark:bg-[#0C0C0C] p-1 rounded-md border border-[#E9ECEF] dark:border-[#242424]">
            {[
              { id: 'NEW', label: `New Inquiries (${newContactsCount})` },
              { id: 'IN_PROGRESS', label: `In Progress (${contactMessagesList.filter(c => c.status === 'IN_PROGRESS').length})` },
              { id: 'RESOLVED', label: `Resolved (${contactMessagesList.filter(c => c.status === 'RESOLVED').length})` },
              { id: 'ALL', label: `All Inquiries (${contactMessagesList.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setContactFilter(tab.id as any)}
                className={`px-3 py-1 rounded text-xs font-display font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  contactFilter === tab.id
                    ? 'bg-[#121417] dark:bg-white text-white dark:text-black shadow-xs'
                    : 'text-[#868E96] dark:text-[#555555] hover:text-[#121417] dark:hover:text-[#FFFFFF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Messages List */}
          {contactLoading ? (
            <div className="py-12 text-center text-xs text-[#868E96]">Loading contact inquiries...</div>
          ) : filteredContacts.length === 0 ? (
            <div className="py-12 text-center space-y-1.5 bg-[#F8F9FA] dark:bg-[#0C0C0C] rounded-lg border border-[#E9ECEF] dark:border-[#242424]">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto" />
              <h4 className="font-display font-bold text-xs text-[#121417] dark:text-[#FFFFFF]">
                No Inquiries in this Category
              </h4>
              <p className="text-xs text-[#868E96] dark:text-[#555555]">
                {contactFilter === 'NEW' ? 'All contact inquiries have been replied to or processed!' : 'No messages found.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredContacts.map((msg) => (
                <div
                  key={msg.id}
                  className="p-4 bg-white dark:bg-[#141414] rounded-lg border border-[#E9ECEF] dark:border-[#242424] space-y-3 shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#E9ECEF] dark:border-[#242424]">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-display font-extrabold text-sm text-[#121417] dark:text-[#FFFFFF]">
                          {msg.name}
                        </span>
                        <a
                          href={`mailto:${msg.email}`}
                          className="text-xs text-[#FD4A32] dark:text-[#FD4A32] hover:underline flex items-center gap-1 font-sans"
                        >
                          <Mail className="w-3 h-3" />
                          <span>{msg.email}</span>
                        </a>
                        <span
                          className={`text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            msg.status === 'RESOLVED'
                              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20'
                              : msg.status === 'IN_PROGRESS'
                              ? 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20'
                              : 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20'
                          }`}
                        >
                          {msg.status}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#868E96] dark:text-[#555555] font-sans mt-0.5 block">
                        Subject: <strong>{msg.subject}</strong> • Received: {new Date(msg.created_at).toLocaleDateString()} at {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <a
                        href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                        className="px-3 py-1.5 bg-[#FD4A32] hover:bg-[#E0351D] text-black text-xs font-display font-bold uppercase tracking-wider rounded-md transition-colors flex items-center gap-1.5 shadow-xs"
                        title="Open email client to reply directly"
                      >
                        <Mail className="w-3 h-3" />
                        <span>Reply via Email</span>
                      </a>
                      {msg.status !== 'RESOLVED' && (
                        <button
                          onClick={() => handleUpdateContactStatus(msg.id, 'RESOLVED')}
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-display font-bold uppercase tracking-wider rounded-md transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Mark Resolved</span>
                        </button>
                      )}
                      {msg.status === 'NEW' && (
                        <button
                          onClick={() => handleUpdateContactStatus(msg.id, 'IN_PROGRESS')}
                          className="px-2.5 py-1.5 bg-[#F8F9FA] dark:bg-[#242424] hover:bg-[#E9ECEF] text-[#121417] dark:text-[#FFFFFF] text-xs font-semibold rounded-md border border-[#E9ECEF] dark:border-[#383838] transition-colors cursor-pointer"
                        >
                          Mark In Progress
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteContactMessage(msg.id)}
                        className="text-rose-600 hover:text-rose-700 p-1.5 rounded transition-colors cursor-pointer"
                        title="Delete Message"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Message Body */}
                  <div className="p-3 bg-[#F8F9FA] dark:bg-[#0C0C0C] rounded-md border border-[#E9ECEF] dark:border-[#242424] space-y-1">
                    <span className="text-[9px] font-display font-bold text-[#868E96] dark:text-[#555555] block uppercase tracking-wider">
                      Message Content:
                    </span>
                    {(() => {
                      const urlMatch = msg.message.match(/(?:\/api\/upload-support-attachment\?path=[^\s]+|https?:\/\/[^\s]+(?:\/public_assets\/[^\s]+|\.png|\.jpg|\.jpeg|\.webp|\.gif))/i);
                      const cleanText = urlMatch ? msg.message.replace(/📷 Attached Screenshot(?: \/ Proof)?:\s*(?:\/api\/upload-support-attachment\?path=[^\s]+|https?:\/\/[^\s]+)/i, '').trim() : msg.message;
                      return (
                        <div className="space-y-2">
                          <p className="text-xs text-[#121417] dark:text-[#FFFFFF] font-sans whitespace-pre-wrap leading-relaxed">
                            {cleanText}
                          </p>
                          {urlMatch && (
                            <div className="pt-1.5 border-t border-[#E9ECEF]/60 dark:border-[#242424]/60">
                              <span className="text-[9px] font-display font-bold text-[#FD4A32] block uppercase tracking-wider mb-1">
                                Attached Screenshot / Evidence:
                              </span>
                              <ProtectedSupportAttachment rawUrl={urlMatch[0]} />
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 🎯 TAB: MOCK EXAM BLUEPRINTS */}
      {adminTab === 'mock-blueprints' && (
        <div className="space-y-6">
          <AdminBlueprintManager />
        </div>
      )}

      {/* 📚 TAB: QUESTION BANK WORKSPACE */}
      {adminTab === 'question-bank' && (
        <div className="space-y-6">
          <AdminQuestionBankPage />
        </div>
      )}

      {/* 🏢 TAB 3: STREAMLINED 2-STEP COMPANY & EXAM ONBOARDING */}
      {adminTab === 'create-company' && (
        <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="space-y-1 pb-4 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-2">
                <Building2 className="w-5 h-5 text-purple-700 dark:text-purple-400" />
                Add Company & Primary Exam Card
              </h2>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-purple-100 dark:bg-purple-900/40 text-purple-900 dark:text-purple-300 rounded-full border border-purple-200 dark:border-purple-700">
                Step {creationStep} of 2
              </span>
            </div>
            <p className="text-xs text-[#747878] dark:text-[#a6adbb]">
              Configure Company Profile and Primary Exam Card (published live to /questions).
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="grid grid-cols-2 gap-3">
            {['1. Company Profile', '2. Exam Card & Markdown Content'].map((stepLabel, idx) => {
              const stepNum = idx + 1;
              const isCurrent = creationStep === stepNum;
              const isDone = creationStep > stepNum;
              return (
                <button
                  key={idx}
                  onClick={() => setCreationStep(stepNum)}
                  className={`py-2.5 px-3 text-center rounded-xl text-xs font-bold transition-all border ${
                    isCurrent
                      ? 'bg-purple-900 text-white border-purple-900'
                      : isDone
                      ? 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-emerald-500/30'
                      : 'bg-[#F8F9FA] dark:bg-[#141517] text-[#747878] dark:text-[#a6adbb] border-[#E9ECEF] dark:border-[#2b2d31]'
                  }`}
                >
                  {stepLabel}
                </button>
              );
            })}
          </div>

          <form onSubmit={handlePublishCompanyPackage} className="space-y-6 pt-2">
            {/* STEP 1: COMPANY PROFILE */}
            {creationStep === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="font-display text-sm font-extrabold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider">Step 1: Company Profile Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase block">Company Name *</label>
                    <input type="text" required placeholder="e.g. Capgemini, Cognizant, Wipro, Google..." value={companyForm.name} onChange={(e) => handleNameChange(e.target.value)} className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase block">URL Slug</label>
                    <input type="text" readOnly value={companyForm.slug} className="w-full bg-[#E9ECEF]/60 dark:bg-[#2b2d31]/60 border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#747878] dark:text-[#a6adbb] font-mono" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase block">Industry</label>
                    <input type="text" placeholder="e.g. IT Services & Consulting" value={companyForm.industry} onChange={(e) => setCompanyForm({ ...companyForm, industry: e.target.value })} className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase block">Official Website URL</label>
                    <input type="url" placeholder="https://..." value={companyForm.website} onChange={(e) => setCompanyForm({ ...companyForm, website: e.target.value })} className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase block">Logo Image URL (Optional)</label>
                  <input type="url" placeholder="https://..." value={companyForm.logoUrl} onChange={(e) => setCompanyForm({ ...companyForm, logoUrl: e.target.value })} className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase block">Overview & Description</label>
                  <textarea rows={3} placeholder="Describe the company recruitment process..." value={companyForm.description} onChange={(e) => setCompanyForm({ ...companyForm, description: e.target.value })} className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]" />
                </div>
                <button type="button" onClick={() => setCreationStep(2)} className="px-5 py-2.5 bg-purple-900 hover:bg-purple-800 text-white text-xs font-bold uppercase rounded-full">Next Step: Exam Card Markdown ➔</button>
              </div>
            )}

            {/* STEP 2: EXAM CARD & MARKDOWN CONTENT */}
            {creationStep === 2 && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="font-display text-sm font-extrabold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider">Step 2: Primary Exam Card & Markdown Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase block">Primary Exam Title *</label>
                    <input type="text" required placeholder="e.g. TCS NQT Placement Papers 2026" value={companyForm.examName} onChange={(e) => setCompanyForm({ ...companyForm, examName: e.target.value })} className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3]" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase block">Drive Badge Name</label>
                    <input type="text" placeholder="e.g. Official Campus Drive 2026" value={companyForm.examBadge} onChange={(e) => setCompanyForm({ ...companyForm, examBadge: e.target.value })} className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3]" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase block">About Exam Markdown Text (Syllabus, Pattern & Rounds)</label>
                  <textarea rows={4} value={companyForm.examContent} onChange={(e) => setCompanyForm({ ...companyForm, examContent: e.target.value })} className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] font-mono" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase block">Old Papers & PYQs Markdown Text</label>
                  <textarea rows={4} value={companyForm.oldPapersContent} onChange={(e) => setCompanyForm({ ...companyForm, oldPapersContent: e.target.value })} className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] font-mono" />
                </div>

                <div className="flex gap-3 pt-3 border-t border-[#E9ECEF] dark:border-[#2b2d31]">
                  <button type="button" onClick={() => setCreationStep(1)} className="px-4 py-2.5 bg-[#F8F9FA] dark:bg-[#141517] text-[#747878] dark:text-[#a6adbb] text-xs font-bold rounded-full">Back</button>
                  <button type="submit" className="px-6 py-3 rounded-full bg-[#FD4A32] hover:bg-[#E0351D] text-white font-bold text-xs uppercase tracking-wider shadow-lg">
                    ✔ Publish Company & Exam Card Live
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      )}

      {/* ❓ TAB 4: ADD NEW OA QUESTION FORM */}
      {adminTab === 'create-question' && (
        <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="space-y-1 pb-4 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
            <h2 className="font-display text-xl font-extrabold text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-700 dark:text-purple-400" />
              Add OA Question to Live Bank
            </h2>
            <p className="text-xs text-[#747878] dark:text-[#a6adbb]">
              Questions added here automatically show up live for all students on the <Link to="/questions" className="underline text-purple-900 dark:text-purple-400 font-bold">/questions</Link> page!
            </p>
          </div>

          {questionSuccess && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-[18px] flex items-center justify-between gap-4 animate-fadeIn">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-[#1f1b17] dark:text-[#e3e3e3]">OA Question Published Live!</h4>
                  <p className="text-xs text-[#E0351D] dark:text-[#FD4A32]">Students can now practice this question in the OA Question Bank.</p>
                </div>
              </div>
              <Link to="/questions" className="px-4 py-2 rounded-full bg-[#000000] dark:bg-[#e3e3e3] text-white dark:text-[#141517] text-xs font-bold uppercase tracking-wider hover:bg-[#FD4A32] dark:hover:bg-white transition-colors shrink-0">
                View Question Bank ➔
              </Link>
            </div>
          )}

          <form onSubmit={handleQuestionSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Question Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Find Longest Palindromic Substring in String"
                  value={questionForm.title}
                  onChange={(e) => setQuestionForm({ ...questionForm, title: e.target.value })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Target Company Exam</label>
                <input
                  type="text"
                  placeholder="e.g. TCS NQT 2026"
                  value={questionForm.companyName}
                  onChange={(e) => setQuestionForm({ ...questionForm, companyName: e.target.value, companySlug: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '-') })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Category</label>
                <select
                  value={questionForm.category}
                  onChange={(e) => setQuestionForm({ ...questionForm, category: e.target.value })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3]"
                >
                  <option value="CODING">Coding</option>
                  <option value="SQL">SQL Query</option>
                  <option value="PSEUDOCODE">Pseudocode</option>
                  <option value="APTITUDE">Aptitude</option>
                  <option value="REASONING">Logical Reasoning</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Difficulty</label>
                <select
                  value={questionForm.difficulty}
                  onChange={(e) => setQuestionForm({ ...questionForm, difficulty: e.target.value })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3]"
                >
                  <option value="EASY">EASY</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HARD">HARD</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Target Role / Tier</label>
                <input
                  type="text"
                  placeholder="e.g. Digital Tier / ASE"
                  value={questionForm.role}
                  onChange={(e) => setQuestionForm({ ...questionForm, role: e.target.value })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Problem Statement *</label>
              <textarea
                rows={3}
                required
                placeholder="Describe the question problem statement..."
                value={questionForm.problemStatement}
                onChange={(e) => setQuestionForm({ ...questionForm, problemStatement: e.target.value })}
                className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Sample Input</label>
                <input
                  type="text"
                  placeholder="e.g. string s = babad"
                  value={questionForm.sampleInput}
                  onChange={(e) => setQuestionForm({ ...questionForm, sampleInput: e.target.value })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278] font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Sample Output / Solution</label>
                <input
                  type="text"
                  placeholder="e.g. bab"
                  value={questionForm.sampleOutput}
                  onChange={(e) => setQuestionForm({ ...questionForm, sampleOutput: e.target.value })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278] font-mono"
                />
              </div>
            </div>

            <button type="submit" className="px-6 py-3 rounded-full bg-[#FD4A32] hover:bg-[#E0351D] text-white font-bold text-xs uppercase tracking-wider shadow-md">
              + Publish Question Live to Bank
            </button>
          </form>
        </div>
      )}

      {/* 🔖 TAB 5: ADD NEW RESOURCE FORM */}
      {adminTab === 'create-resource' && (
        <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="space-y-1 pb-4 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
            <h2 className="font-display text-xl font-extrabold text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-purple-700 dark:text-purple-400" />
              Upload Resource to Vault
            </h2>
            <p className="text-xs text-[#747878] dark:text-[#a6adbb]">
              Resources added here automatically show up live for all users on the <Link to="/resources" className="underline text-purple-900 dark:text-purple-400 font-bold">/resources</Link> page!
            </p>
          </div>

          {resourceSuccess && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-[18px] flex items-center justify-between gap-4 animate-fadeIn">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-[#1f1b17] dark:text-[#e3e3e3]">Resource Added Live to Vault!</h4>
                  <p className="text-xs text-[#E0351D] dark:text-[#FD4A32]">Students can now download and view this resource.</p>
                </div>
              </div>
              <Link to="/resources" className="px-4 py-2 rounded-full bg-[#000000] dark:bg-[#e3e3e3] text-white dark:text-[#141517] text-xs font-bold uppercase tracking-wider hover:bg-[#FD4A32] dark:hover:bg-white transition-colors shrink-0">
                View Resource Library ➔
              </Link>
            </div>
          )}

          <form onSubmit={handleResourceSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Resource Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. TCS NQT Official Memory Placement Paper 2026"
                  value={resourceForm.title}
                  onChange={(e) => setResourceForm({ ...resourceForm, title: e.target.value })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Target Company</label>
                <input
                  type="text"
                  placeholder="e.g. TCS / Accenture / Infosys"
                  value={resourceForm.companyName}
                  onChange={(e) => setResourceForm({ ...resourceForm, companyName: e.target.value })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">Resource Category</label>
                <select
                  value={resourceForm.category}
                  onChange={(e) => setResourceForm({ ...resourceForm, category: e.target.value })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3]"
                >
                  <option value="PDF">PDFs & Notes</option>
                  <option value="YOUTUBE">YouTube Playlists</option>
                  <option value="PRACTICE_WEBSITE">Practice Website</option>
                  <option value="CHEAT_SHEET">Cheat Sheets</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase tracking-wider block">File / Access URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://..."
                  value={resourceForm.url}
                  onChange={(e) => setResourceForm({ ...resourceForm, url: e.target.value })}
                  className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl px-3.5 py-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3] placeholder-[#747878] dark:placeholder-[#6e7278]"
                />
              </div>
            </div>

            <button type="submit" className="px-6 py-3 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs uppercase tracking-wider shadow-md">
              + Publish Resource Live
            </button>
          </form>
        </div>
      )}

      {/* 👥 TAB 5.5: USERS & PURCHASES MANAGEMENT */}
      {adminTab === 'users' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header & Sub-Tab Switcher */}
          <div className="bg-[#ffffff] dark:bg-[#1e1f22] p-5 rounded-[24px] border border-[#E9ECEF] dark:border-[#2b2d31] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <span>Registered Students &amp; Monetization Audit</span>
              </h3>
              <p className="text-xs text-[#747878] dark:text-[#a6adbb]">
                Live synchronization with Supabase <code className="text-purple-600 dark:text-purple-400 font-bold">auth.users</code>, <code className="text-purple-600 dark:text-purple-400 font-bold">profiles</code>, and <code className="text-purple-600 dark:text-purple-400 font-bold">transactions</code>.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-[#F8F9FA] dark:bg-[#141517] p-1.5 rounded-full border border-[#E9ECEF] dark:border-[#2b2d31] overflow-x-auto">
              <button
                onClick={() => setUsersSubTab('users')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  usersSubTab === 'users'
                    ? 'bg-purple-900 text-white shadow-sm'
                    : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3]'
                }`}
              >
                Registered Users ({registeredUsersList.length})
              </button>
              <button
                onClick={() => setUsersSubTab('transactions')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  usersSubTab === 'transactions'
                    ? 'bg-purple-900 text-white shadow-sm'
                    : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3]'
                }`}
              >
                Transactions ({allTransactionsList.length})
              </button>
              <button
                onClick={() => setUsersSubTab('purchases')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  usersSubTab === 'purchases'
                    ? 'bg-purple-900 text-white shadow-sm'
                    : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3]'
                }`}
              >
                Exam Paper Passes ({allPurchasesList.length})
              </button>
              <button
                onClick={() => setUsersSubTab('subscriptions')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  usersSubTab === 'subscriptions'
                    ? 'bg-purple-900 text-white shadow-sm'
                    : 'text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3]'
                }`}
              >
                Pro Subscriptions ({allSubscriptionsList.length})
              </button>
            </div>
          </div>

          {/* SubTab 1: Registered Users */}
          {usersSubTab === 'users' && (() => {
            const getStatsForUser = (u: any): AdminUserStudyStats | null => {
              if (!userStudySummary) return null;
              const byId = u?.id ? userStudySummary.byUserId[String(u.id)] : undefined;
              if (byId) return byId;
              const emailKey = u?.email ? String(u.email).trim().toLowerCase() : '';
              return emailKey ? userStudySummary.byEmail[emailKey] || null : null;
            };

            const formatStudyDuration = (seconds: number): string => {
              const s = Math.max(0, Math.round(seconds || 0));
              if (s === 0) return '0m';
              if (s < 60) return `${s}s`;
              const totalMins = Math.floor(s / 60);
              const hrs = Math.floor(totalMins / 60);
              const remMins = totalMins % 60;
              return hrs > 0 ? `${hrs}h ${remMins}m` : `${totalMins}m`;
            };

            const sortedUsers = [...registeredUsersList].sort((a: any, b: any) => {
              if (userSortBy === 'study7d') {
                const sa = getStatsForUser(a)?.weeklySeconds || 0;
                const sb = getStatsForUser(b)?.weeklySeconds || 0;
                if (sb !== sa) return sb - sa;
              } else if (userSortBy === 'studyTotal') {
                const sa = getStatsForUser(a)?.totalSeconds || 0;
                const sb = getStatsForUser(b)?.totalSeconds || 0;
                if (sb !== sa) return sb - sa;
              }
              return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
            });

            const active7dUsersCount = registeredUsersList.filter(
              (u: any) => (getStatsForUser(u)?.weeklySeconds || 0) > 0
            ).length;
            const total7dStudySeconds = registeredUsersList.reduce(
              (sum: number, u: any) => sum + (getStatsForUser(u)?.weeklySeconds || 0),
              0
            );

            return (
            <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="font-display font-bold text-sm text-[#1f1b17] dark:text-[#e3e3e3]">
                    All Authenticated Users ({registeredUsersList.length})
                  </span>
                  <div className="text-[11px] text-[#747878] dark:text-[#a6adbb] flex flex-wrap items-center gap-2">
                    <span>Synced from Supabase database</span>
                    <span>•</span>
                    <span className="font-semibold text-[#1f1b17] dark:text-[#e3e3e3]">
                      {active7dUsersCount} active (7d)
                    </span>
                    <span>•</span>
                    <span className="font-semibold text-[#FD4A32]">
                      {formatStudyDuration(total7dStudySeconds)} total study (7d)
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-[#F8F9FA] dark:bg-[#141517] p-1 rounded-full border border-[#E9ECEF] dark:border-[#2b2d31] self-start sm:self-auto">
                  {([
                    { id: 'recent', label: 'Newest' },
                    { id: 'study7d', label: 'Top 7d Time' },
                    { id: 'studyTotal', label: 'All-Time' },
                  ] as const).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setUserSortBy(opt.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                        userSortBy === opt.id
                          ? 'bg-[#FD4A32] text-white'
                          : 'text-[#747878] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {sortedUsers.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#747878] dark:text-[#a6adbb]">
                  No registered users found yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E9ECEF] dark:border-[#2b2d31] text-[#747878] dark:text-[#a6adbb] uppercase tracking-wider text-[10px]">
                        <th className="pb-3 px-3">User</th>
                        <th className="pb-3 px-3">Email</th>
                        <th className="pb-3 px-3">Role</th>
                        <th className="pb-3 px-3">Study Time (7d)</th>
                        <th className="pb-3 px-3">Last Active / Focus</th>
                        <th className="pb-3 px-3">Registered On</th>
                        <th className="pb-3 px-3">User ID</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31]">
                      {sortedUsers.map((u: any) => {
                        const tpoInfo = tpoService.findTpoAuthByEmail(u.email);
                        const isTpo = Boolean(tpoInfo) || Boolean(u.is_tpo_admin) || u.role === 'TPO_ADMIN' || u.role === 'tpo';
                        const isSuper = isSuperAdminEmail(u.email) && !isTpo;
                        const stats = getStatsForUser(u);
                        const weeklySec = stats?.weeklySeconds || 0;
                        const totalSec = stats?.totalSeconds || 0;

                        return (
                          <tr key={u.id} className="hover:bg-[#F8F9FA]/40 dark:hover:bg-[#141517]/40 transition-colors">
                            <td className="py-3.5 px-3 flex items-center gap-2.5">
                              {u.avatar_url ? (
                                <img src={u.avatar_url} alt={u.name} className="w-7 h-7 rounded-full object-cover border border-[#E9ECEF] dark:border-[#2b2d31]" />
                              ) : (
                                <div className="w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 font-bold flex items-center justify-center text-xs">
                                  {(u.name || u.email || 'U').charAt(0).toUpperCase()}
                                </div>
                              )}
                              <span className="font-bold text-[#1f1b17] dark:text-[#e3e3e3]">{u.name || (isTpo ? 'TPO Coordinator' : 'Student')}</span>
                            </td>
                            <td className="py-3.5 px-3 text-[#444748] dark:text-[#a6adbb] font-medium">{u.email}</td>
                            <td className="py-3.5 px-3">
                              {isTpo ? (
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-orange-100 text-[#FD4A32] dark:bg-orange-950/50 dark:text-orange-300 border border-orange-300 dark:border-orange-700">
                                  TPO {tpoInfo?.college_code ? `(${tpoInfo.college_code})` : ''}
                                </span>
                              ) : isSuper || u.role === 'admin' ? (
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-purple-100 text-purple-900 dark:bg-purple-900/50 dark:text-purple-300 border border-purple-300 dark:border-purple-700">
                                  Admin
                                </span>
                              ) : (
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                                  Student
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-3 whitespace-nowrap">
                              <div className="flex flex-col">
                                <span
                                  className={`inline-flex items-center gap-1 font-bold text-xs ${
                                    weeklySec > 0
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : 'text-[#747878] dark:text-[#a6adbb]'
                                  }`}
                                >
                                  <Clock className="w-3 h-3 shrink-0" />
                                  {formatStudyDuration(weeklySec)}
                                </span>
                                {totalSec > weeklySec && (
                                  <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
                                    Total: {formatStudyDuration(totalSec)}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3.5 px-3 whitespace-nowrap">
                              {stats?.lastActiveDate ? (
                                <div className="flex flex-col">
                                  <span className="text-xs font-medium text-[#1f1b17] dark:text-[#e3e3e3]">
                                    {new Date(`${stats.lastActiveDate}T00:00:00`).toLocaleDateString()}
                                    {stats.currentStreak > 0 ? ` • 🔥 ${stats.currentStreak}d` : ''}
                                  </span>
                                  {stats.topModuleId && (
                                    <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
                                      {getModuleLabel(stats.topModuleId)}
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span className="text-[11px] text-[#747878] dark:text-[#a6adbb]">—</span>
                              )}
                            </td>
                            <td className="py-3.5 px-3 text-[#747878] dark:text-[#a6adbb]">
                              {u.created_at ? new Date(u.created_at).toLocaleDateString() : 'N/A'}
                            </td>
                            <td className="py-3.5 px-3 text-[10px] font-mono text-[#747878] dark:text-[#a6adbb]">{u.id}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            );
          })()}

          {/* SubTab 2: Payment Transactions */}
          {usersSubTab === 'transactions' && (
            <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-sm text-[#1f1b17] dark:text-[#e3e3e3]">
                  Razorpay &amp; Platform Payment Logs ({allTransactionsList.length})
                </span>
              </div>

              {allTransactionsList.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#747878] dark:text-[#a6adbb]">
                  No payment transactions recorded yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E9ECEF] dark:border-[#2b2d31] text-[#747878] dark:text-[#a6adbb] uppercase tracking-wider text-[10px]">
                        <th className="pb-3 px-3">Customer Email</th>
                        <th className="pb-3 px-3">Plan / Item</th>
                        <th className="pb-3 px-3">Amount</th>
                        <th className="pb-3 px-3">Status</th>
                        <th className="pb-3 px-3">Payment ID</th>
                        <th className="pb-3 px-3">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31]">
                      {allTransactionsList.map((tx: any) => (
                        <tr key={tx.id || tx.payment_id} className="hover:bg-[#F8F9FA]/40 dark:hover:bg-[#141517]/40 transition-colors">
                          <td className="py-3.5 px-3 font-bold text-[#1f1b17] dark:text-[#e3e3e3]">{tx.user_email}</td>
                          <td className="py-3.5 px-3">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 dark:bg-purple-900/40 text-purple-900 dark:text-purple-300">
                              {tx.item_type || 'SINGLE_PAPER'}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 font-extrabold text-[#FD4A32] dark:text-[#FD4A32]">₹{tx.amount}</td>
                          <td className="py-3.5 px-3">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                              {tx.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 font-mono text-[10px] text-[#747878] dark:text-[#a6adbb]">{tx.payment_id}</td>
                          <td className="py-3.5 px-3 text-[#747878] dark:text-[#a6adbb]">
                            {tx.created_at ? new Date(tx.created_at).toLocaleString() : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* SubTab 3: Paper Purchases */}
          {usersSubTab === 'purchases' && (
            <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-sm text-[#1f1b17] dark:text-[#e3e3e3]">
                  Active Exam Paper Unlocks ({allPurchasesList.length})
                </span>
              </div>

              {allPurchasesList.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#747878] dark:text-[#a6adbb]">
                  No exam paper purchases recorded yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E9ECEF] dark:border-[#2b2d31] text-[#747878] dark:text-[#a6adbb] uppercase tracking-wider text-[10px]">
                        <th className="pb-3 px-3">User Email</th>
                        <th className="pb-3 px-3">Exam ID</th>
                        <th className="pb-3 px-3">Amount</th>
                        <th className="pb-3 px-3">Purchased On</th>
                        <th className="pb-3 px-3">Expires On</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31]">
                      {allPurchasesList.map((p: any) => (
                        <tr key={p.id || p.payment_id} className="hover:bg-[#F8F9FA]/40 dark:hover:bg-[#141517]/40 transition-colors">
                          <td className="py-3.5 px-3 font-bold text-[#1f1b17] dark:text-[#e3e3e3]">{p.user_email}</td>
                          <td className="py-3.5 px-3 font-semibold text-purple-700 dark:text-purple-400">{p.exam_id}</td>
                          <td className="py-3.5 px-3 font-extrabold text-[#FD4A32] dark:text-[#FD4A32]">₹{p.amount_paid}</td>
                          <td className="py-3.5 px-3 text-[#747878] dark:text-[#a6adbb]">{p.purchased_at ? new Date(p.purchased_at).toLocaleDateString() : 'N/A'}</td>
                          <td className="py-3.5 px-3 text-emerald-600 dark:text-emerald-400 font-semibold">{p.expires_at ? new Date(p.expires_at).toLocaleDateString() : '1 Year'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* SubTab 4: Pro Subscriptions */}
          {usersSubTab === 'subscriptions' && (
            <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-sm text-[#1f1b17] dark:text-[#e3e3e3]">
                  Active Pro Subscriptions ({allSubscriptionsList.length})
                </span>
              </div>

              {allSubscriptionsList.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#747878] dark:text-[#a6adbb]">
                  No active pro subscriptions recorded yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E9ECEF] dark:border-[#2b2d31] text-[#747878] dark:text-[#a6adbb] uppercase tracking-wider text-[10px]">
                        <th className="pb-3 px-3">User Email</th>
                        <th className="pb-3 px-3">Plan Name</th>
                        <th className="pb-3 px-3">Status</th>
                        <th className="pb-3 px-3">Expires On</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31]">
                      {allSubscriptionsList.map((s: any) => (
                        <tr key={s.id || s.payment_id} className="hover:bg-[#F8F9FA]/40 dark:hover:bg-[#141517]/40 transition-colors">
                          <td className="py-3.5 px-3 font-bold text-[#1f1b17] dark:text-[#e3e3e3]">{s.user_email}</td>
                          <td className="py-3.5 px-3 font-semibold text-purple-700 dark:text-purple-400">{s.plan_name}</td>
                          <td className="py-3.5 px-3">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                              {s.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-emerald-600 dark:text-emerald-400 font-semibold">{s.expires_at ? new Date(s.expires_at).toLocaleDateString() : 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 📊 TAB 6: PLATFORM METRICS */}
      {adminTab === 'metrics' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {statCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={i}
                  className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[24px] p-5 flex items-center justify-between shadow-sm"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] text-[#747878] dark:text-[#a6adbb] block font-bold uppercase tracking-wider">{card.label}</span>
                    <span className="font-display text-2xl font-black text-[#1f1b17] dark:text-[#e3e3e3]">{card.value}</span>
                  </div>
                  <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${card.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Usage, Time-Spent & Cohort Retention Analytics */}
          <AdminRetentionPanel />

          {/* Acquisition, Payment Health/LTV, B2B College Risk, Jobs & Compiler Friction */}
          <AdminDeepAnalyticsPanel />

          {/* Detailed Platform Analytics Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Target Companies & Exams Overview */}
            <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 space-y-4 shadow-sm">
              <h3 className="font-display text-base font-bold text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-purple-700 dark:text-purple-400" />
                <span>Target Companies & Exam Distribution</span>
              </h3>
              <div className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31]">
                {allCompanies.map((comp) => {
                  const compExams = allExamsGlobal.filter((e) => e.companySlug === comp.slug);
                  return (
                    <div key={comp.id} className="py-3 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-xs text-[#1f1b17] dark:text-[#e3e3e3] block">{comp.name}</span>
                        <span className="text-[11px] text-[#747878] dark:text-[#a6adbb]">{comp.industry || 'IT Services'}</span>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-900 dark:text-purple-300 text-[11px] font-extrabold">
                        {compExams.length} Exam Cards
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Moderation Metrics Breakdown */}
            <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 space-y-4 shadow-sm">
              <h3 className="font-display text-base font-bold text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FD4A32] dark:text-[#FD4A32]" />
                <span>Student Submissions Moderation Metrics</span>
              </h3>
              <div className="space-y-3">
                <div className="p-4 bg-[#F8F9FA] dark:bg-[#141517] rounded-[18px] border border-[#E9ECEF] dark:border-[#2b2d31] flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] block">Approved Live Experiences</span>
                    <span className="text-[11px] text-[#747878] dark:text-[#a6adbb]">Visible on /experiences</span>
                  </div>
                  <span className="font-display text-xl font-black text-emerald-600 dark:text-emerald-400">{approvedExperiencesCount}</span>
                </div>

                <div className="p-4 bg-[#F8F9FA] dark:bg-[#141517] rounded-[18px] border border-[#E9ECEF] dark:border-[#2b2d31] flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] block">Pending Admin Moderation</span>
                    <span className="text-[11px] text-[#747878] dark:text-[#a6adbb]">Needs approval or rejection</span>
                  </div>
                  <span className="font-display text-xl font-black text-amber-600 dark:text-amber-400">{pendingExperiencesCount}</span>
                </div>

                <div className="p-4 bg-[#F8F9FA] dark:bg-[#141517] rounded-[18px] border border-[#E9ECEF] dark:border-[#2b2d31] flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] block">Disapproved / Rejected Submissions</span>
                    <span className="text-[11px] text-[#747878] dark:text-[#a6adbb]">Hidden from public view</span>
                  </div>
                  <span className="font-display text-xl font-black text-rose-600 dark:text-rose-400">{rejectedExperiencesCount}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 💰 Revenue & Monetization Intelligence */}
          <AdminCommercePanel
            transactions={allTransactionsList}
            purchases={allPurchasesList}
            subscriptions={allSubscriptionsList}
            exams={allExamsGlobal}
            companies={allCompanies}
          />

          <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 space-y-5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-display text-base font-bold text-[#1f1b17] dark:text-[#e3e3e3]">
                  All-Time Revenue &amp; Archive Summary
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Gross Volume: ₹{totalGrossRevenue.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31] space-y-1">
                <span className="text-[11px] font-bold text-[#747878] dark:text-[#a6adbb] uppercase">Single Paper Passes (₹59)</span>
                <div className="font-display text-2xl font-black text-[#1f1b17] dark:text-[#e3e3e3]">
                  ₹{singlePaperRevenue.toLocaleString('en-IN')}
                </div>
                <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
                  {allTransactionsList.filter((t: any) => isSuccessfulTransaction(t) && isSinglePaperPlan(resolveTransactionPlanCode(t))).length} purchases
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31] space-y-1">
                <span className="text-[11px] font-bold text-[#747878] dark:text-[#a6adbb] uppercase">Pro / Ultra Passes (₹129+)</span>
                <div className="font-display text-2xl font-black text-purple-600 dark:text-purple-400">
                  ₹{proPassRevenue.toLocaleString('en-IN')}
                </div>
                <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
                  {allTransactionsList.filter((t: any) => isSuccessfulTransaction(t) && !isSinglePaperPlan(resolveTransactionPlanCode(t))).length} subscriptions
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31] space-y-1">
                <span className="text-[11px] font-bold text-[#747878] dark:text-[#a6adbb] uppercase">Total Orders Logged</span>
                <div className="font-display text-2xl font-black text-blue-600 dark:text-blue-400">
                  {allTransactionsList.length}
                </div>
                <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
                  Across all payment channels
                </span>
              </div>
            </div>

            {/* Popular Company Archives */}
            {companyUnlocks.length > 0 && (
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-[#747878] dark:text-[#a6adbb] uppercase tracking-wider">
                  Top Purchased Company Archives
                </h4>
                <div className="flex flex-wrap gap-2">
                  {companyUnlocks.slice(0, 8).map(([slug, count]) => (
                    <div
                      key={slug}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#1a1c1e] border border-[#E9ECEF] dark:border-[#2b2d31] text-xs font-bold flex items-center gap-2 shadow-2xs"
                    >
                      <span className="text-[#1f1b17] dark:text-white uppercase">{slug}</span>
                      <span className="px-1.5 py-0.5 rounded-md bg-[#FD4A32]/10 text-[#FD4A32] text-[10px]">
                        {count} unlocks
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 7: COLLEGES & TPO ADMINS MANAGEMENT */}
      {adminTab === 'colleges-tpo' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-orange-500/20 text-[#FD4A32] shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#1f1b17] dark:text-[#e3e3e3]">
                  Colleges &amp; TPO Admins has a dedicated full-width workspace!
                </h4>
                <p className="text-xs text-[#747878] dark:text-[#a6adbb]">
                  Navigate to the dedicated page for an uncluttered layout with full-screen seat capacity and license controls.
                </p>
              </div>
            </div>
            <Link
              to="/admin/colleges"
              className="px-4 py-2 bg-[#FD4A32] hover:bg-[#e03a24] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors shadow-sm"
            >
              <span>Open Dedicated Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <CollegesTpoManager />
        </div>
      )}

      {/* 📝 MODAL: EDIT EXAM MARKDOWN */}
      {editingExam && (
        <div className="fixed inset-0 z-50 bg-[#000000]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] max-w-2xl w-full p-6 space-y-4 shadow-2xl animate-fadeIn max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
              <h3 className="font-display text-base font-bold text-[#1f1b17] dark:text-[#e3e3e3]">
                Edit Exam Card & Markdown Content
              </h3>
              <button onClick={() => setEditingExam(null)} className="text-[#747878] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3]">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#747878] dark:text-[#a6adbb] uppercase">Exam Name</label>
                  <input
                    type="text"
                    value={editingExam.name}
                    onChange={(e) => setEditingExam({ ...editingExam, name: e.target.value })}
                    className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#747878] dark:text-[#a6adbb] uppercase">Drive Badge</label>
                  <input
                    type="text"
                    value={editingExam.badge}
                    onChange={(e) => setEditingExam({ ...editingExam, badge: e.target.value })}
                    className="w-full bg-[#F8F9FA] dark:bg-[#141517] border border-transparent dark:border-[#383a40] rounded-xl p-2.5 text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3]"
                  />
                </div>
                <div className="col-span-full pt-1">
                  <label className="flex items-center gap-2 text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingExam.isHidden ?? false}
                      onChange={(e) => setEditingExam({ ...editingExam, isHidden: e.target.checked })}
                      className="rounded border-[#c4c7c7] text-[#FD4A32] focus:ring-[#FD4A32]"
                    />
                    <span>Hide Exam from Students (Draft Mode - Admin only)</span>
                  </label>
                </div>
              </div>

              <RichTextEditor
                title="About Exam Markdown (Syllabus & Pattern)"
                value={editingExam.content || ''}
                onChange={(val) => setEditingExam({ ...editingExam, content: val })}
                placeholder="Write syllabus, pattern, and round details..."
              />
              <RichTextEditor
                title="Old Papers & PYQs Markdown"
                value={editingExam.oldPapers || ''}
                onChange={(val) => setEditingExam({ ...editingExam, oldPapers: val })}
                placeholder="Write old papers, PYQs, and memory questions..."
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#E9ECEF] dark:border-[#2b2d31]">
              <button onClick={() => setEditingExam(null)} className="px-4 py-2 rounded-full text-xs font-bold text-[#747878] dark:text-[#a6adbb]">Cancel</button>
              <button onClick={handleSaveEditedExam} className="px-5 py-2 rounded-full bg-purple-900 text-white font-bold text-xs uppercase tracking-wider">Save Exam Changes Live</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
