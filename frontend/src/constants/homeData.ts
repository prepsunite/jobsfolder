export interface MarqueeCompany {
  name: string;
  papers: string;
}

export interface HomeCompany {
  slug: string;
  abbr: string;
  name: string;
  badge: string;
  papers: string;
  years: string;
  sections: string;
  category: 'service' | 'product';
  accent: string;
}

export interface HomeFaq {
  q: string;
  a: string;
}

export interface HomeDeliverItem {
  num: string;
  numClass: string;
  title: string;
  body: string;
  href: string;
  cta: string;
}

export const MARQUEE_COMPANIES: MarqueeCompany[] = [
  { name: 'TCS', papers: 'NQT · Digital · Prime' },
  { name: 'Accenture', papers: 'ASE & FSE Drives' },
  { name: 'Cognizant', papers: 'GenC & Elevate' },
  { name: 'Amazon', papers: 'SDE 1 Campus OA' },
  { name: 'Infosys', papers: 'SP · DSE · SE' },
  { name: 'Wipro', papers: 'NLTH Elite' },
  { name: 'Capgemini', papers: 'Exceller Pattern' },
  { name: 'IBM', papers: 'Cognitive & Coding' },
  { name: 'HCL', papers: 'Campus Hiring' },
  { name: 'Hexaware', papers: 'GET Drive' },
  { name: 'Mphasis', papers: 'Campus Pattern' },
  { name: 'Deloitte', papers: 'NLA Campus Drive' },
];

export const COMPANIES: HomeCompany[] = [
  {
    slug: 'tcs',
    abbr: 'TCS',
    name: 'Tata Consultancy Services',
    badge: 'NQT Drive Archive',
    papers: 'Pattern & Past Drive Sets',
    years: 'Syllabus & OA Questions',
    sections: 'Cognitive · Advanced Coding · Verbal',
    category: 'service',
    accent: '#FD4A32',
  },
  {
    slug: 'accenture',
    abbr: 'ACN',
    name: 'Accenture',
    badge: 'ASE & FSE Archive',
    papers: 'Pattern & Past Drive Sets',
    years: 'Syllabus & OA Questions',
    sections: 'Critical Thinking · Pseudocode · Coding',
    category: 'service',
    accent: '#FD4A32',
  },
  {
    slug: 'cognizant',
    abbr: 'CTS',
    name: 'Cognizant',
    badge: 'GenC & Elevate Archive',
    papers: 'Pattern & Past Drive Sets',
    years: 'Syllabus & OA Questions',
    sections: 'Quantitative · Automata Coding',
    category: 'service',
    accent: '#FD4A32',
  },
  {
    slug: 'amazon',
    abbr: 'AMZN',
    name: 'Amazon',
    badge: 'SDE 1 Campus Archive',
    papers: 'Pattern & Past Drive Sets',
    years: 'Syllabus & OA Questions',
    sections: 'DSA · OS/DBMS · Coding OA',
    category: 'product',
    accent: '#FD4A32',
  },
  {
    slug: 'infosys',
    abbr: 'INF',
    name: 'Infosys',
    badge: 'SP & DSE Archive',
    papers: 'Pattern & Past Drive Sets',
    years: 'Syllabus & OA Questions',
    sections: 'Verbal · Quant · Coding',
    category: 'service',
    accent: '#FD4A32',
  },
  {
    slug: 'wipro',
    abbr: 'WIP',
    name: 'Wipro',
    badge: 'NLTH Elite Archive',
    papers: 'Pattern & Past Drive Sets',
    years: 'Syllabus & OA Questions',
    sections: 'English · Analytical · Coding',
    category: 'service',
    accent: '#FD4A32',
  },
  {
    slug: 'capgemini',
    abbr: 'CAP',
    name: 'Capgemini',
    badge: 'Exceller Drive Archive',
    papers: 'Pattern & Past Drive Sets',
    years: 'Syllabus & OA Questions',
    sections: 'Behavioral · Pseudocode · Coding',
    category: 'service',
    accent: '#FD4A32',
  },
  {
    slug: 'ibm',
    abbr: 'IBM',
    name: 'IBM',
    badge: 'Freshers Drive Archive',
    papers: 'Pattern & Past Drive Sets',
    years: 'Syllabus & OA Questions',
    sections: 'Cognitive · Technical Aptitude',
    category: 'service',
    accent: '#FD4A32',
  },
];

export const FAQS: HomeFaq[] = [
  {
    q: 'Are these actual OA papers from real campus drives?',
    a: 'Yes. Papers in our archive are contributed by students who sat the actual drive and organized by company, recruitment drive, and section alongside official test patterns and syllabus weightages.',
  },
  {
    q: 'What exactly do I get when I pay ₹59 vs Pro (₹129/mo)?',
    a: 'The ₹59 Single Exam Pass unlocks all tabs, questions, and solutions for one specific exam drive (e.g., TCS NQT) for 30 days. If you want full access to ALL company archives plus Proctored Blueprint Mock Exams and an ad-free experience, choose Pro (₹129/mo, 5 mocks/cycle) or Ultra (₹169/mo, unlimited mocks).',
  },
  {
    q: 'What can I practice for free without paying?',
    a: 'Company syllabi and test patterns, sample OA previews, the Coding & DSA Hub (140 Programming + 150 Campus DSA problems with in-browser compiler), 6 Aptitude tracks, 17 Interview Prep topics, student interview experiences, and the Fresher Jobs board are free.',
  },
  {
    q: 'How accurate are memory-reconstructed papers?',
    a: 'Papers are reconstructed from real campus drives and organized by section. While exact phrasing or test cases can vary across slots, the question types, difficulty level, and syllabus coverage reflect actual drives.',
  },
  {
    q: 'How do Proctored Blueprint Mock Exams work?',
    a: 'Pro and Ultra passes let you launch timed 90–190 min mock exams modeled after real recruiter patterns with sectional timers, tab-switch monitoring, auto-submit, and instant scorecards.',
  },
];

export const DELIVER: HomeDeliverItem[] = [
  {
    num: 'OA Papers',
    numClass: 'g',
    title: 'Past Drive Archives',
    body: 'Memory-reconstructed OA questions from campus drives — Quant, Verbal, Logical, Pseudocode, DSA — solved and organized by company and section.',
    href: '/questions',
    cta: 'Browse Questions',
  },
  {
    num: '140 + 150',
    numClass: 'a',
    title: 'Coding & DSA Studio',
    body: '140 Foundation Coding problems in our built-in IDE (C, C++, Python, Java) plus the 150-problem Campus DSA Roadmap with LeetCode Sync.',
    href: '/technical',
    cta: 'Launch Coding Hub',
  },
  {
    num: 'Proctored',
    numClass: 'g',
    title: 'Blueprint Mock Exams',
    body: 'Timed company-pattern mock tests with sectional navigation, tab-switch shield, instant scorecards, plus 6 Aptitude & 17 Interview Prep tracks.',
    href: '/student/exams',
    cta: 'Open Mock Exams',
  },
  {
    num: 'From ₹59',
    numClass: 'a',
    title: 'Flexible Passes',
    body: '₹59 unlocks 1 specific drive paper for 30 days. Pro (₹129/mo) & Ultra (₹169/mo) unlock all company archives + blueprint mock exams.',
    href: '/pricing',
    cta: 'See Pricing',
  },
];
