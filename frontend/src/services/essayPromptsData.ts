/**
 * Curated Essay & Written Communication Prompts Bank (28 Prompts)
 * Kept 1:1 in ID & rubric parity with api/_essayPrompts.js for offline/dev fallback + UI display.
 */

export interface EssayPromptItem {
  id: string;
  title: string;
  category: 'TECHNOLOGY_ETHICS' | 'CAREER_LEADERSHIP' | 'BUSINESS_SOCIETY' | 'EMAIL_WRITING';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  min_words: number;
  max_words: number;
  recommended_minutes: number;
  prompt: string;
  key_themes: string[];
  sample_outline: string;
}

export interface EssayEvaluationResult {
  wordCount: number;
  sentenceCount: number;
  uniqueWordRatio: number;
  matchedThemes: string[];
  scoreRatio: number;
  marksEarned: number;
  isPassed: boolean;
  feedback: string[];
}

export const ESSAY_PROMPT_CATEGORIES = [
  { id: 'TECHNOLOGY_ETHICS', label: 'Technology & AI Ethics' },
  { id: 'CAREER_LEADERSHIP', label: 'Career, Teamwork & Workplace' },
  { id: 'BUSINESS_SOCIETY', label: 'Business, Economy & Society' },
  { id: 'EMAIL_WRITING', label: 'Business Email Writing Scenarios' },
] as const;

export const ESSAY_PROMPTS: EssayPromptItem[] = [
  // ── 1. Technology & AI Ethics (8 Prompts) ──────────────────────────────────
  {
    id: 'essay-tech-1',
    title: 'Artificial Intelligence as a Co-Pilot for Early-Career Engineers',
    category: 'TECHNOLOGY_ETHICS',
    difficulty: 'MEDIUM',
    min_words: 180,
    max_words: 350,
    recommended_minutes: 20,
    prompt:
      'AI coding assistants can generate boilerplate code and unit tests within seconds. Discuss whether heavy reliance on generative AI accelerates growth or weakens foundational engineering skills for fresh graduates. Support your perspective with balanced arguments and practical habits developers should adopt.',
    key_themes: ['ai', 'foundational', 'code', 'review', 'debugging', 'learning', 'productivity', 'testing', 'engineering'],
    sample_outline:
      'Introduction: Frame the shift from syntax memorization to system comprehension. Body 1: Productivity gains (rapid prototyping, test scaffolding). Body 2: Skill risks (weakened debugging, security blind spots). Conclusion: Recommend "understand-before-committing" habits and manual fundamentals.',
  },
  {
    id: 'essay-tech-2',
    title: 'Data Privacy vs. Hyper-Personalization in Digital Platforms',
    category: 'TECHNOLOGY_ETHICS',
    difficulty: 'MEDIUM',
    min_words: 180,
    max_words: 350,
    recommended_minutes: 20,
    prompt:
      'Modern digital services rely on behavioral telemetry to personalize recommendations while users increasingly demand strict data privacy. Explain how technology companies can deliver personalized experiences ethically without compromising user consent and security.',
    key_themes: ['privacy', 'consent', 'personalization', 'data', 'security', 'transparency', 'trust', 'encryption', 'regulation'],
    sample_outline:
      'Introduction: Tension between relevance and surveillance. Body 1: Granular consent, data minimization, on-device inference. Body 2: Regulatory frameworks and user trust as competitive advantage. Conclusion: Privacy-by-design builds durable user loyalty.',
  },
  {
    id: 'essay-tech-3',
    title: 'Cybersecurity Responsibility in a Cloud-First Enterprise',
    category: 'TECHNOLOGY_ETHICS',
    difficulty: 'MEDIUM',
    min_words: 180,
    max_words: 350,
    recommended_minutes: 20,
    prompt:
      'With enterprises migrating critical workloads to public and hybrid clouds, security breaches often stem from human misconfiguration rather than software flaws. Why must security be shared across every developer rather than isolated in a separate security team?',
    key_themes: ['security', 'cloud', 'configuration', 'access', 'developers', 'audit', 'authentication', 'vulnerability', 'culture'],
    sample_outline:
      'Introduction: Shared responsibility model in cloud computing. Body 1: Shift-left security in CI/CD, least privilege, secrets hygiene. Body 2: Training & automated guardrails over blame. Conclusion: Resilient teams bake security into daily engineering.',
  },
  {
    id: 'essay-tech-4',
    title: 'Mitigating Algorithmic Bias in Automated Hiring Tools',
    category: 'TECHNOLOGY_ETHICS',
    difficulty: 'HARD',
    min_words: 200,
    max_words: 380,
    recommended_minutes: 20,
    prompt:
      'Organizations use automated screening models to handle high applicant volumes, yet historical training data can reinforce unfair bias. Analyze the technical and organizational safeguards required before deploying AI in recruitment.',
    key_themes: ['bias', 'hiring', 'fairness', 'audit', 'training', 'transparency', 'human', 'evaluation', 'accountability'],
    sample_outline:
      'Introduction: Scale challenge in campus & lateral recruiting. Body 1: Data skew, proxy attributes, explainability deficits. Body 2: Bias audits, blind feature pipelines, human-in-the-loop review. Conclusion: AI should assist decisions, never replace accountable judgment.',
  },
  {
    id: 'essay-tech-5',
    title: 'Open-Source Software Supply Chains and Enterprise Sustainability',
    category: 'TECHNOLOGY_ETHICS',
    difficulty: 'HARD',
    min_words: 180,
    max_words: 350,
    recommended_minutes: 20,
    prompt:
      'Critical digital infrastructure depends on open-source libraries often maintained by small volunteer teams. Discuss why enterprises benefit from actively funding, auditing, and contributing back to the open-source ecosystem.',
    key_themes: ['open-source', 'maintainers', 'dependencies', 'security', 'enterprise', 'community', 'funding', 'collaboration'],
    sample_outline:
      'Introduction: Modern apps sit atop deep open-source dependency trees. Body 1: Risks of unmaintained packages and supply-chain vulnerabilities. Body 2: Corporate sponsorship, SBOM audits, upstream patches. Conclusion: Sustainable ecosystems protect everyone.',
  },
  {
    id: 'essay-tech-6',
    title: 'Bridging the Urban-Rural Digital Divide Through Low-Bandwidth Engineering',
    category: 'TECHNOLOGY_ETHICS',
    difficulty: 'EASY',
    min_words: 160,
    max_words: 320,
    recommended_minutes: 20,
    prompt:
      'While flagship apps target high-speed fiber connections, millions of users experience intermittent mobile connectivity and modest hardware. Why should software engineers design for performance budgets and offline resilience from day one?',
    key_themes: ['accessibility', 'offline', 'performance', 'bandwidth', 'inclusion', 'mobile', 'users', 'design'],
    sample_outline:
      'Introduction: Unequal connectivity realities across regions. Body 1: Lean payloads, local caching, accessible UI. Body 2: Expanding addressable reach while improving speed for all users. Conclusion: Frugal engineering drives inclusive growth.',
  },
  {
    id: 'essay-tech-7',
    title: 'Combating Deepfakes and Misinformation with Cryptographic Provenance',
    category: 'TECHNOLOGY_ETHICS',
    difficulty: 'HARD',
    min_words: 180,
    max_words: 350,
    recommended_minutes: 20,
    prompt:
      'Synthetic media makes it increasingly difficult to verify authentic audio and video online. Examine how technical verification standards, platform policies, and digital literacy together protect public trust.',
    key_themes: ['verification', 'media', 'authenticity', 'trust', 'literacy', 'platforms', 'detection', 'watermark'],
    sample_outline:
      'Introduction: Erosion of visual proof due to generative media. Body 1: Content credentials/cryptographic signing vs detection arms race. Body 2: Media literacy & rapid labelling. Conclusion: Defense-in-depth preserves public discourse.',
  },
  {
    id: 'essay-tech-8',
    title: 'Legacy System Modernization vs. Big-Bang Rewrites',
    category: 'TECHNOLOGY_ETHICS',
    difficulty: 'MEDIUM',
    min_words: 180,
    max_words: 350,
    recommended_minutes: 20,
    prompt:
      'Engineering teams frequently debate whether to incrementally refactor aging legacy software or rewrite it from scratch. Evaluate the trade-offs of both strategies in high-reliability enterprise environments.',
    key_themes: ['legacy', 'refactor', 'architecture', 'risk', 'reliability', 'incremental', 'business', 'migration'],
    sample_outline:
      'Introduction: Hidden cost of technical debt vs rewrite risk. Body 1: Strangler-fig incremental migration and automated regression nets. Body 2: When rewrites are justified. Conclusion: Deliver continuous value while reducing systemic risk.',
  },

  // ── 2. Career, Teamwork & Leadership (7 Prompts) ───────────────────────────
  {
    id: 'essay-career-1',
    title: 'Hybrid Work Models for Early-Career Mentorship and Productivity',
    category: 'CAREER_LEADERSHIP',
    difficulty: 'EASY',
    min_words: 170,
    max_words: 320,
    recommended_minutes: 20,
    prompt:
      'Remote and hybrid work offer flexibility and commute savings, yet junior employees sometimes miss spontaneous mentorship. How can organizations structure hybrid teams so freshers gain strong onboarding without sacrificing work-life balance?',
    key_themes: ['hybrid', 'mentorship', 'onboarding', 'communication', 'collaboration', 'flexibility', 'productivity', 'culture'],
    sample_outline:
      'Introduction: Rise of flexible work alongside onboarding challenges. Body 1: Intentional anchor days, pair programming, clear documentation. Body 2: Measuring outcomes over screen presence. Conclusion: Structured hybrid work combines autonomy with growth.',
  },
  {
    id: 'essay-career-2',
    title: 'Turning a Technical Failure into Measurable Engineering Growth',
    category: 'CAREER_LEADERSHIP',
    difficulty: 'EASY',
    min_words: 170,
    max_words: 320,
    recommended_minutes: 20,
    prompt:
      'Every engineer eventually encounters a missed edge case, failed deployment, or project setback. Discuss how blameless post-mortems and structured reflection turn mistakes into stronger systems and resilient professionals.',
    key_themes: ['failure', 'learning', 'accountability', 'process', 'post-mortem', 'improvement', 'resilience', 'team'],
    sample_outline:
      'Introduction: Reframing failure from stigma to signal. Body 1: Root-cause analysis (processes over individuals) and automated safeguards. Body 2: Personal ownership builds peer trust. Conclusion: Psychological safety accelerates long-term excellence.',
  },
  {
    id: 'essay-career-3',
    title: 'Continuous Upskilling in a Rapidly Evolving Technology Landscape',
    category: 'CAREER_LEADERSHIP',
    difficulty: 'EASY',
    min_words: 160,
    max_words: 320,
    recommended_minutes: 20,
    prompt:
      'Frameworks and tools evolve faster than traditional university syllabi. What distinguishes adaptable lifelong learners from professionals who rely solely on their first programming language or credential?',
    key_themes: ['learning', 'fundamentals', 'adaptability', 'curiosity', 'practice', 'skills', 'growth', 'principles'],
    sample_outline:
      'Introduction: Half-life of syntax vs durability of core principles. Body 1: Transferable CS foundations (algorithms, data modeling, networking). Body 2: Project-based deliberate practice and reading official docs. Conclusion: Adaptability is a career moat.',
  },
  {
    id: 'essay-career-4',
    title: 'Cross-Functional Collaboration Between Engineering and Product Teams',
    category: 'CAREER_LEADERSHIP',
    difficulty: 'MEDIUM',
    min_words: 180,
    max_words: 340,
    recommended_minutes: 20,
    prompt:
      'Software projects rarely fail due to algorithms alone; more often, misaligned expectations between developers, designers, and stakeholders cause delays. Explain how clear written communication and empathy bridge technical and business goals.',
    key_themes: ['communication', 'stakeholders', 'requirements', 'empathy', 'alignment', 'clarity', 'delivery', 'feedback'],
    sample_outline:
      'Introduction: Technical brilliance requires shared context. Body 1: Early requirement clarification, jargon-free trade-offs, demo loops. Body 2: Respecting user impact alongside architecture. Conclusion: Shared clarity drives predictable launches.',
  },
  {
    id: 'essay-career-5',
    title: 'Maintaining Code Quality Under Tight Project Deadlines',
    category: 'CAREER_LEADERSHIP',
    difficulty: 'MEDIUM',
    min_words: 180,
    max_words: 340,
    recommended_minutes: 20,
    prompt:
      'When release timelines compress, teams are tempted to skip tests and accumulate shortcuts. Discuss how an engineer should balance delivery urgency with maintainable code and transparent risk communication.',
    key_themes: ['deadline', 'quality', 'testing', 'trade-offs', 'debt', 'communication', 'maintainability', 'scope'],
    sample_outline:
      'Introduction: False speed of unreviewed shortcuts. Body 1: Negotiating scope cleanly, protecting critical tests, documenting temporary trade-offs. Body 2: Scheduling cleanup sprints. Conclusion: Sustainable pace outperforms heroics.',
  },
  {
    id: 'essay-career-6',
    title: 'Why Soft Skills Matter Equally Alongside Problem-Solving Ability',
    category: 'CAREER_LEADERSHIP',
    difficulty: 'EASY',
    min_words: 160,
    max_words: 320,
    recommended_minutes: 20,
    prompt:
      'Technical assessments evaluate algorithmic speed, yet recruiters consistently emphasize active listening, written clarity, and conflict resolution. Why are interpersonal skills decisive in long-term engineering careers?',
    key_themes: ['communication', 'listening', 'teamwork', 'leadership', 'conflict', 'trust', 'career', 'clarity'],
    sample_outline:
      'Introduction: Software is built by teams, not solo silos. Body 1: Code reviews, documentation, constructive disagreement. Body 2: Growing into leadership & client interaction roles. Conclusion: Technical depth multiplied by communication.',
  },
  {
    id: 'essay-career-7',
    title: 'Ethical Decision-Making When Metrics Conflict with User Safety',
    category: 'CAREER_LEADERSHIP',
    difficulty: 'HARD',
    min_words: 190,
    max_words: 360,
    recommended_minutes: 20,
    prompt:
      'Suppose an optimization boosts short-term engagement metrics while subtly increasing dark patterns or user confusion. How should responsible product engineers advocate for long-term user trust?',
    key_themes: ['ethics', 'metrics', 'trust', 'users', 'transparency', 'evidence', 'responsibility', 'design'],
    sample_outline:
      'Introduction: Goodhart’s law in product KPIs. Body 1: Gathering evidence on churn/complaints, proposing balanced guardrail metrics. Body 2: Constructive escalation. Conclusion: Ethical design protects brand equity.',
  },

  // ── 3. Business, Economy & Society (7 Prompts) ─────────────────────────────
  {
    id: 'essay-biz-1',
    title: 'Digital Public Infrastructure and Financial Inclusion',
    category: 'BUSINESS_SOCIETY',
    difficulty: 'MEDIUM',
    min_words: 180,
    max_words: 350,
    recommended_minutes: 20,
    prompt:
      'Interoperable instant payment networks and digital identity rails have transformed small-business commerce. Analyze how open digital public infrastructure empowers entrepreneurs while highlighting key reliability and fraud-prevention needs.',
    key_themes: ['payments', 'inclusion', 'digital', 'small-business', 'reliability', 'fraud', 'infrastructure', 'access'],
    sample_outline:
      'Introduction: Shift from cash friction to interoperable rails. Body 1: Lower transaction cost, credit visibility for micro-merchants. Body 2: Fraud awareness, uptime resilience, dispute resolution. Conclusion: Open rails democratize opportunity.',
  },
  {
    id: 'essay-biz-2',
    title: 'Sustainable Software and Energy Efficiency in Data Centers',
    category: 'BUSINESS_SOCIETY',
    difficulty: 'MEDIUM',
    min_words: 180,
    max_words: 350,
    recommended_minutes: 20,
    prompt:
      'As AI training and cloud compute demand surges, data center electricity and water consumption have become major concerns. How can software architecture and renewable energy policies together lower technology’s carbon footprint?',
    key_themes: ['sustainability', 'energy', 'cloud', 'efficiency', 'renewable', 'compute', 'cost', 'climate'],
    sample_outline:
      'Introduction: Hidden energy cost of infinite scale. Body 1: Algorithmic efficiency, caching, right-sizing workloads, carbon-aware scheduling. Body 2: Green data centers and hardware recycling. Conclusion: Performance optimization is climate action.',
  },
  {
    id: 'essay-biz-3',
    title: 'Blended Learning vs. Traditional Classroom Higher Education',
    category: 'BUSINESS_SOCIETY',
    difficulty: 'EASY',
    min_words: 160,
    max_words: 320,
    recommended_minutes: 20,
    prompt:
      'Self-paced online platforms offer global access to specialized technical instruction, while campus classrooms provide peer networks and lab collaboration. Compare both models and describe an ideal blended approach for employability.',
    key_themes: ['learning', 'education', 'campus', 'online', 'practical', 'peers', 'employability', 'mentorship'],
    sample_outline:
      'Introduction: Evolving expectations of university readiness. Body 1: Self-paced mastery + interactive labs online. Body 2: Peer teamwork, hackathons, live feedback on campus. Conclusion: Blended experiential learning bridges theory and industry.',
  },
  {
    id: 'essay-biz-4',
    title: 'Electric Mobility Adoption and Charging Infrastructure Readiness',
    category: 'BUSINESS_SOCIETY',
    difficulty: 'MEDIUM',
    min_words: 180,
    max_words: 340,
    recommended_minutes: 20,
    prompt:
      'Transitioning urban fleets to electric vehicles reduces tailpipe emissions, yet consumers worry about range anxiety and battery recycling. Evaluate the software, grid, and policy milestones needed for mass EV adoption.',
    key_themes: ['electric', 'charging', 'battery', 'infrastructure', 'grid', 'sustainability', 'adoption', 'mobility'],
    sample_outline:
      'Introduction: Urgency of cleaner urban transport. Body 1: Fast-charging standardization, smart grid load balancing, software routing. Body 2: Battery circularity & localized manufacturing. Conclusion: Coordinated ecosystems beat isolated subsidies.',
  },
  {
    id: 'essay-biz-5',
    title: 'Customer Retention Over Blitzscaling in Technology Startups',
    category: 'BUSINESS_SOCIETY',
    difficulty: 'MEDIUM',
    min_words: 180,
    max_words: 340,
    recommended_minutes: 20,
    prompt:
      'Many startups prioritize rapid user acquisition through heavy discounts rather than sustainable unit economics. Explain why solving a genuine customer pain point and earning retention create more durable enterprises.',
    key_themes: ['retention', 'customers', 'value', 'sustainability', 'growth', 'product', 'economics', 'trust'],
    sample_outline:
      'Introduction: Vanity signups vs durable value. Body 1: Real workflow pain points, product reliability, organic referrals. Body 2: Healthy unit economics weather market cycles. Conclusion: Retention validates product-market fit.',
  },
  {
    id: 'essay-biz-6',
    title: 'Skills-First Hiring vs. Strict Pedigree Screening in Tech',
    category: 'BUSINESS_SOCIETY',
    difficulty: 'EASY',
    min_words: 160,
    max_words: 320,
    recommended_minutes: 20,
    prompt:
      'More employers are replacing strict degree or college-tier filters with standardized project evaluations and practical coding tests. Discuss the advantages and implementation challenges of skills-first recruitment.',
    key_themes: ['skills', 'hiring', 'merit', 'projects', 'assessment', 'talent', 'opportunity', 'fairness'],
    sample_outline:
      'Introduction: Broadening the talent funnel beyond campus labels. Body 1: Work-sample tests reveal applied problem solving. Body 2: Avoiding excessive take-home burdens cleanly. Conclusion: Objective skill benchmarks benefit both talent and teams.',
  },
  {
    id: 'essay-biz-7',
    title: 'Digital Wellness in an Always-Connected Knowledge Economy',
    category: 'BUSINESS_SOCIETY',
    difficulty: 'EASY',
    min_words: 160,
    max_words: 320,
    recommended_minutes: 20,
    prompt:
      'Constant messaging notifications and round-the-clock availability can blur boundaries and cause burnout. Suggest practical team norms and personal habits that support deep focus alongside responsiveness.',
    key_themes: ['focus', 'burnout', 'boundaries', 'async', 'wellbeing', 'productivity', 'communication', 'balance'],
    sample_outline:
      'Introduction: Notification fatigue in knowledge work. Body 1: Asynchronous defaults, scheduled focus blocks, clear SLAs. Body 2: Long-term cognitive stamina. Conclusion: Protected focus produces higher quality work.',
  },

  // ── 4. Business Email Writing Scenarios (6 Prompts) ────────────────────────
  {
    id: 'essay-email-1',
    title: 'Professional Email: Project Milestone Delay & Recovery Plan',
    category: 'EMAIL_WRITING',
    difficulty: 'MEDIUM',
    min_words: 120,
    max_words: 240,
    recommended_minutes: 15,
    prompt:
      'Write a formal email to your Project Lead (Arjun) explaining a 3-day delay in integrating the payment webhook module due to sandbox API downtime. Include: Subject line, concise root cause, concrete mitigation steps, revised delivery date, and reassurance on QA coverage.',
    key_themes: ['subject', 'arjun', 'delay', 'webhook', 'sandbox', 'mitigation', 'revised', 'testing', 'regards'],
    sample_outline:
      'Subject: Revised Timeline: Payment Webhook Integration Update. Greeting -> Clear upfront status + brief cause -> Action plan already underway -> Updated milestone date & QA plan -> Professional sign-off.',
  },
  {
    id: 'essay-email-2',
    title: 'Professional Email: Requesting Temporary Staging Database Access',
    category: 'EMAIL_WRITING',
    difficulty: 'EASY',
    min_words: 110,
    max_words: 220,
    recommended_minutes: 15,
    prompt:
      'Write an email to your DevOps Manager requesting read-only access to the staging analytics database for 48 hours to debug a slow reporting query. Specify the business justification, ticket ID, data security precautions, and expiry window.',
    key_themes: ['subject', 'access', 'staging', 'read-only', 'security', 'ticket', 'hours', 'debug', 'regards'],
    sample_outline:
      'Subject -> Request for 48h Read-Only Staging Access (Ticket #...) -> Exact scope & business reason -> Least-privilege & no-PII export commitment -> Gratitude & closing.',
  },
  {
    id: 'essay-email-3',
    title: 'Professional Email: Post-Incident Summary to Client Stakeholder',
    category: 'EMAIL_WRITING',
    difficulty: 'HARD',
    min_words: 130,
    max_words: 260,
    recommended_minutes: 15,
    prompt:
      'A 18-minute login latency spike affected your client portal this morning before your team rolled back a faulty cache configuration. Draft a transparent, reassuring email to the client Account Director outlining impact window, resolution, and preventive checks added.',
    key_themes: ['subject', 'incident', 'resolved', 'impact', 'root', 'rollback', 'monitoring', 'apology', 'regards'],
    sample_outline:
      'Subject: Service Update & Post-Incident Summary -> Empathetic acknowledgment + exact window -> Confirmation of full restoration -> Permanent CI/monitoring safeguard -> Direct contact offer.',
  },
  {
    id: 'essay-email-4',
    title: 'Professional Email: Requesting Cross-Team API Schema Alignment',
    category: 'EMAIL_WRITING',
    difficulty: 'MEDIUM',
    min_words: 120,
    max_words: 240,
    recommended_minutes: 15,
    prompt:
      'Write a concise email to the Backend Platform Team proposing a backward-compatible field addition (`candidate_track`) on the `/assessments` endpoint ahead of Friday’s sprint freeze. Request a 15-minute alignment sync and attach your proposed JSON contract summary.',
    key_themes: ['subject', 'api', 'backward-compatible', 'sprint', 'schema', 'sync', 'proposed', 'regards'],
    sample_outline:
      'Subject -> Context & sprint dependency -> Backward-compatibility guarantee -> Proposed 2-slot sync times -> Sign-off.',
  },
  {
    id: 'essay-email-5',
    title: 'Professional Email: Weekly Internship Progress & Blocker Update',
    category: 'EMAIL_WRITING',
    difficulty: 'EASY',
    min_words: 110,
    max_words: 220,
    recommended_minutes: 15,
    prompt:
      'Write your Friday weekly status email to your Engineering Mentor summarizing completed unit tests (14 cases passing), ongoing work on CSV export pagination, one dependency blocker waiting on design review, and next week’s priorities.',
    key_themes: ['subject', 'completed', 'progress', 'blocker', 'priority', 'week', 'review', 'regards'],
    sample_outline:
      'Subject -> Structured bullet sections (Completed / In Progress / Blockers / Next Week) -> Actionable ask for mentor -> Polite closing.',
  },
  {
    id: 'essay-email-6',
    title: 'Professional Email: Tactfully Negotiating Out-of-Scope Sprint Requests',
    category: 'EMAIL_WRITING',
    difficulty: 'MEDIUM',
    min_words: 120,
    max_words: 240,
    recommended_minutes: 15,
    prompt:
      'A product stakeholder asked to squeeze an unscheduled custom PDF report into the current release tomorrow. Write a collaborative, firm email explaining testing constraints, proposing two realistic options (ship core release on time vs. schedule PDF next sprint), and asking them to confirm priority.',
    key_themes: ['subject', 'scope', 'release', 'quality', 'option', 'sprint', 'priority', 'timeline', 'regards'],
    sample_outline:
      'Subject -> Acknowledge value of request -> Explain regression risk before release -> Present clear Option A vs Option B -> Request decision.',
  },
];

export function getEssayPromptById(id: string): EssayPromptItem | null {
  return ESSAY_PROMPTS.find((p) => p.id === id) || null;
}

export function countEssayWords(text?: string): number {
  if (!text || typeof text !== 'string') return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function sanitizeEssayPromptForExam(promptObj: EssayPromptItem | null, includeSolutions = false) {
  if (!promptObj) return null;
  const base = {
    id: promptObj.id,
    title: promptObj.title,
    statement: promptObj.prompt,
    prompt: promptObj.prompt,
    options: [] as string[],
    difficulty: promptObj.difficulty || 'MEDIUM',
    topic_id: promptObj.category || 'ESSAY_WRITING',
    category: promptObj.category || 'ESSAY_WRITING',
    min_words: Number(promptObj.min_words || 150),
    max_words: Number(promptObj.max_words || 350),
    recommended_minutes: Number(promptObj.recommended_minutes || 20),
    isEssayPrompt: true,
  };
  if (includeSolutions) {
    return {
      ...base,
      key_themes: promptObj.key_themes || [],
      sample_outline: promptObj.sample_outline || '',
      explanation: promptObj.sample_outline || '',
    };
  }
  return base;
}

const DISCOURSE_CONNECTORS = [
  'however', 'moreover', 'therefore', 'furthermore', 'consequently', 'additionally',
  'although', 'because', 'firstly', 'secondly', 'finally', 'meanwhile', 'example',
  'instance', 'balance', 'contrast', 'summary', 'conclusion', 'regarding', 'please',
  'sincerely', 'regards', 'thank', 'ensure', 'mitigate', 'priority', 'action',
];

const STOP_WORDS = new Set([
  'about', 'above', 'after', 'again', 'against', 'among', 'because', 'before', 'being',
  'between', 'could', 'doing', 'during', 'every', 'first', 'found', 'great', 'might',
  'other', 'should', 'since', 'still', 'their', 'there', 'these', 'thing', 'think',
  'those', 'through', 'under', 'until', 'using', 'where', 'which', 'while', 'would',
  'write', 'email', 'discuss', 'explain', 'analyze',
]);

export function evaluateEssayResponse(
  promptObj: Partial<EssayPromptItem> | null,
  essayText?: string,
  maxMarks = 10
): EssayEvaluationResult {
  const safeMax = Math.max(1, Number(maxMarks) || 10);
  const raw = typeof essayText === 'string' ? essayText.trim() : '';
  if (!raw) {
    return {
      wordCount: 0,
      sentenceCount: 0,
      uniqueWordRatio: 0,
      matchedThemes: [],
      scoreRatio: 0,
      marksEarned: 0,
      isPassed: false,
      feedback: ['No written response submitted.'],
    };
  }

  const words = raw.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const normalizedWords = words
    .map((w) => w.toLowerCase().replace(/[^a-z0-9-]/g, ''))
    .filter((w) => w.length > 0);
  const uniqueWords = new Set(normalizedWords);
  const uniqueWordRatio = normalizedWords.length > 0 ? uniqueWords.size / normalizedWords.length : 0;

  if (wordCount < 15) {
    return {
      wordCount,
      sentenceCount: raw.split(/[.!?]+/).filter((s) => s.trim().length > 2).length,
      uniqueWordRatio: Math.round(uniqueWordRatio * 100) / 100,
      matchedThemes: [],
      scoreRatio: 0,
      marksEarned: 0,
      isPassed: false,
      feedback: [`Response too short (${wordCount} words). Aim for at least ${promptObj?.min_words || 150} words.`],
    };
  }

  const feedback: string[] = [];
  const minWords = Math.max(80, Number(promptObj?.min_words || 150));
  const maxWords = Math.max(minWords + 80, Number(promptObj?.max_words || 350));

  if (wordCount >= 30 && uniqueWordRatio < 0.22) {
    const capped = Math.round(safeMax * 0.15 * 100) / 100;
    return {
      wordCount,
      sentenceCount: 1,
      uniqueWordRatio: Math.round(uniqueWordRatio * 100) / 100,
      matchedThemes: [],
      scoreRatio: 0.15,
      marksEarned: capped,
      isPassed: false,
      feedback: ['Low vocabulary diversity detected (repetitive phrasing). Write original, varied sentences.'],
    };
  }

  let lengthScore = 0;
  if (wordCount >= minWords && wordCount <= maxWords) {
    lengthScore = 0.35;
  } else if (wordCount < minWords) {
    lengthScore = 0.35 * Math.min(1, wordCount / minWords);
    feedback.push(`Expand to at least ${minWords} words for full length credit (wrote ${wordCount}).`);
  } else {
    const overage = Math.min(0.1, ((wordCount - maxWords) / maxWords) * 0.15);
    lengthScore = Math.max(0.25, 0.35 - overage);
    feedback.push(`Slightly concise trimming recommended (target max ~${maxWords} words; wrote ${wordCount}).`);
  }

  const sentences = raw.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.split(/\s+/).length >= 3);
  const sentenceCount = Math.max(1, sentences.length);
  const paragraphs = raw.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const avgSentenceLen = wordCount / sentenceCount;

  const isEmail = promptObj?.category === 'EMAIL_WRITING';
  let structureScore = 0;
  structureScore += Math.min(0.12, (sentenceCount / 5) * 0.12);
  structureScore += avgSentenceLen >= 6 && avgSentenceLen <= 36 ? 0.06 : 0.03;
  if (isEmail) {
    const hasSubject = /subject\s*:/i.test(raw);
    const hasSignOff = /(regards|sincerely|thanks|thank you|best)/i.test(raw);
    structureScore += (hasSubject ? 0.035 : 0) + (hasSignOff ? 0.035 : 0);
    if (!hasSubject || !hasSignOff) {
      feedback.push('Include both a clear "Subject:" line and a professional sign-off for email prompts.');
    }
  } else {
    structureScore += paragraphs.length >= 2 ? 0.07 : 0.03;
    if (paragraphs.length < 2) {
      feedback.push('Organize ideas into clear paragraphs (Introduction, Body, Conclusion).');
    }
  }

  const lowerBody = raw.toLowerCase();
  const baseThemes = Array.isArray(promptObj?.key_themes) ? promptObj.key_themes : [];
  const promptKeywords = String(promptObj?.title || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 5 && !STOP_WORDS.has(w));
  const targetThemes = Array.from(new Set([...baseThemes, ...promptKeywords]));
  const matchedThemes = targetThemes.filter((kw) => lowerBody.includes(kw.toLowerCase()));
  const relevanceRatio = targetThemes.length > 0 ? Math.min(1, matchedThemes.length / Math.min(4, targetThemes.length)) : 0.7;
  const relevanceScore = 0.25 * relevanceRatio;
  if (relevanceRatio < 0.6) {
    feedback.push('Address more of the prompt’s core technical/scenario points directly.');
  }

  const connectorHits = DISCOURSE_CONNECTORS.filter((c) => new RegExp(`\\b${c}\\b`, 'i').test(lowerBody)).length;
  const vocabPart = Math.min(0.08, (Math.min(0.6, uniqueWordRatio) / 0.6) * 0.08);
  const connectorPart = Math.min(0.07, (Math.min(3, connectorHits) / 3) * 0.07);
  const qualityScore = vocabPart + connectorPart;

  const scoreRatio = Math.min(1, Math.max(0, lengthScore + structureScore + relevanceScore + qualityScore));
  const marksEarned = Math.round(safeMax * scoreRatio * 100) / 100;
  const isPassed = scoreRatio >= 0.6;

  if (feedback.length === 0) {
    feedback.push('Well-structured response covering word count targets, clear paragraphing, and prompt themes.');
  }

  return {
    wordCount,
    sentenceCount,
    uniqueWordRatio: Math.round(uniqueWordRatio * 100) / 100,
    matchedThemes,
    scoreRatio: Math.round(scoreRatio * 100) / 100,
    marksEarned,
    isPassed,
    feedback,
  };
}
