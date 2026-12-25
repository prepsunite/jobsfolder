import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Code2,
  Terminal,
  Brain,
  Search,
  CheckCircle2,
  Circle,
  Copy,
  Check,
  Layers,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Clock,
  HardDrive,
  Lightbulb,
  X,
  XCircle,
  Zap,
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  Hash,
  Shuffle,
  Sliders,
  Grid,
  Type,
  Sparkles,
  Cpu,
  Binary,
  ArrowLeft,
  BookOpen,
  Folder,
  FileCode,
  GitMerge,
  Database,
  Network,
  Server,
  Plus,
  Edit2,
  Trash2,
  Upload,
  Flame,
  ExternalLink,
  Building2,
  Filter,
} from 'lucide-react';
import { useAuth, GUEST_EMAIL } from '@/contexts/AuthContext';
import { technicalService } from '@/services/technical.service';
import { STAGE_SUBTOPIC_TO_STAGE_MAP } from '@/services/programmingTopicsData';
import audioEffects from '@/utils/audioEffects';
import TechnicalBulkImportModal from '@/components/technical/TechnicalBulkImportModal';
import TopicCheatcodeModal from '@/components/TopicCheatcodeModal';
import CampusDsaRoadmapView from '@/components/technical/CampusDsaRoadmapView';
import LeetCodeSyncWidget from '@/components/technical/LeetCodeSyncWidget';
import type { ProgrammingProblem, TechnicalMcq, TechnicalMcqProgress, ProblemLevel, TechnicalTrack, ProgrammingTopic } from '@/types/technical';
import { useToast } from '@/contexts/ToastContext';
import AdSpaceSlot from '@/components/AdSpaceSlot';
import { useSubscription } from '@/hooks/useSubscription';
import { useSeo } from '@/hooks/useSeo';
import { getTechnicalTopicIcon, ALL_ADMIN_ICONS } from '@/utils/topicIcons';
import { SqlResultTable, SqlSetupTablesView } from '@/components/SqlTableView';

const TOPIC_ICON_MAP: Record<string, React.ComponentType<any>> = ALL_ADMIN_ICONS;

export default function TechnicalHubPage() {
  const { isAdmin, user } = useAuth();
  const { isAdFree } = useSubscription();
  const queryClient = useQueryClient();
  const { toast, confirmModal } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const trackParam = searchParams.get('track');
  const topicParam = searchParams.get('topic');

  const activeTrack: TechnicalTrack = useMemo(() => {
    if (trackParam === 'campus-dsa') return 'CAMPUS_DSA';
    if (trackParam === 'sql') return 'SQL_PRACTICE';
    if (trackParam === 'mcqs') return 'TECHNICAL_MCQS';
    return 'PROGRAMMING_150';
  }, [trackParam]);

  const handleTrackChange = (track: TechnicalTrack) => {
    let paramVal = 'programming-150';
    if (track === 'CAMPUS_DSA') paramVal = 'campus-dsa';
    if (track === 'SQL_PRACTICE') paramVal = 'sql';
    if (track === 'TECHNICAL_MCQS') paramVal = 'mcqs';
    setSearchParams({ track: paramVal });
    setSelectedCategory('ALL');
    setSelectedLevel('ALL');
    setSelectedStatus('ALL');
    setSelectedQuestionType('ALL');
    setSelectedStage('');
    setSelectedSubtopic('ALL');
    setSearchQuery('');
  };

  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<'ALL' | 'UNSOLVED' | 'SOLVED' | 'RETRY'>('ALL');
  const [selectedQuestionType, setSelectedQuestionType] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedStage, setSelectedStage] = useState<string>('');
  const [selectedSubtopic, setSelectedSubtopic] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProblem, setSelectedProblem] = useState<ProgrammingProblem | null>(null);
  const [expandedSolutions, setExpandedSolutions] = useState<Record<string, boolean>>({});
  const [verifiedMcqAnswers, setVerifiedMcqAnswers] = useState<Record<string, { correctOptionIndex: number; explanation?: string }>>({});
  const [loadedProblemSolutions, setLoadedProblemSolutions] = useState<Record<string, { explanation?: string; solutions?: Record<string, string>; timeComplexity?: string; spaceComplexity?: string }>>({});
  const [problemLanguages, setProblemLanguages] = useState<Record<string, 'java' | 'python' | 'cpp' | 'c' | 'sql'>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showBulkModal, setShowBulkModal] = useState<boolean>(false);

  // Admin Topic Editor State
  const [isEditingTopic, setIsEditingTopic] = useState(false);
  const [editingTopic, setEditingTopic] = useState<Partial<ProgrammingTopic> | null>(null);

  // Admin Problem / MCQ Editor State
  const [isEditingProblem, setIsEditingProblem] = useState(false);
  const [editingProblem, setEditingProblem] = useState<Partial<ProgrammingProblem> | null>(null);
  const [isEditingMcq, setIsEditingMcq] = useState(false);
  const [editingMcq, setEditingMcq] = useState<Partial<TechnicalMcq> | null>(null);

  // Admin Multi-Select State
  const [selectedItemIds, setSelectedItemIds] = useState<Set<string>>(new Set());

  const toggleItemSelection = (id: string) => {
    setSelectedItemIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  useEffect(() => {
    setSelectedItemIds(new Set());
  }, [topicParam, activeTrack]);

  // Pagination State matching Aptitude
  const [currentPage, setCurrentPage] = useState(1);
  const QUESTIONS_PER_PAGE = 10;
  const listTopRef = useRef<HTMLDivElement>(null);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    if (listTopRef.current) {
      const yOffset = -24;
      const elementPosition = listTopRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY + yOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Reset subtopic when track or topic changes
  useEffect(() => {
    setSelectedSubtopic('ALL');
  }, [topicParam, activeTrack]);

  // Reset pagination on filter or topic change
  useEffect(() => {
    setCurrentPage(1);
  }, [topicParam, activeTrack, selectedLevel, selectedStatus, selectedStage, selectedSubtopic, selectedQuestionType, searchQuery]);

  // Cheatcode / Tips Modal State
  const [showCheatcodeModal, setShowCheatcodeModal] = useState(false);

  // Technical MCQ Progress & State
  const [mcqProgress, setMcqProgress] = useState<Record<string, TechnicalMcqProgress>>(() =>
    technicalService.getMcqProgress()
  );
  const [revealedMcqExpl, setRevealedMcqExpl] = useState<Record<string, boolean>>({});
  const [isMuted, setIsMuted] = useState<boolean>(() => audioEffects.getMuted());

  const handleToggleSound = () => {
    const next = audioEffects.toggleMute();
    setIsMuted(next);
  };

  // Query Topics for activeTrack (Supabase-first)
  const { data: topics = [], refetch: refetchTopics } = useQuery<ProgrammingTopic[]>({
    queryKey: ['technical-topics', activeTrack],
    queryFn: () => technicalService.getTopicsForTrack(activeTrack),
  });

  // Query Live Topic Question Counts (Supabase-first)
  const { data: liveCountMap = {}, refetch: refetchCounts } = useQuery<Record<string, number>>({
    queryKey: ['technical-topic-counts', activeTrack],
    queryFn: () => technicalService.getTopicCountsMap(activeTrack),
  });

  // Query Programming 150 Problems (Supabase-first)
  const { data: p150Problems = [], refetch: refetchP150 } = useQuery({
    queryKey: ['programming-150-problems'],
    queryFn: () => technicalService.getProgramming150Problems(),
  });

  // Query Campus DSA Problems (Supabase-first)
  const { data: dsaProblems = [], refetch: refetchDsa } = useQuery({
    queryKey: ['campus-dsa-problems'],
    queryFn: () => technicalService.getCampusDsaProblems(),
  });

  // Query SQL Practice Problems (Supabase-first)
  const { data: sqlProblems = [], refetch: refetchSql } = useQuery({
    queryKey: ['sql-practice-problems'],
    queryFn: () => technicalService.getSqlPracticeProblems(),
  });

  // Query Technical MCQs (Supabase-first)
  const { data: mcqs = [], refetch: refetchMcqs } = useQuery({
    queryKey: ['technical-mcqs'],
    queryFn: () => technicalService.getTechnicalMcqs(),
  });

  // Unified Bulk Import / Storage Update Refetcher
  const handleBulkImportSuccess = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['programming-150-problems'] });
    queryClient.invalidateQueries({ queryKey: ['campus-dsa-problems'] });
    queryClient.invalidateQueries({ queryKey: ['sql-practice-problems'] });
    queryClient.invalidateQueries({ queryKey: ['technical-mcqs'] });
    queryClient.invalidateQueries({ queryKey: ['technical-topic-counts'] });
    refetchP150();
    refetchDsa();
    refetchSql();
    refetchMcqs();
    refetchCounts();
  }, [queryClient, refetchP150, refetchDsa, refetchSql, refetchMcqs, refetchCounts]);

  // Listen to cross-tab / local storage updates
  useEffect(() => {
    const handleStorageUpdate = () => {
      queryClient.invalidateQueries({ queryKey: ['programming-150-problems'] });
      queryClient.invalidateQueries({ queryKey: ['campus-dsa-problems'] });
      queryClient.invalidateQueries({ queryKey: ['sql-practice-problems'] });
      queryClient.invalidateQueries({ queryKey: ['technical-mcqs'] });
      queryClient.invalidateQueries({ queryKey: ['technical-topic-counts'] });
      refetchP150();
      refetchDsa();
      refetchSql();
      refetchMcqs();
      refetchCounts();
    };
    window.addEventListener('prepunite-storage-update', handleStorageUpdate);
    return () => window.removeEventListener('prepunite-storage-update', handleStorageUpdate);
  }, [queryClient, refetchP150, refetchDsa, refetchSql, refetchMcqs, refetchCounts]);

  // Hydrate user progress from Supabase on mount / when user changes
  useEffect(() => {
    if (user?.email && user.email !== GUEST_EMAIL) {
      technicalService.fetchAndSyncFromSupabase(user.email).then(() => {
        setMcqProgress(technicalService.getMcqProgress());
        refetchP150();
        refetchDsa();
        refetchSql();
      });
    }
  }, [user?.email, refetchP150, refetchDsa, refetchSql]);

  // Active list based on track
  const currentProblems = useMemo(() => {
    if (activeTrack === 'PROGRAMMING_150') return p150Problems;
    if (activeTrack === 'SQL_PRACTICE') return sqlProblems;
    return dsaProblems;
  }, [activeTrack, p150Problems, sqlProblems, dsaProblems]);

  // Active track stats for header analytics
  const activeTrackProblems = useMemo(() => {
    if (activeTrack === 'PROGRAMMING_150') return p150Problems;
    if (activeTrack === 'SQL_PRACTICE') return sqlProblems;
    if (activeTrack === 'CAMPUS_DSA') return dsaProblems;
    return [];
  }, [activeTrack, p150Problems, sqlProblems, dsaProblems]);

  const mcqSolvedCount = useMemo(() => {
    return mcqs.filter(m => mcqProgress[m.id]?.solved).length;
  }, [mcqs, mcqProgress]);

  const mcqRetryCount = useMemo(() => {
    return mcqs.filter(m => !mcqProgress[m.id]?.solved && (mcqProgress[m.id]?.wrongPicks?.length ?? 0) > 0).length;
  }, [mcqs, mcqProgress]);

  const mcqUnsolvedCount = useMemo(() => {
    return mcqs.filter(m => !mcqProgress[m.id]?.solved).length;
  }, [mcqs, mcqProgress]);

  // MCQ Difficulty breakdown matching Aptitude Easy / Medium / Hard
  const mcqEasy = useMemo(() => mcqs.filter(m => (m.difficulty || 'EASY') === 'EASY'), [mcqs]);
  const mcqEasySolved = useMemo(() => mcqEasy.filter(m => mcqProgress[m.id]?.solved).length, [mcqEasy, mcqProgress]);
  const mcqEasyPct = mcqEasy.length > 0 ? Math.round((mcqEasySolved / mcqEasy.length) * 100) : 0;

  const mcqMedium = useMemo(() => mcqs.filter(m => m.difficulty === 'MEDIUM'), [mcqs]);
  const mcqMediumSolved = useMemo(() => mcqMedium.filter(m => mcqProgress[m.id]?.solved).length, [mcqMedium, mcqProgress]);
  const mcqMediumPct = mcqMedium.length > 0 ? Math.round((mcqMediumSolved / mcqMedium.length) * 100) : 0;

  const mcqHard = useMemo(() => mcqs.filter(m => m.difficulty === 'HARD'), [mcqs]);
  const mcqHardSolved = useMemo(() => mcqHard.filter(m => mcqProgress[m.id]?.solved).length, [mcqHard, mcqProgress]);
  const mcqHardPct = mcqHard.length > 0 ? Math.round((mcqHardSolved / mcqHard.length) * 100) : 0;

  const activeTrackSolved = useMemo(() => {
    if (activeTrack === 'TECHNICAL_MCQS') return mcqSolvedCount;
    return activeTrackProblems.filter(p => p.solved).length;
  }, [activeTrack, activeTrackProblems, mcqSolvedCount]);

  const activeTrackTotal = useMemo(() => {
    if (activeTrack === 'TECHNICAL_MCQS') return mcqs.length;
    return activeTrackProblems.length;
  }, [activeTrack, activeTrackProblems, mcqs]);

  const basicProblems = useMemo(() => activeTrackProblems.filter(p => p.level === 'BASIC'), [activeTrackProblems]);
  const basicSolved = useMemo(() => basicProblems.filter(p => p.solved).length, [basicProblems]);
  const basicPct = basicProblems.length > 0 ? Math.round((basicSolved / basicProblems.length) * 100) : 0;

  const mediumProblems = useMemo(() => activeTrackProblems.filter(p => p.level === 'MEDIUM'), [activeTrackProblems]);
  const mediumSolved = useMemo(() => mediumProblems.filter(p => p.solved).length, [mediumProblems]);
  const mediumPct = mediumProblems.length > 0 ? Math.round((mediumSolved / mediumProblems.length) * 100) : 0;

  const hardProblems = useMemo(() => activeTrackProblems.filter(p => p.level === 'HARD'), [activeTrackProblems]);
  const hardSolved = useMemo(() => hardProblems.filter(p => p.solved).length, [hardProblems]);
  const hardPct = hardProblems.length > 0 ? Math.round((hardSolved / hardProblems.length) * 100) : 0;

  // Donut chart dimensions matching Aptitude
  const radius = 28;
  const strokeWidth = 4.5;
  const circumference = 2 * Math.PI * radius;
  const codingPortion = activeTrackTotal > 0 ? (activeTrackSolved / activeTrackTotal) * circumference : 0;
  const codingDashOffset = circumference - codingPortion;

  // Filter topics (Admins see all, Users see non-hidden)
  const currentCategoryTopics = useMemo(() => {
    return topics.filter(t => isAdmin || !t.is_hidden);
  }, [topics, isAdmin]);

  // Active topic object if topicParam is set
  const activeTopic = useMemo(() => {
    if (!topicParam) return null;
    return topics.find(t => t.id === topicParam) || null;
  }, [topicParam, topics]);

  const seoMeta = useMemo(() => {
    const trackNames: Record<TechnicalTrack, string> = {
      PROGRAMMING_150: 'Programming 150 Coding Sheet',
      CAMPUS_DSA: 'Campus DSA Placement Roadmap',
      SQL_PRACTICE: 'SQL Query Practice Lab',
      TECHNICAL_MCQS: 'Technical & Core CS MCQs',
    };
    const trackLabel = trackNames[activeTrack] || 'Technical Placement Hub';
    const topicTitle = activeTopic ? (activeTopic.title || activeTopic.name) : null;
    return {
      title: topicTitle ? `${topicTitle} – ${trackLabel}` : trackLabel,
      description: topicTitle
        ? `Practice ${topicTitle} in ${trackLabel} with interactive test cases, multi-language solutions, and complexity analysis on MockFolder.`
        : `Master ${trackLabel} for campus placements with curated problems, Core CS MCQs, SQL queries, and a live Monaco coding studio on MockFolder.`,
    };
  }, [activeTrack, activeTopic]);

  useSeo({
    title: seoMeta.title,
    description: seoMeta.description,
    preserveQueryParams: ['track', 'topic'],
  });

  // Distinct clusters/stages for directory filter
  const stages = useMemo(() => {
    const rawClusters = Array.from(new Set(currentCategoryTopics.map(t => t.cluster)));
    if (activeTrack === 'PROGRAMMING_150') {
      return ['All Stages', ...rawClusters];
    }
    if (activeTrack === 'CAMPUS_DSA') {
      return ['All Patterns', ...rawClusters];
    }
    if (activeTrack === 'SQL_PRACTICE') {
      return ['All SQL Stages', ...rawClusters];
    }
    return ['All Topics', ...rawClusters];
  }, [currentCategoryTopics, activeTrack]);

  // Auto-synchronize stage/cluster selection when track changes or on initial load
  useEffect(() => {
    if (stages.length > 0) {
      if (activeTrack === 'PROGRAMMING_150') {
        if (!selectedStage || !stages.includes(selectedStage)) {
          // Default to Stage 1 initially, but allow user to select 'All Stages'
          const stage1 = stages.find(s => s.toLowerCase().includes('stage 1')) || stages[0];
          setSelectedStage(stage1);
        }
      } else if (activeTrack === 'CAMPUS_DSA') {
        if (!selectedStage || !stages.includes(selectedStage)) {
          setSelectedStage('All Patterns');
        }
      } else if (activeTrack === 'SQL_PRACTICE') {
        if (!selectedStage || !stages.includes(selectedStage)) {
          setSelectedStage('All SQL Stages');
        }
      } else if (activeTrack === 'TECHNICAL_MCQS') {
        if (!selectedStage || !stages.includes(selectedStage)) {
          setSelectedStage('All Topics');
        }
      }
    }
  }, [stages, selectedStage, activeTrack]);

  // Filtered topics for directory
  const filteredTopics = useMemo(() => {
    return currentCategoryTopics.filter(t => {
      if (activeTrack === 'PROGRAMMING_150') {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = (t.title || t.name || '').toLowerCase().includes(q);
          const matchesDesc = (t.description || '').toLowerCase().includes(q);
          const matchesCluster = (t.cluster || '').toLowerCase().includes(q);
          const matchesSubtopics = t.subtopics?.some(sub => 
            sub.title.toLowerCase().includes(q) || (sub.description || '').toLowerCase().includes(q)
          );
          return matchesTitle || matchesDesc || matchesCluster || matchesSubtopics;
        }
        return true;
      }
      const isAll =
        !selectedStage ||
        selectedStage === 'All Stages' ||
        selectedStage === 'All Topics' ||
        selectedStage === 'All Patterns' ||
        selectedStage === 'All SQL Stages' ||
        selectedStage === 'ALL';
      if (!isAll && t.cluster !== selectedStage) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.cluster.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [currentCategoryTopics, selectedStage, searchQuery, activeTrack]);

  // Active topic problems
  const activeTopicProblems = useMemo(() => {
    if (!activeTopic) return [];
    if (activeTrack === 'CAMPUS_DSA') {
      return dsaProblems.filter(p => p.topicId === activeTopic.id);
    }
    if (activeTrack === 'SQL_PRACTICE') {
      return sqlProblems.filter(p => p.topicId === activeTopic.id || p.category === activeTopic.category);
    }
    return p150Problems.filter(p => 
      p.topicId === activeTopic.id || 
      (activeTopic.subtopicIds && !!p.topicId && activeTopic.subtopicIds.includes(p.topicId)) ||
      (!!p.topicId && STAGE_SUBTOPIC_TO_STAGE_MAP[p.topicId] === activeTopic.id)
    );
  }, [activeTopic, activeTrack, p150Problems, sqlProblems, dsaProblems]);

  // Active topic MCQs
  const activeTopicMcqs = useMemo(() => {
    if (!activeTopic || activeTrack !== 'TECHNICAL_MCQS') return [];
    return mcqs.filter(m => m.topicId === activeTopic.id);
  }, [activeTopic, activeTrack, mcqs]);

  const activeTopicSolvedCount = useMemo(() => {
    if (activeTrack === 'TECHNICAL_MCQS') {
      return activeTopicMcqs.filter(m => mcqProgress[m.id]?.solved).length;
    }
    return activeTopicProblems.filter(p => p.solved).length;
  }, [activeTrack, activeTopicMcqs, activeTopicProblems, mcqProgress]);

  const activeTopicTotalCount = useMemo(() => {
    if (activeTrack === 'TECHNICAL_MCQS') return activeTopicMcqs.length;
    return activeTopicProblems.length;
  }, [activeTrack, activeTopicMcqs, activeTopicProblems]);

  const topicPercentage = activeTopicTotalCount > 0 ? Math.round((activeTopicSolvedCount / activeTopicTotalCount) * 100) : 0;

  // Filtered Problems
  const filteredProblems = useMemo(() => {
    const list = activeTopic ? activeTopicProblems : currentProblems;
    return list.filter(p => {
      if (!isAdmin && p.is_hidden) return false;
      if (selectedSubtopic !== 'ALL' && p.topicId !== selectedSubtopic) return false;
      if (selectedLevel !== 'ALL' && p.level !== selectedLevel) return false;
      if (selectedStatus === 'SOLVED' && !p.solved) return false;
      if (selectedStatus === 'UNSOLVED' && p.solved) return false;
      if (selectedCategory !== 'ALL' && p.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesDesc = p.description.toLowerCase().includes(q);
        const matchesCategory = (p.categoryLabel || '').toLowerCase().includes(q);
        const matchesCompany = p.companyTags?.some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesDesc && !matchesCategory && !matchesCompany) return false;
      }
      return true;
    });
  }, [activeTopic, activeTopicProblems, currentProblems, selectedSubtopic, selectedLevel, selectedStatus, selectedCategory, searchQuery, isAdmin]);

  // Filtered MCQs
  const filteredMcqs = useMemo(() => {
    const list = activeTopic ? activeTopicMcqs : mcqs;
    return list.filter(mcq => {
      if (!isAdmin && mcq.is_hidden) return false;
      const prog = mcqProgress[mcq.id];
      const isSolved = prog?.solved ?? false;
      const isRetry = !isSolved && (prog?.wrongPicks?.length ?? 0) > 0;

      if (selectedStatus === 'SOLVED' && !isSolved) return false;
      if (selectedStatus === 'UNSOLVED' && isSolved) return false;
      if (selectedStatus === 'RETRY' && !isRetry) return false;

      if (selectedLevel !== 'ALL' && mcq.difficulty !== selectedLevel) return false;
      if (selectedQuestionType !== 'ALL' && mcq.questionType !== selectedQuestionType && mcq.question_type !== selectedQuestionType) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQ = mcq.question.toLowerCase().includes(q);
        const matchesTopic = mcq.topic.toLowerCase().includes(q);
        const matchesCode = mcq.codeSnippet?.toLowerCase().includes(q) ?? false;
        const matchesTags = mcq.companyTags?.some(t => t.toLowerCase().includes(q)) ?? false;
        if (!matchesQ && !matchesTopic && !matchesCode && !matchesTags) return false;
      }

      return true;
    });
  }, [activeTopic, activeTopicMcqs, mcqs, selectedStatus, selectedLevel, selectedQuestionType, searchQuery, mcqProgress, isAdmin]);

  const currentFilteredListLength = activeTrack === 'TECHNICAL_MCQS' ? filteredMcqs.length : filteredProblems.length;
  const totalPages = Math.ceil(currentFilteredListLength / QUESTIONS_PER_PAGE);

  const handleSelectMcqOption = async (mcq: TechnicalMcq, optIdx: number) => {
    const cached = verifiedMcqAnswers[mcq.id];
    const knownCorrectIdx = cached ? cached.correctOptionIndex : mcq.correctOptionIndex;
    let isCorrect = false;

    if (typeof knownCorrectIdx === 'number' && knownCorrectIdx >= 0) {
      isCorrect = optIdx === knownCorrectIdx;
    } else {
      if (!user?.email || user.email === GUEST_EMAIL) {
        toast.info('Please sign in to verify MCQ answers and track progress.');
        return;
      }
      const res = await technicalService.verifyTechnicalMcqAnswer(mcq.id, optIdx, false);
      if (res.locked) {
        toast.warning(res.message || 'Answer key is locked during an active exam window.');
        return;
      }
      isCorrect = Boolean(res.is_correct);
      if (typeof res.correct_option_index === 'number') {
        setVerifiedMcqAnswers(prev => ({
          ...prev,
          [mcq.id]: {
            correctOptionIndex: res.correct_option_index as number,
            explanation: res.explanation || '',
          },
        }));
      }
    }

    const currentProg = mcqProgress[mcq.id] || { solved: false, wrongPicks: [] };

    if (isCorrect) {
      audioEffects.playSuccessChime();
      const updated: TechnicalMcqProgress = {
        solved: true,
        wrongPicks: currentProg.wrongPicks,
        selectedOption: optIdx,
        timestamp: Date.now(),
      };
      technicalService.saveMcqProgress(mcq.id, updated, user?.email);
      setMcqProgress(prev => ({ ...prev, [mcq.id]: updated }));
    } else {
      audioEffects.playErrorBuzz();
      const newWrong = currentProg.wrongPicks.includes(optIdx)
        ? currentProg.wrongPicks
        : [...currentProg.wrongPicks, optIdx];
      const updated: TechnicalMcqProgress = {
        solved: false,
        wrongPicks: newWrong,
        selectedOption: optIdx,
        timestamp: Date.now(),
      };
      technicalService.saveMcqProgress(mcq.id, updated, user?.email);
      setMcqProgress(prev => ({ ...prev, [mcq.id]: updated }));
    }
  };

  const toggleMcqExplanation = async (mcqId: string) => {
    const nextOpen = !revealedMcqExpl[mcqId];
    if (nextOpen) {
      const target = [...mcqs, ...activeTopicMcqs].find(m => m.id === mcqId);
      const cached = verifiedMcqAnswers[mcqId];
      if (target && (target.correctOptionIndex === undefined || target.correctOptionIndex < 0) && !cached) {
        if (!user?.email || user.email === GUEST_EMAIL) {
          toast.info('Please sign in to inspect Technical MCQ solutions.');
          return;
        }
        const res = await technicalService.verifyTechnicalMcqAnswer(mcqId, null, true);
        if (res.locked) {
          toast.warning(res.message || 'Explanation is locked during an active exam window.');
          return;
        }
        if (typeof res.correct_option_index === 'number') {
          setVerifiedMcqAnswers(prev => ({
            ...prev,
            [mcqId]: {
              correctOptionIndex: res.correct_option_index as number,
              explanation: res.explanation || '',
            },
          }));
        }
      }
    }
    setRevealedMcqExpl(prev => ({
      ...prev,
      [mcqId]: nextOpen,
    }));
  };

  const handleToggleDsaSolve = (problemId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const isNowSolved = technicalService.toggleCampusDsaProblemSolved(problemId, user?.email);
    if (!isMuted) {
      if (isNowSolved) audioEffects.playSuccessChime();
      else audioEffects.playErrorBuzz();
    }
    refetchDsa();
  };

  const toggleSolution = async (problemId: string) => {
    const nextOpen = !expandedSolutions[problemId];
    if (nextOpen && !loadedProblemSolutions[problemId]) {
      const prob = activeTopicProblems.find(p => p.id === problemId) || currentProblems.find(p => p.id === problemId);
      const hasEmbeddedCode = prob?.solutions && Object.values(prob.solutions).some(v => typeof v === 'string' && v.trim().length > 12);
      if (!hasEmbeddedCode) {
        if (!user?.email || user.email === GUEST_EMAIL) {
          toast.info('Please sign in to unlock verified code solutions.');
          return;
        }
        const res = await technicalService.getPracticeProblemSolution(problemId);
        if (res.locked) {
          toast.warning(res.message || 'Solutions are locked during an active exam session.');
          return;
        }
        if (res.solutions || res.explanation) {
          setLoadedProblemSolutions(prev => ({
            ...prev,
            [problemId]: {
              explanation: res.explanation,
              solutions: res.solutions,
              timeComplexity: res.time_complexity,
              spaceComplexity: res.space_complexity,
            },
          }));
        }
      }
    }
    setExpandedSolutions(prev => ({
      ...prev,
      [problemId]: nextOpen,
    }));
  };

  const setProblemLanguage = (problemId: string, lang: 'java' | 'python' | 'cpp' | 'c' | 'sql') => {
    setProblemLanguages(prev => ({
      ...prev,
      [problemId]: lang,
    }));
  };

  const handleCopyCode = (codeText: string, problemId: string) => {
    if (!codeText) return;
    navigator.clipboard.writeText(codeText);
    setCopiedId(problemId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const selectTopic = (topicId: string) => {
    let paramVal = 'programming-150';
    if (activeTrack === 'CAMPUS_DSA') paramVal = 'campus-dsa';
    if (activeTrack === 'SQL_PRACTICE') paramVal = 'sql';
    if (activeTrack === 'TECHNICAL_MCQS') paramVal = 'mcqs';
    setSearchParams({ track: paramVal, topic: topicId });
    setSearchQuery('');
    setSelectedLevel('ALL');
    setSelectedStatus('ALL');
    setSelectedSubtopic('ALL');
  };

  const clearSelectedTopic = () => {
    let paramVal = 'programming-150';
    if (activeTrack === 'CAMPUS_DSA') paramVal = 'campus-dsa';
    if (activeTrack === 'SQL_PRACTICE') paramVal = 'sql';
    if (activeTrack === 'TECHNICAL_MCQS') paramVal = 'mcqs';
    setSearchParams({ track: paramVal });
    setSearchQuery('');
    setSelectedLevel('ALL');
    setSelectedStatus('ALL');
    setSelectedSubtopic('ALL');
  };

  // ─── ADMIN TOPIC ACTIONS ──────────────────────────────────────────────────
  const openTopicEditor = (e: React.MouseEvent, topic?: ProgrammingTopic) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAdmin) return;

    if (topic) {
      setEditingTopic({ ...topic });
    } else {
      const rawClusters = Array.from(new Set(topics.map(t => t.cluster)));
      setEditingTopic({
        id: '',
        title: '',
        name: '',
        track: activeTrack,
        category: activeTrack === 'TECHNICAL_MCQS' ? 'C_PROGRAMMING' : 'SYNTAX_BASICS',
        cluster: rawClusters[0] || (activeTrack === 'PROGRAMMING_150' ? 'Stage 1: Language & Control Flow' : 'General'),
        description: '',
        iconName: 'Code2',
        icon_name: 'Code2',
        tips: [],
        is_hidden: false,
        sort_order: topics.length + 1,
      });
    }
    setIsEditingTopic(true);
  };

  const saveTopic = async () => {
    if (!editingTopic || !editingTopic.id || !(editingTopic.name || editingTopic.title)) {
      toast.error("Topic ID and Title/Name are required.");
      return;
    }

    const res = await technicalService.saveTopic({
      ...editingTopic,
      track: editingTopic.track || activeTrack,
      name: editingTopic.name || editingTopic.title,
      title: editingTopic.name || editingTopic.title,
    });

    if (res.success) {
      setIsEditingTopic(false);
      setEditingTopic(null);
      refetchTopics();
      queryClient.invalidateQueries({ queryKey: ['technical-topics'] });
      toast.success("Topic saved successfully.");
    } else {
      toast.error("Error saving topic: " + res.error);
    }
  };

  const handleToggleTopicHide = async (e: React.MouseEvent, topic: ProgrammingTopic) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAdmin) return;

    const success = await technicalService.toggleTopicVisibility(topic.id, !topic.is_hidden);
    if (success) {
      refetchTopics();
      queryClient.invalidateQueries({ queryKey: ['technical-topics'] });
      toast.success(`Topic is now ${!topic.is_hidden ? 'hidden' : 'visible'}.`);
    } else {
      toast.error("Failed to toggle visibility");
    }
  };

  const handleDeleteTopic = async (e: React.MouseEvent, topic: ProgrammingTopic) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAdmin) return;

    const confirmed = await confirmModal({
      title: "Delete Topic",
      message: `Are you sure you want to permanently delete topic "${topic.title}"?`,
      confirmText: "Delete Topic",
      isDanger: true,
    });
    if (!confirmed) return;

    const success = await technicalService.deleteTopic(topic.id);
    if (success) {
      refetchTopics();
      queryClient.invalidateQueries({ queryKey: ['technical-topics'] });
      toast.success("Topic deleted successfully.");
    } else {
      toast.error("Failed to delete topic");
    }
  };

  // ─── ADMIN PROBLEM ACTIONS ────────────────────────────────────────────────
  const openProblemEditor = (e: React.MouseEvent, problem?: ProgrammingProblem) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAdmin) return;

    if (problem) {
      setEditingProblem({ ...problem });
    } else {
      const defaultTopic =
        activeTopic?.id ||
        topics[0]?.id ||
        (activeTrack === 'CAMPUS_DSA'
          ? 'stage-1-two-pointers'
          : activeTrack === 'SQL_PRACTICE'
          ? 'sql-select-basics'
          : 'syntax-operators');
      setEditingProblem({
        id: `p-${Date.now()}`,
        topicId: defaultTopic,
        track: activeTrack === 'CAMPUS_DSA' ? 'CAMPUS_DSA' : activeTrack === 'SQL_PRACTICE' ? 'SQL_PRACTICE' : 'PROGRAMMING_150',
        title: '',
        level: 'MEDIUM',
        category: (activeTopic?.category as any) || (activeTrack === 'SQL_PRACTICE' ? 'SQL_SELECT' : 'ARRAYS'),
        categoryLabel: activeTopic?.title || (activeTrack === 'SQL_PRACTICE' ? 'SQL Query Lab' : 'General Programming'),
        description: '',
        constraints: activeTrack === 'SQL_PRACTICE' ? ['Write a read-only SELECT / WITH SQLite query.'] : ['1 <= N <= 10^5'],
        sampleInput: '',
        sampleOutput: '',
        explanation: '',
        solutions:
          activeTrack === 'SQL_PRACTICE'
            ? { sql: 'SELECT * FROM table_name;' }
            : { java: '// Java solution', python: '# Python solution', cpp: '// C++ solution', c: '// C solution' },
        timeComplexity: activeTrack === 'SQL_PRACTICE' ? 'SQLite Query' : 'O(N)',
        spaceComplexity: activeTrack === 'SQL_PRACTICE' ? 'Relational' : 'O(1)',
        hints: [],
        companyTags: ['TCS', 'Infosys', 'Cognizant', 'Accenture'],
        is_hidden: false,
        leetcodeNumber: undefined,
        leetcodeUrl: '',
        pattern: '',
        keyIntuition: '',
      });
    }
    setIsEditingProblem(true);
  };

  const saveProblem = async () => {
    if (!editingProblem || !editingProblem.title) {
      toast.error("Problem title is required.");
      return;
    }

    const res = await technicalService.saveProgrammingProblem({
      ...editingProblem,
      topicId: editingProblem.topicId || activeTopic?.id,
      track:
        editingProblem.track ||
        (activeTrack === 'CAMPUS_DSA'
          ? 'CAMPUS_DSA'
          : activeTrack === 'SQL_PRACTICE'
          ? 'SQL_PRACTICE'
          : 'PROGRAMMING_150'),
    });

    if (res.success) {
      setIsEditingProblem(false);
      setEditingProblem(null);
      if (activeTrack === 'CAMPUS_DSA') refetchDsa();
      else if (activeTrack === 'SQL_PRACTICE') refetchSql();
      else refetchP150();
      toast.success("Problem saved successfully.");
    } else {
      toast.error("Error saving problem: " + res.error);
    }
  };

  const handleDeleteProblem = async (problemId: string) => {
    const confirmed = await confirmModal({
      title: "Delete Problem",
      message: "Are you sure you want to delete this problem?",
      confirmText: "Delete Problem",
      isDanger: true,
    });
    if (!confirmed) return;
    await technicalService.deleteProgrammingProblem(problemId);
    if (activeTrack === 'CAMPUS_DSA') refetchDsa();
    else if (activeTrack === 'SQL_PRACTICE') refetchSql();
    else refetchP150();
    toast.success("Problem deleted successfully.");
  };

  // ─── ADMIN MCQ ACTIONS ────────────────────────────────────────────────────
  const openMcqEditor = (e: React.MouseEvent, mcq?: TechnicalMcq) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAdmin) return;

    if (mcq) {
      setEditingMcq({ ...mcq });
    } else {
      setEditingMcq({
        id: `mcq-${Date.now()}`,
        topicId: activeTopic?.id || 'mcq-c-programming',
        topic: activeTopic?.title || 'C Programming',
        topicCategory: (activeTopic?.category as any) || 'C_PROGRAMMING',
        question: '',
        codeSnippet: '',
        options: ['', '', '', ''],
        correctOptionIndex: 0,
        explanation: '',
        companyTags: ['TCS', 'Infosys'],
        difficulty: 'MEDIUM',
        is_hidden: false,
      });
    }
    setIsEditingMcq(true);
  };

  const saveMcq = async () => {
    if (!editingMcq || !editingMcq.question) {
      toast.error("MCQ Question is required.");
      return;
    }

    const res = await technicalService.saveTechnicalMcq({
      ...editingMcq,
      topicId: activeTopic?.id || editingMcq.topicId,
      topic: activeTopic?.title || editingMcq.topic,
    });

    if (res.success) {
      setIsEditingMcq(false);
      setEditingMcq(null);
      refetchMcqs();
      toast.success("MCQ saved successfully.");
    } else {
      toast.error("Error saving MCQ: " + res.error);
    }
  };

  const handleDeleteMcq = async (mcqId: string) => {
    const confirmed = await confirmModal({
      title: "Delete MCQ",
      message: "Are you sure you want to delete this MCQ?",
      confirmText: "Delete MCQ",
      isDanger: true,
    });
    if (!confirmed) return;
    await technicalService.deleteTechnicalMcq(mcqId);
    refetchMcqs();
    toast.success("MCQ deleted successfully.");
  };

  // ─── ADMIN BULK & VISIBILITY ACTIONS ──────────────────────────────────────
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const currentList = activeTrack === 'TECHNICAL_MCQS' ? filteredMcqs : filteredProblems;
      setSelectedItemIds(new Set(currentList.map(item => item.id)));
    } else {
      setSelectedItemIds(new Set());
    }
  };

  const handleBulkDelete = async () => {
    if (selectedItemIds.size === 0) return;
    const count = selectedItemIds.size;
    const itemLabel = activeTrack === 'TECHNICAL_MCQS' ? 'MCQ(s)' : 'problem(s)';
    const confirmed = await confirmModal({
      title: 'Bulk Delete Items',
      message: `Are you sure you want to delete ${count} selected ${itemLabel}? This action cannot be undone.`,
      confirmText: 'Delete Items',
      isDanger: true,
    });
    if (!confirmed) return;

    const idsToDelete = Array.from(selectedItemIds);
    if (activeTrack === 'TECHNICAL_MCQS') {
      await technicalService.bulkDeleteTechnicalMcqs(idsToDelete);
      refetchMcqs();
    } else {
      await technicalService.bulkDeleteProgrammingProblems(idsToDelete);
      if (activeTrack === 'CAMPUS_DSA') refetchDsa();
      else if (activeTrack === 'SQL_PRACTICE') refetchSql();
      else refetchP150();
    }
    setSelectedItemIds(new Set());
    toast.success(`Deleted ${count} ${itemLabel}.`);
  };

  const handleToggleProblemVisibility = async (problem: ProgrammingProblem) => {
    const nextHidden = !problem.is_hidden;
    await technicalService.saveProgrammingProblem({
      ...problem,
      is_hidden: nextHidden,
    });
    if (activeTrack === 'CAMPUS_DSA') refetchDsa();
    else if (activeTrack === 'SQL_PRACTICE') refetchSql();
    else refetchP150();
  };

  const handleToggleMcqVisibility = async (mcq: TechnicalMcq) => {
    const nextHidden = !mcq.is_hidden;
    await technicalService.saveTechnicalMcq({
      ...mcq,
      is_hidden: nextHidden,
    });
    refetchMcqs();
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12 font-sans relative w-full">
      {/* ⚡ Top-level LeetCode Auto-Sync Hub for Campus DSA - Always pinned at the top */}
      {activeTrack === 'CAMPUS_DSA' && (
        <LeetCodeSyncWidget
          roadmapSolvedCount={activeTrackSolved}
          onSyncSuccess={() => {
            refetchDsa();
            refetchCounts();
            queryClient.invalidateQueries({ queryKey: ['campus-dsa-problems'] });
            queryClient.invalidateQueries({ queryKey: ['technical-topic-counts'] });
          }}
          className="w-full shadow-sm"
        />
      )}

      {activeTopic ? (
        <div className="flex flex-col xl:flex-row items-start gap-8 w-full">
          {/* Main Topic Practice Matter (Aligned left right beside sidebar) */}
          <div className={`flex-1 min-w-0 ${isAdFree ? 'max-w-5xl' : 'max-w-3xl 2xl:max-w-4xl'} space-y-6 w-full`}>
          {/* 1. Breadcrumb & Navigation */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={clearSelectedTopic}
              className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#868E96] dark:text-[#999999] hover:text-[#FD4A32] dark:hover:text-[#FD4A32] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Back to Topic Directory</span>
            </button>

            <div className="flex items-center gap-2">
              {isAdmin && (
                <>
                  <button
                    type="button"
                    onClick={(e) => activeTrack === 'TECHNICAL_MCQS' ? openMcqEditor(e) : openProblemEditor(e)}
                    className="px-2.5 py-1 bg-[#FD4A32] hover:bg-[#E0351D] text-white rounded-md text-xs font-display font-bold transition-all flex items-center gap-1 cursor-pointer shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{activeTrack === 'TECHNICAL_MCQS' ? 'Add MCQ' : 'Add Problem'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBulkModal(true)}
                    className="px-2.5 py-1 bg-purple-500/15 hover:bg-purple-500/25 text-purple-700 dark:text-purple-300 border border-purple-500/30 rounded-md text-xs font-display font-bold transition-all flex items-center gap-1 cursor-pointer shadow-2xs"
                    title="Bulk import questions for this topic (JSON)"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Bulk Import (JSON)</span>
                  </button>
                </>
              )}
              <span className="text-xs text-[#868E96] dark:text-[#555555]">
                Topic Practice Mode
              </span>
            </div>
          </div>

          {/* 2. Topic Header Banner */}
          <div className="p-5 sm:p-6 rounded-xl border border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414] text-[#121417] dark:text-[#FFFFFF] shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-display font-bold uppercase tracking-wider text-[#FD4A32] bg-[#FD4A32]/10 border border-[#FD4A32]/25 px-2 py-0.5 rounded">
                    {activeTopic.cluster}
                  </span>
                  {activeTopic.is_hidden && (
                    <span className="text-[9px] font-mono font-bold bg-amber-500/15 text-amber-600 border border-amber-500/30 px-2 py-0.5 rounded">
                      Hidden from students
                    </span>
                  )}
                </div>
                <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                  {activeTopic.title}
                </h1>
                <p className="text-xs text-gray-600 dark:text-gray-400 font-sans max-w-xl">
                  {activeTopic.description}
                </p>
                {activeTopic.subtopics && activeTopic.subtopics.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap pt-1 text-[11px] text-[#868E96] dark:text-[#888888]">
                    <span className="font-semibold text-[#121417] dark:text-[#DDDDDD]">Contains:</span>
                    {activeTopic.subtopics.map((sub, sIdx) => (
                      <span key={sub.id} className="font-medium inline-flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FD4A32]"></span>
                        <span>{sub.title}</span>
                        {sIdx < (activeTopic.subtopics?.length ?? 0) - 1 ? <span className="opacity-40">•</span> : null}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Solved Counter & Visual Progress matching Aptitude */}
              <div className="flex flex-col sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-3 sm:pt-0 border-[#E9ECEF] dark:border-[#242424] gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-36 sm:w-44 h-2 rounded-full bg-[#E9ECEF] dark:bg-[#242424] overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${topicPercentage}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                    {activeTopicSolvedCount} / {activeTopicTotalCount} ({topicPercentage}%)
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setShowCheatcodeModal(true)}
                    className="px-2.5 py-1 flex items-center gap-1.5 rounded-md bg-[#FD4A32]/10 hover:bg-[#FD4A32]/20 text-[#FD4A32] text-xs font-display font-bold border border-[#FD4A32]/25 transition-all cursor-pointer shadow-2xs"
                    title="View topic formulas, tips, and key syntax"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#FD4A32]" />
                    <span>Topic Tips</span>
                  </button>

                  <div className="px-2.5 py-1 rounded-md bg-[#F8F9FA] dark:bg-[#1C1C1C] text-[#868E96] dark:text-[#CCCCCC] text-xs font-display font-bold border border-[#E9ECEF] dark:border-[#242424]">
                    {currentFilteredListLength} {activeTrack === 'TECHNICAL_MCQS' ? 'MCQs' : 'Problems'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Unified Filter Bar & Pagination Toolbar */}
          <div className="p-2.5 sm:p-3 rounded-xl border border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414] shadow-xs overflow-x-auto no-scrollbar">
            <div className="flex items-center justify-between gap-2 sm:gap-4 min-w-max sm:min-w-0 w-full flex-nowrap">
              {/* Left: Difficulty Filter Group */}
              <div className="flex items-center gap-1.5 shrink-0 flex-nowrap">
                <span className="text-[10px] font-display font-bold uppercase tracking-wider text-[#868E96] dark:text-[#555555] flex items-center gap-1">
                  <Filter className="w-3 h-3 text-[#121417] dark:text-[#FD4A32]" />
                  <span>Difficulty:</span>
                </span>
                <div className="inline-flex items-center p-0.5 rounded-md bg-[#F8F9FA] dark:bg-[#0C0C0C] border border-[#E9ECEF] dark:border-[#242424] flex-nowrap">
                  {[
                    { id: 'ALL', label: 'All' },
                    { id: 'BASIC', label: 'Basic' },
                    { id: 'MEDIUM', label: 'Medium' },
                    { id: 'HARD', label: 'Hard' },
                  ].map(item => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedLevel(item.id);
                        handlePageChange(1);
                      }}
                      className={`px-2 sm:px-2.5 py-1 rounded text-xs font-display font-bold transition-all cursor-pointer whitespace-nowrap ${
                        selectedLevel === item.id
                          ? 'bg-[#121417] dark:bg-white text-white dark:text-black shadow-xs'
                          : 'text-[#868E96] dark:text-[#555555] hover:text-[#121417] dark:hover:text-[#FFFFFF]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Middle: Integrated Pagination */}
              <div className="flex items-center justify-center shrink-0 flex-nowrap">
                {totalPages > 1 ? (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-md text-xs font-display font-bold border border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414] text-[#868E96] dark:text-[#888888] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:border-[#121417] dark:hover:border-[#555555] disabled:opacity-30 disabled:pointer-events-none transition-all shadow-xs cursor-pointer whitespace-nowrap"
                      aria-label="Previous Page"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Prev</span>
                    </button>

                    <span className="px-2.5 sm:px-3 py-1 rounded-md bg-[#F8F9FA] dark:bg-[#0C0C0C] border border-[#E9ECEF] dark:border-[#242424] font-display font-bold text-xs text-[#121417] dark:text-[#FFFFFF] whitespace-nowrap">
                      Page {currentPage} of {totalPages}
                    </span>

                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-md text-xs font-display font-bold border border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414] text-[#868E96] dark:text-[#888888] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:border-[#121417] dark:hover:border-[#555555] disabled:opacity-30 disabled:pointer-events-none transition-all shadow-xs cursor-pointer whitespace-nowrap"
                      aria-label="Next Page"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : null}
              </div>

              {/* Right: Status Filter */}
              <div className="flex items-center gap-1.5 shrink-0 flex-nowrap">
                <span className="text-[10px] font-display font-bold uppercase tracking-wider text-[#868E96] dark:text-[#555555]">
                  Status:
                </span>
                <div className="inline-flex items-center p-0.5 rounded-md bg-[#F8F9FA] dark:bg-[#0C0C0C] border border-[#E9ECEF] dark:border-[#242424] flex-nowrap">
                  {[
                    { id: 'ALL', label: 'All' },
                    { id: 'UNSOLVED', label: 'Unsolved' },
                    { id: 'SOLVED', label: `Solved (${activeTopicSolvedCount})` },
                  ].map(item => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedStatus(item.id as any);
                        handlePageChange(1);
                      }}
                      className={`px-2 sm:px-2.5 py-1 rounded text-xs font-display font-bold transition-all cursor-pointer whitespace-nowrap ${
                        selectedStatus === item.id
                          ? 'bg-[#FD4A32] text-white shadow-xs'
                          : 'text-[#868E96] dark:text-[#555555] hover:text-[#121417] dark:hover:text-[#FFFFFF]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Admin Bulk Actions */}
          {isAdmin && (activeTrack === 'TECHNICAL_MCQS' ? filteredMcqs.length > 0 : filteredProblems.length > 0) && (
            <div className="flex items-center gap-3 bg-[#F8F9FA] dark:bg-[#0C0C0C] px-3 py-1.5 rounded-md border border-[#E9ECEF] dark:border-[#242424]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={
                    selectedItemIds.size > 0 &&
                    selectedItemIds.size === (activeTrack === 'TECHNICAL_MCQS' ? filteredMcqs.length : filteredProblems.length)
                  }
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="w-4 h-4 rounded border-[#E9ECEF] dark:border-[#242424] text-purple-600 focus:ring-purple-500 cursor-pointer"
                />
                <span className="text-xs font-display font-bold text-[#121417] dark:text-[#FFFFFF]">
                  Select All
                </span>
              </label>

              {selectedItemIds.size > 0 && (
                <>
                  <div className="w-px h-4 bg-[#E9ECEF] dark:border-[#242424]"></div>
                  <span className="text-xs font-display font-bold text-[#868E96] dark:text-[#555555]">
                    {selectedItemIds.size} selected
                  </span>
                  <button
                    type="button"
                    onClick={handleBulkDelete}
                    className="px-2.5 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 rounded text-xs font-display font-bold transition-colors flex items-center gap-1 border border-rose-500/20 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Delete Selected</span>
                  </button>
                </>
              )}
            </div>
          )}

          {/* 4. Full-Width Questions / MCQs List */}
          {activeTrack === 'TECHNICAL_MCQS' ? (
            <div className="space-y-4" ref={listTopRef}>
              {activeTopic && activeTopicMcqs.length === 0 ? (
                <div className="p-12 text-center rounded-xl border-2 border-dashed border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414] space-y-3">
                  <HelpCircle className="w-10 h-10 text-[#868E96] mx-auto opacity-50" />
                  <h3 className="font-display font-bold text-base text-[#121417] dark:text-white">
                    No MCQs in this topic yet
                  </h3>
                  <p className="text-xs text-[#868E96] dark:text-[#777777] max-w-sm mx-auto">
                    Add multiple-choice questions individually or use Bulk Import to paste a JSON array of MCQs with options and explanations.
                  </p>
                  {isAdmin && (
                    <div className="flex items-center justify-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={(e) => openMcqEditor(e)}
                        className="px-3.5 py-1.5 bg-[#FD4A32] hover:bg-[#E0351D] text-white rounded-md text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add MCQ</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowBulkModal(true)}
                        className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-md text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Bulk Import (JSON)</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : filteredMcqs.length === 0 ? (
                <div className="p-10 text-center rounded-xl border border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414]">
                  <HelpCircle className="w-8 h-8 text-[#868E96] mx-auto mb-2 opacity-50" />
                  <p className="text-sm font-semibold text-[#868E96] dark:text-[#555555]">
                    No MCQs match your selected status or search filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStatus('ALL');
                      setSearchQuery('');
                    }}
                    className="mt-3 px-3 py-1.5 bg-[#FD4A32] text-white rounded-md text-xs font-display font-bold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredMcqs
                  .slice((currentPage - 1) * QUESTIONS_PER_PAGE, currentPage * QUESTIONS_PER_PAGE)
                  .map((mcq, idx) => {
                  const globalIdx = (currentPage - 1) * QUESTIONS_PER_PAGE + idx;
                  const prog = mcqProgress[mcq.id];
                  const isSolved = prog?.solved ?? false;
                  const wrongPicks = prog?.wrongPicks ?? [];
                  const isExplVisible = !!revealedMcqExpl[mcq.id];

                  return (
                    <div
                      key={mcq.id}
                      className={`p-5 sm:p-6 rounded-xl border transition-all duration-300 space-y-4 shadow-xs relative ${
                        mcq.is_hidden
                          ? 'opacity-70 border-dashed border-amber-500/50 bg-amber-500/5'
                          : isSolved
                          ? 'bg-white dark:bg-[#141414] border-emerald-500/40 dark:border-emerald-500/40 bg-emerald-500/[0.02] hover:border-emerald-500/60 text-[#121417] dark:text-[#FFFFFF]'
                          : 'bg-white dark:bg-[#141414] border-[#E9ECEF] dark:border-[#242424] hover:border-[#FD4A32]/40 text-[#121417] dark:text-[#FFFFFF]'
                      } ${selectedItemIds.has(mcq.id) ? 'ring-2 ring-purple-500/50 border-purple-500 shadow-md' : ''}`}
                    >
                      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#E9ECEF] dark:border-[#242424]">
                        <div className="flex items-center gap-2 flex-wrap">
                          {isAdmin && (
                            <input
                              type="checkbox"
                              checked={selectedItemIds.has(mcq.id)}
                              onChange={() => toggleItemSelection(mcq.id)}
                              className="w-4 h-4 mr-1 rounded border-[#E9ECEF] dark:border-[#242424] text-purple-600 focus:ring-purple-500 cursor-pointer"
                            />
                          )}

                          <span className="px-2 py-0.5 rounded bg-[#FD4A32]/10 text-[#FD4A32] font-display font-bold text-[10px] tracking-tight border border-[#FD4A32]/25">
                            Q{globalIdx + 1}
                          </span>
                          <span className="text-[10px] font-mono text-[#868E96] dark:text-[#777777] bg-[#F8F9FA] dark:bg-[#1C1C1C] border border-[#E9ECEF] dark:border-[#242424] px-2 py-0.5 rounded font-semibold">
                            {mcq.topic}
                          </span>

                          {mcq.difficulty && (
                            <span
                              className={`inline-flex items-center gap-1 text-[9px] font-display font-bold px-2 py-0.5 rounded border ${
                                mcq.difficulty === 'BASIC'
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                  : mcq.difficulty === 'MEDIUM'
                                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  mcq.difficulty === 'BASIC'
                                    ? 'bg-emerald-500'
                                    : mcq.difficulty === 'MEDIUM'
                                    ? 'bg-amber-500'
                                    : 'bg-rose-500'
                                } animate-pulse`}
                              />
                              <span>{mcq.difficulty}</span>
                            </span>
                          )}

                          {(mcq.questionType || mcq.question_type) && (
                            <span
                              className={`inline-flex items-center gap-1 text-[9px] font-display font-bold px-2 py-0.5 rounded border ${
                                (mcq.questionType || mcq.question_type) === 'CONCEPTUAL'
                                  ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30'
                                  : (mcq.questionType || mcq.question_type) === 'OUTPUT_PREDICTION'
                                  ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30'
                                  : (mcq.questionType || mcq.question_type) === 'FIND_ERROR'
                                  ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                                  : (mcq.questionType || mcq.question_type) === 'SYNTAX_RULE'
                                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                                  : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30'
                              }`}
                            >
                              <span>
                                {(mcq.questionType || mcq.question_type) === 'CONCEPTUAL' && 'Theory'}
                                {(mcq.questionType || mcq.question_type) === 'OUTPUT_PREDICTION' && 'Output Trace'}
                                {(mcq.questionType || mcq.question_type) === 'FIND_ERROR' && 'Find Bug'}
                                {(mcq.questionType || mcq.question_type) === 'SYNTAX_RULE' && 'Syntax Rule'}
                                {(mcq.questionType || mcq.question_type) === 'CODE_COMPLETION' && 'Code Fill'}
                              </span>
                            </span>
                          )}

                          {mcq.is_hidden && (
                            <span className="text-[9px] font-display font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1">
                              <EyeOff className="w-3 h-3" />
                              <span>Hidden</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {isSolved ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-display font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Solved</span>
                            </span>
                          ) : wrongPicks.length > 0 ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-display font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded">
                              <span>Needs Retry</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-display font-medium text-[#868E96] bg-[#F8F9FA] dark:bg-[#1C1C1C] border border-[#E9ECEF] dark:border-[#242424] px-2 py-0.5 rounded">
                              <Circle className="w-3 h-3" />
                              <span>Unsolved</span>
                            </span>
                          )}

                          {isAdmin && (
                            <div className="flex items-center gap-1 ml-2 border-l border-gray-200 dark:border-gray-800 pl-2">
                              <button
                                type="button"
                                onClick={() => handleToggleMcqVisibility(mcq)}
                                className={`p-1 rounded text-xs font-medium transition-all flex items-center gap-1 ${
                                  mcq.is_hidden
                                    ? 'bg-amber-500/20 text-amber-600 border border-amber-500/40'
                                    : 'bg-emerald-500/20 text-emerald-600 border border-emerald-500/40'
                                }`}
                                title={mcq.is_hidden ? 'Publish MCQ' : 'Hide MCQ'}
                              >
                                {mcq.is_hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                              </button>
                              <button
                                type="button"
                                onClick={(e) => openMcqEditor(e, mcq)}
                                className="p-1 rounded bg-blue-500/20 text-blue-600 border border-blue-500/40 hover:bg-blue-500/30 transition-all"
                                title="Edit MCQ"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteMcq(mcq.id)}
                                className="p-1 rounded bg-rose-500/20 text-rose-600 border border-rose-500/40 hover:bg-rose-500/30 transition-all"
                                title="Delete MCQ"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Question Text */}
                      <div className="text-xs sm:text-sm font-semibold text-[#121417] dark:text-[#FFFFFF] leading-relaxed">
                        {mcq.question}
                      </div>

                      {/* Optional Code Snippet */}
                      {mcq.codeSnippet && (
                        <div className="p-3 bg-[#0A0A0A] rounded-lg border border-[#242424] font-mono text-xs text-emerald-400 overflow-x-auto">
                          <pre>{mcq.codeSnippet}</pre>
                        </div>
                      )}

                      {/* Options Grid (Adaptive Smart Responsive Grid: 2-in-a-row for short options, 1-col for long paragraphs) */}
                      {(() => {
                        const hasLongOpt = mcq.options.some(o => (o || '').length > 55 || (o || '').includes('\n'));
                        return (
                          <div className={hasLongOpt ? "grid grid-cols-1 gap-2" : "grid grid-cols-1 sm:grid-cols-2 gap-2.5"}>
                            {mcq.options.map((opt, optIdx) => {
                              const resolvedCorrectOptIdx =
                                verifiedMcqAnswers[mcq.id]?.correctOptionIndex ?? mcq.correctOptionIndex;
                              const isOptionCorrect =
                                typeof resolvedCorrectOptIdx === 'number' &&
                                resolvedCorrectOptIdx >= 0 &&
                                optIdx === resolvedCorrectOptIdx;
                              const wasPickedWrong = wrongPicks.includes(optIdx);
                              const isPickedAndCorrect =
                                isSolved && (isOptionCorrect || prog?.selectedOption === optIdx);

                              let btnClasses =
                                'bg-[#F8F9FA] dark:bg-[#121316] border-[#E9ECEF] dark:border-[#26282E] text-[#121417] dark:text-[#EEEEEE] hover:border-neutral-400 dark:hover:border-neutral-600';
                              if (isPickedAndCorrect) {
                                btnClasses =
                                  'bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold shadow-xs';
                              } else if (wasPickedWrong) {
                                btnClasses =
                                  'bg-rose-500/10 border-rose-500 text-rose-700 dark:text-rose-300 font-semibold';
                              }

                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() => handleSelectMcqOption(mcq, optIdx)}
                                  className={`p-2.5 sm:p-3 rounded-xl border text-left text-xs transition-all flex items-center gap-3 cursor-pointer ${btnClasses}`}
                                >
                                  <span className={`font-mono font-bold text-[11px] w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border ${
                                    isPickedAndCorrect
                                      ? 'bg-emerald-500 text-white border-emerald-500'
                                      : wasPickedWrong
                                      ? 'bg-rose-500 text-white border-rose-500'
                                      : 'bg-black/5 dark:bg-white/5 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400'
                                  }`}>
                                    {String.fromCharCode(65 + optIdx)}
                                  </span>
                                  <span className="font-sans flex-1 leading-snug">{opt}</span>
                                  {isPickedAndCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 ml-1" />}
                                  {wasPickedWrong && <XCircle className="w-4 h-4 text-rose-500 shrink-0 ml-1" />}
                                </button>
                              );
                            })}
                          </div>
                        );
                      })()}

                      {/* Company Tags */}
                      {mcq.companyTags && mcq.companyTags.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                          <span className="flex items-center gap-1 text-[10px] font-bold text-[#868E96] dark:text-[#777777] uppercase tracking-wider font-display">
                            <Building2 className="w-3 h-3 text-[#868E96] dark:text-[#777777]" />
                            <span>Companies:</span>
                          </span>
                          {mcq.companyTags.map(tag => (
                            <span key={tag} className="text-[10px] font-medium font-sans px-2 py-0.5 rounded bg-[#F1F3F5] dark:bg-[#1E1E1E] text-[#495057] dark:text-[#CCCCCC] border border-[#E9ECEF] dark:border-[#2C2C2C]">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Footer: View Explanation Toggle & Live Status */}
                      <div className="flex items-center justify-between pt-2 border-t border-[#E9ECEF] dark:border-[#242424]">
                        <div>
                          <button
                            type="button"
                            onClick={() => toggleMcqExplanation(mcq.id)}
                            className="flex items-center gap-1.5 text-xs font-bold text-[#FD4A32] hover:text-[#E0351D] transition-colors cursor-pointer"
                          >
                            <Lightbulb className="w-3.5 h-3.5" />
                            <span>{isExplVisible ? 'Hide Explanation' : 'View Explanation'}</span>
                          </button>
                        </div>

                        <div>
                          {isSolved ? (
                            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                              <span>Correct! Question Solved</span>
                            </span>
                          ) : wrongPicks.length > 0 ? (
                            <span className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                              <XCircle className="w-4 h-4 text-rose-500" />
                              <span>Incorrect option. Dry-run and try again!</span>
                            </span>
                          ) : null}
                        </div>
                      </div>

                      {/* Explanation Accordion */}
                      {isExplVisible && (() => {
                        const verifiedMcq = verifiedMcqAnswers[mcq.id];
                        const effectiveCorrectIdx =
                          verifiedMcq?.correctOptionIndex ?? mcq.correctOptionIndex;
                        const effectiveExpl = verifiedMcq?.explanation ?? mcq.explanation;
                        return (
                          <div className="p-4 rounded-lg bg-[#F8F9FA] dark:bg-[#0C0C0C] border border-[#E9ECEF] dark:border-[#242424] space-y-2.5 animate-fadeIn text-xs">
                            {typeof effectiveCorrectIdx === 'number' && effectiveCorrectIdx >= 0 && (
                              <div className="flex items-center gap-2 text-xs font-display font-bold text-[#FD4A32]">
                                <Zap className="w-3.5 h-3.5 text-[#FD4A32]" />
                                <span>Correct Answer: Option ({String.fromCharCode(65 + effectiveCorrectIdx)})</span>
                              </div>
                            )}
                            <div className="text-gray-700 dark:text-gray-300 leading-relaxed font-sans whitespace-pre-line text-xs">
                              {effectiveExpl || 'Verified explanation loaded for authenticated learners.'}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  );
                })
              )}
            </div>
          ) : (
            <div className="space-y-4" ref={listTopRef}>
              {activeTopic && activeTopicProblems.length === 0 ? (
                <div className="p-12 text-center rounded-xl border-2 border-dashed border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414] space-y-3">
                  <Code2 className="w-10 h-10 text-[#868E96] mx-auto opacity-50" />
                  <h3 className="font-display font-bold text-base text-[#121417] dark:text-white">
                    No coding problems in this topic yet
                  </h3>
                  <p className="text-xs text-[#868E96] dark:text-[#777777] max-w-sm mx-auto">
                    Add problems individually or use Bulk Import to paste a JSON array of coding problems with solutions and test cases.
                  </p>
                  {isAdmin && (
                    <div className="flex items-center justify-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={(e) => openProblemEditor(e)}
                        className="px-3.5 py-1.5 bg-[#FD4A32] hover:bg-[#E0351D] text-white rounded-md text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Problem</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowBulkModal(true)}
                        className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-md text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Bulk Import (JSON)</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : filteredProblems.length === 0 ? (
                <div className="p-10 text-center rounded-xl border border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414]">
                  <Code2 className="w-8 h-8 text-[#868E96] mx-auto mb-2" />
                  <p className="text-sm font-semibold text-[#868E96] dark:text-[#555555]">
                    No questions match your selected difficulty or status filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLevel('ALL');
                      setSelectedStatus('ALL');
                      setSearchQuery('');
                    }}
                    className="mt-3 px-3 py-1.5 bg-[#FD4A32] text-white rounded-md text-xs font-display font-bold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredProblems
                  .slice((currentPage - 1) * QUESTIONS_PER_PAGE, currentPage * QUESTIONS_PER_PAGE)
                  .map((problem, index) => {
                  const globalIdx = (currentPage - 1) * QUESTIONS_PER_PAGE + index;
                  const isSolved = problem.solved;
                  const isExpanded = expandedSolutions[problem.id] ?? false;
                  const activeLang = problemLanguages[problem.id] || (problem.track === 'SQL_PRACTICE' ? 'sql' : 'java');
                  const isCopied = copiedId === problem.id;

                  return (
                    <div
                      key={problem.id}
                      className={`p-5 sm:p-6 rounded-xl border transition-all duration-300 space-y-4 shadow-xs relative ${
                        problem.is_hidden
                          ? 'opacity-70 border-dashed border-amber-500/50 bg-amber-500/5'
                          : isSolved
                          ? 'bg-white dark:bg-[#141414] border-emerald-500/40 dark:border-emerald-500/40 bg-emerald-500/[0.02] hover:border-emerald-500/60 text-[#121417] dark:text-[#FFFFFF]'
                          : 'bg-white dark:bg-[#141414] border-[#E9ECEF] dark:border-[#242424] hover:border-neutral-400 dark:hover:border-neutral-600 text-[#121417] dark:text-[#FFFFFF]'
                      } ${selectedItemIds.has(problem.id) ? 'ring-2 ring-purple-500/50 border-purple-500 shadow-md' : ''}`}
                    >
                      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#E9ECEF] dark:border-[#242424]">
                        <div className="flex items-center gap-2 flex-wrap">
                          {isAdmin && (
                            <input
                              type="checkbox"
                              checked={selectedItemIds.has(problem.id)}
                              onChange={() => toggleItemSelection(problem.id)}
                              className="w-4 h-4 mr-1 rounded border-[#E9ECEF] dark:border-[#242424] text-purple-600 focus:ring-purple-500 cursor-pointer"
                            />
                          )}

                          <span className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-[#1C1C1C] text-neutral-700 dark:text-neutral-300 font-display font-bold text-[10px] tracking-tight border border-neutral-200 dark:border-neutral-700/60">
                            Question #{globalIdx + 1}
                          </span>

                          {problem.leetcodeNumber && (
                            <span className="px-2 py-0.5 rounded bg-neutral-100 dark:bg-[#1C1C1C] text-neutral-700 dark:text-neutral-300 font-mono font-bold text-[10px] tracking-tight border border-neutral-200 dark:border-neutral-700/60">
                              LC #{problem.leetcodeNumber}
                            </span>
                          )}

                          {activeTopic?.subtopics && (
                            <span className="text-[10px] font-mono text-[#868E96] dark:text-[#888888] bg-[#F8F9FA] dark:bg-[#1C1C1C] border border-[#E9ECEF] dark:border-[#242424] px-2 py-0.5 rounded font-medium">
                              {activeTopic.subtopics.find(s => s.id === problem.topicId)?.title || problem.categoryLabel || problem.topicId}
                            </span>
                          )}

                          {(problem.pattern || (!activeTopic?.subtopics && problem.categoryLabel)) && (
                            <span className="text-[10px] font-mono text-[#868E96] dark:text-[#888888] bg-[#F8F9FA] dark:bg-[#1C1C1C] border border-[#E9ECEF] dark:border-[#242424] px-2 py-0.5 rounded font-medium">
                              {problem.pattern || problem.categoryLabel}
                            </span>
                          )}

                          <span
                            className={`inline-flex items-center gap-1 text-[9px] font-display font-bold px-2 py-0.5 rounded border ${
                              problem.level === 'BASIC'
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                : problem.level === 'MEDIUM'
                                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                                : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                problem.level === 'BASIC'
                                  ? 'bg-emerald-500'
                                  : problem.level === 'MEDIUM'
                                  ? 'bg-amber-500'
                                  : 'bg-rose-500'
                              } animate-pulse`}
                            />
                            <span>{problem.level}</span>
                          </span>

                          {problem.is_hidden && (
                            <span className="text-[9px] font-display font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 flex items-center gap-1">
                              <EyeOff className="w-3 h-3" />
                              <span>Hidden</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {(activeTrack === 'CAMPUS_DSA' || problem.track === 'CAMPUS_DSA') ? (
                            /* Campus DSA: User can toggle solved / unsolved directly */
                            <button
                              type="button"
                              onClick={(e) => handleToggleDsaSolve(problem.id, e)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-display font-bold transition-all cursor-pointer select-none shadow-2xs ${
                                isSolved
                                  ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-[#F8F9FA] dark:bg-[#1A1A1A] hover:bg-[#FFA116]/10 hover:border-[#FFA116]/40 hover:text-[#FFA116] border border-[#E9ECEF] dark:border-[#282828] text-[#868E96] dark:text-[#666666]'
                              }`}
                              title={isSolved ? 'Click to mark as Unsolved' : 'Click to mark as Solved'}
                            >
                              {isSolved ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                  <span>Solved</span>
                                </>
                              ) : (
                                <>
                                  <Circle className="w-3 h-3 text-gray-400 group-hover:text-[#FFA116] transition-colors" />
                                  <span>Mark Solved</span>
                                </>
                              )}
                            </button>
                          ) : (
                            /* Programming 150: Strictly verified by passing tests in the Coding IDE */
                            isSolved ? (
                              <span
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-display font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 select-none pointer-events-none cursor-default shadow-2xs"
                                title="Verified: All test cases passed in Coding IDE"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                <span>Solved</span>
                              </span>
                            ) : (
                              <span
                                className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-display font-medium bg-[#F8F9FA] dark:bg-[#1A1A1A] border border-[#E9ECEF] dark:border-[#282828] text-[#868E96] dark:text-[#666666] select-none pointer-events-none cursor-default"
                                title="Pass all test cases in the Coding IDE to mark solved"
                              >
                                <span>Unsolved</span>
                              </span>
                            )
                          )}

                          {isAdmin && (
                            <div className="flex items-center gap-1 ml-2 border-l border-gray-200 dark:border-gray-800 pl-2">
                              <button
                                type="button"
                                onClick={() => handleToggleProblemVisibility(problem)}
                                className={`p-1 rounded text-xs font-medium transition-all flex items-center gap-1 ${
                                  problem.is_hidden
                                    ? 'bg-amber-500/20 text-amber-600 border border-amber-500/40'
                                    : 'bg-emerald-500/20 text-emerald-600 border border-emerald-500/40'
                                }`}
                                title={problem.is_hidden ? 'Publish Problem' : 'Hide Problem'}
                              >
                                {problem.is_hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                              </button>
                              <button
                                type="button"
                                onClick={(e) => openProblemEditor(e, problem)}
                                className="p-1 rounded bg-blue-500/20 text-blue-600 border border-blue-500/40 hover:bg-blue-500/30 transition-all"
                                title="Edit Problem"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProblem(problem.id)}
                                className="p-1 rounded bg-rose-500/20 text-rose-600 border border-rose-500/40 hover:bg-rose-500/30 transition-all"
                                title="Delete Problem"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* 1. Problem Title & Action Buttons */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#121417] dark:text-[#FFFFFF] leading-snug">
                          {problem.title}
                        </h3>

                        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto flex-wrap">
                          {(activeTrack === 'CAMPUS_DSA' || problem.track === 'CAMPUS_DSA') ? (
                            /* Campus DSA: Direct solve on LeetCode */
                            <a
                              href={problem.leetcodeUrl || `https://leetcode.com/problemset/?search=${encodeURIComponent(problem.title)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-display font-bold bg-[#FFA116] hover:bg-[#E08A00] text-black hover:text-black font-semibold transition-all shadow-xs cursor-pointer group"
                              title="Solve on LeetCode (Opens in new tab)"
                            >
                              <span>Solve on LeetCode</span>
                              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </a>
                          ) : (
                            /* Programming 150: Dedicated in-house Coding IDE */
                            <>
                              <a
                                href={`/technical/solve/${problem.id}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-display font-bold bg-[#FD4A32] hover:bg-[#E0351D] text-white transition-all shadow-xs cursor-pointer group"
                                title="Open in Full-Screen Coding IDE (Opens in new tab)"
                              >
                                <Terminal className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                                <span>Solve</span>
                                <ExternalLink className="w-3 h-3 opacity-80" />
                              </a>

                              {problem.leetcodeUrl && (
                                <a
                                  href={problem.leetcodeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-display font-bold bg-[#FFA116]/10 hover:bg-[#FFA116] text-[#FFA116] hover:text-white border border-[#FFA116]/30 transition-all shadow-xs cursor-pointer"
                                >
                                  <span>LeetCode</span>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </>
                          )}
                        </div>
                      </div>

                      {/* 2. Problem Statement / Description (Elaborating Question) */}
                      {problem.description && (
                        <div className="text-xs sm:text-sm text-[#495057] dark:text-[#CCCCCC] leading-relaxed bg-[#F8F9FA] dark:bg-[#0C0C0C] p-3.5 rounded-lg border border-[#E9ECEF] dark:border-[#242424] font-sans whitespace-pre-line">
                          {problem.description}
                        </div>
                      )}

                      {/* 3. Key Intuition & Approach Callout */}
                      {problem.keyIntuition && problem.keyIntuition !== problem.description && (
                        <div className="p-3.5 rounded-lg bg-[#FD4A32]/5 border border-[#FD4A32]/20 space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-display font-bold text-[#FD4A32]">
                            <Lightbulb className="w-3.5 h-3.5 text-[#FD4A32]" />
                            <span>Key Placement Intuition</span>
                          </div>
                          <p className="text-xs text-[#495057] dark:text-[#CCCCCC] leading-relaxed font-sans">
                            {problem.keyIntuition}
                          </p>
                        </div>
                      )}

                      {/* 4. Company Tags (Placed below the question description) */}
                      {problem.companyTags && problem.companyTags.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                          <span className="flex items-center gap-1 text-[10px] font-bold text-[#868E96] dark:text-[#777777] uppercase tracking-wider font-display">
                            <Building2 className="w-3 h-3 text-[#868E96] dark:text-[#777777]" />
                            <span>Companies:</span>
                          </span>
                          {problem.companyTags.map(tag => (
                            <span key={tag} className="text-[10px] font-medium font-sans px-2 py-0.5 rounded bg-[#F1F3F5] dark:bg-[#1E1E1E] text-[#495057] dark:text-[#CCCCCC] border border-[#E9ECEF] dark:border-[#2C2C2C]">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* 3. Constraints */}
                      {problem.constraints && problem.constraints.filter(c => !c.startsWith('LC_URL:') && !c.startsWith('LC_NUM:')).length > 0 && (
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-[#868E96] dark:text-[#888888] uppercase tracking-wider block font-display">
                            Constraints:
                          </span>
                          <ul className="list-disc pl-4 space-y-0.5 text-xs font-mono text-[#495057] dark:text-[#CCCCCC]">
                            {problem.constraints.filter(c => !c.startsWith('LC_URL:') && !c.startsWith('LC_NUM:')).map((c, i) => (
                              <li key={i}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* 4. Sample Test Cases */}
                      {(problem.sampleCases || problem.testCases) && (problem.sampleCases || problem.testCases)!.length > 0 ? (
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-[#868E96] dark:text-[#888888] uppercase tracking-wider block font-display">
                            Sample Test Cases (Campus Standard):
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {(problem.sampleCases || problem.testCases)!.map((tc, tcIdx) => (
                              <div
                                key={tcIdx}
                                className="p-3 rounded-lg bg-[#F8F9FA] dark:bg-[#0C0C0C] border border-[#E9ECEF] dark:border-[#242424] space-y-1.5 text-xs font-mono"
                              >
                                <div className="flex items-center justify-between text-[10px] text-[#FD4A32] font-bold">
                                  <span>Test Case #{tcIdx + 1}</span>
                                </div>
                                <div>
                                  <span className="text-[10px] text-[#868E96] block uppercase tracking-wider mb-1">
                                    {problem.track === 'SQL_PRACTICE' ? 'Input Tables:' : 'Input:'}
                                  </span>
                                  {problem.track === 'SQL_PRACTICE' ? (
                                    <SqlSetupTablesView setupSql={tc.input} />
                                  ) : (
                                    <pre className="text-gray-800 dark:text-gray-200 text-xs overflow-x-auto whitespace-pre-wrap">
                                      {tc.input}
                                    </pre>
                                  )}
                                </div>
                                <div>
                                  <span className="text-[10px] text-[#868E96] block uppercase tracking-wider mb-1">
                                    {problem.track === 'SQL_PRACTICE' ? 'Expected Result:' : 'Output:'}
                                  </span>
                                  {problem.track === 'SQL_PRACTICE' ? (
                                    <SqlResultTable raw={tc.output} accent="emerald" />
                                  ) : (
                                    <pre className="text-emerald-600 dark:text-emerald-400 text-xs font-bold overflow-x-auto whitespace-pre-wrap">
                                      {tc.output}
                                    </pre>
                                  )}
                                </div>
                                {tc.explanation && (
                                  <div className="pt-1 border-t border-[#E9ECEF] dark:border-[#242424] text-[11px] text-gray-500 dark:text-gray-400 font-sans">
                                    <span className="font-semibold text-gray-700 dark:text-gray-300">Note: </span>
                                    {tc.explanation}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (problem.sampleInput || problem.sampleOutput) && (
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-bold text-[#868E96] uppercase tracking-wider block font-display">
                            Sample Test Case:
                          </span>
                          <pre className="test-case text-xs p-3 rounded-lg bg-[#F8F9FA] dark:bg-[#0C0C0C] border border-[#E9ECEF] dark:border-[#242424] font-mono text-[#121417] dark:text-[#E9ECEF] overflow-x-auto whitespace-pre-wrap">
                            {problem.sampleInput && `Input:\n${problem.sampleInput}\n`}
                            {problem.sampleOutput && `\nOutput:\n${problem.sampleOutput}`}
                          </pre>
                        </div>
                      )}

                      {/* 5. Collapsible Solution Accordion (Programming 150 only) */}
                      {activeTrack !== 'CAMPUS_DSA' && problem.track !== 'CAMPUS_DSA' && (
                        <div className="pt-2 border-t border-[#E9ECEF] dark:border-[#242424]">
                          <button
                            type="button"
                            onClick={() => toggleSolution(problem.id)}
                            className="flex items-center gap-2 text-xs font-bold text-[#FD4A32] hover:text-[#E0351D] transition-colors cursor-pointer"
                          >
                            <Code2 className="w-4 h-4" />
                            <span>{isExpanded ? 'Hide Solution & Code' : 'View Verified Solution & Code'}</span>
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>

                          {isExpanded && (() => {
                            const fetchedSol = loadedProblemSolutions[problem.id];
                            const effectiveSolMap = fetchedSol?.solutions || problem.solutions || {};
                            const effectiveExpl = fetchedSol?.explanation ?? problem.explanation;
                            const effectiveTime = fetchedSol?.timeComplexity || problem.timeComplexity;
                            const effectiveSpace = fetchedSol?.spaceComplexity || problem.spaceComplexity;
                            return (
                            <div className="mt-3 space-y-3 p-4 bg-[#0C0C0C] dark:bg-[#000000] text-white rounded-xl border border-[#242424] animate-fadeIn">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-[#242424]">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  {(problem.track === 'SQL_PRACTICE'
                                    ? (['sql'] as const)
                                    : (['java', 'python', 'cpp', 'c'] as const)
                                  ).map(lang => {
                                    const currentTab = problem.track === 'SQL_PRACTICE' ? 'sql' : activeLang;
                                    return (
                                      <button
                                        key={lang}
                                        type="button"
                                        onClick={() => setProblemLanguage(problem.id, lang)}
                                        className={`px-2.5 py-1 rounded text-[11px] font-mono font-bold transition-all border cursor-pointer ${
                                          currentTab === lang
                                            ? 'bg-[#FD4A32] text-white border-[#FD4A32] shadow-xs'
                                            : 'bg-[#1A1A1A] border-[#333333] text-[#AAAAAA] hover:text-white'
                                        }`}
                                      >
                                        {lang === 'cpp' ? 'C++' : lang.toUpperCase()}
                                      </button>
                                    );
                                  })}
                                </div>

                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-[10px] font-mono text-[#888888] bg-[#1A1A1A] px-2 py-0.5 rounded border border-[#2B2B2B]">
                                    Time: {effectiveTime}
                                  </span>
                                  <span className="text-[10px] font-mono text-[#888888] bg-[#1A1A1A] px-2 py-0.5 rounded border border-[#2B2B2B]">
                                    Space: {effectiveSpace}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyCode(effectiveSolMap[activeLang] || '', problem.id)}
                                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#1A1A1A] hover:bg-[#252525] border border-[#333333] text-[#CCCCCC] hover:text-white text-[11px] font-mono transition-colors cursor-pointer"
                                  >
                                    {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                    <span>{isCopied ? 'Copied!' : 'Copy Code'}</span>
                                  </button>
                                </div>
                              </div>

                              <div className="bg-[#050505] rounded-lg p-3.5 border border-[#1E1E1E] overflow-x-auto text-xs font-mono text-emerald-400">
                                <pre>{effectiveSolMap[activeLang] || '// Solution not available in this language'}</pre>
                              </div>

                              {effectiveExpl && (
                                <div className="p-3 rounded-lg bg-[#141414] border border-[#242424] space-y-1 text-xs">
                                  <span className="font-bold flex items-center gap-1.5 text-[10px] text-[#FD4A32] uppercase tracking-wider">
                                    <Lightbulb className="w-3.5 h-3.5 text-[#FD4A32]" />
                                    Explanation &amp; Approach
                                  </span>
                                  <p className="text-gray-300 leading-relaxed font-sans text-xs">
                                    {effectiveExpl}
                                  </p>
                                </div>
                              )}

                              {problem.hints && problem.hints.length > 0 && (
                                <div className="p-3 rounded-lg bg-[#141414] border border-[#242424] space-y-1 text-xs">
                                  <span className="font-bold flex items-center gap-1.5 text-[10px] text-amber-400 uppercase tracking-wider">
                                    <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                                    Hints &amp; Edge Cases
                                  </span>
                                  <ul className="list-disc pl-4 space-y-0.5 text-gray-300 text-xs font-sans">
                                    {problem.hints.map((hint, hIdx) => (
                                      <li key={hIdx}>{hint}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                            );
                          })()}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* 📄 BOTTOM NUMBERED PAGINATION */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6 pb-2">
              <button
                type="button"
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="flex items-center justify-center w-9 h-9 rounded-full border border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414] text-[#868E96] dark:text-[#555555] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:border-[#121417] dark:hover:border-[#555555] disabled:opacity-30 disabled:pointer-events-none transition-all shadow-xs cursor-pointer"
                aria-label="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5 px-2">
                {Array.from({ length: totalPages }).map((_, i) => {
                  const page = i + 1;
                  const isActive = currentPage === page;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      className={`flex items-center justify-center min-w-[36px] h-[36px] px-2 rounded-full font-display font-bold text-xs transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#FD4A32] text-white shadow-md shadow-[#FD4A32]/20 scale-105'
                          : 'bg-transparent text-[#868E96] dark:text-[#888888] hover:bg-[#F8F9FA] dark:hover:bg-[#1C1C1C] hover:text-[#121417] dark:hover:text-[#FFFFFF]'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center justify-center w-9 h-9 rounded-full border border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414] text-[#868E96] dark:text-[#555555] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:border-[#121417] dark:hover:border-[#555555] disabled:opacity-30 disabled:pointer-events-none transition-all shadow-xs cursor-pointer"
                aria-label="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
          </div>

          {/* Dedicated Right-hand Ad Space Slot (Sticky on wide screens) */}
          {!isAdFree && (
            <div className="hidden xl:block w-[300px] shrink-0 sticky top-6 space-y-4">
              <AdSpaceSlot slot="technical-topic-rail" />
            </div>
          )}
        </div>
      ) : (
        /* ────────────────────────────────────────────────────────────────────────
            MAIN DIRECTORY VIEW
        ──────────────────────────────────────────────────────────────────────── */
        <div className="space-y-6 w-full max-w-7xl animate-fadeIn">
          {/* 🚀 1. UNIFIED HEADER BANNER */}
          <div className="rounded-xl border border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414] p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1 sm:max-w-md shrink-0">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#FD4A32]/10 text-[#FD4A32] text-[9px] font-display font-bold uppercase tracking-wider">
                  {activeTrack === 'TECHNICAL_MCQS' ? (
                    <BookOpen className="w-3 h-3 text-[#FD4A32]" />
                  ) : (
                    <Terminal className="w-3 h-3 text-[#FD4A32]" />
                  )}
                  <span>
                    {activeTrack === 'TECHNICAL_MCQS'
                      ? 'Technical MCQs Topic Directory'
                      : 'Technical & Coding Hub'}
                  </span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#121417] dark:text-[#FFFFFF] tracking-tight">
                  {activeTrack === 'PROGRAMMING_150' && 'Programming 150'}
                  {activeTrack === 'CAMPUS_DSA' && 'Campus DSA Roadmap (LeetCode)'}
                  {activeTrack === 'SQL_PRACTICE' && 'SQL Query Lab & Schema Arena'}
                  {activeTrack === 'TECHNICAL_MCQS' && 'Technical MCQs & Practice'}
                </h1>
                <p className="text-xs text-gray-600 dark:text-gray-400 font-sans mt-0.5">
                  {activeTrack === 'PROGRAMMING_150' &&
                    'Structured 15-topic syllabus across 6 progressive stages building syntax foundations, loop mechanics, number logic, patterns, arrays, strings, and recursion.'}
                  {activeTrack === 'CAMPUS_DSA' &&
                    'Curated LeetCode DSA roadmap across 10 progressive milestones from Two Pointers to Dynamic Programming and Graphs.'}
                  {activeTrack === 'SQL_PRACTICE' &&
                    'Interactive 6-stage placement SQL lab spanning SELECT filtering, GROUP BY aggregations, relational joins, CTEs, window functions, and date/NULL edge cases.'}
                  {activeTrack === 'TECHNICAL_MCQS' &&
                    'Subject-wise campus placement MCQs across C, C++, C#, Java, Database, Networks, OS, and Data Structures.'}
                </p>
                {/* Track Switcher Tabs */}
                <div className="flex items-center gap-1.5 flex-wrap pt-2.5">
                  {(
                    [
                      { id: 'PROGRAMMING_150', label: 'Programming 150' },
                      { id: 'CAMPUS_DSA', label: 'Campus DSA' },
                      { id: 'SQL_PRACTICE', label: 'SQL Query Lab' },
                      { id: 'TECHNICAL_MCQS', label: 'Technical MCQs' },
                    ] as const
                  ).map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleTrackChange(tab.id)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-display font-bold transition-all border cursor-pointer ${
                        activeTrack === tab.id
                          ? 'bg-[#FD4A32] text-white border-[#FD4A32] shadow-xs'
                          : 'bg-[#F8F9FA] dark:bg-[#1C1C1C] border-[#E9ECEF] dark:border-[#242424] text-[#495057] dark:text-[#A1A1AA] hover:border-[#FD4A32]/50'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Embedded Donut & Difficulty Progress */}
              <div className="flex-1 lg:max-w-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 70 70">
                      <circle
                        cx="35"
                        cy="35"
                        r={radius}
                        className="stroke-[#E9ECEF] dark:stroke-[#262626]"
                        strokeWidth={strokeWidth}
                        fill="none"
                      />
                      {activeTrackSolved > 0 && (
                        <circle
                          cx="35"
                          cy="35"
                          r={radius}
                          className="stroke-[#FD4A32] transition-all duration-700 ease-out"
                          strokeWidth={strokeWidth}
                          strokeDasharray={circumference}
                          strokeDashoffset={codingDashOffset}
                          strokeLinecap="round"
                          fill="none"
                        />
                      )}
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-center pointer-events-none px-1">
                      <span className="font-mono font-bold text-xs text-[#121417] dark:text-white tracking-tight leading-none">
                        {activeTrackSolved}/{activeTrackTotal}
                      </span>
                    </div>
                  </div>

                  {activeTrack === 'TECHNICAL_MCQS' ? (
                    <div className="grid grid-cols-3 gap-3 flex-1 max-w-md">
                      {/* Easy MCQs */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono leading-none">
                          <span className="font-display font-bold text-emerald-600 dark:text-emerald-400">Easy</span>
                          <span className="text-[#868E96] dark:text-[#666666]">{mcqEasySolved}/{mcqEasy.length}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E9ECEF] dark:bg-[#242424] overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                            style={{ width: `${mcqEasyPct}%` }}
                          />
                        </div>
                      </div>

                      {/* Medium MCQs */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono leading-none">
                          <span className="font-display font-bold text-amber-600 dark:text-amber-400">Medium</span>
                          <span className="text-[#868E96] dark:text-[#666666]">{mcqMediumSolved}/{mcqMedium.length}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E9ECEF] dark:bg-[#242424] overflow-hidden">
                          <div
                            className="h-full bg-amber-500 rounded-full transition-all duration-500"
                            style={{ width: `${mcqMediumPct}%` }}
                          />
                        </div>
                      </div>

                      {/* Hard MCQs */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono leading-none">
                          <span className="font-display font-bold text-rose-600 dark:text-rose-400">Hard</span>
                          <span className="text-[#868E96] dark:text-[#666666]">{mcqHardSolved}/{mcqHard.length}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E9ECEF] dark:bg-[#242424] overflow-hidden">
                          <div
                            className="h-full bg-rose-500 rounded-full transition-all duration-500"
                            style={{ width: `${mcqHardPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-3 flex-1 max-w-md">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono leading-none">
                          <span className="font-display font-bold text-emerald-600 dark:text-emerald-400">Easy</span>
                          <span className="text-[#868E96] dark:text-[#666666]">{basicSolved}/{basicProblems.length}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E9ECEF] dark:bg-[#242424] overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                            style={{ width: `${basicPct}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono leading-none">
                          <span className="font-display font-bold text-amber-600 dark:text-amber-400">Medium</span>
                          <span className="text-[#868E96] dark:text-[#666666]">{mediumSolved}/{mediumProblems.length}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E9ECEF] dark:bg-[#242424] overflow-hidden">
                          <div
                            className="h-full bg-amber-500 rounded-full transition-all duration-500"
                            style={{ width: `${mediumPct}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-mono leading-none">
                          <span className="font-display font-bold text-rose-600 dark:text-rose-400">Hard</span>
                          <span className="text-[#868E96] dark:text-[#666666]">{hardSolved}/{hardProblems.length}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#E9ECEF] dark:bg-[#242424] overflow-hidden">
                          <div
                            className="h-full bg-rose-500 rounded-full transition-all duration-500"
                            style={{ width: `${hardPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 🏷️ 2. STAGE CLUSTER FILTER PILLS + SEARCH BAR + ADMIN ACTIONS */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {activeTrack === 'PROGRAMMING_150' ? (
              <div className="flex items-center gap-2 py-1">
                <span className="text-xs font-display font-bold text-[#868E96] dark:text-[#777777]">
                  6 Progressive Milestones • Master coding fundamentals to placement-ready patterns
                </span>
              </div>
            ) : activeTrack === 'CAMPUS_DSA' ? (
              <div className="flex items-center gap-2 py-1">
                <span className="text-xs font-display font-bold text-[#868E96] dark:text-[#777777]">
                  10 Placement Milestones • Master patterns from Two Pointers to Graphs with curated LeetCode problems
                </span>
              </div>
            ) : activeTrack === 'SQL_PRACTICE' ? (
              <div className="flex items-center gap-2 py-1">
                <span className="text-xs font-display font-bold text-[#868E96] dark:text-[#777777]">
                  6 SQL Milestones • Practice live SQLite queries from SELECT basics to Window Functions
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-1 max-w-full">
                {stages.map(st => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSelectedStage(st)}
                    className={`px-3 py-1.5 rounded-md text-xs font-display font-bold whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                      selectedStage === st
                        ? 'bg-[#121417] dark:bg-white text-white dark:text-black border-[#121417] dark:border-white shadow-xs'
                        : 'bg-white dark:bg-[#141414] border-[#E9ECEF] dark:border-[#242424] text-[#868E96] dark:text-[#555555] hover:border-[#121417]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 shrink-0 self-end lg:self-center">
              <div className="relative w-48 sm:w-56">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#868E96] dark:text-[#555555]" />
                <input
                  type="text"
                  placeholder={
                    activeTrack === 'PROGRAMMING_150'
                      ? 'Search stages or topics...'
                      : activeTrack === 'CAMPUS_DSA'
                      ? 'Search stages or patterns...'
                      : activeTrack === 'SQL_PRACTICE'
                      ? 'Search SQL topics...'
                      : 'Search MCQ topics...'
                  }
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-white dark:bg-[#141414] border border-[#E9ECEF] dark:border-[#242424] focus:border-[#121417] dark:focus:border-[#444444] rounded-md pl-8 pr-2.5 py-1 text-xs text-[#121417] dark:text-[#FFFFFF] placeholder-[#868E96] focus:outline-none transition-colors font-sans"
                />
              </div>

              {activeTrack === 'TECHNICAL_MCQS' && (
                <button
                  type="button"
                  onClick={handleToggleSound}
                  className={`p-1.5 rounded-md border text-xs transition-all cursor-pointer ${
                    isMuted
                      ? 'bg-[#F8F9FA] dark:bg-[#1C1C1C] border-[#E9ECEF] dark:border-[#2E2E2E] text-[#868E96]'
                      : 'bg-[#FD4A32]/10 border-[#FD4A32]/30 text-[#FD4A32]'
                  }`}
                  title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              )}

              {isAdmin && (
                <button
                  type="button"
                  onClick={(e) => openTopicEditor(e)}
                  className="px-3 py-1 bg-[#FD4A32] hover:bg-[#E0351D] text-white rounded-md text-xs font-display font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0"
                  title="Add New Technical Topic"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Topic</span>
                </button>
              )}

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setShowBulkModal(true)}
                  className="px-3 py-1 bg-purple-500/15 hover:bg-purple-500/25 text-purple-700 dark:text-purple-300 rounded-md text-xs font-display font-bold transition-all border border-purple-500/30 flex items-center gap-1.5 cursor-pointer shadow-2xs shrink-0"
                  title="Bulk import questions from JSON"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Bulk Import (JSON)</span>
                </button>
              )}
            </div>
          </div>

          {/* 📁 3. TOPIC DIRECTORY CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {filteredTopics.length === 0 ? (
              <div className="col-span-full p-10 text-center rounded-xl border border-dashed border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414]">
                <Code2 className="w-8 h-8 text-[#868E96] mx-auto mb-2 opacity-50" />
                <p className="text-sm font-semibold text-[#868E96] dark:text-[#555555]">
                  No topics found matching your selected stage or search keywords.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedStage(
                      activeTrack === 'PROGRAMMING_150'
                        ? stages[0] || 'Stage 1: Language & Control Flow'
                        : 'All Topics'
                    );
                    setSearchQuery('');
                  }}
                  className="mt-3 px-3 py-1.5 bg-[#FD4A32] text-white rounded-md text-xs font-display font-bold cursor-pointer"
                >
                  {activeTrack === 'PROGRAMMING_150' ? 'Reset to Stage 1' : 'Reset Filters'}
                </button>
              </div>
            ) : (
              filteredTopics.map(topic => {
                const TopicIcon = getTechnicalTopicIcon(topic.id, topic.icon_name || topic.iconName);
                const liveCount = liveCountMap[topic.id] ?? 0;
                let countText = `${liveCount} Items`;
                let solvedCount = 0;

                if (activeTrack === 'TECHNICAL_MCQS') {
                  const topicMcqs = mcqs.filter(m => m.topicId === topic.id);
                  solvedCount = topicMcqs.filter(m => mcqProgress[m.id]?.solved).length;
                  countText = `${liveCount > 0 ? liveCount : topicMcqs.length} MCQs`;
                } else if (activeTrack === 'CAMPUS_DSA') {
                  const topicProblems = dsaProblems.filter(p => p.topicId === topic.id);
                  solvedCount = topicProblems.filter(p => p.solved).length;
                  let totalCount = topicProblems.length;
                  if (liveCount > totalCount) totalCount = liveCount;
                  countText = `${totalCount} Problems (LeetCode)`;
                  const pct = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

                  return (
                    <div
                      key={topic.id}
                      onClick={() => selectTopic(topic.id)}
                      className={`group flex flex-col justify-between p-5 bg-white dark:bg-[#141414] hover:bg-[#FAFAFA] dark:hover:bg-[#181818] border ${
                        topic.is_hidden
                          ? 'border-amber-500/40 opacity-75'
                          : 'border-[#E9ECEF] dark:border-[#242424] hover:border-[#FD4A32]/60 dark:hover:border-[#FD4A32]/60'
                      } rounded-xl transition-all duration-200 shadow-2xs hover:shadow-md cursor-pointer relative overflow-hidden`}
                    >
                      <div>
                        {/* Top: Icon, Title, Solved Count & Admin Controls */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FD4A32]/15 via-[#FD4A32]/10 to-transparent border border-[#FD4A32]/25 text-[#FD4A32] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 group-hover:bg-[#FD4A32] group-hover:text-white duration-200 shadow-2xs">
                              <TopicIcon className="w-5 h-5" />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-display font-extrabold text-base sm:text-[17px] text-[#121417] dark:text-[#FFFFFF] group-hover:text-[#FD4A32] transition-colors leading-snug">
                                  {topic.title || topic.name}
                                </h3>
                                {topic.is_hidden && (
                                  <span className="text-[9px] font-mono text-amber-600 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/30">
                                    Hidden
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] font-mono text-[#FD4A32] font-semibold">
                                {topic.cluster}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {solvedCount > 0 && (
                              <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                <span>{solvedCount}/{totalCount}</span>
                              </span>
                            )}

                            {isAdmin && (
                              <div className="flex items-center gap-1 border-r border-[#E9ECEF] dark:border-[#242424] pr-2 mr-1">
                                <button
                                  type="button"
                                  onClick={(e) => handleToggleTopicHide(e, topic)}
                                  className="p-1 rounded text-gray-400 hover:text-amber-500 hover:bg-black/5 dark:hover:bg-white/5"
                                  title={topic.is_hidden ? 'Make Visible' : 'Hide Stage'}
                                >
                                  {topic.is_hidden ? <EyeOff className="w-3.5 h-3.5 text-amber-500" /> : <Eye className="w-3.5 h-3.5" />}
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => openTopicEditor(e, topic)}
                                  className="p-1 rounded text-gray-400 hover:text-blue-500 hover:bg-black/5 dark:hover:bg-white/5"
                                  title="Edit Stage Details"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => handleDeleteTopic(e, topic)}
                                  className="p-1 rounded text-gray-400 hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5"
                                  title="Delete Stage"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Middle: Description */}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2.5 line-clamp-2 leading-relaxed">
                          {topic.description}
                        </p>

                      </div>

                      {/* Bottom: Progress Bar & CTA */}
                      <div className="mt-4 pt-3.5 border-t border-[#E9ECEF] dark:border-[#242424] space-y-2.5">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[10px] font-mono">
                            <span className="text-[#868E96] dark:text-[#666666] font-medium">Stage Mastery</span>
                            <span className="font-bold text-[#121417] dark:text-white">{pct}% ({solvedCount}/{totalCount} Solved)</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-[#E9ECEF] dark:bg-[#242424] overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <div className="flex items-center gap-1.5 text-xs font-mono text-[#868E96] dark:text-[#888888]">
                            <Flame className="w-3.5 h-3.5 text-[#FD4A32]" />
                            <span className="font-semibold">{countText}</span>
                          </div>

                          <span className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#FD4A32] group-hover:translate-x-0.5 transition-transform bg-[#FD4A32]/10 hover:bg-[#FD4A32] hover:text-white px-3 py-1 rounded-md border border-[#FD4A32]/25 group-hover:bg-[#FD4A32] group-hover:text-white">
                            <span>Open Stage</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                } else if (activeTrack === 'SQL_PRACTICE' || activeTrack === 'PROGRAMMING_150') {
                  const sourceList = activeTrack === 'SQL_PRACTICE' ? sqlProblems : p150Problems;
                  const topicProblems = sourceList.filter(p => 
                    p.topicId === topic.id || 
                    (activeTrack === 'SQL_PRACTICE' && p.category === topic.category) ||
                    (topic.subtopicIds && !!p.topicId && topic.subtopicIds.includes(p.topicId))
                  );
                  solvedCount = topicProblems.filter(p => p.solved).length;
                  let totalCount = topicProblems.length;
                  if (liveCount > totalCount) {
                    totalCount = liveCount;
                  } else if (topic.subtopicIds) {
                    const subCount = topic.subtopicIds.reduce((sum, sId) => sum + (liveCountMap[sId] ?? 0), 0);
                    if (subCount > totalCount) totalCount = subCount;
                  }
                  countText = activeTrack === 'SQL_PRACTICE' ? `${totalCount} SQL Queries` : `${totalCount} Problems`;
                  const pct = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

                  return (
                    <div
                      key={topic.id}
                      onClick={() => selectTopic(topic.id)}
                      className={`group flex flex-col justify-between p-5 bg-white dark:bg-[#141414] hover:bg-[#FAFAFA] dark:hover:bg-[#181818] border ${
                        topic.is_hidden
                          ? 'border-amber-500/40 opacity-75'
                          : 'border-[#E9ECEF] dark:border-[#242424] hover:border-[#FD4A32]/60 dark:hover:border-[#FD4A32]/60'
                      } rounded-xl transition-all duration-200 shadow-2xs hover:shadow-md cursor-pointer relative overflow-hidden`}
                    >
                      <div>
                        {/* Top: Icon, Title, Solved Count & Admin Controls */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FD4A32]/15 via-[#FD4A32]/10 to-transparent border border-[#FD4A32]/25 text-[#FD4A32] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 group-hover:bg-[#FD4A32] group-hover:text-white duration-200 shadow-2xs">
                              <TopicIcon className="w-5 h-5" />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-display font-extrabold text-base sm:text-[17px] text-[#121417] dark:text-[#FFFFFF] group-hover:text-[#FD4A32] transition-colors leading-snug">
                                  {topic.title || topic.name}
                                </h3>
                                {topic.is_hidden && (
                                  <span className="text-[9px] font-mono text-amber-600 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/30">
                                    Hidden
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {solvedCount > 0 && (
                              <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                <span>{solvedCount}/{totalCount}</span>
                              </span>
                            )}

                            {isAdmin && (
                              <div className="flex items-center gap-1 border-r border-[#E9ECEF] dark:border-[#242424] pr-2 mr-1">
                                <button
                                  type="button"
                                  onClick={(e) => handleToggleTopicHide(e, topic)}
                                  className="p-1 rounded text-gray-400 hover:text-amber-500 hover:bg-black/5 dark:hover:bg-white/5"
                                  title={topic.is_hidden ? 'Make Visible' : 'Hide Topic'}
                                >
                                  {topic.is_hidden ? <EyeOff className="w-3.5 h-3.5 text-amber-500" /> : <Eye className="w-3.5 h-3.5" />}
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => openTopicEditor(e, topic)}
                                  className="p-1 rounded text-gray-400 hover:text-blue-500 hover:bg-black/5 dark:hover:bg-white/5"
                                  title="Edit Topic Details"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => handleDeleteTopic(e, topic)}
                                  className="p-1 rounded text-gray-400 hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5"
                                  title="Delete Topic"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Middle: Description */}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2.5 line-clamp-2 leading-relaxed">
                          {topic.description}
                        </p>
                      </div>

                      {/* Bottom: Progress Bar & CTA */}
                      <div className="mt-4 pt-3.5 border-t border-[#E9ECEF] dark:border-[#242424] space-y-2.5">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[10px] font-mono">
                            <span className="text-[#868E96] dark:text-[#666666] font-medium">Stage Mastery</span>
                            <span className="font-bold text-[#121417] dark:text-white">{pct}% ({solvedCount}/{totalCount} Solved)</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-[#E9ECEF] dark:bg-[#242424] overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <div className="flex items-center gap-1.5 text-xs font-mono text-[#868E96] dark:text-[#888888]">
                            <BookOpen className="w-3.5 h-3.5 text-[#FD4A32]" />
                            <span className="font-semibold">{countText}</span>
                          </div>

                          <span className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#FD4A32] group-hover:translate-x-0.5 transition-transform bg-[#FD4A32]/10 hover:bg-[#FD4A32] hover:text-white px-3 py-1 rounded-md border border-[#FD4A32]/25 group-hover:bg-[#FD4A32] group-hover:text-white">
                            <span>Open Stage</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={topic.id}
                    onClick={() => selectTopic(topic.id)}
                    className={`group flex items-center justify-between p-3.5 bg-white dark:bg-[#141414] hover:bg-[#F8F9FA] dark:hover:bg-[#1C1C1C] border ${
                      topic.is_hidden
                        ? 'border-amber-500/40 opacity-75'
                        : 'border-[#E9ECEF] dark:border-[#242424] hover:border-[#FD4A32]/50 dark:hover:border-[#FD4A32]/50'
                    } rounded-lg transition-all duration-150 shadow-2xs cursor-pointer`}
                  >
                    {/* Left: Icon & Title & Description */}
                    <div className="flex items-center gap-3 min-w-0 flex-1 mr-2">
                      <div className="w-8 h-8 rounded-lg bg-[#FD4A32]/10 border border-[#FD4A32]/20 text-[#FD4A32] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                        <TopicIcon className="w-4 h-4 text-[#FD4A32]" />
                      </div>

                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-display font-bold text-xs sm:text-sm text-[#121417] dark:text-[#FFFFFF] group-hover:text-[#FD4A32] transition-colors truncate">
                            {topic.title || topic.name}
                          </span>
                          {topic.is_hidden && (
                            <span className="text-[9px] font-mono text-amber-600 bg-amber-500/10 px-1 rounded">
                              Hidden
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 truncate">
                          {topic.cluster} • {topic.description}
                        </span>
                      </div>
                    </div>

                    {/* Right: Solved Badge & Admin Controls / Explore Link */}
                    <div className="flex items-center gap-2 shrink-0">
                      {solvedCount > 0 && (
                        <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                          {solvedCount} Solved
                        </span>
                      )}

                      {isAdmin && (
                        <div className="flex items-center gap-1 border-r border-[#E9ECEF] dark:border-[#242424] pr-2 mr-1">
                          <button
                            type="button"
                            onClick={(e) => handleToggleTopicHide(e, topic)}
                            className="p-1 rounded text-gray-400 hover:text-amber-500 hover:bg-black/5 dark:hover:bg-white/5"
                            title={topic.is_hidden ? 'Make Visible' : 'Hide Topic'}
                          >
                            {topic.is_hidden ? <EyeOff className="w-3.5 h-3.5 text-amber-500" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => openTopicEditor(e, topic)}
                            className="p-1 rounded text-gray-400 hover:text-blue-500 hover:bg-black/5 dark:hover:bg-white/5"
                            title="Edit Topic Details"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleDeleteTopic(e, topic)}
                            className="p-1 rounded text-gray-400 hover:text-rose-500 hover:bg-black/5 dark:hover:bg-white/5"
                            title="Delete Topic"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      <div className="flex items-center gap-1 text-[11px] font-display font-bold text-[#121417] dark:text-[#E9ECEF] bg-[#F1F3F5] dark:bg-[#202020] px-2.5 py-1 rounded border border-[#E9ECEF] dark:border-[#2E2E2E] group-hover:border-[#FD4A32] group-hover:text-[#FD4A32] transition-colors">
                        <span>{countText}</span>
                        <ChevronRight className="w-3 h-3 text-[#868E96]" />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* 🛠️ ADMIN TOPIC EDITOR MODAL */}
      {isEditingTopic && editingTopic && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-gray-800 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
              <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">
                {editingTopic.id && topics.some(t => t.id === editingTopic.id) ? 'Edit Technical Topic' : 'Add Technical Topic'}
              </h3>
              <button
                type="button"
                onClick={() => { setIsEditingTopic(false); setEditingTopic(null); }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Topic ID (Slug) *
                  </label>
                  <input
                    type="text"
                    value={editingTopic.id || ''}
                    onChange={e => setEditingTopic({ ...editingTopic, id: e.target.value })}
                    disabled={topics.some(t => t.id === editingTopic.id)}
                    placeholder="e.g. syntax-operators"
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Track
                  </label>
                  <select
                    value={editingTopic.track || activeTrack}
                    onChange={e => setEditingTopic({ ...editingTopic, track: e.target.value as any })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#181818] rounded-md text-gray-900 dark:text-white"
                  >
                    <option value="PROGRAMMING_150">Programming 150</option>
                    <option value="CAMPUS_DSA">Campus DSA</option>
                    <option value="SQL_PRACTICE">SQL Query Lab</option>
                    <option value="TECHNICAL_MCQS">Technical MCQs</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Topic Title / Name *
                </label>
                <input
                  type="text"
                  value={editingTopic.name || editingTopic.title || ''}
                  onChange={e => setEditingTopic({ ...editingTopic, name: e.target.value, title: e.target.value })}
                  placeholder="e.g. Syntax, Operators & Typecasting"
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Cluster / Stage Header
                  </label>
                  <input
                    type="text"
                    value={editingTopic.cluster || ''}
                    onChange={e => setEditingTopic({ ...editingTopic, cluster: e.target.value })}
                    placeholder="e.g. Stage 1: Language & Control Flow"
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Icon Name
                  </label>
                  <select
                    value={editingTopic.icon_name || editingTopic.iconName || 'Code2'}
                    onChange={e => setEditingTopic({ ...editingTopic, icon_name: e.target.value, iconName: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#181818] rounded-md text-gray-900 dark:text-white"
                  >
                    {Object.keys(TOPIC_ICON_MAP).map(iconKey => (
                      <option key={iconKey} value={iconKey}>{iconKey}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={editingTopic.description || ''}
                  onChange={e => setEditingTopic({ ...editingTopic, description: e.target.value })}
                  placeholder="Overview of this topic..."
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-sans text-xs"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="topic_is_hidden"
                  checked={!!editingTopic.is_hidden}
                  onChange={e => setEditingTopic({ ...editingTopic, is_hidden: e.target.checked })}
                  className="rounded text-[#FD4A32] focus:ring-[#FD4A32]"
                />
                <label htmlFor="topic_is_hidden" className="text-gray-700 dark:text-gray-300 cursor-pointer font-semibold">
                  Hide topic from students (Draft / Archived)
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-gray-100 dark:border-gray-800 pt-3">
              <button
                type="button"
                onClick={() => { setIsEditingTopic(false); setEditingTopic(null); }}
                className="px-4 py-1.5 rounded-md border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveTopic}
                className="px-4 py-1.5 rounded-md bg-[#FD4A32] hover:bg-[#E0351D] text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                Save Topic to Supabase
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🛠️ ADMIN PROBLEM EDITOR MODAL */}
      {isEditingProblem && editingProblem && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-gray-800 rounded-xl max-w-2xl w-full p-6 space-y-4 shadow-2xl my-8 animate-scaleUp max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
              <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">
                {editingProblem.id ? 'Edit Coding Problem' : 'Add Coding Problem'}
              </h3>
              <button
                type="button"
                onClick={() => { setIsEditingProblem(false); setEditingProblem(null); }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Track
                  </label>
                  <select
                    value={editingProblem.track || activeTrack}
                    onChange={e => setEditingProblem({ ...editingProblem, track: e.target.value as any })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#181818] rounded-md text-gray-900 dark:text-white"
                  >
                    <option value="CAMPUS_DSA">Campus DSA</option>
                    <option value="PROGRAMMING_150">Programming 150</option>
                    <option value="SQL_PRACTICE">SQL Query Lab</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Target Stage / Topic *
                  </label>
                  <select
                    value={editingProblem.topicId || (topics[0]?.id || '')}
                    onChange={e => setEditingProblem({ ...editingProblem, topicId: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#181818] rounded-md text-gray-900 dark:text-white"
                  >
                    {topics.map(t => (
                      <option key={t.id} value={t.id}>
                        {t.title || t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Difficulty Level
                  </label>
                  <select
                    value={editingProblem.level || 'MEDIUM'}
                    onChange={e => setEditingProblem({ ...editingProblem, level: e.target.value as any })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#181818] rounded-md text-gray-900 dark:text-white"
                  >
                    <option value="BASIC">BASIC (Easy)</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HARD">HARD</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Problem Title *
                  </label>
                  <input
                    type="text"
                    value={editingProblem.title || ''}
                    onChange={e => setEditingProblem({ ...editingProblem, title: e.target.value })}
                    placeholder="e.g. Two Sum"
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    LeetCode # (optional)
                  </label>
                  <input
                    type="number"
                    value={editingProblem.leetcodeNumber || ''}
                    onChange={e => setEditingProblem({ ...editingProblem, leetcodeNumber: e.target.value ? parseInt(e.target.value, 10) : undefined })}
                    placeholder="e.g. 1"
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    LeetCode URL (Direct Redirect)
                  </label>
                  <input
                    type="url"
                    value={editingProblem.leetcodeUrl || ''}
                    onChange={e => setEditingProblem({ ...editingProblem, leetcodeUrl: e.target.value })}
                    placeholder="https://leetcode.com/problems/..."
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Pattern / Core Technique
                  </label>
                  <input
                    type="text"
                    value={editingProblem.pattern || editingProblem.categoryLabel || ''}
                    onChange={e => setEditingProblem({ ...editingProblem, pattern: e.target.value, categoryLabel: e.target.value })}
                    placeholder="e.g. Hash Map Complement / Two Pointers"
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Company Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={editingProblem.companyTags ? editingProblem.companyTags.join(', ') : ''}
                  onChange={e => setEditingProblem({
                    ...editingProblem,
                    companyTags: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                  })}
                  placeholder="e.g. Amazon, Google, TCS Prime, Microsoft"
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Key Intuition & Approach / Explanation
                </label>
                <textarea
                  rows={2}
                  value={editingProblem.keyIntuition || editingProblem.explanation || editingProblem.description || ''}
                  onChange={e => setEditingProblem({
                    ...editingProblem,
                    keyIntuition: e.target.value,
                    explanation: e.target.value,
                    description: editingProblem.description || e.target.value
                  })}
                  placeholder="Core intuition, boundary conditions, algorithm walkthrough..."
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-sans text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Problem Description *
                </label>
                <textarea
                  rows={3}
                  value={editingProblem.description || ''}
                  onChange={e => setEditingProblem({ ...editingProblem, description: e.target.value })}
                  placeholder="Given an integer N..."
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-sans text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Sample Input
                  </label>
                  <input
                    type="text"
                    value={editingProblem.sampleInput || ''}
                    onChange={e => setEditingProblem({ ...editingProblem, sampleInput: e.target.value })}
                    placeholder="e.g. N = 1221"
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Sample Output
                  </label>
                  <input
                    type="text"
                    value={editingProblem.sampleOutput || ''}
                    onChange={e => setEditingProblem({ ...editingProblem, sampleOutput: e.target.value })}
                    placeholder="e.g. true"
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Java Solution
                </label>
                <textarea
                  rows={3}
                  value={editingProblem.solutions?.java || ''}
                  onChange={e => setEditingProblem({
                    ...editingProblem,
                    solutions: { ...(editingProblem.solutions || {}), java: e.target.value }
                  })}
                  placeholder="public class Solution { ... }"
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-[#0A0A0A] rounded-md text-emerald-400 font-mono text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Python Solution
                </label>
                <textarea
                  rows={3}
                  value={editingProblem.solutions?.python || ''}
                  onChange={e => setEditingProblem({
                    ...editingProblem,
                    solutions: { ...(editingProblem.solutions || {}), python: e.target.value }
                  })}
                  placeholder="def solve(n): ..."
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-[#0A0A0A] rounded-md text-emerald-400 font-mono text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Explanation &amp; Approach
                </label>
                <textarea
                  rows={2}
                  value={editingProblem.explanation || ''}
                  onChange={e => setEditingProblem({ ...editingProblem, explanation: e.target.value })}
                  placeholder="Approach and logic..."
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-sans text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Time Complexity
                  </label>
                  <input
                    type="text"
                    value={editingProblem.timeComplexity || 'O(N)'}
                    onChange={e => setEditingProblem({ ...editingProblem, timeComplexity: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Space Complexity
                  </label>
                  <input
                    type="text"
                    value={editingProblem.spaceComplexity || 'O(1)'}
                    onChange={e => setEditingProblem({ ...editingProblem, spaceComplexity: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-gray-100 dark:border-gray-800 pt-3">
              <button
                type="button"
                onClick={() => { setIsEditingProblem(false); setEditingProblem(null); }}
                className="px-4 py-1.5 rounded-md border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveProblem}
                className="px-4 py-1.5 rounded-md bg-[#FD4A32] hover:bg-[#E0351D] text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                Save Problem to Supabase
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🛠️ ADMIN MCQ EDITOR MODAL */}
      {isEditingMcq && editingMcq && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#181818] border border-gray-200 dark:border-gray-800 rounded-xl max-w-xl w-full p-6 space-y-4 shadow-2xl my-8 animate-scaleUp max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
              <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white">
                {editingMcq.id ? 'Edit Technical MCQ' : 'Add Technical MCQ'}
              </h3>
              <button
                type="button"
                onClick={() => { setIsEditingMcq(false); setEditingMcq(null); }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  MCQ Question Statement *
                </label>
                <textarea
                  rows={2}
                  value={editingMcq.question || ''}
                  onChange={e => setEditingMcq({ ...editingMcq, question: e.target.value })}
                  placeholder="What is the output of..."
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-sans text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Code Snippet (Optional)
                </label>
                <textarea
                  rows={3}
                  value={editingMcq.codeSnippet || ''}
                  onChange={e => setEditingMcq({ ...editingMcq, codeSnippet: e.target.value })}
                  placeholder="#include<stdio.h> ..."
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-[#0A0A0A] rounded-md text-emerald-400 font-mono text-xs"
                />
              </div>

              <div className="space-y-2">
                <label className="block font-bold text-gray-700 dark:text-gray-300">
                  Options (Select correct radio)
                </label>
                {(editingMcq.options || ['', '', '', '']).map((opt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correct_mcq_opt"
                      checked={(editingMcq.correctOptionIndex ?? 0) === i}
                      onChange={() => setEditingMcq({ ...editingMcq, correctOptionIndex: i })}
                      className="text-[#FD4A32] focus:ring-[#FD4A32]"
                    />
                    <span className="font-mono font-bold text-gray-500 w-4">{String.fromCharCode(65 + i)}</span>
                    <input
                      type="text"
                      value={opt}
                      onChange={e => {
                        const newOpts = [...(editingMcq.options || ['', '', '', ''])];
                        newOpts[i] = e.target.value;
                        setEditingMcq({ ...editingMcq, options: newOpts });
                      }}
                      placeholder={`Option ${String.fromCharCode(65 + i)}`}
                      className="flex-1 px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Explanation
                </label>
                <textarea
                  rows={2}
                  value={editingMcq.explanation || ''}
                  onChange={e => setEditingMcq({ ...editingMcq, explanation: e.target.value })}
                  placeholder="Detailed explanation of the correct answer..."
                  className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-700 bg-transparent rounded-md text-gray-900 dark:text-white font-sans text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-gray-100 dark:border-gray-800 pt-3">
              <button
                type="button"
                onClick={() => { setIsEditingMcq(false); setEditingMcq(null); }}
                className="px-4 py-1.5 rounded-md border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveMcq}
                className="px-4 py-1.5 rounded-md bg-[#FD4A32] hover:bg-[#E0351D] text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                Save MCQ to Supabase
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 💻 ADMIN BULK JSON IMPORT MODAL */}
      {showBulkModal && (
        <TechnicalBulkImportModal
          isOpen={showBulkModal}
          onClose={() => setShowBulkModal(false)}
          onSuccess={handleBulkImportSuccess}
          defaultTopicId={activeTopic?.id}
          topics={topics}
          track={activeTrack}
        />
      )}

      {/* 💡 TOPIC CHEATCODE / TIPS MODAL */}
      {activeTopic && (
        <TopicCheatcodeModal
          isOpen={showCheatcodeModal}
          onClose={() => setShowCheatcodeModal(false)}
          topicId={activeTopic.id}
          topicName={activeTopic.title}
          categoryTitle={activeTrack === 'TECHNICAL_MCQS' ? 'Technical MCQs' : activeTrack === 'CAMPUS_DSA' ? 'Campus DSA' : 'Programming 150'}
          fallbackFormulas={activeTopic.tips || []}
        />
      )}
    </div>
  );
}
