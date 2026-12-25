import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { dataStore, type ExperienceItem } from '@/services/dataStore';
import { likeStore } from '@/services/stores/likeStore';
import { useAuth } from '@/contexts/AuthContext';
import ContentRenderer from '@/components/ContentRenderer';
import { AddExperienceModal } from '@/components/AddExperienceModal';
import { EditExperienceModal } from '@/components/EditExperienceModal';
import { experienceService } from '@/services/experience.service';
import {
  Layers,
  Search,
  PlusCircle,
  FileText,
  X,
  Edit3,
  Trash2,
  Bookmark,
  BookmarkCheck,
  ThumbsUp,
  Sparkles,
} from 'lucide-react';
import LogoLoader from '@/components/LogoLoader';
import { useToast } from '@/contexts/ToastContext';
import { useSeo } from '@/hooks/useSeo';

interface ExperienceDbRow {
  id: string;
  company_name?: string | null;
  company_slug?: string | null;
  role_title?: string | null;
  student_name?: string | null;
  college?: string | null;
  year?: number | null;
  difficulty?: string | null;
  verdict?: 'SELECTED' | 'REJECTED' | null;
  upvotes?: number | null;
  drive_type?: 'ON_CAMPUS' | 'OFF_CAMPUS' | 'POOL_CAMPUS' | null;
  rounds?: unknown;
  overall_experience?: string | null;
  tips?: string | null;
  description?: string | null;
  status?: string | null;
  user_id?: string | null;
  user_email?: string | null;
}

export default function ExperiencesPage() {
  useSeo({
    title: 'Campus Interview Experiences & Placement Debriefs',
    description:
      'Read real student interview experiences, round-by-round technical and HR questions, and selection verdicts for TCS, Amazon, Accenture, Infosys, and 50+ companies.',
  });

  const { role, user, isGuest } = useAuth();
  const isAdmin = role === 'ADMIN';
  const { toast, confirmModal } = useToast();
  const queryClient = useQueryClient();

  const [searchTerm, setSearchTerm] = useState('');
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Filter States
  const [verdictFilter, setVerdictFilter] = useState<'ALL' | 'SELECTED' | 'REJECTED'>('ALL');
  const [driveTypeFilter, setDriveTypeFilter] = useState<'ALL' | 'ON_CAMPUS' | 'OFF_CAMPUS' | 'POOL_CAMPUS'>('ALL');

  // Upvote / Helpful State (100% Persistent across reloads via likeStore)
  const [upvotedIds, setUpvotedIds] = useState<string[]>(() => likeStore.getLikedExperienceIds());

  useEffect(() => {
    likeStore.init(user?.email);
  }, [user?.email]);

  useEffect(() => {
    const handleLikesChanged = () => {
      setUpvotedIds(likeStore.getLikedExperienceIds());
    };
    window.addEventListener('prepunite_likes_changed', handleLikesChanged);
    return () => window.removeEventListener('prepunite_likes_changed', handleLikesChanged);
  }, []);

  const handleToggleUpvote = (expId: string, baseCount = 0) => {
    const res = likeStore.toggleExperienceLike(expId, baseCount);
    setUpvotedIds(likeStore.getLikedExperienceIds());
    // Optimistically update React Query cache so the counter updates instantly
    queryClient.setQueryData<ExperienceItem[]>(['live-experiences'], (old) => {
      if (!old) return old;
      return old.map((item) =>
        item.id === expId ? { ...item, upvotes: res.count } : item
      );
    });
    if (res.isLiked) {
      toast.success('Marked as helpful!');
    }
  };

  // Bookmark State
  const [bookmarkedExpIds, setBookmarkedExpIds] = useState<string[]>(() => {
    return dataStore.getBookmarkedExperienceIds();
  });

  useEffect(() => {
    const handleBookmarksChanged = () => {
      setBookmarkedExpIds(dataStore.getBookmarkedExperienceIds());
    };
    window.addEventListener('prepunite_bookmarks_changed', handleBookmarksChanged);
    return () => window.removeEventListener('prepunite_bookmarks_changed', handleBookmarksChanged);
  }, []);

  const handleToggleBookmark = (expId: string) => {
    dataStore.toggleBookmarkExperience(expId);
    setBookmarkedExpIds(dataStore.getBookmarkedExperienceIds());
  };

  const { data: rawExperiences = [], isLoading } = useQuery({
    queryKey: ['live-experiences', searchTerm, isAdmin, user?.id, user?.email],
    queryFn: async () => {
      let query = supabase
        .from('experiences')
        .select(
          'id, company_name, company_slug, role_title, student_name, college, year, difficulty, verdict, upvotes, drive_type, rounds, overall_experience, tips, status, user_id, user_email'
        )
        .eq('is_deleted', false)
        .order('created_at', { ascending: false });

      if (!isAdmin) {
        const isRealUser = !isGuest && user && user.id && user.id !== 'guest' && user.email !== 'guest@prepunite.com';
        if (isRealUser) {
          const conditions: string[] = ['status.eq.APPROVED'];
          const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(user.id);
          if (isUuid) conditions.push(`user_id.eq.${user.id}`);
          if (user.email && !user.email.includes('guest@')) conditions.push(`user_email.ilike.${user.email.toLowerCase()}`);
          query = conditions.length > 1 ? query.or(conditions.join(',')) : query.eq('status', 'APPROVED');
        } else {
          query = query.eq('status', 'APPROVED');
        }
      }

      if (searchTerm && searchTerm.trim()) {
        const clean = searchTerm.trim().replace(/[%_]/g, '');
        if (clean) {
          query = query.or(
            `company_name.ilike.%${clean}%,company_slug.ilike.%${clean}%,role_title.ilike.%${clean}%,student_name.ilike.%${clean}%`
          );
        }
      }

      const { data, error } = await query;
      if (error) throw error;

      return ((data || []) as unknown as ExperienceDbRow[]).map(
        (e: ExperienceDbRow): ExperienceItem => ({
          id: e.id,
          companyName: e.company_name || e.company_slug?.toUpperCase() || 'TCS',
          role: e.role_title || 'Software Engineer',
          studentName: e.student_name || 'Student',
          college: e.college || '',
          year: e.year || 2026,
          difficulty: e.difficulty === 'EASY' || e.difficulty === 'HARD' ? e.difficulty : 'MEDIUM',
          verdict: e.verdict || 'SELECTED',
          upvotes: e.upvotes || 0,
          driveType: e.drive_type || 'ON_CAMPUS',
          userId: e.user_id || undefined,
          userEmail: e.user_email || undefined,
          overallExperience: e.overall_experience || undefined,
          tips: e.tips || undefined,
          rounds: (() => {
            try {
              return typeof e.rounds === 'string' ? JSON.parse(e.rounds) : (e.rounds as any) || [];
            } catch {
              return [{ roundTitle: 'Interview', details: e.overall_experience || '' }];
            }
          })(),
          status: e.status === 'APPROVED' || e.status === 'REJECTED' ? e.status : 'PENDING',
        })
      );
    },
    staleTime: 0,
    refetchOnWindowFocus: true,
  });

  const filteredExperiences = rawExperiences.filter((exp) => {
    if (verdictFilter !== 'ALL' && exp.verdict !== verdictFilter) return false;
    if (driveTypeFilter !== 'ALL' && (exp.driveType || 'ON_CAMPUS') !== driveTypeFilter) return false;
    return true;
  });

  const handleDelete = async (id: string) => {
    const confirmed = await confirmModal({
      title: 'Delete Experience',
      message: 'Are you sure you want to delete this interview experience? It will be archived from the platform.',
      confirmText: 'Delete Experience',
      isDanger: true,
    });
    if (!confirmed) return;

    try {
      const { error } = await supabase
        .from('experiences')
        .update({ is_deleted: true, deleted_at: new Date().toISOString() })
        .eq('id', id);
      if (error) throw error;
      queryClient.invalidateQueries({ queryKey: ['live-experiences'] });
      toast.success('Experience deleted successfully.');
    } catch (err: any) {
      toast.error(`Failed to delete experience: ${err.message || err}`);
    }
  };

  const handleRetract = async (id: string) => {
    const confirmed = await confirmModal({
      title: 'Retract Pending Submission',
      message: 'Are you sure you want to retract your interview experience? It will be permanently removed.',
      confirmText: 'Retract Submission',
      isDanger: true,
    });
    if (!confirmed) return;

    try {
      await experienceService.retractExperience(id);
      queryClient.invalidateQueries({ queryKey: ['live-experiences'] });
      toast.success('Interview experience retracted successfully.');
    } catch (err: any) {
      toast.error(`Failed to retract experience: ${err.message || err}`);
    }
  };

  const getDifficultyBadge = (d: string) => {
    switch (d) {
      case 'EASY':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#FD4A32]/10 text-[#FD4A32] dark:text-[#FD4A32] border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FD4A32] dark:bg-[#FD4A32]" />
            Easy Difficulty
          </span>
        );
      case 'HARD':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            Hard Difficulty
          </span>
        );
      case 'MEDIUM':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Medium Difficulty
          </span>
        );
    }
  };

  const getVerdictBadge = (v: string) => {
    switch (v) {
      case 'SELECTED':
        return (
          <span className="px-2.5 py-1 rounded-md text-[10px] font-display font-bold uppercase tracking-wider bg-[#FD4A32]/10 text-[#FD4A32] dark:text-[#FD4A32] border border-emerald-500/20">
            Selected
          </span>
        );
      case 'REJECTED':
        return (
          <span className="px-2.5 py-1 rounded-md text-[10px] font-display font-bold uppercase tracking-wider bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            Not Selected
          </span>
        );
      case 'WAITLISTED':
      default:
        return (
          <span className="px-2.5 py-1 rounded-md text-[10px] font-display font-bold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            Waitlisted
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-6xl mx-auto pb-12">
      {/* ── Tier 1: Page Header & Primary Actions ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9ECEF] dark:border-[#17181F]">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-display font-black text-[#121417] dark:text-white tracking-tight">
              Interview Experiences
            </h1>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-[#FD4A32]/10 text-[#FD4A32] border border-[#FD4A32]/20">
              {filteredExperiences.length}
            </span>
          </div>
          <p className="text-xs text-[#868E96] dark:text-[#A1A1AA] font-sans mt-0.5">
            Real candidate experiences shared by the community and verified by Admin before publishing.
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {isAdmin && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 font-display font-bold text-xs uppercase tracking-wider hover:bg-amber-500/15 transition-colors"
            >
              <span>Admin Moderation Queue</span>
            </Link>
          )}
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FD4A32] hover:bg-[#E0351D] text-black font-display font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
          >
            <PlusCircle className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Share Experience</span>
          </button>
          <Link
            to="/experiences/submit"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E9ECEF] dark:border-[#17181F] bg-white dark:bg-[#0D0E12] text-xs font-display font-bold uppercase tracking-wider text-[#121417] dark:text-[#E4E4E7] hover:border-[#FD4A32] hover:text-[#FD4A32] dark:hover:text-[#FD4A32] transition-colors"
            title="Open comprehensive multi-round submission form"
          >
            <FileText className="w-3.5 h-3.5 text-[#868E96] dark:text-[#71717A]" />
            <span>Full Form</span>
          </Link>
        </div>
      </div>

      {/* ── Tier 2: Unified Compact Toolbar ── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Constrained Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#868E96] dark:text-[#71717A]" />
          <input
            type="text"
            placeholder="Search company, role, or student..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-8 py-1.5 rounded-lg bg-white dark:bg-[#0D0E12] border border-[#E9ECEF] dark:border-[#17181F] text-xs text-[#121417] dark:text-[#FFFFFF] placeholder-[#868E96] dark:placeholder-[#71717A] focus:outline-none focus:border-[#FD4A32] dark:focus:border-[#FD4A32]/60 transition-colors"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#868E96] hover:text-[#121417] dark:hover:text-white cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Result Filter */}
          <div className="flex items-center gap-1">
            {(['ALL', 'SELECTED', 'REJECTED'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setVerdictFilter(v)}
                className={`px-2.5 py-1 rounded-lg text-xs font-display font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  verdictFilter === v
                    ? 'bg-[#121417] dark:bg-white text-white dark:text-black shadow-xs'
                    : 'bg-white dark:bg-[#0D0E12] border border-[#E9ECEF] dark:border-[#17181F] text-[#868E96] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-white'
                }`}
              >
                {v === 'ALL' ? 'All Results' : v === 'SELECTED' ? 'Selected' : 'Rejected'}
              </button>
            ))}
          </div>

          <div className="h-4 w-px bg-[#E9ECEF] dark:bg-[#17181F] hidden sm:block" />

          {/* Drive Type Filter */}
          <div className="flex items-center gap-1">
            {(['ALL', 'ON_CAMPUS', 'OFF_CAMPUS', 'POOL_CAMPUS'] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDriveTypeFilter(d)}
                className={`px-2.5 py-1 rounded-lg text-xs font-display font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  driveTypeFilter === d
                    ? 'bg-[#121417] dark:bg-white text-white dark:text-black shadow-xs'
                    : 'bg-white dark:bg-[#0D0E12] border border-[#E9ECEF] dark:border-[#17181F] text-[#868E96] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-white'
                }`}
              >
                {d === 'ALL' ? 'All Drives' : d === 'ON_CAMPUS' ? 'On-Campus' : d === 'OFF_CAMPUS' ? 'Off-Campus' : 'Pool'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Feed List */}
      {isLoading ? (
        <div className="py-16 flex items-center justify-center">
          <LogoLoader size="md" />
        </div>
      ) : filteredExperiences.length === 0 ? (
        <div className="p-8 sm:p-12 text-center rounded-xl border border-[#E9ECEF] dark:border-[#17181F] bg-white dark:bg-[#0D0E12] space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#FD4A32]/10 border border-[#FD4A32]/20 text-[#FD4A32] flex items-center justify-center mx-auto">
            <Layers className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="text-base font-display font-extrabold text-[#121417] dark:text-white">
              {searchTerm || verdictFilter !== 'ALL' || driveTypeFilter !== 'ALL'
                ? 'No Matching Experiences Found'
                : 'Be the First to Share a Real Interview Experience'}
            </h3>
            <p className="text-xs text-[#868E96] dark:text-[#A1A1AA] leading-relaxed">
              {searchTerm || verdictFilter !== 'ALL' || driveTypeFilter !== 'ALL'
                ? 'Try clearing your search or filter selections, or contribute your own drive report.'
                : 'Community submissions go through Admin review to keep transcripts genuine. Share yours below or explore our verified 51-company blueprints.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FD4A32] hover:bg-[#E0351D] text-black font-display font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Share Your Experience</span>
            </button>
            <Link
              to="/companies"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#E9ECEF] dark:border-[#242424] bg-[#F8F9FA] dark:bg-[#141414] text-xs font-display font-bold uppercase tracking-wider text-[#121417] dark:text-white hover:border-[#FD4A32] transition-colors"
            >
              <span>Explore Company Blueprints</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredExperiences.map((exp) => {
            const isBookmarked = bookmarkedExpIds.includes(exp.id);
            const isUpvoted = upvotedIds.includes(exp.id);
            const displayUpvotes = likeStore.getExperienceLikeCount(exp.id, exp.upvotes ?? 0);
            const isAuthor = Boolean(
              user && (
                (exp.userId && exp.userId === user.id) ||
                (exp.userEmail && user.email && exp.userEmail.toLowerCase() === user.email.toLowerCase())
              )
            );
            const isPendingAuthor = isAuthor && exp.status === 'PENDING';

            return (
              <div
                key={exp.id}
                className="p-5 sm:p-6 rounded-xl border border-[#E9ECEF] dark:border-[#17181F] bg-white dark:bg-[#0D0E12] shadow-xs space-y-4 hover:border-[#121417] dark:hover:border-[#262733] transition-all"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E9ECEF] dark:border-[#17181F] pb-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-display font-extrabold text-base text-[#121417] dark:text-[#FFFFFF]">
                        {exp.companyName}
                      </span>
                      <span className="text-xs text-[#868E96] dark:text-[#71717A]">•</span>
                      <span className="text-xs font-semibold text-[#121417] dark:text-[#FFFFFF]">
                        {exp.role}
                      </span>
                      {exp.status === 'PENDING' && (
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 uppercase tracking-wider">
                          {isAdmin ? 'Pending Moderation' : 'Pending Review (Only visible to you)'}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#868E96] dark:text-[#71717A] mt-0.5">
                      Shared by <strong className="text-[#121417] dark:text-[#FFFFFF]">{exp.studentName}</strong>
                      {exp.college ? ` (${exp.college})` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {exp.driveType && (
                      <span className="px-2 py-0.5 rounded text-[9px] font-display font-bold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                        {exp.driveType.replace(/_/g, ' ')}
                      </span>
                    )}
                    {getDifficultyBadge(exp.difficulty)}
                    {getVerdictBadge(exp.verdict)}

                    {/* Upvote / Helpful Action */}
                    <button
                      type="button"
                      onClick={() => handleToggleUpvote(exp.id, exp.upvotes ?? 0)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-display font-bold transition-all cursor-pointer ${
                        isUpvoted
                          ? 'border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400 shadow-2xs'
                          : 'border-[#E9ECEF] dark:border-[#17181F] text-[#868E96] hover:text-amber-600 hover:border-amber-500/30'
                      }`}
                      title={isUpvoted ? 'You marked this as helpful' : 'Mark this experience as helpful'}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${isUpvoted ? 'fill-amber-500 text-amber-500' : ''}`} />
                      <span>Helpful ({displayUpvotes})</span>
                    </button>

                    {/* Bookmark Action */}
                    <button
                      onClick={() => handleToggleBookmark(exp.id)}
                      className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                        isBookmarked
                          ? 'border-[#FD4A32]/30 bg-[#FD4A32]/10 text-[#FD4A32] dark:text-[#FD4A32]'
                          : 'border-[#E9ECEF] dark:border-[#17181F] text-[#868E96] hover:text-[#121417] dark:hover:text-[#FFFFFF]'
                      }`}
                      title={isBookmarked ? 'Remove from dashboard bookmarks' : 'Save experience to dashboard'}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-3.5 h-3.5" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {/* Management Actions: Admin can manage all; Authors can edit/retract their pending submission ([P2-01]) */}
                    {(isAdmin || isPendingAuthor) && (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setEditingExp(exp)}
                          className="p-1.5 rounded-md border border-[#E9ECEF] dark:border-[#17181F] text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer"
                          title="Edit experience"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => (isPendingAuthor && !isAdmin ? handleRetract(exp.id) : handleDelete(exp.id))}
                          className="p-1.5 rounded-md border border-[#E9ECEF] dark:border-[#17181F] text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 cursor-pointer"
                          title={isPendingAuthor && !isAdmin ? 'Retract submission' : 'Delete experience'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Overall Candidate Experience */}
                {exp.overallExperience && (
                  <div className="p-4 rounded-lg bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900/40 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-blue-700 dark:text-blue-400">
                      <Layers className="w-3.5 h-3.5" />
                      <h4 className="text-[10px] font-display font-bold uppercase tracking-wider">
                        Candidate Summary & Overview
                      </h4>
                    </div>
                    <p className="text-xs font-sans text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                      {exp.overallExperience}
                    </p>
                  </div>
                )}

                {/* Step-by-Step Connected Interview Timeline */}
                {exp.rounds && exp.rounds.length > 0 && (
                  <div className="pt-2">
                    <div className="text-[10px] font-display font-bold uppercase tracking-wider text-[#868E96] dark:text-[#777777] mb-3">
                      Interview Selection Process ({exp.rounds.length} {exp.rounds.length === 1 ? 'Round' : 'Rounds'})
                    </div>

                    <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#FD4A32] before:via-gray-300 dark:before:via-[#333333] before:to-transparent">
                      {exp.rounds.map((rd, rIdx) => (
                        <div key={rIdx} className="relative group">
                          {/* Step Number Dot / Badge */}
                          <div className="absolute -left-6 sm:-left-8 top-0 flex items-center justify-center w-6 h-6 rounded-full bg-[#121417] dark:bg-white text-white dark:text-black text-[11px] font-display font-extrabold shadow-sm ring-4 ring-white dark:ring-[#0D0E12] group-hover:scale-110 transition-transform">
                            {rIdx + 1}
                          </div>

                          {/* Step Content Card */}
                          <div className="space-y-2">
                            {rd.roundTitle && (
                              <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="text-sm font-display font-extrabold text-[#121417] dark:text-[#FFFFFF]">
                                  {rd.roundTitle}
                                </h4>
                              </div>
                            )}
                            <div className="text-xs font-sans text-gray-700 dark:text-gray-300 leading-relaxed bg-[#F8F9FA]/70 dark:bg-[#12131A] p-4 rounded-lg border border-[#E9ECEF] dark:border-[#1B1D26]">
                              <ContentRenderer
                                content={rd.details}
                                className="text-xs font-sans text-[#121417] dark:text-[#FFFFFF]"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Candidate Tips & Advice */}
                {exp.tips && (
                  <div className="p-4 rounded-lg bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
                      <Sparkles className="w-3.5 h-3.5" />
                      <h4 className="text-[10px] font-display font-bold uppercase tracking-wider">
                        Preparation Tips & Pro Advice
                      </h4>
                    </div>
                    <p className="text-xs font-sans text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                      {exp.tips}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ➕ Extracted Add Experience Modal */}
      <AddExperienceModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={() => {
          queryClient.invalidateQueries({ queryKey: ['live-experiences'] });
          queryClient.invalidateQueries({ queryKey: ['admin-experiences'] });
          queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
        }}
      />

      {/* ✏️ Extracted Edit Experience Modal */}
      <EditExperienceModal
        experience={editingExp}
        isOpen={!!editingExp}
        onClose={() => setEditingExp(null)}
        onSuccess={() => {
          queryClient.invalidateQueries({ queryKey: ['live-experiences'] });
          queryClient.invalidateQueries({ queryKey: ['admin-experiences'] });
          queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
        }}
      />
    </div>
  );
}
