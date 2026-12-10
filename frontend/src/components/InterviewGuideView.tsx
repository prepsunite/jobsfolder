import { useState, useMemo } from 'react';
import ContentRenderer from '@/components/ContentRenderer';
import type {
  ParsedInterviewGuide,
  ParsedInterviewQa,
  ParsedInterviewExperience,
} from '@/utils/interviewContentParser';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Circle,
  Target,
  Lightbulb,
  Compass,
  Clock,
  Terminal,
  Search,
  Sparkles,
  BookOpen,
  Layers,
  Award,
  AlertCircle,
  Code2,
  ShieldAlert,
  ListChecks,
  Cpu,
} from 'lucide-react';

interface InterviewGuideViewProps {
  guide: ParsedInterviewGuide;
  companyName: string;
  examName: string;
  storageKey?: string;
}

function difficultyBadgeStyle(diff: string) {
  if (diff === 'Hard') {
    return 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/30';
  }
  if (diff === 'Medium-Hard') {
    return 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30';
  }
  return 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/30';
}

function difficultyAccentBar(diff: string) {
  if (diff === 'Hard') return 'border-l-4 border-l-rose-500';
  if (diff === 'Medium-Hard') return 'border-l-4 border-l-amber-500';
  return 'border-l-4 border-l-sky-500';
}

function loadReviewedSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

export default function InterviewGuideView({
  guide,
  companyName,
  storageKey,
}: InterviewGuideViewProps) {
  const persistKey = storageKey || `prepunite_interview_reviewed_${companyName.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

  if (guide.kind === 'qa') {
    return (
      <QaInteractiveView
        guide={guide}
        companyName={companyName}
        persistKey={persistKey}
      />
    );
  }

  return <ExperiencesInteractiveView guide={guide} />;
}

function QaInteractiveView({
  guide,
  companyName,
  persistKey,
}: {
  guide: Extract<ParsedInterviewGuide, { kind: 'qa' }>;
  companyName: string;
  persistKey: string;
}) {
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | 'Medium' | 'Medium-Hard' | 'Hard'>('ALL');
  const [topicFilter, setTopicFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const firstId = guide.items[0]?.id;
    return firstId ? { [firstId]: true } : {};
  });
  const [reviewedIds, setReviewedIds] = useState<Set<string>>(() => loadReviewedSet(persistKey));

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return guide.items.filter((item: ParsedInterviewQa) => {
      if (difficultyFilter !== 'ALL' && item.difficulty !== difficultyFilter) return false;
      if (topicFilter !== 'ALL' && item.topic !== topicFilter) return false;
      if (q) {
        const hay = `${item.title} ${item.topic} ${item.promptHtml} ${item.whyAskedHtml}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [guide.items, difficultyFilter, topicFilter, searchQuery]);

  const allExpanded = filteredItems.length > 0 && filteredItems.every((it) => expandedIds[it.id]);

  const toggleExpandAll = () => {
    const next: Record<string, boolean> = { ...expandedIds };
    const target = !allExpanded;
    filteredItems.forEach((it) => {
      next[it.id] = target;
    });
    setExpandedIds(next);
  };

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleReviewed = (id: string) => {
    setReviewedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem(persistKey, JSON.stringify([...next]));
      } catch {}
      return next;
    });
  };

  const reviewedCount = guide.items.filter((it) => reviewedIds.has(it.id)).length;

  return (
    <div className="space-y-5 font-sans">
      {/* Executive Overview & Progress Strip */}
      <div className="rounded-xl border border-slate-200 dark:border-[#242424] bg-[#F8FAFC] dark:bg-[#171717] p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#FD4A32]/10 border border-[#FD4A32]/25 text-[#FD4A32] text-[10px] font-display font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3" /> Interview Round Prep
              </span>
              <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#8E95A2]">
                {guide.counts.total} Curated Prompts
              </span>
            </div>
            <h2 className="font-display text-base sm:text-lg font-extrabold text-[#121417] dark:text-white">
              {guide.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#121212] border border-slate-200 dark:border-[#2A2A2A] flex items-center gap-2 text-xs font-bold text-[#121417] dark:text-white">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>{reviewedCount} / {guide.counts.total} Reviewed</span>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#A1A1AA] leading-relaxed">
          Formulate your architecture tradeoffs, edge constraints, or algorithmic proof before expanding the <strong>Model Answer</strong>, then stress-test your reasoning against the <strong>Follow-Up Probe</strong>.
        </p>

        {/* Interactive Controls: Search, Difficulty Filter, Topic Filter, Expand/Collapse */}
        <div className="pt-2 border-t border-slate-200 dark:border-[#262626] flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {([
              { key: 'ALL', label: `All (${guide.counts.total})` },
              { key: 'Medium', label: `Medium (${guide.counts.medium})` },
              { key: 'Medium-Hard', label: `Med-Hard (${guide.counts.mediumHard})` },
              { key: 'Hard', label: `Hard (${guide.counts.hard})` },
            ] as const).map((tab) => {
              const active = difficultyFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setDifficultyFilter(tab.key)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-display font-bold transition-colors border cursor-pointer ${
                    active
                      ? 'bg-[#121417] dark:bg-white text-white dark:text-[#121417] border-[#121417] dark:border-white shadow-2xs'
                      : 'bg-white dark:bg-[#141414] text-[#475569] dark:text-[#A1A1AA] border-slate-200 dark:border-[#2A2A2A] hover:border-slate-300 dark:hover:border-[#3A3A3A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#868E96] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter prompts..."
                className="pl-8 pr-3 py-1.5 w-40 sm:w-48 rounded-md bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#2A2A2A] text-xs text-[#121417] dark:text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#FD4A32]"
              />
            </div>

            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-md bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#2A2A2A] text-xs font-medium text-[#334155] dark:text-[#D4D4D8] focus:outline-none focus:border-[#FD4A32] max-w-[190px]"
            >
              <option value="ALL">All Domains ({guide.topics.length})</option>
              {guide.topics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <button
              type="button"
              onClick={toggleExpandAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#2A2A2A] hover:border-[#FD4A32] text-xs font-bold text-[#121417] dark:text-white transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#FD4A32]" />
              <span>{allExpanded ? 'Collapse All' : 'Expand All Answers'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Empty Filter State */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-[#2A2A2A] p-8 text-center space-y-2">
          <p className="text-sm font-bold text-[#121417] dark:text-white">No matching prompts found</p>
          <p className="text-xs text-[#64748B] dark:text-[#8E95A2]">Reset your search query or filters to see all {guide.counts.total} prompts.</p>
          <button
            type="button"
            onClick={() => {
              setDifficultyFilter('ALL');
              setTopicFilter('ALL');
              setSearchQuery('');
            }}
            className="mt-1 px-3 py-1.5 rounded-md bg-[#121417] dark:bg-white text-white dark:text-black text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const isOpen = Boolean(expandedIds[item.id]);
            const isReviewed = reviewedIds.has(item.id);

            return (
              <article
                key={item.id}
                className={`rounded-xl border border-slate-200 dark:border-[#242424] bg-white dark:bg-[#141414] shadow-2xs overflow-hidden transition-colors ${difficultyAccentBar(item.difficulty)}`}
              >
                {/* Card Header & Prompt Content */}
                <div className="p-4 sm:p-6 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-slate-100 dark:bg-[#222222] text-[#121417] dark:text-white font-mono text-[11px] font-bold border border-slate-200 dark:border-[#303030]">
                        #{item.numberLabel}
                      </span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded border text-[11px] font-display font-bold ${difficultyBadgeStyle(item.difficulty)}`}>
                        {item.difficulty}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded border border-slate-200 dark:border-[#2E2E2E] bg-slate-50 dark:bg-[#1C1C1C] text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1]">
                        {item.topic}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleReviewed(item.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                        isReviewed
                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30'
                          : 'bg-slate-50 dark:bg-[#1B1B1B] text-[#64748B] dark:text-[#8E95A2] border-slate-200 dark:border-[#2C2C2C] hover:text-[#121417] dark:hover:text-white'
                      }`}
                    >
                      {isReviewed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                      <span>{isReviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
                    </button>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[#121417] dark:text-white leading-snug">
                    {item.title}
                  </h3>

                  {/* Interviewer Question Body */}
                  <div className="text-[13.5px] sm:text-[14.5px] text-[#1E293B] dark:text-[#E4E4E7] leading-[1.7]">
                    <ContentRenderer
                      content={`<p>${item.promptHtml}</p>`}
                      className="prose-p:my-0 prose-p:leading-[1.7] text-[13.5px] sm:text-[14.5px]"
                    />
                  </div>

                  {/* Why Interviewers Ask This Callout */}
                  {item.whyAskedHtml && (
                    <div className="flex items-start gap-2.5 rounded-lg bg-slate-50 dark:bg-[#1A1A1A] border border-slate-200/80 dark:border-[#282828] px-3.5 py-2.5">
                      <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-[13px] text-[#475569] dark:text-[#A1A1AA] leading-relaxed">
                        <span className="font-bold text-[#121417] dark:text-white">Signal Tested ({companyName}): </span>
                        <ContentRenderer
                          content={`<span>${item.whyAskedHtml}</span>`}
                          className="inline prose-p:inline prose-p:my-0 text-xs sm:text-[13px]"
                        />
                      </div>
                    </div>
                  )}

                  {/* Interactive Expand / Hide Answer Toggle */}
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-display font-bold border transition-all cursor-pointer ${
                        isOpen
                          ? 'bg-slate-100 dark:bg-[#222222] text-[#121417] dark:text-white border-slate-300 dark:border-[#333333]'
                          : 'bg-[#121417] dark:bg-white text-white dark:text-[#121417] border-[#121417] dark:border-white hover:opacity-90'
                      }`}
                    >
                      {isOpen ? (
                        <>
                          <ChevronUp className="w-4 h-4" />
                          <span>Hide Model Answer &amp; Follow-Up</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" />
                          <span>View Model Answer &amp; Follow-Up Probe</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Expandable Answer + Probe Drawer */}
                {isOpen && (
                  <div className="border-t border-slate-200 dark:border-[#242424] bg-slate-50/70 dark:bg-[#101010] p-4 sm:p-6 space-y-4">
                    <div className="rounded-xl border border-emerald-500/25 bg-white dark:bg-[#151515] p-4 sm:p-5 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        <Lightbulb className="w-4 h-4" />
                        <span>Model Answer &amp; Engineering Depth</span>
                      </div>
                      <ContentRenderer
                        content={item.answerHtml}
                        className="prose-p:my-2 prose-p:leading-[1.7] prose-li:my-1.5 prose-ul:my-2 text-[13.5px] sm:text-[14px]"
                      />
                    </div>

                    {item.followUpHtml && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 px-4 py-3">
                        <Compass className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <div className="text-xs sm:text-[13.5px] text-[#334155] dark:text-[#E4E4E7] leading-relaxed">
                          <span className="font-display font-bold text-amber-800 dark:text-amber-300">Senior Follow-Up Probe: </span>
                          <ContentRenderer
                            content={`<span>${item.followUpHtml}</span>`}
                            className="inline prose-p:inline prose-p:my-0 text-xs sm:text-[13.5px]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function decodeHtmlLabelEntities(raw: string): string {
  return raw
    .replace(/:$/, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function splitBlueprintBullets(html: string): string[] {
  const codeSlots: string[] = [];
  const masked = html.replace(/<code>[\s\S]*?<\/code>/gi, (m) => {
    codeSlots.push(m);
    return `__CODE_${codeSlots.length - 1}__`;
  });

  // Prefer semicolon splitting if clauses were joined with `; `, otherwise split clean sentence boundaries
  let parts = masked.split(/\s*;\s+(?:and\s+)?/i);
  if (parts.length === 1) {
    parts = masked.split(/(?<!e\.g|i\.e|etc|vs)\.\s+(?=[A-Z_])/);
  }

  return parts
    .map((p) => p.trim().replace(/^and\s+/i, ''))
    .filter((p) => p.length > 0)
    .map((p) => {
      const restored = p.replace(/__CODE_(\d+)__/g, (_, i) => codeSlots[Number(i)]);
      return restored.replace(/^([a-z])/, (_, c: string) => c.toUpperCase());
    });
}

function extractStackTokens(html: string, limit = 8): string[] {
  const tokens: string[] = [];
  const seen = new Set<string>();
  const matches = html.matchAll(/<code>([\s\S]*?)<\/code>/gi);
  for (const m of matches) {
    const clean = decodeHtmlLabelEntities(m[1].replace(/<[^>]+>/g, '').trim());
    if (!clean || clean.length > 26 || seen.has(clean.toLowerCase())) continue;
    seen.add(clean.toLowerCase());
    tokens.push(clean);
    if (tokens.length >= limit) break;
  }
  return tokens;
}

const BLUEPRINT_PROSE_CLS =
  'prose-p:my-0 prose-p:inline text-[13.5px] sm:text-[14px] leading-[1.65] ' +
  'prose-code:bg-slate-100 dark:prose-code:bg-[#222222] ' +
  'prose-code:text-[#0F172A] dark:prose-code:text-[#E2E8F0] ' +
  'prose-code:border prose-code:border-slate-200/90 dark:prose-code:border-[#323232] ' +
  'prose-code:font-mono prose-code:text-[12px] prose-code:font-semibold prose-code:px-1.5 prose-code:py-0.5';

function ExperiencesInteractiveView({
  guide,
}: {
  guide: Extract<ParsedInterviewGuide, { kind: 'experiences' }>;
}) {
  const [outcomeFilter, setOutcomeFilter] = useState<'ALL' | 'SELECTED' | 'REJECTED'>('ALL');
  const [blueprintOpen, setBlueprintOpen] = useState(true);
  const [expandedLoops, setExpandedLoops] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    guide.items.forEach((it) => {
      map[it.id] = true;
    });
    return map;
  });

  const blueprintSections = useMemo(() => {
    const raw = guide.blueprintHtml || [];
    const parsed = raw.map((tHtml) => {
      const labelMatch = tHtml.match(/^<strong>([^<]+?):?<\/strong>\s*([\s\S]*)$/i);
      const label = labelMatch ? decodeHtmlLabelEntities(labelMatch[1]) : 'Key Takeaway';
      const bodyHtml = labelMatch ? labelMatch[2].trim() : tHtml;
      return { label, bodyHtml };
    });

    const tech = parsed.find((x) => /tech stack|platform|language/i.test(x.label));
    const coding = parsed.find((x) => /dsa|coding/i.test(x.label));
    const core = parsed.find((x) => /core|system design|subject/i.test(x.label));
    const eliminators = parsed.find((x) => /eliminator|trap|failure|mistake/i.test(x.label));
    const checklist = parsed.find((x) => /checklist|prep|preparation/i.test(x.label));
    const others = parsed.filter(
      (x) => x !== tech && x !== coding && x !== core && x !== eliminators && x !== checklist,
    );

    return { tech, coding, core, eliminators, checklist, others, total: parsed.length };
  }, [guide.blueprintHtml]);

  const filteredLoops = useMemo(() => {
    return guide.items.filter((exp: ParsedInterviewExperience) => {
      if (outcomeFilter === 'SELECTED') return exp.isSelected;
      if (outcomeFilter === 'REJECTED') return !exp.isSelected;
      return true;
    });
  }, [guide.items, outcomeFilter]);

  const toggleLoop = (id: string) => {
    setExpandedLoops((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5 font-sans">
      {/* Header Banner */}
      <div className="rounded-xl border border-slate-200 dark:border-[#242424] bg-[#F8FAFC] dark:bg-[#171717] p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-[10px] font-display font-bold uppercase tracking-wider">
              <Layers className="w-3 h-3" /> Real Hiring Loop Field Reports
            </span>
            <h2 className="font-display text-base sm:text-lg font-extrabold text-[#121417] dark:text-white">
              {guide.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {(
              [
                { key: 'ALL', label: `All Loops (${guide.counts.total})` },
                { key: 'SELECTED', label: `Offers / Selected (${guide.counts.selected})` },
                ...(guide.counts.rejected > 0
                  ? [{ key: 'REJECTED' as const, label: `Post-Mortems (${guide.counts.rejected})` }]
                  : []),
              ] satisfies Array<{ key: 'ALL' | 'SELECTED' | 'REJECTED'; label: string }>
            ).map((tab) => {
              const active = outcomeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setOutcomeFilter(tab.key)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-display font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#121417] dark:bg-white text-white dark:text-[#121417] border-[#121417] dark:border-white shadow-2xs'
                      : 'bg-white dark:bg-[#141414] text-[#475569] dark:text-[#A1A1AA] border-slate-200 dark:border-[#2A2A2A] hover:border-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#A1A1AA] leading-relaxed">
          Round-by-round breakdown capturing exact test platforms, problem styles, interviewer pivots, and actionable takeaways across multiple hiring tracks.
        </p>
      </div>

      {/* Consolidated Company-Level Pre-Interview Blueprint & Key Takeaways */}
      {blueprintSections.total > 0 && (
        <section className="rounded-2xl border border-slate-200 dark:border-[#242424] bg-white dark:bg-[#141414] shadow-2xs overflow-hidden">
          {/* Blueprint Header Bar */}
          <div className="px-4 sm:px-6 py-4 bg-[#F8FAFC] dark:bg-[#181818] border-b border-slate-200 dark:border-[#242424] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/12 border border-amber-500/25 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="space-y-0.5">
                <h3 className="font-display text-sm sm:text-[15px] font-extrabold text-[#121417] dark:text-white tracking-tight">
                  Pre-Interview Blueprint &amp; Key Takeaways
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Required tech stack, coding &amp; CS depth, real round traps, and preparation checklist before you apply.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setBlueprintOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#2E2E2E] bg-white dark:bg-[#141414] text-xs font-display font-bold text-[#334155] dark:text-[#D4D4D8] hover:border-[#FD4A32] transition-colors cursor-pointer shrink-0"
            >
              {blueprintOpen ? (
                <>
                  <span>Hide Blueprint</span>
                  <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  <span>Show Blueprint</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

          {blueprintOpen && (
            <div className="divide-y divide-slate-200 dark:divide-[#242424]">
              {/* Band 1: Recommended Tech Stack & Platforms */}
              {blueprintSections.tech && (
                <div className="p-4 sm:p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-display font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                      <Cpu className="w-4 h-4 shrink-0" />
                      {blueprintSections.tech.label}
                    </span>
                  </div>

                  {(() => {
                    const tokens = extractStackTokens(blueprintSections.tech.bodyHtml);
                    if (tokens.length === 0) return null;
                    return (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {tokens.map((tok) => (
                          <span
                            key={tok}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-[#1F1F24] border border-slate-200/80 dark:border-[#2F2F37] font-mono text-[11.5px] font-semibold text-[#1E293B] dark:text-[#E2E8F0]"
                          >
                            {tok}
                          </span>
                        ))}
                      </div>
                    );
                  })()}

                  <div className="text-[#334155] dark:text-[#D4D4D8]">
                    <ContentRenderer
                      content={`<span>${blueprintSections.tech.bodyHtml}</span>`}
                      className={BLUEPRINT_PROSE_CLS}
                    />
                  </div>
                </div>
              )}

              {/* Band 2: Coding Rounds & DSA Depth vs Interview Core CS & System Design */}
              {(blueprintSections.coding || blueprintSections.core) && (
                <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#242424]">
                  {blueprintSections.coding && (
                    <div className="p-4 sm:p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                        <Code2 className="w-4 h-4 shrink-0" />
                        <span>{blueprintSections.coding.label}</span>
                      </div>
                      <ul className="space-y-2">
                        {splitBlueprintBullets(blueprintSections.coding.bodyHtml).map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-[#334155] dark:text-[#D4D4D8]">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-2.5" />
                            <div className="min-w-0 flex-1">
                              <ContentRenderer
                                content={`<span>${bullet}</span>`}
                                className={BLUEPRINT_PROSE_CLS}
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {blueprintSections.core && (
                    <div className="p-4 sm:p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                        <Layers className="w-4 h-4 shrink-0" />
                        <span>{blueprintSections.core.label}</span>
                      </div>
                      <ul className="space-y-2">
                        {splitBlueprintBullets(blueprintSections.core.bodyHtml).map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-[#334155] dark:text-[#D4D4D8]">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0 mt-2.5" />
                            <div className="min-w-0 flex-1">
                              <ContentRenderer
                                content={`<span>${bullet}</span>`}
                                className={BLUEPRINT_PROSE_CLS}
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Band 3: Real Round Eliminators vs Pre-Interview Checklist */}
              {(blueprintSections.eliminators || blueprintSections.checklist) && (
                <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#242424]">
                  {blueprintSections.eliminators && (
                    <div className="p-4 sm:p-6 space-y-3 bg-rose-50/35 dark:bg-rose-950/10">
                      <div className="flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                        <ShieldAlert className="w-4 h-4 shrink-0" />
                        <span>{blueprintSections.eliminators.label}</span>
                      </div>
                      <ul className="space-y-2">
                        {splitBlueprintBullets(blueprintSections.eliminators.bodyHtml).map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-[#334155] dark:text-[#E4E4E7]">
                            <AlertCircle className="w-4 h-4 text-rose-500 dark:text-rose-400 shrink-0 mt-1" />
                            <div className="min-w-0 flex-1">
                              <ContentRenderer
                                content={`<span>${bullet}</span>`}
                                className={BLUEPRINT_PROSE_CLS}
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {blueprintSections.checklist && (
                    <div className="p-4 sm:p-6 space-y-3 bg-emerald-50/35 dark:bg-emerald-950/10">
                      <div className="flex items-center gap-2 text-xs font-display font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        <ListChecks className="w-4 h-4 shrink-0" />
                        <span>{blueprintSections.checklist.label}</span>
                      </div>
                      <ul className="space-y-2">
                        {splitBlueprintBullets(blueprintSections.checklist.bodyHtml).map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-[#334155] dark:text-[#E4E4E7]">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                            <div className="min-w-0 flex-1">
                              <ContentRenderer
                                content={`<span>${bullet}</span>`}
                                className={BLUEPRINT_PROSE_CLS}
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Fallback if any extra custom blueprint notes exist */}
              {blueprintSections.others.length > 0 && (
                <div className="p-4 sm:p-6 space-y-2.5">
                  {blueprintSections.others.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <p className="text-xs font-display font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                        {item.label}
                      </p>
                      <ContentRenderer
                        content={`<span>${item.bodyHtml}</span>`}
                        className={BLUEPRINT_PROSE_CLS}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Loop Transcript Cards */}
      <div className="space-y-6">
        {filteredLoops.map((exp) => {
          const isOpen = expandedLoops[exp.id] !== false;
          const verdictBadge = exp.isSelected
            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30'
            : 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/30';

          return (
            <article
              key={exp.id}
              className="rounded-xl border border-slate-200 dark:border-[#242424] bg-white dark:bg-[#141414] shadow-2xs overflow-hidden"
            >
              {/* Loop Header */}
              <div className="p-4 sm:p-6 space-y-3 border-b border-slate-200 dark:border-[#242424]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 dark:bg-[#222222] text-[#121417] dark:text-white font-mono text-[11px] font-bold border border-slate-200 dark:border-[#303030]">
                      Loop {exp.numberLabel}
                    </span>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded border text-[11px] font-display font-bold ${verdictBadge}`}>
                      {exp.isSelected ? <Award className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      {exp.verdict}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded border border-slate-200 dark:border-[#2E2E2E] bg-slate-50 dark:bg-[#1C1C1C] text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1]">
                      {exp.driveType}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded border text-[11px] font-semibold ${difficultyBadgeStyle(exp.difficulty)}`}>
                      {exp.difficulty}
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded border border-slate-200 dark:border-[#2E2E2E] bg-slate-50 dark:bg-[#1C1C1C] text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                      {exp.cycle}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleLoop(exp.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 dark:border-[#2E2E2E] bg-slate-50 dark:bg-[#1C1C1C] text-[11px] font-bold text-[#334155] dark:text-[#D4D4D8] hover:border-[#FD4A32] cursor-pointer"
                  >
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    <span>{isOpen ? 'Collapse' : 'Expand Stages'}</span>
                  </button>
                </div>

                <h3 className="font-display text-base sm:text-lg font-extrabold text-[#121417] dark:text-white leading-snug">
                  {exp.trackLabel}
                </h3>

                <div className="rounded-lg bg-slate-50 dark:bg-[#191919] border border-slate-200/80 dark:border-[#282828] px-3.5 py-2.5 text-xs sm:text-[13.5px] text-[#334155] dark:text-[#D4D4D8] leading-relaxed">
                  <ContentRenderer
                    content={`<p>${exp.overviewHtml}</p>`}
                    className="prose-p:my-0 prose-p:leading-relaxed text-xs sm:text-[13.5px]"
                  />
                </div>
              </div>

              {/* Stage-by-Stage Timeline & Takeaways */}
              {isOpen && (
                <div className="p-4 sm:p-6 bg-slate-50/50 dark:bg-[#101010] space-y-5">
                  <div className="relative pl-6 sm:pl-7 space-y-4 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200 dark:before:bg-[#2A2A2A]">
                    {exp.rounds.map((stage) => (
                      <div key={stage.stageNumber} className="relative">
                        {/* Timeline Step Marker */}
                        <span className="absolute -left-6 sm:-left-7 top-3 w-6 h-6 rounded-full bg-[#121417] dark:bg-white text-white dark:text-[#121417] font-mono text-[11px] font-extrabold flex items-center justify-center ring-4 ring-slate-50 dark:ring-[#101010]">
                          {stage.stageNumber}
                        </span>

                        <div className="rounded-xl border border-slate-200 dark:border-[#262626] bg-white dark:bg-[#161616] p-4 space-y-2.5 shadow-2xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display text-sm sm:text-[15px] font-extrabold text-[#121417] dark:text-white">
                              {stage.title}
                            </h4>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 dark:bg-[#222222] text-[11px] font-mono font-semibold text-[#475569] dark:text-[#CBD5E1] border border-slate-200 dark:border-[#303030]">
                              <Clock className="w-3 h-3 text-[#FD4A32]" />
                              {stage.duration}
                            </span>
                          </div>

                          <div className="text-xs sm:text-[13.5px] text-[#334155] dark:text-[#D4D4D8] leading-relaxed">
                            <ContentRenderer
                              content={`<p>${stage.summaryHtml}</p>`}
                              className="prose-p:my-0 prose-p:leading-relaxed text-xs sm:text-[13.5px]"
                            />
                          </div>

                          {stage.problemsHtml.length > 0 && (
                            <div className="pt-1.5 space-y-1.5">
                              <p className="text-[11px] font-display font-bold uppercase tracking-wider text-[#64748B] dark:text-[#8E95A2]">
                                Problems &amp; Topics Encountered
                              </p>
                              <ul className="space-y-1.5">
                                {stage.problemsHtml.map((probHtml, pIdx) => (
                                  <li
                                    key={pIdx}
                                    className="flex items-start gap-2 rounded-lg bg-slate-50 dark:bg-[#1D1D1D] border border-slate-200/70 dark:border-[#2A2A2A] px-3 py-2 text-xs sm:text-[13px] text-[#1E293B] dark:text-[#E4E4E7]"
                                  >
                                    <Terminal className="w-3.5 h-3.5 text-[#FD4A32] shrink-0 mt-0.5" />
                                    <div className="min-w-0 flex-1 leading-relaxed">
                                      <ContentRenderer
                                        content={`<span>${probHtml}</span>`}
                                        className="prose-p:my-0 prose-p:inline text-xs sm:text-[13px]"
                                      />
                                    </div>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
