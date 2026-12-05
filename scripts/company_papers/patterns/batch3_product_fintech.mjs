export const BATCH_3_PATTERNS = [
  {
    slug: 'amazon',
    badge: 'Amazon SDE-1 OA 2026',
    title: 'Amazon SDE-1 (New Grad) — HackerRank Coding, Work Simulation & Work Style OA Pattern',
    overview:
      'Amazon’s entry-level Software Development Engineer (SDE-1 / New Grad) Online Assessment (~1.5 to 2.5 hours active testing) combines 2 narrative-wrapped DSA Coding problems (~70 mins) with an interactive SDE Work Simulation (~45–60 mins) and a Leadership Principles Work Style Survey (~15 mins).',
    atAGlance: [
      ['Assessment Platform', 'HackerRank / Amazon Integrated OA Environment (Strictly Proctored)'],
      ['Active Duration', '~135 to 150 minutes across 4 modules (70m Coding + 45–60m Work Sim + 15m Work Style + 5m Feedback)'],
      ['Coding Cutoff', '2 Medium/Medium-Hard DSA problems; solving ~1.5+ problems with optimal O(N log N)/O(N) complexity targets interview shortlists'],
      ['Critical Non-Coding Filter', 'Work Simulation + Work Style Survey directly score alignment with Amazon Leadership Principles'],
    ],
    stages: [
      ['1', 'Part 1: Coding Assessment (~70 mins)', '2 story-framed DSA problems graded against public and hidden constraints.', 'Yes'],
      ['2', 'Part 2: SDE Work Simulation (~45–60 mins)', 'Simulated day-in-the-life inbox/logs testing code reviews, trade-offs, outages & priority calls.', 'Yes'],
      ['3', 'Part 3: Work Style Survey (~15 mins)', 'Forced-choice statements mapped to Amazon Leadership Principles (Ownership, Customer Obsession, Dive Deep).', 'Yes'],
      ['4', 'Virtual / Onsite Loop (3 Rounds)', 'Live DSA coding + Leadership Principles behavioral deep-dives (45–60 mins per round).', 'Yes'],
    ],
    flow: 'Coding OA (70m) → SDE Work Simulation (45–60m) → Work Style Survey (15m) → 3-Round Technical & LP Loop',
    roles: [
      ['Software Development Engineer (SDE-1)', '~₹26.00 – ₹45.00+ LPA (Total Comp)', 'Optimal DSA complexity + Work Simulation + Leadership Principles mastery'],
      ['SDE Intern (6-Month / Summer)', '₹1.10L / month stipend + PPO path', 'Shortlisted primarily via Part 1 Coding + Work Style OA loop'],
    ],
    examTable: [
      ['Coding Challenge', '2 DSA Problems', '70 Mins', 'Medium–Hard: Sliding Window, Prefix Sums, HashMaps, Monotonic Deques/Heaps, Trees, Graph BFS/DFS'],
      ['SDE Work Simulation', 'Interactive Scenarios', '45 – 60 Mins', 'Inbox messages, debugging logs, technical trade-offs, delivery deadlines & code-review judgment'],
      ['Work Style Survey', 'Psychometric Pairs', '15 Mins', 'Internal consistency across Customer Obsession, Ownership, Bias for Action & Disagree and Commit'],
      ['Feedback Survey', 'Short Questionnaire', '5 Mins', 'Unscored candidate experience survey'],
    ],
    deepDives: [
      {
        heading: 'Extracting DSA Signals From Amazon Narratives',
        summary:
          'Amazon problems frequently disguise standard algorithms inside fulfillment-center, Prime video, or packet-routing stories.',
        bullets: [
          'Hidden test cases enforce tight Time Limit Exceeded (TLE) checks — O(N^2) brute force passes samples but fails hidden constraints.',
          'Never treat Work Simulation lightly: choose customer-protecting, long-term scalable engineering fixes over sloppy shortcuts.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical + Leadership Principles Loop (3 Rounds)', details: 'Every round pairs 1–2 Medium/Hard DSA problems (clean, bug-free optimal code) with 2 deep behavioral LP follow-up probes using STAR.' },
    ],
    prepTips: [
      'Target < 10 minutes reading & planning per coding problem; implement optimal O(N) / O(N log N) solutions using HashMaps, Heaps, or Sliding Windows.',
      'Prepare 6+ crisp STAR stories mapped directly to Ownership, Dive Deep, Deliver Results, and Customer Obsession.',
    ],
    sources: [
      { label: 'TakeUForward — Amazon SDE-1 OA & Interview Guide', url: 'https://takeuforward.org/community/interview-experiences/how-i-cracked-the-amazon-sde-1-off-campus-interview-rounds-questions-tips' },
      { label: 'AceRound — Amazon New Grad OA Breakdown', url: 'https://www.aceround.app/blog/amazon-sde-online-assessment-guide/' },
      { label: 'Skills101 — Amazon OA Work Simulation Pattern', url: 'https://skills101.in/placement/amazon/syllabus' },
    ],
  },
  {
    slug: 'google',
    badge: 'Google SWE Fresh Grad 2026',
    title: 'Google Software Engineer (New Grad) — HackerEarth Coding Challenge & Onsite Loop',
    overview:
      'Google’s campus / new-grad Online Coding Challenge (commonly hosted on HackerEarth for GOCC / University hiring) delivers 2 Medium-to-Hard algorithmic problems in 60–90 minutes, heavily testing Dynamic Programming, Monotonic Deques, Graphs/LCA, and strict hidden-constraint complexity.',
    atAGlance: [
      ['Assessment Platform', 'HackerEarth / HackerRank / Google Custom Platform (Tab-Switch Monitored)'],
      ['Duration', '60 minutes standard (up to 90 minutes in select new-grad / apprentice pools)'],
      ['Question Count', '2 Pure Coding Problems (LeetCode Medium to Hard level)'],
      ['Sample vs. Hidden', 'Only 2–3 public sample cases; score depends heavily on edge-case & O(N log N)/O(N) hidden tests'],
    ],
    stages: [
      ['1', 'Online Coding Challenge (OA)', '2 Medium–Hard algorithmic problems in 60–90 mins graded purely on hidden constraint performance.', 'Yes'],
      ['2', 'Technical Phone Screen (45 mins)', 'Shared Google Meet coding document solving 1–2 Medium DSA problems with verbalized complexity.', 'Yes'],
      ['3', 'Virtual / Onsite Loop (3 Tech + 1 Googliness)', '3 DSA Coding rounds (45 mins each, Medium–Hard) + 1 Googliness & Leadership behavioral round.', 'Yes'],
    ],
    flow: 'HackerEarth Coding OA (60–90m, 2 Hard-leaning Qs) → 45m Phone Screen → 3 Coding Rounds + 1 Googliness → Hiring Committee',
    roles: [
      ['Software Engineer (University Grad / L3)', '~₹30.00 – ₹48.00+ LPA (Total Comp)', 'Algorithmic problem solving (DP, Graphs, Trees), edge-case rigor & Googliness'],
    ],
    examTable: [
      ['Coding Problem 1', '1 Problem', 'Part of 60–90m', 'Medium: Advanced Arrays/Strings, Sliding Window, Monotonic Deque/Stack, Greedy lexicographical construction'],
      ['Coding Problem 2', '1 Problem', 'Part of 60–90m', 'Medium–Hard: Dynamic Programming (grid/partitioning mod 10^9+7), Tree paths/LCA, BFS/DFS Graph optimization'],
    ],
    deepDives: [
      {
        heading: 'Reverse-Engineering Google’s Constraint Limits',
        summary:
          'Google OA tests rarely use straightforward implementation tasks — brute-force O(N^2) triggers immediate TLE on N <= 10^5 inputs.',
        bullets: [
          'Write and test custom boundary cases locally (empty inputs, N = 1, max N, modulo overflow edges) before finalizing HackerEarth submissions.',
          'System design is rarely heavy for L3 new grads; clean bug-free code, test-driven dry runs, and optimal Big-O complexity decide Hiring Committee.',
        ],
      },
    ],
    interviews: [
      { round: 'Phone Screen & 3 Coding Rounds', details: '45 mins per session on a bare-bones coding doc without autocomplete; discuss edge cases and optimize brute force to O(N) / O(N log N).' },
      { round: 'Googliness & Leadership Round', details: 'Situational evaluation of navigating ambiguity, intellectual humility, inclusive collaboration, and resolving team conflicts.' },
    ],
    prepTips: [
      'Master Dynamic Programming state transitions, Monotonic Stacks/Deques, Trees (LCA/diameter), and Graph shortest paths.',
      'Practice coding in plain Google-doc style editors without autocomplete or red-squiggle hints.',
    ],
    sources: [
      { label: 'DesignGurus — Google Online Assessment Format', url: 'https://www.designgurus.io/answers/detail/what-is-google-online-assessment' },
      { label: 'GeeksforGeeks — Google New Grad Coding Challenge (GOCC) India', url: 'https://www.geeksforgeeks.org/interview-experiences/gocc14-googles-online-coding-challenge-new-grad-india/' },
      { label: 'CopilotInterview — Google OA Timing & Problem Patterns', url: 'https://copilotinterview.com/blog/google-online-assessment' },
    ],
  },
  {
    slug: 'microsoft',
    badge: 'Microsoft Big Tech OA 2026',
    title: 'Microsoft SDE-1 & Campus Engage — Codility / HackerRank OA Pattern & Evaluation Rules',
    overview:
      'Microsoft conducts campus SDE-1 and internship assessments primarily via Codility (CodeCheck) or HackerRank over 60–90 minutes (typically 75 minutes for 2 Easy-Medium to Medium-Hard coding problems), grading heavily on unseen performance and stress test cases.',
    atAGlance: [
      ['Assessment Platforms', 'Codility (CodeCheck) or HackerRank (AI & Tab Proctored)'],
      ['Duration', '60 to 90 minutes (commonly 75 minutes for standard SDE-1 tests)'],
      ['Question Format', '2 Coding Problems (+ small CS Core MCQ set in select pool drives)'],
      ['Codility Quirk', 'Clicking "Run" ONLY tests 2–3 basic samples; hidden Correctness + Performance tests run after final submission'],
    ],
    stages: [
      ['1', 'Codility / HackerRank OA', '2 algorithmic coding problems in ~75 mins graded on Correctness + Big-O Performance.', 'Yes'],
      ['2', 'Technical Round 1 & 2 (DSA + CS Core)', 'Live coding on arrays/trees/graphs/DP + OS/DBMS/OOP fundamentals + project architecture.', 'Yes'],
      ['3', 'As Appropriate (AA / Hiring Manager) Round', 'Low-level design/problem formulation, debugging edge cases, engineering ownership & Microsoft culture fit.', 'Yes'],
    ],
    flow: 'Codility OA (~75m, 2 Coding) → Technical Round 1 → Technical Round 2 → Hiring Manager (AA) Round → Offer',
    roles: [
      ['Software Engineer (SDE / L59 New Grad)', '~₹42.00 – ₹51.00+ LPA (Total Comp)', 'Clean bug-free DSA, Codility performance optimization & CS depth'],
      ['SWE Intern / Microsoft Engage Track', '~₹1.25L / month + PPO opportunity', 'Project/mentorship deliverables (Engage) + Codility/interview coding'],
    ],
    examTable: [
      ['Coding Problem 1', '1 Problem', 'Shared 75m Window', 'Easy–Medium: Arrays, Strings, Sliding Window, Two-Pointers, Prefix Sums, Custom Sorting'],
      ['Coding Problem 2', '1 Problem', 'Shared 75m Window', 'Medium–Hard: Trees/Graphs (BFS/DFS/LCA), Heaps, Interval Scheduling, or 1D/2D Dynamic Programming'],
      ['Optional CS Core MCQs (Pool Drives)', 'Small MCQ Set', 'Drive Dependent', 'Operating Systems, DBMS, Computer Networks, OOPs (only included in select college pool tests)'],
    ],
    deepDives: [
      {
        heading: 'Handling Codility’s CodeCheck Evaluation Quirk',
        summary:
          'Unlike HackerRank, Codility gives no candidate-facing test-case score breakdown after clicking Submit, and "Run" ignores scale stress cases.',
        bullets: [
          'Always write your own custom adversarial inputs in Codility (e.g., N = 100,000, all zeros, negative values, overflow boundaries) before hitting Submit.',
          'Never jump out of fullscreen or open external editors — Codility logs tab switches and clipboard events strictly.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical & AA Loop (3–4 Rounds)', details: 'Write complete, runnable code checking null/empty edge cases proactively; final AA round mixes practical LLD/system thinking with behavioral fit.' },
    ],
    prepTips: [
      'Practice creating 5–6 custom edge test cases mentally and in Codility custom test runner before submitting.',
      'Prioritize Sliding Window, Binary Search on Answer, Trees (LCA/DFS), Heaps, and DP strings.',
    ],
    sources: [
      { label: 'InterviewFox — Microsoft OA (Codility & HackerRank) Guide', url: 'https://interviewfox.ai/interview-questions/microsoft-oa-hackerrank-guide/' },
      { label: 'GeeksforGeeks — Microsoft Online Assessment & Campus Hiring', url: 'https://www.geeksforgeeks.org/interview-experiences/microsoft-online-assessment-experience/' },
      { label: 'LinkJob — Microsoft Codility Test Evaluation Rules', url: 'https://www.linkjob.ai/interview-questions/microsoft-codility-test/' },
    ],
  },
  {
    slug: 'adobe',
    badge: 'Adobe SheCodes & MTS 2026',
    title: 'Adobe Campus & SheCodes (MTS) — HackerRank Aptitude, CS MCQs & Coding Pattern',
    overview:
      'Adobe’s campus hiring (including SheCodes and Member of Technical Staff / MTS drives) uses HackerRank over 90–120 minutes, uniquely combining heavy Aptitude + OS/DBMS/OOPs CS Core MCQs (~30–45 Qs) with 2–3 Easy-to-Medium Coding problems.',
    atAGlance: [
      ['Assessment Platform', 'HackerRank (Proctored)'],
      ['Total Duration', '90 to 120 minutes (commonly 45–60m MCQs + 45–60m Coding)'],
      ['MCQ Breakdown', '~30 to 45 MCQs across Quant/Logical/Verbal AND Core CS (OS, DBMS, OOPs, C++/Java outputs)'],
      ['Coding Section', '2 to 3 Easy–Medium DSA problems graded strictly against hidden test cases'],
    ],
    stages: [
      ['1', 'HackerRank Online Assessment', 'Combined Aptitude/CS Core MCQs (~45–60m) + 2–3 Coding challenges (~45–60m).', 'Yes'],
      ['2', 'Technical Interview 1 (DSA & CS Core)', 'Live coding (Arrays, Trees, Linked Lists, Bit Manipulation) + OS scheduling/paging & OOP internals.', 'Yes'],
      ['3', 'Technical Interview 2 (Design & Projects)', 'System/class design, resume projects, memory management (C++ pointers/smart pointers), puzzles.', 'Yes'],
      ['4', 'HR / Director Alignment Round', 'Innovation mindset, product impact, and career goals.', 'Yes'],
    ],
    flow: 'HackerRank OA (90–120m: MCQs + 2–3 Coding) → Tech Round 1 → Tech Round 2 → Director / HR Round → Offer',
    roles: [
      ['Member of Technical Staff (MTS-1)', '~₹25.00 – ₹40.00+ LPA (Total Comp)', 'Strong CS theory (OS/DBMS/OOPs), pointers/memory & Medium DSA'],
      ['Product / SWE Intern (SheCodes)', '~₹1.00L / month + MTS PPO path', 'SheCodes HackerRank elimination + 2 Technical interviews'],
    ],
    examTable: [
      ['Aptitude & Logical Reasoning MCQs', 'Part of 30–45 MCQs', 'Shared 45–60m', 'Percentages, Profit & Loss, TSD, Probability, P&C, Series, Seating, Puzzles, Verbal RC'],
      ['Core CS & Output MCQs', 'Part of 30–45 MCQs', 'Shared 45–60m', 'OS (Deadlocks/Paging/Threads), DBMS (SQL/Normalization), OOPs, C++/Java/Python output prediction'],
      ['Hands-on Coding Problems', '2 – 3 Questions', '45 – 60 Mins', 'Easy–Medium: Arrays/Strings, Frequency maps, Minimum Swaps/Greedy, Grid DP, Trees/Linked Lists'],
    ],
    deepDives: [
      {
        heading: 'Why Core CS MCQs Make or Break Adobe Shortlists',
        summary:
          'Unlike pure-coding OAs, Adobe allocates roughly half its online assessment score/time to fast quantitative aptitude and deep OS/OOPs concepts.',
        bullets: [
          'Review OS Paging, Virtual Memory, Semaphore synchronization, and C++ OOPs/vtable/pointer behavior closely.',
          'Practice fast mental math so Aptitude MCQs leave generous buffer time for tricky OS/Output questions.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Rounds 1 & 2', details: 'Puzzles (e.g., probability/logic brainteasers), linked-list/tree reversals, bit manipulation, OS concurrency, and project depth.' },
      { round: 'HR / Behavioral Round', details: 'Checks product creativity, ownership stories, and long-term alignment with Adobe digital media/cloud teams.' },
    ],
    prepTips: [
      'Balance LeetCode Easy-Medium Arrays/Strings/DP with OS/DBMS/C++ MCQ speed practice.',
      'Revisit classic Adobe interview puzzles alongside bit manipulation and binary tree problems.',
    ],
    sources: [
      { label: 'GeeksforGeeks — Adobe SheCodes SDE OA & Interview', url: 'https://www.geeksforgeeks.org/interview-experiences/adobe-interview-experience-shecodes-software-engineer/' },
      { label: 'GeeksforGeeks — Adobe SheCodes On-Campus Breakdown', url: 'https://www.geeksforgeeks.org/interview-experiences/adobe-shecodes-interview-experience-product-intern-on-campus/' },
      { label: 'Assessfy — Adobe Campus Online Assessment Pattern', url: 'https://assessfy.com/placement/adobe' },
    ],
  },
  {
    slug: 'atlassian',
    badge: 'Atlassian Product SDE 2026',
    title: 'Atlassian Campus SDE Hiring — 90-Min HackerRank OA & Values-Driven Loop Pattern',
    overview:
      'Atlassian’s campus SDE online assessment runs strictly on HackerRank Secure Mode for 90 minutes, challenging candidates with 3 algorithmic/implementation problems (increasing Easy → Medium-Hard) where passing 100% hidden test cases is typically required for shortlisting.',
    atAGlance: [
      ['Assessment Platform', 'HackerRank (Secure & Strict Proctoring Mode)'],
      ['Total Duration', '90 minutes'],
      ['Question Count', '3 Coding Problems (occasionally 4 in specific campus drives)'],
      ['Shortlist Threshold', 'High bar — typically requires solving all 3 questions cleanly across hidden test cases'],
    ],
    stages: [
      ['1', 'HackerRank Coding Assessment (90 mins)', '3 implementation/DSA problems evaluating clean modular coding & hidden edge cases.', 'Yes'],
      ['2', 'Technical Round 1 (Coding & Problem Solving)', '45–60 min live DSA interview focused heavily on HashMaps, Priority Queues, Sliding Windows & clean modularity.', 'Yes'],
      ['3', 'Technical Round 2 (System / Component & Projects)', '45–60 min resume deep dive + practical new-grad design (e.g., Rate Limiter, DB choices).', 'Yes'],
      ['4', 'Values & Management Round', '45-min behavioral assessment mapped explicitly to Atlassian’s 5 Core Values.', 'Yes'],
    ],
    flow: 'HackerRank 3-Coding OA (90m) → Coding Interview → Practical Design / Project Round → Values Interview → Offer',
    roles: [
      ['Software Engineer (P30 New Grad)', '~₹55.00 – ₹80.00+ LPA (Total Comp)', 'Clean code architecture, high HackerRank pass rate & Atlassian Values'],
    ],
    examTable: [
      ['Problem 1 (Implementation / Strings)', '1 Problem', 'Shared 90m Window', 'Easy–Medium: Parsing, custom encoding/decoding, Romanizer / run-length compression'],
      ['Problem 2 (Arrays / Sliding Window)', '1 Problem', 'Shared 90m Window', 'Medium: Partitioning, parity permutations, Maximum of Minimums across K-sized subarrays'],
      ['Problem 3 (Greedy / DP / Optimization)', '1 Problem', 'Shared 90m Window', 'Medium–Hard: Interval scheduling, palindromic subsequences, minimum operations under constraints'],
    ],
    deepDives: [
      {
        heading: 'Clean Code & Atlassian Values Assessment',
        summary:
          'Atlassian interviewers judge not just runtime Big-O, but readable helper decomposition, clean variable naming, and proactive corner-case tests.',
        bullets: [
          'Expect practical engineering design prompts like implementing a Rate Limiter or custom HashMap/Cache utility rather than textbook trivia.',
          'Atlassian’s Values Round is an equal elimination gate — prepare honest conflict/collaboration stories matching "Open company, no bullshit" and "Play, as a team".',
        ],
      },
    ],
    interviews: [
      { round: 'DSA + Practical Design Rounds', details: 'Clean modular HashMap/Heap coding + entry-level component architecture (rate limiters, voting systems, DB schemas).' },
      { round: 'Values & Behavioral Round', details: 'Deep situational probing on feedback reception, customer empathy, teamwork friction, and transparency.' },
    ],
    prepTips: [
      'Drill tricky string parsing, monotonic deque sliding-window questions, and DP/greedy optimizations under a 90-minute timer.',
      'Practice structuring live interview code cleanly with unit-test style dry-runs and explicit edge guards.',
    ],
    sources: [
      { label: 'InterviewFox — Atlassian HackerRank OA Guide', url: 'https://interviewfox.ai/interview-questions/atlassian-hackerrank/' },
      { label: 'GeeksforGeeks — Atlassian On-Campus Loop Experience', url: 'https://www.geeksforgeeks.org/interview-experiences/atlassian-interview-experience-for-internship-on-campus/' },
      { label: 'PrepInsta — Atlassian Placement Papers & Pattern', url: 'https://prepinsta.com/atlassian-coding-questions-and-answers/' },
    ],
  },
  {
    slug: 'cisco',
    badge: 'Cisco SWE OA 2026',
    title: 'Cisco Campus SWE & Cloud Hiring — HackerRank Networking MCQs & Coding Pattern',
    overview:
      'Cisco’s campus Software Engineer assessment (hosted on HackerRank for 60–90 minutes, commonly 75–90m) blends 15–40 rigorous Computer Networks, OS, and C-pointer MCQs with 1–3 Easy-to-Medium coding challenges.',
    atAGlance: [
      ['Assessment Platform', 'HackerRank (Strict AI & Webcam Proctoring)'],
      ['Total Duration', '60 to 90 minutes (commonly 75 or 90 mins)'],
      ['Structure', '20–40 Core CS / Networking MCQs + 1–3 Coding Problems (C++, Python, Java, C)'],
      ['Signature Emphasis', 'Heavy Computer Networks weightage (OSI/TCP-IP, CIDR subnetting, ARP/DHCP/DNS, Routers vs Switches)'],
    ],
    stages: [
      ['1', 'HackerRank Online Assessment', 'Networking/OS/DBMS/Pointer MCQs (15–40 Qs) + 1–3 Coding questions (60–90 mins).', 'Yes'],
      ['2', 'Technical Interview 1', 'DSA coding (bit manipulation, sliding window, graphs/lists) + deep TCP/IP & OS fundamentals.', 'Yes'],
      ['3', 'Technical Interview 2', 'Protocol/system debugging, packet-flow design, concurrency, and resume project architecture.', 'Yes'],
      ['4', 'Managerial / HR Round', 'Ownership, communication, role fit (SWE vs. Network Consulting Engineer), and offer discussion.', 'Yes'],
    ],
    flow: 'HackerRank OA (75–90m: Networking MCQs + Coding) → Technical Round 1 → Technical Round 2 → Managerial / HR',
    roles: [
      ['Software Engineer (SWE - Cloud/OS/Security)', '~₹15.00 – ₹22.00+ LPA', 'Strong C/C++/Python coding + deep OS & Networking MCQs'],
      ['Network Consulting Engineer (NCE)', '~₹12.00 – ₹16.00 LPA', 'IP routing, SD-WAN, subnetting, automation & protocols'],
    ],
    examTable: [
      ['Computer Networks & CS MCQs', '~15 – 40 MCQs', 'Part of 60–90m', 'OSI/TCP-IP layers, CIDR subnetting, ARP/ICMP/DHCP/DNS, TCP vs UDP, OS Paging/Mutexes, C pointers, DBMS'],
      ['Coding Problems', '1 – 3 Problems', 'Part of 60–90m', 'Easy–Medium: Arrays, Strings, HashMaps, Bit Manipulation, Grid BFS/DFS, Linked List cycles, Basic DP'],
    ],
    deepDives: [
      {
        heading: 'Why Computer Networks & C Pointers Rescue Cisco Candidates',
        summary:
          'Unlike standard SaaS OAs, Cisco awards major points for subnetting math, routing protocol layers, and low-level pointer outputs.',
        bullets: [
          'Revise TCP 3-way handshake, NAT, VLANs, MAC tables, and CIDR block calculations thoroughly.',
          'Prepare low-level C pointer arithmetic, memory layout, and bitmasking questions both for MCQs and Technical Round 1.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Rounds 1 & 2', details: 'Explain packet movement end-to-end (DNS → ARP → TCP → HTTP), deadlock prevention, and live array/graph coding.' },
      { round: 'Managerial / HR', details: 'Assesses team collaboration, debugging ownership, and preference across Cisco business units.' },
    ],
    prepTips: [
      'Do NOT skip Computer Networks or C pointers — strong MCQ scores can offset partial coding passes.',
      'Practice sliding window, bit manipulation, and BFS/DFS grid traversals on HackerRank.',
    ],
    sources: [
      { label: 'OphyAI — Cisco HackerRank OA Complete Guide', url: 'https://ophyai.com/blog/company-guides/cisco-hackerrank-online-assessment' },
      { label: 'GeeksforGeeks — Cisco SWE On-Campus Interview Process', url: 'https://www.geeksforgeeks.org/interview-experiences/cisco-interview-experience-software-engineer-profile-on-campus/' },
      { label: 'PrepInsta — Cisco Campus Coding & Test Pattern', url: 'https://prepinsta.com/cisco-coding-questions-and-answers/' },
    ],
  },
  {
    slug: 'flipkart',
    badge: 'Flipkart GRiD & SDE-1 2026',
    title: 'Flipkart GRiD & SDE-1 Campus Hiring — 90-Min Coding OA & Round Breakdown',
    overview:
      'Flipkart recruits campus SDE-1 talent heavily through its flagship Flipkart GRiD challenge and campus drives, centering its elimination OA (~90 minutes) on 3 Medium-to-Hard DSA problems across Dynamic Programming, Graphs, Trees, Heaps, and Sliding Window.',
    atAGlance: [
      ['Hiring Channels', 'Flipkart GRiD Challenge (Unstop) & On-Campus SDE-1 Assessments'],
      ['Total Duration', '90 minutes (75–90 mins if CS Fundamentals MCQs are bundled in early screening)'],
      ['Standard Format', 'Format A: 3 Coding Problems (90 mins) | Format B (Hybrid): CS MCQs + 2 Coding Problems'],
      ['Allowed Languages', 'C++, Java, Python, C'],
    ],
    stages: [
      ['1', 'Level 1 / OA Screening (CS MCQs or 3 Coding)', '90-min DSA coding round (3 Medium–Hard Qs) or Quiz + 2 Coding screening depending on GRiD edition.', 'Yes'],
      ['2', 'Technical Round 1 (Machine Coding / LLD or DSA)', 'Practical OOP machine coding (e.g., e-commerce cart/bid/ledger) or live DSA problem solving.', 'Yes'],
      ['3', 'Technical Round 2 (DSA & Problem Solving)', 'Deep algorithmic problem solving (Graphs, DP, Trees) with strict time/space complexity checks.', 'Yes'],
      ['4', 'Hiring Manager Round', 'Project architecture, scaling discussions, and Flipkart ownership culture.', 'Yes'],
    ],
    flow: 'Flipkart GRiD / Campus OA (90m) → Machine Coding / LLD → Problem Solving DSA → Hiring Manager → SDE-1 Offer',
    roles: [
      ['Software Development Engineer (SDE-1)', '~₹26.00 – ₹32.00+ LPA (Total Comp)', 'Fast Medium–Hard DSA execution + Machine Coding / LLD modularity'],
    ],
    examTable: [
      ['Format A: Pure Coding Round', '3 Coding Problems', '90 Mins', '1 Easy-Medium + 2 Medium-Hard: DP, Graphs (BFS/DFS/Dijkstra), Trees, Heaps, Sliding Window'],
      ['Format B: Hybrid Track (Select Rounds)', 'CS MCQs + 2 Coding', '75 – 90 Mins', 'OS, DBMS, OOPs, Computer Networks MCQs paired with 2 Medium hidden-test-case coding tasks'],
    ],
    deepDives: [
      {
        heading: 'GRiD Hidden Constraints & Speed Bar',
        summary:
          'Due to massive nationwide participation in Flipkart GRiD, clearing all 3 coding problems cleanly with optimal complexity is often required to advance.',
        bullets: [
          'Browser-locked webcam proctoring strictly enforces single-screen coding with zero tab switching.',
        ],
      },
    ],
    interviews: [
      { round: 'DSA & Machine Coding Rounds', details: 'Clean modular OOP machine coding (design patterns, SOLID, working test inputs) plus Medium–Hard live Graph/DP coding.' },
      { round: 'Hiring Manager Round', details: 'Walkthrough of high-impact resume projects, system trade-offs, and ownership stories.' },
    ],
    prepTips: [
      'Train on Graphs (Dijkstra/BFS/DSU), Dynamic Programming, Heaps, and Sliding Window under a 90-minute timer.',
      'Practice clean, extensible OOP console machine-coding problems (like Inventory/Booking systems) for the interview stages.',
    ],
    sources: [
      { label: 'PrepInsta — Flipkart GRiD Exam Pattern & Coding Questions', url: 'https://prepinsta.com/flipkart-grid/coding-questions-and-answers/' },
      { label: 'Assessfy — Flipkart SDE-1 Campus Assessment Format', url: 'https://assessfy.com/placement/flipkart' },
      { label: 'LeetCode Discuss — Flipkart SDE-1 Interview & OA Breakdown', url: 'https://leetcode.com/discuss/post/7691468/flipkart-interview-experience-for-sde-1-bgs2k/' },
    ],
  },
  {
    slug: 'goldman-sachs',
    badge: 'Goldman Sachs Engineering 2026',
    title: 'Goldman Sachs Engineering Campus Hiring — Updated HackerRank Modules & Diagnostics Guide',
    overview:
      'According to Goldman Sachs’ official campus HackerRank guidelines, the modern Engineering OA replaces older 2-hour aptitude tests with focused role-based HackerRank modules: Software Fundamentals (30 mins), Software Diagnostics repository debugging (45 mins), and Math (22 mins for Quant Strategist).',
    atAGlance: [
      ['Official Platform', 'HackerRank (Official Goldman Sachs Engineering Guidelines)'],
      ['Standard SWE Duration', '~75 minutes active (30m Software Fundamentals + 45m Software Diagnostics)'],
      ['Quant / Strats Module', '+22-minute Math Challenge (Probability, Statistics, Calculus, Linear Algebra MCQs)'],
      ['Built-In Diagnostics Tool', 'Software Diagnostics includes a limited built-in assistant for UI/syntax clarifications'],
    ],
    stages: [
      ['1', 'Software Fundamentals Challenge (30m)', 'Mandatory DSA coding challenge testing Arrays, Strings, Sorting/Searching & Big-O optimization.', 'Yes'],
      ['2', 'Software Diagnostics Challenge (45m)', 'Live bug diagnosis inside a pre-built Django (Python), Node.js (JS), or Spring Boot (Java) repo.', 'Yes'],
      ['3', 'Math Challenge (22m — Quant Strats Only)', 'Probability, Statistics, Calculus & Linear Algebra MCQs for Quantitative Strategist applicants.', 'Role Specific'],
      ['4', 'CoderPad Screen & Superday Loop', 'Live CoderPad algorithmic/math interviews + Superday technical & risk/engineering culture panels.', 'Yes'],
    ],
    flow: 'Fundamentals (30m) + Diagnostics Repo (45m) [+ Math 22m] → CoderPad Screen → Superday (2–3 Rounds) → Offer',
    roles: [
      ['Engineering Analyst / New Grad SWE', '~₹22.00 – ₹30.00+ LPA (Total Comp)', 'Fast baseline DSA (30m) + Django/Node/Spring Boot repo debugging (45m)'],
      ['Quantitative Strategist (Strats)', '~₹26.00 – ₹36.00+ LPA', 'Mandatory Fundamentals + advanced Probability/Calculus Math Challenge'],
    ],
    examTable: [
      ['Software Fundamentals Challenge', 'Coding Problem(s)', '30 Mins', 'Mandatory for all engineering roles: Arrays, Strings, Searching/Sorting, Big-O correctness'],
      ['Software Diagnostics Challenge', 'Repo Debugging Task', '45 Mins', 'Fix bugs/config faults inside a Django (Python), Node.js (JS), or Spring Boot (Java) codebase'],
      ['Math Challenge (Strats Track)', 'Math MCQs', '22 Mins', 'Quant Strategist only: Probability, Statistics, Linear Algebra, Multivariable Calculus'],
    ],
    deepDives: [
      {
        heading: 'How Software Diagnostics Works on HackerRank',
        summary:
          'Unlike competitive algorithm tests, Diagnostics drops you into a multi-file backend project (Django, Node.js, or Spring Boot) with broken endpoints, tests, or logic.',
        bullets: [
          'Read unit test failures and server logs systematically to isolate broken routes, models, or off-by-one business logic.',
          'External AI tools (ChatGPT, browser searches) are strictly banned; use only the built-in HackerRank limited helper if enabled.',
        ],
      },
    ],
    interviews: [
      { round: 'CoderPad Screen & Superday Panels', details: '1-on-1 shared CoderPad algorithmic problem solving, dynamic programming/math puzzles, SDLC/projects, and Engineering risk ownership.' },
    ],
    prepTips: [
      'Because Software Fundamentals gives just 30 minutes, get a working solution passing sample cases quickly before refining edge optimizations.',
      'Pick ONE stack among Django, Node.js, or Spring Boot and rehearse tracing failing integration tests locally.',
    ],
    sources: [
      { label: 'Goldman Sachs Official Careers — Guide to HackerRank Assessments', url: 'https://www.goldmansachs.com/careers/blog/guide-to-hackerrank' },
      { label: 'OphyAI — Goldman Sachs Software Fundamentals & Diagnostics Breakdown', url: 'https://ophyai.com/goldman-sachs-hackerrank' },
      { label: 'CopilotInterview — Goldman Sachs Engineering OA Guide', url: 'https://copilotinterview.com/blog/goldman-sachs-hackerrank-assessment' },
    ],
  },
  {
    slug: 'jpmorgan-chase',
    badge: 'JPMorgan CFG & SEP 2026',
    title: 'JPMorgan Chase Code for Good & SWE — HackerRank OA, HireVue & Hackathon Pattern',
    overview:
      'JPMorgan Chase hires freshers into its Software Engineer Program (SEP) primarily via Code for Good (CFG): Phase 1 is a fast 60-minute HackerRank OA (2 Easy–Medium coding questions where submission speed heavily affects shortlisting), followed by a 2-question HireVue video interview and the 24-hour Code for Good Hackathon.',
    atAGlance: [
      ['Platforms Used', 'HackerRank (Proctored OA) + HireVue (Video Interview)'],
      ['HackerRank Duration', '60 minutes (occasionally 90 mins if bundled with regional MCQs)'],
      ['Coding Cutoff & Speed', '2 Easy–Medium problems; faster 100%-pass submission timestamps heavily improve shortlist priority'],
      ['HireVue Format', '2 behavioral questions (30–60s prep + up to 2 mins speaking per prompt)'],
    ],
    stages: [
      ['1', 'Phase 1: HackerRank Online Assessment', '2 Easy–Medium DSA problems in 60 mins; speed + passing all hidden test cases are critical.', 'Yes'],
      ['2', 'Phase 2: HireVue Video Screening', '2 recorded behavioral prompts (5–10 mins total, max ~2 attempts) checking STAR clarity.', 'Yes'],
      ['3', 'Phase 3: Code for Good 24-Hr Hackathon', 'Team hackathon building full-stack tech for a non-profit while 1-on-1 JPMC mentors evaluate Git, collaboration & tech ownership.', 'Yes (Final Selection)'],
    ],
    flow: 'HackerRank 2-Coding OA (60m) → HireVue 2-Prompt Video (10m) → Code for Good 24-Hr Hackathon → SEP / Intern Offer',
    roles: [
      ['Software Engineer Program (SEP - Full-Time)', '~₹17.75 – ₹19.75 LPA', 'Fast HackerRank solve + confident HireVue + Mentor evaluation at Code for Good'],
      ['SEP Summer Intern (PPO Path)', '~₹75,000 / month + FTE PPO', 'Code for Good standout team engineering & mentor feedback'],
    ],
    examTable: [
      ['HackerRank Coding Round', '2 Coding Problems', '60 Mins', 'Easy–Medium: Arrays, Strings, Sorting/Intervals (Merge Intervals), Stacks/Queues, Greedy/Basic DP'],
      ['HireVue Behavioral Interview', '2 Recorded Video Prompts', '5 – 10 Mins', '30–60s think time + up to 2m response (e.g., team challenges, career goals, explaining complex ideas)'],
      ['Code for Good Hackathon', 'Team MVP Build + Mentors', '24 Hours', 'React/Node/Python/Java prototype for NGO problem statement + mentor technical & teamwork checks'],
    ],
    deepDives: [
      {
        heading: 'Why Speed in OA and Collaboration in CFG Matter Most',
        summary:
          'Unlike firms that rank strictly by Hard DP difficulty, JPMorgan filters high-volume Easy–Medium applicants by fast completion times and evaluates real engineering behavior inside Code for Good.',
        bullets: [
          'Frequent OA patterns: Minimum cost/operations on arrays, overlapping intervals, custom sorting, and greedy string manipulations.',
          'During HireVue, use STAR framing (Situation, Task, Action, Result) and look directly into the webcam.',
        ],
      },
    ],
    interviews: [
      { round: 'Mentor & Tech Check-ins (Code for Good)', details: 'Two or more live technical/behavioral mentor reviews during the 24-hour hackathon examining Git commits, architecture contribution, and team communication.' },
    ],
    prepTips: [
      'Code cleanly in Python or Java during the 60-minute HackerRank OA to maximize speed with zero syntax friction.',
      'Rehearse concise 90-second STAR answers for "overcoming team difficulty" and "explaining complex concepts" before opening HireVue.',
    ],
    sources: [
      { label: 'InterviewFox — JPMorgan HackerRank OA Speed & Question Guide', url: 'https://interviewfox.ai/interview-questions/jpmorgan-hackerrank-oa-guide/' },
      { label: 'GeeksforGeeks — JPMorgan Chase Code for Good & HireVue Experience', url: 'https://www.geeksforgeeks.org/interview-experiences/jp-morgan-chase-code-for-good-interview-experience-for-software-engineer-fte/' },
    ],
  },
  {
    slug: 'paypal',
    badge: 'PayPal FinTech OA 2026',
    title: 'PayPal Campus SWE Hiring — HackerRank Hybrid OA & 4-Round Technical Loop',
    overview:
      'PayPal screens campus Software Engineers on HackerRank over 90–120 minutes (commonly 90 minutes) with a hybrid format combining 10–15 Core CS/Java/SQL MCQs and 1–3 LeetCode Easy-to-Medium/Hard DSA coding challenges before a 3–5 round technical & LLD loop.',
    atAGlance: [
      ['Assessment Platform', 'HackerRank (Proctored)'],
      ['Total Duration', '90 to 120 minutes (most commonly 90 minutes)'],
      ['Format', '10–15 MCQs (Core CS, Java/C++ OOP outputs, SQL, Aptitude) + 1–3 Coding Problems'],
      ['Typical Campus Eligibility', 'B.Tech/B.E./M.Tech/MCA (CS/IT/Circuits), 7.0+ CGPA (~60–70%), zero active backlogs'],
    ],
    stages: [
      ['1', 'HackerRank Hybrid OA', '90-min test pairing 10–15 CS/OOP/SQL/Aptitude MCQs with 1–3 Coding problems.', 'Yes'],
      ['2', 'Technical Round 1 (DSA & Core CS)', '45–60 min live DSA coding (Sliding Window, DP, Trees) + OOPs/DBMS/OS fundamentals.', 'Yes'],
      ['3', 'Technical Round 2 (Project & Concurrency)', '45–60 min project deep dive, API design, multithreading/concurrency & SQL optimization.', 'Yes'],
      ['4', 'Hiring Manager / Bar Raiser + HR', '45-min entry-level LLD (e.g., Payment flow / URL shortener / Parking Lot) + PayPal Values fit.', 'Yes'],
    ],
    flow: 'HackerRank Hybrid OA (90m) → DSA Round → Project & Concurrency Round → LLD / Bar Raiser → HR',
    roles: [
      ['Software Engineer (T22 / New Grad)', '~₹22.00 – ₹34.00+ LPA (Total Comp)', 'Strong Java/OOPs outputs, medium-hard DSA, API & concurrency fundamentals'],
    ],
    examTable: [
      ['MCQ Section', '10 – 15 MCQs', '20 – 25 Mins (Target)', 'Core Java/C++ output prediction (exceptions/access modifiers), OOPs, SQL queries, OS/DBMS & basic aptitude'],
      ['Coding Section', '1 – 3 Problems', '65 – 70 Mins (Target)', 'Easy–Medium/Hard: Arrays, Strings, Hashing, Two Pointers, Dynamic Programming (Knapsack/Grid), Graphs/Trees'],
    ],
    deepDives: [
      {
        heading: 'Java/OOP Outputs & Payment-Scale Concurrency',
        summary:
          'PayPal’s MCQs test nuanced Java/C++ object-oriented behavior (inheritance rules, exception flows), while interviews emphasize safe backend concurrency.',
        bullets: [
          'Clear MCQs in <= 25 minutes so you preserve ~65 minutes for debugging hidden boundary cases on the Coding questions.',
          'Review PayPal Core Values (Innovation, Collaboration, Inclusion, Wellness) for Hiring Manager / Bar Raiser behavioral probes.',
        ],
      },
    ],
    interviews: [
      { round: 'DSA, Concurrency & Design Loop', details: 'Live DSA optimization, database query indexing, multithreading concepts, and simple payment/ledger LLD.' },
    ],
    prepTips: [
      'Drill Java/C++ OOP output-prediction MCQs alongside LeetCode Medium Arrays, Strings, and DP problems.',
      'Be prepared to design clean classes for small real-world systems (URL Shortener / Parking Lot) in the HM round.',
    ],
    sources: [
      { label: 'CopilotInterview — PayPal Online Assessment Pattern', url: 'https://copilotinterview.com/blog/paypal-online-assessment' },
      { label: 'GeeksforGeeks — PayPal On-Campus SWE Hiring Process', url: 'https://www.geeksforgeeks.org/interview-experiences/paypal-interview-experience-set-10-on-campus/' },
      { label: 'FACEPrep — PayPal Placement Papers & Syllabus', url: 'https://faceprep.in/article/paypal-placement-papers-test-pattern-syllabus-face-prep/' },
    ],
  },
];
