import { parsePaperQuestions } from '../../../frontend/src/utils/paperQuestionParser.ts';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTextWithInlineCode(str = '') {
  const escaped = escapeHtml(str);
  return escaped
    .split(/(`[^`\n]+?`)/g)
    .map((part) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
        return `<code>${part.slice(1, -1)}</code>`;
      }
      return part.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
    })
    .join('');
}

function convertBackticksInHtml(html = '') {
  const parts = String(html).split(/(<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<[^>]+>)/gi);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) return part;
      return part.replace(/`([^`\n]+?)`/g, '<code>$1</code>');
    })
    .join('');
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
    `<div class="interview-qa-banner rounded-xl border border-slate-200 dark:border-[#242424] bg-[#F8F9FA] dark:bg-[#141414] p-5 mb-6">`,
    `<h2>${safeName} — Curated Interview Questions &amp; Model Answers</h2>`,
    `<p><strong>Difficulty Profile:</strong> ${qaList.length} company-calibrated engineering probes (${mediumCount} Medium · ${medHardCount} Medium-Hard · ${hardCount} Hard) tailored to ${safeName}'s actual interview loops across HLD/LLD system design, networking &amp; protocol internals, deep runtime/database subject mastery, and hard algorithmic approach breakdowns.</p>`,
    `<p><em>Prep Guide:</em> Read the scenario constraints and framing first, articulate your architecture tradeoffs or step-by-step mathematical/algorithmic invariant before opening the Model Answer, then pressure-test your thinking against the Senior Interviewer Follow-up Probe.</p>`,
    `</div>`,
  ].join('');

  const cards = qaList.map((item, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const badgeColor =
      item.difficulty === 'Hard'
        ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30'
        : item.difficulty === 'Medium-Hard'
          ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30'
          : 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/30';

    return [
      `<div class="interview-qa-entry rounded-xl border border-slate-200 dark:border-[#242424] bg-white dark:bg-[#141414] p-5 mb-5">`,
      `<div class="interview-qa-meta flex flex-wrap items-center gap-2 mb-2">`,
      `<span class="inline-block rounded-md border px-2 py-0.5 text-xs font-semibold ${badgeColor}">${escapeHtml(item.difficulty)}</span>`,
      `<span class="inline-block rounded-md border border-slate-200 dark:border-[#2E2E2E] bg-slate-100 dark:bg-[#1C1C1C] px-2 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">${escapeHtml(item.topic)}</span>`,
      `</div>`,
      `<h3>Prompt ${num}: ${escapeHtml(item.title)}</h3>`,
      `<p><strong>Interviewer Prompt:</strong> ${formatTextWithInlineCode(item.prompt)}</p>`,
      `<p><strong>Why ${safeName} Interviewers Ask This:</strong> ${formatTextWithInlineCode(item.whyAsked)}</p>`,
      `<div class="interview-qa-answer rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 my-3">`,
      `<p><strong>Model Answer &amp; Engineering Depth</strong></p>`,
      convertBackticksInHtml(item.answerHtml),
      `</div>`,
      `<p><strong>Follow-Up Probe:</strong> ${formatTextWithInlineCode(item.followUp)}</p>`,
      `</div>`,
    ].join('\n');
  });

  return [summaryBanner, ...cards].join('\n\n');
}

export function buildInterviewExperiencesHtml(companyName, expList, prepBlueprint = null) {
  const safeName = escapeHtml(companyName);

  const header = [
    `<div class="experience-loop-banner rounded-xl border border-slate-200 dark:border-[#242424] bg-[#F8FAFC] dark:bg-[#141414] p-5 mb-6">`,
    `<h2>${safeName} — Grounded Interview Experiences &amp; Loop Transcripts</h2>`,
    `<p><strong>Structured Hiring Loop Field Reports (${expList.length} Tracks):</strong> Synthesized from verified ${safeName} campus, hackathon/challenge, and off-campus selection reports. Every loop captures exact platform timings, round-by-round problem styles, and follow-up twists without synthetic filler personas.</p>`,
    `</div>`,
  ].join('');

  const blueprintBlock = prepBlueprint
    ? [
        `<div class="experience-prep-blueprint rounded-xl border border-amber-500/25 bg-amber-500/5 p-5 mb-6">`,
        `<p><strong>Key Takeaways — Tech Stack &amp; Interview Depth Blueprint</strong></p>`,
        `<ul>${[
          `<li>${formatTextWithInlineCode(`**Recommended Tech Stack & Platforms:** ${prepBlueprint.techStack}`)}</li>`,
          `<li>${formatTextWithInlineCode(`**Coding Rounds & DSA Depth Required:** ${prepBlueprint.codingDepth}`)}</li>`,
          `<li>${formatTextWithInlineCode(`**Interview Core CS & System Design Depth:** ${prepBlueprint.interviewDepth}`)}</li>`,
          `<li>${formatTextWithInlineCode(`**Real Round Eliminators & Traps:** ${prepBlueprint.eliminators}`)}</li>`,
          `<li>${formatTextWithInlineCode(`**Pre-Interview Preparation Checklist:** ${prepBlueprint.checklist}`)}</li>`,
        ].join('')}</ul>`,
        `</div>`,
      ].join('')
    : '';

  const reports = expList.map((exp, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const verdictBadge = exp.verdict.toLowerCase().includes('reject')
      ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30'
      : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30';

    const roundItems = exp.rounds
      .map((r, rIdx) => {
        const qs = r.actualQuestions.map((q) => `<li>${formatTextWithInlineCode(q)}</li>`).join('');
        return [
          `<div class="experience-stage-item rounded-xl border border-slate-200 dark:border-[#2A2A2A] bg-slate-50 dark:bg-[#191919] p-4 mb-3">`,
          `<h4>Stage ${rIdx + 1}: ${escapeHtml(r.name)} (${escapeHtml(r.duration)})</h4>`,
          `<p>${formatTextWithInlineCode(r.summary)}</p>`,
          `<p><strong>Problems &amp; Topics Encountered:</strong></p>`,
          `<ul>${qs}</ul>`,
          `</div>`,
        ].join('');
      })
      .join('\n');

    return [
      `<div class="experience-loop-entry rounded-xl border border-slate-200 dark:border-[#242424] bg-white dark:bg-[#141414] p-5 mb-6">`,
      `<div class="experience-loop-meta flex flex-wrap items-center gap-2 mb-2">`,
      `<span class="inline-block rounded-md border px-2 py-0.5 text-xs font-semibold ${verdictBadge}">${escapeHtml(exp.verdict)}</span>`,
      `<span class="inline-block rounded-md border border-slate-200 dark:border-[#2E2E2E] bg-slate-100 dark:bg-[#1C1C1C] px-2 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">${escapeHtml(exp.driveType)}</span>`,
      `<span class="inline-block rounded-md border border-slate-200 dark:border-[#2E2E2E] bg-slate-100 dark:bg-[#1C1C1C] px-2 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">Difficulty: ${escapeHtml(exp.difficulty)}</span>`,
      `<span class="inline-block rounded-md border border-slate-200 dark:border-[#2E2E2E] bg-slate-100 dark:bg-[#1C1C1C] px-2 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">${escapeHtml(exp.cycle)}</span>`,
      `</div>`,
      `<h3>Loop Report ${num} — ${escapeHtml(exp.trackLabel)}</h3>`,
      `<p><strong>Loop Context &amp; Screening Bar:</strong> ${formatTextWithInlineCode(exp.overview)}</p>`,
      roundItems,
      `</div>`,
    ].join('\n');
  });

  return [header, ...(blueprintBlock ? [blueprintBlock] : []), ...reports].join('\n\n');
}

const PRODUCT_FAANG_SAAS = new Set([
  'google', 'amazon', 'microsoft', 'adobe', 'atlassian', 'oracle', 'salesforce', 'servicenow',
  'sap-labs', 'freshworks', 'flipkart', 'uber', 'phonepe', 'razorpay', 'swiggy', 'walmart', 'zoho',
]);
const FINANCE_QUANT = new Set(['goldman-sachs', 'jpmorgan-chase', 'morgan-stanley', 'de-shaw', 'paypal']);
const SERVICE_CONSULTING = new Set([
  'tcs', 'infosys', 'wipro', 'hcltech', 'capgemini', 'tech-mahindra', 'ltimindtree', 'hexaware',
  'mphasis', 'cognizant', 'accenture', 'deloitte', 'ey', 'kpmg', 'pwc', 'ibm',
  'epam-systems', 'publicis-sapient', 'persistent-systems', 'virtusa',
]);

export function validateCompanyPack(slug, companyName, pack) {
  const errors = [];
  if (!pack || !Array.isArray(pack.qa) || !Array.isArray(pack.experiences)) {
    return [`${slug}: missing qa or experiences array`];
  }
  if (pack.qa.length < 12) errors.push(`${slug}: expected >= 12 qa, got ${pack.qa.length}`);
  if (pack.experiences.length < 3) errors.push(`${slug}: expected >= 3 experiences, got ${pack.experiences.length}`);

  const seenTitles = new Set();
  for (const [i, q] of pack.qa.entries()) {
    if (!VALID_DIFFICULTIES.has(q.difficulty)) {
      errors.push(`${slug} qa[${i}]: invalid difficulty "${q.difficulty}"`);
    }
    if (!q.topic || q.topic.length < 4) errors.push(`${slug} qa[${i}]: topic missing`);
    if (!q.title || q.title.length < 10) errors.push(`${slug} qa[${i}]: title too short`);
    if (/^(?:Q\d+|Question\s*\d+)/i.test(q.title || '')) {
      errors.push(`${slug} qa[${i}]: title must not start with Q/Question prefix: "${q.title}"`);
    }
    const normTitle = (q.title || '').toLowerCase().trim();
    if (seenTitles.has(normTitle)) errors.push(`${slug} qa[${i}]: duplicate title "${q.title}"`);
    seenTitles.add(normTitle);
    if (!q.prompt || q.prompt.length < 60) errors.push(`${slug} qa[${i}]: prompt too shallow`);
    if (!q.whyAsked || q.whyAsked.length < 25) errors.push(`${slug} qa[${i}]: whyAsked missing/short`);
    if (!q.answerHtml || q.answerHtml.length < 180) errors.push(`${slug} qa[${i}]: answerHtml too shallow`);
    if (!q.followUp || q.followUp.length < 25) errors.push(`${slug} qa[${i}]: followUp missing/short`);
  }

  // Archetype topic-mix verification
  const sysNetCount = pack.qa.filter((q) =>
    /system|hld|lld|design|network|distributed|concurren|ledger|latency|protocol|architecture|machine coding|infra/i.test(q.topic || '')
  ).length;
  const codingApproachCount = pack.qa.filter((q) =>
    /dsa|algorithm|approach|problem solving|\bcoding\b/i.test(q.topic || '') &&
    !/machine coding/i.test(q.topic || '')
  ).length;
  const hardCount = pack.qa.filter((q) => q.difficulty === 'Hard').length;

  if (PRODUCT_FAANG_SAAS.has(slug)) {
    if (sysNetCount < 5) {
      errors.push(`${slug}: Product/FAANG/SaaS pack requires >= 5 System Design / HLD / LLD / Networking items (got ${sysNetCount})`);
    }
    if (codingApproachCount > 4) {
      errors.push(`${slug}: Product/FAANG/SaaS pack has too many coding/algo items (${codingApproachCount} > 4) — prioritize System Design, Networking & Hard Algo Approach`);
    }
    if (hardCount < 2) {
      errors.push(`${slug}: Product/FAANG/SaaS pack requires >= 2 Hard items (got ${hardCount})`);
    }
  } else if (FINANCE_QUANT.has(slug)) {
    if (sysNetCount < 4) {
      errors.push(`${slug}: Finance/Quant pack requires >= 4 Low-Latency/Ledger/System/Network items (got ${sysNetCount})`);
    }
    if (codingApproachCount > 4) {
      errors.push(`${slug}: Finance/Quant pack has too many coding items (${codingApproachCount} > 4)`);
    }
    if (hardCount < 2) {
      errors.push(`${slug}: Finance/Quant pack requires >= 2 Hard items (got ${hardCount})`);
    }
  } else if (SERVICE_CONSULTING.has(slug)) {
    if (codingApproachCount > 4) {
      errors.push(`${slug}: Service/Consulting pack has too many coding items (${codingApproachCount} > 4) — prioritize deep subject internals (OOP/JVM/SQL/OS/CN/Web/Security)`);
    }
    if (pack.qa.length - codingApproachCount < 8) {
      errors.push(`${slug}: Service/Consulting pack requires >= 8 deep Core CS / DB / Networking / Design / Judgment items`);
    }
  } else if (slug === 'cisco') {
    const netCount = pack.qa.filter((q) => /network|routing|tcp|bgp|packet|tls|dns|subnet/i.test(`${q.topic} ${q.title}`)).length;
    if (netCount < 4) errors.push(`${slug}: Cisco requires >= 4 networking protocol items (got ${netCount})`);
  } else if (slug === 'mu-sigma') {
    const analyticCount = pack.qa.filter((q) => /guesstimate|case|probability|bayes|experiment|decision|sql|analytic/i.test(`${q.topic} ${q.title}`)).length;
    if (analyticCount < 6) errors.push(`${slug}: Mu Sigma requires >= 6 Decision Science / Case / Guesstimate / Probability items (got ${analyticCount})`);
  }

  if (!pack.prepBlueprint || typeof pack.prepBlueprint !== 'object') {
    errors.push(`${slug}: missing company-level prepBlueprint object`);
  } else {
    for (const key of ['techStack', 'codingDepth', 'interviewDepth', 'eliminators', 'checklist']) {
      const val = String(pack.prepBlueprint[key] || '');
      if (val.length < 60) {
        errors.push(`${slug}.prepBlueprint.${key}: missing or too shallow (< 60 chars)`);
      }
    }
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
  }

  const qaHtml = buildInterviewQaHtml(companyName, pack.qa);
  const expHtml = buildInterviewExperiencesHtml(companyName, pack.experiences, pack.prepBlueprint);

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
