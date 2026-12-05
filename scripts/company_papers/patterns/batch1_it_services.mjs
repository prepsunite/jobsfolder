export const BATCH_1_PATTERNS = [
  {
    slug: 'tcs',
    badge: 'Official NQT Pattern 2026',
    title: 'TCS NQT (Ninja / Digital / Prime) — Official Recruitment Process & Exam Pattern',
    overview:
      'Tata Consultancy Services conducts the integrated TCS National Qualifier Test (NQT) at authorized TCS iON centers. A single two-part test (Foundation + Advanced) maps freshers to Ninja, Digital, and Prime offers based on overall and sectional scores.',
    atAGlance: [
      ['Assessment Platform', 'TCS iON (Authorized Test Centers)'],
      ['Total Duration', '190 minutes (75 mins Foundation + 115 mins Advanced)'],
      ['Total Questions', '~82 questions (65 Foundation + ~17 Advanced)'],
      ['Negative Marking', 'None'],
      ['Section Navigation', 'Strict per-section timers; you cannot revisit a locked section once submitted or expired'],
    ],
    stages: [
      ['1', 'Registration (TCS NextStep / iON)', 'Candidate creates a CT/DT reference ID and applies for the campus or national NQT drive.', 'No'],
      ['2', 'Part A: Foundation Section', 'Mandatory 65-question aptitude, verbal, and reasoning assessment (75 mins).', 'Yes'],
      ['3', 'Part B: Advanced Section', '15 Advanced Quants/Reasoning questions (including FUB without options) + 2 Advanced Coding problems.', 'Track Upgrade'],
      ['4', 'Role Interview (Ninja / Digital / Prime)', 'Technical, Managerial, and HR interview panel calibrated to NQT performance band.', 'Yes'],
    ],
    flow: 'TCS NextStep Registration → Foundation (65 Qs, 75m) → Advanced Quants & Coding (115m) → Role-Tiered Interview → Offer',
    roles: [
      ['TCS Ninja', '~₹3.36 LPA', 'Strong Foundation performance with baseline coding/CS fundamentals'],
      ['TCS Digital', '~₹7.00 LPA', 'Strong scores in both Foundation and Advanced Quants + 1–2 Advanced Coding solves'],
      ['TCS Prime', '~₹9.00 – ₹9.36 LPA', 'Top percentile across Foundation, Advanced Aptitude, and full Advanced Coding clearance'],
    ],
    examTable: [
      ['Numerical Ability (Foundation)', '~20 Questions', '25 Mins', 'Easy–Moderate: Percentages, Profit & Loss, Time & Work, Speed/Distance, Number Systems, Ratios'],
      ['Verbal Ability (Foundation)', '~25 Questions', '25 Mins', 'Easy: Sentence Completion, Error Identification, Reading Comprehension, Passage Recall, Email Writing'],
      ['Reasoning Ability (Foundation)', '~20 Questions', '25 Mins', 'Medium: Data Arrangements, Blood Relations, Syllogisms, Coding-Decoding, Statements & Conclusions'],
      ['Advanced Quantitative & Reasoning', '~15 Questions (incl. FUB)', '25 Mins', 'Hard: Higher-level word problems, complex DI, Permutations & Combinations, Probability, Analytical Puzzles'],
      ['Advanced Coding', '2 Coding Problems', '90 Mins', 'Hard: 1 Medium + 1 Hard problem in C, C++, Java, Python, or Perl (Arrays, Strings, Matrices, Sorting/Searching)'],
    ],
    deepDives: [
      {
        heading: 'Foundation vs. Advanced Tiering Rules',
        summary:
          'Attempting Part B (Advanced) is strongly recommended even when targeting Ninja, because strong coding and advanced problem-solving can upgrade your shortlist directly to Digital or Prime.',
        bullets: [
          'Fill-in-the-Blank (FUB) questions in Advanced Quantitative/Reasoning carry no MCQ options and require exact numeric computation.',
          'Updated Verbal Ability focuses heavily on sentence completion, contextual passage recall, and structured professional email writing.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical Round (TR)', details: 'Deep dive into resume projects, OOPs, DBMS/SQL queries, OS/CN fundamentals, and live code walkthroughs from NQT.' },
      { round: 'Managerial & HR Rounds (MR / HR)', details: 'Evaluates relocation flexibility, shift adaptability, situational judgment, and background verification.' },
    ],
    prepTips: [
      'Complete all 65 Foundation MCQs without leaving blanks since there is zero negative marking.',
      'Practice non-MCQ numerical (FUB) problems in Probability, P&C, and Data Interpretation for Advanced Quant.',
      'Solve medium-hard array, matrix, and string edge-case problems in C++/Java/Python under a 90-minute clock.',
    ],
    sources: [
      { label: 'PrepInsta — TCS NQT Syllabus & Pattern', url: 'https://prepinsta.com/tcs-nqt/syllabus/' },
      { label: 'KnowledgeGate — TCS NQT Exam Structure', url: 'https://www.knowledgegate.ai/blog/tcs-nqt-exam-structure' },
      { label: 'Teknowell — TCS NQT Preparation Guide', url: 'https://teknowell.in/tcs-nqt-preparation-guide/' },
      { label: 'MyGreatLearning — TCS NQT 2026 Pattern Breakdown', url: 'https://www.mygreatlearning.com/blog/tcs-nqt-preparation-guide-2026/' },
    ],
  },
  {
    slug: 'accenture',
    badge: 'Accenture ASE / AASE 2026',
    title: 'Accenture Campus Recruitment — Latest Exam Pattern & Selection Process',
    overview:
      'Accenture evaluates engineering freshers across behavioral traits, cognitive agility, core CS technical MCQs, 3-problem coding (Backend + SQL + Frontend), and AI-scored English communication before combined Technical + HR interviews.',
    atAGlance: [
      ['Assessment Platform', 'Accenture Proctored Campus Assessment Suite'],
      ['Total Written Duration', '~175 minutes across Cognitive, Technical & Coding (plus ~30 mins Communication)'],
      ['Negative Marking', 'None reported'],
      ['Elimination Policy', 'Each assessment block functions as an elimination / shortlist gate'],
    ],
    stages: [
      ['1', 'Registration & Profile Screening', 'Candidate submits campus drive details and eligibility criteria.', 'No'],
      ['2', 'Behavioral & Cognitive Assessment', '54 behavioral statements (~20 mins) + gamified/aptitude cognitive tasks.', 'Yes'],
      ['3', 'Technical Assessment (MCQs)', '45 MCQs in 45 mins across Pseudocode, MS Office, Networking, Security & Cloud.', 'Yes'],
      ['4', 'Coding Assessment', '3 problems in 60 mins (Backend/DSA, SQL Database, Frontend Web).', 'Yes'],
      ['5', 'Communication Assessment', '~20–25 spoken/listening tasks in ~30 mins evaluating fluency and pronunciation.', 'Yes'],
      ['6', 'Combined Technical + HR Interview', '20–45 minute panel evaluating resume projects, CS fundamentals, and STAR behavioral fit.', 'Yes'],
    ],
    flow: 'Behavioral & Cognitive → Technical MCQs (45m) → 3-Problem Coding (60m) → Communication Test (30m) → Technical + HR Interview',
    roles: [
      ['Associate Software Engineer (ASE)', '~₹4.50 LPA', 'Standard fresher technology delivery track'],
      ['Advanced Associate Software Engineer (AASE)', '~₹6.50 LPA', 'Higher-performing coding & technical shortlists'],
      ['Advanced Application Engineer (AEH)', '~₹11.00 – ₹12.00 LPA', 'Premium engineering track in select campus drives'],
    ],
    examTable: [
      ['Behavioral Assessment', '~54 Statements', '20 Mins', 'Workplace situational judgment & consistency-checked personality profiling'],
      ['Cognitive Assessment', 'Aptitude / Gamified Modules', 'Varies (~35–45 Mins)', 'Verbal reasoning, critical reasoning, numerical math, and gamified path/switch tasks'],
      ['Technical Assessment', '~45 MCQs', '45 Mins', 'Pseudocode, OOP fundamentals, OS, Computer Networks, Network Security, Cloud, MS Office'],
      ['Coding Assessment', '3 Coding Problems', '60 Mins', '1 Backend/DSA (Java/Python/C#/.NET), 1 SQL Query, 1 Frontend (HTML/CSS/JS)'],
      ['Communication Assessment', '~20–25 Voice Tasks', '30 Mins', 'Sentence reading, phrase repeating, open-ended responses, listening comprehension'],
    ],
    deepDives: [
      {
        heading: '3-Stack Coding Breakdown (ASE / AASE)',
        summary:
          'Recent Accenture campus drives evaluate full-stack versatility rather than pure DSA alone.',
        bullets: [
          'Problem 1 tests core programming/DSA (arrays, strings, logic) in C, C++, Java, Python, or .NET.',
          'Problem 2 evaluates practical database querying in SQL (joins, aggregations, filtering).',
          'Problem 3 evaluates frontend web basics (DOM/layout/behavior using HTML, CSS, JavaScript).',
        ],
      },
    ],
    interviews: [
      { round: 'Technical + HR Panel Interview', details: 'Combined discussion on final-year projects, OOPs/SQL/OS concepts, basic live logic coding, and STAR behavioral questions (20–45 mins).' },
    ],
    prepTips: [
      'Maintain internal consistency across all 54 behavioral prompts — the algorithm checks reliability.',
      'Practice pseudocode trace questions and basic MS Office / Cloud Security MCQs alongside core OOPs.',
      'Prepare SQL joins and basic HTML/CSS/JavaScript tasks in addition to array/string DSA problems.',
    ],
    sources: [
      { label: 'PrepInsta — Accenture Exam Pattern & Syllabus', url: 'https://prepinsta.com/accenture/test-pattern-exam/' },
      { label: 'PlacementPreparation — Accenture Test Pattern', url: 'https://www.placementpreparation.io/accenture/syllabus-and-test-pattern/' },
      { label: 'Intervue — Accenture Recruitment Process', url: 'https://www.intervue.io/blog/accenture-recruitment-process' },
      { label: 'Hitbullseye — Accenture Assessment Pattern', url: 'https://cpt.hitbullseye.com/Accenture-Test-Pattern.php' },
    ],
  },
  {
    slug: 'infosys',
    badge: 'Infosys SE & SP/DSE 2026',
    title: 'Infosys Campus Recruitment — Systems Engineer (SE) vs. DSE & Specialist Programmer (SP)',
    overview:
      'Infosys runs two completely distinct assessment tracks: an aptitude-and-pseudocode online exam for Systems Engineer (SE) (~100 mins with strict section locks), and a 3-hour pure coding round for Digital Specialist Engineer (DSE) & Specialist Programmer (SP / HackWithInfy).',
    atAGlance: [
      ['Tracks Covered', 'Systems Engineer (SE) AND DSE / Specialist Programmer (HackWithInfy)'],
      ['SE Test Duration & Cutoff', '~100 mins; strict per-section timers, sectional cutoffs, NO backtracking'],
      ['SP / DSE Coding Duration', '180 minutes (3 Hours) for 3 Coding Questions (Easy, Medium, Hard)'],
      ['Negative Marking', 'None reported'],
    ],
    stages: [
      ['1A', 'Systems Engineer (SE) Online Test', 'Aptitude, Reasoning, Verbal, Pseudocode, and Puzzles (~100 mins, section-locked).', 'Yes'],
      ['1B', 'DSE / SP / HackWithInfy Coding Test', 'Pure 3-hour DSA coding challenge (3 questions scaling Easy → Greedy/Medium → DP/Graph Hard).', 'Yes'],
      ['2', 'Technical & Behavioral Interview', 'Core CS fundamentals + resume projects (SE) or live DSA/architecture (DSE/SP).', 'Yes'],
    ],
    flow: 'SE Track: Section-Locked Aptitude Test (100m) → Technical+HR Interview | DSE/SP Track: 3-Hr Coding (3 Qs) → Technical Panel → Offer',
    roles: [
      ['Systems Engineer (SE)', '₹3.60 – ₹4.00 LPA', 'Aptitude, pseudocode, puzzles & core CS communication'],
      ['Digital Specialist Engineer (DSE)', '₹6.25 – ₹8.00 LPA', 'Medium DSA coding + full-stack engineering skills'],
      ['Specialist Programmer (SP / HackWithInfy)', '₹9.50 – ₹21.00 LPA', 'Hard DSA (Dynamic Programming, Graphs, Trees)'],
    ],
    examTable: [
      ['SE: Logical / Analytical Reasoning', '~15 Questions', '25 Mins', 'Medium: Puzzles, Syllogisms, Coding-Decoding, Blood Relations, Data Sufficiency'],
      ['SE: Quantitative / Mathematical Ability', '~10 Questions', '35 Mins', 'Medium–Hard: Number Systems, Percentages, P&C, Probability, Cryptarithmetic, DI'],
      ['SE: Verbal Ability', '~20 Questions', '20 Mins', 'Easy–Medium: Reading Comprehension, Sentence Correction, Para Jumbles, Grammar'],
      ['SE: Pseudocode + Puzzle Solving', '~9–10 Questions combined', '20–30 Mins', 'Medium: Output tracing (loops/pointers/OOP), numerical/grid logic puzzles, short writing'],
      ['SP / DSE: Coding Challenge', '3 Coding Problems', '180 Mins (3 Hrs)', 'Q1 Easy (Arrays/Strings), Q2 Medium (Greedy/Maps/Sliding Window), Q3 Hard (DP/Graphs/Trees)'],
    ],
    deepDives: [
      {
        heading: 'DSE & Specialist Programmer Scoring Thresholds',
        summary:
          'Unlike SE, the DSE and SP/HackWithInfy test skips aptitude completely and grades candidates purely on hidden test-case clearance across C, C++, Java, Python, or JavaScript.',
        bullets: [
          'Question 1 (Easy): Targets 100% test-case completion on arrays/strings/sorting.',
          'Question 2 (Medium): Commonly Greedy/HashMaps; ~80%+ test cases boosts shortlist odds significantly.',
          'Question 3 (Hard): Dynamic Programming or Graph algorithms; even ~75% partial pass separates SP candidates.',
        ],
      },
    ],
    interviews: [
      { round: 'SE Technical + HR Interview', details: 'Combined round testing DBMS/SQL, OOPs, project overview, and location/bond readiness.' },
      { round: 'SP / DSE Technical Interview', details: 'Rigorous 45–60 min discussion covering HackWithInfy code optimization, DP/Graphs, DBMS internals, and system/project design.' },
    ],
    prepTips: [
      'For SE, practice solving cryptarithmetic puzzles and pseudocode output tracing without skipping backward (sections lock).',
      'For DSE/SP, train specifically on Greedy algorithms, Sliding Window, and multi-dimensional Dynamic Programming.',
    ],
    sources: [
      { label: 'PrepInsta — Infosys HackWithInfy, SP & DSE Pattern', url: 'https://prepinsta.com/infosys-sp-and-dse/' },
      { label: 'GenZPreparation — Infosys SE/DSE/SP 2026 Pattern', url: 'https://genzpreparation.com/blog/infosys-system-engineer-exam-pattern-syllabus-2026/' },
      { label: 'InfySkill — Infosys Exam Pattern & Section Timings', url: 'https://www.infyskill.in/guides/infosys-exam-pattern' },
    ],
  },
  {
    slug: 'cognizant',
    badge: 'Cognizant GenC / Pro / Next 2026',
    title: 'Cognizant GenC, GenC Pro & GenC Next — Hiring Process & Skill-Cluster Pattern',
    overview:
      'Cognizant evaluates candidates through a unified multi-stage funnel spanning Communication, Aptitude/Game-Based Reasoning, and Skill-Cluster Technical Assessments (Cluster 1: Java + SQL + Web, Cluster 2: Python + SQL + Cloud, or Cluster 3: C#), mapping final offers to GenC, GenC Pro, or GenC Next.',
    atAGlance: [
      ['Platforms Used', 'Superset, HackerRank, and AMCAT / SHL'],
      ['Technical Round Duration', '~105 – 120 minutes (MCQs + 2 SQL Queries + 2–4 Coding Problems)'],
      ['Aptitude & Game Round', '~80 – 100 minutes (~80 Qs or Game-Based Aptitude modules)'],
      ['Communication Round', '~58 minutes (~60 spoken/reading/listening prompts)'],
    ],
    stages: [
      ['1', 'Communication Assessment', '~60 prompts (58 mins) evaluating pronunciation, fluency, and grammar.', 'Yes'],
      ['2', 'Aptitude & Game-Based Assessment', '~80 Qs in 80–100 mins (Quant, Logical Reasoning, Verbal, plus interactive cognitive games).', 'Yes'],
      ['3', 'Skill-Cluster Technical Assessment', '105–120 min assessment tailored to your chosen Skill Cluster: Coding + SQL + Technical MCQs.', 'Yes (Tier Decider)'],
      ['4', 'Technical & HR Interviews', 'Interviewers evaluate chosen cluster stack (Java/Python/C#), ANSI SQL joins, and resume projects.', 'Yes'],
    ],
    flow: 'Communication (58m) → Aptitude / Games (80–100m) → Skill-Cluster Technical + SQL + Coding (120m) → Interview → GenC / Pro / Next Offer',
    roles: [
      ['Cognizant GenC', '~₹4.00 LPA', 'Cleared core aptitude, communication, and baseline technical thresholds'],
      ['Cognizant GenC Pro', '~₹5.40 LPA', 'Stronger SQL, domain technical MCQs, and enterprise cloud/Java proficiency'],
      ['Cognizant GenC Next', '~₹6.75 LPA', 'Top-tier algorithmic coding + flawless ANSI SQL query execution + strong CS fundamentals'],
    ],
    examTable: [
      ['Communication Assessment', '~60 Prompts', '58 Mins', 'Sentence reading, repetition, jumbled sentences, Q&A, storytelling fluency'],
      ['Quantitative Aptitude', '~25 Questions', 'Part of 80–100m', 'Percentages, Profit & Loss, Time & Work, TSD, Averages, Number Systems, SI/CI'],
      ['Logical Reasoning & Cognitive Games', '~35 Questions / Games', 'Part of 80–100m', 'Coding-Decoding, Seating, Blood Relations, Data Sufficiency, Grid/Motion/Tower Games'],
      ['Verbal Ability', '~20 Questions', 'Part of 80–100m', 'Error Spotting, Sentence Improvement, Vocabulary, Reading Comprehension'],
      ['Technical MCQs (Chosen Cluster)', '10 – 25 MCQs', 'Part of 105–120m', 'Core Java / Python / C#, OOPs, DSA, OS, DBMS basics'],
      ['ANSI SQL Queries', '~2 SQL Problems', 'Part of 105–120m', 'Live query writing: JOINs, GROUP BY, HAVING, Subqueries, filtering & aggregation'],
      ['Coding Challenges', '2 – 4 Problems', 'Part of 105–120m', 'Arrays, Strings, Recursion, Sorting/Searching, Dynamic Programming (for GenC Next) + Web tasks'],
    ],
    deepDives: [
      {
        heading: 'Choosing Your Registration Skill Cluster',
        summary:
          'At registration, Cognizant requires you to pick a primary Skill Cluster which dictates your Technical Assessment and Interview questions:',
        bullets: [
          'Cluster 1: Core Java, ANSI SQL, and HTML/CSS/JavaScript basics.',
          'Cluster 2: Python, ANSI SQL, and Cloud / Data Fundamentals.',
          'Cluster 3: C# and SQL (.NET track in select drives).',
        ],
      },
    ],
    interviews: [
      { round: 'Technical + HR Interview', details: 'Cluster-specific coding checks, live SQL join/subquery exercises, project architecture, and relocation readiness.' },
    ],
    prepTips: [
      'Practice interactive cognitive mini-games (Grid, Motion, Switch) alongside standard AMCAT aptitude.',
      'Do NOT neglect SQL — writing working ANSI SQL JOINs and GROUP BY queries directly decides GenC Pro/Next upgrades.',
    ],
    sources: [
      { label: 'PrepInsta — Cognizant GenC Syllabus & Pattern', url: 'https://prepinsta.com/cognizant-syllabus/' },
      { label: 'AccioJob — Cognizant GenC / Pro / Next Breakdown', url: 'https://placement.acciojob.com/interview-kit/cognizant-genc/' },
      { label: 'Unstop — Cognizant GenC Next Coding Pattern', url: 'https://unstop.com/blog/cognizant-genc-next-pattern' },
      { label: 'PlacementPreparation — Cognizant Skill Clusters Guide', url: 'https://www.placementpreparation.io/cognizant-genc/technical-assessment/' },
    ],
  },
  {
    slug: 'capgemini',
    badge: 'Capgemini Exceller 2026',
    title: 'Capgemini Exceller Campus Hiring — Latest Assessment Pattern & Game-Based Modules',
    overview:
      'Capgemini conducts its campus hiring through the Exceller framework (hosted via Superset/CoCubes), replacing traditional math tests with Pseudocode/Tech MCQs, English Communication, Game-Based Cognitive Challenges, Coding, and Behavioral Profiling.',
    atAGlance: [
      ['Platform & Proctoring', 'Superset / CoCubes with strict AI webcam & audio proctoring'],
      ['Section Elimination', 'Technical/Pseudocode, English, and Game-Based modules each act as immediate elimination gates'],
      ['Negative Marking', 'None reported'],
      ['Package Determinant', 'Solving 1–2 Coding problems unlocks Differential / Senior Analyst packages'],
    ],
    stages: [
      ['1', 'Technical Test (Pseudocode & Core CS)', '30–40 MCQs in 40–50 mins covering Pseudocode tracing, DSA, OOPs, DBMS, Cloud & Networking.', 'Yes'],
      ['2', 'English Communication Test', '~30 questions in 30 mins evaluating grammar, comprehension, and spoken communication.', 'Yes'],
      ['3', 'Game-Based Aptitude Assessment', '4 cognitive mini-games selected from a validated pool (20–30 mins).', 'Yes'],
      ['4', 'Coding Assessment', '2 coding questions in 45 mins (unlocks higher compensation tiers).', 'Yes (for Analyst Prime / Senior)'],
      ['5', 'Behavioral Competency Profiling', '~20–25 mins situational personality profiling (no pass/fail cutoff; checks consistency).', 'Profile Check'],
      ['6', 'Technical + HR Interview', 'Deep dive into resume projects, OOPs, SQL, and adaptability.', 'Yes'],
    ],
    flow: 'Technical MCQ (45m) → English Comm (30m) → 4 Game Modules (25m) → Coding (45m) → Behavioral → Technical+HR Interview',
    roles: [
      ['Analyst (Base Tier)', '₹4.25 LPA', 'Cleared Technical MCQ, English, and Game-Based Aptitude gates'],
      ['Analyst Prime / Differential', '₹5.75 LPA', 'Solved 1 coding problem completely + strong overall metrics'],
      ['Senior Analyst', '₹7.50 LPA', 'Solved both Exceller coding challenges cleanly with strong technical interview'],
    ],
    examTable: [
      ['Technical Test & Pseudocode', '30 – 40 MCQs', '40 – 50 Mins', 'Pseudocode dry-runs, bitwise logic, DSA (Stacks/Queues/Trees/Graphs), OOPs, DBMS/SQL, Cloud basics'],
      ['English Communication', '~30 Questions', '30 Mins', 'Grammar, Error Spotting, Tenses, Articles, Reading Comprehension, Sentence Rearrangement'],
      ['Game-Based Cognitive Test', '4 Mini-Games', '20 – 30 Mins', 'Grid Challenge, Motion Challenge, Switch Challenge (rule deduction), Digit/Inductive Reasoning'],
      ['Coding Section', '2 Problems', '45 Mins', 'Easy–Medium DSA in C++, Java, Python, or C (Arrays, Strings, Hashing, Greedy logic)'],
      ['Behavioral Competency', 'Statement Pairs', '20 – 25 Mins', 'Power Skills psychometric evaluation checking workplace consistency'],
    ],
    deepDives: [
      {
        heading: 'How Capgemini Cognitive Games Work',
        summary:
          'Each mini-game begins with a short ~30-second interactive tutorial. Focus on accuracy and deliberate strategy rather than frantic clicking.',
        bullets: [
          'Switch Challenge: Deduce which transformation operator sequence converts the input symbol order to output.',
          'Grid / Motion Challenge: Memorize dot positions while distracting symmetry tasks run, or navigate paths in minimal moves.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical + HR Panel', details: 'Questions on OOP pillars, SQL joins/normalization, explanation of Exceller coding logic, projects, and shift/location flexibility.' },
    ],
    prepTips: [
      'Practice tracing nested loops, bitwise XOR/shift operations, and recursion trees on paper for the Technical MCQ round.',
      'Aim to solve all test cases of at least 1 coding problem cleanly to upgrade from ₹4.25 LPA to ₹5.75–7.50 LPA.',
    ],
    sources: [
      { label: 'PrepInsta — Capgemini Exceller Test Pattern & Syllabus', url: 'https://prepinsta.com/capgemini-syllabus/' },
      { label: 'PlacementPreparation — Capgemini Recruitment Process', url: 'https://www.placementpreparation.io/capgemini/recruitment-process/' },
      { label: 'FACEPrep — Capgemini Exceller Framework Guide', url: 'https://faceprep.in/article/capgemini-exceller-assessment-framework-2026-complete-guide/' },
    ],
  },
  {
    slug: 'wipro',
    badge: 'Wipro Elite NTH & Turbo 2026',
    title: 'Wipro Elite NTH & Turbo Hiring — Assessment Pattern, Essay & Coding Rounds',
    overview:
      'Wipro uses its Elite National Talent Hunt (NTH) assessment (hosted on AMCAT/Superset) to recruit Project Engineers and upgrade top coders to the higher-paying Wipro Turbo track.',
    atAGlance: [
      ['Assessment Platform', 'AMCAT / Superset Proctored Suite'],
      ['Total Duration', '~128 minutes (48m Aptitude + 20m Essay + 60m Coding)'],
      ['Negative Marking', 'None reported'],
      ['Navigation Rules', 'Strictly linear — no inter-sectional or intra-sectional backtracking allowed'],
    ],
    stages: [
      ['1', 'Online Assessment (Aptitude + Essay + Coding)', '128-minute composite assessment filtering Elite and Turbo cohorts.', 'Yes'],
      ['2', 'Technical Interview', 'Evaluates OOPs, DBMS/SQL, Data Structures, C/Java/Python fundamentals, and resume projects.', 'Yes'],
      ['3', 'HR / Business Discussion', 'Checks communication clarity, relocation readiness, and role alignment.', 'Yes'],
    ],
    flow: 'Online Assessment (128m: Aptitude → Essay → 2 Coding) → Technical Interview → HR Discussion → Elite / Turbo Offer',
    roles: [
      ['Project Engineer (Elite NTH)', '~₹3.50 LPA', 'Cleared Aptitude, Essay, and baseline Coding thresholds'],
      ['Wipro Turbo Engineer', '~₹5.50 – ₹6.50 LPA', 'Solved both Coding problems completely / top coding percentile'],
    ],
    examTable: [
      ['Aptitude (Quant + Logical + Verbal)', '~50 Questions', '48 Mins', 'Percentages, TSD, Time & Work, Blood Relations, Seating, Syllogisms, Grammar & Reading Comprehension'],
      ['Written Communication (Essay)', '1 Essay (200–300 words)', '20 Mins', 'Structured argument (Intro, Body, Conclusion) on technology/social topic checking grammar & flow'],
      ['Online Programming (Coding)', '2 Coding Problems', '60 Mins', 'Easy–Medium problems in Java, C, C++, or Python (Arrays, Strings, Math/Hashing, Sorting)'],
    ],
    deepDives: [
      {
        heading: 'Scoring Well in the 20-Minute Essay & Turbo Track',
        summary:
          'Wipro uses automated NLP scoring alongside human checks on the Essay section, while full test-case completion in Coding governs Turbo upgrades.',
        bullets: [
          'Avoid spelling mistakes, SMS shorthand, and fragmented sentences in the essay — keep paragraphs crisp and hit ~250+ words.',
          'Since backtracking is disabled, double-check each MCQ before pressing Next.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical & HR Rounds', details: 'Walkthrough of academic projects, core OOPs & DBMS concepts, basic coding trace, and willingness to sign applicable service terms.' },
    ],
    prepTips: [
      'Practice writing clean 250-word structured essays in 15 minutes with 5 minutes reserved for proofreading.',
      'Prioritize full test-case solutions in Java/C++/Python on arrays and strings to qualify for Turbo upgrades.',
    ],
    sources: [
      { label: 'InfySkill — Wipro Elite NTH Exam Pattern', url: 'https://www.infyskill.in/guides/wipro-elite-nth-exam-pattern' },
      { label: 'StudyBench — Wipro Elite & Turbo Placement Guide', url: 'https://www.studybench.in/blog/wipro-placement-preparation-guide' },
      { label: 'LearnFrenzy — Wipro Assessment Format', url: 'https://learnfrenzy.com/placement-prep/wipro' },
    ],
  },
  {
    slug: 'hcltech',
    badge: 'HCLTech GET Campus 2026',
    title: 'HCLTech Campus Hiring & First Careers — Latest Online Test & Interview Pattern',
    overview:
      'HCLTech conducts fresher engineering assessments (such as Graduate Engineer Trainee drives) via CoCubes/AMCAT, pairing strict 1-minute-per-question aptitude modules with CS Fundamentals MCQs and 1–2 coding tasks for development tracks.',
    atAGlance: [
      ['Assessment Platform', 'CoCubes / AMCAT (AI-Proctored)'],
      ['Total Duration', '60 to 95 minutes (varies by inclusion of Coding module)'],
      ['Negative Marking', 'None reported, but strict sectional cutoffs apply'],
      ['Section Timing', 'Individual section timers; unused time does not roll over'],
    ],
    stages: [
      ['1', 'Online Assessment', 'Quantitative, Logical, Verbal, CS Fundamentals MCQs, and (for dev tracks) 1–2 Coding problems.', 'Yes'],
      ['2', 'Versant / Communication Check', 'In select drives, evaluates spoken pronunciation and listening accuracy.', 'Conditional'],
      ['3', 'Technical Interview', 'Core CS (DBMS, OS, DSA, C/Java/OOPs) and final-year capstone project discussion.', 'Yes'],
      ['4', 'HR Interview', 'Behavioral check, shift/relocation flexibility, and service commitment.', 'Yes'],
    ],
    flow: 'Online Test (60–95m) → Versant Check (Select Drives) → Technical Interview → HR Interview → Offer',
    roles: [
      ['Graduate Engineer Trainee (GET)', '~₹4.25 – ₹4.75 LPA', 'Balanced Aptitude + Computer Fundamentals + foundational coding'],
      ['Digital / Specialist Dev Track', '~₹5.50+ LPA', 'Higher performance in Coding Challenge & Technical Panel'],
    ],
    examTable: [
      ['Quantitative Aptitude', '~15 Questions', '15 Mins', 'Percentages, Profit & Loss, TSD, Time & Work, Averages, Number Systems, Basic DI'],
      ['Logical Reasoning', '~15 Questions', '15 Mins', 'Coding-Decoding, Blood Relations, Directions, Series, Seating Arrangements, Syllogisms'],
      ['Verbal Ability', '~15 Questions', '15 Mins', 'Reading Comprehension, Error Spotting, Sentence Correction, Synonyms/Antonyms'],
      ['Computer Fundamentals / Tech MCQs', '~30 Questions', '30 Mins', 'C/C++/Java code outputs, OOPs, DBMS & SQL queries, OS basics, Computer Networks'],
      ['Coding Challenge (Dev Profiles)', '1 – 2 Questions', '20 – 45 Mins', 'Easy–Moderate problems in C, C++, Java, or Python (Arrays, Strings, Palindromes, Sorting)'],
    ],
    deepDives: [
      {
        heading: 'Speed & Output-Tracing Focus',
        summary:
          'Aptitude sections give roughly 60 seconds per question, so pacing is crucial alongside solid C/C++/Java MCQ mastery.',
        bullets: [
          'Technical MCQs emphasize predicting outputs of pointer/loop snippets and writing basic SQL SELECT/JOIN clauses.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical & HR Rounds', details: 'Evaluates core DBMS/OS theory, simple array/string coding, project architecture, and shift/location readiness.' },
    ],
    prepTips: [
      'Drill 15-minute timed aptitude sets (1 question/min speed) so you do not run out of time.',
      'Revise C/Java output tracing, SQL joins, and OS process states before your Technical MCQ block.',
    ],
    sources: [
      { label: 'HCLTech Official — Campus Hiring & Assessment Overview', url: 'https://www.hcltech.com/careers/campus-hiring' },
      { label: 'PlacementPreparation — HCLTech Test Pattern & Syllabus', url: 'https://www.placementpreparation.io/hcl/syllabus-and-test-pattern/' },
      { label: 'Unstop — HCLTech Coding & Hiring Process', url: 'https://unstop.com/blog/hcl-coding-questions' },
    ],
  },
  {
    slug: 'tech-mahindra',
    badge: 'Tech Mahindra SuperCoder 2026',
    title: 'Tech Mahindra ASE & SuperCoder — Multi-Round Assessment & Coding Pattern',
    overview:
      'Tech Mahindra follows a strict multi-round elimination pipeline hosted on AMCAT/Wheebox/SHL: Round 1 (Aptitude + Story/Essay Writing), Round 2 (Technical MCQs + Automata/Coding + Psychometric), Round 3 (AI Spoken English), and optional SuperCoder coding tracks.',
    atAGlance: [
      ['Assessment Platforms', 'AMCAT / Wheebox / SHL Remote Proctored'],
      ['Round 1 / Round 2 Duration', 'Round 1: ~60–70 mins | Round 2: ~90 mins'],
      ['SuperCoder Upgrade Track', 'Dedicated/advanced DSA coding (~90 mins in SuperCoder drives)'],
      ['Navigation & Elimination', 'Every round is an independent elimination gate; zero backward navigation'],
    ],
    stages: [
      ['1', 'Round 1: Aptitude & Essay/Story Writing', 'Logical (12 Qs), Quant (12 Qs), English (10–12 Qs), plus 1 Essay/Story (~200–400 words).', 'Yes'],
      ['2', 'Round 2: Technical, Coding & Psychometric', 'Programming (12 Qs), CS Core (12 Qs), 2 Automata/Coding tasks (45m), ~72 Psychometric items.', 'Yes'],
      ['3', 'Round 3: Conversational Spoken English', '20–30 min AI voice test (Versant/SVAR style) checking pronunciation and listening.', 'Yes'],
      ['4', 'SuperCoder Track / Tech & HR Interviews', 'DSA technical evaluation + SuperCoder coding upgrade + HR cultural fit.', 'Yes'],
    ],
    flow: 'Round 1 Aptitude+Essay (70m) → Round 2 Tech+Coding+Psychometric (90m) → Round 3 AI Spoken English (25m) → Tech & HR Interviews',
    roles: [
      ['Associate Software Engineer (ASE)', '~₹3.25 – ₹4.00 LPA', 'Cleared Round 1, Round 2, Spoken English, and panel interviews'],
      ['Tech Mahindra SuperCoder', '₹5.50 – ₹7.00+ LPA', 'Cleared medium-hard DSA / Automata coding benchmarks'],
    ],
    examTable: [
      ['Round 1: Logical & Quantitative', '12 + 12 MCQs', '15 + 15 Mins', 'Series, Puzzles, Syllogisms, Percentages, Profit & Loss, TSD, Time & Work'],
      ['Round 1: English + Essay/Story', '10–12 MCQs + 1 Essay', '15m + 15–25m', 'Grammar, Reading Comprehension, and 200–400 word essay/picture-story writing'],
      ['Round 2: Programming & CS Core MCQs', '12 + 12 MCQs', '15 + 15 Mins', 'Pseudocode, OOPs, C/Java basics, DBMS/SQL, Operating Systems, Computer Networks'],
      ['Round 2: Automata Fix / Coding', '2 Problems', '45 Mins (90m SuperCoder)', 'Code debugging / algorithmic implementation in C, C++, Java, or Python'],
      ['Round 2: Psychometric Profiling', '~72 Statements', '15 Mins', 'Behavioral consistency & workplace personality evaluation'],
      ['Round 3: Conversational English', 'AI Spoken Prompts', '20 – 30 Mins', 'Sentence reading, repetition, story retelling, pronunciation & grammar fluency'],
    ],
    deepDives: [
      {
        heading: 'Automata Fix vs. SuperCoder Track',
        summary:
          'Standard Round 2 Automata Fix requires spotting logical/compilation bugs or completing short functions, whereas SuperCoder candidates must clear multi-test-case DSA problems.',
        bullets: [
          'Do not rush Round 1 Essay writing — watch word count targets (200–400 words) and avoid grammatical errors.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical & HR Panel', details: 'Covers C/Java/Python fundamentals, DBMS normalization/SQL, project depth, and shift/relocation commitment.' },
    ],
    prepTips: [
      'Practice both Automata debugging (fixing off-by-one/pointer bugs) and scratch DSA coding.',
      'Take the Conversational English test in a quiet room with a clear headset microphone.',
    ],
    sources: [
      { label: 'PrepInsta — Tech Mahindra Recruitment & Exam Pattern', url: 'https://prepinsta.com/tech-mahindra-syllabus/' },
      { label: 'PrepInsta — Tech Mahindra SuperCoder Coding Pattern', url: 'https://prepinsta.com/tech-mahindra-placement-papers/super-coder-questions-and-answers/' },
      { label: 'GeeksforGeeks — Tech Mahindra ASE & SuperCoder Process', url: 'https://www.geeksforgeeks.org/interview-experiences/tech-mahindra-interview-experience-associate-software-engineer-supercoder-full-time/' },
    ],
  },
  {
    slug: 'ltimindtree',
    badge: 'LTIMindtree GET 2026',
    title: 'LTIMindtree Graduate Engineer Trainee (GET) — OA & AI Interview Pattern',
    overview:
      'LTIMindtree operates one of the stricter IT-services fresher pipelines via WeCP / AMCAT, pairing a 120–130 minute multi-section Online Assessment (with Spoken English & Core CS depth) with an automated AI Bot Interview before live technical panels.',
    atAGlance: [
      ['Assessment Platform', 'WeCP (We Create Problems) or AMCAT'],
      ['Total OA Duration', '~120 – 130 minutes (~75–112 Qs + 2 Coding problems in dev drives)'],
      ['Negative Marking', 'None reported; strict sectional cutoffs enforced'],
      ['Unique Stage', 'AI Video / Bot Screening Interview (e.g., Berri Mastermind) prior to or alongside live panels'],
    ],
    stages: [
      ['1', 'Online Proctored Assessment', 'Quant, Logical, Verbal, Technical CS MCQs, Spoken Communication, and Coding (select drives).', 'Yes'],
      ['2', 'AI / Bot Video Interview', 'Automated camera-based technical & project questioning testing clarity and conceptual fluency.', 'Yes'],
      ['3', 'Live Technical Panel Interview', '30–45 min deep dive into projects, OOPs, live SQL queries, OS/CN, and live pseudocode.', 'Yes'],
      ['4', 'HR Interview', 'Relocation willingness across LTIMindtree hubs, adaptability, and background check.', 'Yes'],
    ],
    flow: 'WeCP / AMCAT Online Assessment (125m) → AI Video Bot Interview → Live Technical Panel → HR → Offer',
    roles: [
      ['Graduate Engineer Trainee (GET)', '₹4.05 – ₹4.25 LPA', 'Balanced Aptitude, CS Fundamentals, Spoken English & Coding'],
      ['Edge / Specialized Coding Track', '₹5.00 – ₹6.50 LPA', 'Strong coding clearance + high AI & Technical panel ratings'],
    ],
    examTable: [
      ['Quantitative Aptitude', '10 – 15 Qs', 'Timed Segment', 'Percentages, Ratios, Profit & Loss, Time & Work, TSD, Number System, DI'],
      ['Logical & Reasoning Ability', '12 – 15 Qs', 'Timed Segment', 'Coding-Decoding, Blood Relations, Seating, Series, Syllogisms, Data Sufficiency'],
      ['Verbal / English Comprehension', '12 – 20 Qs', 'Timed Segment', 'Reading Comprehension, Error Spotting, Para-Jumbles, Vocabulary'],
      ['Technical MCQs (Core CS)', '10 – 20 Qs', 'Timed Segment', 'Heavy focus on OOPs, DBMS/SQL, Operating Systems, and Computer Networks'],
      ['Spoken English / Communication', '~20 Prompts', 'Timed Segment', 'Automated pronunciation, grammar, sentence construction & fluency module'],
      ['Coding Section (Select Drives)', '2 Problems', '35 – 60 Mins', 'Easy–Medium implementation in C, C++, Java, or Python (Arrays, Strings, Hashing)'],
    ],
    deepDives: [
      {
        heading: 'Cracking the AI / Bot Interview Stage',
        summary:
          'Many recent LTIMindtree campus batches face an AI-led video interview immediately after the OA.',
        bullets: [
          'Expect prompts on your introduction, project architecture/challenges, and core CS definitions.',
          'Maintain steady eye contact with the camera, avoid long silent pauses, and explain answers clearly with concrete examples.',
        ],
      },
    ],
    interviews: [
      { round: 'Live Technical Interview (30–45 mins)', details: 'Cross-questioning on every tech stack listed on your resume, live SQL joins/aggregations, OS synchronization/deadlocks, and short coding snippets.' },
      { round: 'HR Discussion', details: 'Checks pan-India relocation readiness (Bengaluru, Pune, Chennai, Hyderabad, Mumbai) and shift flexibility.' },
    ],
    prepTips: [
      'Give Core CS MCQs (OOPs, DBMS, OS, CN) equal priority alongside coding and aptitude.',
      'Rehearse crisp 90-second explanations of your academic projects for the AI Video Interview.',
    ],
    sources: [
      { label: 'PlacementPreparation — LTIMindtree Syllabus & Pattern', url: 'https://www.placementpreparation.io/ltimindtree/syllabus-and-test-pattern/' },
      { label: 'PrepInsta — LTIMindtree / Mindtree OA Pattern', url: 'https://prepinsta.com/mindtree-syllabus/' },
      { label: 'Skills101 — LTIMindtree Assessment Pattern', url: 'https://skills101.in/placement/ltimindtree/syllabus' },
    ],
  },
  {
    slug: 'hexaware',
    badge: 'Hexaware GET & PGET 2026',
    title: 'Hexaware Technologies — GET vs. PGET (Premier GET) Campus Exam Pattern',
    overview:
      'Hexaware recruits freshers across two distinct tiers via Superset (CoCubes/Mettl): Graduate Engineer Trainee (GET ~₹4 LPA) and Premier Graduate Engineer Trainee (PGET ~₹6 LPA), where PGET candidates must clear an additional hands-on Coding section before advancing to the SpeechX test.',
    atAGlance: [
      ['Assessment Platform', 'Superset integrated with CoCubes / Mettl + SpeechX (Communication)'],
      ['Round 1 Structure', '60 Aptitude MCQs (60m) + 30 Domain/CS MCQs (30m) + 2 Coding Qs (40–60m, PGET)'],
      ['Negative Marking', 'None reported'],
      ['Communication Engine', 'SpeechX automated AI English test (~20–30 mins)'],
    ],
    stages: [
      ['1', 'Round 1: Aptitude & Domain Test (+ Coding for PGET)', '60 Aptitude Qs + 30 Core CS/Pseudocode Qs + 2 Coding problems (PGET track).', 'Yes'],
      ['2', 'Round 2: SpeechX Communication Assessment', '20–30 min AI spoken English evaluation testing fluency, listening, and pronunciation.', 'Yes'],
      ['3', 'Round 3: Technical Interview', 'Project deep-dive, live SQL queries, OOPs, DBMS normalization, and array/string logic.', 'Yes'],
      ['4', 'Round 4: HR / Executive Interview', 'Cultural fitment, relocation readiness, and ~2-year service agreement terms.', 'Yes'],
    ],
    flow: 'Aptitude (60m) + Domain CS (30m) [+ Coding 45m for PGET] → SpeechX Comm (25m) → Technical Interview → HR Interview',
    roles: [
      ['Graduate Engineer Trainee (GET)', '~₹4.00 LPA', 'Aptitude + Domain CS MCQs + SpeechX Communication (coding typically tested in TR)'],
      ['Premier GET (PGET)', '~₹6.00 LPA', 'Mandatory 2-problem online Coding Round clearance alongside Aptitude & CS fundamentals'],
    ],
    examTable: [
      ['Aptitude Test (Quant + Logical + Verbal)', '~60 MCQs (20 each)', '60 Mins (Shared)', 'Number Systems, Percentages, P&C, Probability, Puzzles, Seating, Grammar & RC'],
      ['Domain / Computer Fundamentals', '~30 MCQs', '30 Mins', 'Pseudocode output prediction (C/C++/Java/Python), DBMS/SQL joins, OS processes, OOPs, Networks'],
      ['Coding Section (PGET Track)', '2 Coding Problems', '40 – 60 Mins', 'Easy–Medium arrays, strings, hashing, two-pointers & sorting in C, C++, Java, or Python'],
      ['SpeechX Communication Test', 'AI Voice Modules', '20 – 30 Mins', 'Reading aloud, listening comprehension, pronunciation, sentence building & fluency'],
    ],
    deepDives: [
      {
        heading: 'GET vs. PGET Track Selection Differences',
        summary:
          'Ensure you know which drive track you registered under — PGET carries higher package expectations and adds dedicated algorithmic coding filters.',
        bullets: [
          'GET candidates who skip Round 1 coding should still prepare basic array/string programs and SQL queries for the live Technical Interview.',
        ],
      },
    ],
    interviews: [
      { round: 'Technical & HR Rounds', details: 'Checks resume project implementation, DBMS indexing/joins, OOP pillars, and agreement/relocation flexibility.' },
    ],
    prepTips: [
      'Practice 60-minute composite Aptitude mocks to balance time evenly across Quant, Logical, and Verbal (20 Qs each).',
      'Revise C/Java pseudocode dry-runs and SQL JOIN/GROUP BY queries for Domain Fundamentals.',
    ],
    sources: [
      { label: 'PrepInsta — Hexaware GET & PGET Syllabus', url: 'https://prepinsta.com/hexaware/syllabus/' },
      { label: 'PlacementPreparation — Hexaware Test Pattern', url: 'https://www.placementpreparation.io/hexaware/syllabus-and-test-pattern/' },
      { label: 'PrepInsta — Hexaware Coding & Recruitment Overview', url: 'https://prepinsta.com/hexaware/' },
    ],
  },
];
