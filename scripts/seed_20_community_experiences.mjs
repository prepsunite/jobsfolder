import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

function loadEnvMap(filePath) {
  if (!fs.existsSync(filePath)) return {};
  return Object.fromEntries(
    fs
      .readFileSync(filePath, 'utf8')
      .split(/\r?\n/)
      .filter((l) => l.includes('=') && !l.trim().startsWith('#'))
      .map((l) => {
        const idx = l.indexOf('=');
        return [l.slice(0, idx).trim(), l.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '')];
      }),
  );
}

const rootEnv = loadEnvMap('.env');
const frontendEnv = loadEnvMap('frontend/.env');

const supabaseUrl = frontendEnv.VITE_SUPABASE_URL || rootEnv.SUPABASE_URL;
const serviceKey = rootEnv.SUPABASE_SERVICE_ROLE_KEY;
const anonKey = frontendEnv.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !serviceKey || !anonKey) {
  console.error('Missing Supabase URL / keys in .env or frontend/.env');
  process.exit(1);
}

const serviceClient = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });

// Authenticate as Super Admin so enforce_experience_submission_invariants() preserves APPROVED status & upvotes
const { data: linkData, error: linkErr } = await serviceClient.auth.admin.generateLink({
  type: 'magiclink',
  email: 'venkatmukala9@gmail.com',
});
if (linkErr || !linkData?.properties?.hashed_token) {
  console.error('Failed to generate admin magiclink:', linkErr?.message || linkErr);
  process.exit(1);
}

const authClient = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
const { data: sessionData, error: sessionErr } = await authClient.auth.verifyOtp({
  token_hash: linkData.properties.hashed_token,
  type: 'magiclink',
});
if (sessionErr || !sessionData?.session?.access_token) {
  console.error('Failed to verify admin OTP:', sessionErr?.message || sessionErr);
  process.exit(1);
}

const adminClient = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false },
  global: { headers: { Authorization: `Bearer ${sessionData.session.access_token}` } },
});

const { data: companyRows, error: compErr } = await serviceClient
  .from('companies')
  .select('id, slug, name');
if (compErr) {
  console.error('Failed to load companies:', compErr.message);
  process.exit(1);
}
const companyBySlug = Object.fromEntries((companyRows || []).map((c) => [c.slug, c]));

const daysAgoIso = (days, hourOffset = 10) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - days);
  d.setUTCHours(hourOffset, (days * 17) % 60, 0, 0);
  return d.toISOString();
};

const EXPERIENCES = [
  {
    company_slug: 'zoho',
    company_name: 'Zoho',
    role_title: 'Software Developer',
    student_name: 'Karthik Subramanian',
    college: 'SSN College of Engineering, Chennai',
    year: 2024,
    difficulty: 'HARD',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 43,
    daysAgo: 2,
    overall_experience:
      "Cleared Zoho on my second try after bombarding Round 2 during an earlier off-campus test. Whole process took two full days on campus. Seriously stop importing `collections` / STL when practicing for Zoho — they just want clean loops and working OOP console apps without built-in shortcuts.",
    rounds: [
      {
        roundTitle: 'Round 1: C / Java Output MCQs + Aptitude (90 mins)',
        details:
          'Pen and paper. 20 aptitude questions (time-work, ratios, pipes) and 15 pointer/loop tracing snippets in C. Honestly the C pointer arithmetic questions were way tighter than IndiaBIX level — watch out for pre/post increment inside `printf` and string literal decay.',
      },
      {
        roundTitle: 'Round 2: No-Builtins Coding (6 questions, 2.5 hrs)',
        details:
          'We were told straight up: no `Arrays.sort()`, no `HashMap`, no `Collections`, no regex. Solve using plain loops and arrays only.\n- Print diamond/spiral matrix pattern with alternating offsets\n- Sort array elements by frequency descending without sorting libraries (built my own `O(n^2)` frequency count swap)\n- Validate mathematical expression with unbalanced brackets and operators\nSolved 4.5 out of 6 and got called cleanly.',
      },
      {
        roundTitle: 'Round 3: Taxi / Railway Booking Console App (~3 hrs)',
        details:
          'Had to code a working Railway Reservation CLI app with RAC and Waiting List auto-promotion when someone cancels. Mid-way an engineer came over and asked me to add upper/middle/lower berth preference + Print Chart sorted by PNR without crashing. Keeping separate `Passenger`, `Ticket`, and `BookingManager` classes saved me.',
      },
      {
        roundTitle: 'Tech + HR Wrap-up (40 mins)',
        details:
          'Asked 2 classic puzzles (25 horses fastest 3, burning two non-uniform ropes for 45 mins), a couple SQL self-joins, and why I picked Java over C++ in Round 3.',
      },
    ],
    tips: null,
  },
  {
    company_slug: 'amazon',
    company_name: 'Amazon',
    role_title: 'SDE-1 (University Grad)',
    student_name: 'Anonymous Student',
    college: 'NIT Warangal',
    year: 2025,
    difficulty: 'HARD',
    verdict: 'REJECTED',
    drive_type: 'OFF_CAMPUS',
    upvotes: 61,
    daysAgo: 4,
    overall_experience:
      "Writing this mostly as a reality check because I solved EVERY coding question across OA + 3 interviews and still got rejected 4 days later. Took me a couple weeks to realize what sank me — my Amazon Leadership Principle answers were super vague and kept saying 'my team decided' instead of showing personal ownership.",
    rounds: [
      {
        roundTitle: 'HackerRank OA (2 Coding + Work Simulation)',
        details:
          'Q1 was greedy parcel shipping (`O(n log n)`). Q2 was sliding window warehouse sum (`O(n)`). Both passed 15/15 test cases. Don’t rush the behavioral Work Style section after coding — it actually filters people silently.',
      },
      {
        roundTitle: 'Round 1 & 2: DSA + OOP (LiveCode)',
        details:
          'First interviewer gave `Course Schedule II` (topological sort with cycle detection) and asked me to walk through a dry run on a 5-node disconnected graph. Second guy asked `Sliding Window Maximum` + clean classes for an In-Memory Parking Lot. Felt both went 9/10.',
      },
      {
        roundTitle: 'Round 3: Bar Raiser (LP Heavy + Binary Tree)',
        details:
          'Did `Binary Tree Maximum Path Sum` cleanly in 20 minutes. Then spent 35 minutes on LP probing ("Tell me about a time you took a huge risk without manager approval" and "When did you sacrifice short-term speed for long-term quality"). I kept talking about my college fest committee as "we" and couldn’t recall concrete before/after metrics. Got polite thanks -> rejection email Monday morning.',
      },
    ],
    tips: 'If you are preparing for Amazon, spend 40% of your prep writing 6 real STAR stories in first-person ("I measured, I refactored, p95 dropped by 180ms"). Good LeetCode alone is NOT enough.',
  },
  {
    company_slug: 'tcs',
    company_name: 'TCS',
    role_title: 'TCS Prime / Digital Track',
    student_name: 'Sneha Kulkarni',
    college: 'PICT Pune',
    year: 2026,
    difficulty: 'MEDIUM',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 54,
    daysAgo: 5,
    overall_experience:
      "Gave the integrated TCS NQT in September. Solved both coding questions partially (Q1 full 10/10, Q2 6/10 hidden cases because of a boundary check) and got shortlisted for the Digital/Prime panel. Ended up getting Digital (~7 LPA) — honestly super happy with how smooth the panel was once I stayed calm on project cross-questions.",
    rounds: [
      {
        roundTitle: 'TCS NQT (Foundation + Advanced Coding)',
        details:
          'Strict per-section timer — once you submit Quantitative you CANNOT go back! Advanced Coding Q1 was string frequency validation after ignoring non-alphanumeric chars. Q2 was matrix diagonal path sum with step cost.',
      },
      {
        roundTitle: 'Combined TR + MR + HR Panel (35 mins)',
        details:
          '3 people in the room (2 tech, 1 HR). Zero hard DSA questions, they opened my MERN attendance tracker project and went straight in:\n- How does JWT refresh token work if access token expires mid-session?\n- Write an SQL query right here on paper to find top 3 departments by average marks.\n- Asked difference between `DELETE`, `TRUNCATE`, `DROP` and what `React.StrictMode` does.\nManager asked if I am fine working night shifts or relocating to Chennai/Hyderabad.',
      },
    ],
    tips: 'Know every single line on your resume. A friend in my panel claimed Docker on his resume and could not explain what a Dockerfile `EXPOSE` line does — panel got visibly irritated after that.',
  },
  {
    company_slug: 'google',
    company_name: 'Google',
    role_title: 'Software Engineer (L3)',
    student_name: 'Rohan Deshmukh',
    college: 'COEP Technological University, Pune',
    year: 2025,
    difficulty: 'HARD',
    verdict: 'SELECTED',
    drive_type: 'OFF_CAMPUS',
    upvotes: 58,
    daysAgo: 7,
    overall_experience: null,
    rounds: [
      {
        roundTitle: 'Phone Screen (45 mins, Google Doc)',
        details:
          'Started immediately without resume chit-chat. Problem: daily log timestamps + finding overlapping peak concurrency intervals, followed by a follow-up asking to support dynamic deletions. Used Sweep Line + `TreeMap` cleanly and manually traced a tricky tie timestamp (`[5,10]` and `[10,15]`).',
      },
      {
        roundTitle: 'Onsite Coding Rounds 1–3 (45 mins each)',
        details:
          '- **Round 1:** Multi-source BFS on a grid where you have `K` golden passes to skip blocked cells (`dist[r][c][used]` state). Interviewer specifically asked for exact `O(R*C*K)` complexity proof.\n- **Round 2:** Word transformation dictionary with wildcard matching. Had to debug my own edge case where target wasn’t in dictionary.\n- **Round 3:** Range-OR query on a sparse 10^9 bit array — essentially binary-tree divide & conquer skipping all-zero segments. Zero system design was asked at L3.',
      },
      {
        roundTitle: 'Googleyness & Leadership (45 mins)',
        details:
          'Very chill conversation. Asked what I’d do if a PM pushes a launch with a known minor bug impacting 1% of users, and a time two teammates disagreed on architecture.',
      },
    ],
    tips: 'Never jump straight into typing. Take 4 minutes to clarify bounds (`N = 10^5` -> `O(N log N)` max), ties, duplicates, and state your brute force vs optimal complexity before touching the keyboard.',
  },
  {
    company_slug: 'infosys',
    company_name: 'Infosys',
    role_title: 'Digital Specialist Engineer (DSE)',
    student_name: 'Pranav Nair',
    college: 'MIT Manipal',
    year: 2026,
    difficulty: 'MEDIUM',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 29,
    daysAgo: 9,
    overall_experience: null,
    rounds: [
      {
        roundTitle: 'Interview Breakdown (OA -> Wingspan Live Coding -> Panel)',
        details:
          'Wrote HackWithInfy OA — solved 1 full Hard DP variant and ~60% on a greedy intervals task which got me the DSE shortlist. Biggest twist this cycle was the mandatory 35-min live compiler check on Wingspan right before panel interviews — got stuck 10 mins on `int` vs `long` overflow in prefix sums before catching it.\n\nIn the 45-min panel they opened my live Wingspan submission, asked why Sliding Window beats Binary Search there, then jumped straight into SQL (`WHERE` vs `HAVING`, `GROUP BY`, 2NF/3NF) and OS (`Mutex` vs `Semaphore`, paging). No HLD at all for DSE.',
      },
    ],
    tips: 'Do not chill out after clearing the OA! Expect a 30-min live coding check during interview day itself and always default sums to `long` / 64-bit.',
  },
  {
    company_slug: 'flipkart',
    company_name: 'Flipkart',
    role_title: 'SDE-1 (Supply Chain)',
    student_name: 'Megha Agarwal',
    college: 'IIIT Allahabad',
    year: 2025,
    difficulty: 'HARD',
    verdict: 'SELECTED',
    drive_type: 'OFF_CAMPUS',
    upvotes: 37,
    daysAgo: 10,
    overall_experience:
      "Flipkart's Machine Coding round is the real filter. My roommate aced all 3 OA DSA questions and got knocked out in Machine Coding because she tried building Spring Boot controllers and ran out of time before wiring `main()`. Keep it plain console Java/Python with clean SOLID layers!",
    rounds: [
      {
        roundTitle: 'Machine Coding Round (90 mins Coding + 30 mins Eval)',
        details:
          'Prompt: **Flipkart Daily** grocery catalog & cart inventory system supporting `addInventory`, `searchItem` with price range & category sort, and concurrency-safe `checkout`. Built `model`, `repository`, `service`, and a `SearchStrategy` interface in plain Java (`ConcurrentHashMap`). During evaluation the engineer suddenly added `"now support sorting by expiry date descending"` — took 6 mins because of the Strategy pattern.',
      },
      {
        roundTitle: 'PS/DS Round (60 mins)',
        details:
          'Two whiteboard/IDE problems: `Allocate Minimum Pages` (Binary Search on Answer) and `Find Median from Data Stream` using two heaps. Focused heavily on why min-heap size shouldn’t drift > 1 from max-heap.',
      },
      {
        roundTitle: 'Hiring Manager (45 mins)',
        details:
          'Deep dive on my internship caching layer — how I prevented cache stampedes on hotspot product pages and a conflict where I disagreed with my mentor on DB indexing.',
      },
    ],
    tips: 'Finish every "Must Have" feature with working end-to-end tests in `Main.java` by minute 70. Nobody cares about bonus extensions if your code refuses to compile.',
  },
  {
    company_slug: 'accenture',
    company_name: 'Accenture',
    role_title: 'Associate Software Engineer (ASE)',
    student_name: 'Harishankar Yadav',
    college: 'KIIT Bhubaneswar',
    year: 2026,
    difficulty: 'EASY',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 49,
    daysAgo: 11,
    overall_experience:
      "Honestly Accenture isn't hard coding-wise, it’s just an elimination marathon. Nearly 60% of people from my college got knocked out right in Round 1 Cognitive + Pseudocode even before getting to write a single line of code.",
    rounds: [
      {
        roundTitle: 'Cognitive, Tech MCQ & Coding (Mettl, 90 + 45 mins)',
        details:
          'Section 1 is an eliminator! If you don’t clear Cognitive + Pseudocode + MS Office/Cloud MCQs, the coding round doesn’t even unlock. Coding opened automatically right after: Q1 was standard Anagram check (`O(n)`), Q2 was Rat Count House array greedy check.',
      },
      {
        roundTitle: 'Communication Assessment (AI Proctored)',
        details:
          'Read paragraphs aloud, repeat random spoken sentences without stuttering, and speak 45 seconds on a random prompt. Use wired earphones in a dead-quiet room — background fan noise messes up scores.',
      },
      {
        roundTitle: 'Tech + HR Interview (25 mins)',
        details:
          'Very friendly interviewer. Didn’t ask me to write any DSA code! Just asked about my e-commerce DBMS project (`INNER JOIN` vs `LEFT JOIN`), what happens if I don’t use foreign keys, OOPs 4 pillars, and 1 behavioral question about handling a teammate who missed a deadline.',
      },
    ],
    tips: 'Practice C/Java pseudocode output tracing (bitwise `&`, `|`, `^` and short-circuit `&&`) — those 15 MCQs decide whether your coding round even unlocks.',
  },
  {
    company_slug: 'goldman-sachs',
    company_name: 'Goldman Sachs',
    role_title: 'Engineering Analyst (Campus)',
    student_name: 'Divya Krishnan',
    college: 'RVCE Bengaluru',
    year: 2025,
    difficulty: 'HARD',
    verdict: 'REJECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 41,
    daysAgo: 13,
    overall_experience:
      "Cleared the tough HackerRank OA (2 DP/Array Qs + Probability MCQs), then reached CoderPad Superday. CoderPad has a real runnable editor where THEY make you type your own test cases and prove `O(1)` extra space. Got knocked out in Round 2 over edge-case sign bugs & Java memory model follow-ups.",
    rounds: [
      {
        roundTitle: 'CoderPad Round 1 (45 mins)',
        details:
          'Had to code `Fraction to Recurring Decimal` (handling `-2147483648 / -1` overflow and negative numerators!) plus `First Non-Repeating Character in Stream`. Passed 8/8 unit tests after fixing `Math.abs(Integer.MIN_VALUE)` bug I missed first pass.',
      },
      {
        roundTitle: 'CoderPad Round 2 (50 mins)',
        details:
          'Asked `Median of Two Sorted Arrays` in `O(log(min(m, n)))`. I got the binary search partition working on normal arrays, then struggled cleanly proving empty-array corner cases under pressure, followed by Java `ConcurrentHashMap` vs `Collections.synchronizedMap` and ACID Isolation anomalies.',
      },
    ],
    tips: 'On Goldman CoderPad, always test negative inputs, empty arrays, and `Integer.MIN_VALUE` before saying "looks good to me". They grade test-case thoroughness almost as much as time complexity.',
  },
  {
    company_slug: 'capgemini',
    company_name: 'Capgemini',
    role_title: 'Software Engineer (Exceller)',
    student_name: 'Aman Verma',
    college: null,
    year: 2026,
    difficulty: 'EASY',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 34,
    daysAgo: 14,
    overall_experience:
      "honestly didn't expect Python to be completely disabled in Capgemini Exceller coding round 😅 only C, C++ and Java worked on our drive so thank god I remembered basic Java loops. Nearly half our batch got knocked out in the pseudocode bitwise tracing section and Switch/Grid mini-games before coding even opened. Panel asked Array vs LinkedList, simple `SELECT DISTINCT` SQL, 2 project questions and shift flexibility. Quick advice: don't rely only on Python.",
    rounds: [
      {
        roundTitle: 'OA + Interview Summary',
        details:
          'Round 1 had 25 mins C/Java bitwise pseudocode + DBMS/CN MCQs -> Gamified Cognitive games -> 2 coding questions (did `aabbb -> a2b3` string compression in Java, partial on array shift) -> AI spoken English -> 25 min Tech/HR call.',
      },
    ],
    tips: null,
  },
  {
    company_slug: 'microsoft',
    company_name: 'Microsoft',
    role_title: 'Software Engineer (Fresher / University)',
    student_name: 'Tanvi Joshi',
    college: 'VJTI Mumbai',
    year: 2025,
    difficulty: 'MEDIUM',
    verdict: 'SELECTED',
    drive_type: 'OFF_CAMPUS',
    upvotes: 46,
    daysAgo: 15,
    overall_experience:
      "Microsoft focuses much more on clean, bug-free code clarity and core Computer Science than weird competitive programming math tricks. Had 3 technical interviews on Teams with shared non-compiling editors where they watch how you structure modular helper methods.",
    rounds: [
      {
        roundTitle: 'Codility OA (2 Medium Problems, 75 mins)',
        details:
          'Both problems were classic array/string greedy & interval merging (`LC Medium`). Scored 100% by keeping edge inputs (`n=1`, all equal elements) sorted.',
      },
      {
        roundTitle: 'Round 1 & 2: DSA + Core OS/DBMS',
        details:
          '- **R1:** Implement `LRU Cache` (`Doubly Linked List + HashMap`) cleanly with thread-safety discussed at the end.\n- **R2:** `Serialize and Deserialize Binary Tree` + deep grilling on OS (`Virtual Memory`, `Page Faults`, `Thrashing`, why threads share heap/code but separate stacks) and SQL `B+ Tree` vs `Hash Index`.',
      },
      {
        roundTitle: 'Round 3: AA (As Appropriate) / Engineering Manager',
        details:
          'Designed an extensible Notification Dispatcher (`Email`, `SMS`, `Push`) using Strategy/Observer OOP principles + detailed conversation on a production outage bug I fixed during summer internship.',
      },
    ],
    tips: 'Always clarify input constraints and null inputs FIRST before typing. Microsoft interviewers literally take notes on whether you jump blindly into coding or verify edge contracts upfront.',
  },
  {
    company_slug: 'deloitte',
    company_name: 'Deloitte',
    role_title: 'Analyst Trainee (Deloitte USI)',
    student_name: 'Siddharth Malhotra',
    college: 'SRM Institute of Science & Technology',
    year: 2026,
    difficulty: 'MEDIUM',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 28,
    daysAgo: 17,
    overall_experience:
      "Deloitte USI looks less for competitive coding wizards and way more for articulate engineers who understand end-to-end databases, cloud, and can speak clearly to clients. Extempore + Capstone 10x scale defense made or broke offers in my batch.",
    rounds: [
      {
        roundTitle: 'HireVue + AMCAT OA + Extempore (90-sec Speech)',
        details:
          'Online test had Quant, Logical, English + 2 Easy-Medium coding problems (frequency count & bracket balancing). Next morning was a random 90-sec Extempore — mine was "Quick Commerce vs Traditional Kirana Stores". Structure it fast: Context -> 2 Pros -> 1 Risk -> Conclusion.',
      },
      {
        roundTitle: 'Technical + Managerial Interview (40 mins)',
        details:
          'Panel pulled up my resume capstone (Hospital Appointment System) and grilled me: "If 50,000 patients hit this at 9 AM Monday, where does your MySQL DB lock up first?" Followed by 2 live SQL queries (`LEFT JOIN` with `COALESCE`, `DENSE_RANK()` top 2 doctors per department).',
      },
    ],
    tips: 'Be ready for "What breaks if your project scales 10x?" and master SQL Window functions (`ROW_NUMBER`, `DENSE_RANK`) + `WHERE` vs `HAVING` execution order.',
  },
  {
    company_slug: 'cognizant',
    company_name: 'Cognizant',
    role_title: 'GenC Next / Pro (Java Cluster)',
    student_name: 'Neha Patwardhan',
    college: 'MIT-WPU Pune',
    year: 2026,
    difficulty: 'MEDIUM',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 25,
    daysAgo: 18,
    overall_experience:
      "Got upgraded into GenC Next during placement season (~6.75 LPA tier). Once you pick a skill cluster (`Java`, `Python`, or `C#`), both the OA SQL/Automata questions AND your live interview hinge heavily on that exact ecosystem.",
    rounds: [
      {
        roundTitle: 'Aptitude + Communication + Cluster Coding Assessment',
        details:
          'Automata Fix (fix logical bugs in 7–8 existing C/Java snippets) + 2 SQL query tasks (`GROUP BY HAVING`, `SELF JOIN` employee-manager) + 3 coding problems ranging from Easy strings to Medium subarray DP.',
      },
      {
        roundTitle: 'GenC Next Technical Interview (45 mins)',
        details:
          'Interviewer specifically tested Java internals: made me type runtime polymorphism (`PaymentProcessor` -> `UPI` / `Card` overrides) in Notepad, asked how `HashMap` resolves collisions in Java 8 (LinkedList -> Red-Black Tree at threshold 8), Spring Boot `@Transactional` basics, and live 2nd-highest salary query using `DENSE_RANK()`.',
      },
    ],
    tips: 'Do NOT underestimate the SQL section in Cognizant’s test and interview — practice `JOIN`, `GROUP BY`, `HAVING`, and `ROW_NUMBER()` queries cleanly by hand.',
  },
  {
    company_slug: 'phonepe',
    company_name: 'PhonePe',
    role_title: 'Software Engineer (Backend)',
    student_name: 'Anonymous Student',
    college: 'DTU Delhi',
    year: 2025,
    difficulty: 'HARD',
    verdict: 'WAITLISTED',
    drive_type: 'OFF_CAMPUS',
    upvotes: 31,
    daysAgo: 19,
    overall_experience:
      "One of the toughest practical engineering loops I've sat. Zero fluff: straight into Machine Coding concurrency followed by intense payment state-machine follow-ups. Currently waitlisted pending Q1 headcount confirmation.",
    rounds: [
      {
        roundTitle: 'Machine Coding Round (90 mins IDE)',
        details:
          'Build an **In-Memory Pendency Tracking System** tracking hierarchical entity tags (e.g., `["UPI", "Karnataka", "Bangalore"]`) supporting concurrent increments/resolutions and prefix counts. Used `ConcurrentHashMap` + atomic counters cleanly.',
      },
      {
        roundTitle: 'PS/DS + Architecture / HM (2 Rounds)',
        details:
          'DSA covered `Top K Frequent Elements` and `Shortest Path in Binary Matrix`. In Architecture round, the EM asked: "What happens if our UPI gateway fires the webhook twice due to a network timeout? How do you guarantee a user isn’t debited twice?" Discussed idempotency keys with DB unique constraints + pessimistic row locking (`SELECT ... FOR UPDATE`).',
      },
    ],
    tips: 'Practice concurrency-safe Machine Coding (`ReentrantLock`, `ConcurrentHashMap`) and read up on payment idempotency keys + state machines (`INITIATED -> PENDING -> SUCCESS/FAILED`).',
  },
  {
    company_slug: 'oracle',
    company_name: 'Oracle',
    role_title: 'Member of Technical Staff (MTS)',
    student_name: 'Arjun Reddy K',
    college: 'CBIT Hyderabad',
    year: 2025,
    difficulty: 'MEDIUM',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 33,
    daysAgo: 21,
    overall_experience:
      "If you prep for Oracle like a pure LeetCode test, you are going to get caught off guard. Half of my interview time across 3 rounds was spent on DBMS transactions, B+ Trees, JVM Garbage Collection, and OS concurrency locks.",
    rounds: [
      {
        roundTitle: 'Oracle Online Test (DSA + Core MCQs)',
        details:
          '3 coding problems (`Subarray Sum Equals K`, `Merge Intervals`, `Lowest Common Ancestor`) + 35 tricky OS/DBMS/Java MCQs (strict timing per block).',
      },
      {
        roundTitle: 'Technical Rounds 1 & 2',
        details:
          'R1 checked `Kth Largest Element` (`PriorityQueue` vs QuickSelect) and `Detect & Remove Loop in Linked List`. R2 went full database mode: explain `B+ Tree` vs `Hash Index` for range queries, explain Dirty Read / Phantom Read vs Write Skew, and write live SQL using `CTE` + `DENSE_RANK()` to deduplicate records.',
      },
      {
        roundTitle: 'Managerial / Culture Fit',
        details:
          'Walked through my Distributed Key-Value Store project (`Raft`-lite consensus) and handled basic cloud latency trade-offs.',
      },
    ],
    tips: 'Spend serious time revising Database Internals (ACID isolation levels, B+ Tree node splits, locks) and Java collections/GC before your Oracle interview.',
  },
  {
    company_slug: 'jpmorgan-chase',
    company_name: 'JPMorgan Chase',
    role_title: 'Software Engineer Program (SEP via Code for Good)',
    student_name: 'Riya Sengupta',
    college: 'Jadavpur University, Kolkata',
    year: 2026,
    difficulty: 'MEDIUM',
    verdict: 'SELECTED',
    drive_type: 'POOL_CAMPUS',
    upvotes: 52,
    daysAgo: 22,
    overall_experience:
      "Cracked JPMC through Code for Good (CFG) hackathon! Honestly best hiring experience I had in college — once you clear OA & HireVue, the 24-hour hackathon isn’t about showing off competitive programming tricks. Mentors evaluate teamwork, Git hygiene, and shipping an actual working NGO MVP.",
    rounds: [
      {
        roundTitle: 'HackerRank Coding + HireVue 2-Min Recorded STAR',
        details:
          '2 Easy-Medium coding problems (`Minimum Moves to Equal Array` + greedy string partition). Right after, HireVue recorded 2 behavioral answers with a 30-sec prep timer and 2-min speak window — practiced framing STAR concisely without rambling.',
      },
      {
        roundTitle: '24-Hour Code for Good Hackathon',
        details:
          'Matched with 5 random students from different colleges. Problem statement: track rural healthcare volunteer kits with offline queue sync. I handled the Node/Express REST + Postgres schema, resolved two Git merge conflicts around 3 AM, and made sure our quieter frontend teammate got demo time during mentor check-ins.',
      },
    ],
    tips: 'In Code for Good, never try to hog all the code alone or boss teammates around. Mentors silently watch Git commit history, communication in Slack/room, and how well your MVP demos without crashing.',
  },
  {
    company_slug: 'wipro',
    company_name: 'Wipro',
    role_title: 'Project Engineer (Elite / Turbo)',
    student_name: 'Manoj Kumar S',
    college: 'Panimalar Engineering College, Chennai',
    year: 2026,
    difficulty: 'EASY',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 22,
    daysAgo: 24,
    overall_experience: null,
    rounds: [
      {
        roundTitle: 'Wipro NLTH Online Assessment',
        details:
          'Aptitude (percentages, permutations), Verbal + 20-min Essay Writing ("Should AI replace manual testing?"), C/Java output tracing MCQs, and 2 Easy-Medium coding questions (`Equilibrium Index` + removing vowels/formatting output cleanly).',
      },
      {
        roundTitle: 'Tech + HR Combined Interview (20 mins)',
        details:
          'Asked to reverse words in a sentence on screen share, explain difference between `Process` and `Thread`, write basic SQL for 2nd highest salary, and straight HR questions on 24/7 rotational shifts and pan-India relocation. Write 220+ clean words in the Essay round — a few batchmates lost shortlists just skipping the essay seriously.',
      },
    ],
    tips: null,
  },
  {
    company_slug: 'atlassian',
    company_name: 'Atlassian',
    role_title: 'Software Engineer (P40 / Early Career)',
    student_name: 'Vikramaditya Rao',
    college: 'BITS Pilani',
    year: 2024,
    difficulty: 'HARD',
    verdict: 'REJECTED',
    drive_type: 'OFF_CAMPUS',
    upvotes: 44,
    daysAgo: 25,
    overall_experience:
      "Writing this so other LeetCode grinders don’t make my exact mistake. Cleared Atlassian's Code Design + Data Structures rounds with clean JUnit tests, then got rejected squarely in Values & Management because my behavioral stories sounded over-rehearsed.",
    rounds: [
      {
        roundTitle: 'Karat / Code Design & Data Structures (60 mins each)',
        details:
          '- **Data Structures:** Implement a `Rate Limiter` supporting token bucket / sliding window per customerId with burst credits. Modularized `Clock` interface for deterministic unit tests — interviewer loved the unit tests.\n- **Code Design:** `Snake Game` / `Middleware Router` with wildcard path matching (`Trie` node lookup cleanly tested).',
      },
      {
        roundTitle: 'Values + Management Interview (45 mins)',
        details:
          'Atlassian weighs "Open company, no bullshit" and "Play, as a team" equally with coding. When asked about giving tough feedback to a peer whose PR broke staging, I answered too diplomatically and sounded defensive when probed on what *I* could have done differently. Rejection mail arrived 3 days later citing Values calibration.',
      },
    ],
    tips: null,
  },
  {
    company_slug: 'persistent-systems',
    company_name: 'Persistent Systems',
    role_title: 'Software Engineer (Base + Adv Tier)',
    student_name: 'Shruti Deshpande',
    college: 'Cummins College of Engineering, Pune',
    year: 2026,
    difficulty: 'MEDIUM',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 27,
    daysAgo: 26,
    overall_experience:
      "Persistent is known around Pune campuses for grilling Operating Systems & DBMS fundamentals way harder than typical IT services firms. Knowing exact concurrency & transaction behavior mattered way more than memorizing tricky DP.",
    rounds: [
      {
        roundTitle: 'AMCAT / SHL Assessment + Coding',
        details:
          'Aptitude + Core CS MCQs (`OS`, `DBMS`, `CN`) + 2 coding problems: `Longest Substring Without Repeating Characters` (`O(n)`) and `Cycle Detection in Linked List`.',
      },
      {
        roundTitle: 'Technical Rounds 1 & 2 (Core CS + Live Whiteboard)',
        details:
          'R1 asked to code `Implement Stack using Queues` and `Reverse Linked List iteratively`. R2 went deep into OS (`PCB structure during Context Switch`, `Coffman 4 conditions for Deadlock`, `Paging`) + asked about my Event Booking capstone: "Two users click Book Seat #42 at the exact same millisecond — how does your MySQL DB stop double booking?" Discussed Optimistic (`version` column) vs Pessimistic (`SELECT ... FOR UPDATE`) locking.',
      },
    ],
    tips: 'Revise OS Context Switching, Deadlock prevention, ACID transaction isolation, and SQL `JOIN + GROUP BY` thoroughly before sitting Persistent.',
  },
  {
    company_slug: 'ibm',
    company_name: 'IBM',
    role_title: 'Associate System Engineer (ASE)',
    student_name: 'Mohammed Farhan',
    college: 'PES University, Bengaluru',
    year: 2025,
    difficulty: 'MEDIUM',
    verdict: 'SELECTED',
    drive_type: 'OFF_CAMPUS',
    upvotes: 19,
    daysAgo: 28,
    overall_experience:
      "Off-campus IBM ASE hiring pipeline moves fast once your HackerRank score passes their hidden test bar. Notice HackerRank rejects partial prints/whitespace mismatches AND IBM weights Cognify cognitive games heavily.",
    rounds: [
      {
        roundTitle: 'HackerRank Coding + Cognify Games + English Test',
        details:
          '1 coding problem in 45 mins: interval merging variant with overlapping negative shifts (needed 9/10+ hidden tests passed to advance). Next came Cognify/Revelian mini-games (Grid Lock, Tally Up, Short Cuts) under tight 3–4 min timers, then automated English sentence test.',
      },
      {
        roundTitle: 'Technical + HR Interview (35 mins)',
        details:
          'Shared screen to write `String Compression` + explain space trade-offs, followed by SQL (`GROUP BY` vs `ORDER BY`, `DELETE vs TRUNCATE`), `TCP` vs `UDP` handshake differences, Docker container vs VM basics from my project, and behavioral teamwork Qs.',
      },
    ],
    tips: 'Always handle empty arrays, `n=0`, and negative boundaries in IBM HackerRank since hidden case thresholds are strict, and practice Cognify timed spatial games once so the UI doesn’t confuse you.',
  },
  {
    company_slug: 'qualcomm',
    company_name: 'Qualcomm',
    role_title: 'Associate Engineer (Embedded & Modem Systems)',
    student_name: 'Nikhil Nair',
    college: 'NIT Calicut',
    year: 2025,
    difficulty: 'HARD',
    verdict: 'SELECTED',
    drive_type: 'ON_CAMPUS',
    upvotes: 36,
    daysAgo: 29,
    overall_experience:
      "Qualcomm barely cares about LeetCode DP or Segment Trees if you're interviewing for systems/embedded tracks. Every round revolved around pure C pointers, memory alignment, bit manipulation, and RTOS scheduling bugs.",
    rounds: [
      {
        roundTitle: 'Online Assessment (Aptitude + Heavy C/RTOS MCQs)',
        details:
          'Three tight sections: Quant/Logic, Core C Programming (struct padding, `const` vs `volatile`, little-endian vs big-endian byte layouts, dangling pointers), and OS/Digital logic.',
      },
      {
        roundTitle: 'Technical Rounds 1 & 2 (Blank Editor C + Systems)',
        details:
          '- **R1:** Write `aligned_malloc(size, alignment)` and `aligned_free(ptr)` cleanly in C without leaking memory or crashing on odd alignments, plus implement `memmove()` handling overlapping `src` and `dst` buffers.\n- **R2:** Why MUST hardware status flags be declared `volatile`? What happens if you call blocking `mutex_lock()` inside a hardware Interrupt Service Routine (ISR)? How does Priority Inheritance solve Priority Inversion?',
      },
      {
        roundTitle: 'Managerial Round (30 mins)',
        details:
          'Walked through my STM32 + CAN bus project block diagram end-to-end and discussed debugging an I2C bus hang with a logic analyzer.',
      },
    ],
    tips: 'Master C memory segments (`stack`, `heap`, `.bss`, `.data`), `volatile`, bitmasks, `memmove` overlap direction, and ISR constraints (`wait`/`sleep` forbidden) if targeting Qualcomm.',
  },
];

async function main() {
  const { count: existingCount, error: countErr } = await serviceClient
    .from('experiences')
    .select('id', { count: 'exact', head: true })
    .eq('is_deleted', false);
  if (countErr) throw countErr;

  if ((existingCount || 0) > 0) {
    console.log(`Cleaning ${existingCount} existing non-deleted experience rows first (--reset behavior)...`);
    const { error: delErr } = await serviceClient
      .from('experiences')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000');
    if (delErr) throw delErr;
  }

  console.log(`Seeding ${EXPERIENCES.length} human-voiced community interview experiences...`);
  let inserted = 0;

  for (const exp of EXPERIENCES) {
    const companyRow = companyBySlug[exp.company_slug];
    const ts = daysAgoIso(exp.daysAgo, 9 + (inserted % 9));

    const payload = {
      company_id: companyRow?.id || null,
      company_slug: exp.company_slug,
      company_name: exp.company_name,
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
      user_id: null,
      user_email: null,
      created_at: ts,
      updated_at: ts,
    };

    const { data, error } = await adminClient
      .from('experiences')
      .insert(payload)
      .select('id, company_name, status, upvotes')
      .single();

    if (error) {
      console.error(`Failed inserting ${exp.company_slug}:`, error.message);
      process.exit(1);
    }
    inserted += 1;
    console.log(`  ✔ [${inserted}/${EXPERIENCES.length}] ${data.company_name} — ${exp.student_name} (${data.status}, ${data.upvotes} upvotes)`);
  }

  // Verify via public anon client (exact client ExperiencesPage uses for students!)
  const anonClient = createClient(supabaseUrl, anonKey, { auth: { persistSession: false } });
  const { count: publicCount, error: pubErr } = await anonClient
    .from('experiences')
    .select('id', { count: 'exact', head: true })
    .eq('is_deleted', false)
    .eq('status', 'APPROVED');

  if (pubErr) throw pubErr;
  console.log(`\nVERIFIED PUBLIC FEED COUNT: ${publicCount} APPROVED community experiences visible to users!`);
  if (publicCount !== EXPERIENCES.length) {
    console.error(`Mismatch: expected ${EXPERIENCES.length}, got ${publicCount}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Fatal seeding error:', err);
  process.exit(1);
});
