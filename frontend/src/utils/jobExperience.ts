/**
 * Prepunite Fresher Experience Verification Engine.
 *
 * Strict Rule: Prepunite is strictly a FRESHER & EARLY-CAREER portal.
 * "Fresher" strictly means:
 * - 0 years of experience (college students, fresh graduates, interns)
 * - 1 year of experience (entry-level early-career professionals)
 *
 * ANY job requiring >= 2 years (2+, 3+, 5+ YOE) is strictly EXCLUDED.
 */

const HIGH_YOE_PATTERNS = [
  /\b([2-9]|\d{2,})\+?\s*(?:to|[-–—])?\s*\d*\s*(?:years?|yrs?)\s*(?:of\s+)?(?:non-internship|post-qualification|post-graduation|industry|professional|hands-on|full-time)?\s*(?:relevant\s+)?(?:software\s+development\s+|software\s+|engineering\s+)?(?:experience|exp)/i,
  /\b([2-9]|\d{2,})\+?\s*(?:to|[-–—])?\s*\d*\s*(?:years?|yrs?)\s*(?:in\s+a\s+similar\s+role|of\s+(?:relevant\s+)?experience|experience|exp|working\s+with|in\s+software|in\s+development)/i,
  /\b(?:minimum|at\s+least|min\.?)\s*([2-9]|\d{2,})\+?\s*(?:years?|yrs?)/i,
  /\b(?:typically\s+)?requires?\s*([2-9]|\d{2,})\+?\s*(?:to|[-–—])?\s*\d*\s*(?:years?|yrs?)/i,
  /\b([2-9]|\d{2,})\+?\s*(?:yoe|years\s+of\s+experience)/i,
  /\b(?:2|3|4|5|6|7|8|9|\d{2,})\s*(?:to|[-–—])\s*\d+\s*(?:years?|yrs?)\s*(?:of\s+)?(?:experience|exp)/i,
  /\bexperience\s*:\s*([2-9]|\d{2,})\+?\s*(?:to|[-–—])?\s*\d*\s*(?:years?|yrs?)/i,
  /\bexperience\s*:\s*\d+\s*(?:to|[-–—])\s*([2-9]|\d{2,})\s*(?:years?|yrs?)/i,
  /\b\d+\s*(?:to|[-–—])\s*([2-9]|\d{2,})\s*(?:years?|yrs?)\s*(?:of\s+)?(?:experience|exp)/i,
];

const SENIOR_TITLE_PATTERN =
  /\b(senior|sr\.|sr\b|lead|principal|architect|manager|director|vp|head|staff|specialist|sde[- ]?[2-5]|sde[- ]?(ii|iii|iv|v)|developer[- ]?[2-5]|engineer[- ]?[2-5]|l[2-5]|team\s+lead)\b/i;

const FRESHER_OVERRIDE_PATTERNS = [
  /\bintern(ship)?\b/i,
  /\btrainee\b/i,
  /\bgraduate\s+engineer\s+trainee\b/i,
  /\bget\b/i,
  /\bcampus\b/i,
  /\bentry[- ]level\b/i,
  /\bfresher\b/i,
  /\b0[- ]1\s*(?:years?|yrs?)\b/i,
  /\b0\s*(?:to|-)\s*1\s*(?:years?|yrs?)\b/i,
  /\b(?:0|zero)\s*(?:to|-)\s*1\s*(?:years?|yrs?)\b/i,
  /\bclass\s+of\s+202[4-7]\b/i,
  /\bbatch\s+of\s+202[4-7]\b/i,
  /\b202[4-7]\s+graduates?\b/i,
  /\buniversity\s+graduates?\b/i,
  /\bcollege\s+graduates?\b/i,
  /\bno\s+prior\s+experience\s+required\b/i,
  /\bfreshers\s+welcome\b/i,
];

export interface FresherCheckResult {
  isFresher: boolean; // Strictly true only for 0 or 1 year of experience
  minYears: number;
  maxYears: number;
  flagReason?: string;
}

/**
 * Parses title, description, and numeric fields to determine if a job strictly requires 0-1 YOE.
 */
export function verifyFresherEligibility(job: {
  title: string;
  description?: string | null;
  experience_min?: number | null;
  experience_max?: number | null;
}): FresherCheckResult {
  const title = (job.title || '').trim();
  const desc = (job.description || '').trim();

  // 1. Internships are ALWAYS genuine fresher (0 YOE)
  if (/\bintern(ship)?\b/i.test(title)) {
    return { isFresher: true, minYears: 0, maxYears: 0 };
  }

  // 1b. Finance / Investment Banking / Consulting: 'Associate' is an experienced tier (3-6 YOE)
  const isFinanceFirm = /\b(goldman\s+sachs|morgan\s+stanley|blackrock|jpmorgan|jp\s*morgan|mckinsey|bcg|bain)\b/i.test(title + ' ' + desc);
  if (isFinanceFirm && /\bassociate\b/i.test(title) && !/\b(analyst|trainee|intern)\b/i.test(title)) {
    return {
      isFresher: false,
      minYears: 3,
      maxYears: 5,
      flagReason: 'Finance/Banking Associate is an experienced role (3+ YOE)',
    };
  }

  // 2. Check numeric experience_min if explicitly set >= 2
  if (job.experience_min != null && job.experience_min >= 2) {
    return {
      isFresher: false,
      minYears: job.experience_min,
      maxYears: job.experience_max ?? job.experience_min,
      flagReason: `Database experience_min is ${job.experience_min}+ yrs`,
    };
  }

  // 3. Check Seniority in Title
  const titleSeniorMatch = title.match(SENIOR_TITLE_PATTERN);
  if (titleSeniorMatch) {
    return {
      isFresher: false,
      minYears: 3,
      maxYears: 5,
      flagReason: `Senior title detected: "${titleSeniorMatch[0]}"`,
    };
  }

  // 4. Check Description for high YOE requirements (2+, 3+, 5+ years)
  if (desc) {
    for (const pattern of HIGH_YOE_PATTERNS) {
      const match = desc.match(pattern);
      if (match) {
        // Double-check if overridden by an explicit freshers-welcome note
        const hasFresherOverride = FRESHER_OVERRIDE_PATTERNS.some((p) => p.test(desc));
        // If it specifically demands 2+ or more years of experience, do not allow boilerplate overrides
        if (!hasFresherOverride || /[2-9]\+|\d{2,}\+|\b[2-9]\s*(?:to|-)\s*\d+/i.test(match[0])) {
          const numMatch = match[0].match(/\d+/);
          const detectedYears = numMatch ? parseInt(numMatch[0], 10) : 3;
          return {
            isFresher: false,
            minYears: detectedYears,
            maxYears: detectedYears + 2,
            flagReason: `Requires ${match[0]}`,
          };
        }
      }
    }
  }

  // Role qualifies as genuine 0-1 YOE Fresher
  const minYears = job.experience_min ?? 0;
  const maxYears = job.experience_max != null && job.experience_max <= 1 ? job.experience_max : 1;
  return { isFresher: true, minYears, maxYears };
}

const PREMIER_COMPANIES = [
  'tower research',
  'jane street',
  'jump trading',
  'worldquant',
  'imc trading',
  'imc',
  'point72',
  'virtu financial',
  'flow traders',
  'de shaw',
  'databricks',
  'anthropic',
  'scale ai',
  'cognition ai',
  'cognition',
  'cohere',
  'brex',
  'roblox',
  'lyft',
  'stripe',
  'rubrik',
  'datadog',
  'nvidia',
  'google',
  'microsoft',
  'amazon',
  'apple',
  'meta',
  'netflix',
  'salesforce',
  'adobe',
  'cisco',
  'mastercard',
  'uber',
  'atlassian',
  'supabase',
  'cursor',
  'perplexity',
  'goldman sachs',
  'morgan stanley',
  'cred',
  'marvell',
];

const HIGH_CTC_MARKER_TAGS = new Set(['high ctc', 'premier ctc', 'standard ctc']);

/**
 * Strips internal High CTC / Standard CTC marker tags for clean tag input editing.
 */
export function stripHighCtcMarkerTags(tags?: string[] | null): string[] {
  if (!tags || !Array.isArray(tags)) return [];
  return tags.filter((t) => !HIGH_CTC_MARKER_TAGS.has((t || '').trim().toLowerCase()));
}

/**
 * Computes the updated tags array when an admin toggles High CTC on or off.
 * Supports overriding auto-detected companies/salaries cleanly via 'Standard CTC'.
 */
export function toggleHighCtcTags(
  tags: string[] | null | undefined,
  enable: boolean,
  jobContext?: { company_name?: string; stipend_or_salary?: string | null }
): string[] {
  const cleaned = stripHighCtcMarkerTags(tags);
  if (enable) {
    return [...cleaned, 'High CTC'];
  }
  // If auto-detection (company name / salary) would still classify this job as High CTC,
  // add an explicit 'Standard CTC' override tag so admin unmarking is respected.
  if (jobContext && isHighPayingOrPremierJob({ ...jobContext, tags: cleaned })) {
    return [...cleaned, 'Standard CTC'];
  }
  return cleaned;
}

/**
 * Determines whether a job belongs to high-CTC / premier-tier fresher hiring.
 */
export function isHighPayingOrPremierJob(
  job: { company_name?: string; stipend_or_salary?: string | null; tags?: string[] } | null | undefined
): boolean {
  if (!job) return false;

  const tagsLower = (job.tags || []).map((t) => (t || '').toLowerCase().trim());
  if (
    tagsLower.some(
      (t) =>
        t.includes('high ctc') ||
        t.includes('premier ctc')
    )
  ) {
    return true;
  }

  // Respect explicit admin override to unmark an auto-detected listing
  if (tagsLower.includes('standard ctc')) {
    return false;
  }

  if (
    tagsLower.some(
      (t) =>
        t.includes('hft') ||
        t.includes('quant') ||
        t.includes('frontier ai') ||
        t.includes('tier-1')
    )
  ) {
    return true;
  }

  const compNorm = (job.company_name || '').toLowerCase().trim();
  if (compNorm && PREMIER_COMPANIES.some((p) => compNorm.includes(p) || p.includes(compNorm))) {
    return true;
  }

  const sal = (job.stipend_or_salary || '').toLowerCase();
  if (sal.includes('$') || sal.includes('usd') || sal.includes('crore') || sal.includes('cr')) {
    return true;
  }
  const lpaMatch = sal.match(/(\d+(?:\.\d+)?)\s*(?:-|to)?\s*(\d+(?:\.\d+)?)?\s*lpa/);
  if (lpaMatch) {
    const val = parseFloat(lpaMatch[1]);
    if (val >= 18) return true;
  }

  return false;
}

/**
 * Returns a comparable numeric score (roughly annualized LPA equivalent) so
 * high-package roles rank ahead of generic "Competitive / Market standard" entries.
 */
export function getJobPackageScore(
  job: { company_name?: string; stipend_or_salary?: string | null; tags?: string[] } | null | undefined
): number {
  if (!job) return 0;
  const sal = (job.stipend_or_salary || '').toLowerCase().replace(/,/g, '');

  if (sal.includes('crore') || /\bcr\b/.test(sal)) return 100;
  if (sal.includes('$') || sal.includes('usd')) return 60;

  const lpaMatch = sal.match(/(\d+(?:\.\d+)?)\s*(?:-|to|–)?\s*(\d+(?:\.\d+)?)?\s*lpa/);
  if (lpaMatch) {
    const low = parseFloat(lpaMatch[1]);
    const high = lpaMatch[2] ? parseFloat(lpaMatch[2]) : low;
    return Math.max(low, high);
  }

  // Monthly stipend in lakhs (e.g. "1.2L/month", "1L/mo")
  const lakhMonthMatch = sal.match(/(\d+(?:\.\d+)?)\s*(?:l|lac|lakh)\s*(?:\/|\s*per\s*)?\s*(?:mo|month)/);
  if (lakhMonthMatch) {
    return parseFloat(lakhMonthMatch[1]) * 12;
  }

  // Monthly stipend in thousands (e.g. "80k/month", "50000/month")
  const kMonthMatch = sal.match(/(\d+(?:\.\d+)?)\s*k\s*(?:\/|\s*per\s*)?\s*(?:mo|month)/);
  if (kMonthMatch) {
    return (parseFloat(kMonthMatch[1]) * 12) / 100;
  }
  const numMonthMatch = sal.match(/(\d{4,6})\s*(?:\/|\s*per\s*)?\s*(?:mo|month)/);
  if (numMonthMatch) {
    return (parseFloat(numMonthMatch[1]) * 12) / 100000;
  }

  return isHighPayingOrPremierJob(job) ? 18 : 0;
}

const MASS_HIRING_COMPANY_PATTERN =
  /\b(tcs|tata consultancy(?:\s+services)?|infosys|wipro|accenture|cognizant|capgemini|hcltech|hcl\s+technologies|tech\s+mahindra|ltimindtree|lti\s*mindtree|hexaware|persistent(?:\s+systems)?|mphasis|kpit|tata\s+elxsi|globallogic|ltts|l&t\s+technology\s+services|happiest\s+minds|coforge|birlasoft|cgi|dxc(?:\s+technology)?|thoughtworks|nagarro|epam|zensar|cyient|sonata(?:\s+software)?|virtusa|ust(?:\s+global)?|deloitte|kpmg|pwc|ibm|ernst\s*&\s*young)\b/i;

const MASS_HIRING_PHRASE_PATTERN =
  /\b(mass\s*hir(?:ing|e)|mass\s*recruit(?:er|ment)|bulk\s*hir(?:ing|e)|pan[- ]india\s*(?:campus|fresher)?\s*drive|off[- ]campus\s*(?:hiring|drive)|mega\s*(?:hiring|drive)|nqt\b|genc\b)\b/i;

/**
 * Determines whether a job belongs to mass-hiring / campus bulk recruitment drives
 * (IT services giants, explicit Mass Hiring/Recruiter tags, or off-campus bulk drives).
 */
export function isMassHiringJob(
  job: { company_name?: string; title?: string; description?: string | null; tags?: string[] } | null | undefined
): boolean {
  if (!job) return false;

  const tagsLower = (job.tags || []).map((t) => (t || '').toLowerCase().trim());
  if (tagsLower.some((t) => t === 'non-mass' || t === 'standard hiring')) {
    return false;
  }
  if (
    tagsLower.some(
      (t) =>
        t.includes('mass hiring') ||
        t.includes('mass recruiter') ||
        t.includes('bulk hiring') ||
        t === 'it services'
    )
  ) {
    return true;
  }

  if (MASS_HIRING_COMPANY_PATTERN.test(job.company_name || '')) {
    return true;
  }

  return MASS_HIRING_PHRASE_PATTERN.test(`${job.title || ''} ${job.description || ''}`);
}
