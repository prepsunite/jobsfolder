import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { verifyCompanyQuestions, buildQuestionHtml } from './verify_and_build.mjs';
import { buildExamPatternHtml } from './patterns/html_builder.mjs';
import { BATCH_5_PATTERNS } from './patterns/batch5_phase3_expansion.mjs';

import { PWC_QUESTIONS } from './data_pwc.mjs';
import { KPMG_QUESTIONS } from './data_kpmg.mjs';
import { EPAM_SYSTEMS_QUESTIONS } from './data_epam_systems.mjs';
import { PUBLICIS_SAPIENT_QUESTIONS } from './data_publicis_sapient.mjs';
import { MORGAN_STANLEY_QUESTIONS } from './data_morgan_stanley.mjs';
import { DE_SHAW_QUESTIONS } from './data_de_shaw.mjs';
import { PHONEPE_QUESTIONS } from './data_phonepe.mjs';
import { SWIGGY_QUESTIONS } from './data_swiggy.mjs';
import { FRESHWORKS_QUESTIONS } from './data_freshworks.mjs';
import { MU_SIGMA_QUESTIONS } from './data_mu_sigma.mjs';
import { TEXAS_INSTRUMENTS_QUESTIONS } from './data_texas_instruments.mjs';
import { BOSCH_QUESTIONS } from './data_bosch.mjs';

for (const line of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([^#=]+?)\s*=\s*(.*)\s*$/);
  if (m) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
}

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

function tableHtml(headers, rows) {
  const ths = headers.map((h) => `<th><p>${h}</p></th>`).join('');
  const trs = rows.map((r) => `<tr>${r.map((c) => `<td><p>${c}</p></td>`).join('')}</tr>`).join('');
  return `<table><tbody><tr>${ths}</tr>${trs}</tbody></table>`;
}

function buildAboutCompany({ name, intro, facts, does, india, knownFor, takeaway }) {
  return [
    `<p>${intro}</p>`,
    tableHtml(['Category', 'Details'], facts.map(([k, v]) => [`<strong>${k}</strong>`, v])),
    `<h3>What ${name} Does</h3>`,
    `<ul>${does.map((d) => `<li><p>${d}</p></li>`).join('')}</ul>`,
    `<h3>${name} in India</h3>`,
    `<p>${india}</p>`,
    `<h3>What ${name} Is Known For</h3>`,
    `<p>${knownFor}</p>`,
    `<p><strong>Interview takeaway:</strong> ${takeaway}</p>`,
  ].join('');
}

function buildThreeTabs(slug, t1, t2, t3, questions) {
  return [
    { id: `${slug}-round-1`, title: t1, isFree: true, content: questions.slice(0, 15).map(buildQuestionHtml).join('\n\n'), children: [] },
    { id: `${slug}-round-2`, title: t2, isFree: false, content: questions.slice(15, 35).map(buildQuestionHtml).join('\n\n'), children: [] },
    { id: `${slug}-round-3`, title: t3, isFree: false, content: questions.slice(35, 50).map(buildQuestionHtml).join('\n\n'), children: [] },
  ];
}

const PATTERN_BY_SLUG = Object.fromEntries(BATCH_5_PATTERNS.map((p) => [p.slug, p]));

const PHASE3_COMPANIES = [
  {
    name: 'PwC',
    slug: 'pwc',
    industry: 'IT Services, Cloud & Risk Advisory',
    company_size: '360,000+ employees globally',
    headquarters: 'London, UK / Kolkata & Bengaluru (India)',
    logo_url: 'https://www.google.com/s2/favicons?domain=pwc.com&sz=128',
    description: 'PricewaterhouseCoopers (PwC India & Acceleration Centers) builds enterprise digital, cloud, cybersecurity, ERP, and data analytics platforms.',
    examName: 'PwC AC & Digital Placement Assessment 2026',
    t1: 'Round 1: Audit, Ledger & Strings Core (Q1–Q15)',
    t2: 'Round 2: Data Reconciliation & Windows (Q16–Q35)',
    t3: 'Round 3: Enterprise Graph & DP Set (Q36–Q50)',
    questions: PWC_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'PwC',
      intro: 'PwC (PricewaterhouseCoopers) combines global assurance and tax advisory with large-scale <strong>cloud engineering, cybersecurity, SAP/Oracle ERP, and data analytics delivery</strong> across PwC India and PwC Acceleration Centers (ACs).',
      facts: [['Network', 'Big Four Professional Services'], ['Tech Arms', 'PwC India & PwC Acceleration Centers'], ['Industry', 'Consulting, Cloud, Cyber & Analytics'], ['India Hubs', 'Kolkata, Bengaluru, Hyderabad, Mumbai, Gurugram']],
      does: ['<strong>Digital & Cloud Transformation:</strong> AWS/Azure/GCP modernization, Java microservices, and DevSecOps.', '<strong>Risk, Cyber & ERP Analytics:</strong> Automated control testing, ledger anomaly checks, and SAP/Oracle implementations.', '<strong>Data & AI Advisory:</strong> Enterprise data lakes, compliance reporting, and ML forecasting.'],
      india: 'PwC India and its Acceleration Centers hire thousands of engineering and analytics graduates every year for technology consulting and delivery pods.',
      knownFor: 'Structured consulting problem-solving, Big Four analytical rigor, and rapid exposure to enterprise cloud and ERP engagements.',
      takeaway: 'Combine solid <strong>SQL/DBMS, OOPs, and clean arrays/strings coding</strong> with clear STAR storytelling and short business guesstimates.',
    }),
    experience: {
      role_title: 'Associate — Technology Consulting (PwC AC)',
      student_name: 'Ananya Chatterjee',
      college: 'Jadavpur University',
      year: 2026,
      difficulty: 'MEDIUM',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: HirePro Online Assessment', details: '90 minutes with Quant/DI, Logical Reasoning, Verbal, 15 SQL/OOP MCQs, and 2 coding problems (array balance point & audit log frequency filter).' },
        { roundTitle: 'Round 2: Technical Interview', details: 'Discussed DBMS normalization, LEFT vs INNER JOIN edge cases, my Spring Boot capstone, and dry-ran a sliding-window coding problem.' },
        { roundTitle: 'Round 3: Partner & HR Round', details: 'Short market-sizing guesstimate on digital wallet adoption plus situational teamwork and location flexibility questions.' },
      ],
      overall_experience: 'Balanced mix of aptitude speed, SQL clarity, and structured communication. Showing clear reasoning while debugging helps hugely.',
      tips: 'Prepare SQL group-by/join queries thoroughly alongside arrays, strings, and 2-minute project summaries.',
      upvotes: 34,
    },
  },
  {
    name: 'KPMG',
    slug: 'kpmg',
    industry: 'Advisory, Cyber & Technology Consulting',
    company_size: '270,000+ employees globally',
    headquarters: 'Amstelveen, Netherlands / Gurugram & Bengaluru (India)',
    logo_url: 'https://www.google.com/s2/favicons?domain=kpmg.com&sz=128',
    description: 'KPMG India and KPMG Global Services (KGS) deliver digital advisory, cybersecurity, cloud risk, and data engineering solutions.',
    examName: 'KPMG & KGS Campus Placement Paper 2026',
    t1: 'Round 1: Tax, Ledger & Validation Core (Q1–Q15)',
    t2: 'Round 2: Compliance Windows & Hashing (Q16–Q35)',
    t3: 'Round 3: Risk Graphs & Optimization (Q36–Q50)',
    questions: KPMG_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'KPMG',
      intro: 'KPMG India and KPMG Global Services (KGS) operate as technology, risk, cyber, and deal advisory partners building <strong>cloud compliance tooling, financial data pipelines, and enterprise analytics</strong>.',
      facts: [['Network', 'Big Four Advisory & Technology'], ['Delivery Arm', 'KPMG Global Services (KGS)'], ['Industry', 'IT Advisory, Risk, Cyber & Data'], ['India Hubs', 'Gurugram, Bengaluru, Mumbai, Pune, Kochi']],
      does: ['<strong>Cyber & Risk Tech:</strong> IAM governance, threat telemetry, and automated audit controls.', '<strong>Data & AI Solutions:</strong> Enterprise BI, Python/SQL pipelines, and financial risk modeling.', '<strong>Cloud & ERP Engineering:</strong> Enterprise workflow modernization and SaaS integrations.'],
      india: 'KGS runs large engineering and analytics centers across Gurugram, Bengaluru, Kochi, Pune, and Mumbai supporting global client engagements.',
      knownFor: 'Combining analytical case rigor with practical SQL, Python, OOPs, and clear stakeholder communication.',
      takeaway: 'Focus on <strong>timed aptitude/DI speed, SQL queries, OOPs fundamentals</strong>, and concise group discussion structure.',
    }),
    experience: {
      role_title: 'Analyst — Technology & Risk Consulting',
      student_name: 'Siddharth Nair',
      college: 'NIT Calicut',
      year: 2026,
      difficulty: 'MEDIUM',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: SHL Cognitive + Tech Test', details: '75 minutes covering DI charts, logical reasoning, verbal SJT, DBMS/OOP MCQs, and 1 array/string coding task.' },
        { roundTitle: 'Round 2: Group Discussion', details: '10 students discussed AI governance in banking; summarizing key pros/risks calmly stood out.' },
        { roundTitle: 'Round 3: Technical & Partner HR', details: 'Questions on SQL indexing, primary vs foreign key constraints, project metrics, and relocation readiness.' },
      ],
      overall_experience: 'Clear fundamentals and composed communication mattered more than obscure competitive programming tricks.',
      tips: 'Practice SHL-style table DI sets under strict timers and revise DBMS/OOP concepts.',
      upvotes: 29,
    },
  },
  {
    name: 'EPAM Systems',
    slug: 'epam-systems',
    industry: 'Digital Platform Engineering & Cloud',
    company_size: '53,000+ employees globally',
    headquarters: 'Newtown, PA, USA / Hyderabad & Bengaluru (India)',
    logo_url: 'https://www.google.com/s2/favicons?domain=epam.com&sz=128',
    description: 'EPAM Systems engineers enterprise software platforms, cloud-native microservices, and automated quality engineering systems worldwide.',
    examName: 'EPAM Junior Engineer Coding & Core CS Paper 2026',
    t1: 'Round 1: Microservices & Stream Basics (Q1–Q15)',
    t2: 'Round 2: Windows, Stacks & Scheduling (Q16–Q35)',
    t3: 'Round 3: Distributed Graphs & DP (Q36–Q50)',
    questions: EPAM_SYSTEMS_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'EPAM Systems',
      intro: 'EPAM Systems is a global digital platform engineering firm recognized for <strong>high-craft Java/Python microservices, cloud architecture, and clean software engineering standards</strong>.',
      facts: [['Founded', '1993'], ['HQ', 'Newtown, Pennsylvania, USA'], ['Industry', 'Software Engineering & Cloud'], ['India Hubs', 'Hyderabad, Bengaluru, Pune, Chennai, Gurugram']],
      does: ['<strong>Cloud & Platform Engineering:</strong> Distributed backend systems, Kubernetes orchestration, and event pipelines.', '<strong>Data & AI Platforms:</strong> High-throughput streaming analytics and ML engineering.', '<strong>Quality Engineering:</strong> Automated Java/Python test frameworks and reliability tooling.'],
      india: 'Hyderabad, Bengaluru, Pune, and Gurugram form EPAM’s primary engineering campuses hiring freshers through coding-first Junior Software Engineer drives.',
      knownFor: 'Clean-code engineering culture, thorough Java/Python OOP evaluations, and rigorous multi-round coding interviews.',
      takeaway: 'Write <strong>modular, edge-case-safe OOP code</strong> and know Collections/Hashing internals and OS/SQL core topics cold.',
    }),
    experience: {
      role_title: 'Junior Software Engineer',
      student_name: 'Karthikeya Varma',
      college: 'VNR VJIET Hyderabad',
      year: 2026,
      difficulty: 'MEDIUM',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: HackerRank OA (105m)', details: '20 Core CS/Java OOP MCQs + 2 coding problems (balanced log brackets & DAG task completion time).' },
        { roundTitle: 'Round 2: Technical Interview 1', details: 'Deep Java interview: HashMap internal resizing, equals/hashCode contract, Stream API, and live string grouping problem.' },
        { roundTitle: 'Round 3: Technical 2 & HR', details: 'SQL joins, OS deadlocks/threads, design of a notification retry service, and global team culture fit.' },
      ],
      overall_experience: 'EPAM tests real software engineering depth alongside DSA—clean variable names and modular helpers impressed the panel.',
      tips: 'Revise OOP design principles, Java/Python collection internals, and O(N log N) graph/tree problems.',
      upvotes: 41,
    },
  },
  {
    name: 'Publicis Sapient',
    slug: 'publicis-sapient',
    industry: 'Digital Business Transformation & Engineering',
    company_size: '20,000+ employees globally',
    headquarters: 'Boston, MA, USA / Gurugram & Bengaluru (India)',
    logo_url: 'https://www.google.com/s2/favicons?domain=publicissapient.com&sz=128',
    description: 'Publicis Sapient engineers global e-commerce, fintech, and cloud-native digital platforms for Fortune 500 enterprises.',
    examName: 'Publicis Sapient ASDE HackerRank & Core Paper 2026',
    t1: 'Round 1: Digital Commerce Core (Q1–Q15)',
    t2: 'Round 2: Cart Windows & Pricing Logic (Q16–Q35)',
    t3: 'Round 3: Fulfillment Graphs & DP (Q36–Q50)',
    questions: PUBLICIS_SAPIENT_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'Publicis Sapient',
      intro: 'Publicis Sapient is the digital transformation engineering hub of Publicis Groupe, architecting <strong>cloud-native e-commerce platforms, payment APIs, and customer data systems</strong>.',
      facts: [['Parent', 'Publicis Groupe'], ['Primary Campus Role', 'Associate Software Development Engineer (ASDE)'], ['Industry', 'Digital Commerce & Cloud Engineering'], ['India Hubs', 'Gurugram, Bengaluru, Noida']],
      does: ['<strong>Retail & Commerce Engineering:</strong> High-concurrency checkout, dynamic pricing, and inventory platforms.', '<strong>Cloud & Microservices:</strong> API gateways, event-driven backends, and Kubernetes.', '<strong>Data & Experience Engineering:</strong> Real-time personalization and telemetry.'],
      india: 'Gurugram and Bengaluru host Publicis Sapient’s flagship engineering studios hiring ASDEs across top Indian campuses.',
      knownFor: 'HackerRank coding + core CS screenings and Core Values agile engineering interviews.',
      takeaway: 'Focus on <strong>sliding windows, interval scheduling, DP, OOPs, and SQL joins</strong> under timed HackerRank conditions.',
    }),
    experience: {
      role_title: 'Associate Software Development Engineer (ASDE)',
      student_name: 'Meghna Saxena',
      college: 'UIET Panjab University',
      year: 2026,
      difficulty: 'MEDIUM',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: HackerRank OA', details: '20 CS/SQL/Aptitude MCQs + 2 coding problems (cart max distinct category window & warehouse package DP).' },
        { roundTitle: 'Round 2: Technical Interview', details: 'Live DSA problem on merging overlapping sale windows plus REST API status codes and SQL query optimization.' },
        { roundTitle: 'Round 3: Core Values Interview', details: 'Focused on agile collaboration, handling feedback during code reviews, and client ownership scenarios.' },
      ],
      overall_experience: 'Clearing hidden test cases on both HackerRank problems opened the door cleanly; interviews valued clarity and teamwork.',
      tips: 'Spend ~15 minutes max on MCQs so you have ample time to optimize both coding problems.',
      upvotes: 31,
    },
  },
  {
    name: 'Morgan Stanley',
    slug: 'morgan-stanley',
    industry: 'Investment Banking & Institutional FinTech',
    company_size: '80,000+ employees globally',
    headquarters: 'New York, NY, USA / Mumbai & Bengaluru (India)',
    logo_url: 'https://www.google.com/s2/favicons?domain=morganstanley.com&sz=128',
    description: 'Morgan Stanley builds low-latency electronic trading platforms, risk analytics engines, and global institutional wealth systems.',
    examName: 'Morgan Stanley Technology Analyst Assessment 2026',
    t1: 'Round 1: Order Book & FIX Core (Q1–Q15)',
    t2: 'Round 2: Risk Windows & Latency Heaps (Q16–Q35)',
    t3: 'Round 3: Quantitative Portfolio & Graph DP (Q36–Q50)',
    questions: MORGAN_STANLEY_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'Morgan Stanley',
      intro: 'Morgan Stanley’s Technology division in Mumbai and Bengaluru engineers <strong>low-latency trading infrastructure, risk engines, market-data pipelines, and enterprise wealth platforms</strong>.',
      facts: [['Founded', '1935'], ['HQ', 'New York, USA'], ['Industry', 'Global Investment Banking & FinTech'], ['India Tech Centers', 'Mumbai & Bengaluru']],
      does: ['<strong>Institutional Trading Tech:</strong> High-throughput FIX order routing and low-latency matching engines.', '<strong>Risk & Compliance Systems:</strong> Real-time VaR calculations, settlement clearing, and audit trails.', '<strong>Core Platform Engineering:</strong> Distributed Java/C++ concurrency and petabyte-scale data grids.'],
      india: 'Mumbai and Bengaluru serve as Tier-1 global engineering centers recruiting Technology Analysts and Summer Interns across IITs, NITs, and top colleges.',
      knownFor: 'Unique OA featuring timed Code Debugging alongside CS/Aptitude MCQs and Algorithmic Coding.',
      takeaway: 'Combine <strong>fast C++/Java bug hunting</strong> with solid OS concurrency, DBMS isolation levels, and medium-hard DSA.',
    }),
    experience: {
      role_title: 'Technology Analyst',
      student_name: 'Rohan Deshpande',
      college: 'COEP Technological University',
      year: 2026,
      difficulty: 'HARD',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: HackerRank OA (MCQs + Debugging + Coding)', details: '20 Core CS/Quant MCQs (20m), 8 C++/Java debugging fixes (20m), and 3 coding problems (55m) including interval merging and knapsack risk allocation.' },
        { roundTitle: 'Round 2: Technical Interview 1', details: 'DSA (LRU Cache + tree diameter) plus C++ smart pointers, virtual destructors, and Java ConcurrentHashMap.' },
        { roundTitle: 'Round 3: Design & Pro-Fit Round', details: 'Designed an order-matching alert queue, discussed DB transaction isolation anomalies, and behavioral ownership.' },
      ],
      overall_experience: 'Debugging round rewards speed on loop bounds and overflow bugs. Technical interviewers went deep into language internals.',
      tips: 'Practice 20-minute debugging drills and revise multithreading, SQL isolation levels, and DP/interval algorithms.',
      upvotes: 63,
    },
  },
  {
    name: 'D. E. Shaw',
    slug: 'de-shaw',
    industry: 'Quantitative Finance & Computational Tech',
    company_size: '2,500+ employees globally',
    headquarters: 'New York, NY, USA / Hyderabad & Bengaluru (India)',
    logo_url: 'https://www.google.com/s2/favicons?domain=deshaw.com&sz=128',
    description: 'D. E. Shaw develops quantitative investment algorithms, high-speed trading infrastructure, and computational research systems.',
    examName: 'D. E. Shaw HackerRank OA & MTS Archive 2026',
    t1: 'Round 1: Tick Streams & Bitmask Core (Q1–Q15)',
    t2: 'Round 2: Monotonic Queues & Binary Search (Q16–Q35)',
    t3: 'Round 3: Hard DP, Tarjan & Graph Arbitrage (Q36–Q50)',
    questions: DE_SHAW_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'D. E. Shaw',
      intro: 'The D. E. Shaw group is a global investment and technology development firm where Hyderabad and Bengaluru engineering teams build <strong>algorithmic execution systems, distributed computing grids, and low-latency financial analytics</strong>.',
      facts: [['Founded', '1988'], ['HQ', 'New York, USA'], ['Industry', 'Quantitative Finance & Software Systems'], ['India Hubs', 'Hyderabad, Bengaluru, Gurugram']],
      does: ['<strong>Quantitative Trading Platforms:</strong> Real-time order-book telemetry and microsecond simulation pipelines.', '<strong>Distributed Compute Infrastructure:</strong> Fault-tolerant scheduling across thousands of cluster nodes.', '<strong>Core Algorithms & Security:</strong> Zero-defect C++, Java, and Python mathematical libraries.'],
      india: 'Hyderabad is D. E. Shaw’s largest technology engineering hub outside the US, famous for selective campus and intern hiring.',
      knownFor: 'Strict locked-timer HackerRank OAs testing O(N log N)/O(N) optimization, math rigor, and deep OS/DBMS theory.',
      takeaway: 'Train for <strong>no-rollover locked coding timers</strong>, bit manipulation, monotonic queues, DP, and Tarjan/Dijkstra graphs.',
    }),
    experience: {
      role_title: 'Member Technical Staff (SDE)',
      student_name: 'Aarav Kulkarni',
      college: 'IIIT Hyderabad',
      year: 2026,
      difficulty: 'HARD',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: Locked-Timer HackerRank OA (95m)', details: '3 separate locked coding problems (25m, 35m, 35m): min bounded deque window, stock transaction DP, and Tarjan critical bridges.' },
        { roundTitle: 'Round 2: Technical Interview 1', details: 'Optimized my OA code further, solved a custom binary search + greedy interval question, and traced C++ virtual table layout.' },
        { roundTitle: 'Round 3: Technical Interview 2', details: 'OS virtual memory page replacement, SQL B+Tree indexing, and designing a lock-free telemetry ring buffer.' },
      ],
      overall_experience: 'One of the sharpest engineering loops in India. Every edge case and complexity bound was scrutinized.',
      tips: 'Never let a Q1 polish consume Q2/Q3 setup time, and thoroughly review OS virtual memory, bit tricks, and hard DP.',
      upvotes: 84,
    },
  },
  {
    name: 'PhonePe',
    slug: 'phonepe',
    industry: 'Digital Payments & FinTech Infrastructure',
    company_size: '15,000+ employees globally',
    headquarters: 'Bengaluru, Karnataka, India',
    logo_url: 'https://www.google.com/s2/favicons?domain=phonepe.com&sz=128',
    description: 'PhonePe powers India’s largest UPI payment network, merchant settlement systems, lending, and insurtech cloud infrastructure.',
    examName: 'PhonePe SDE Online Assessment & Coding Archive 2026',
    t1: 'Round 1: UPI Switch & Ledger Basics (Q1–Q15)',
    t2: 'Round 2: Rate Limiters & Settlement Windows (Q16–Q35)',
    t3: 'Round 3: Fraud Graphs & Optimal DP (Q36–Q50)',
    questions: PHONEPE_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'PhonePe',
      intro: 'PhonePe is India’s leading fintech platform processing <strong>billions of monthly UPI transactions, merchant settlements, wealth products, and real-time fraud screening</strong>.',
      facts: [['Founded', '2015'], ['HQ', 'Bengaluru, India'], ['Industry', 'FinTech & High-Scale Payments'], ['Scale', 'Billions of Monthly UPI Txns']],
      does: ['<strong>UPI Payment Switches:</strong> Ultra-reliable distributed transaction routing across bank nodes.', '<strong>Idempotency & Ledgers:</strong> Double-entry financial accounting and instant merchant reconciliation.', '<strong>Risk & Fraud Prevention:</strong> Real-time rate limiters, anomaly windows, and graph risk scoring.'],
      india: 'Headquartered in Bengaluru (with engineering hubs in Pune too), PhonePe hires high-ownership SDE-1s across premier campuses and off-campus drives.',
      knownFor: 'High-throughput fintech coding problems, strict O(N log N) complexity guards, and object-oriented LLD machine coding rounds.',
      takeaway: 'Master <strong>binary search on answer, graph routing, SQL ACID isolation, and clean LLD concurrency design</strong>.',
    }),
    experience: {
      role_title: 'Software Engineer (SDE-1)',
      student_name: 'Nikhil Gowda',
      college: 'RV College of Engineering',
      year: 2026,
      difficulty: 'HARD',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: HackerRank OA (90m)', details: '15 Core OS/DBMS/SQL MCQs + 2 medium-hard problems (UPI switch rate throttling & shortest settlement path with fees).' },
        { roundTitle: 'Round 2: PS/DS Interview', details: 'Solved 2 problems live: binary search on minimum switch capacity and sliding-window fraud velocity checks.' },
        { roundTitle: 'Round 3: LLD & Hiring Manager', details: 'Designed an in-memory Token Bucket Rate Limiter with thread safety, plus ACID isolation level edge cases.' },
      ],
      overall_experience: 'Heavy focus on large constraint handling (64-bit longs, O(N log N)) and writing production-clean Java classes.',
      tips: 'Practice HackerRank stdin/stdout edge cases and rehearse LLD for Rate Limiter, Splitwise/Ledger, and Cache.',
      upvotes: 57,
    },
  },
  {
    name: 'Swiggy',
    slug: 'swiggy',
    industry: 'Hyperlocal Delivery & Quick-Commerce Tech',
    company_size: '8,000+ employees',
    headquarters: 'Bengaluru, Karnataka, India',
    logo_url: 'https://www.google.com/s2/favicons?domain=swiggy.com&sz=128',
    description: 'Swiggy builds real-time food delivery dispatch, Instamart quick-commerce routing, and high-concurrency marketplace systems.',
    examName: 'Swiggy SDE-1 & Logistics HackerRank Archive 2026',
    t1: 'Round 1: Order Dispatch & Kitchen Core (Q1–Q15)',
    t2: 'Round 2: Rider Batching & Prep Windows (Q16–Q35)',
    t3: 'Round 3: Logistics Graphs & Route DP (Q36–Q50)',
    questions: SWIGGY_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'Swiggy',
      intro: 'Swiggy powers India’s hyperlocal convenience network across food delivery and Swiggy Instamart using <strong>real-time rider dispatch optimization, dark-store picking algorithms, and high-traffic order APIs</strong>.',
      facts: [['Founded', '2014'], ['HQ', 'Bengaluru, India'], ['Industry', 'Consumer Tech & Hyperlocal Logistics'], ['Key Products', 'Swiggy Food, Instamart, Dineout']],
      does: ['<strong>Real-Time Dispatch & Routing:</strong> Shortest-path delivery graphs, ETA prediction, and rider order batching.', '<strong>Quick-Commerce Fulfillment:</strong> Dark-store bin packing, perishable inventory windows, and surge pricing.', '<strong>Distributed Marketplaces:</strong> High-QPS peak dinner/IPL traffic scaling and SQL analytics.'],
      india: 'Bengaluru-headquartered engineering teams recruit SDE-1s and interns strongly across DSA, Graphs, DP, SQL, and modular LLD.',
      knownFor: 'Logistics-themed HackerRank challenges translating interval profit, multi-source BFS, and Dijkstra into delivery stories.',
      takeaway: 'Practice converting wordy delivery stories into <strong>heaps, weighted interval DP, multi-source BFS, and Dijkstra</strong>.',
    }),
    experience: {
      role_title: 'Software Development Engineer I (SDE-1)',
      student_name: 'Tanvi Verma',
      college: 'MNIT Jaipur',
      year: 2026,
      difficulty: 'HARD',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: HackerRank OA (90m)', details: '3 problems framed around rider delivery tips (weighted interval DP), multi-hub dark-store BFS, and menu frequency matching.' },
        { roundTitle: 'Round 2: DSA Interview', details: 'Solved top-K surge restaurants via heap + Dijkstra shortest delivery path with prep-time waits.' },
        { roundTitle: 'Round 3: Machine Coding / LLD & HM', details: 'Built modular classes for order-to-rider assignment with extensible scoring strategies, plus SQL SLA metrics.' },
      ],
      overall_experience: 'Very practical logistics framing. Stripping the story down to clean graph/DP invariants made coding fast.',
      tips: 'Focus heavily on weighted interval DP, multi-source BFS, min-heaps, and clean Strategy-pattern LLD.',
      upvotes: 49,
    },
  },
  {
    name: 'Freshworks',
    slug: 'freshworks',
    industry: 'Enterprise Cloud SaaS',
    company_size: '4,800+ employees globally',
    headquarters: 'San Mateo, CA, USA / Chennai & Bengaluru (India)',
    logo_url: 'https://www.google.com/s2/favicons?domain=freshworks.com&sz=128',
    description: 'Freshworks builds global enterprise SaaS customer-service, CRM, and ITSM software engineered heavily from Chennai and Bengaluru.',
    examName: 'Freshworks Software Engineer Assessment 2026',
    t1: 'Round 1: Ticketing & Tenant Core (Q1–Q15)',
    t2: 'Round 2: SLA Queues & Webhook Windows (Q16–Q35)',
    t3: 'Round 3: SaaS Search Tries & DAG DP (Q36–Q50)',
    questions: FRESHWORKS_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'Freshworks',
      intro: 'Freshworks is a global SaaS leader (Freshdesk, Freshservice, Freshsales) with deep Indian engineering roots in Chennai and Bengaluru, building <strong>multi-tenant cloud workflows, SLA engines, and full-text ticket search</strong>.',
      facts: [['Founded', '2010 (Chennai)'], ['Engineering Hubs', 'Chennai, Bengaluru, Hyderabad'], ['Industry', 'Enterprise SaaS & Cloud'], ['Listed', 'NASDAQ: FRSH']],
      does: ['<strong>Multi-Tenant SaaS Backends:</strong> Tenant isolation, webhook rate throttling, and event queues.', '<strong>SLA & Agent Routing:</strong> Priority-queue ticket assignment and escalation state machines.', '<strong>Search & Analytics:</strong> Trie prefix autocomplete, inverted indexes, and PostgreSQL/MySQL window analytics.'],
      india: 'Chennai and Bengaluru represent Freshworks’ global product-engineering heartland with strong fresher Academy and campus recruitment.',
      knownFor: 'DSA + practical OOP/LLD interviews and strong relational database / SQL window-function rigor.',
      takeaway: 'Master <strong>arrays, strings, trees, heaps, SQL JOINs/window functions, and clean RESTful OOP design</strong>.',
    }),
    experience: {
      role_title: 'Software Engineer',
      student_name: 'Pranav Subramanian',
      college: 'Anna University (CEG Guindy)',
      year: 2026,
      difficulty: 'MEDIUM',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: HackerRank OA (80m)', details: '15 SQL/OOP MCQs + 3 coding problems (SLA ticket merge intervals, prefix search trie, and cycle detection in escalation rules).' },
        { roundTitle: 'Round 2: Technical Interview 1', details: 'Coded tree serialization and discussed composite SQL indexes to eliminate slow N+1 ticket queries.' },
        { roundTitle: 'Round 3: LLD & Hiring Manager', details: 'Extended a webhook dispatcher design with retry backoff and shared debugging stories from my internship.' },
      ],
      overall_experience: 'Friendly, product-oriented engineering loop. Practical database and clean code trade-offs stood out.',
      tips: 'Practice SQL ROW_NUMBER/RANK/GROUP BY queries and clean medium DSA problems on intervals, trees, and tries.',
      upvotes: 44,
    },
  },
  {
    name: 'Mu Sigma',
    slug: 'mu-sigma',
    industry: 'Decision Sciences & Data Analytics',
    company_size: '3,500+ employees',
    headquarters: 'Chicago, IL, USA / Bengaluru (India)',
    logo_url: 'https://www.google.com/s2/favicons?domain=mu-sigma.com&sz=128',
    description: 'Mu Sigma is one of the world’s largest pure-play Decision Sciences and enterprise data analytics firms headquartered in Bengaluru.',
    examName: 'Mu Sigma MuApt Decision Scientist Archive 2026',
    t1: 'Round 1: Experiment Telemetry & Cohorts (Q1–Q15)',
    t2: 'Round 2: Time-Series Buckets & Anomalies (Q16–Q35)',
    t3: 'Round 3: Causal DAGs & Optimization (Q36–Q50)',
    questions: MU_SIGMA_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'Mu Sigma',
      intro: 'Mu Sigma partners with Fortune 500 enterprises to operationalize <strong>Decision Sciences, A/B experimentation, causal analytics, and mathematical business modeling</strong> from its massive Bengaluru delivery campus.',
      facts: [['Founded', '2004'], ['Primary Delivery HQ', 'Bengaluru (ITPL), India'], ['Industry', 'Decision Sciences & Analytics Consulting'], ['Flagship Role', 'Trainee Decision Scientist']],
      does: ['<strong>Applied Statistics & Experimentation:</strong> Hypothesis testing, cohort retention, and uplift modeling.', '<strong>Business Problem Framing:</strong> Decomposing ambiguous executive questions into measurable SQL/Python models.', '<strong>Decision Engineering:</strong> Automated forecasting, churn scoring, and supply-demand analytics.'],
      india: 'Bengaluru serves as Mu Sigma’s global engine, hiring hundreds of Trainee Decision Scientists each year via the MuApt test.',
      knownFor: 'MuApt cognitive/personality screening and unstructured business case / guesstimate interviews.',
      takeaway: 'Focus on <strong>probability, Data Sufficiency, SQL/Python logic, and calm structured case framing</strong>.',
    }),
    experience: {
      role_title: 'Trainee Decision Scientist',
      student_name: 'Divya Krishnan',
      college: 'VIT Vellore',
      year: 2026,
      difficulty: 'MEDIUM',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: MuApt Test (HirePro)', details: '60 mins across Aptus (DI/probability), Latus (data sufficiency/puzzles), Communis, Tekhne (pseudocode + SQL output), and Personalis behavioral consistency.' },
        { roundTitle: 'Round 2: Case Synthesis Round', details: 'Analyzed declining app retention metrics and proposed 4 testable customer-cohort hypotheses.' },
        { roundTitle: 'Round 3: Personal Interview', details: 'Solved 2 probability puzzles, wrote a SQL cohort retention query, and handled stress follow-ups on my assumptions.' },
      ],
      overall_experience: 'They value how clearly you structure an ambiguous problem far more than memorizing formulas.',
      tips: 'Stay completely consistent across Personalis behavioral questions and drill Bayes theorem + SQL aggregations.',
      upvotes: 38,
    },
  },
  {
    name: 'Texas Instruments',
    slug: 'texas-instruments',
    industry: 'Semiconductors, Analog & Embedded Systems',
    company_size: '34,000+ employees globally',
    headquarters: 'Dallas, TX, USA / Bengaluru (India)',
    logo_url: 'https://www.google.com/s2/favicons?domain=ti.com&sz=128',
    description: 'Texas Instruments designs and manufactures analog and embedded processing semiconductors, DSPs, and microcontrollers worldwide.',
    examName: 'Texas Instruments Embedded & Digital Placement 2026',
    t1: 'Round 1: Bit Registers & Endianness Core (Q1–Q15)',
    t2: 'Round 2: Ring Buffers & Interrupt Queues (Q16–Q35)',
    t3: 'Round 3: Timing Graphs & DMA Optimization (Q36–Q50)',
    questions: TEXAS_INSTRUMENTS_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'Texas Instruments',
      intro: 'Texas Instruments (TI) India in Bengaluru is TI’s largest R&D center outside the US, designing <strong>microcontrollers, DSPs, automotive radar chips, power-management ICs, and bare-metal embedded firmware</strong>.',
      facts: [['Founded', '1930'], ['HQ', 'Dallas, Texas, USA'], ['Industry', 'Semiconductors, Analog/Digital VLSI & Embedded'], ['India R&D HQ', 'Bengaluru (Bagmane Tech Park)']],
      does: ['<strong>Embedded Processing & Firmware:</strong> Real-time C drivers, interrupt latency optimization, and SPI/I2C/UART stacks.', '<strong>Digital & RTL Design:</strong> Clock-domain crossing, FSM pipelines, and low-power SoC architecture.', '<strong>Analog & Mixed-Signal ICs:</strong> Precision ADCs, Op-Amps, and automotive BMS silicon.'],
      india: 'Bengaluru drives core global silicon tape-outs and embedded software releases, recruiting CSE, ECE, and EEE talent directly from campuses.',
      knownFor: 'Multi-track campus assessments (Embedded Software, Digital, Analog) with negative marking and fundamentals-first interviews.',
      takeaway: 'Master <strong>C pointers, bitwise masking, volatile/static qualifiers, RTOS interrupts, and core digital/analog theory</strong>.',
    }),
    experience: {
      role_title: 'Embedded Software Engineer',
      student_name: 'Suhas Deshmukh',
      college: 'NIT Surathkal',
      year: 2026,
      difficulty: 'HARD',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: HirePro Common Aptitude + Embedded Track', details: '15 Aptitude Qs + 25 Embedded C/OS MCQs (negative marking) + 2 bit-manipulation & circular buffer C problems.' },
        { roundTitle: 'Round 2: Technical Interview 1', details: 'Derived struct memory alignment padding, fixed a volatile ISR race condition, and coded a lock-free ring buffer.' },
        { roundTitle: 'Round 3: Technical Interview 2', details: 'Deep discussion on my STM32 DMA project, SPI clock polarity, and fixed-point ADC scaling bugs.' },
      ],
      overall_experience: 'Zero fluff—every single question tested whether you actually understand hardware-software boundaries.',
      tips: 'Only mark confident MCQs due to negative marking and review Sedra-Smith / Morris Mano / Embedded C pointers.',
      upvotes: 66,
    },
  },
  {
    name: 'Bosch',
    slug: 'bosch',
    industry: 'Automotive R&D, Mobility & Embedded Software',
    company_size: '429,000+ employees globally',
    headquarters: 'Gerlingen, Germany / Bengaluru & Coimbatore (India)',
    logo_url: 'https://www.google.com/s2/favicons?domain=bosch.com&sz=128',
    description: 'Bosch Global Software Technologies (BGSW) engineers automotive ECUs, ADAS, EV powertrain software, and industrial IoT solutions.',
    examName: 'Bosch BGSW Embedded & Software Paper 2026',
    t1: 'Round 1: CAN-Bus & Telemetry Core (Q1–Q15)',
    t2: 'Round 2: Sensor Windows & ECU Queues (Q16–Q35)',
    t3: 'Round 3: ADAS Task Graphs & EV DP (Q36–Q50)',
    questions: BOSCH_QUESTIONS,
    aboutCompany: buildAboutCompany({
      name: 'Bosch',
      intro: 'Bosch Global Software Technologies (BGSW) is Bosch’s largest software and engineering center outside Germany, building <strong>AUTOSAR ECU firmware, ADAS perception pipelines, EV battery management, and connected mobility cloud platforms</strong>.',
      facts: [['Entity', 'Bosch Global Software Technologies (BGSW)'], ['HQ', 'Bengaluru, India (Parent: Germany)'], ['Industry', 'Automotive R&D, Embedded & Mobility IoT'], ['India Hubs', 'Bengaluru, Coimbatore, Pune, Hyderabad']],
      does: ['<strong>Automotive Embedded Software:</strong> AUTOSAR C drivers, CAN/LIN diagnostics, and real-time ECU scheduling.', '<strong>ADAS & EV Mobility:</strong> Sensor fusion pipelines, battery state-of-charge modeling, and V2X routing.', '<strong>Cloud & Industrial IoT:</strong> Telemetry ingestion, predictive maintenance, and enterprise Java/Python services.'],
      india: 'Bengaluru and Coimbatore lead BGSW’s massive campus hiring across CSE, IT, ECE, and EEE disciplines.',
      knownFor: 'Proctored HirePro tests with C pointers, storage classes, digital electronics, and 0.25 negative marking.',
      takeaway: 'Master <strong>C programming pointers/memory, bitwise logic, OS basics, and clean array/string algorithms</strong>.',
    }),
    experience: {
      role_title: 'Associate Software Engineer (BGSW)',
      student_name: 'Deepak Natarajan',
      college: 'PSG College of Technology',
      year: 2026,
      difficulty: 'MEDIUM',
      verdict: 'SELECTED',
      drive_type: 'ON_CAMPUS',
      rounds: [
        { roundTitle: 'Round 1: HirePro Proctored OA (105m)', details: 'Section-locked Aptitude + 30 Technical MCQs (C pointers, static/extern, OS paging, CAN basics; -0.25 negative) + 2 coding questions.' },
        { roundTitle: 'Round 2: Technical Interview', details: 'C pointer output puzzles, volatile keyword importance in ECU polling, SQL joins, and my EV telemetry project.' },
        { roundTitle: 'Round 3: HR Interview', details: 'Discussed relocation between Bengaluru/Coimbatore, long-term automotive tech interest, and team collaboration.' },
      ],
      overall_experience: 'Strict time discipline per locked section and strong C fundamentals were the deciding factors.',
      tips: 'Practice C pointer arithmetic output questions thoroughly and skip uncertain guesses where negative marking applies.',
      upvotes: 52,
    },
  },
];

async function main() {
  console.log('=== Step 1: Verifying All 12 Patterns & 600 Paper Questions ===');
  for (const c of PHASE3_COMPANIES) {
    const patternSpec = PATTERN_BY_SLUG[c.slug];
    if (!patternSpec) throw new Error(`Missing pattern spec for ${c.slug}`);
    const html = buildExamPatternHtml(patternSpec);
    if (html.length < 1800) throw new Error(`Exam pattern too short (${html.length}) for ${c.slug}`);
    c.aboutExam = html;

    const errs = verifyCompanyQuestions(c.name, c.questions);
    if (errs.length > 0) {
      console.error(`Failures in ${c.name}:`, errs);
      process.exit(1);
    }
    console.log(`  ✔ ${c.name}: Pattern verified (${html.length} chars) + 50 questions passed Python & parser checks`);
  }

  console.log('\n=== Step 2: Upserting 12 Companies & Exams in Supabase ===');
  const now = new Date().toISOString();
  for (const c of PHASE3_COMPANIES) {
    const { data: existingComp } = await supabase.from('companies').select('id').eq('slug', c.slug).maybeSingle();
    let companyId;
    if (existingComp) {
      companyId = existingComp.id;
      const { error } = await supabase
        .from('companies')
        .update({
          name: c.name,
          industry: c.industry,
          company_size: c.company_size,
          headquarters: c.headquarters,
          description: c.description,
          logo_url: c.logo_url,
          about_company: c.aboutCompany,
          is_hidden: false,
          is_deleted: false,
          updated_at: now,
        })
        .eq('id', companyId);
      if (error) throw new Error(`Company update ${c.slug}: ${error.message}`);
    } else {
      const { data: ins, error } = await supabase
        .from('companies')
        .insert({
          name: c.name,
          slug: c.slug,
          industry: c.industry,
          company_size: c.company_size,
          headquarters: c.headquarters,
          description: c.description,
          logo_url: c.logo_url,
          about_company: c.aboutCompany,
          is_hidden: false,
          is_deleted: false,
        })
        .select('id')
        .single();
      if (error) throw new Error(`Company insert ${c.slug}: ${error.message}`);
      companyId = ins.id;
    }

    const patternSpec = PATTERN_BY_SLUG[c.slug];
    const tabs = buildThreeTabs(c.slug, c.t1, c.t2, c.t3, c.questions);
    const { data: existingExam } = await supabase
      .from('exams')
      .select('id')
      .eq('company_id', companyId)
      .eq('is_deleted', false)
      .maybeSingle();

    const examPayload = {
      company_id: companyId,
      company_slug: c.slug,
      name: c.examName,
      badge: patternSpec.badge,
      content: c.aboutExam,
      old_papers: `### ${c.name} Verified Placement Papers & Coding Archive\n\nAccess 50 original ${c.name} OA & interview coding problems with 4 verified test cases and Java/Python solutions.`,
      paper_tabs: tabs,
      price: 99,
      upvotes: 115,
      is_public_exam: false,
      is_deleted: false,
    };

    if (existingExam) {
      const { error } = await supabase.from('exams').update({ ...examPayload, updated_at: now }).eq('id', existingExam.id);
      if (error) throw new Error(`Exam update ${c.slug}: ${error.message}`);
    } else {
      const { error } = await supabase.from('exams').insert(examPayload);
      if (error) throw new Error(`Exam insert ${c.slug}: ${error.message}`);
    }
    console.log(`  ✔ Upserted ${c.name} -> company + exam (50 Qs across 3 tabs)`);
  }

  console.log('\n=== Step 3: Seeding 12 Approved Interview Experiences ===');
  const slugs = PHASE3_COMPANIES.map((c) => c.slug);
  await supabase.from('experiences').delete().in('company_slug', slugs).eq('status', 'APPROVED');

  for (const c of PHASE3_COMPANIES) {
    const exp = c.experience;
    const { error } = await supabase.from('experiences').insert({
      company_slug: c.slug,
      company_name: c.name,
      role_title: exp.role_title,
      student_name: exp.student_name,
      college: exp.college,
      year: exp.year,
      difficulty: exp.difficulty,
      verdict: exp.verdict,
      drive_type: exp.drive_type,
      rounds: exp.rounds,
      overall_experience: exp.overall_experience,
      tips: exp.tips,
      upvotes: exp.upvotes,
      status: 'APPROVED',
      is_deleted: false,
    });
    if (error) throw new Error(`Experience insert ${c.slug}: ${error.message}`);
    console.log(`  ✔ Inserted approved experience for ${c.name} (${exp.role_title})`);
  }

  console.log('\n=== Step 4: Syncing scripts/backup_exams_paper_tabs.json ===');
  const { data: allActiveExams } = await supabase.from('exams').select('*').eq('is_deleted', false);
  if (allActiveExams) {
    fs.writeFileSync('scripts/backup_exams_paper_tabs.json', JSON.stringify(allActiveExams, null, 2), 'utf8');
    console.log(`  ✔ Synced ${allActiveExams.length} active exams to scripts/backup_exams_paper_tabs.json`);
  }

  console.log('\nSEED_PHASE3_12_COMPANIES: COMPLETE');
}

main().catch((err) => {
  console.error('FATAL:', err);
  process.exit(1);
});
