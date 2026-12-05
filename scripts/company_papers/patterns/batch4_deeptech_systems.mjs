export const BATCH_4_PATTERNS = [
  {
    slug: 'nvidia',
    badge: 'NVIDIA Systems & Deep Tech 2026',
    title: 'NVIDIA Campus Recruitment (Systems Software / Hardware) — C, OS & Architecture Pattern',
    overview:
      'NVIDIA’s campus OA (HackerRank / CodeSignal, 60–90 mins) diverges sharply from generic SaaS tests by probing low-level C/C++ pointers, memory allocation, bitwise masking, volatile/static qualifiers, OS synchronization, and Computer Architecture (caches & pipelining) alongside 2–3 Coding/Debugging tasks.',
    atAGlance: [
      ['Assessment Platforms', 'HackerRank (primary) or CodeSignal (strict anti-cheating proctoring)'],
      ['Duration', '60 to 90 minutes (internships vs. full-time Systems/Hardware tracks)'],
      ['Format', 'Core Systems/Architecture/C MCQs & Output Prediction + 2–3 Coding / Debugging Problems'],
      ['Preferred Languages', 'C and C++ strongly preferred for Systems/Driver roles (Java/Python permitted on select loops)'],
    ],
    stages: [
      ['1', 'HackerRank / CodeSignal Online Test', 'Low-level C/C++ output & OS/Arch MCQs + 2–3 Coding/Optimization tasks (60–90 mins).', 'Yes'],
      ['2', 'Technical Interview 1 (Systems & C/C++)', 'Pointer/memory debugging, bitwise manipulation, OS scheduling/mutexes & array/linked-list coding.', 'Yes'],
      ['3', 'Technical Interview 2 (Architecture / GPU / Projects)', 'Cache locality, pipelining hazards, virtual memory, multithreading & domain project depth.', 'Yes'],
      ['4', 'Hiring Manager / HR Round', 'Team fit (Driver/CUDA/Linux Kernel/ASIC/DL Systems) and engineering bar check.', 'Yes'],
    ],
    flow: 'HackerRank Systems OA (60–90m) → Technical 1 (C/OS/DSA) → Technical 2 (Architecture/Projects) → HM / HR',
    roles: [
      ['Systems Software Engineer (New Grad)', '~₹32.00 – ₹45.00+ LPA (Total Comp)', 'C/C++ internals, OS synchronization, bit manipulation & cache/memory awareness'],
      ['ASIC / Verification / Hardware Track', '~₹30.00 – ₹42.00+ LPA', 'Digital Logic, Flip-flops, Pipelining, Cache mapping & Verilog/Embedded C'],
    ],
    examTable: [
      ['C / C++ & Output MCQs', 'Core Systems Subset', 'Part of 60–90m', 'Pointer arithmetic (*p++ vs (*p)++), function pointers, malloc/free leaks, volatile/static/extern, macros'],
      ['OS & Computer Architecture MCQs', 'Core Systems Subset', 'Part of 60–90m', 'Mutexes/Semaphores, Deadlocks, Virtual Memory/Paging, Cache mapping & hit/miss math, Pipelining, Digital Logic'],
      ['Coding & Debugging Problems', '2 – 3 Problems', 'Part of 60–90m', 'Easy–Hard: Bit manipulation, in-place array/pointer parsing, Linked Lists, Stacks/Queues, Grid BFS/DFS'],
    ],
    deepDives: [
      {
        heading: 'Low-Level Memory & Computer Architecture Focus',
        summary:
          'NVIDIA expects systems freshers to understand stack vs. heap layouts, compiler optimizations, and cache-friendly data access.',
        bullets: [
          'Revise pointer-to-array vs. array-of-pointers syntax, bitwise set/clear/toggle masks, and endianness/alignment behavior.',
          'For Hardware/Systems Software loops, refresh Direct-Mapped vs. Set-Associative cache miss rates and pipeline hazard types.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Rounds 1 & 2', details: 'Live C/C++ coding, bit-manipulation routines, producer-consumer synchronization, virtual memory paging, and GPU/systems projects.' },
    ],
    prepTips: [
      'Practice coding linked-list/bitmask routines directly in C/C++ without relying purely on Python.',
      'Rehearse tricky pointer/macro output prediction questions and OS deadlock/cache calculations.',
    ],
    sources: [
      { label: 'Lodely — NVIDIA Online Assessment Overview', url: 'https://www.lodely.com/companies/nvidia/online-assessment' },
      { label: 'GeeksforGeeks — NVIDIA Systems Software Engineer Test & Interview', url: 'https://www.geeksforgeeks.org/interview-experiences/nvidia-interview-experience-for-system-software-engineer-internshipon-campus/' },
      { label: 'Dronacharya — NVIDIA Campus Assessment Syllabus', url: 'https://dronacharya.ai/campus/companies/nvidia/online-assessment' },
    ],
  },
  {
    slug: 'qualcomm',
    badge: 'Qualcomm Core Tech OA 2026',
    title: 'Qualcomm Campus Hiring (SWE / Embedded / VLSI) — Section-Timed OA Pattern',
    overview:
      'Qualcomm runs a strictly section-timed 90–120 minute campus assessment (~50–65 total items) via HackerRank or HirePro, splitting across Quantitative/Logical Aptitude (15–20 Qs), C Programming & Pointers (15–20 Qs), Branch Technical (OS/CN/DBMS vs. Digital/VLSI), and 1–3 Coding tasks.',
    atAGlance: [
      ['Platforms Used', 'HackerRank / HirePro (Webcam & Secure Mode Proctored)'],
      ['Total Duration', '90 to 120 minutes (~50 to 65 total questions)'],
      ['Navigation Rules', 'Sectional timing strictly enforced — typically zero free jumping back after a module locks'],
      ['Branch Tracks', 'Technical section adapts cleanly between CSE/IT (OS/CN/DBMS) and ECE/VLSI (Digital Logic/FSM/CMOS)'],
    ],
    stages: [
      ['1', 'Qualcomm Online Assessment (4 Sections)', 'Aptitude (15–20 Qs) + C Programming (15–20 Qs) + CS/VLSI Branch Core (15–20 Qs) + 1–3 Coding tasks.', 'Yes'],
      ['2', 'Technical Interview 1 (C & OS / Digital)', 'Bitwise C coding, pointers/dangling memory, RTOS/threads/deadlocks (or FSM/setup-hold timing).', 'Yes'],
      ['3', 'Technical Interview 2 (DSA & Core Systems)', 'Tree/LinkedList algorithms, interrupt handling, networking/modem protocols & project architecture.', 'Yes'],
      ['4', 'HR / Managerial Interview', 'Team alignment (Modem/Snapdragon/OS/ASIC) and relocation discussion.', 'Yes'],
    ],
    flow: 'Section-Timed OA (90–120m: Apti + C + Branch Core + Coding) → Technical 1 → Technical 2 → HR',
    roles: [
      ['Engineer / Software (Embedded & Linux)', '~₹18.00 – ₹28.00+ LPA (Total Comp)', 'Mastery of C pointers, bitwise ops, OS synchronization & Trees/Lists'],
      ['Hardware / VLSI / Digital Engineer', '~₹18.00 – ₹28.00+ LPA', 'Combinational/Sequential Digital Design, K-Maps, FSMs, CMOS & Static Timing'],
    ],
    examTable: [
      ['Aptitude & Logical Reasoning', '15 – 20 Questions', '20 – 30 Mins', 'Number Systems, Percentages, Ratios, TSD, Venn Diagrams, DI, Series & Puzzles'],
      ['C Programming & Output Tracing', '15 – 20 Questions', '20 – 30 Mins', 'Double/function pointers, malloc/calloc, structs/unions, volatile/static/extern, bitwise shifts & masks'],
      ['Technical Domain (Branch-Specific)', '15 – 20 Questions', '20 – 30 Mins', 'CS: OS Mutex/Deadlocks/Virtual Mem, CN (TCP/UDP), DBMS | ECE: Flip-flops, FSM, CMOS, SRAM/DRAM, Verilog'],
      ['Coding / Algorithm Section', '1 – 3 Problems', '30 – 60 Mins', 'Easy–Medium/Hard in C/C++/Java/Python: Arrays, Strings, Trees (Diameter/Traversals), Graphs & Bitwise tasks'],
    ],
    deepDives: [
      {
        heading: 'Mastering Qualcomm’s Aggressive Per-Question Timing',
        summary:
          'Giving under 1.5 minutes per MCQ across 3 distinct MCQ blocks means speed on C output tracing and OS synchronization directly guards your sectional cutoffs.',
        bullets: [
          'CS applicants should revise Race Conditions, Deadlocks, Virtual Memory Paging, and C Undefined Behavior thoroughly.',
          'ECE/EEE applicants must lock down Flip-Flop conversions, Setup/Hold time constraints, and Finite State Machines.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Rounds 1 & 2', details: 'Implement bitwise C operations live, debug pointer bugs, explain OS thread synchronization, and solve Tree/Linked List DSA.' },
    ],
    prepTips: [
      'Drill 20–25 minute C-pointer & OS concurrency speed tests so you never time out on sectional clocks.',
      'Rehearse setting/clearing/counting bits and reversing linked lists cleanly in C/C++.',
    ],
    sources: [
      { label: 'PrepInsta — Qualcomm Exam Pattern & Syllabus', url: 'https://prepinsta.com/qualcomm/' },
      { label: 'GeeksforGeeks — Qualcomm Campus Placement & Embedded Experience', url: 'https://www.geeksforgeeks.org/interview-experiences/qualcomm-interview-experience-for-software-engineer-role-on-campus-placements/' },
      { label: 'Assessfy — Qualcomm Online Test Structure', url: 'https://assessfy.com/placement/qualcomm' },
    ],
  },
  {
    slug: 'razorpay',
    badge: 'Razorpay FinTech SDE 2026',
    title: 'Razorpay SDE-1 Hiring — HackerEarth OA & Decisive Machine Coding (LLD) Pattern',
    overview:
      'Razorpay’s campus/SDE-1 pipeline opens with a 90-minute (up to 120m) HackerEarth OA containing 10–15 GATE-caliber Core CS MCQs and 2–3 Easy-to-Hard DSA problems, leading directly into Razorpay’s signature 90–120 minute live Machine Coding (LLD) elimination round.',
    atAGlance: [
      ['OA Platform', 'HackerEarth (Proctored)'],
      ['OA Duration', '90 minutes standard (up to 120 mins in select campus pools)'],
      ['OA Breakdown', '10–15 rigorous CS MCQs (OS/DBMS/CN/OOP) + 2–3 DSA Coding problems (1.5–2+ solves needed)'],
      ['Most Decisive Stage', '90–120 min Live Machine Coding / LLD Round (Splitwise, Rate Limiter, Payment Ledger, Parking Lot)'],
    ],
    stages: [
      ['1', 'HackerEarth Online Assessment (90m)', '10–15 deep CS/DBMS/OS MCQs (often GATE-depth) + 2–3 Coding challenges.', 'Yes'],
      ['2', 'Machine Coding / LLD Round (90–120m)', 'Live build of a modular, compiling CLI app from a product spec (OOPs, patterns & working tests).', 'Yes (Primary Filter)'],
      ['3', 'Technical DSA & Problem Solving', 'LeetCode Medium–Hard live coding evaluating edge cases & optimal Big-O complexity.', 'Yes'],
      ['4', 'Hiring Manager / Culture Fit', 'Project deep-dives, handling production failures, and Razorpay engineering ownership.', 'Yes'],
    ],
    flow: 'HackerEarth OA (90m: Hard CS MCQs + 2–3 DSA) → Machine Coding LLD (90–120m) → Live DSA → Hiring Manager → SDE-1 Offer',
    roles: [
      ['Software Development Engineer (SDE-1)', '~₹22.00 – ₹32.00+ LPA (Total Comp)', 'Strong CS fundamentals + clean extensible Machine Coding LLD + FinTech ledger correctness'],
    ],
    examTable: [
      ['Core CS Fundamentals MCQs', '10 – 15 MCQs', '25 – 30 Mins', 'GATE-depth questions on OS Threads/Deadlocks, DBMS Locking/ACID/Isolation, TCP/HTTP, OOP polymorphism'],
      ['DSA Coding Problems', '2 – 3 Problems', '60 – 65 Mins', '1 Easy-Medium + 1–2 Medium-Hard: Sliding Window, DP/Greedy, Graph BFS/DFS, Custom Cache/Heap design'],
      ['Round 2: Machine Coding (Post-OA)', '1 End-to-End LLD App', '90 – 120 Mins', 'Working OOP CLI implementation (Splitwise, Rate Limiter, Wallet/Ledger, Parking Lot) evaluated live'],
    ],
    deepDives: [
      {
        heading: 'How to Pass Razorpay’s Signature Machine Coding Round',
        summary:
          'Unlike pure whiteboard interviews, Razorpay expects working, runnable code matching production modularity standards within ~90 minutes.',
        bullets: [
          'Separate Models/Entities, Repositories/In-Memory Storage, and Service/Strategy classes cleanly using OOP interfaces.',
          'Prioritize compiling cleanly and running all core driver test commands over implementing premature micro-optimizations.',
        ],
      },
    ],
    interviews: [
      { round: 'Machine Coding + Code Walkthrough', details: 'Reviewing class design, extensibility under added requirements, concurrency/thread-safety considerations, and driver demo.' },
      { round: 'DSA + Hiring Manager', details: 'Medium–Hard graph/DP problem solving paired with resume production/debugging stories.' },
    ],
    prepTips: [
      'Revisit OS deadlocks, DBMS transaction locking/ACID, and SQL isolation levels — Razorpay MCQs serve as key tie-breakers.',
      'Practice building 3 complete LLD console systems (Splitwise, Rate Limiter, Wallet Ledger) end-to-end under a 90-minute timer.',
    ],
    sources: [
      { label: 'AccioJob — Razorpay SDE-1 Hiring & OA Pattern', url: 'https://placement.acciojob.com/interview-kit/razorpay-sde-1/' },
      { label: 'GeeksforGeeks — Razorpay SDE-1 OA & Machine Coding Rounds', url: 'https://www.geeksforgeeks.org/interview-experiences/razorpay-interview-experience-for-sde-1-on-campus-2020/' },
      { label: 'Thita AI — Razorpay Machine Coding LLD Preparation Guide', url: 'https://thita.ai/blog/interview/razorpay-machine-coding-round-preparation-guide' },
    ],
  },
  {
    slug: 'salesforce',
    badge: 'Salesforce Futureforce AMTS 2026',
    title: 'Salesforce Futureforce (AMTS) — HackerRank OA & Coding / LLD Loop Pattern',
    overview:
      'Salesforce recruits Associate Members of Technical Staff (AMTS) via Futureforce using a strictly proctored 70–90 minute HackerRank OA (commonly 90 minutes for 2–3 LeetCode Medium-to-Hard coding problems, or 10–15 CS MCQs + 2 Coding in hybrid college pools), expecting near-100% hidden test pass rates.',
    atAGlance: [
      ['Assessment Platform', 'HackerRank & HackerRank CodePair (Webcam + Mic Proctored)'],
      ['OA Duration', '70 to 90 minutes (90 mins most common)'],
      ['OA Formats', '2–3 Coding Problems (Medium–Hard) OR 10–15 Core CS MCQs + 2 Coding (Hybrid Pool)'],
      ['Core Interview Loop', 'Technical Round 1 (DSA) → Technical Round 2 (OOPs / LLD like LRU Cache) → HM Round'],
    ],
    stages: [
      ['1', 'HackerRank Online Assessment (70–90m)', '2–3 LeetCode Medium–Hard DSA challenges (full test-case clearance typically required).', 'Yes'],
      ['2', 'Technical Round 1 (DSA on CodePair ~60m)', '1–2 live DSA coding tasks scaling from brute force to optimal Heap / DP / Graph / Tree approaches.', 'Yes'],
      ['3', 'Technical Round 2 (OOPs & LLD ~60m)', 'Implement core data structures/apps cleanly (LRU/LFU Cache, Splitwise, Parking Lot, SOLID OOPs).', 'Yes'],
      ['4', 'Hiring Manager / Bar Raiser (45–60m)', 'Internship/project depth, architecture rationale, and Salesforce Values (Trust, Customer Success, Innovation, Equality).', 'Yes'],
    ],
    flow: 'HackerRank OA (90m) → CodePair DSA (60m) → OOPs & LLD Coding (60m) → Hiring Manager → AMTS Offer',
    roles: [
      ['Associate Member of Technical Staff (AMTS)', '~₹32.00 – ₹45.00+ LPA (Total Comp)', 'Near-100% HackerRank OA solve + clean LLD (LRU/LFU) + medium-hard DSA'],
      ['Futureforce SWE Intern', '~₹1.10L – ₹1.50L / month + AMTS PPO', '2–3 HackerRank OA problems + 2–3 virtual technical/managerial rounds'],
    ],
    examTable: [
      ['DSA Coding Challenge', '2 – 3 Coding Problems', '70 – 90 Mins', 'LeetCode Medium–Hard: Sliding Window, HashMaps, Heaps/Priority Queues, Greedy Simulation, DP, Graph BFS/DFS'],
      ['Core CS MCQs (Hybrid Campus Pools)', '10 – 15 MCQs (Drive Dependent)', 'Included in 90m', 'OS concurrency/deadlocks, DBMS ACID/normalization, OOP pillars & Computer Networks'],
    ],
    deepDives: [
      {
        heading: 'AMTS Coding Bar & Technical Round 2 LLD',
        summary:
          'Because Salesforce AMTS pools attract very high applicant volume, partial passes rarely advance unless the problems are unusually hard — clean OOP LLD differentiates finalists.',
        bullets: [
          'Must-practice LLD classics: LRU Cache, LFU Cache, Parking Lot, Bookmark Manager, and Splitwise.',
          'Always justify architecture decisions and failure handling during the Hiring Manager Values discussion.',
        ],
      },
    ],
    interviews: [
      { round: 'DSA + LLD + Values Loop (3 Rounds)', details: 'Two deep technical rounds (~60m each covering DSA + SOLID OOP LLD) followed by a 45–60m Hiring Manager architecture & values conversation.' },
    ],
    prepTips: [
      'Drill Sliding Window, Heaps, HashMaps, and DP state transitions so you finish 2–3 HackerRank questions inside 90 mins with zero timeout edges.',
      'Code LRU Cache & Parking Lot cleanly from scratch applying SOLID OOP principles.',
    ],
    sources: [
      { label: 'GeeksforGeeks — Salesforce AMTS Campus Interview & OA', url: 'https://www.geeksforgeeks.org/interview-experiences/salesforce-interview-experience-for-amts-on-campus/' },
      { label: 'InterviewFox — Salesforce HackerRank OA Questions & Pattern', url: 'https://interviewfox.ai/interview-questions/salesforce-hackerrank-oa-questions/' },
      { label: 'TakeUForward — Salesforce AMTS Full Interview Loop', url: 'https://takeuforward.org/community/interview-experiences/salesforce-amts-role-septermber-2026-selected' },
    ],
  },
  {
    slug: 'samsung',
    badge: 'Samsung SWC R&D 2026',
    title: 'Samsung R&D (SRIB / SSIR) SWC Advanced Test — 3-Hour No-STL & 50/50 Test Case Pattern',
    overview:
      'Samsung R&D conducts one of India’s most distinctive campus exams: the 3-hour Software Competency (SWC) Advanced Coding Test consisting of a single deep Backtracking / BFS / DFS / Grid Simulation problem (~50 hidden test cases, all 50 must pass, submission cap ~10 tries, and STRICT No-STL / No-Collections restriction).',
    atAGlance: [
      ['Assessment Platform', 'Samsung SWC Proctored Coding Environment (C, C++, Java ONLY — No Python)'],
      ['Duration & Count', '3 Hours (180 mins for campus; up to 4 hrs pro) · 1 Complex Coding Problem'],
      ['All-or-Nothing Grading', 'All ~50 hidden test cases must pass (49/50 fails the round); max ~10 submissions allowed'],
      ['The "No-STL" Rule', 'C++ STL (vector, queue, map, sort) & Java Collections (ArrayList, HashMap) are BANNED'],
    ],
    stages: [
      ['1', 'SWC 3-Hour Advanced Coding Test', '1 deep grid/graph/backtracking problem; implement stacks, queues & sorting from raw primitive arrays.', 'Yes (50/50 Pass)'],
      ['2', 'Technical Interview 1', 'Complete line-by-line walkthrough of your SWC solution + pruning optimizations + OS/C/C++ fundamentals.', 'Yes'],
      ['3', 'Technical Interview 2 & HR', 'Algorithms, DBMS/OS internals, major projects, R&D problem-solving depth, and cultural fit.', 'Yes'],
    ],
    flow: 'SWC 3-Hr Test (1 Q, No STL, 50/50 Test Cases) → Technical 1 (SWC Code + CS Core) → Technical 2 → HR',
    roles: [
      ['R&D Engineer / Member Technical Staff (SRIB / SSIR / SRI-D)', '~₹20.00 – ₹27.00+ LPA', 'Pure raw-array Backtracking/BFS/DFS + strict pruning + clean memory handling'],
    ],
    examTable: [
      ['SWC Advanced Coding Challenge', '1 Deep Simulation / Search Problem', '180 Mins (3 Hrs)', 'Backtracking + Pruning, Multi-Source BFS/DFS, State-Space Search, Bitmask DP on Grids (C / C++ / Java without STL)'],
    ],
    deepDives: [
      {
        heading: 'Surviving Samsung’s No-STL Constraint & Submission Cap',
        summary:
          'You cannot import std::queue, std::vector, std::sort, or Java ArrayList/HashMap. Every helper structure must be hand-coded using fixed primitive arrays.',
        bullets: [
          'Classic SWC Storylines: Wormholes, Research Team / Rare Elements, Bursting Balloons, Airplane Bombing, FisherMan, Kim & Refrigerators, Rock Climbing.',
          'Naive backtracking causes TLE on ~50 hidden tests: write strong branch-and-bound pruning (abort branches once currentCost >= bestCost).',
          'Because submissions are capped (~10 tries), stress-test edge cases (N=0, boundary walls, disconnected grids) locally before hitting Submit.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Interviews 1 & 2', details: 'Explain time/space complexity and pruning invariants of your SWC solution, plus OS synchronization, virtual memory, C++ OOPs & Trees/Graphs.' },
    ],
    prepTips: [
      'Memorize clean 10-line implementations of array-based Queue (`int q[10005], front, rear`), Stack, and Merge/QuickSort without STL headers.',
      'Master recursive backtracking + pruning and multi-state BFS (`visited[row][col][bitmask]`) on small grids.',
    ],
    sources: [
      { label: 'GeeksforGeeks — Samsung SWC Test Format & No-STL Rules', url: 'https://www.geeksforgeeks.org/interview-experiences/samsung-software-competency-test-swc-for-working-professionals/' },
      { label: 'GeeksforGeeks — Samsung SRIB Campus Hiring Experience', url: 'https://www.geeksforgeeks.org/interview-experiences/samsung-rd-bangalore-srib-interview-experience-2019-on-campus/' },
      { label: 'Whis AI — Samsung R&D SWC Preparation Guide', url: 'https://whis-ai.com/interview-guides/samsung-rd/' },
    ],
  },
  {
    slug: 'servicenow',
    badge: 'ServiceNow Associate SWE 2026',
    title: 'ServiceNow Campus SWE — HackerRank 2 DSA + 1 SQL / CS MCQ Pattern',
    overview:
      'ServiceNow hires Associate Software Engineers (ASE / New Grad / Intern) through a 60–105 minute proctored HackerRank OA (commonly 90–105 mins), typically pairing 2 Medium-to-Hard DSA Coding challenges with 1 practical SQL query problem (or 10–15 Core CS MCQs in alternate slots).',
    atAGlance: [
      ['Assessment Platform', 'HackerRank (Strict Webcam, Fullscreen & Tab-Switch Proctoring)'],
      ['Duration', '60 to 105 minutes (recent Associate/New Grad pools commonly run 90–105 mins)'],
      ['Pattern A (Frequent)', '2 DSA Coding Problems (Medium–Hard) + 1 SQL Query (Joins/Aggregations/Window Functions)'],
      ['Pattern B (Alternate)', '1–2 DSA Coding Problems (Easy–Medium) + 10–15 Core CS MCQs (OS/DBMS/OOPs/CN)'],
    ],
    stages: [
      ['1', 'HackerRank Online Assessment (90–105m)', '2 DSA coding problems + 1 SQL query problem (or 10–15 CS MCQs).', 'Yes'],
      ['2', 'Technical Interview 1 (DSA & Java/JS Core)', 'Live algorithmic problem solving, OOP/Java internals, and walkthrough of OA code.', 'Yes'],
      ['3', 'Technical Interview 2 (Design, DBMS & Projects)', 'SQL query writing, schema design, REST APIs, OS concurrency & project architecture.', 'Yes'],
      ['4', 'Hiring Manager / Values Round', 'Engineering ownership, ServiceNow platform alignment & offer review.', 'Yes'],
    ],
    flow: 'HackerRank OA (90–105m: 2 DSA + SQL / MCQs) → Tech Round 1 → Tech Round 2 → Hiring Manager → Offer',
    roles: [
      ['Associate Software Engineer (IC1 New Grad)', '~₹26.00 – ₹40.00+ LPA (Total Comp)', 'Optimal O(N log N)/O(N) DSA, SQL joins/window functions & Java/OOP fundamentals'],
    ],
    examTable: [
      ['DSA Coding Problems', '2 Problems', 'Part of 90–105m', 'Medium–Hard: Arrays, Strings, Two Pointers, Sliding Window, Binary Search, DP (Knapsack/Count), Trees & Graphs'],
      ['SQL Database Problem (Pattern A)', '1 Hands-on SQL Query', 'Part of 90–105m', 'GROUP BY, HAVING, Subqueries, INNER/LEFT/OUTER JOINs & Window functions (ROW_NUMBER, RANK)'],
      ['Core CS MCQs (Pattern B)', '10 – 15 MCQs', 'Part of 60–90m', 'OS (Deadlocks/Threads), DBMS (ACID/Indexing/Normalization), Computer Networks & Java/C++ OOPs'],
    ],
    deepDives: [
      {
        heading: 'SQL Window Functions & Strict O(N) Hidden Constraints',
        summary:
          'ServiceNow emphasizes clean database querying alongside fast asymptotic runtimes on HackerRank hidden test suites.',
        bullets: [
          'Practice combining LEFT JOIN + GROUP BY + Window Functions (RANK/ROW_NUMBER) in MySQL/PostgreSQL syntax.',
          'O(N^2) nested loops consistently time out on ServiceNow hidden cases — optimize with Sliding Window, Prefix Maps, or Binary Search.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Rounds 1 & 2', details: 'DSA coding (Trees, Sliding Window, Graphs), OOP design principles, Java/Python specifics, and live SQL schema queries.' },
      { round: 'Hiring Manager Round', details: 'Collaboration stories, debugging real issues in academic/intern projects, and career goals.' },
    ],
    prepTips: [
      'Prepare both SQL queries (joins + window ranking) AND OS/DBMS MCQs so neither variant catches you off guard.',
      'Keep your HackerRank browser strictly locked in fullscreen — ServiceNow proctoring flags tab changes immediately.',
    ],
    sources: [
      { label: 'InterviewFox — ServiceNow Associate SWE HackerRank OA', url: 'https://interviewfox.ai/interview-questions/servicenow-hackerrank/' },
      { label: 'GeeksforGeeks — ServiceNow Campus Test & Interview Loop', url: 'https://www.geeksforgeeks.org/interview-experiences/service-now-interview-experience-for-associate-software-engineer-on-campus/' },
      { label: 'LinkJob — ServiceNow HackerRank OA Pattern Guide', url: 'https://www.linkjob.ai/interview-questions/servicenow-hackerrank-online-assessment-questions/' },
    ],
  },
  {
    slug: 'uber',
    badge: 'Uber CodeSignal GCA 2026',
    title: 'Uber SDE-1, UberSTAR & She++ — CodeSignal GCA (70-Min, 4 Questions, 200–600 Scale)',
    overview:
      'Uber relies heavily on CodeSignal’s General Coding Assessment (GCA) for SDE-1, UberSTAR, and She++ campus hiring: 4 progressive coding problems (Easy → Hard) in strictly 70 minutes, scored from 200 to 600 where competitive Uber shortlists typically demand ~570–600.',
    atAGlance: [
      ['Assessment Platform', 'CodeSignal General Coding Assessment (GCA) — Screen + Webcam Proctored'],
      ['Total Duration', '70 minutes (Strict GCA clock)'],
      ['Question Count & Progression', '4 Coding Problems (Q1 Easy → Q2 Easy-Med → Q3 Grid/Matrix Simulation → Q4 Med-Hard Data Structures)'],
      ['Scoring Scale & Target Cutoff', '200 – 600 scale; competitive Uber SDE-1 / UberSTAR cutoffs generally require ~570–600'],
    ],
    stages: [
      ['1', 'CodeSignal GCA Assessment (70 mins)', '4 coding tasks visible simultaneously; unlimited submissions (highest score retained).', 'Yes (~570+ score)'],
      ['2', 'Technical Coding Rounds (2 Rounds)', 'Live 45–60 min CodeSignal/CoderPad interviews testing Graphs (Dijkstra/BFS), Intervals, Tries & Trees.', 'Yes'],
      ['3', 'Design / Architecture & Collaboration Round', 'Entry-level LLD / practical component design (e.g., Ride matcher / Cache) + Bar Raiser behavioral probes.', 'Yes'],
    ],
    flow: 'CodeSignal GCA (70m, 4 Qs, Target 570–600) → Technical Coding 1 & 2 → LLD / Bar Raiser → Offer',
    roles: [
      ['Software Engineer (SDE-1 / L3 New Grad)', '~₹35.00 – ₹60.00+ LPA (Total Comp)', 'Fast CodeSignal GCA accuracy (570–600/600) + Graphs/Heaps/Intervals'],
      ['UberSTAR / She++ Engineering Intern', '~₹1.50L – ₹1.77L / month + PPO path', 'Strong CodeSignal GCA score + clean problem solving in 1–2 live interviews'],
    ],
    examTable: [
      ['GCA Question 1', '1 Problem', '~5 – 8 Mins Target', 'Easy: Direct array traversal, basic string math, parity/condition loops'],
      ['GCA Question 2', '1 Problem', '~10 – 12 Mins Target', 'Easy–Medium: HashMaps, Sets, String parsing, straightforward multi-condition simulation'],
      ['GCA Question 3', '1 Problem', '~25 Mins Target', 'Medium: Implementation-heavy 2D Matrix / Grid simulation, Tetris/gravity rules, custom sorting'],
      ['GCA Question 4', '1 Problem', '~25 Mins Target', 'Medium–Hard: Optimizing pair/interval/prefix logic from O(N^2) to O(N log N) or O(N) using Heaps/Maps'],
    ],
    deepDives: [
      {
        heading: 'GCA Time Strategy & CodeSignal Rules',
        summary:
          'Rarely does GCA feature exotic Dynamic Programming or Segment Trees — Q3 tests clean bug-free 2D matrix implementation speed, while Q4 tests O(N log N) algorithmic optimization.',
        bullets: [
          'Clear Q1 + Q2 within ~15–20 minutes total so ~50 minutes stay open for Q3’s dense simulation and Q4’s complexity optimization.',
          'CodeSignal shares your full screen and logs external paste attempts — practice directly inside CodeSignal’s browser IDE.',
        ],
      },
    ],
    interviews: [
      { round: 'Live Technical & Bar Raiser Rounds', details: 'Clean runnable DSA solutions (Dijkstra, BFS/DFS, Intervals, Sliding Window) + practical OOP design & ownership stories.' },
    ],
    prepTips: [
      'Practice CodeSignal Q3-style 2D matrix/grid simulations (rotations, boundary bounces, diagonals) so you code them without off-by-one bugs.',
      'For Q4, master prefix sums + HashMap counting, two-pointers, and SortedList/Heap interval optimizations.',
    ],
    sources: [
      { label: 'CodeSignal Official Support — GCA Structure, Rules & 200–600 Scoring', url: 'https://support.codesignal.com/hc/en-us/articles/360040370853-What-should-I-expect-when-I-take-the-General-Coding-Assessment-GCA-and-how-is-it-structured' },
      { label: 'FinalRoundAI — CodeSignal Scoring & Competitive Thresholds', url: 'https://www.finalroundai.com/blog/what-is-codesignal-assessment-platform' },
      { label: 'LinkJob — Uber CodeSignal SDE-1 & UberSTAR Approach Guide', url: 'https://www.linkjob.ai/interview-questions/how-to-approach-uber-codesignal-questions-2025-guide/' },
    ],
  },
  {
    slug: 'walmart',
    badge: 'Walmart CodeHers & SparkPlug 2026',
    title: 'Walmart Global Tech (SparkPlug & CodeHers) — HackerEarth MCQs + 90-Min Coding OA Pattern',
    overview:
      'Walmart Global Tech recruits campus SWEs and interns via SparkPlug and CodeHers (often hosted on HackerEarth or Unstop), enforcing an elimination-style MCQ filter (~25 mins for 8–30 Java/OOP/OS/DBMS questions with ~60%+ sectional cutoff) alongside a 90-minute 2-problem Medium–Hard coding stage.',
    atAGlance: [
      ['Assessment Platforms', 'HackerEarth (CodeHers / SparkPlug) or HackerRank / Unstop'],
      ['Section Timings', 'MCQ Filter (~25 mins, 8–30 Core CS/Java Qs) + Coding (~90 mins, 2 Medium–Hard Qs)'],
      ['Sectional Cutoff Rule', 'MCQ accuracy (~60%+) acts as a hard filter before Coding submissions are shortlisted'],
      ['Stack Preference', 'Enterprise tracks heavily favor Java (Spring Boot / Multithreading / Collections); standard tracks allow C++/Python/Java'],
    ],
    stages: [
      ['1', 'Stage 1: Core CS & Java MCQ Screening', '~25 mins testing OS, DBMS, Computer Networks, Java/C++ OOPs, Multithreading & Complexity.', 'Yes'],
      ['2', 'Stage 2: DSA Coding Assessment (~90m)', '2 Medium–Hard algorithmic problems evaluated strictly on hidden constraints.', 'Yes'],
      ['3', 'Technical Interviews (2 Rounds)', 'Live DSA coding (DP, Graphs/DSU, Trees, Sliding Window) + Java/DBMS/concurrency depth.', 'Yes'],
      ['4', 'Hiring Manager / HR Round', 'Project ownership, SparkPlug / retail-scale problem solving & compensation.', 'Yes'],
    ],
    flow: 'CS/Java MCQs (~25m) → 2-Coding Challenge (90m) → Technical 1 → Technical 2 → Hiring Manager → Offer',
    roles: [
      ['Software Engineer II / III (New Grad / SDE)', '~₹23.00 – ₹32.00+ LPA (Total Comp)', 'High accuracy on Java/OS/DBMS MCQs + 1.5–2 Medium–Hard DSA solves'],
      ['Walmart SparkPlug / CodeHers Intern', '~₹1.00L – ₹1.15L / month + PPO path', 'CodeHers / SparkPlug top percentile rank + strong interview round'],
    ],
    examTable: [
      ['Technical MCQs (Filter Stage)', '8 – 30 MCQs (Track Dependent)', '~25 Mins', 'OS (Deadlocks/Scheduling), DBMS (ACID/SQL/Indexing), Computer Networks, Java OOPs & Multithreading'],
      ['Hands-on DSA Coding', '2 Coding Problems', '90 Mins', 'Medium–Hard: Arrays, Strings, Sliding Window, Hash Tables, Dynamic Programming, Trees & Graphs (DSU/BFS)'],
    ],
    deepDives: [
      {
        heading: 'Why Core Java & Multithreading MCQs Trip Up Candidates',
        summary:
          'Walmart’s backend runs massively on Java and Spring Boot — even strong LeetCode solvers fail CodeHers/SparkPlug if they miss Java/OS/DBMS MCQs in Stage 1.',
        bullets: [
          'Revise Java Collections internal backing structures (HashMap collisions, ConcurrentHashMap), Exception hierarchy, and Thread lifecycle.',
          'CodeHers tracks occasionally enforce mandatory Java in coding rounds — check event rules upfront.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Rounds 1 & 2', details: 'DSA coding (Graphs, Trees, DP), DBMS indexing & normalization, REST design, and OOP principles.' },
      { round: 'Hiring Manager Round', details: 'Deep project defense, debugging production failures, and Walmart Global Tech culture alignment.' },
    ],
    prepTips: [
      'Drill ~1-minute-per-question Core CS & Java output MCQs so you clear the initial MCQ cutoff comfortably.',
      'Focus DSA prep on Disjoint Set Union (DSU), BFS/DFS graphs, Dynamic Programming, and Sliding Window.',
    ],
    sources: [
      { label: 'HackerEarth Official — Walmart CodeHers Challenge Format', url: 'https://www.hackerearth.com/challenges/hiring/codehers-walmart-software-engineer-women-only-hc/' },
      { label: 'GeeksforGeeks — Walmart CodeHers Assessment & Interview Experience', url: 'https://www.geeksforgeeks.org/interview-experiences/walmart-codehers-interview-experience/' },
      { label: 'GeeksforGeeks — Walmart SparkPlug Campus Hiring Process', url: 'https://www.geeksforgeeks.org/interview-experiences/walmart-sparkplug-interview-experience-for-sde-internship-2025/' },
    ],
  },
  {
    slug: 'zoho',
    badge: 'Zoho Rounds 1–3 Pattern 2026',
    title: 'Zoho Corporation — 5-Round Practical C Output, Short Coding & Console App Design Pattern',
    overview:
      'Zoho runs one of India’s most hands-on, library-free campus hiring pipelines without relying on rote MCQ portals: Round 1 (Quantitative Aptitude + tricky C Pointer/Output MCQs, 60–90m), Round 2 (3–6 String/Matrix/Array short coding programs), Round 3 (1–3 hr Advanced Modular Console App Design like Taxi Booking or Railway Reservation), followed by Technical & HR panels.',
    atAGlance: [
      ['Testing Style', 'Custom Zoho Campus Portal / In-Person Machine Evaluation (No Negative Marking in R1)'],
      ['Round 1', '20–30 Qs (60–90 mins): ~50% Quantitative Aptitude + ~50% Predict-the-Output C Pointers/Recursion'],
      ['Round 2', '3–6 Short Programming Tasks (1.5–3 hrs): Arrays, Matrices, Strings, Patterns WITHOUT built-in shortcuts'],
      ['Round 3 (Signature)', '75 mins – 3 hrs Modular Console Application Design (Call Taxi, Railway Booking, Food Delivery, Banking)'],
    ],
    stages: [
      ['1', 'Round 1: Aptitude & C Output Tracing', '20–30 questions (~60–90 mins): Number Systems/TSD/Mixtures + tricky pointer/loop C outputs.', 'Yes'],
      ['2', 'Round 2: Short Coding / Logic Round', '3–6 problems (1.5–3 hrs) on matrix rotation, recursion strings, patterns & custom sorting.', 'Yes'],
      ['3', 'Round 3: Advanced Console App Design', 'Build a menu-driven modular CLI system from scratch (Call Taxi / Railway / Zomato-lite / Banking).', 'Yes (Signature Round)'],
      ['4', 'Round 4 & 5: Technical + HR Interviews', 'Live code walkthrough & optimization of your Round 3 app + Trees/SQL/OOPs + Chennai/Tenkasi HR fit.', 'Yes'],
    ],
    flow: 'Round 1 (Apti + C Output, 75m) → Round 2 (3–6 Logic Coding, 2h) → Round 3 (Console App LLD, 2–3h) → Tech & HR',
    roles: [
      ['Member Technical Staff (Software Developer)', '~₹6.50 – ₹8.50+ LPA (Performance/Tier Based)', 'Hand-trace C pointers, clean shortcut-free Round 2 logic & extensible Round 3 Console App'],
    ],
    examTable: [
      ['Round 1: Quant Aptitude & Logical', '10 – 15 Qs (~50% of R1)', 'Part of 60–90m', 'Number Systems, LCM/HCF, Time & Work, TSD, Mixtures, P&C, Probability, Puzzles'],
      ['Round 1: C Predict-the-Output', '10 – 15 Qs (~50% of R1)', 'Part of 60–90m', 'Nested loops, recursion depth, pointer arithmetic, arrays of pointers, static/macros, bitwise operators'],
      ['Round 2: Basic & Intermediate Coding', '3 – 6 Problems', '1.5 – 3 Hours', 'Matrix spiral/rotation, string reversal without library helpers, custom sorting, pyramids/patterns'],
      ['Round 3: Advanced Console App Design', '1 Full Mini-System', '75 Mins – 3 Hours', 'Menu-driven CLI (switch-case): Call Taxi Booking, Railway/Movie Reservation, Food Ordering, Banking'],
    ],
    deepDives: [
      {
        heading: 'How Zoho Evaluates Round 3 Console Applications',
        summary:
          'Evaluators sit with you or inspect your source files to test invalid inputs, state updates, and modular design.',
        bullets: [
          'Classic Modules to Master: Call Taxi Booking (nearest taxi distance & earnings tracking), Railway Ticket Booking (confirmed/RAC/waiting list promotion), Food Delivery Menu & Cart.',
          'Organize data cleanly using structs/classes, separate functions per action, validate invalid IDs/capacities, and avoid massive monolithic main() blocks.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Interview (Round 4)', details: 'Extends Round 3 app live with new feature constraints + Trees/Linked Lists/Graphs DSA + SQL queries & OOP design.' },
      { round: 'HR Interview (Round 5)', details: 'Long-term product-engineering mindset, openness to Chennai/Tenkasi work hubs, and cultural fit.' },
    ],
    prepTips: [
      'Trace tricky C pointer/post-increment/recursion output questions by hand on paper every day.',
      'Build at least 3 full 250–400 line CLI apps (Call Taxi, Railway Booking, Banking) in C/C++/Java in single timed sittings without StackOverflow or external libraries.',
    ],
    sources: [
      { label: 'PrepInsta — Zoho Recruitment Rounds 1–3 Breakdown', url: 'https://prepinsta.com/zoho/recruitment-process/' },
      { label: 'PrepInsta — Zoho Exam Pattern & Console App Guide', url: 'https://prepinsta.com/zoho/exam-pattern/' },
      { label: 'GeeksforGeeks — Zoho On-Campus Complete Process', url: 'https://www.geeksforgeeks.org/interview-experiences/zoho-interview-set-3-campus/' },
    ],
  },
];
