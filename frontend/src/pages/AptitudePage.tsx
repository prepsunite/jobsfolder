import { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { useAuth, GUEST_EMAIL } from '@/contexts/AuthContext';
import { progressService } from '@/services/progress.service';
import { dataStore } from '@/services/dataStore';
import { resolveTopicSlug, expandTopicAliases } from '@/services/topicMap';
import AptitudeStatsWidget from '@/components/AptitudeStatsWidget';
import { useToast } from '@/contexts/ToastContext';
import { useSeo } from '@/hooks/useSeo';
import { getAptitudeTopicIcon, ALL_ADMIN_ICONS } from '@/utils/topicIcons';
import {
  ChevronRight,
  Eye,
  EyeOff,
  Edit2,
  Trash2,
  Search,
  Calculator,
  BarChart3,
  Brain,
  GitMerge,
  MessageSquare,
  Compass,
  Terminal,
} from 'lucide-react';

export interface AptitudeTopic {
  id: string;
  name: string;
  cluster: string;
  description: string;
  icon?: any;
  icon_name?: string;
  formulas?: string[];
  is_hidden?: boolean;
}

export const getIcon = (iconName?: string) => {
  if (!iconName) return ALL_ADMIN_ICONS.Calculator;
  return ALL_ADMIN_ICONS[iconName] || ALL_ADMIN_ICONS.Calculator;
};

const getTopicIcon = getAptitudeTopicIcon;

export default function AptitudePage() {
  const { categorySlug = 'arithmetic-aptitude' } = useParams<{ categorySlug: string }>();
  const { isAdmin, user } = useAuth();
  const { toast, confirmModal } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCluster, setSelectedCluster] = useState<string>('All');

  // New Admin UI states
  const [isEditing, setIsEditing] = useState(false);
  const [editingTopic, setEditingTopic] = useState<Partial<AptitudeTopic> | null>(null);

  // Fetch Topics from Supabase
  const { data: rawTopics = [], refetch: refetchTopics, isLoading: isTopicsLoading } = useQuery<AptitudeTopic[]>({
    queryKey: ['aptitude-topics-db', categorySlug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('aptitude_topics')
        .select('*')
        .eq('category_slug', categorySlug)
        .order('id', { ascending: true });
        
      if (error) throw error;
      
      return data.map((d: any) => ({
        id: d.id,
        name: d.name,
        cluster: d.cluster,
        description: d.description,
        icon_name: d.icon_name,
        formulas: d.formulas || [],
        is_hidden: d.is_hidden
      }));
    }
  });

  // Filter topics (Admins see all, Users see only visible)
  const currentCategoryTopics = rawTopics.filter(t => isAdmin || !t.is_hidden);

  // Fetch category question stats via atomic RPC with resilient direct-table aggregation fallback
  const { data: categoryStatsData, isLoading: isCatLoading } = useQuery({
    queryKey: [
      'category-questions-stats',
      categorySlug,
      isAdmin ? 'admin' : 'user',
      currentCategoryTopics.map(t => `${t.id}:${t.is_hidden ? 1 : 0}`).join(','),
    ],
    queryFn: async () => {
      const fetchDirectTopicStats = async (targetTopicIds: string[]) => {
        const allVariants = expandTopicAliases(targetTopicIds);
        const variantChunks: string[][] = [];
        for (let i = 0; i < allVariants.length; i += 80) {
          variantChunks.push(allVariants.slice(i, i + 80));
        }

        const chunkRows = await Promise.all(
          variantChunks.map(async (chunk) => {
            const collected: Array<{ topic_id: string; difficulty: string | null }> = [];
            for (let page = 0; page < 10; page++) {
              const { data, error } = await supabase
                .from('topic_questions')
                .select('topic_id, difficulty')
                .in('topic_id', chunk)
                .or('is_deleted.is.null,is_deleted.eq.false')
                .range(page * 1000, (page + 1) * 1000 - 1);
              if (error || !data || data.length === 0) break;
              collected.push(...(data as Array<{ topic_id: string; difficulty: string | null }>));
              if (data.length < 1000) break;
            }
            return collected;
          })
        );

        const allQRows = chunkRows.flat();
        const countMap: Record<string, number> = {};
        let easyTotal = 0;
        let medTotal = 0;
        let hardTotal = 0;

        allQRows.forEach((row) => {
          const rawTid = (row.topic_id || '').trim();
          if (rawTid) {
            const resolved = resolveTopicSlug(rawTid, rawTid);
            const key = resolved || rawTid;
            countMap[key] = (countMap[key] || 0) + 1;
          }
          const diff = (row.difficulty || 'MEDIUM').toUpperCase();
          if (diff === 'EASY') easyTotal++;
          else if (diff === 'HARD') hardTotal++;
          else medTotal++;
        });

        return {
          total_questions: allQRows.length,
          easy_total: easyTotal,
          medium_total: medTotal,
          hard_total: hardTotal,
          topic_counts: countMap,
        };
      };

      // Stage 1: Attempt high-performance atomic Supabase RPC with generous timeout guard
      try {
        const rpcPromise = supabase.rpc('get_aptitude_category_stats', {
          p_category_slug: categorySlug,
        });
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        const timeoutPromise = new Promise<{ data: null; error: Error }>((_, reject) => {
          timeoutId = setTimeout(() => reject(new Error('RPC query timeout')), 8000);
        });

        const { data, error } = (await Promise.race([rpcPromise, timeoutPromise]).finally(() => {
          if (timeoutId) clearTimeout(timeoutId);
        })) as any;

        if (!error && data && (data.total_questions > 0 || (data.topic_counts && Object.keys(data.topic_counts).length > 0))) {
          let mergedCounts = { ...(data.topic_counts || {}) };
          let totalQuestions = Number(data.total_questions || 0);
          let easyTotal = Number(data.easy_total || 0);
          let mediumTotal = Number(data.medium_total || 0);
          let hardTotal = Number(data.hard_total || 0);

          // RPC filters out is_hidden topics; backfill hidden topic counts for Admin cards
          if (isAdmin) {
            const hiddenTopicIds = currentCategoryTopics.filter(t => t.is_hidden).map(t => t.id);
            if (hiddenTopicIds.length > 0) {
              try {
                const hiddenStats = await fetchDirectTopicStats(hiddenTopicIds);
                mergedCounts = { ...mergedCounts, ...hiddenStats.topic_counts };
                totalQuestions += hiddenStats.total_questions;
                easyTotal += hiddenStats.easy_total;
                mediumTotal += hiddenStats.medium_total;
                hardTotal += hiddenStats.hard_total;
              } catch {
                // Keep non-hidden RPC counts if direct backfill fails
              }
            }
          }

          return {
            category_slug: data.category_slug || categorySlug,
            total_questions: totalQuestions,
            easy_total: easyTotal,
            medium_total: mediumTotal,
            hard_total: hardTotal,
            topic_counts: mergedCounts,
          };
        }
        if (error) {
          console.warn('[AptitudePage] Supabase RPC get_aptitude_category_stats notice:', error.message);
        }
      } catch {
        // Fallback to chunked table aggregation
      }

      // Stage 2: Direct Supabase table aggregation fallback (chunked to stay within URL/row limits)
      const topicIds = currentCategoryTopics.map(t => t.id);
      if (topicIds.length > 0) {
        try {
          const directStats = await fetchDirectTopicStats(topicIds);
          if (directStats.total_questions > 0) {
            return {
              category_slug: categorySlug,
              ...directStats,
            };
          }
        } catch (tableErr) {
          console.warn('[AptitudePage] Direct table fallback notice:', tableErr);
        }
      }


      // Stage 3: Local dataStore fallback (offline safety)
      const fallbackCounts: Record<string, number> = {};
      let totalFallback = 0;
      currentCategoryTopics.forEach(t => {
        const localList = dataStore.getTopicQuestions(t.id);
        if (localList && localList.length > 0) {
          fallbackCounts[t.id] = localList.length;
          totalFallback += localList.length;
        }
      });

      return {
        category_slug: categorySlug,
        total_questions: totalFallback,
        easy_total: 0,
        medium_total: totalFallback,
        hard_total: 0,
        topic_counts: fallbackCounts,
      };
    },
    enabled: currentCategoryTopics.length > 0,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
  });

  // Derive per-topic question counts directly with alias resolution
  const liveCountMap = useMemo(() => {
    const countMap: Record<string, number> = {};
    const rpcCounts = categoryStatsData?.topic_counts || {};

    currentCategoryTopics.forEach(t => {
      const rawId = t.id;
      const resolvedId = resolveTopicSlug(rawId, rawId);

      let count = rpcCounts[rawId] ??
                  rpcCounts[rawId.toLowerCase()] ??
                  rpcCounts[resolvedId] ??
                  rpcCounts[resolvedId.toLowerCase()] ??
                  rpcCounts[rawId.replace(/-/g, '_')] ??
                  rpcCounts[rawId.replace(/-/g, ' ')];

      if (count === undefined || count === 0) {
        const aliases = expandTopicAliases([rawId]);
        for (const a of aliases) {
          if (rpcCounts[a] !== undefined && rpcCounts[a] > 0) {
            count = rpcCounts[a];
            break;
          }
        }
      }

      countMap[rawId] = count ?? 0;
    });
    return countMap;
  }, [currentCategoryTopics, categoryStatsData]);

  const queryClient = useQueryClient();

  useEffect(() => {
    const handleProgressSynced = () => {
      queryClient.invalidateQueries({ queryKey: ['user-aptitude-progress', user?.email] });
    };
    window.addEventListener('prepunite_progress_synced', handleProgressSynced);
    return () => window.removeEventListener('prepunite_progress_synced', handleProgressSynced);
  }, [queryClient, user?.email]);

  // Database-first user question progress query
  const { data: progressRecords = {}, isLoading: isProgressLoading } = useQuery({
    queryKey: ['user-aptitude-progress', user?.email],
    queryFn: async () => {
      if (!user?.email || user.email === GUEST_EMAIL) {
        return progressService.getAllRecords(user?.email);
      }
      return await progressService.fetchAndSyncFromSupabase(user.email);
    },
    staleTime: 2 * 60 * 1000,
  });

  const categoryStats = useMemo(() => {
    return progressService.computeCategoryStats(categoryStatsData, progressRecords, categorySlug);
  }, [categoryStatsData, progressRecords, categorySlug]);

  const categoryTitles: Record<string, { title: string; subtitle: string; icon: any }> = {
    'arithmetic-aptitude': { title: 'Arithmetic Aptitude', subtitle: 'Practice basic arithmetic problems.', icon: Calculator },
    'data-interpretation': { title: 'Data Interpretation', subtitle: 'Tables, Bar Charts, Pie Charts.', icon: BarChart3 },
    'logical-reasoning': { title: 'Logical Reasoning', subtitle: 'Number Series, Essential Part.', icon: Brain },
    'verbal-reasoning': { title: 'Verbal Reasoning', subtitle: 'Blood Relations, Syllogisms.', icon: GitMerge },
    'verbal-ability': { title: 'Verbal Ability (English)', subtitle: 'Reading Comprehension, Grammar.', icon: MessageSquare },
    'nonverbal-reasoning': { title: 'Nonverbal Reasoning', subtitle: 'Pattern Completion, Mirror Images.', icon: Compass },
    'technical-aptitude': { title: 'Technical & Cognitive Aptitude', subtitle: 'Pseudocode dry-runs, Bitwise logic.', icon: Terminal },
  };

  const currentCategoryInfo = categoryTitles[categorySlug] || categoryTitles['arithmetic-aptitude'];
  const MainIcon = currentCategoryInfo.icon;

  useSeo({
    title: `${currentCategoryInfo.title} – Topic-Wise Practice Questions`,
    description: `${currentCategoryInfo.subtitle} Practice solved ${currentCategoryInfo.title.toLowerCase()} questions, formulas, and shortcuts for campus placements on MockFolder.`,
  });

  const rawClusters = Array.from(new Set(currentCategoryTopics.map(t => t.cluster)));
  const clusterList = ['All', ...rawClusters];

  const sortedTopics = currentCategoryTopics.filter((t) => {
    const matchesCluster = selectedCluster === 'All' || t.cluster === selectedCluster;
    const matchesSearch = !searchTerm || t.name.toLowerCase().includes(searchTerm.toLowerCase()) || (t.description && t.description.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCluster && matchesSearch;
  });

  // ADMIN ACTIONS
  const handleToggleHide = async (e: React.MouseEvent, topic: AptitudeTopic) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAdmin) return;
    
    const { error } = await supabase
      .from('aptitude_topics')
      .update({ is_hidden: !topic.is_hidden })
      .eq('id', topic.id);
      
    if (!error) {
      refetchTopics();
      toast.success(`Topic is now ${!topic.is_hidden ? 'hidden' : 'visible'}.`);
    } else {
      toast.error("Error updating visibility: " + error.message);
    }
  };

  const handleDelete = async (e: React.MouseEvent, topic: AptitudeTopic) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAdmin) return;
    
    const confirmed = await confirmModal({
      title: "Delete Topic",
      message: `Are you sure you want to permanently delete "${topic.name}"?`,
      confirmText: "Delete Topic",
      isDanger: true,
    });
    if (!confirmed) return;

    const { error } = await supabase
      .from('aptitude_topics')
      .delete()
      .eq('id', topic.id);
      
    if (!error) {
      refetchTopics();
      toast.success("Topic deleted successfully.");
    } else {
      toast.error("Error deleting topic: " + error.message);
    }
  };

  const openEditor = (e: React.MouseEvent, topic?: AptitudeTopic) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAdmin) return;

    if (topic) {
      setEditingTopic({ ...topic });
    } else {
      setEditingTopic({
        id: '',
        name: '',
        cluster: rawClusters.length ? rawClusters[0] : 'New Cluster',
        description: '',
        icon_name: 'Folder',
        formulas: [],
        is_hidden: false
      });
    }
    setIsEditing(true);
  };

  const saveTopic = async () => {
    if (!editingTopic || !editingTopic.id || !editingTopic.name) {
      toast.error("ID and Name are required");
      return;
    }

    const payload = {
      id: editingTopic.id,
      category_slug: categorySlug,
      name: editingTopic.name,
      cluster: editingTopic.cluster,
      description: editingTopic.description || '',
      icon_name: editingTopic.icon_name || 'Folder',
      is_hidden: !!editingTopic.is_hidden,
      formulas: editingTopic.formulas || []
    };

    const { error } = await supabase
      .from('aptitude_topics')
      .upsert(payload);

    if (error) {
      toast.error("Error saving topic: " + error.message);
    } else {
      setIsEditing(false);
      setEditingTopic(null);
      refetchTopics();
      toast.success("Topic saved successfully.");
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-6xl mx-auto pb-12 font-sans relative">
      {/* 🚀 UNIFIED HEADER BANNER: Title on Left, Analytics on Right */}
      <div className="rounded-xl border border-[#E9ECEF] dark:border-[#242424] bg-white dark:bg-[#141414] p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1 sm:max-w-md shrink-0">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#FD4A32]/10 text-[#FD4A32] text-[9px] font-display font-bold uppercase tracking-wider">
              <MainIcon className="w-3 h-3 text-[#FD4A32]" />
              <span>Aptitude Topic Directory</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#121417] dark:text-[#FFFFFF] tracking-tight">
              {currentCategoryInfo.title}
            </h1>
            <p className="text-xs text-gray-600 dark:text-gray-400 font-sans mt-0.5">
              {currentCategoryInfo.subtitle}
            </p>
          </div>

          <div className="flex-1 lg:max-w-2xl">
            <AptitudeStatsWidget
              stats={categoryStats}
              isLoading={(isCatLoading && !categoryStatsData) || isProgressLoading}
              title={`${currentCategoryInfo.title} Progress`}
              variant="embedded"
              showBadges={false}
            />
          </div>
        </div>
      </div>

      {/* 🏷️ CLUSTER SUB-TOPIC PILLS + COMPACT SEARCH BAR */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {clusterList.map((cluster) => {
            const isActive = selectedCluster === cluster;
            return (
              <button
                key={cluster}
                onClick={() => setSelectedCluster(cluster)}
                className={`px-3 py-1.5 rounded-md text-xs font-display font-bold whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#121417] dark:bg-white text-white dark:text-black border-[#121417] dark:border-white shadow-xs'
                    : 'bg-white dark:bg-[#141414] border-[#E9ECEF] dark:border-[#242424] text-[#868E96] dark:text-[#555555] hover:border-[#121417]'
                }`}
              >
                {cluster}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end lg:self-center">
          <div className="relative w-48 sm:w-52">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#868E96] dark:text-[#555555]" />
            <input
              type="text"
              placeholder="Search sub-topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-[#141414] border border-[#E9ECEF] dark:border-[#242424] focus:border-[#121417] dark:focus:border-[#444444] rounded-md pl-8 pr-2.5 py-1 text-xs text-[#121417] dark:text-[#FFFFFF] placeholder-[#868E96] focus:outline-none transition-colors font-sans"
            />
          </div>

          {isAdmin && (
            <button
              onClick={(e) => openEditor(e)}
              className="px-2.5 py-1 bg-[#121417] dark:bg-white text-white dark:text-black rounded-md text-xs font-bold shrink-0 hover:bg-[#333] transition cursor-pointer whitespace-nowrap"
            >
              + Add Topic
            </button>
          )}
        </div>
      </div>

      {isTopicsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 bg-white dark:bg-[#141414] border border-[#E9ECEF] dark:border-[#242424] rounded-lg shadow-2xs animate-pulse"
            >
              <div className="flex items-center gap-2.5 sm:gap-3 flex-1 min-w-0 mr-2">
                <div className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-[#202020] shrink-0" />
                <div className="flex flex-col min-w-0 flex-1 space-y-1.5">
                  <div className="h-3.5 w-32 sm:w-44 bg-gray-200 dark:bg-[#202020] rounded" />
                  <div className="h-2.5 w-20 bg-gray-200 dark:bg-[#202020] rounded" />
                </div>
              </div>
              <div className="w-20 h-6 rounded bg-gray-200 dark:bg-[#202020] shrink-0" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {sortedTopics.map((topic) => {
            const TopicIcon = getTopicIcon(topic.id, topic.icon_name);
            const isCountsLoading = isCatLoading && !categoryStatsData;
            const displayCount = liveCountMap[topic.id] ?? 0;
            const isHidden = topic.is_hidden;
            const solvedCount = categoryStats.topicMastery[topic.id]?.solved ?? 0;

            return (
              <div
                key={topic.id}
                className={`group flex items-center justify-between p-3 bg-white dark:bg-[#141414] hover:bg-[#F8F9FA] dark:hover:bg-[#1C1C1C] border ${
                  isHidden
                    ? 'border-dashed border-red-300 dark:border-red-900 opacity-60'
                    : 'border-[#E9ECEF] dark:border-[#242424] hover:border-[#FD4A32]/50 dark:hover:border-[#FD4A32]/50'
                } rounded-lg transition-all duration-150 shadow-2xs`}
              >
                {/* 1. Left: Topic Icon & Name (Navigates to questions) */}
                <Link
                  to={`/aptitude/${categorySlug}/topic/${topic.id}`}
                  className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 mr-2"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#FD4A32]/10 dark:bg-[#FD4A32]/10 border border-[#FD4A32]/20 dark:border-[#FD4A32]/30 text-[#FD4A32] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
                    <TopicIcon className="w-4 h-4 text-[#FD4A32]" />
                  </div>

                  <div className="flex flex-col min-w-0">
                    <span className="font-display font-bold text-xs sm:text-sm text-[#121417] dark:text-[#FFFFFF] group-hover:text-[#FD4A32] transition-colors truncate">
                      {topic.name} {isHidden && <span className="ml-1 text-[9px] text-red-500 uppercase">(Hidden)</span>}
                    </span>
                    <span className="text-[10px] text-gray-500 dark:text-gray-400 truncate">{topic.cluster}</span>
                  </div>
                </Link>

                {/* 2. Right: Action Buttons & Navigation */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {solvedCount > 0 && (
                    <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                      {solvedCount} Solved
                    </span>
                  )}

                  {/* Questions link */}
                  <Link
                    to={`/aptitude/${categorySlug}/topic/${topic.id}`}
                    className="flex items-center gap-1 text-[11px] font-display font-bold text-[#121417] dark:text-[#E9ECEF] bg-[#F1F3F5] dark:bg-[#202020] px-2.5 py-1 rounded border border-[#E9ECEF] dark:border-[#2E2E2E] hover:border-[#FD4A32] hover:text-[#FD4A32] transition-colors min-w-[70px] justify-center"
                  >
                    {isCountsLoading ? (
                      <span className="inline-block w-12 h-2.5 bg-gray-300 dark:bg-[#333333] rounded animate-pulse my-0.5" />
                    ) : (
                      <span>{displayCount} {displayCount === 1 ? 'Question' : 'Questions'}</span>
                    )}
                    <ChevronRight className="w-3 h-3 text-[#868E96]" />
                  </Link>

                  {/* Admin Actions */}
                  {isAdmin && (
                    <div className="flex items-center gap-0.5 ml-1">
                      <button onClick={(e) => handleToggleHide(e, topic)} className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500 cursor-pointer" title={isHidden ? "Unhide" : "Hide"}>
                        {isHidden ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      </button>
                      <button onClick={(e) => openEditor(e, topic)} className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800 text-blue-500 cursor-pointer" title="Edit">
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button onClick={(e) => handleDelete(e, topic)} className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 cursor-pointer" title="Delete">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Editor Modal */}
      {isEditing && editingTopic && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#141414] border border-[#E9ECEF] dark:border-[#242424] rounded-lg max-w-lg w-full p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-lg dark:text-white">{editingTopic.id ? 'Edit Topic' : 'Add New Topic'}</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">Topic ID (slug) *</label>
                <input type="text" value={editingTopic.id} onChange={(e) => setEditingTopic({...editingTopic, id: e.target.value})} disabled={!!editingTopic.name && editingTopic.id !== ''} className="w-full bg-gray-50 dark:bg-[#1C1C1C] border border-gray-200 dark:border-[#333] rounded px-3 py-2 text-sm text-black dark:text-white" placeholder="e.g., numbers" />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">Name *</label>
                <input type="text" value={editingTopic.name} onChange={(e) => setEditingTopic({...editingTopic, name: e.target.value})} className="w-full bg-gray-50 dark:bg-[#1C1C1C] border border-gray-200 dark:border-[#333] rounded px-3 py-2 text-sm text-black dark:text-white" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">Cluster</label>
                <input type="text" value={editingTopic.cluster} onChange={(e) => setEditingTopic({...editingTopic, cluster: e.target.value})} className="w-full bg-gray-50 dark:bg-[#1C1C1C] border border-gray-200 dark:border-[#333] rounded px-3 py-2 text-sm text-black dark:text-white" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">Description</label>
                <textarea value={editingTopic.description} onChange={(e) => setEditingTopic({...editingTopic, description: e.target.value})} className="w-full bg-gray-50 dark:bg-[#1C1C1C] border border-gray-200 dark:border-[#333] rounded px-3 py-2 text-sm text-black dark:text-white h-20" />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 mb-1">Icon Name (Lucide React)</label>
                <input type="text" value={editingTopic.icon_name} onChange={(e) => setEditingTopic({...editingTopic, icon_name: e.target.value})} className="w-full bg-gray-50 dark:bg-[#1C1C1C] border border-gray-200 dark:border-[#333] rounded px-3 py-2 text-sm text-black dark:text-white" placeholder="Folder, Calculator, etc." />
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="isHidden" checked={editingTopic.is_hidden} onChange={(e) => setEditingTopic({...editingTopic, is_hidden: e.target.checked})} className="rounded text-red-500" />
                <label htmlFor="isHidden" className="text-sm font-bold dark:text-white cursor-pointer">Hide this topic from users</label>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-[#333]">
              <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-sm font-bold text-gray-500">Cancel</button>
              <button onClick={saveTopic} className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-md text-sm font-bold">Save Topic</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
