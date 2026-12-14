export interface ParsedInterviewQa {
  id: string;
  index: number;
  numberLabel: string;
  difficulty: 'Medium' | 'Medium-Hard' | 'Hard';
  topic: string;
  title: string;
  promptHtml: string;
  whyAskedHtml: string;
  answerHtml: string;
  followUpHtml: string;
}

export interface ParsedInterviewStage {
  stageNumber: number;
  title: string;
  duration: string;
  summaryHtml: string;
  problemsHtml: string[];
}

export interface ParsedInterviewExperience {
  id: string;
  index: number;
  numberLabel: string;
  verdict: string;
  isSelected: boolean;
  driveType: string;
  difficulty: string;
  cycle: string;
  trackLabel: string;
  overviewHtml: string;
  rounds: ParsedInterviewStage[];
  takeawaysHtml: string[];
}

export type ParsedInterviewGuide =
  | {
      kind: 'qa';
      title: string;
      introHtml: string;
      counts: { total: number; medium: number; mediumHard: number; hard: number };
      topics: string[];
      items: ParsedInterviewQa[];
    }
  | {
      kind: 'experiences';
      title: string;
      introHtml: string;
      blueprintHtml?: string[];
      counts: { total: number; selected: number; rejected: number };
      items: ParsedInterviewExperience[];
    };

function decodeBasicEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function stripTags(html: string): string {
  return decodeBasicEntities(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

export function normalizeInlineCodeBackticks(html: string): string {
  if (!html || !html.includes('`')) return html;
  const parts = html.split(/(<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<[^>]+>)/gi);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) return part;
      return part.replace(/`([^`\n]+?)`/g, '<code>$1</code>');
    })
    .join('');
}

function extractListItems(ulInnerHtml: string): string[] {
  return [...ulInnerHtml.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((m) => normalizeInlineCodeBackticks(m[1].trim()))
    .filter(Boolean);
}

function normalizeDifficulty(raw: string): 'Medium' | 'Medium-Hard' | 'Hard' {
  const v = raw.trim().toLowerCase();
  if (v === 'hard') return 'Hard';
  if (v.includes('medium') && v.includes('hard')) return 'Medium-Hard';
  return 'Medium';
}

export function parseInterviewGuide(rawContent?: string): ParsedInterviewGuide | null {
  if (!rawContent || typeof rawContent !== 'string') return null;

  if (rawContent.includes('interview-qa-entry')) {
    const firstIdx = rawContent.search(/<(?:section|div)[^>]*class="[^"]*interview-qa-entry[^"]*"/i);
    const bannerRaw = firstIdx > 0 ? rawContent.slice(0, firstIdx) : '';
    const titleMatch = bannerRaw.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    const introParagraphs = [...bannerRaw.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => `<p>${normalizeInlineCodeBackticks(m[1])}</p>`);

    const blocks = rawContent
      .slice(Math.max(0, firstIdx))
      .split(/(?=<(?:section|div)[^>]*class="[^"]*interview-qa-entry[^"]*")/gi)
      .filter((b) => b.includes('interview-qa-entry'));

    const items: ParsedInterviewQa[] = [];

    blocks.forEach((block, i) => {
      const spans = [...block.matchAll(/<span[^>]*>([\s\S]*?)<\/span>/gi)].map((m) => stripTags(m[1]));
      const difficulty = normalizeDifficulty(spans[0] || 'Medium-Hard');
      const topic = spans[1] || 'Technical Engineering';

      const h3Match = block.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
      const rawH3 = h3Match ? stripTags(h3Match[1]) : `Prompt ${String(i + 1).padStart(2, '0')}`;
      const numMatch = rawH3.match(/^Prompt\s*(\d+)\s*:\s*([\s\S]*)$/i);
      const numberLabel = numMatch ? numMatch[1].padStart(2, '0') : String(i + 1).padStart(2, '0');
      const title = numMatch ? numMatch[2].trim() : rawH3;

      const promptMatch = block.match(/<p[^>]*>\s*<strong>Interviewer Prompt:<\/strong>\s*([\s\S]*?)<\/p>/i);
      const whyMatch = block.match(/<p[^>]*>\s*<strong>Why\s+[\s\S]*?\s+Interviewers Ask This:<\/strong>\s*([\s\S]*?)<\/p>/i);
      const followUpMatch = block.match(/<p[^>]*>\s*<strong>Follow-Up Probe:<\/strong>\s*([\s\S]*?)<\/p>/i);

      const answerBlockMatch = block.match(
        /<div[^>]*class="[^"]*(?:interview-qa-answer|border-emerald-500\/20)[^"]*"[^>]*>\s*<p[^>]*>\s*<strong>Model Answer[\s\S]*?<\/strong>\s*<\/p>\s*([\s\S]*?)\s*<\/div>\s*<p[^>]*>\s*<strong>Follow-Up Probe:/i
      );

      if (!promptMatch || !answerBlockMatch) return;

      items.push({
        id: `qa-${numberLabel}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}`,
        index: i,
        numberLabel,
        difficulty,
        topic,
        title,
        promptHtml: normalizeInlineCodeBackticks(promptMatch[1].trim()),
        whyAskedHtml: normalizeInlineCodeBackticks((whyMatch?.[1] || '').trim()),
        answerHtml: normalizeInlineCodeBackticks(answerBlockMatch[1].trim()),
        followUpHtml: normalizeInlineCodeBackticks((followUpMatch?.[1] || '').trim()),
      });
    });

    if (items.length === 0) return null;

    const topics = Array.from(new Set(items.map((it) => it.topic)));
    return {
      kind: 'qa',
      title: titleMatch ? stripTags(titleMatch[1]) : 'Curated Interview Questions & Model Answers',
      introHtml: introParagraphs.join(''),
      counts: {
        total: items.length,
        medium: items.filter((q) => q.difficulty === 'Medium').length,
        mediumHard: items.filter((q) => q.difficulty === 'Medium-Hard').length,
        hard: items.filter((q) => q.difficulty === 'Hard').length,
      },
      topics,
      items,
    };
  }

  if (rawContent.includes('experience-loop-entry')) {
    const firstIdx = rawContent.search(/<(?:section|div)[^>]*class="[^"]*experience-loop-entry[^"]*"/i);
    const bannerRaw = firstIdx > 0 ? rawContent.slice(0, firstIdx) : '';
    const bpSplitIdx = bannerRaw.search(/<div[^>]*class="[^"]*experience-prep-blueprint[^"]*"/i);
    const headerOnlyRaw = bpSplitIdx >= 0 ? bannerRaw.slice(0, bpSplitIdx) : bannerRaw;
    const blueprintRaw = bpSplitIdx >= 0 ? bannerRaw.slice(bpSplitIdx) : '';
    const bpUlMatch = blueprintRaw.match(/<ul[^>]*>([\s\S]*?)<\/ul>/i);
    const blueprintHtml = bpUlMatch ? extractListItems(bpUlMatch[1]) : [];

    const titleMatch = headerOnlyRaw.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    const introParagraphs = [...headerOnlyRaw.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => `<p>${normalizeInlineCodeBackticks(m[1])}</p>`);

    const blocks = rawContent
      .slice(Math.max(0, firstIdx))
      .split(/(?=<(?:section|div)[^>]*class="[^"]*experience-loop-entry[^"]*")/gi)
      .filter((b) => b.includes('experience-loop-entry'));

    const items: ParsedInterviewExperience[] = [];

    blocks.forEach((block, i) => {
      const spans = [...block.matchAll(/<span[^>]*>([\s\S]*?)<\/span>/gi)].map((m) => stripTags(m[1]));
      const verdict = spans[0] || 'Offer Extended';
      const driveType = spans[1] || 'On-Campus';
      const rawDiff = spans[2] || 'Difficulty: Medium-Hard';
      const difficulty = rawDiff.replace(/^Difficulty:\s*/i, '').trim();
      const cycle = (spans[3] || '').replace(/\b202[0-9](?:[–\-]202[0-9])?\s*/g, '').trim();

      const h3Match = block.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
      const rawH3 = h3Match ? stripTags(h3Match[1]) : `Loop Report ${String(i + 1).padStart(2, '0')}`;
      const numMatch = rawH3.match(/^Loop Report\s*(\d+)\s*[—–\-]\s*([\s\S]*)$/i);
      const numberLabel = numMatch ? numMatch[1].padStart(2, '0') : String(i + 1).padStart(2, '0');
      const trackLabel = numMatch ? numMatch[2].trim() : rawH3;

      const overviewMatch = block.match(/<p[^>]*>\s*<strong>Loop Context[^<]*<\/strong>\s*([\s\S]*?)<\/p>/i);

      const stageBlocks = block
        .split(/(?=<div[^>]*class="[^"]*(?:experience-stage-item|border-slate-700\/50)[^"]*">)/gi)
        .filter((s) => s.includes('<h4>Stage') || s.includes('experience-stage-item'));

      const rounds: ParsedInterviewStage[] = [];
      stageBlocks.forEach((sb, rIdx) => {
        const h4Match = sb.match(/<h4[^>]*>Stage\s*(\d+)\s*:\s*([\s\S]*?)<\/h4>/i);
        const rawStageHead = h4Match ? stripTags(h4Match[2]) : `Stage ${rIdx + 1}`;
        const durMatch = rawStageHead.match(/^(.*)\(([^()]+)\)\s*$/);
        const title = durMatch ? durMatch[1].trim() : rawStageHead;
        const duration = durMatch ? durMatch[2].trim() : '45 mins';

        const summaryMatch = sb.match(/<\/h4>\s*<p[^>]*>([\s\S]*?)<\/p>/i);
        const ulMatch = sb.match(/<ul[^>]*>([\s\S]*?)<\/ul>/i);

        rounds.push({
          stageNumber: h4Match ? parseInt(h4Match[1], 10) : rIdx + 1,
          title,
          duration,
          summaryHtml: normalizeInlineCodeBackticks((summaryMatch?.[1] || '').trim()),
          problemsHtml: ulMatch ? extractListItems(ulMatch[1]) : [],
        });
      });

      const takeawaysBlock = block.match(
        /<div[^>]*class="[^"]*(?:experience-takeaways|border-amber-500\/20)[^"]*"[^>]*>[\s\S]*?<ul[^>]*>([\s\S]*?)<\/ul>/i
      );

      if (rounds.length === 0) return;

      const isSelected = !verdict.toLowerCase().includes('reject');
      items.push({
        id: `exp-${numberLabel}-${trackLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}`,
        index: i,
        numberLabel,
        verdict,
        isSelected,
        driveType,
        difficulty,
        cycle,
        trackLabel,
        overviewHtml: normalizeInlineCodeBackticks((overviewMatch?.[1] || '').trim()),
        rounds,
        takeawaysHtml: takeawaysBlock ? extractListItems(takeawaysBlock[1]) : [],
      });
    });

    if (items.length === 0) return null;

    return {
      kind: 'experiences',
      title: titleMatch ? stripTags(titleMatch[1]) : 'Grounded Interview Experiences & Loop Transcripts',
      introHtml: introParagraphs.join(''),
      blueprintHtml,
      counts: {
        total: items.length,
        selected: items.filter((e) => e.isSelected).length,
        rejected: items.filter((e) => !e.isSelected).length,
      },
      items,
    };
  }

  return null;
}
