export const QUESTIONS = [
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Rearrange the four sentences P, Q, R, S to form a coherent paragraph:\nP: Consequently, database response latency fell below 12 milliseconds.\nQ: Users initially complained that checkout pages froze during flash sales.\nR: Profiling revealed missing composite indexes on the orders table.\nS: Once the team added the right B-Tree index, sequential disk scans vanished.",
    "options": [
      "Q R S P",
      "Q S R P",
      "R Q S P",
      "Q R P S"
    ],
    "correctIndex": 0,
    "explanation": "Problem statement (Q) → Root-cause diagnosis (R) → Fix applied (S) → Resulting impact introduced by \"Consequently\" (P): Q R S P."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Rearrange sentences P, Q, R, S into a coherent paragraph:\nP: However, skipping sample dry-runs often hides subtle off-by-one array bugs.\nQ: Many beginners jump straight into typing code the moment they read a problem.\nR: Tracing one small input by hand for two minutes prevents most syntax and index mistakes.\nS: Therefore, planning edge cases on scratch paper first saves time overall.",
    "options": [
      "Q P R S",
      "Q R P S",
      "P Q R S",
      "R Q P S"
    ],
    "correctIndex": 0,
    "explanation": "Habit (Q) → Contrast/flaw (\"However\", P) → Alternative solution (R) → Concluding takeaway (\"Therefore\", S): Q P R S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "EASY",
    "statement": "Arrange sentences P, Q, R, S logically:\nP: At the interview, he walked interviewers calmly through trade-offs and edge failures.\nQ: Ravi spent two months documenting every technical choice in his capstone repository.\nR: This disciplined habit helped him recall every architectural boundary effortlessly.\nS: Unsurprisingly, he cleared the technical panel on his very first attempt.",
    "options": [
      "Q R P S",
      "Q P R S",
      "R Q P S",
      "P Q R S"
    ],
    "correctIndex": 0,
    "explanation": "Action (Q) → Referent \"This disciplined habit\" (R) → Execution at interview (P) → Outcome (S): Q R P S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S coherently:\nP: Yet simply installing solar panels does not solve evening peak electricity shortages.\nQ: Solar energy costs have dropped steeply over the past decade.\nR: Storing midday surplus in grid-scale batteries bridges the gap between sunset and demand.\nS: Without storage or flexible pricing, coal plants must still ramp up every evening.",
    "options": [
      "Q P S R",
      "Q P R S",
      "P Q S R",
      "Q S P R"
    ],
    "correctIndex": 0,
    "explanation": "General progress (Q) → Qualification (\"Yet\", P) → Consequence of lacking storage (S) → Solution resolving S (R): Q P S R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange sentences P, Q, R, S coherently:\nP: In contrast, hash-based indexing computes O(1) exact lookups on equality filters.\nQ: Databases rely on specialized data structures rather than scanning tables row by row.\nR: B-Tree indexes keep keys sorted and support fast range queries such as BETWEEN dates.\nS: Choosing between them depends on whether workloads favor range scans or point queries.",
    "options": [
      "Q R P S",
      "Q P R S",
      "R Q P S",
      "Q R S P"
    ],
    "correctIndex": 0,
    "explanation": "Topic opener (Q) → First mechanism B-Tree (R) → Contrast (\"In contrast\", P) → Synthesis \"Choosing between them\" (S): Q R P S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Rearrange P, Q, R, S:\nP: Rather than blocking the user interface thread, modern browsers dispatch fetches asynchronously.\nQ: Early web pages froze completely whenever a remote server took seconds to reply.\nR: When the response eventually arrives, an event loop schedules the registered callback cleanly.\nS: As a result, users can continue scrolling smoothly while network requests execute in the background.",
    "options": [
      "Q P R S",
      "P Q R S",
      "Q R P S",
      "Q P S R"
    ],
    "correctIndex": 0,
    "explanation": "Historical problem (Q) → Async solution (P) → Callback execution step (R) → User-facing benefit (S): Q P R S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Rearrange P, Q, R, S:\nP: This separation ensures that switching payment gateways never breaks checkout cart logic.\nQ: Clean software architecture isolates unstable external vendors behind stable internal interfaces.\nR: For instance, an e-commerce app defines an abstract PaymentProcessor interface before integrating Stripe or Razorpay.\nS: Even if a provider changes its API format tomorrow, developers update only a single adapter class.",
    "options": [
      "Q R P S",
      "Q P R S",
      "R Q P S",
      "Q R S P"
    ],
    "correctIndex": 0,
    "explanation": "General principle (Q) → Concrete example (\"For instance\", R) → \"This separation\" referring to the example (P) → Long-term maintenance benefit (S): Q R P S."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S coherently:\nP: Gradually, tiny unread alerts multiplied until genuine outage pages were buried in noise.\nQ: Engineers configured Slack notifications for every minor informational warning.\nR: The on-call team then pruned thresholds rigorously to alert strictly on actionable customer impact.\nS: Alert fatigue has become one of the fastest ways to burn out reliability teams.",
    "options": [
      "S Q P R",
      "S P Q R",
      "Q P S R",
      "S Q R P"
    ],
    "correctIndex": 0,
    "explanation": "Thesis opener (S) → Typical origin (Q) → Escalation (\"Gradually\", P) → Corrective recovery (\"then pruned\", R): S Q P R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Order P, Q, R, S logically:\nP: Because each server maintains zero local session state, any instance can serve the next HTTP request.\nQ: Horizontal scaling succeeds effortlessly only when services avoid storing sticky user sessions in RAM.\nR: Storing active cart tokens in local memory instead forces load balancers to pin clients to single nodes.\nS: Consequently, losing that single node disconnects users mid-transaction whereas stateless tokens survive node restarts.",
    "options": [
      "Q R S P",
      "Q P R S",
      "R Q S P",
      "Q R P S"
    ],
    "correctIndex": 0,
    "explanation": "Opening thesis (Q) → Problem with stateful RAM sessions (R) → Consequence of losing sticky node (\"that single node\", S) → Contrast with stateless resilience (P): Q R S P."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Arrange P, Q, R, S:\nP: Yet overly aggressive mocking can let unit tests pass even when real database SQL syntax breaks.\nQ: Test doubles allow engineers to isolate business logic cleanly from slow external APIs.\nR: Combining isolated unit tests with lightweight containerized SQL integration tests resolves this blind spot.\nS: Overlooking that divergence gives teams false confidence right before production release.",
    "options": [
      "Q P S R",
      "Q S P R",
      "P Q S R",
      "Q P R S"
    ],
    "correctIndex": 0,
    "explanation": "Benefit of mocks (Q) → Contrasting flaw (\"Yet\", P) → Danger (\"that divergence\", S) → Balanced solution (\"resolves this blind spot\", R): Q P S R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Order P, Q, R, S:\nP: Such premature abstraction introduces indirection that confuses readers while yielding zero reuse.\nQ: Developers sometimes build elaborate plugin frameworks before a second concrete use case even exists.\nR: Waiting until three genuine duplicates emerge usually reveals the right shared abstraction naturally.\nS: The \"Rule of Three\" counters this tendency by favoring plain duplication over speculative complexity.",
    "options": [
      "Q P S R",
      "S Q P R",
      "Q S P R",
      "Q P R S"
    ],
    "correctIndex": 0,
    "explanation": "Observed mistake (Q) → Effect (\"Such premature abstraction\", P) → Guiding heuristic (\"this tendency\", S) → Actionable rule details (R): Q P S R."
  },
  {
    "topic_id": "paragraph-formation",
    "difficulty": "HARD",
    "statement": "Rearrange P, Q, R, S:\nP: Without explicit idempotency keys, automatic mobile retries can trigger duplicate fund debits.\nQ: Flaky cellular networks routinely drop HTTP acknowledgments even after bank servers commit a transfer.\nR: Checking an immutable client-generated UUID lets the backend replay the original receipt safely instead of charging twice.\nS: Designing reliable mobile payments therefore demands treating retries as normal, not exceptional.",
    "options": [
      "Q P S R",
      "Q S P R",
      "S Q P R",
      "P Q S R"
    ],
    "correctIndex": 0,
    "explanation": "Network failure cause (Q) → Risk without keys (P) → High-level design lesson (\"therefore\", S) → Exact UUID implementation (R): Q P S R."
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Arrange phrases P, Q, R, S to complete the sentence:\nOpening: \"Students who practice...\"\nP: build strong speed\nQ: daily timed tests\nR: before the actual\nS: online campus drive",
    "options": [
      "Q P R S",
      "P Q R S",
      "Q R P S",
      "R S Q P"
    ],
    "correctIndex": 0,
    "explanation": "\"Students who practice daily timed tests (Q) build strong speed (P) before the actual (R) online campus drive (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Arrange segments P, Q, R, S coherently:\nOpening: \"Clean documentation enables...\"\nP: new teammates\nQ: without constantly interrupting\nR: to understand modules\nS: senior software architects",
    "options": [
      "P R Q S",
      "R P Q S",
      "P Q R S",
      "S R P Q"
    ],
    "correctIndex": 0,
    "explanation": "\"Clean documentation enables new teammates (P) to understand modules (R) without constantly interrupting (Q) senior software architects (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "EASY",
    "statement": "Arrange P, Q, R, S to complete:\nOpening: \"Before submitting your code...\"\nP: boundary edge cases\nQ: always test your algorithm\nR: including empty arrays\nS: against tricky constraints and",
    "options": [
      "Q S P R",
      "Q P S R",
      "S P Q R",
      "R P Q S"
    ],
    "correctIndex": 0,
    "explanation": "\"...always test your algorithm (Q) against tricky constraints and (S) boundary edge cases (P) including empty arrays (R).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange segments P, Q, R, S cleanly:\nOpening: \"No matter how optimized...\"\nP: it will fail hidden tests\nQ: an algorithm appears initially\nR: edge inputs such as negative numbers\nS: if it overlooks",
    "options": [
      "Q P S R",
      "P Q S R",
      "Q S R P",
      "S R P Q"
    ],
    "correctIndex": 0,
    "explanation": "\"No matter how optimized an algorithm appears initially (Q), it will fail hidden tests (P) if it overlooks (S) edge inputs such as negative numbers (R).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange P, Q, R, S:\nOpening: \"Distributed databases balance...\"\nP: whenever network partitions\nQ: strict data consistency\nR: against continuous availability\nS: isolate regional nodes",
    "options": [
      "Q R P S",
      "R Q P S",
      "Q P R S",
      "P S Q R"
    ],
    "correctIndex": 0,
    "explanation": "\"Distributed databases balance strict data consistency (Q) against continuous availability (R) whenever network partitions (P) isolate regional nodes (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Order segments P, Q, R, S between fixed Opening and Closing:\nOpening: \"Candidates aiming for...\"\nP: alongside strong mastery\nQ: higher specialist packages\nR: must clear dynamic programming rounds\nS: of core relational databases\nClosing: \"during panel interviews.\"",
    "options": [
      "Q R P S",
      "Q P S R",
      "R Q P S",
      "P S Q R"
    ],
    "correctIndex": 0,
    "explanation": "\"Candidates aiming for higher specialist packages (Q) must clear dynamic programming rounds (R) alongside strong mastery (P) of core relational databases (S) during panel interviews.\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Order segments P, Q, R, S:\nOpening: \"Encryption ensures that...\"\nP: intercepted in transit\nQ: even if network packets are\nR: remains unreadable to unauthorized listeners\nS: sensitive authentication data",
    "options": [
      "Q P S R",
      "S Q P R",
      "Q S P R",
      "R S Q P"
    ],
    "correctIndex": 0,
    "explanation": "\"Encryption ensures that even if network packets are (Q) intercepted in transit (P), sensitive authentication data (S) remains unreadable to unauthorized listeners (R).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "MEDIUM",
    "statement": "Arrange segments P, Q, R, S:\nOpening: \"Rather than duplicating...\"\nP: across four separate services\nQ: extract a single shared validator\nR: validation logic identically\nS: to eliminate silent drift",
    "options": [
      "R P Q S",
      "P R Q S",
      "Q R P S",
      "S Q R P"
    ],
    "correctIndex": 0,
    "explanation": "\"Rather than duplicating validation logic identically (R) across four separate services (P), extract a single shared validator (Q) to eliminate silent drift (S).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Arrange segments P, Q, R, S:\nOpening: \"Scarcely had...\"\nP: when monitoring alerts triggered\nQ: deployed without canary checks\nR: across half the cluster\nS: the faulty configuration been",
    "options": [
      "S Q P R",
      "Q S P R",
      "S P Q R",
      "P R S Q"
    ],
    "correctIndex": 0,
    "explanation": "\"Scarcely had the faulty configuration been (S) deployed without canary checks (Q) when monitoring alerts triggered (P) across half the cluster (R).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Arrange P, Q, R, S between Opening and Closing:\nOpening: \"Although manual testing catches...\"\nP: regression suites execute reliably\nQ: automated end-to-end\nR: obvious visual layout glitches quickly\nS: after every single pull request\nClosing: \"without human fatigue.\"",
    "options": [
      "R Q P S",
      "Q P R S",
      "R P Q S",
      "S Q P R"
    ],
    "correctIndex": 0,
    "explanation": "\"Although manual testing catches obvious visual layout glitches quickly (R), automated end-to-end (Q) regression suites execute reliably (P) after every single pull request (S) without human fatigue.\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Order segments P, Q, R, S cleanly:\nOpening: \"Had the engineers...\"\nP: would never have stalled checkout\nQ: conducted a thorough load test\nR: prior to Friday's flash sale,\nS: the midnight database deadlock",
    "options": [
      "Q R S P",
      "Q S R P",
      "S P Q R",
      "R Q S P"
    ],
    "correctIndex": 0,
    "explanation": "\"Had the engineers conducted a thorough load test (Q) prior to Friday's flash sale, (R) the midnight database deadlock (S) would never have stalled checkout (P).\""
  },
  {
    "topic_id": "sentence-formation",
    "difficulty": "HARD",
    "statement": "Arrange P, Q, R, S coherently:\nOpening: \"Not until profiling exposed...\"\nP: did the backend engineers realize\nQ: inside the serialization loop\nR: repeated redundant JSON parsing\nS: why CPU usage stayed maxed out",
    "options": [
      "R Q P S",
      "Q R P S",
      "P R Q S",
      "R P Q S"
    ],
    "correctIndex": 0,
    "explanation": "\"Not until profiling exposed repeated redundant JSON parsing (R) inside the serialization loop (Q) did the backend engineers realize (P) why CPU usage stayed maxed out (S).\""
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "EASY",
    "statement": "Choose the most appropriate word to fill the blank: The deployment script failed because an outdated environment variable was ______ by mistake.",
    "options": [
      "omitted",
      "emitted",
      "admitted",
      "committed"
    ],
    "correctIndex": 0,
    "explanation": "\"Omitted\" (left out) fits naturally when a required environment variable is missing and causes script failure."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "EASY",
    "statement": "Select the best word: Good error messages should be clear and ______ rather than cryptic hexadecimal codes.",
    "options": [
      "actionable",
      "ambiguous",
      "arbitrary",
      "obsolete"
    ],
    "correctIndex": 0,
    "explanation": "\"Actionable\" (providing clear guidance on what to fix) contrasts sharply with \"cryptic hexadecimal codes\"."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "EASY",
    "statement": "Select the right word: To prevent SQL injection attacks, always use ______ queries instead of concatenating raw user strings.",
    "options": [
      "parameterized",
      "improvised",
      "summarized",
      "visualized"
    ],
    "correctIndex": 0,
    "explanation": "Standard secure database practice uses parameterized (prepared) queries."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "MEDIUM",
    "statement": "Fill in the blank accurately: Although the prototype looked impressive in isolation, its performance ______ rapidly under concurrent load.",
    "options": [
      "degraded",
      "upgraded",
      "persuaded",
      "reconciled"
    ],
    "correctIndex": 0,
    "explanation": "Contrasted by \"Although\", performance worsening under load is accurately described by \"degraded\"."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "MEDIUM",
    "statement": "Choose the exact word: The panel praised Meera's explanation as both technically ______ and easy for non-specialists to follow.",
    "options": [
      "rigorous",
      "frivolous",
      "redundant",
      "erratic"
    ],
    "correctIndex": 0,
    "explanation": "\"Rigorous\" (thorough and technically exact) complements \"easy to follow\" as positive praise."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "MEDIUM",
    "statement": "Select the best fit: Because the startup had finite runway, founders chose a ______ architecture instead of over-engineering prematurely.",
    "options": [
      "pragmatic",
      "chaotic",
      "dogmatic",
      "negligent"
    ],
    "correctIndex": 0,
    "explanation": "\"Pragmatic\" (practical, realistic given constraints) contrasts directly with \"over-engineering prematurely\"."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "MEDIUM",
    "statement": "Choose the right word: Keeping immutable audit logs allows security auditors to trace any unauthorized permission escalation ______.",
    "options": [
      "retrospectively",
      "negligently",
      "superficially",
      "indifferently"
    ],
    "correctIndex": 0,
    "explanation": "\"Retrospectively\" means looking back at past recorded events cleanly via logs."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "MEDIUM",
    "statement": "Select the most suitable word: Relying on a single database server creates a critical vulnerability that can ______ complete service downtime.",
    "options": [
      "precipitate",
      "alleviate",
      "prohibit",
      "mitigate"
    ],
    "correctIndex": 0,
    "explanation": "\"Precipitate\" means trigger or bring about suddenly (fitting a single point of failure causing downtime)."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "HARD",
    "statement": "Fill in the blank: The two engineers held ______ views on whether to adopt GraphQL or stick with versioned REST endpoints.",
    "options": [
      "divergent",
      "compliant",
      "synonymous",
      "monotonous"
    ],
    "correctIndex": 0,
    "explanation": "\"Divergent\" (differing/moving apart) fits competing architectural viewpoints."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "HARD",
    "statement": "Choose the precise word: Adding clear docstrings helps ______ the onboarding friction faced by newly hired campus graduates.",
    "options": [
      "mitigate",
      "exacerbate",
      "instigate",
      "corroborate"
    ],
    "correctIndex": 0,
    "explanation": "\"Mitigate\" means make less severe/painful, fitting reduction of onboarding friction."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "HARD",
    "statement": "Select the correct word: His vague answers lacked empirical benchmarks and failed to ______ his claim of tenfold throughput gains.",
    "options": [
      "substantiate",
      "obfuscate",
      "circumvent",
      "disseminate"
    ],
    "correctIndex": 0,
    "explanation": "\"Substantiate\" means back up a claim with solid proof/evidence."
  },
  {
    "topic_id": "selecting-words",
    "difficulty": "HARD",
    "statement": "Choose the best contextual fit: Because microservice failures can cascade unexpectedly, resilient systems treat network timeouts as ______ rather than rare anomalies.",
    "options": [
      "inevitable",
      "negligible",
      "reversible",
      "arbitrary"
    ],
    "correctIndex": 0,
    "explanation": "\"Inevitable\" contrasts directly with \"rather than rare anomalies\", expressing defensive design."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Compiler : Object Code :: Interpreter : ?",
    "options": [
      "Direct Execution",
      "Assembly Diagram",
      "Network Cable",
      "Printer Driver"
    ],
    "correctIndex": 0,
    "explanation": "A compiler translates source code into machine/object code ahead of time, whereas an interpreter performs direct execution line by line."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Thermometer : Temperature :: Anemometer : ?",
    "options": [
      "Humidity",
      "Wind Speed",
      "Earthquake",
      "Atmospheric Pressure"
    ],
    "correctIndex": 1,
    "explanation": "A thermometer measures temperature; an anemometer measures wind speed (barometer measures pressure, hygrometer humidity)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "EASY",
    "statement": "Stack : LIFO :: Queue : ?",
    "options": [
      "FILO",
      "FIFO",
      "Random Access",
      "Binary Tree"
    ],
    "correctIndex": 1,
    "explanation": "A Stack operates on Last-In First-Out (LIFO); a Queue operates on First-In First-Out (FIFO)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Architect : Blueprint :: Author : ?",
    "options": [
      "Library",
      "Outline / Manuscript",
      "Bookshelf",
      "Reader"
    ],
    "correctIndex": 1,
    "explanation": "An architect produces a design blueprint before building; an author creates an outline/manuscript for publication."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Cache : Latency :: Index : ?",
    "options": [
      "Table Scan Time",
      "Encryption Key",
      "Primary Memory",
      "Compiler Warning"
    ],
    "correctIndex": 0,
    "explanation": "Caching reduces request latency; indexing reduces database table scan time."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Scalpel : Surgeon :: Chisel : ?",
    "options": [
      "Painter",
      "Sculptor",
      "Pharmacist",
      "Musician"
    ],
    "correctIndex": 1,
    "explanation": "Primary shaping/precision tool of a surgeon is a scalpel; that of a sculptor is a chisel."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Verbose : Concise :: Ambiguous : ?",
    "options": [
      "Vague",
      "Explicit",
      "Dubious",
      "Obscure"
    ],
    "correctIndex": 1,
    "explanation": "Antonym relationship: Verbose is opposite to Concise; Ambiguous is opposite to Explicit."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "MEDIUM",
    "statement": "Router : Network Layer :: Switch : ?",
    "options": [
      "Physical Layer",
      "Data Link Layer",
      "Transport Layer",
      "Application Layer"
    ],
    "correctIndex": 1,
    "explanation": "Standard OSI mapping: Routers operate at Layer 3 (Network Layer); switches operate at Layer 2 (Data Link Layer)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Ephemeral : Permanent :: Mitigate : ?",
    "options": [
      "Alleviate",
      "Aggravate",
      "Moderate",
      "Stabilize"
    ],
    "correctIndex": 1,
    "explanation": "Antonym pair: Ephemeral (short-lived) ↔ Permanent; Mitigate (ease/lessen) ↔ Aggravate (worsen)."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Monolith : Single Process :: Microservices : ?",
    "options": [
      "Shared Global RAM",
      "Distributed Networked Services",
      "Sequential Batch Jobs",
      "Manual Assembly Code"
    ],
    "correctIndex": 1,
    "explanation": "Architectural unit relation: a Monolith deploys as one unified process; Microservices decompose into distributed networked services."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Syntax Error : Compile Time :: Null Pointer Dereference : ?",
    "options": [
      "Preprocessor Phase",
      "Runtime Exception",
      "DNS Resolution",
      "Documentation Review"
    ],
    "correctIndex": 1,
    "explanation": "Occurrence phase relation: Syntax errors trigger at compile time; null pointer dereferences typically trigger as runtime errors/exceptions."
  },
  {
    "topic_id": "verbal-analogies",
    "difficulty": "HARD",
    "statement": "Idempotent : Repeat-Safe :: Immutable : ?",
    "options": [
      "Read-Only After Creation",
      "Frequently Mutated",
      "Garbage Collected",
      "Unsorted"
    ],
    "correctIndex": 0,
    "explanation": "Conceptual equivalence: Idempotent operations are safe under repetition; Immutable objects remain read-only/unchanged after creation."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"116.52\" cy=\"31.8\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"52.8\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"27.2\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"27.2\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"52.8\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"52.8\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: right half folded left along center vertical line. Unfolding reverses each crease in opposite order across every covered layer, producing 2 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"45\" x2=\"78\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"23.88\" x2=\"45\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,63.48 42.516,59.141 47.484,59.141\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,45 168,78 102,78 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,78 168,45 102,45 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"150.84\" cy=\"62.16\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"116.071\" y=\"59.071\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"55.36\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"24.64\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"52.365\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"55.36\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"55.36\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"55.36\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"56.64\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"55.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"23.36\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"24.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: top half folded down along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"12\" x2=\"78\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"26.52\" y1=\"59.52\" x2=\"59.52\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"59.52,26.52 58.209,31.345 54.695,27.831\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 168,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"102,12 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"151.5\" cy=\"28.5\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"56\" cy=\"24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"24\" cy=\"24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"56\" cy=\"56\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"24\" cy=\"24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"56\" cy=\"56\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"56\" cy=\"24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"24\" cy=\"56\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"48.32\" cy=\"30.4\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"30.4\" cy=\"48.32\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: bottom-left corner folded diagonally up-right across main diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 2 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "EASY",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 180 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:206.99999999999997px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"78\" x2=\"78\" y2=\"12\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"63.48\" y1=\"63.48\" x2=\"28.5\" y2=\"28.5\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"28.5,28.5 33.325,29.811 29.811,33.325\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,12 102,12 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><rect x=\"114.751\" y=\"24.751\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/><circle cx=\"116.52\" cy=\"52.92\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"20.365\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"20.365\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"47.68\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"32.32\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"53.645\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"20.365\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"47.68\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><rect x=\"20.365\" y=\"20.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"47.68\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"53.645\" y=\"53.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"32.32\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: bottom-right corner folded up-left across anti-diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"23.88\" x2=\"135\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,63.48 132.516,59.141 137.484,59.141\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 225,78 192,78 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 192,45 192,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 192,78 225,78 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,78 192,45 225,45 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"208.5\" cy=\"61.5\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"24\" cy=\"56\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"24\" cy=\"24\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"56\" cy=\"56\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"56\" cy=\"24\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"24\" cy=\"56\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"56\" cy=\"56\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"24\" cy=\"56\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"24\" cy=\"24\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"31.68\" cy=\"49.6\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"31.68\" cy=\"30.4\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"48.32\" cy=\"49.6\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"48.32\" cy=\"30.4\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: top half folded down along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"23.88\" y1=\"45\" x2=\"63.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"63.48,45 59.141,47.484 59.141,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 168,12 168,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 135,78 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"66.12\" x2=\"135\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,26.52 137.484,30.859 132.516,30.859\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,12 258,45 225,45 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,45 258,12 225,12 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,45 258,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,12 258,12 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"244.8\" cy=\"26.52\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"232.471\" y=\"32.671\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"59.2\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"28.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"20.8\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"26.765\" y=\"28.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"59.2\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"28.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"59.2\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"45.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"20.8\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"26.765\" y=\"28.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"20.8\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"26.765\" y=\"45.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"59.2\" cy=\"22.08\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"28.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"59.2\" cy=\"57.92\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"47.245\" y=\"45.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"22.08\" cy=\"59.2\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"28.045\" y=\"47.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"59.2\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"45.965\" y=\"47.245\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"22.08\" cy=\"20.8\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"28.045\" y=\"26.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"57.92\" cy=\"20.8\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"45.965\" y=\"26.765\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: left half folded right along center vertical line; Step 2: bottom half folded up along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"66.12\" x2=\"135\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,26.52 137.484,30.859 132.516,30.859\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 192,45 192,12 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,12 192,12 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,12 192,45 225,45 225,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 192,12 225,12 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"223.68,43.68 215.76,43.68 223.68,35.76\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"38.72,38.72 31.04,38.72 38.72,31.04\" fill=\"#0F172A\"/><polygon points=\"41.28,38.72 48.96,38.72 41.28,31.04\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"38.72,38.72 31.04,38.72 38.72,31.04\" fill=\"#0F172A\"/><polygon points=\"38.72,41.28 31.04,41.28 38.72,48.96\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"38.72,38.72 31.04,38.72 38.72,31.04\" fill=\"#0F172A\"/><polygon points=\"38.72,41.28 31.04,41.28 38.72,48.96\" fill=\"#0F172A\"/><polygon points=\"41.28,38.72 48.96,38.72 41.28,31.04\" fill=\"#0F172A\"/><polygon points=\"41.28,41.28 48.96,41.28 41.28,48.96\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"45.12,43.84 37.44,43.84 45.12,36.16\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: bottom half folded up along center horizontal line. Unfolding reverses each crease in opposite order across every covered layer, producing 4 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"45\" x2=\"78\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"45\" y1=\"23.88\" x2=\"45\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"45,63.48 42.516,59.141 47.484,59.141\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,45 168,78 102,78 102,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"168,78 168,45 102,45 102,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"135\" y1=\"12\" x2=\"135\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"113.88\" y1=\"45\" x2=\"153.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"153.48,45 149.141,47.484 149.141,42.516\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,78 225,78 225,45 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,78 258,78 258,45 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,45 225,45 225,78 258,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,45 258,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"243.48,60.015 248.265,64.8 243.48,69.585 238.695,64.8\" fill=\"#0F172A\"/><circle cx=\"234.24\" cy=\"54.24\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"57.92,54.56 62.56,59.2 57.92,63.84 53.28,59.2\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"57.92,16.16 62.56,20.8 57.92,25.44 53.28,20.8\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"57.92,54.56 62.56,59.2 57.92,63.84 53.28,59.2\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"22.08,54.56 26.72,59.2 22.08,63.84 17.439999999999998,59.2\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"59.2,53.28 63.84,57.92 59.2,62.56 54.56,57.92\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"59.2,17.439999999999998 63.84,22.08 59.2,26.72 54.56,22.08\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"20.8,53.28 25.44,57.92 20.8,62.56 16.16,57.92\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"20.8,17.439999999999998 25.44,22.08 20.8,26.72 16.16,22.08\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><polygon points=\"57.92,54.56 62.56,59.2 57.92,63.84 53.28,59.2\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"22.08,54.56 26.72,59.2 22.08,63.84 17.439999999999998,59.2\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"48.96\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"57.92,16.16 62.56,20.8 57.92,25.44 53.28,20.8\" fill=\"#0F172A\"/><circle cx=\"48.96\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/><polygon points=\"22.08,16.16 26.72,20.8 22.08,25.44 17.439999999999998,20.8\" fill=\"#0F172A\"/><circle cx=\"31.04\" cy=\"31.04\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: top half folded down along center horizontal line; Step 2: left half folded right along center vertical line. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "MEDIUM",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"34\" y1=\"12\" x2=\"34\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"18.6\" y1=\"45\" x2=\"43.68\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"43.68,45 39.341,47.484 39.341,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"123.978,12 168,12 168,78 123.978,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"124.044,12 124.044,78 146.022,78 146.022,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"146\" y1=\"12\" x2=\"146\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"161.4\" y1=\"45\" x2=\"136.32\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"136.32,45 140.659,42.516 140.659,47.484\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"236.022,12 236.022,78 213.978,78 213.978,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"235.956,12 213.978,12 213.978,78 235.956,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"214.044,78 236.022,78 236.022,12 214.044,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"235.956,78 235.956,12 235.956,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"222.36\" cy=\"31.8\" r=\"3.63\" fill=\"#0F172A\"/><circle cx=\"227.64\" cy=\"59.52\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"37.44\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"42.56\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"63.872\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"58.752\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"21.248\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"16.128\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"37.44\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"42.56\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"21.248\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"16.128\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"37.44\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"42.56\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"63.872\" cy=\"27.2\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"58.752\" cy=\"54.08\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"29.333\" y1=\"8\" x2=\"29.333\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"50.667\" y1=\"8\" x2=\"50.667\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"27.2\" cy=\"37.44\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"54.08\" cy=\"42.56\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"27.2\" cy=\"63.872\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"54.08\" cy=\"58.752\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"27.2\" cy=\"21.248\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"54.08\" cy=\"16.128\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 0,
    "explanation": "Step 1: left third folded inward over center third; Step 2: right third folded inward over center third. Unfolding reverses each crease in opposite order across every covered layer, producing 6 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"66.12\" y1=\"45\" x2=\"26.52\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"26.52,45 30.859,42.516 30.859,47.484\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 135,78 102,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 102,12 102,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"23.88\" x2=\"135\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,63.48 132.516,59.141 137.484,59.141\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"225,45 225,78 192,78 192,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 192,45 192,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,45 192,78 225,78 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,78 192,45 225,45 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"192\" y1=\"45\" x2=\"225\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"199.92\" y1=\"70.08\" x2=\"215.76\" y2=\"54.24\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"215.76,54.24 214.449,59.065 210.935,55.551\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"315,78 282,45 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,78 315,45 282,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,45 315,78 282,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"282,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"305.1\" cy=\"56.88\" r=\"3.63\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"30.4\" cy=\"51.52\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"30.4\" cy=\"28.48\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"49.6\" cy=\"51.52\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"49.6\" cy=\"28.48\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"30.4\" cy=\"51.52\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"62.4\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"30.4\" cy=\"28.48\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"17.6\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"49.6\" cy=\"51.52\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"62.4\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"49.6\" cy=\"28.48\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"17.6\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"30.4\" cy=\"51.52\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"62.4\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"30.4\" cy=\"28.48\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"17.6\" r=\"3.52\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"51.52\" cy=\"30.4\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"62.4\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"28.48\" cy=\"30.4\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"17.6\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"51.52\" cy=\"49.6\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"62.4\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"28.48\" cy=\"49.6\" r=\"3.52\" fill=\"#0F172A\"/><circle cx=\"17.6\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: right half folded left along center vertical line; Step 2: top half folded down along center horizontal line; Step 3: bottom-left outer corner folded inward toward center. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 360 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:413.99999999999994px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"45\" y1=\"12\" x2=\"45\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"23.88\" y1=\"45\" x2=\"63.48\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"63.48,45 59.141,47.484 59.141,42.516\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"135,12 168,12 168,78 135,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"135,12 135,78 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"45\" x2=\"168\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"135\" y1=\"23.88\" x2=\"135\" y2=\"63.48\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"135,63.48 132.516,59.141 137.484,59.141\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,45 258,78 225,78 225,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"258,78 258,45 225,45 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 225,78 258,78 258,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,45 258,78 225,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"225\" y1=\"78\" x2=\"258\" y2=\"45\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"250.08\" y1=\"70.08\" x2=\"234.24\" y2=\"54.24\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"234.24,54.24 239.065,55.551 235.551,59.065\" fill=\"#FD4A32\"/><line x1=\"262\" y1=\"45\" x2=\"276\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"278,45 273,41.5 273,48.5\" fill=\"#64748B\"/><rect x=\"282\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"348,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,45 315,78 348,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,78 348,45 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"315,78 315,45 348,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,78 315,45\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"348,45 315,45 315,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"326.88\" cy=\"55.56\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"333.031\" y=\"47.191\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"51.52\" cy=\"50.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"42.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"51.52\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"31.885\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"28.48\" cy=\"50.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"42.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"28.48\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"31.885\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"51.52\" cy=\"50.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"42.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"63.885\" y=\"48.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"51.52\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"31.885\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"63.885\" y=\"25.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"51.52\" cy=\"50.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"42.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"63.885\" y=\"48.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"51.52\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"57.485\" y=\"31.885\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"61.76\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"63.885\" y=\"25.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"28.48\" cy=\"50.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"42.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"60.48\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"10.125\" y=\"48.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"28.48\" cy=\"29.76\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"16.525\" y=\"31.885\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"18.24\" cy=\"19.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"10.125\" y=\"25.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"40\" y1=\"8\" x2=\"40\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"40\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"40\" y1=\"72\" x2=\"72\" y2=\"40\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"50.24\" cy=\"51.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"42.125\" y=\"57.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"48.525\" y=\"63.885\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"29.76\" cy=\"51.52\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"31.885\" y=\"57.485\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"61.76\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"25.485\" y=\"63.885\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"50.24\" cy=\"28.48\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"42.125\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"60.48\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"48.525\" y=\"10.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"29.76\" cy=\"28.48\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"31.885\" y=\"16.525\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"19.52\" cy=\"18.24\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"25.485\" y=\"10.125\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 2,
    "explanation": "Step 1: left half folded right along center vertical line; Step 2: top half folded down along center horizontal line; Step 3: bottom-right corner folded diagonally inward toward center. Unfolding reverses each crease in opposite order across every covered layer, producing 16 symmetric figures aligned symmetrically across the dashed fold creases."
  },
  {
    "topic_id": "paper-folding",
    "difficulty": "HARD",
    "statement": "A square sheet of paper is folded and punched as shown below. Select the option showing how it will appear when completely unfolded:\n\n<svg viewBox=\"0 0 270 90\" width=\"100%\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; max-width:310.5px;\"><rect x=\"12\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"12,12 78,12 78,78 12,78\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"12\" y1=\"12\" x2=\"78\" y2=\"78\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"26.52\" y1=\"59.52\" x2=\"59.52\" y2=\"26.52\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"59.52,26.52 58.209,31.345 54.695,27.831\" fill=\"#FD4A32\"/><line x1=\"82\" y1=\"45\" x2=\"96\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"98,45 93,41.5 93,48.5\" fill=\"#64748B\"/><rect x=\"102\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"168,12 168,78 102,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"102,12 168,78 168,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><line x1=\"102\" y1=\"78\" x2=\"168\" y2=\"12\" stroke=\"#FD4A32\" stroke-width=\"1.5\" style=\"stroke-dasharray:4,2.5;\"/><line x1=\"153.48\" y1=\"63.48\" x2=\"118.5\" y2=\"28.5\" stroke=\"#FD4A32\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polygon points=\"118.5,28.5 123.325,29.811 119.811,33.325\" fill=\"#FD4A32\"/><line x1=\"172\" y1=\"45\" x2=\"186\" y2=\"45\" stroke=\"#64748B\" stroke-width=\"1.5\"/><polygon points=\"188,45 183,41.5 183,48.5\" fill=\"#64748B\"/><rect x=\"192\" y=\"12\" width=\"66\" height=\"66\" fill=\"#F8FAFC\" stroke=\"#CBD5E1\" stroke-width=\"1\" style=\"stroke-dasharray:3,2;\"/><polygon points=\"258,12 225,45 192,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"192,12 225,45 258,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 258,12 192,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><polygon points=\"225,45 192,12 258,12\" fill=\"#E2E8F0\" fill-opacity=\"0.72\" stroke=\"#1E293B\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"225\" cy=\"27.84\" r=\"3.63\" fill=\"#0F172A\"/><rect x=\"206.071\" y=\"18.151\" width=\"6.178\" height=\"6.178\" fill=\"#0F172A\"/></svg>",
    "options": [
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"40\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"13.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.965\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"40\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"13.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"60.045\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"40\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"52.365\" y=\"13.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.965\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"60.045\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>",
      "<svg viewBox=\"0 0 80 80\" width=\"80\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#FFFFFF; border:1px solid #CBD5E1; border-radius:6px;\"><rect x=\"8\" y=\"8\" width=\"64\" height=\"64\" fill=\"#FFFFFF\" stroke=\"#1E293B\" stroke-width=\"1.4\"/><line x1=\"8\" y1=\"8\" x2=\"72\" y2=\"72\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><line x1=\"8\" y1=\"72\" x2=\"72\" y2=\"8\" stroke=\"#CBD5E1\" stroke-width=\"0.9\" style=\"stroke-dasharray:2,2;\"/><circle cx=\"40\" cy=\"23.36\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"21.645\" y=\"13.965\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"56.64\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"60.045\" y=\"52.365\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"23.36\" cy=\"40\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"13.965\" y=\"21.645\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/><circle cx=\"40\" cy=\"56.64\" r=\"3.52\" fill=\"#0F172A\"/><rect x=\"52.365\" y=\"60.045\" width=\"5.99\" height=\"5.99\" fill=\"#0F172A\"/></svg>"
    ],
    "correctIndex": 3,
    "explanation": "Step 1: bottom-left corner folded diagonally up-right across main diagonal; Step 2: bottom-right corner folded up-left across anti-diagonal. Unfolding reverses each crease in opposite order across every covered layer, producing 8 symmetric figures aligned symmetrically across the dashed fold creases."
  }
];
