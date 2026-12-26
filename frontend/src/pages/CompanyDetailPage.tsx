import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, Link, useNavigate, useLocation, useSearchParams } from 'react-router';
// Native Document Explorer View Enabled
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { companyService } from '@/services/company.service';
import { examService } from '@/services/exam.service';
import { dataStore, likeStore, type ExamItem } from '@/services/dataStore';
import { PaperService } from '@/services/paper.service';
import { supabasePaymentService } from '@/services/supabasePaymentService';
import { analyticsService } from '@/services/analytics.service';
import { getBlueprintForCompany } from '@/services/mockExamBlueprint.service';
import { useAuth, isSuperAdminEmail } from '@/contexts/AuthContext';
import RichTextEditor from '@/components/RichTextEditor';
import ContentRenderer from '@/components/ContentRenderer';
import { useTheme } from '@/contexts/ThemeContext';
import { useToast } from '@/contexts/ToastContext';
import PaywallModal from '@/components/PaywallModal';
import DocumentExplorer from '@/components/DocumentExplorer';
import ShareModal from '@/components/ShareModal';
import AdSpaceSlot from '@/components/AdSpaceSlot';
import { useSeo } from '@/hooks/useSeo';
import { useSubscription } from '@/hooks/useSubscription';
import {
  Building2,
  Globe,
  ArrowLeft,
  ExternalLink,
  GraduationCap,
  Heart,
  Edit3,
  XCircle,
  Plus,
  Trash2,
  CheckCircle2,
  Maximize2,
  Bookmark,
  BookmarkCheck,
  Share2,
  Eye,
  EyeOff,
  Play,
} from 'lucide-react';

type TabType = 'aboutCompany' | 'aboutExam' | 'oldPapers';

interface CompanyDetailPageProps {
  isOldPapersRoute?: boolean;
}

export default function CompanyDetailPage({ isOldPapersRoute }: CompanyDetailPageProps = {}) {
  const { slug = 'tcs' } = useParams<{ slug: string }>();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlExamId = searchParams.get('examId');
  const navigate = useNavigate();
  const { user, role } = useAuth();
  const isAdmin = role === 'ADMIN' || isSuperAdminEmail(user?.email);
  const { isAdFree } = useSubscription();
  const queryClient = useQueryClient();
  const { toast, confirmModal } = useToast();

  const isDirectOldPapersUrl = !!isOldPapersRoute || location.pathname.endsWith('/oldpapers');

  // Company Data from external API (dummy)
  const { data: company, isLoading: isCompanyLoading } = useQuery({
    queryKey: ['company', slug],
    queryFn: () => companyService.getCompanyBySlug(slug),
    enabled: !!slug,
    retry: 1,
  });

  // Exams from Supabase — live data with server-side payload redaction
  const { data: companyExams = [] } = useQuery({
    queryKey: ['live-exams', slug, user?.email, isAdmin],
    queryFn: () => examService.getExamsByCompany(slug, user?.email, isAdmin),
    enabled: !!slug,
    staleTime: 0,
    refetchOnWindowFocus: true,
  });

  // Derive a CompanyItem-compatible shape from the Supabase company
  const fallbackDsCompany = dataStore.getCompanies().find(c => (c.slug || '').toLowerCase() === (slug || '').toLowerCase());
  const currentCompanyStoreItem = company
    ? {
        id: company.id,
        name: company.name,
        slug: company.slug,
        description: company.description || fallbackDsCompany?.description || `${company.name} conducts annual campus recruitment drives.`,
        industry: company.industry || fallbackDsCompany?.industry || 'IT Services & Consulting',
        companySize: company.companySize || fallbackDsCompany?.companySize || 'Pan-India Recruitment Drive',
        headquarters: company.headquarters || fallbackDsCompany?.headquarters || 'India & Global',
        website: company.website || fallbackDsCompany?.website,
        logoUrl: company.logoUrl || fallbackDsCompany?.logoUrl,
        aboutCompany: company.aboutCompany || fallbackDsCompany?.aboutCompany || `### About ${company.name}\n\nAdd details here.`,
        isActive: company.isActive ?? true,
        isHidden: company.isHidden ?? false,
        createdAt: company.createdAt || new Date().toISOString(),
      }
    : fallbackDsCompany
    ? {
        id: fallbackDsCompany.id,
        name: fallbackDsCompany.name,
        slug: fallbackDsCompany.slug,
        description: fallbackDsCompany.description || `${fallbackDsCompany.name} conducts annual campus recruitment drives.`,
        industry: fallbackDsCompany.industry || 'IT Services & Consulting',
        companySize: fallbackDsCompany.companySize || 'Pan-India Recruitment Drive',
        headquarters: fallbackDsCompany.headquarters || 'India & Global',
        website: fallbackDsCompany.website,
        logoUrl: fallbackDsCompany.logoUrl,
        aboutCompany: fallbackDsCompany.aboutCompany || `### About ${fallbackDsCompany.name}\n\nAdd details here.`,
        isActive: true,
        isHidden: false,
        createdAt: new Date().toISOString(),
      }
    : {
        id: `c-${slug}`,
        name: slug.toUpperCase(),
        slug: slug,
        description: `${slug.toUpperCase()} conducts annual campus recruitment drives.`,
        industry: 'IT Services & Consulting',
        companySize: 'Pan-India Recruitment Drive',
        headquarters: 'India & Global',
        website: undefined,
        logoUrl: undefined,
        aboutCompany: `### About ${slug.toUpperCase()}\n\nAdd details here.`,
        isActive: true,
        isHidden: false,
        createdAt: new Date().toISOString(),
      };

  const companyName = currentCompanyStoreItem.name;

  useSeo({
    title: isDirectOldPapersUrl
      ? `${companyName} Old Papers & Previous Year Questions with Solutions`
      : `${companyName} Old Papers, Placement Syllabus & Previous Year Questions`,
    description: isDirectOldPapersUrl
      ? `Practice ${companyName} old papers, memory-based previous year OA questions, coding problems, and step-by-step solutions on MockFolder.`
      : `Master ${companyName} campus recruitment with ${companyName} old papers, previous year OA questions, interview transcripts, and round patterns on MockFolder.`,
    image: currentCompanyStoreItem.logoUrl || '/og-image.png',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${companyName} Old Papers & Previous Year Assessment Questions`,
        description: `Solved ${companyName} previous year OA papers, aptitude sections, and coding problems on MockFolder.`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `What is the ${companyName} campus placement exam pattern?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: currentCompanyStoreItem.description || `${companyName} conducts campus recruitment drives with aptitude, technical, and coding rounds.`,
            },
          },
          {
            '@type': 'Question',
            name: `Where can I practice ${companyName} old papers and previous year OA questions?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Explore ${companyName} old papers, placement drive patterns, sectional weightages, and memory-reconstructed OA archives on MockFolder.`,
            },
          },
        ],
      },
    ],
  });

  const [selectedExamId, setSelectedExamId] = useState<string>('');

  // Keep selected exam valid if array changes or initializes, or load from URL searchParams
  useEffect(() => {
    if (companyExams.length > 0) {
      if (urlExamId && companyExams.some(e => e.id === urlExamId)) {
        if (selectedExamId !== urlExamId) {
          setSelectedExamId(urlExamId);
        }
      } else if (!selectedExamId || !companyExams.some(e => e.id === selectedExamId)) {
        setSelectedExamId(companyExams[0].id);
      }
    }
  }, [companyExams, urlExamId, selectedExamId]);

  const handleSelectExam = (examId: string) => {
    setSelectedExamId(examId);
    setSearchParams({ examId }, { replace: true });
  };

  const currentExam = companyExams.find((e) => e.id === selectedExamId) || companyExams[0];

  // Company & Exam Like States (100% Persistent across reloads via likeStore)
  const [isCompanyLiked, setIsCompanyLiked] = useState<boolean>(() => likeStore.isCompanyLiked(slug || ''));
  const [companyLikes, setCompanyLikes] = useState<number>(() => likeStore.getCompanyLikeCount(slug || ''));
  const [isExamLiked, setIsExamLiked] = useState<boolean>(false);
  const [examLikes, setExamLikes] = useState<number>(0);
  const [showShareModal, setShowShareModal] = useState<boolean>(false);

  // Edit Company Header State
  const [showEditHeaderModal, setShowEditHeaderModal] = useState(false);
  const [headerForm, setHeaderForm] = useState({
    name: '',
    industry: '',
    headquarters: '',
    website: '',
    logoUrl: '',
    description: '',
  });

  // 3-Tab State
  const [activeTab, setActiveTab] = useState<TabType>(isDirectOldPapersUrl ? 'oldPapers' : 'aboutCompany');
  
  // Dynamic Editor State
  const [isEditing, setIsEditing] = useState(false);
  const [aboutCompanyForm, setAboutCompanyForm] = useState('');
  const [examForm, setExamForm] = useState<Partial<ExamItem>>({});
  const [examSavedSuccess, setExamSavedSuccess] = useState(false);

  // Paywall & Monetization State
  const [showPaywallModal, setShowPaywallModal] = useState(false);
  const [hasOldPapersAccess, setHasOldPapersAccess] = useState<boolean>(false);
  const [accessCheckedExamId, setAccessCheckedExamId] = useState<string | null>(null);
  const autoPromptedDirectExamRef = useRef<string | null>(null);
  const trackedPaperViewRef = useRef<string | null>(null);

  useEffect(() => {
    if (activeTab === 'oldPapers' && currentExam?.id && trackedPaperViewRef.current !== currentExam.id) {
      trackedPaperViewRef.current = currentExam.id;
      analyticsService.trackMilestone(
        'paper_viewed',
        { examId: currentExam.id, examName: currentExam.name, companySlug: slug },
        'companies_old_papers'
      );
    }
  }, [activeTab, currentExam?.id, currentExam?.name, slug]);

  // Live Supabase entitlement check — re-runs whenever the exam changes
  const checkLiveAccess = useCallback(async () => {
    if (!currentExam) {
      setHasOldPapersAccess(false);
      setAccessCheckedExamId(null);
      return;
    }
    if (isAdmin) {
      setHasOldPapersAccess(true);
      setAccessCheckedExamId(currentExam.id);
      return;
    }
    const userEmail = user?.email;
    if (!userEmail) {
      setHasOldPapersAccess(false);
      setAccessCheckedExamId(currentExam.id);
      return;
    }
    try {
      const granted = await supabasePaymentService.verifyEntitlementOnSupabase(userEmail, currentExam.id);
      setHasOldPapersAccess(granted);
    } catch {
      // Fail closed strictly on error
      setHasOldPapersAccess(false);
    } finally {
      setAccessCheckedExamId(currentExam.id);
    }
  }, [currentExam, isAdmin, user?.email]);

  useEffect(() => { checkLiveAccess(); }, [checkLiveAccess]);

  // Auto-open payment popup when landing directly on /oldpapers without access
  useEffect(() => {
    if (
      activeTab === 'oldPapers' &&
      isDirectOldPapersUrl &&
      currentExam &&
      accessCheckedExamId === currentExam.id &&
      !hasOldPapersAccess &&
      !isAdmin &&
      !currentExam.isPublicExam &&
      autoPromptedDirectExamRef.current !== currentExam.id
    ) {
      autoPromptedDirectExamRef.current = currentExam.id;
      setShowPaywallModal(true);
    }
  }, [activeTab, isDirectOldPapersUrl, currentExam, accessCheckedExamId, hasOldPapersAccess, isAdmin]);

  const handleToggleExamPublic = async (isPublic: boolean) => {
    if (!currentExam) return;
    try {
      await examService.updateExam(currentExam.id, { isPublicExam: isPublic });
      queryClient.invalidateQueries({ queryKey: ['live-exams', slug] });
    } catch (err) {
      console.error('Failed to update exam public status:', err);
    }
  };

  // Watermark text for document viewer
  const watermarkText = user?.email ? `${user.email} • MockFolder` : 'MockFolder Confidential';

  // Bookmark & Like Synchronization
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  useEffect(() => {
    likeStore.init(user?.email);
  }, [user?.email]);

  useEffect(() => {
    setIsCompanyLiked(likeStore.isCompanyLiked(slug || ''));
    setCompanyLikes(likeStore.getCompanyLikeCount(slug || ''));

    if (currentExam) {
      setIsExamLiked(likeStore.isExamLiked(currentExam.id));
      setExamLikes(likeStore.getExamLikeCount(currentExam.id, currentExam.upvotes || 0));
      setIsBookmarked(dataStore.isExamBookmarked(currentExam.id));
    }

    const handleLikesChanged = () => {
      setIsCompanyLiked(likeStore.isCompanyLiked(slug || ''));
      setCompanyLikes(likeStore.getCompanyLikeCount(slug || ''));
      if (currentExam) {
        setIsExamLiked(likeStore.isExamLiked(currentExam.id));
        setExamLikes(likeStore.getExamLikeCount(currentExam.id, currentExam.upvotes || 0));
      }
    };

    const handleBookmarksChanged = () => {
      if (currentExam) {
        setIsBookmarked(dataStore.isExamBookmarked(currentExam.id));
      }
    };

    window.addEventListener('prepunite_likes_changed', handleLikesChanged);
    window.addEventListener('prepunite_bookmarks_changed', handleBookmarksChanged);

    return () => {
      window.removeEventListener('prepunite_likes_changed', handleLikesChanged);
      window.removeEventListener('prepunite_bookmarks_changed', handleBookmarksChanged);
    };
  }, [slug, currentExam]);

  const handleToggleCompanyLike = () => {
    if (!slug) return;
    const res = likeStore.toggleCompanyLike(slug);
    setIsCompanyLiked(res.isLiked);
    setCompanyLikes(res.count);
  };

  const handleToggleExamLike = () => {
    if (!currentExam) return;
    const res = likeStore.toggleExamLike(currentExam.id, currentExam.upvotes || 0);
    setIsExamLiked(res.isLiked);
    setExamLikes(res.count);
    queryClient.setQueryData<ExamItem[]>(['company-exams', slug], (old) => {
      if (!old) return old;
      return old.map((ex) =>
        ex.id === currentExam.id ? { ...ex, upvotes: res.count } : ex
      );
    });
  };

  const handleToggleBookmark = () => {
    if (!currentExam) return;
    const newStatus = dataStore.toggleBookmarkExam(currentExam.id);
    setIsBookmarked(newStatus);
  };

  // Fullscreen Dashboard State & Theme
  const [isFullscreenDoc, setIsFullscreenDoc] = useState<boolean>(isDirectOldPapersUrl);
  const { theme } = useTheme();
  const isDarkMode = theme === 'dark';

  useEffect(() => {
    if (isDirectOldPapersUrl) {
      setActiveTab('oldPapers');
      setIsFullscreenDoc(true);
    }
  }, [isDirectOldPapersUrl]);

  // Security Protection for Non-Admins: Protect content from copy/cut/print while allowing text editing
  useEffect(() => {
    // If current user is Admin, never block copy/paste/cut anywhere
    if (isAdmin) return;

    const isTargetEditable = (target: HTMLElement | null) => {
      return !!(target && (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable ||
        target.closest('[contenteditable="true"]') ||
        target.closest('.tiptap-wrapper')
      ));
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (!isTargetEditable(target)) {
        const isCtrl = e.ctrlKey || e.metaKey;
        const key = e.key.toLowerCase();

        if (isCtrl && (key === 'c' || key === 'x' || key === 'v' || key === 'p' || key === 's' || key === 'u')) {
          e.preventDefault();
          e.stopPropagation();
        }
      }
    };

    const handleCopy = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (!isTargetEditable(target)) {
        e.preventDefault();
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (activeTab === 'oldPapers' && !isTargetEditable(target)) {
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('copy', handleCopy, true);
    window.addEventListener('contextmenu', handleContextMenu, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('copy', handleCopy, true);
      window.removeEventListener('contextmenu', handleContextMenu, true);
    };
  }, [isAdmin, activeTab]);


  const forceRefreshData = () => {
    queryClient.invalidateQueries({ queryKey: ['company', slug] });
    queryClient.invalidateQueries({ queryKey: ['live-companies'] });
    queryClient.invalidateQueries({ queryKey: ['live-exams', slug] });
  };

  // --- HEADER ACTIONS ---
  const handleOpenEditHeaderModal = () => {
    setHeaderForm({
      name: currentCompanyStoreItem.name,
      industry: currentCompanyStoreItem.industry || 'IT Services',
      headquarters: currentCompanyStoreItem.headquarters || 'Pan-India',
      website: currentCompanyStoreItem.website || '',
      logoUrl: currentCompanyStoreItem.logoUrl || '',
      description: currentCompanyStoreItem.description || '',
    });
    setShowEditHeaderModal(true);
  };

  const handleSaveHeaderProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await companyService.updateCompany(currentCompanyStoreItem.slug || slug, {
        name: headerForm.name,
        industry: headerForm.industry,
        headquarters: headerForm.headquarters,
        website: headerForm.website?.trim() || '',
        logoUrl: headerForm.logoUrl?.trim() || undefined,
        description: headerForm.description,
      });
      setShowEditHeaderModal(false);
      queryClient.invalidateQueries({ queryKey: ['company', slug] });
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      queryClient.invalidateQueries({ queryKey: ['live-companies'] });
      queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
      queryClient.invalidateQueries({ queryKey: ['live-exams', slug] });
      forceRefreshData();
      toast.success('Company header saved successfully.');
    } catch (err: any) {
      toast.error(`Failed to save company header to Supabase: ${err.message || err}`);
    }
  };

  // --- EXAM ACTIONS ---
  const handleAddNewExam = async () => {
    try {
      const defaultTitle = currentCompanyStoreItem?.name
        ? `${currentCompanyStoreItem.name} Placement Papers & OA Archive`
        : 'Placement Papers & OA Archive';

      const created = await examService.createExam({
        companySlug: slug,
        name: defaultTitle,
        badge: 'Draft',
        content: '### New Exam Syllabus\n\nWrite details here...',
        oldPapers: '### Old Papers\n\nWrite old papers here...',
        isHidden: true, // Default to hidden when created!
      });
      setSelectedExamId(created.id);
      setActiveTab('aboutExam');
      setExamForm(created);
      setIsEditing(true);
      queryClient.invalidateQueries({ queryKey: ['live-exams'] });
      queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
      forceRefreshData();
      toast.success('New exam module created.');
    } catch (err: any) {
      toast.error(`Failed to create exam in Supabase: ${err.message || err}`);
    }
  };

  const handleOpenEdit = () => {
    // For oldPapers tab, admin editing is handled inside DocumentExplorer itself.
    // Only open the markdown editor for aboutCompany and aboutExam tabs.
    if (activeTab === 'aboutCompany') {
      setAboutCompanyForm(currentCompanyStoreItem.aboutCompany || '');
      setIsEditing(true);
    } else if (activeTab === 'aboutExam' && currentExam) {
      setExamForm({ ...currentExam });
      setIsEditing(true);
    }
    // oldPapers: do nothing here — DocumentExplorer has its own "Manage" toggle
  };

  const handleSaveContent = async () => {
    try {
      if (activeTab === 'aboutCompany') {
        await companyService.updateCompany(currentCompanyStoreItem.slug || slug, {
          aboutCompany: aboutCompanyForm
        });
      } else if (activeTab === 'aboutExam' && currentExam && examForm) {
        await examService.updateExam(currentExam.id, {
          name: examForm.name,
          badge: examForm.badge,
          content: examForm.content,
          isHidden: examForm.isHidden,
        });
      } else if (activeTab === 'oldPapers' && currentExam && examForm) {
        await examService.updateExam(currentExam.id, {
          oldPapers: examForm.oldPapers
        });
      }
      
      setIsEditing(false);
      setExamSavedSuccess(true);
      setTimeout(() => setExamSavedSuccess(false), 3000);
      queryClient.invalidateQueries({ queryKey: ['company', slug] });
      queryClient.invalidateQueries({ queryKey: ['live-exams'] });
      queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
      forceRefreshData();
      toast.success('Content saved successfully.');
    } catch (err: any) {
      toast.error(`Failed to save content to Supabase: ${err.message || err}`);
    }
  };

  const handleDeleteExam = async () => {
    if (!currentExam) return;
    const confirmed = await confirmModal({
      title: 'Delete Exam Module',
      message: 'Are you sure you want to delete this exam module? All syllabus contents will be archived.',
      confirmText: 'Delete Exam',
      isDanger: true,
    });
    if (!confirmed) return;

    try {
      await examService.deleteExam(currentExam.id);
      setIsEditing(false);
      queryClient.invalidateQueries({ queryKey: ['live-exams'] });
      queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
      forceRefreshData();
      toast.success('Exam module deleted successfully.');
    } catch (err: any) {
      toast.error(`Failed to delete exam from Supabase: ${err.message || err}`);
    }
  };

  const handleToggleExamVisibility = async (examId: string, newHiddenStatus: boolean) => {
    try {
      await examService.toggleExamVisibility(examId, newHiddenStatus);
      queryClient.invalidateQueries({ queryKey: ['live-exams'] });
      queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
      forceRefreshData();
      toast.success(`Exam is now ${newHiddenStatus ? 'hidden' : 'visible'}.`);
    } catch (err: any) {
      toast.error(`Failed to update exam visibility: ${err.message || err}`);
    }
  };

  const handleToggleVisibility = async (newHiddenStatus: boolean) => {
    const targetId = company?.id || slug;
    try {
      const ok = await companyService.toggleCompanyVisibility(targetId, newHiddenStatus);
      if (!ok) {
        toast.error(`Failed to update company visibility.`);
        return;
      }
      queryClient.invalidateQueries({ queryKey: ['company', slug] });
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      queryClient.invalidateQueries({ queryKey: ['live-companies'] });
      queryClient.invalidateQueries({ queryKey: ['live-exams'] });
      forceRefreshData();
      toast.success(`Company is now ${newHiddenStatus ? 'hidden' : 'visible'}.`);
    } catch (err: any) {
      toast.error(`Failed to update company visibility: ${err.message || err}`);
    }
  };



  if (isCompanyLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FD4A32]" />
      </div>
    );
  }

  // Non-admin guard: If company is hidden/draft, students cannot view content or exams
  if (company?.isHidden && !isAdmin) {
    return (
      <div className="space-y-6 animate-fadeIn pb-12 w-full max-w-2xl mx-auto pt-8">
        <div className="flex items-center justify-between text-xs text-[#747878] dark:text-[#a6adbb]">
          <Link
            to="/companies"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Companies
          </Link>
        </div>

        <div className="bg-white dark:bg-[#141414] border border-[#E9ECEF] dark:border-[#242424] rounded-2xl p-8 sm:p-12 text-center shadow-xs space-y-5">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <EyeOff className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <span className="inline-block bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 text-[10px] font-display font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              In Preparation / Draft Mode
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#121417] dark:text-[#FFFFFF] tracking-tight">
              Company Module Coming Soon
            </h2>
            <p className="text-sm text-[#747878] dark:text-[#a6adbb] max-w-md mx-auto leading-relaxed">
              The recruitment tracks, syllabus, and old papers for <strong className="text-[#121417] dark:text-white">{company.name}</strong> are currently being curated by our editorial team. Please check back shortly!
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/companies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FD4A32] hover:bg-[#e03e28] text-white font-display font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Explore Available Companies
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-12 w-full">
      {/* Draft / Hidden Warning Banner for Admin */}
      {company?.isHidden && isAdmin && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-amber-800 dark:text-amber-300">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-amber-500/20 shrink-0">
              <EyeOff className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <span className="text-xs font-bold font-display uppercase tracking-wide flex items-center gap-1.5">
                Draft / Hidden Mode Active
              </span>
              <p className="text-xs opacity-90">
                This company and its exam tracks are completely hidden from regular students. You can add questions, syllabus, and papers safely.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleToggleVisibility(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-amber-600 hover:bg-amber-700 text-white font-display font-bold text-xs uppercase tracking-wider shrink-0 shadow-xs transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Publish & Make Live</span>
          </button>
        </div>
      )}

      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between text-xs text-[#747878] dark:text-[#a6adbb]">
        <div className="flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-[#1f1b17] dark:hover:text-[#e3e3e3]">Home</Link>
          <span>»</span>
          <Link to="/companies" className="hover:text-[#1f1b17] dark:hover:text-[#e3e3e3]">Companies</Link>
          <span>»</span>
          <span className="text-[#1f1b17] dark:text-[#e3e3e3] font-bold">{companyName}</span>
          {currentExam && (
            <>
              <span>»</span>
              <span className="text-[#1f1b17] dark:text-[#e3e3e3] font-bold">{currentExam.name}</span>
            </>
          )}
        </div>

        <Link
          to="/companies"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Companies
        </Link>
      </div>

      {/* Main Header Card with ADMIN EDIT CONTROL */}
      <div className="bg-white dark:bg-[#141414] border border-slate-300 dark:border-[#242424] rounded-lg p-5 sm:p-6 shadow-xs space-y-4 relative transition-colors">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-md bg-slate-100 dark:bg-[#1C1C1C] border border-slate-300 dark:border-[#2E2E2E] text-[#121417] dark:text-[#FFFFFF] font-display font-black text-xl flex items-center justify-center shrink-0 overflow-hidden">
              {currentCompanyStoreItem.logoUrl ? (
                <img src={currentCompanyStoreItem.logoUrl} alt={companyName} className="w-full h-full object-contain p-1" />
              ) : (
                companyName.charAt(0)
              )}
            </div>
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#121417] dark:text-[#FFFFFF] tracking-tight">
                  {companyName}
                </h1>
                {company?.isHidden && (
                  <span className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1">
                    <EyeOff className="w-2.5 h-2.5" /> Draft / Hidden
                  </span>
                )}
                <span className="bg-[#FD4A32]/10 text-[#FD4A32] dark:bg-[#FD4A32]/10 dark:text-[#FD4A32] border border-[#FD4A32]/20 dark:border-[#FD4A32]/20 text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  {currentCompanyStoreItem.industry || 'IT Services'}
                </span>
                <span className="bg-slate-100 dark:bg-[#0C0C0C] text-[#121417] dark:text-[#FFFFFF] border border-slate-300 dark:border-[#242424] text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  {companyExams.length} Active Tracks
                </span>
              </div>
              <p className="text-[#868E96] dark:text-[#555555] text-xs font-sans">
                {currentCompanyStoreItem.description || 'Official Exam Patterns, Memory Papers, and Offer Roles'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {getBlueprintForCompany(slug || companyName) && (
              <Link
                to={`/student/exams?company=${encodeURIComponent(slug || companyName)}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#FD4A32] hover:bg-[#e03f29] text-white font-display font-bold text-xs uppercase tracking-wider shadow-xs transition-all shrink-0 cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Write Mock Test</span>
              </Link>
            )}

            {isAdmin && (
              <>
                <button
                  onClick={() => handleToggleVisibility(!company?.isHidden)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-display font-bold text-xs uppercase tracking-wider shadow-xs transition-all shrink-0 cursor-pointer ${
                    company?.isHidden
                      ? 'bg-amber-600 hover:bg-amber-700 text-white'
                      : 'bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700'
                  }`}
                  title={company?.isHidden ? "Click to make visible to students" : "Click to hide from students"}
                >
                  {company?.isHidden ? (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Publish</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Hide</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleOpenEditHeaderModal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-purple-700 hover:bg-purple-800 text-white font-display font-bold text-xs uppercase tracking-wider shadow-xs transition-all shrink-0 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3 text-purple-300" />
                  <span>Edit Header</span>
                </button>
              </>
            )}

            <button
              onClick={handleToggleCompanyLike}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-display font-bold transition-all border cursor-pointer ${
                isCompanyLiked
                  ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                  : 'bg-white dark:bg-[#1C1C1C] text-[#121417] dark:text-[#FFFFFF] border-slate-300 dark:border-[#2E2E2E] hover:border-rose-400 shadow-2xs'
              }`}
              title={isCompanyLiked ? 'Unlike this company' : 'Like this company'}
            >
              <Heart className={`w-3.5 h-3.5 ${isCompanyLiked ? 'fill-current text-white' : 'text-rose-500'}`} />
              <span>{companyLikes}</span>
            </button>

            {currentCompanyStoreItem.website && (
              <a
                href={currentCompanyStoreItem.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-white dark:bg-[#1C1C1C] hover:bg-slate-50 dark:hover:bg-[#242424] text-[#121417] dark:text-[#FFFFFF] text-xs font-display font-bold uppercase tracking-wider rounded-md border border-slate-300 dark:border-[#2E2E2E] shadow-2xs transition-colors shrink-0"
              >
                <Globe className="w-3 h-3 text-[#FD4A32] dark:text-[#FD4A32]" />
                <span>Site</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-60" />
              </a>
            )}
          </div>
        </div>

        {/* Horizontal Active Exam Module Tabs */}
        <div className="pt-3 border-t border-slate-200 dark:border-[#242424] space-y-1.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-display font-bold text-[#868E96] dark:text-[#555555] uppercase tracking-wider block">
                Active Exam Archive:
              </span>
              {currentExam?.isHidden && (
                <span className="bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30 text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1">
                  <EyeOff className="w-2.5 h-2.5" /> Selected Exam is Hidden
                </span>
              )}
            </div>
            {isAdmin && (
              <div className="flex items-center gap-2">
                {currentExam && (
                  <button
                    onClick={() => handleToggleExamVisibility(currentExam.id, !currentExam.isHidden)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-display font-bold uppercase tracking-wider rounded transition-all shadow-xs cursor-pointer ${
                      currentExam.isHidden
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : 'bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700'
                    }`}
                    title={currentExam.isHidden ? `Publish "${currentExam.name}" to students` : `Hide "${currentExam.name}" from students`}
                  >
                    {currentExam.isHidden ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    <span>{currentExam.isHidden ? 'Publish Selected Exam' : 'Hide Selected Exam'}</span>
                  </button>
                )}
                <button
                  onClick={handleAddNewExam}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-display font-bold text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/30 rounded hover:bg-purple-200"
                >
                  <Plus className="w-3 h-3" /> Add Exam
                </button>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {companyExams.map((exam) => {
              const isSelected = exam.id === selectedExamId;
              return (
                <button
                  key={exam.id}
                  onClick={() => {
                    handleSelectExam(exam.id);
                    setIsEditing(false);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-display font-bold transition-all whitespace-nowrap border ${
                    isSelected
                      ? 'bg-[#121417] dark:bg-white text-white dark:text-black border-[#121417] dark:border-white shadow-xs'
                      : 'bg-white dark:bg-[#1C1C1C] text-[#495057] dark:text-[#999999] border-slate-300 dark:border-[#2E2E2E] hover:border-[#121417] dark:hover:border-[#555555]'
                  }`}
                >
                  <GraduationCap className={`w-3.5 h-3.5 ${isSelected ? 'text-[#FD4A32] dark:text-[#FD4A32]' : 'text-[#868E96] dark:text-[#555555]'}`} />
                  <span>{exam.name}</span>
                  {exam.isHidden && (
                    <span className="bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30 text-[9px] font-display font-bold uppercase tracking-wider px-1.5 py-0.5 rounded flex items-center gap-0.5">
                      <EyeOff className="w-2.5 h-2.5" /> Draft
                    </span>
                  )}
                </button>
              );
            })}
            {companyExams.length === 0 && (
              <span className="text-xs text-[#868E96] dark:text-[#555555]">No exams configured yet.</span>
            )}
          </div>
        </div>
      </div>

      {/* Main Single Page View for Exam */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        <main className={`${isAdFree ? 'lg:col-span-12' : 'lg:col-span-9'} bg-white dark:bg-[#141414] border border-slate-300 dark:border-[#242424] rounded-lg p-5 sm:p-6 shadow-xs min-h-[500px] transition-colors`}>
          
          {currentExam ? (
            <div className="space-y-6">
              {/* Draft / Hidden Warning Banner for Admin */}
              {currentExam?.isHidden && isAdmin && (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-amber-800 dark:text-amber-300">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-md bg-amber-500/20 shrink-0">
                      <EyeOff className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <span className="text-xs font-bold font-display uppercase tracking-wide flex items-center gap-1.5">
                        Selected Exam ({currentExam.name}) in Draft / Hidden Mode
                      </span>
                      <p className="text-xs opacity-90">
                        This exam track is hidden from students. You can safely add syllabus details, old paper tabs, and test questions.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggleExamVisibility(currentExam.id, false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-600 hover:bg-amber-700 text-white font-display font-bold text-xs uppercase tracking-wider shrink-0 shadow-xs transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Publish Exam & Make Live</span>
                  </button>
                </div>
              )}

              {/* Active Exam Header Bar with Company Logo & Bookmark Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#242424]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-slate-100 dark:bg-[#1C1C1C] border border-slate-300 dark:border-[#2E2E2E] text-[#121417] dark:text-[#FFFFFF] font-display font-black text-lg flex items-center justify-center shrink-0 overflow-hidden">
                    {currentCompanyStoreItem.logoUrl ? (
                      <img src={currentCompanyStoreItem.logoUrl} alt={companyName} className="w-full h-full object-contain p-1" />
                    ) : (
                      companyName.charAt(0)
                    )}
                  </div>
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#121417] dark:text-[#FFFFFF]">
                      {activeTab === 'aboutCompany' ? `${companyName} Overview` : currentExam.name}
                    </h2>
                    <div className="flex items-center gap-2 mt-1">
                      {activeTab !== 'aboutCompany' ? (
                        <span className="inline-block bg-[#FD4A32]/10 text-[#FD4A32] dark:bg-[#FD4A32]/10 dark:text-[#FD4A32] border border-[#FD4A32]/20 dark:border-[#FD4A32]/20 text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                          {currentExam.badge}
                        </span>
                      ) : (
                        <span className="inline-block bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-700">
                          {companyName} Drives
                        </span>
                      )}
                      {currentExam.isHidden && (
                        <span className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 text-[9px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1">
                          <EyeOff className="w-2.5 h-2.5" /> Draft / Hidden
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowShareModal(true)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold text-xs transition-all shadow-xs cursor-pointer ${
                      isDarkMode
                        ? 'bg-[#2b2d31] hover:bg-[#383a40] text-[#e3e3e3] border border-[#383a40]'
                        : 'bg-white hover:bg-slate-50 text-[#121417] border border-slate-300'
                    }`}
                    title="Share this placement paper with your college batch"
                  >
                    <Share2 className="w-4 h-4 text-[#121417] dark:text-[#FD4A32]" />
                    <span>Share with Batch</span>
                  </button>

                  {currentExam && (
                    <button
                      type="button"
                      onClick={handleToggleExamLike}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold text-xs transition-all shadow-xs cursor-pointer ${
                        isExamLiked
                          ? 'bg-rose-500/15 border border-rose-500/40 text-rose-600 dark:text-rose-400 hover:bg-rose-500/25'
                          : isDarkMode
                          ? 'bg-[#2b2d31] hover:bg-[#383a40] text-[#e3e3e3] border border-[#383a40]'
                          : 'bg-white hover:bg-slate-50 text-[#121417] border border-slate-300'
                      }`}
                      title={isExamLiked ? "You liked this exam track" : "Like this exam track"}
                    >
                      <Heart className={`w-4 h-4 ${isExamLiked ? 'fill-rose-500 text-rose-500' : 'text-rose-500'}`} />
                      <span>{examLikes}</span>
                    </button>
                  )}

                  {currentExam && (
                    <button
                      onClick={handleToggleBookmark}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold text-xs transition-all shadow-xs cursor-pointer ${
                        isBookmarked
                          ? 'bg-amber-500/15 border border-amber-500/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25'
                          : isDarkMode
                          ? 'bg-[#2b2d31] hover:bg-[#383a40] text-[#e3e3e3] border border-[#383a40]'
                          : 'bg-white hover:bg-slate-50 text-[#121417] border border-slate-300'
                      }`}
                      title={isBookmarked ? "Remove from dashboard bookmarks" : "Save exam drive to dashboard"}
                    >
                      {isBookmarked ? (
                        <>
                          <BookmarkCheck className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <span>Saved to Dashboard</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-4 h-4 text-[#747878] dark:text-[#a6adbb]" />
                          <span>Bookmark Exam</span>
                        </>
                      )}
                    </button>
                  )}

                  {isAdmin && currentExam && (
                    <button
                      onClick={() => handleToggleExamVisibility(currentExam.id, !currentExam.isHidden)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-display font-bold text-xs uppercase tracking-wider shadow-xs transition-all shrink-0 cursor-pointer ${
                        currentExam.isHidden
                          ? 'bg-amber-600 hover:bg-amber-700 text-white'
                          : 'bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700'
                      }`}
                      title={currentExam.isHidden ? "Click to make this exam visible to students" : "Click to hide this exam from students"}
                    >
                      {currentExam.isHidden ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Publish Exam</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hide Exam</span>
                        </>
                      )}
                    </button>
                  )}

                  {isAdmin && !isEditing && activeTab !== 'oldPapers' && (
                    <button
                      onClick={handleOpenEdit}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-purple-900 hover:bg-purple-800 text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-md transition-all shrink-0"
                    >
                      <Edit3 className="w-4 h-4 text-purple-300" />
                      <span>Edit {activeTab === 'aboutCompany' ? 'Company Details' : 'Exam Details'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 3-TAB SELECTOR & ACTIONS */}
              {!isEditing && (
                <div className="flex items-center justify-between border-b border-slate-300 dark:border-[#2b2d31]">
                  <div className="flex items-center gap-4">
                    {[
                      { id: 'aboutCompany', label: 'About Company' },
                      { id: 'aboutExam', label: 'About Exam' },
                      { id: 'oldPapers', label: 'Old Papers' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id as TabType);
                          if (
                            tab.id === 'oldPapers' &&
                            currentExam &&
                            accessCheckedExamId === currentExam.id &&
                            !hasOldPapersAccess &&
                            !isAdmin &&
                            !currentExam.isPublicExam
                          ) {
                            setShowPaywallModal(true);
                          }
                        }}
                        className={`pb-3 text-sm font-bold transition-all border-b-2 ${
                          activeTab === tab.id
                            ? 'border-[#FD4A32] dark:border-[#FD4A32] text-[#FD4A32] dark:text-[#FD4A32]'
                            : 'border-transparent text-[#747878] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {activeTab === 'oldPapers' && (
                      <button
                        onClick={() => {
                          if (isAdmin && currentExam) {
                            setExamForm(currentExam);
                          }
                          setIsFullscreenDoc(true);
                          navigate(`/companies/${slug}/oldpapers`);
                        }}
                        className="inline-flex items-center gap-1.5 pb-2 text-xs font-bold text-[#0284c7] hover:text-[#0369a1] transition-colors"
                      >
                        <Maximize2 className="w-4 h-4" />
                        Old Papers Doc Dashboard (Fullscreen)
                      </button>
                    )}
                  </div>
                </div>
              )}

              {examSavedSuccess && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-[12px] text-xs font-bold text-emerald-800 flex items-center gap-2 animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Changes saved successfully!</span>
                </div>
              )}


              {/* Sub-Tabs strip for Old Papers */}



              {/* Editable Markdown Area OR Rendered View */}
              {isAdmin && isEditing ? (
                <div className="space-y-4 bg-[#F8FAFC] dark:bg-[#141517]/60 p-5 rounded-[20px] border border-slate-300 dark:border-[#383a40] animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#121417] dark:text-[#e3e3e3] uppercase tracking-wider block">
                      Edit {activeTab === 'aboutCompany' ? 'Company' : activeTab === 'aboutExam' ? 'Exam' : 'Papers'} Content (Markdown)
                    </label>
                    {activeTab !== 'aboutCompany' && (
                      <button onClick={handleDeleteExam} className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:text-rose-800 flex items-center gap-1">
                        <Trash2 className="w-3.5 h-3.5" /> Delete Entire Exam Module
                      </button>
                    )}
                  </div>
                  
                  {activeTab === 'aboutExam' && (
                    <div className="grid grid-cols-2 gap-3 mb-2">
                      <div>
                        <label className="text-[10px] font-bold text-[#747878] dark:text-[#a6adbb] uppercase block mb-1">Exam Name</label>
                        <input 
                          type="text" 
                          value={examForm.name || ''} 
                          onChange={(e) => setExamForm({...examForm, name: e.target.value})}
                          className="w-full bg-[#ffffff] dark:bg-[#1e1f22] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3]" 
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-[#747878] dark:text-[#a6adbb] uppercase block mb-1">Badge Text</label>
                        <input 
                          type="text" 
                          value={examForm.badge || ''} 
                          onChange={(e) => setExamForm({...examForm, badge: e.target.value})}
                          className="w-full bg-[#ffffff] dark:bg-[#1e1f22] border border-[#c4c7c7] dark:border-[#383a40] rounded-xl p-2.5 text-xs text-[#1f1b17] dark:text-[#e3e3e3]" 
                        />
                      </div>
                      <div className="col-span-2 pt-1">
                        <label className="flex items-center gap-2 text-xs font-bold text-[#121417] dark:text-[#e3e3e3] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={examForm.isHidden ?? false}
                            onChange={(e) => setExamForm({ ...examForm, isHidden: e.target.checked })}
                            className="rounded border-[#c4c7c7] text-[#FD4A32] focus:ring-[#FD4A32]"
                          />
                          <span>Hide Exam from Students (Draft Mode - Admin only)</span>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* Rich Text Editor for Content Editing */}
                  {activeTab === 'aboutCompany' ? (
                    <RichTextEditor
                      title={`Edit About ${companyName}`}
                      value={aboutCompanyForm}
                      onChange={setAboutCompanyForm}
                      placeholder="Write company overview, hiring process, and culture in Markdown..."
                    />
                  ) : activeTab === 'aboutExam' ? (
                    <RichTextEditor
                      title={`Edit ${examForm.name || 'Exam'} Syllabus & Pattern`}
                      value={examForm.content || ''}
                      onChange={(val) => setExamForm({ ...examForm, content: val })}
                      placeholder="Write exam syllabus, round breakdown, and selection criteria in Markdown..."
                    />
                  ) : (
                    <RichTextEditor
                      title={`Edit Old Papers & Memory Questions`}
                      value={examForm.oldPapers || ''}
                      onChange={(val) => setExamForm({ ...examForm, oldPapers: val })}
                      placeholder="Write old questions, previous year papers, and solutions in Markdown..."
                    />
                  )}
                  
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-5 py-2.5 text-[#747878] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-[#e3e3e3] text-xs font-bold uppercase tracking-wider"
                    >
                      Close Editor
                    </button>
                    <button
                      onClick={handleSaveContent}
                      className="px-6 py-2.5 bg-purple-900 hover:bg-purple-800 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              ) : currentExam?.isHidden && !isAdmin && activeTab !== 'aboutCompany' ? (
                <div className="bg-white dark:bg-[#141414] border border-slate-300 dark:border-[#242424] rounded-2xl p-8 sm:p-12 text-center shadow-xs space-y-5">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <EyeOff className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <span className="inline-block bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 text-[10px] font-display font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      In Preparation / Draft Mode
                    </span>
                    <h2 className="text-2xl font-extrabold font-display text-[#121417] dark:text-[#FFFFFF] tracking-tight">
                      Exam Module Coming Soon
                    </h2>
                    <p className="text-sm text-[#747878] dark:text-[#a6adbb] max-w-md mx-auto leading-relaxed">
                      The syllabus, paper tracks, and old papers for <strong className="text-[#121417] dark:text-white">{currentExam.name}</strong> are currently being curated by our editorial team. Please check back shortly!
                    </p>
                  </div>
                </div>
              ) : (!isFullscreenDoc && activeTab === 'oldPapers') ? (
                <DocumentExplorer
                  examName={currentExam?.name || 'Recruitment Drive'}
                  companyName={companyName}
                  tabs={currentExam?.paperTabs || []}
                  hasAccess={hasOldPapersAccess}
                  isAdmin={isAdmin}
                  isPublicExam={currentExam?.isPublicExam ?? false}
                  watermarkText={watermarkText}
                  onOpenPaywall={() => setShowPaywallModal(true)}
                  onToggleExamPublic={handleToggleExamPublic}
                  onUpdateTabs={async (updatedTabs) => {
                    if (currentExam) {
                      queryClient.setQueryData<ExamItem[]>(['live-exams', slug, user?.email], (old) => {
                        if (!old) return old;
                        return old.map(e => e.id === currentExam.id ? { ...e, paperTabs: updatedTabs } : e);
                      });
                      await PaperService.savePaperTabNodes(currentExam.id, updatedTabs);
                      queryClient.invalidateQueries({ queryKey: ['live-exams', slug] });
                    }
                  }}
                />
              ) : (
                <>
                  {activeTab === 'aboutExam' && (() => {
                    const companyBlueprint = getBlueprintForCompany(slug || companyName);
                    if (!companyBlueprint) return null;
                    const qCount = companyBlueprint.sections.reduce((acc, s) => acc + (Number(s.question_count) || 0), 0);
                    return (
                      <div className="mb-5 p-4 rounded-xl bg-gradient-to-r from-[#FD4A32]/10 via-orange-50/70 to-transparent dark:from-[#FD4A32]/15 dark:via-[#1b1514] dark:to-transparent border border-[#FD4A32]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FD4A32] text-white">
                              Simulated Mock Available
                            </span>
                            <span className="text-xs font-mono font-bold text-gray-700 dark:text-gray-300">
                              {companyBlueprint.duration_minutes} mins · {qCount} Qs · {companyBlueprint.sections.length} Sections
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-300">
                            {companyBlueprint.description}
                          </p>
                        </div>
                        <Link
                          to={`/student/exams?company=${encodeURIComponent(slug || companyName)}`}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#FD4A32] hover:bg-[#e03f29] text-white text-xs font-display font-bold uppercase tracking-wider shadow-sm shrink-0 transition-all"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Start {companyName} Mock</span>
                        </Link>
                      </div>
                    );
                  })()}
                  <ContentRenderer
                    content={
                      activeTab === 'aboutCompany'
                        ? (currentCompanyStoreItem.aboutCompany || '')
                        : (currentExam.content || '')
                    }
                    emptyText="No details added yet."
                    className="prose-headings:font-display prose-h3:text-[#FD4A32] dark:prose-h3:text-[#FD4A32]"
                  />
                </>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-[#747878] space-y-3">
              <Building2 className="w-12 h-12 opacity-50" />
              <p className="font-bold text-sm">No exam modules found for this company.</p>
              {isAdmin && (
                <button onClick={handleAddNewExam} className="text-purple-700 underline text-xs font-bold">
                  Create the first exam module
                </button>
              )}
            </div>
          )}
        </main>

        {/* RIGHT SIDEBAR (Ad slot for Basic free candidates; completely removed for Pro & Ultra) */}
        {!isAdFree && (
          <aside className="lg:col-span-3 space-y-4">
            <div className="sticky top-6">
              <AdSpaceSlot slot="company-detail-rail" />
            </div>
          </aside>
        )}

      </div>

      {/* ✏️ MODAL: EDIT COMPANY HEADER PROFILE */}
      {showEditHeaderModal && (
        <div className="fixed inset-0 z-50 bg-[#000000]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E9ECEF] rounded-[28px] max-w-lg w-full p-6 space-y-4 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between pb-2 border-b border-[#E9ECEF]">
              <h3 className="font-display text-lg font-bold text-[#121417]">Edit Company Header Profile</h3>
              <button onClick={() => setShowEditHeaderModal(false)} className="text-[#747878] hover:text-[#121417]"><XCircle className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSaveHeaderProfile} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#747878] uppercase block">Company Name *</label>
                <input type="text" required value={headerForm.name} onChange={(e) => setHeaderForm({ ...headerForm, name: e.target.value })} className="w-full bg-[#F8F9FA] border border-[#E9ECEF] rounded-xl p-2.5 text-xs font-bold text-[#121417]" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#747878] uppercase block">Industry</label>
                  <input type="text" value={headerForm.industry} onChange={(e) => setHeaderForm({ ...headerForm, industry: e.target.value })} className="w-full bg-[#F8F9FA] border border-[#E9ECEF] rounded-xl p-2.5 text-xs text-[#121417]" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#747878] uppercase block">Headquarters</label>
                  <input type="text" value={headerForm.headquarters} onChange={(e) => setHeaderForm({ ...headerForm, headquarters: e.target.value })} className="w-full bg-[#F8F9FA] border border-[#E9ECEF] rounded-xl p-2.5 text-xs text-[#121417]" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#747878] uppercase block">Official Website URL</label>
                <input type="url" value={headerForm.website} onChange={(e) => setHeaderForm({ ...headerForm, website: e.target.value })} className="w-full bg-[#F8F9FA] border border-[#E9ECEF] rounded-xl p-2.5 text-xs text-[#121417]" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#747878] uppercase block">Logo Image URL</label>
                <input type="text" placeholder="https://... or data:image/..." value={headerForm.logoUrl} onChange={(e) => setHeaderForm({ ...headerForm, logoUrl: e.target.value })} className="w-full bg-[#F8F9FA] border border-[#E9ECEF] rounded-xl p-2.5 text-xs text-[#121417]" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#747878] uppercase block">Header Short Overview</label>
                <textarea rows={2} value={headerForm.description} onChange={(e) => setHeaderForm({ ...headerForm, description: e.target.value })} className="w-full bg-[#F8F9FA] border border-[#E9ECEF] rounded-xl p-2.5 text-xs text-[#121417]" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowEditHeaderModal(false)} className="px-4 py-2 text-xs font-bold text-[#747878]">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-purple-900 text-white rounded-full text-xs font-bold uppercase tracking-wider">Save Header Profile</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* 📄 GOOGLE DOCS STYLE FULLSCREEN DASHBOARD (WITH NIGHT MODE & URL ROUTING) */}
      {isFullscreenDoc && currentExam && (
        <div 
          className={`fixed inset-0 z-[100] flex flex-col overflow-hidden animate-fadeIn font-sans ${
            isDarkMode ? 'bg-[#141517] text-[#e3e3e3]' : 'bg-white text-[#121417]'
          }`}
        >
          {/* Top Bar Header */}
          <div className={`flex items-center justify-between px-4 py-2 border-b shrink-0 h-16 shadow-none transition-colors ${
            isDarkMode ? 'bg-[#1e1f22] border-[#2b2d31] text-[#e3e3e3]' : 'bg-white border-[#E9ECEF] text-[#121417]'
          }`}>
            <div className="flex items-center gap-3">


              <div className={`w-9 h-9 rounded font-black text-lg flex items-center justify-center shrink-0 ${
                isDarkMode ? 'bg-[#004a77] text-[#c2e7ff]' : 'bg-[#c2e7ff] text-[#001d35]'
              }`}>
                {currentCompanyStoreItem.logoUrl ? (
                  <img src={currentCompanyStoreItem.logoUrl} alt={companyName} loading="lazy" decoding="async" className="w-full h-full object-contain p-0.5" />
                ) : (
                  companyName.charAt(0)
                )}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className={`font-bold text-sm ${isDarkMode ? 'text-[#f0f4f9]' : 'text-[#121417]'}`}>
                    {currentCompanyStoreItem.name} - Old Papers
                  </span>
                  <span className="text-xs text-[#747878]">•</span>
                  <span className="font-semibold text-xs text-[#38bdf8]">Official Placement Papers</span>
                </div>
                <div className={`flex items-center gap-2 text-[11px] ${isDarkMode ? 'text-[#a6adbb]' : 'text-[#444746]'}`}>
                  <span>Official Exam Dashboard</span>
                  <span>•</span>
                  <span className="text-emerald-500 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    {isAdmin ? 'Admin Live Editor Mode' : 'Student Reader Mode'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isAdmin && (
                <button
                  onClick={handleOpenEdit}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-900 hover:bg-purple-800 text-white font-semibold text-xs transition-colors shadow-sm"
                  title="Open Admin Rich Text Editor"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Content (Rich Text)</span>
                </button>
              )}

              <button
                onClick={() => {
                  setIsFullscreenDoc(false);
                  navigate(`/companies/${slug}`);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs transition-colors ${
                  isDarkMode ? 'bg-[#2b2d31] hover:bg-[#383a40] text-[#f0f4f9]' : 'bg-[#F8F9FA] hover:bg-[#E9ECEF] border border-[#E9ECEF] text-[#121417]'
                }`}
              >
                <XCircle className="w-4 h-4" />
                Exit Fullscreen
              </button>
            </div>
          </div>

          {/* Main Content Area: Native DocumentExplorer */}
          <div className="flex-1 flex overflow-hidden w-full h-full p-4">
            <DocumentExplorer
              className="h-full min-h-0"
              examName={currentExam?.name || 'Recruitment Drive'}
              companyName={companyName}
              tabs={currentExam?.paperTabs || []}
              hasAccess={hasOldPapersAccess}
              isAdmin={isAdmin}
              isPublicExam={currentExam?.isPublicExam ?? false}
              watermarkText={watermarkText}
              onOpenPaywall={() => setShowPaywallModal(true)}
              onToggleExamPublic={handleToggleExamPublic}
              onUpdateTabs={async (updatedTabs) => {
                if (currentExam) {
                  queryClient.setQueryData<ExamItem[]>(['live-exams', slug, user?.email], (old) => {
                    if (!old) return old;
                    return old.map(e => e.id === currentExam.id ? { ...e, paperTabs: updatedTabs } : e);
                  });
                  await PaperService.savePaperTabNodes(currentExam.id, updatedTabs);
                  queryClient.invalidateQueries({ queryKey: ['live-exams', slug] });
                }
              }}
            />
          </div>
        </div>
      )}

      {/* 🔐 PAYWALL & MONETIZATION CHECKOUT MODAL */}
      {currentExam && (
        <PaywallModal
          isOpen={showPaywallModal}
          onClose={() => setShowPaywallModal(false)}
          examId={currentExam.id}
          examName={currentExam.name}
          companyName={companyName}
          userEmail={user?.email}
          onUnlocked={() => {
            checkLiveAccess();
            queryClient.invalidateQueries();
          }}
        />
      )}

      {/* 📤 SHARE WITH BATCH MODAL */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        title={`${companyName} Placement Papers, Drive Syllabus & Solutions`}
        description={`Master ${companyName} campus recruitment with real memory-based OA questions, interview transcripts, and round patterns on MockFolder.`}
        companyLogoUrl={currentCompanyStoreItem.logoUrl}
        companyName={companyName}
      />
    </div>
  );
}
