export const BATCH_5_PATTERNS = [
  {
    slug: 'pwc',
    badge: 'PwC AC & Digital Assessment 2026',
    title: 'PwC India (Acceleration Centers & Advisory) — Recruitment Process & Exam Pattern',
    overview:
      'PwC India and PwC Acceleration Centers (ACs) recruit engineering and management graduates into Digital Engineering, Cloud, Cybersecurity, Data & Analytics, and Risk Advisory practices through multi-section online tests on HirePro, Mettl, or SHL.',
    atAGlance: [
      ['Assessment Platforms', 'HirePro, Mercer Mettl, or SHL'],
      ['Total Duration', '90 – 120 minutes (Tech Track) | 50 – 60 minutes (Non-Tech Consulting)'],
      ['Sections', 'Quant, Logical, Verbal + CS/SQL MCQs + 1–2 Coding Problems (Tech)'],
      ['Negative Marking', 'None in standard drives (check test instructions at launch)'],
      ['Section Navigation', 'Fixed sectional timers; cross-section backtracking is restricted'],
    ],
    stages: [
      ['1', 'Online Aptitude & Tech Screening', 'Tests numerical reasoning, logical puzzles, verbal fluency, CS/SQL MCQs, and coding.', 'Yes'],
      ['2', 'Technical / Functional Interview', 'Focuses on resume projects, SQL joins/aggregations, OOPs, Cloud basics, or business cases.', 'Yes'],
      ['3', 'Managerial / Partner Round', 'Guesstimates, client-scenario tradeoffs, ethics, and domain depth.', 'Yes'],
      ['4', 'HR Discussion', 'Evaluates mobility across Acceleration Center hubs, communication, and offer alignment.', 'Yes'],
    ],
    flow: 'Online Test (90–120 mins) → Technical Interview → Managerial / Partner Case → HR → Offer',
    roles: [
      ['Associate / Technology Consultant (AC)', '₹6.0 – ₹9.5 LPA', 'Java/Python, SQL/DBMS, Cloud Fundamentals & Problem Solving'],
      ['Advisory / Risk Analyst', '₹5.5 – ₹8.5 LPA', 'Quantitative Aptitude, Data Interpretation, Excel/SQL & Case Reasoning'],
    ],
    examTable: [
      ['Quantitative & Numerical Reasoning', '15 – 20 Qs', '20 – 25 Mins', 'Medium: Percentages, Profit & Loss, Ratios, Time & Work, Data Interpretation charts'],
      ['Logical & Analytical Reasoning', '15 – 18 Qs', '20 Mins', 'Medium: Arrangements, Data Sufficiency, Syllogisms, Coding-Decoding'],
      ['Verbal Ability & SJT', '15 – 25 Qs', '20 Mins', 'Easy–Medium: Grammar, Reading Comprehension, Client Situational Judgement'],
      ['CS & SQL Fundamentals', '15 – 20 MCQs', '20 Mins', 'Medium: DBMS Normalization, SQL Joins, OOPs, OS, Computer Networks'],
      ['Coding Section (Tech Roles)', '1 – 2 Problems', '30 – 45 Mins', 'Easy–Medium: Arrays, Strings, Matrices, Hashing, Sorting'],
    ],
    deepDives: [
      {
        heading: 'Tech Cadre vs. Functional Advisory Assessment',
        summary: 'PwC Acceleration Centers add DBMS/SQL and coding rounds for B.Tech/MCA/M.Sc hires, while core finance/audit drives focus heavily on speed DI and verbal/SJT accuracy.',
        bullets: [
          'Expect scenario-driven SQL questions (GROUP BY, HAVING, window functions, and anomalies).',
          'Situational Judgement modules score workplace integrity, client confidentiality, and escalation discipline.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Round', details: 'Deep dive into final-year projects, OOPs design choices, SQL queries, and clean dry-runs.' },
      { round: 'Partner / HR Round', details: 'Evaluates consulting articulation, short business guesstimates, and location flexibility (Kolkata, Bengaluru, Hyderabad, Mumbai, Gurugram).' },
    ],
    prepTips: [
      'Drill timed Data Interpretation charts alongside DBMS normalization and SQL join problems.',
      'Be ready with structured 2-minute STAR stories and a clean market-sizing / guesstimate framework.',
    ],
    sources: [
      { label: 'PwC Campus Careers', url: 'https://www.pwc.com/gx/en/careers.html' },
      { label: 'PwC AC Assessment Pattern Overview', url: 'https://hitbullseye.com/pwc-placement-papers.php' },
    ],
  },
  {
    slug: 'kpmg',
    badge: 'KPMG & KGS Campus Drive 2026',
    title: 'KPMG India & KGS — Campus Placement Pattern, Syllabus & Interview Guide',
    overview:
      'KPMG India and KPMG Global Services (KGS) hire B.Tech, M.Tech, and commerce graduates into Technology Consulting, Cyber, Cloud, Risk Analytics, and Deal Advisory through HirePro, SHL, or AMCAT online assessments.',
    atAGlance: [
      ['Assessment Platforms', 'HirePro, SHL, or AMCAT'],
      ['Total Duration', '60 – 90 minutes'],
      ['Core Modules', 'Quant/DI, Logical Reasoning, Verbal, Psychometric SJT + CS/Coding (Tech)'],
      ['Negative Marking', 'None in most campus drives'],
      ['Interview Focus', 'Core DBMS/SQL, OOPs, Analytics/Case Studies, Resume walkthrough'],
    ],
    stages: [
      ['1', 'Online Cognitive & Tech Assessment', 'Screens speed/accuracy across aptitude, SJT, core CS MCQs, and 1–2 coding problems.', 'Yes'],
      ['2', 'Group Discussion / Mini Case', '8–12 candidate group exercise testing structured communication and collaboration.', 'Role-Dependent'],
      ['3', 'Technical / Functional Interview', '30–45 minute evaluation of SQL, Python/Java, OOPs, OS, and project work.', 'Yes'],
      ['4', 'Partner / HR Interview', 'Cultural fit, client readiness, and location preferences (Gurugram, Bengaluru, Pune, Kochi, Mumbai).', 'Yes'],
    ],
    flow: 'Online Test (60–90 mins) → GD / Case Discussion → Technical Interview → Partner / HR → Offer',
    roles: [
      ['Analyst / Associate Consultant (Tech)', '₹5.5 – ₹8.5 LPA', 'SQL, OOPs, Python/Java Logic & Cloud Fundamentals'],
      ['Data & Risk Advisory Analyst', '₹5.0 – ₹7.5 LPA', 'Quantitative DI, Logical Puzzles, SJT & Excel/SQL'],
    ],
    examTable: [
      ['Quantitative Aptitude & DI', '15 – 20 Qs', '20 Mins', 'Medium: Percentages, Ratios, Time-Speed-Distance, Simple/Compound Interest, Tables/Charts'],
      ['Logical Reasoning', '15 – 18 Qs', '18 Mins', 'Medium: Seating Arrangements, Blood Relations, Syllogisms, Series'],
      ['Verbal & Reading Comprehension', '15 – 20 Qs', '15 Mins', 'Easy–Medium: Sentence Correction, Reading Comprehension, Vocabulary'],
      ['Psychometric / SJT', '20 – 30 Items', '15 Mins', 'Behavioral alignment with client service and ethical judgment'],
      ['CS MCQs & Coding (Tech Roles)', '15 MCQs + 1–2 Code', '25 – 35 Mins', 'Easy–Medium: DBMS, OOPs, OS + Arrays/Strings/SQL problems'],
    ],
    deepDives: [
      {
        heading: 'What Eliminates Candidates in Round 1',
        summary: 'Time pressure across aptitude and DI plus tricky DBMS/OOP output MCQs decide most campus shortlists.',
        bullets: [
          'For GD rounds, summarize team viewpoints constructively rather than talking over peers.',
          'Tech interviewers prioritize working SQL queries and thorough explanations of resume projects over competitive DP.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Interview', details: '30–45 mins on DBMS joins, primary vs. unique keys, OOP polymorphism, and live pseudocode logic.' },
      { round: 'Partner & HR Round', details: 'Behavioral alignment, conflict resolution examples, and relocation flexibility.' },
    ],
    prepTips: [
      'Master SQL aggregations/joins, OOP principles, and OS fundamentals alongside timed DI sets.',
      'Prepare crisp explanations for every certification, tool, and project listed on your CV.',
    ],
    sources: [
      { label: 'KPMG India Careers Overview', url: 'https://kpmg.com/in/en/home/careers.html' },
      { label: 'GeeksforGeeks KPMG Recruitment Process', url: 'https://www.geeksforgeeks.org/kpmg-recruitment-process/' },
    ],
  },
  {
    slug: 'epam-systems',
    badge: 'EPAM Junior Engineer 2026',
    title: 'EPAM Systems India — Online Coding Assessment & Technical Hiring Pattern',
    overview:
      'EPAM Systems India recruits Junior Software Engineers and Test Automation Engineers via HackerRank, DoSelect, MyAnatomy, or CoCubes tests known for clean engineering benchmarks across OOPs, Java/Python internals, and 2–3 DSA problems.',
    atAGlance: [
      ['Assessment Platforms', 'HackerRank, DoSelect, or MyAnatomy'],
      ['Total Duration', '90 – 120 minutes'],
      ['Core Modules', '20–25 CS & Aptitude MCQs + 2–3 DSA Coding Problems'],
      ['Navigation Rules', 'Sectional timers; progressive locking prevents returning to completed sections'],
      ['Preferred Languages', 'Java, C++, Python, C (Java & Python heavily favored in interviews)'],
    ],
    stages: [
      ['1', 'Online Coding & MCQ Assessment', 'Core CS/OOP/Aptitude MCQs followed by 2–3 DSA problems with hidden edge cases.', 'Yes'],
      ['2', 'Group / Coding Walkthrough or Technical 1', 'In-depth evaluation of Clean Code, OOP design, Java/Python Collections, and DSA.', 'Yes'],
      ['3', 'Technical Interview 2', 'DBMS, OS, Multithreading, System Design basics, and live coding refactoring.', 'Yes'],
      ['4', 'HR / Managerial Round', 'Communication clarity, teamwork stories, and global client readiness.', 'Yes'],
    ],
    flow: 'Online Test (90–120 mins) → Technical Interview 1 → Technical Interview 2 → HR → Offer',
    roles: [
      ['Junior Software Engineer', '₹6.0 – ₹10.0 LPA', 'Clean OOPs, Java/Python Internals, DSA & Microservices Basics'],
      ['Junior Software Test Automation Engineer', '₹6.0 – ₹8.5 LPA', 'Core Java/Python, Automation Logic, SQL & Testing Fundamentals'],
    ],
    examTable: [
      ['Core CS, OOPs & Output MCQs', '20 – 25 Qs', '30 Mins', 'Medium: Java/Python output tracing, OOP polymorphism/constructors, DBMS, OS, CN, Quants'],
      ['Coding Problem 1', '1 Problem', '25 – 35 Mins', 'Easy–Medium: Arrays, Sliding Window, Two Pointers, HashMap frequency'],
      ['Coding Problems 2 & 3', '1 – 2 Problems', '45 – 55 Mins', 'Medium–Hard: Trees, Graph BFS/DFS, Stacks/Queues, Dynamic Programming'],
    ],
    deepDives: [
      {
        heading: 'Clean OOP & Hidden Test Case Rigor',
        summary: 'EPAM interviews expect readable, modular code—not hacky competitive snippets.',
        bullets: [
          'Expect MCQs specifically testing Java/Python reference semantics, exception handling, and recursion traces.',
          'Coding hidden test cases check O(N log N) or O(N) complexity bounds, empty inputs, and boundary overflow.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Round 1 & 2', details: 'Deep OOP principles (SOLID, Collections, Hashing internals), SQL queries, OS threads/deadlocks, and live coding.' },
      { round: 'HR Round', details: 'Assess willingness to collaborate across international engineering pods and project ownership.' },
    ],
    prepTips: [
      'Write modular helper methods and verify edge cases in Java or Python before submitting.',
      'Revise Java Collections / Python dictionaries, SQL indexing, and OS synchronization.',
    ],
    sources: [
      { label: 'EPAM Careers Engineering', url: 'https://www.epam.com/careers' },
      { label: 'PrepInsta EPAM Recruitment Syllabus', url: 'https://prepinsta.com/epam-recruitment-process/' },
    ],
  },
  {
    slug: 'publicis-sapient',
    badge: 'Publicis Sapient ASDE 2026',
    title: 'Publicis Sapient — ASDE Online Assessment & Interview Pattern',
    overview:
      'Publicis Sapient hires Associate Software Development Engineers (ASDE) for digital commerce, cloud, and platform engineering teams primarily through HackerRank assessments combining algorithmic coding with core CS and aptitude MCQs.',
    atAGlance: [
      ['Assessment Platform', 'HackerRank (Proctored)'],
      ['Total Duration', '90 – 120 minutes'],
      ['Structure', '2 Coding Problems + ~20–25 Core CS & Aptitude MCQs'],
      ['Coding Weightage', 'Clearing all or most hidden test cases is mandatory for shortlisting'],
      ['Interview Focus', 'DSA problem solving, OOP/Java/SQL, Agile & Core Values'],
    ],
    stages: [
      ['1', 'HackerRank Online Assessment', '2 algorithmic coding questions (Easy-Med + Med-Hard) plus 20–25 CS/Aptitude MCQs.', 'Yes'],
      ['2', 'Technical Interview 1', 'Live DSA coding on arrays, strings, hashing, and trees plus core OOPs/DBMS.', 'Yes'],
      ['3', 'Technical Interview 2', 'Project architecture deep-dive, API/database design, and code quality checks.', 'Yes'],
      ['4', 'Core Values / HR Interview', 'Agile collaboration, adaptability, and client-first ownership mindset.', 'Yes'],
    ],
    flow: 'HackerRank OA (90–120m) → Technical 1 → Technical 2 → Core Values / HR → Offer',
    roles: [
      ['Associate Software Development Engineer (ASDE)', '₹7.5 – ₹11.0 LPA', 'Full-Stack / Backend Engineering, Cloud & Digital Commerce'],
    ],
    examTable: [
      ['Core CS & Aptitude MCQs', '20 – 25 Qs', '25 – 30 Mins', 'Medium: OOPs, SQL queries/normalization, OS scheduling/deadlocks, Networks, Quants & Pseudocode'],
      ['Coding Question 1', '1 Problem', '30 Mins', 'Easy–Medium: Arrays, Strings, Two Pointers, HashMaps, Prefix Sums'],
      ['Coding Question 2', '1 Problem', '45 – 60 Mins', 'Medium–Hard: Greedy Intervals, Dynamic Programming, Stacks, Trees/Graphs'],
    ],
    deepDives: [
      {
        heading: 'Scoring Strategy in Publicis Sapient OAs',
        summary: 'Spend no more than 20 minutes on MCQs so you reserve 60+ minutes for optimizing both coding questions.',
        bullets: [
          'Frequent coding themes include sliding windows, interval merging, min-stack design, and DP subset/LCS variants.',
          'DBMS joins, virtual functions, and HTTP status codes appear consistently in the MCQ block.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Rounds', details: 'Explain time/space trade-offs aloud, write clean edge-case-safe code, and defend project API/schema choices.' },
      { round: 'Core Values Round', details: 'Structured behavioral scenarios measuring openness, collaboration, and iterative product delivery.' },
    ],
    prepTips: [
      'Target LeetCode Medium problems in sliding window, hashing, greedy scheduling, and basic DP.',
      'Be crisp on SQL joins, REST API design, and Java/C++ OOP nuances.',
    ],
    sources: [
      { label: 'Publicis Sapient Early Careers', url: 'https://www.publicissapient.com/careers' },
      { label: 'GeeksforGeeks Publicis Sapient Process', url: 'https://www.geeksforgeeks.org/publicis-sapient-interview-experience/' },
    ],
  },
  {
    slug: 'morgan-stanley',
    badge: 'Morgan Stanley Tech Analyst 2026',
    title: 'Morgan Stanley India — Technology Analyst OA Pattern (MCQs, Debugging & Coding)',
    overview:
      'Morgan Stanley hires Technology Analysts and Summer Analysts across its Mumbai and Bengaluru engineering centers through a distinctive 3-part assessment featuring Core CS/Aptitude MCQs, timed Code Debugging, and Algorithmic Coding on HackerRank, SHL, or Mettl.',
    atAGlance: [
      ['Assessment Platforms', 'HackerRank, SHL, or Mercer Mettl'],
      ['Total Duration', '90 – 120 minutes'],
      ['Unique Feature', 'Dedicated 7–10 Code Debugging round alongside MCQs & 2–3 Coding problems'],
      ['Test Format', 'Strict sectional timers across Aptitude/CS, Debugging, and Coding'],
      ['Difficulty Tier', 'Medium to Hard (Financial Systems & Low-Latency Engineering)'],
    ],
    stages: [
      ['1', 'Online Assessment (3 Modules)', '20–24 MCQs (20m) + 7–10 Debugging snippets (20m) + 2–3 Coding problems (50–60m).', 'Yes'],
      ['2', 'Technical Interview 1 (DSA & Core)', 'Live coding on arrays, trees, graphs, DP plus deep C++/Java memory & concurrency.', 'Yes'],
      ['3', 'Technical Interview 2 (Design / Projects)', 'OOP/System design fundamentals, SQL/concurrency, and resume engineering depth.', 'Yes'],
      ['4', 'Pro-Fit / HR Interview', 'Leadership, engineering ethics, risk awareness, and long-term fit.', 'Yes'],
    ],
    flow: 'OA [MCQs (20m) + Debugging (20m) + Coding (55m)] → Tech 1 → Tech 2 → Pro-Fit/HR → Offer',
    roles: [
      ['Technology Analyst (Full-Time)', '₹25 – ₹32 LPA', 'Low-Latency Trading Tech, Risk Platforms, Distributed Java/C++'],
      ['Technology Summer Analyst (Intern)', '₹85K – ₹1.0L / mo', 'DSA, Debugging, Core OS/DBMS & Backend Foundations'],
    ],
    examTable: [
      ['Aptitude & Core CS MCQs', '20 – 24 Qs', '20 Mins', 'Medium: OS Threads/Deadlocks, DBMS Indexing/SQL, Networks, OOPs, Probability & P&C'],
      ['Code Debugging Module', '7 – 10 Snippets', '20 Mins', 'Easy–Medium: Fix off-by-one loops, bounds, pointer/null flaws, overflow bugs in C++/Java/Python'],
      ['Algorithmic Coding', '2 – 3 Problems', '50 – 60 Mins', 'Medium–Hard: Sliding Window, Merge Intervals, DP (LCS/Knapsack), Graph/Tree Traversals'],
    ],
    deepDives: [
      {
        heading: 'How to Excel in the Code Debugging Round',
        summary: 'Debugging questions award high points per minute if you systematically check common failure modes before touching logic.',
        bullets: [
          'Inspect loop boundary inequalities (< vs <=), base-case returns, integer overflow, and uninitialized accumulators first.',
          'In MCQs, expect C++/Java memory semantics, SQL isolation levels, and TCP congestion questions.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Rounds 1 & 2', details: 'Heavy emphasis on Java/C++ internals (HashMap collisions, virtual tables, thread safety), SQL locking, and clean O(N log N) coding.' },
      { round: 'Pro-Fit / Hiring Manager', details: 'Tests ownership under pressure, attention to risk/correctness, and communication clarity.' },
    ],
    prepTips: [
      'Drill 20-minute timed code-debugging drills on loops, boundaries, overflow, and pointers.',
      'Master intervals, sliding windows, 2D DP, and OS multithreading/concurrency fundamentals.',
    ],
    sources: [
      { label: 'Morgan Stanley Technology Careers', url: 'https://www.morganstanley.com/people-opportunities/students-graduates' },
      { label: 'GeeksforGeeks Morgan Stanley Recruitment', url: 'https://www.geeksforgeeks.org/morgan-stanley-interview-experience/' },
    ],
  },
  {
    slug: 'de-shaw',
    badge: 'D. E. Shaw HackerRank OA 2026',
    title: 'D. E. Shaw India — SDE Intern & Full-Time Online Assessment Pattern',
    overview:
      'D. E. Shaw conducts one of the toughest quantitative-software Online Assessments in India on HackerRank, featuring narrative-rich algorithmic coding problems with strict per-problem lock-out timers that do not roll unused time forward.',
    atAGlance: [
      ['Assessment Platform', 'HackerRank (Strict Per-Problem Locking)'],
      ['Total Duration', '90 – 95 minutes (up to 120m in hybrid variants)'],
      ['Question Format', 'Pattern A: 3 Locked Coding (25m/35m/35m) | Pattern B: 2–3 Coding + 20 MCQs'],
      ['Timer Rule', 'Saved time on Q1 DOES NOT roll over; once submitted/expired you cannot revisit'],
      ['MCQ Marking (Hybrid)', '+2 for correct, −0.5 negative marking for wrong MCQs'],
    ],
    stages: [
      ['1', 'HackerRank OA (Locked Timers)', '2–3 Medium-Hard algorithmic coding problems + optional CS/Quant MCQs.', 'Yes'],
      ['2', 'Technical Interview 1', 'Deep DSA + mathematical optimization, edge cases, and C++/Java/Python internals.', 'Yes'],
      ['3', 'Technical Interview 2', 'System design, OS/DBMS concurrency, bit manipulation, and complex graph/DP problems.', 'Yes'],
      ['4', 'Hiring Manager / Final Round', 'Engineering judgment, problem decomposition under ambiguity, and cultural fit.', 'Yes'],
    ],
    flow: 'HackerRank OA (95m) → Technical Round 1 → Technical Round 2 → Hiring Manager → Offer',
    roles: [
      ['Member Technical Staff (SDE Full-Time)', '₹45 – ₹60+ LPA', 'Quantitative Systems, High-Frequency Engines, Distributed C++/Java/Python'],
      ['Software Engineering Intern', '₹1.5L – ₹2.0L / mo', 'Algorithms, Complexity Optimization & Core CS Fundamentals'],
    ],
    examTable: [
      ['Coding Q1 (Locked Timer)', '1 Problem', '25 Mins', 'Medium: Strings, Bit Manipulation, Custom Sorting, Sliding Window / Prefix Maps'],
      ['Coding Q2 (Locked Timer)', '1 Problem', '35 Mins', 'Medium–Hard: DP on arrays/strings, Greedy Intervals, Heaps, Binary Search on Answer'],
      ['Coding Q3 (Locked Timer)', '1 Problem', '35 Mins', 'Hard: Trees/Graphs (Tarjan/Dijkstra/Topo), Bitmask/Tree DP, Data Structure Design'],
      ['CS & Quant MCQs (Hybrid Drives)', '20 MCQs', '25 – 30 Mins', 'Hard (+2 / −0.5): OS Virtual Memory/Deadlocks, SQL Indexing, P&C, Probability'],
    ],
    deepDives: [
      {
        heading: 'Handling Non-Rollover Locked Problem Timers',
        summary: 'Unlike open HackerRank tests, each question timer is an isolated sprint.',
        bullets: [
          'Verify optimal O(N log N) or O(N) time complexity early; naive O(N^2) passes only sample tests and TLEs on hidden cases.',
          'Never guess blindly in hybrid MCQ rounds because −0.5 negative marking penalizes random choices.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Rounds', details: 'Expect live optimization of your own OA code, memory-layout/virtual-memory questions, and tricky algorithmic proofs.' },
      { round: 'Final / Manager Round', details: 'Evaluates rigor, clear technical articulation, and intellectual honesty.' },
    ],
    prepTips: [
      'Practice 3-problem 95-minute timed sets without jumping back between problems.',
      'Master bit manipulation, monotonic queues, DP optimizations, and graph algorithms (Dijkstra/DSU/Tarjan).',
    ],
    sources: [
      { label: 'D. E. Shaw India Careers', url: 'https://www.deshawindia.com/careers' },
      { label: 'GeeksforGeeks D. E. Shaw Archive', url: 'https://www.geeksforgeeks.org/de-shaw-interview-experience/' },
    ],
  },
  {
    slug: 'phonepe',
    badge: 'PhonePe FinTech SDE OA 2026',
    title: 'PhonePe — SDE Campus Online Assessment, Pattern & Interview Guide',
    overview:
      'PhonePe screens campus and early-career Software Engineers through high-bar assessments on HackerRank, DoSelect, or CodeSignal emphasizing high-scale fintech algorithmic efficiency, SQL/DBMS integrity, and OS concurrency.',
    atAGlance: [
      ['Assessment Platforms', 'HackerRank, DoSelect, or CodeSignal'],
      ['Total Duration', '90 – 120 minutes'],
      ['Format Variants', '2–3 Medium-Hard Coding Problems OR Hybrid (CS/Aptitude MCQs + 2 Coding)'],
      ['Complexity Focus', 'Strict TLE bounds require O(N log N) or O(N) solutions'],
      ['Domain Themes', 'Payment ledgers, rate limiting, intervals, graph routing, SQL metrics'],
    ],
    stages: [
      ['1', 'Online Coding & Core Assessment', '2–3 Medium-Hard coding problems (+ DBMS/OS/CN/Quant MCQs in hybrid drives).', 'Yes'],
      ['2', 'Technical Interview 1 (PS/DS)', 'Live problem solving on arrays, trees, graphs, binary search on answer, and DP.', 'Yes'],
      ['3', 'Technical Interview 2 (LLD / Core CS)', 'Machine coding or low-level design + DBMS transactions, ACID, and multithreading.', 'Yes'],
      ['4', 'Hiring Manager Round', 'Architecture ownership, payment reliability mindset, and behavioral alignment.', 'Yes'],
    ],
    flow: 'Online Assessment (90–120m) → PS/DS Round → LLD / Core CS Round → Hiring Manager → Offer',
    roles: [
      ['Software Engineer (SDE-1)', '₹28 – ₹36 LPA', 'UPI Payment Switches, High-Throughput Java/Go Systems, Distributed Ledgers'],
    ],
    examTable: [
      ['Quant & Analytical Aptitude (Hybrid)', '10 – 15 Qs', '15 Mins', 'Medium: Probability, P&C, Number Systems, Data Interpretation'],
      ['Core CS & SQL MCQs (Hybrid)', '15 – 20 Qs', '25 Mins', 'Medium–Hard: DBMS ACID/Isolation/SQL, OS Deadlocks/Paging, DSA Complexity, Networks'],
      ['Coding Problems', '2 – 3 Problems', '60 – 75 Mins', 'Medium–Hard: Binary Search on Answer, Graphs (Dijkstra/Topo), Sliding Window, DP'],
    ],
    deepDives: [
      {
        heading: 'Scoring Partial Credit & Passing Hidden Suites',
        summary: 'PhonePe’s hidden test cases specifically target maximum constraint edges and integer overflow.',
        bullets: [
          'Use 64-bit longs for rupee/paise ledger sums and multi-day stream aggregations.',
          'Practice interval rate-limiting, shortest-path routing, and priority-queue scheduling.',
        ],
      },
    ],
    interviews: [
      { round: 'PS/DS & LLD Rounds', details: 'Expect object-oriented machine design (rate limiter, wallet ledger, cache) alongside optimal graph/DP coding.' },
      { round: 'Hiring Manager', details: 'Focuses on concurrency pitfalls, idempotency keys, and handling real production scale.' },
    ],
    prepTips: [
      'Master binary search on answer, Dijkstra/topological sort, and hash/prefix optimizations.',
      'Be rock-solid on SQL transactions, isolation levels, and concurrent locking.',
    ],
    sources: [
      { label: 'PhonePe Engineering Careers', url: 'https://www.phonepe.com/careers/' },
      { label: 'GeeksforGeeks PhonePe Interview Guide', url: 'https://www.geeksforgeeks.org/phonepe-interview-experience/' },
    ],
  },
  {
    slug: 'swiggy',
    badge: 'Swiggy SDE-1 & Logistics OA 2026',
    title: 'Swiggy — Online Assessment Pattern, Coding Themes & Interview Process',
    overview:
      'Swiggy assesses SDE-1 and intern candidates on HackerRank using hyperlocal logistics-inspired algorithmic challenges (rider dispatch, restaurant batching, delivery graphs, interval scheduling) often paired with SQL and Core CS checks.',
    atAGlance: [
      ['Assessment Platform', 'HackerRank'],
      ['Total Duration', '75 – 90 minutes'],
      ['Structure', 'Pattern A: 2–3 Coding (+ optional SQL) | Pattern B: ~25–30 MCQs + 2 Coding'],
      ['Problem Domains', 'Delivery routing graphs, greedy interval profit, heaps, sliding windows'],
      ['Complexity Standard', 'O(N log N) or O(N) required to clear hidden test suites'],
    ],
    stages: [
      ['1', 'HackerRank Online Assessment', '2–3 domain-wrapped coding problems (+ CS/SQL/Aptitude MCQs in campus drives).', 'Yes'],
      ['2', 'Technical Interview 1 (DSA)', 'Live problem solving with focus on graphs, trees, heaps, and clean complexity proofs.', 'Yes'],
      ['3', 'Technical Interview 2 (LLD / Backend)', 'Machine coding / LLD (e.g., food-order/rider dispatch), DBMS, and caching.', 'Yes'],
      ['4', 'Hiring Manager Round', 'System scalability, project deep dives, and Swiggy leadership principles.', 'Yes'],
    ],
    flow: 'HackerRank OA (75–90m) → DSA Round → LLD & Core CS → Hiring Manager → Offer',
    roles: [
      ['Software Development Engineer I (SDE-1)', '₹24 – ₹34 LPA', 'Logistics Dispatch, Instamart Supply Chain, Real-Time Backend Services'],
    ],
    examTable: [
      ['Aptitude & Reasoning (Mixed Drives)', '15 – 20 Qs', '20 Mins', 'Medium: Time-Speed-Distance, DI, Ratios, Logical Puzzles'],
      ['Core CS & SQL MCQs', '10 – 15 Qs', '15 Mins', 'Medium: SQL GROUP BY/JOIN metrics, ACID, OS Deadlocks, OOPs'],
      ['Coding Problems', '2 – 3 Problems', '60 – 75 Mins', 'Easy–Hard: Graph BFS/Dijkstra, Greedy Interval DP, Priority Queues, Sliding Window'],
    ],
    deepDives: [
      {
        heading: 'Swiggy’s Signature Logistics Problem Framing',
        summary: 'Even classic problems arrive dressed as rider pickup-drop tips, dark-store picking, or restaurant ETA routes.',
        bullets: [
          'Strip the narrative quickly into canonical structures: weighted intervals (DP + binary search), multi-source BFS, or min-heaps.',
          'For SQL rounds, practice late-delivery SLA percentages using CASE WHEN, JOINs, and GROUP BY.',
        ],
      },
    ],
    interviews: [
      { round: 'DSA & Machine Coding', details: 'Design clean modular classes (Order, Rider, DispatchManager) and solve graph/heap optimizations live.' },
      { round: 'Hiring Manager', details: 'Deep-dive into backend bottlenecks, concurrency, and fast iterative problem ownership.' },
    ],
    prepTips: [
      'Drill weighted job/delivery scheduling DP, multi-source BFS, Dijkstra, and priority queues.',
      'Rehearse clean LLD design patterns (Strategy, Factory, Observer) for Interview 2.',
    ],
    sources: [
      { label: 'Swiggy Bytes & Careers', url: 'https://careers.swiggy.com/' },
      { label: 'GeeksforGeeks Swiggy SDE Process', url: 'https://www.geeksforgeeks.org/swiggy-interview-experience/' },
    ],
  },
  {
    slug: 'freshworks',
    badge: 'Freshworks SaaS Engineer OA 2026',
    title: 'Freshworks — Campus Placement Exam Pattern, Coding & LLD Guide',
    overview:
      'Freshworks recruits fresher Software Engineers for its enterprise SaaS suite (Freshdesk, Freshservice, Freshsales) via HackerRank or Mettl tests emphasizing DSA problem solving, SQL/DBMS queries, and clean object-oriented design.',
    atAGlance: [
      ['Assessment Platforms', 'HackerRank or Mercer Mettl'],
      ['Total Duration', '75 – 90 minutes'],
      ['Question Mix', '2–4 Coding Problems (Easy to Med-Hard) + Core CS / SQL MCQs'],
      ['Key Cutoff', 'Full hidden-test clearance on 2–3 problems typically needed'],
      ['Engineering DNA', 'Multi-tenant SaaS, SQL analytics, OOP/LLD, REST APIs'],
    ],
    stages: [
      ['1', 'Online Coding & CS Assessment', '2–4 coding challenges plus OOP, DBMS/SQL, OS, and CN multiple-choice questions.', 'Yes'],
      ['2', 'Technical Interview 1 (DSA & CS)', 'Live coding on arrays, strings, trees, linked lists, and recursion.', 'Yes'],
      ['3', 'Technical Interview 2 (LLD & Databases)', 'Object-oriented system extension, SQL window functions/joins, and web architecture.', 'Yes'],
      ['4', 'Hiring Manager & HR', 'Product curiosity, SaaS reliability mindset, and Chennai/Bengaluru/Hyderabad fit.', 'Yes'],
    ],
    flow: 'Online Test (75–90m) → DSA Round → LLD & SQL Round → Hiring Manager & HR → Offer',
    roles: [
      ['Software Engineer (Freshworks Academy / Campus)', '₹12 – ₹18 LPA', 'Ruby/Java/Go SaaS Backends, SQL Data Stores & Frontend Platforms'],
    ],
    examTable: [
      ['CS & SQL Fundamentals MCQs', '15 – 20 Qs', '20 Mins', 'Medium: SQL Joins/Window Functions, Normalization, OOPs, OS Threads, HTTP/REST'],
      ['Coding Section', '2 – 4 Problems', '55 – 70 Mins', 'Easy–Hard: Arrays, Strings, Two Pointers, Stacks/Queues, Trees, DP & Interval Merging'],
    ],
    deepDives: [
      {
        heading: 'Database & SaaS Design Emphasis',
        summary: 'Because Freshworks runs multi-tenant enterprise workflows, SQL mastery and clean class design carry outsized weight.',
        bullets: [
          'Revise ROW_NUMBER(), RANK(), composite indexing, and N+1 query elimination in relational DBs.',
          'Be comfortable debugging edge cases on strings, trees, and JSON/ticket-routing intervals.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical 1 & 2', details: 'Pair coding on DSA problems, followed by schema/API extension for a ticketing or SLA workflow.' },
      { round: 'Manager & HR', details: 'Values customer empathy, clean maintainable code, and end-to-end ownership.' },
    ],
    prepTips: [
      'Solve medium array, string, linked list, tree, and interval problems cleanly under 75 minutes.',
      'Practice SQL window functions alongside REST API status codes and multi-tenant isolation concepts.',
    ],
    sources: [
      { label: 'Freshworks Careers', url: 'https://www.freshworks.com/company/careers/' },
      { label: 'GeeksforGeeks Freshworks Archive', url: 'https://www.geeksforgeeks.org/freshworks-interview-experience/' },
    ],
  },
  {
    slug: 'mu-sigma',
    badge: 'Mu Sigma MuApt Pattern 2026',
    title: 'Mu Sigma — MuApt Trainee Decision Scientist Pattern & Selection Process',
    overview:
      'Mu Sigma screens Trainee Decision Scientist applicants using MuApt (Mu Sigma Aptitude and Personality Test) on HirePro, CoCubes, or DoSelect, prioritizing analytical problem framing, data interpretation, basic pseudocode, and behavioral consistency over heavy competitive coding.',
    atAGlance: [
      ['Assessment Name', 'MuApt (Mu Sigma Aptitude & Personality Test)'],
      ['Platforms', 'HirePro, CoCubes, or DoSelect'],
      ['Total Duration', '45 – 90 minutes (28 – 48 Core Qs + Personality module)'],
      ['Negative Marking', 'None (attempt every analytical question)'],
      ['Signature Domains', 'Aptus, Latus, Communis, Tekhne (Pseudocode/SQL), Industria, Personalis'],
    ],
    stages: [
      ['1', 'MuApt Online Assessment', 'Multi-domain aptitude, logical puzzles, verbal, pseudocode/SQL, and behavioral profiling.', 'Yes'],
      ['2', 'Video Synthesis / Group Exercise', 'Analyze an ambiguous business dataset/case and articulate structured trade-offs clearly.', 'Yes'],
      ['3', 'Personal Interviews (Tech + Case + HR)', 'Guesstimates, puzzles, SQL/Python analytics logic, and resilience under stress-case questioning.', 'Yes'],
    ],
    flow: 'MuApt Test (45–90m) → Video / Group Case Synthesis → Case & Technical Interviews → Offer',
    roles: [
      ['Trainee Decision Scientist', '₹5.0 – ₹7.5 LPA (+ Multi-Year Growth)', 'Decision Sciences, Statistical Analytics, SQL/Python & Business Framing'],
    ],
    examTable: [
      ['Aptus (Quant & DI)', '10 – 15 Qs', '15 – 20 Mins', 'Medium: Probability, Progressions, Percentages, Profit/Loss, Multi-chart Data Interpretation'],
      ['Latus (Logical & Data Sufficiency)', '10 – 12 Qs', '15 Mins', 'Medium–Hard: Seating Puzzles, Lateral Reasoning, Data Sufficiency, Critical Logic'],
      ['Communis & Industria (Verbal/Business)', '10 – 12 Qs', '15 Mins', 'Medium: Business Passage Inference, Grammar, Industry Case Comprehension'],
      ['Tekhne (Pseudocode & SQL/Python)', '5 – 8 Qs', '10 – 15 Mins', 'Easy–Medium: Loop/Recursion dry-runs, SQL queries, Python/OOP output tracing'],
      ['Personalis (Personality Profile)', '30 – 45 Items', '15 – 20 Mins', 'Unscored right/wrong; strictly checks consistency with learning agility and ambiguity tolerance'],
    ],
    deepDives: [
      {
        heading: 'How MuApt Differs from Coding OAs',
        summary: 'Mu Sigma prioritizes structured reasoning under ambiguity and consistent personality traits over advanced Graph DP.',
        bullets: [
          'Answer Personalis consistently—contradictory responses across similar behavioral prompts hurt shortlisting.',
          'Revise Bayes/conditional probability, data sufficiency rules, and SQL aggregation basics for interviews.',
        ],
      },
    ],
    interviews: [
      { round: 'Case & Synthesis Rounds', details: 'Expect open-ended business problems (e.g., "Why did e-commerce cart conversion drop 12%?") requiring MECE metric trees.' },
      { round: 'Tech & Culture Interview', details: 'Covers SQL joins, Python data manipulation, basic statistics/probability puzzles, and adaptability.' },
    ],
    prepTips: [
      'Practice Data Sufficiency, Conditional Probability, and Data Interpretation graphs.',
      'Rehearse structured problem-framing frameworks (Define Problem → Hypotheses → Metrics → Recommendation).',
    ],
    sources: [
      { label: 'Mu Sigma Careers', url: 'https://www.mu-sigma.com/careers' },
      { label: 'FacePrep Mu Sigma MuApt Guide', url: 'https://www.faceprep.in/mu-sigma/mu-sigma-recruitment-process/' },
    ],
  },
  {
    slug: 'texas-instruments',
    badge: 'TI Campus Assessment 2026',
    title: 'Texas Instruments India — Embedded Software, Digital & Analog Placement Pattern',
    overview:
      'Texas Instruments India conducts highly specialized campus tests via HirePro or WeCP consisting of a Common Aptitude block plus up to two chosen technical domain tracks (Embedded Software, Digital Design, or Analog Design), featuring negative marking to reward deep conceptual rigor.',
    atAGlance: [
      ['Assessment Platforms', 'HirePro or WeCP'],
      ['Total Duration', '75 – 90 minutes (Common Aptitude + 1–2 chosen Domain Sections)'],
      ['Negative Marking', 'Yes — avoid blind guessing on tricky circuit/pointer MCQs'],
      ['Profile Tracks', 'Embedded Software, Digital Design, Analog Design (up to 2 selectable)'],
      ['Core Weightage', 'Embedded C/Pointers/Bitwise, Digital FSMs, OS Scheduling, Analog Circuits'],
    ],
    stages: [
      ['1', 'Online Technical & Aptitude Test', 'Common Aptitude (~15 Qs) + Profile-Specific Technical MCQs (+ C coding for Embedded).', 'Yes'],
      ['2', 'Technical Interview 1 (Track Deep Dive)', 'Hands-on evaluation of Embedded C, bit manipulation, OS ISRs, or Digital/Analog fundamentals.', 'Yes'],
      ['3', 'Technical Interview 2 (System & Projects)', 'Thorough cross-questioning on hardware/firmware projects, timing, DMA, and edge bugs.', 'Yes'],
      ['4', 'Hiring Manager / HR Round', 'Engineering rigor, collaborative problem-solving, and Bengaluru hub alignment.', 'Yes'],
    ],
    flow: 'Aptitude + Domain Test (75–90m) → Technical Track 1 → Technical System/Project 2 → HR → Offer',
    roles: [
      ['Embedded Software Engineer', '₹22 – ₹30 LPA', 'Bare-Metal C, RTOS/ISRs, Bitwise Registers, SPI/I2C/UART & Memory Layout'],
      ['Digital / Analog Design Engineer', '₹24 – ₹32 LPA', 'RTL/FSM Timing, Verilog, Op-Amps, MOSFETs & Mixed-Signal Verification'],
    ],
    examTable: [
      ['Common Quantitative & Logical Aptitude', '10 – 20 Qs', '20 Mins', 'Medium: Time & Work, Speed/Distance, P&C, Probability, Puzzles, Series'],
      ['Embedded C & Firmware Track', '20 – 25 MCQs', '30 – 35 Mins', 'Hard: Pointers, volatile/static/const, Struct Padding, Bitwise Masking, OS Deadlocks/ISRs'],
      ['Digital / Core Architecture MCQs', '15 – 20 MCQs', '25 Mins', 'Medium–Hard: K-Maps, FSMs, Setup/Hold Timing, Cache/Pipelines, Blocking vs Non-blocking'],
      ['C / C++ Coding (Software/Embedded)', '1 – 2 Problems', '25 – 30 Mins', 'Medium: Bit-register manipulation, Ring buffers, Linked lists, Pointer-safe arrays'],
    ],
    deepDives: [
      {
        heading: 'Embedded Software & Digital Verification Hotspots',
        summary: 'TI evaluates genuine low-level engineering intuition rather than boilerplate framework trivia.',
        bullets: [
          'Master volatile hardware registers, endianness conversion, bit-field packing, and structure alignment padding.',
          'For Digital questions, drill setup/hold violations, Mealy/Moore state minimization, and 2-FF synchronizers.',
        ],
      },
    ],
    interviews: [
      { round: 'Domain Interviews', details: 'Expect whiteboarding C bit macros, interrupt latency debugging, or Op-Amp / FSM timing derivation directly from fundamentals.' },
      { round: 'HR / Fit Round', details: 'Reviews project ownership, precision in verification, and long-term semiconductor interest.' },
    ],
    prepTips: [
      'Master C pointers, bitwise shifts/masks, memory sections (.text/.data/.bss/stack/heap), and RTOS synchronization.',
      'Only answer MCQs when confident due to negative marking.',
    ],
    sources: [
      { label: 'Texas Instruments India University Hiring', url: 'https://careers.ti.com/students-and-graduates/' },
      { label: 'GeeksforGeeks TI Recruitment Pattern', url: 'https://www.geeksforgeeks.org/texas-instruments-interview-experience/' },
    ],
  },
  {
    slug: 'bosch',
    badge: 'Bosch BGSW Recruitment 2026',
    title: 'Bosch (BGSW India) — Fresher Online Assessment, Syllabus & Interview Pattern',
    overview:
      'Bosch Global Software Technologies (BGSW) conducts proctored campus assessments on HirePro, AMCAT, or SHL targeting CSE/IT and ECE/EEE graduates for Automotive Software, ADAS, EV Mobility, Cloud, and Embedded Systems roles.',
    atAGlance: [
      ['Assessment Platforms', 'HirePro, AMCAT, or SHL (Audio/Video Proctored)'],
      ['Total Duration', '90 – 120 minutes'],
      ['Negative Marking', 'Typically 0.25 negative marks per wrong MCQ in HirePro patterns'],
      ['Section Navigation', 'Section-locked: once a section expires/submits you cannot return'],
      ['Core Domains', 'Quant, Logical, Verbal + 25–35 C/Embedded/CS MCQs + 2 Coding Problems'],
    ],
    stages: [
      ['1', 'Proctored Online Assessment', 'Aptitude (Quant/Logical/Verbal) + Technical MCQs (C, OS, DBMS, Electronics) + 2 Coding problems.', 'Yes'],
      ['2', 'Technical Interview', 'Strong focus on C pointers, storage classes, OOPs/DBMS, Embedded/CAN basics, and projects.', 'Yes'],
      ['3', 'HR Interview', 'Values Bosch mobility engineering culture, location flexibility (Bengaluru, Coimbatore, Pune, Hyderabad), and fit.', 'Yes'],
    ],
    flow: 'Proctored OA (90–120m) → Technical Interview → HR Interview → Offer',
    roles: [
      ['Associate Software Engineer (CSE/IT)', '₹5.0 – ₹7.5 LPA', 'C/C++/Java, Data Structures, DBMS/SQL, Cloud & Automotive Apps'],
      ['Embedded / Automotive Software Engineer (ECE/EEE)', '₹5.5 – ₹8.0 LPA', 'Embedded C, Microcontrollers, CAN/LIN Protocols & Digital Logic'],
    ],
    examTable: [
      ['Quantitative Aptitude', '14 – 20 Qs', '20 Mins', 'Medium: Number Systems, Percentages, Ratios, Time & Work, P&C, Probability'],
      ['Logical & Verbal Ability', '25 – 32 Qs', '30 Mins', 'Easy–Medium: Arrangements, Syllogisms, DI, Error Spotting, Reading Comprehension'],
      ['Technical MCQs (C, Core CS & Embedded)', '25 – 35 Qs', '30 – 35 Mins', 'Medium–Hard: C Pointers/Storage Classes, Bitwise, DSA, OS, DBMS, Digital Logic/Microcontrollers'],
      ['Coding Section', '2 Problems', '30 – 45 Mins', 'Easy–Medium: Arrays, Strings, Matrices, Pointers, Hashing & Sorting'],
    ],
    deepDives: [
      {
        heading: 'Why C Programming & Negative Marking Matter Most',
        summary: 'BGSW places exceptionally high weightage on pointer outputs, storage classes (static/extern/register), and embedded fundamentals.',
        bullets: [
          'Remember 0.25 negative marking rules on HirePro drives—skip wildly speculative C output guesses.',
          'Coding questions favor bug-free iteration over arrays, strings, ring buffers, and simple frequency maps.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Round', details: 'C pointer arithmetic, volatile/static keywords, OOPs vs procedural design, SQL queries, and final-year embedded/software project walk-through.' },
      { round: 'HR Round', details: 'Long-term engineering growth, teamwork examples, and readiness for automotive R&D hubs.' },
    ],
    prepTips: [
      'Drill tricky C pointer, array decay, and struct/union MCQs thoroughly.',
      'Pace yourself within locked sectional timers and verify boundary conditions on both coding problems.',
    ],
    sources: [
      { label: 'Bosch Global Software Technologies Careers', url: 'https://www.bosch-softwaretechnologies.com/en/career/' },
      { label: 'GeeksforGeeks Bosch BGSW Pattern', url: 'https://www.geeksforgeeks.org/bosch-interview-experience/' },
    ],
  },
];
