import { parsePaperQuestions } from '../../../frontend/src/utils/paperQuestionParser.ts';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const VALID_DIFFICULTIES = new Set(['Medium', 'Medium-Hard', 'Hard']);
const FORBIDDEN_HEADING_RE = /<h[1-3][^>]*>\s*(?:Q\d+|Question\s*\d+)[\.:\s\-]/i;
const FORBIDDEN_PATTERNS = [
  { name: 'question-block class', re: /question-block/i },
  { name: 'test-case-box', re: /test-case-box/i },
  { name: 'Q/Question prefix heading', re: FORBIDDEN_HEADING_RE },
  { name: 'outbound HTML anchor link', re: /<a\s+href/i },
  { name: 'raw external URL', re: /https?:\/\//i },
];

export function buildInterviewQaHtml(companyName, qaList) {
  const safeName = escapeHtml(companyName);
  const mediumCount = qaList.filter((q) => q.difficulty === 'Medium').length;
  const medHardCount = qaList.filter((q) => q.difficulty === 'Medium-Hard').length;
  const hardCount = qaList.filter((q) => q.difficulty === 'Hard').length;

  const summaryBanner = [
    `<div class="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5 mb-6">`,
    `<h2>${safeName} — Curated Interview Questions &amp; Model Answers</h2>`,
    `<p><strong>Difficulty Profile:</strong> ${qaList.length} scenario-framed technical &amp; engineering probes (${mediumCount} Medium · ${medHardCount} Medium-Hard · ${hardCount} Hard) modeled on recent ${safeName} hiring loops across DSA, core runtime/database internals, design tradeoffs, and behavioral judgment.</p>`,
    `<p><em>Prep Guide:</em> Read the prompt and edge constraints first, outline your brute-to-optimal reasoning out loud before checking the Model Answer, then pressure-test your solution against the Senior Interviewer Follow-up Probe.</p>`,
    `</div>`,
  ].join('');

  const cards = qaList.map((item, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const badgeColor =
      item.difficulty === 'Hard'
        ? 'bg-rose-500/15 text-rose-400 border-rose-500/30'
        : item.difficulty === 'Medium-Hard'
          ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
          : 'bg-sky-500/15 text-sky-400 border-sky-500/30';

    return [
      `<section class="interview-qa-entry rounded-2xl border border-slate-700/60 bg-slate-900/40 p-5 mb-5">`,
      `<div class="flex flex-wrap items-center gap-2 mb-2">`,
      `<span class="inline-block rounded-md border px-2 py-0.5 text-xs font-semibold ${badgeColor}">${escapeHtml(item.difficulty)}</span>`,
      `<span class="inline-block rounded-md border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-xs font-medium text-slate-300">${escapeHtml(item.topic)}</span>`,
      `</div>`,
      `<h3>Prompt ${num}: ${escapeHtml(item.title)}</h3>`,
      `<p><strong>Interviewer Prompt:</strong> ${escapeHtml(item.prompt)}</p>`,
      `<p><strong>Why ${safeName} Interviewers Ask This:</strong> ${escapeHtml(item.whyAsked)}</p>`,
      `<div class="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 my-3">`,
      `<p><strong>Model Answer &amp; Engineering Depth</strong></p>`,
      item.answerHtml,
      `</div>`,
      `<p><strong>Follow-Up Probe:</strong> ${escapeHtml(item.followUp)}</p>`,
      `</section>`,
    ].join('\n');
  });

  return [summaryBanner, ...cards].join('\n\n');
}

export function buildInterviewExperiencesHtml(companyName, expList) {
  const safeName = escapeHtml(companyName);

  const header = [
    `<div class="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 mb-6">`,
    `<h2>${safeName} — Grounded Interview Experiences &amp; Loop Transcripts</h2>`,
    `<p><strong>Structured Hiring Loop Field Reports (${expList.length} Tracks):</strong> Synthesized from verified ${safeName} campus, hackathon/challenge, and off-campus selection reports. Every loop captures exact platform timings, round-by-round problem styles, follow-up twists, and tactical lessons without synthetic filler personas.</p>`,
    `</div>`,
  ].join('');

  const reports = expList.map((exp, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const verdictBadge = exp.verdict.toLowerCase().includes('reject')
      ? 'bg-rose-500/15 text-rose-400 border-rose-500/30'
      : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';

    const roundItems = exp.rounds
      .map((r, rIdx) => {
        const qs = r.actualQuestions.map((q) => `<li>${escapeHtml(q)}</li>`).join('');
        return [
          `<div class="rounded-xl border border-slate-700/50 bg-slate-900/50 p-4 mb-3">`,
          `<h4>Stage ${rIdx + 1}: ${escapeHtml(r.name)} (${escapeHtml(r.duration)})</h4>`,
          `<p>${escapeHtml(r.summary)}</p>`,
          `<p><strong>Problems &amp; Topics Encountered:</strong></p>`,
          `<ul>${qs}</ul>`,
          `</div>`,
        ].join('');
      })
      .join('\n');

    const takeawayLis = exp.takeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join('');

    return [
      `<section class="experience-loop-entry rounded-2xl border border-slate-700/60 bg-slate-900/40 p-5 mb-6">`,
      `<div class="flex flex-wrap items-center gap-2 mb-2">`,
      `<span class="inline-block rounded-md border px-2 py-0.5 text-xs font-semibold ${verdictBadge}">${escapeHtml(exp.verdict)}</span>`,
      `<span class="inline-block rounded-md border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-xs font-medium text-slate-300">${escapeHtml(exp.driveType)}</span>`,
      `<span class="inline-block rounded-md border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-xs font-medium text-slate-300">Difficulty: ${escapeHtml(exp.difficulty)}</span>`,
      `<span class="inline-block rounded-md border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-xs font-medium text-slate-300">${escapeHtml(exp.cycle)}</span>`,
      `</div>`,
      `<h3>Loop Report ${num} — ${escapeHtml(exp.trackLabel)}</h3>`,
      `<p><strong>Loop Context &amp; Screening Bar:</strong> ${escapeHtml(exp.overview)}</p>`,
      roundItems,
      `<div class="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 mt-3">`,
      `<p><strong>Key Tactical Takeaways</strong></p>`,
      `<ul>${takeawayLis}</ul>`,
      `</div>`,
      `</section>`,
    ].join('\n');
  });

  return [header, ...reports].join('\n\n');
}

export function validateCompanyPack(slug, companyName, pack) {
  const errors = [];
  if (!pack || !Array.isArray(pack.qa) || !Array.isArray(pack.experiences)) {
    return [`${slug}: missing qa or experiences array`];
  }
  if (pack.qa.length < 10) errors.push(`${slug}: expected >= 10 qa, got ${pack.qa.length}`);
  if (pack.experiences.length < 3) errors.push(`${slug}: expected >= 3 experiences, got ${pack.experiences.length}`);

  const seenTitles = new Set();
  for (const [i, q] of pack.qa.entries()) {
    if (!VALID_DIFFICULTIES.has(q.difficulty)) {
      errors.push(`${slug} qa[${i}]: invalid difficulty "${q.difficulty}"`);
    }
    if (!q.title || q.title.length < 10) errors.push(`${slug} qa[${i}]: title too short`);
    if (/^(?:Q\d+|Question\s*\d+)/i.test(q.title || '')) {
      errors.push(`${slug} qa[${i}]: title must not start with Q/Question prefix: "${q.title}"`);
    }
    const normTitle = (q.title || '').toLowerCase().trim();
    if (seenTitles.has(normTitle)) errors.push(`${slug} qa[${i}]: duplicate title "${q.title}"`);
    seenTitles.add(normTitle);
    if (!q.prompt || q.prompt.length < 40) errors.push(`${slug} qa[${i}]: prompt too shallow`);
    if (!q.whyAsked || q.whyAsked.length < 20) errors.push(`${slug} qa[${i}]: whyAsked missing/short`);
    if (!q.answerHtml || q.answerHtml.length < 120) errors.push(`${slug} qa[${i}]: answerHtml too shallow`);
    if (!q.followUp || q.followUp.length < 20) errors.push(`${slug} qa[${i}]: followUp missing/short`);
  }

  for (const [i, e] of pack.experiences.entries()) {
    if (!e.trackLabel || !e.verdict || !e.overview) errors.push(`${slug} exp[${i}]: missing metadata`);
    if (!Array.isArray(e.rounds) || e.rounds.length < 3) {
      errors.push(`${slug} exp[${i}]: expected >= 3 rounds, got ${e.rounds?.length}`);
    } else {
      for (const [ri, r] of e.rounds.entries()) {
        if (!r.name || !r.summary || !Array.isArray(r.actualQuestions) || r.actualQuestions.length < 1) {
          errors.push(`${slug} exp[${i}].rounds[${ri}]: incomplete round details`);
        }
      }
    }
    if (!Array.isArray(e.takeaways) || e.takeaways.length < 2) {
      errors.push(`${slug} exp[${i}]: expected >= 2 takeaways`);
    }
  }

  const qaHtml = buildInterviewQaHtml(companyName, pack.qa);
  const expHtml = buildInterviewExperiencesHtml(companyName, pack.experiences);

  for (const [label, html] of [['qaHtml', qaHtml], ['expHtml', expHtml]]) {
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.re.test(html)) {
        errors.push(`${slug} ${label}: matched forbidden pattern "${rule.name}"`);
      }
    }
    const accidentallyParsed = parsePaperQuestions(html);
    if (accidentallyParsed.length > 0) {
      errors.push(`${slug} ${label}: parsePaperQuestions parsed ${accidentallyParsed.length} coding questions (expected 0!)`);
    }
  }

  return errors;
}
