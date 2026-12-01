export interface MarqueeCompany {
  name: string;
  tag: string;
}

export interface HomeCompany {
  slug: string;
  abbr: string;
  name: string;
  badge: string;
  category: 'service' | 'product';
  sections: string;
  accent: string;
}

export interface HomeFaq {
  q: string;
  a: string;
}

export interface PlatformPillar {
  eyebrow: string;
  metric: string;
  metricClass: 'g' | 'a' | '';
  title: string;
  body: string;
  highlights: string[];
  href: string;
  cta: string;
}

export interface WorkbenchTab {
  id: 'oa-papers' | 'mock-exams' | 'coding-ide' | 'interview-prep';
  label: string;
  badge: string;
  title: string;
  subtitle: string;
  bullets: string[];
  footerLeft: string;
  footerRight: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface LandingPlan {
  id: 'FREE' | 'SINGLE' | 'PRO' | 'ULTRA';
  name: string;
  price: string;
  period: string;
  badge?: string;
  highlight?: boolean;
  summary: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const MARQUEE_COMPANIES: MarqueeCompany[] = [
  { name: 'TCS', tag: 'NQT · Digital · Prime' },
  { name: 'Accenture', tag: 'ASE & FSE Drives' },
  { name: 'Cognizant', tag: 'GenC & Elevate' },
  { name: 'Amazon', tag: 'SDE 1 Campus OA' },
  { name: 'Infosys', tag: 'SP · DSE · SE' },
  { name: 'Wipro', tag: 'NLTH Elite' },
  { name: 'Capgemini', tag: 'Exceller Pattern' },
  { name: 'IBM', tag: 'Cognitive & Coding' },
  { name: 'Deloitte', tag: 'NLA Campus Drive' },
  { name: 'Microsoft', tag: 'SDE Intern & FTE' },
  { name: 'HCL', tag: 'Campus Hiring' },
  { name: 'LTIMindtree', tag: 'GET Drive' },
];

export const FALLBACK_COMPANIES: HomeCompany[] = [
  {
    slug: 'tcs',
    abbr: 'TCS',
    name: 'Tata Consultancy Services',
    badge: 'NQT & Prime Archive',
    category: 'service',
    sections: 'Numerical · Reasoning · Verbal · Advanced Coding',
    accent: '#FD4A32',
  },
  {
    slug: 'accenture',
    abbr: 'ACN',
    name: 'Accenture',
    badge: 'ASE & FSE Archive',
    category: 'service',
    sections: 'Critical Thinking · Pseudocode · Coding',
    accent: '#FD4A32',
  },
  {
    slug: 'cognizant',
    abbr: 'CTS',
    name: 'Cognizant',
    badge: 'GenC & Elevate Archive',
    category: 'service',
    sections: 'Quantitative · Automata Coding · SQL',
    accent: '#FD4A32',
  },
  {
    slug: 'amazon',
    abbr: 'AMZN',
    name: 'Amazon',
    badge: 'SDE 1 Campus Archive',
    category: 'product',
    sections: 'DSA Coding · Work Style · CS Fundamentals',
    accent: '#FD4A32',
  },
  {
    slug: 'infosys',
    abbr: 'INF',
    name: 'Infosys',
    badge: 'SP, DSE & SE Archive',
    category: 'service',
    sections: 'Reasoning · Pseudocode · Coding',
    accent: '#FD4A32',
  },
  {
    slug: 'wipro',
    abbr: 'WIP',
    name: 'Wipro',
    badge: 'NLTH Elite Archive',
    category: 'service',
    sections: 'Aptitude · Written Comm · Coding',
    accent: '#FD4A32',
  },
  {
    slug: 'capgemini',
    abbr: 'CAP',
    name: 'Capgemini',
    badge: 'Exceller Drive Archive',
    category: 'service',
    sections: 'Pseudocode · Behavioral · Essay · Coding',
    accent: '#FD4A32',
  },
  {
    slug: 'ibm',
    abbr: 'IBM',
    name: 'IBM',
    badge: 'Freshers Drive Archive',
    category: 'service',
    sections: 'Cognitive Assessment · Technical Coding',
    accent: '#FD4A32',
  },
];

export const PLATFORM_PILLARS: PlatformPillar[] = [
  {
    eyebrow: '01 · Drive Intelligence',
    metric: 'OA Papers',
    metricClass: 'g',
    title: 'Company Blueprints & Past Papers',
    body: 'Browse company-wise hiring patterns, round weightages, syllabus breakdowns, and memory-reconstructed drive papers with full solutions.',
    highlights: ['Free syllabus & pattern overview', 'Section-wise past drive tabs', 'Single drive unlock from ₹59'],
    href: '/companies',
    cta: 'Browse Companies',
  },
  {
    eyebrow: '02 · Exam Simulator',
    metric: 'Proctored',
    metricClass: 'a',
    title: 'Blueprint Mock Exam Engine',
    body: 'Simulate actual TCS NQT and campus OA environments with strict sectional timers, tab-switch monitoring, auto-submit, and detailed scorecards.',
    highlights: ['90–190 min realistic blueprints', 'Sectional lock & anti-cheat shield', 'Instant answer-sheet review'],
    href: '/student/exams',
    cta: 'Open Mock Exams',
  },
  {
    eyebrow: '03 · Coding Studio',
    metric: '140 + 150',
    metricClass: 'g',
    title: 'Coding Hub, Built-In IDE & DSA',
    body: 'Master 140 foundation programming problems in our Monaco IDE (C, C++, Python, Java) and follow the 150-problem Campus DSA Roadmap with LeetCode Sync.',
    highlights: ['In-browser C & Python execution', '6-stage Programming track + OA MCQs', 'Live LeetCode handle sync'],
    href: '/technical',
    cta: 'Launch Coding Hub',
  },
  {
    eyebrow: '04 · Aptitude Engine',
    metric: '6 Tracks',
    metricClass: '',
    title: 'Aptitude Practice & Cheatcodes',
    body: 'Drill Arithmetic, Data Interpretation, Logical, Verbal Reasoning, Verbal Ability, and Nonverbal topics with formula cheatcodes and accuracy stats.',
    highlights: ['Topic-wise formula sheets', 'Per-topic progress & bookmarks', 'Direct OA-level question drills'],
    href: '/aptitude/arithmetic-aptitude',
    cta: 'Practice Aptitude',
  },
  {
    eyebrow: '05 · Interview & Viva',
    metric: '17 Topics',
    metricClass: 'a',
    title: 'Core CS, HR & Project Defense',
    body: 'Prepare past the OA round with structured guides for DBMS, SQL, OS, CN, OOPs, Java/C/C++/Python traps, HR STAR answers, and project viva defense.',
    highlights: ['9 Core CS & language deep-dives', '4 HR behavioral STAR playbooks', '4 Project architecture & schema vivas'],
    href: '/interview-prep',
    cta: 'Prepare Interviews',
  },
  {
    eyebrow: '06 · Outcomes & Leads',
    metric: 'Community',
    metricClass: '',
    title: 'Interview Debriefs & Fresher Jobs',
    body: 'Read round-by-round candidate debriefs from real on-campus and off-campus drives, and discover verified fresher & internship openings with deadline alerts.',
    highlights: ['Approved student round debriefs', 'Selected vs rejected insights', 'Fresher-verified job leads'],
    href: '/jobs',
    cta: 'Explore Jobs & Debriefs',
  },
];

export const WORKBENCH_PREVIEWS: WorkbenchTab[] = [
  {
    id: 'oa-papers',
    label: '01 OA Paper',
    badge: 'Drive Archive · Syllabus + Solutions',
    title: 'TCS NQT — Part B Advanced Coding & Cognitive',
    subtitle: 'Free syllabus overview + memory-verified drive tabs organized by round and section.',
    bullets: [
      'Round-by-round exam pattern, negative marking & cutoff notes',
      'Organized sub-tabs: Numerical, Reasoning, Verbal & Coding',
      'Step-by-step explanations & multi-language code solutions',
    ],
    footerLeft: 'Free syllabus preview · Single Drive Pass ₹59',
    footerRight: 'Or All Archives in Pro',
    ctaLabel: 'Browse Exam Papers',
    ctaHref: '/questions',
  },
  {
    id: 'mock-exams',
    label: '02 Mock Exam',
    badge: 'Proctored Simulator · 190m Blueprint',
    title: 'TCS NQT 2026/2027 Official Pattern Simulator',
    subtitle: 'Distraction-free full-screen test runner matching real campus assessment rules.',
    bullets: [
      '5 timed sections (Numerical, Reasoning, Verbal, Adv Quant, Coding)',
      'Tab-switch detection, fullscreen shield & automatic submission',
      'Instant post-test scorecard with solution review sheet',
    ],
    footerLeft: '5 Mocks/cycle on Pro (₹129)',
    footerRight: 'Unlimited on Ultra (₹169)',
    ctaLabel: 'Open Mock Exams',
    ctaHref: '/student/exams',
  },
  {
    id: 'coding-ide',
    label: '03 Coding IDE',
    badge: 'Technical Studio · Built-In Compiler',
    title: 'Programming 140 + 150-Problem Campus DSA Roadmap',
    subtitle: 'Write, run, and test code directly in the browser with sample & hidden test cases.',
    bullets: [
      'Monaco editor with Python, C, C++ & Java multi-case testing',
      '6-stage Programming foundations + Technical OA MCQs',
      'Track Campus DSA progress automatically via LeetCode Sync',
    ],
    footerLeft: '140 Coding + 150 DSA Problems',
    footerRight: 'Free to Practice',
    ctaLabel: 'Open Coding Hub',
    ctaHref: '/technical',
  },
  {
    id: 'interview-prep',
    label: '04 Interview & Jobs',
    badge: 'Round 2+ Readiness · Career Leads',
    title: 'Core CS, STAR Behavioral, Project Viva & Fresher Jobs',
    subtitle: 'Bridge the gap between clearing the OA and converting the final campus offer.',
    bullets: [
      '17 Interview Prep modules: DBMS, SQL, OS, CN, OOPs & Language traps',
      'Project Defense guides for architecture, database & scaling questions',
      'Curated fresher/internship openings + student interview debriefs',
    ],
    footerLeft: '17 Prep Topics + Live Jobs',
    footerRight: 'Free Access',
    ctaLabel: 'Open Interview Prep',
    ctaHref: '/interview-prep',
  },
];

export const LANDING_PLANS: LandingPlan[] = [
  {
    id: 'FREE',
    name: 'Basic',
    price: '₹0',
    period: '/ forever',
    summary: 'Explore company patterns and practice core skills free.',
    bullets: [
      'Company round patterns & test syllabi',
      'Sample OA paper previews & debriefs',
      'Coding Hub (140 problems + 150 DSA roadmap)',
      '6 Aptitude tracks, Interview Prep & Jobs board',
    ],
    ctaLabel: 'Start Free',
    ctaHref: '/companies',
  },
  {
    id: 'SINGLE',
    name: 'Single Exam Pass',
    price: '₹59',
    period: '/ 30 days',
    badge: '1 Specific Drive',
    summary: 'Targeting just one upcoming exam drive? Unlock that exact paper.',
    bullets: [
      'Unlocks 1 specific exam drive (e.g., TCS NQT)',
      'All tabs & sections inside that drive paper',
      'Full step-by-step & code solutions',
      'One-time payment, no auto-renewal',
    ],
    ctaLabel: 'Pick a Drive (₹59)',
    ctaHref: '/pricing',
  },
  {
    id: 'PRO',
    name: 'Pro All-Access',
    price: '₹129',
    period: '/ month',
    badge: 'Most Flexible',
    summary: 'Full company archive access plus timed proctored mock exams.',
    bullets: [
      'Unlocks ALL company paper archives',
      '5 Proctored Blueprint Mock Exams / cycle',
      'Detailed scorecards & answer-sheet review',
      '100% Ad-Free workspace (6M/1Y passes save up to 16%)',
    ],
    ctaLabel: 'Get Pro Pass',
    ctaHref: '/pricing',
  },
  {
    id: 'ULTRA',
    name: 'Ultra Unlimited',
    price: '₹169',
    period: '/ month',
    badge: 'Unlimited Mocks',
    highlight: true,
    summary: 'Built for heavy placement season across multiple recruiters.',
    bullets: [
      'Unlocks ALL company paper archives',
      'UNLIMITED Proctored Blueprint Mock Exams',
      'Sectional readiness & percentile rank',
      '100% Ad-Free workspace (6M/1Y passes available)',
    ],
    ctaLabel: 'Go Ultra',
    ctaHref: '/pricing',
  },
];

export const FAQS: HomeFaq[] = [
  {
    q: 'What can I access for free before paying anything?',
    a: 'You can browse company recruitment patterns and syllabi, read approved student interview experiences, practice across all 6 Aptitude categories with formula cheatcodes, solve problems in the Coding & DSA Hub, review all 17 Interview Prep topics, and check the Fresher Jobs board for free.',
  },
  {
    q: 'What is the difference between the ₹59 Single Exam Pass and Pro (₹129/mo)?',
    a: 'The ₹59 Single Exam Pass unlocks one specific exam drive paper (all tabs, sections, and solutions inside that chosen drive) for 30 days. If you want access to ALL company paper archives across recruiters plus Proctored Blueprint Mock Exams and an ad-free workspace, choose Pro (₹129/mo, 5 mocks/cycle) or Ultra (₹169/mo, unlimited mocks).',
  },
  {
    q: 'How do the Proctored Blueprint Mock Exams work?',
    a: 'Our mock exam engine replicates real campus assessments with strict countdown timers, sectional navigation/locks, fullscreen and tab-switch monitoring, auto-submit on expiry, and an instant post-test scorecard with step-by-step solutions.',
  },
  {
    q: 'How accurate are memory-reconstructed OA papers?',
    a: 'Drive questions are contributed by students who sat the test and organized by company, drive, and section. While exact phrasing or test cases can vary slightly across exam slots, the question types, difficulty level, and syllabus distribution reflect actual drives.',
  },
  {
    q: 'Can colleges and Training & Placement Officers (TPOs) use MockFolder?',
    a: 'Yes. MockFolder includes a dedicated institutional TPO Portal with student batch management, CRT mock exam scheduling, proctoring analytics, and recruiter shortlists. Reach out via the Contact page to onboard your campus.',
  },
];
