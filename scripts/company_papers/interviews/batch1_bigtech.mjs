/**
 * Batch 1 Technical Interview Question Banks & Candidate Hiring Experiences
 * Companies: google, amazon, microsoft, adobe, atlassian, oracle, salesforce, servicenow, sap-labs, freshworks
 */

export const BATCH_1_INTERVIEWS = {
  google: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Shortest Path Through a Graph with Restricted Zones and Single-Use Bypass Tokens',
        prompt:
          'You are given an undirected unweighted graph with N nodes (up to 10^5) and M edges (up to 2*10^5). A subset of nodes is marked as restricted security checkpoints. You start at node S and must reach node T, carrying K bypass tokens (0 <= K <= 20) where entering any restricted node consumes one token. Return the minimum number of edges traversed, or -1 if T is unreachable.',
        whyAsked:
          'Google interviewers use layered state-space graph problems to test whether candidates cleanly decouple graph topology from state dimensions without falling into exponential DFS backtracking.',
        answerHtml:
          '<p>Model the problem as shortest path over an expanded state space <code>(node, tokensUsed)</code> rather than mutating visited flags during DFS.</p><ul><li><strong>State Representation:</strong> Maintain a 2D distance matrix <code>dist[N][K + 1]</code> initialized to infinity, or a flat array of size <code>N * (K + 1)</code> for cache locality.</li><li><strong>BFS Transition:</strong> Push <code>(S, isRestricted[S] ? 1 : 0)</code> into a FIFO queue if the initial token count does not exceed <code>K</code>. For each neighbor <code>v</code> of <code>u</code>, compute <code>nextTokens = tokens + (isRestricted[v] ? 1 : 0)</code>. If <code>nextTokens &lt;= K</code> and <code>dist[v][nextTokens] == INF</code>, update distance and enqueue.</li><li><strong>Dominance Pruning:</strong> If you reach node <code>v</code> with fewer tokens in an earlier or equal step count, states at <code>v</code> with strictly more tokens and higher distance are dominated; tracking <code>minTokensSeen[v]</code> allows skipping worse states in weighted variants.</li><li><strong>Complexity:</strong> Time is <code>O((N + M) * (K + 1))</code> and space is <code>O(N * (K + 1))</code>.</li><li><strong>Gotcha:</strong> Do not forget to check whether the start node <code>S</code> itself is restricted when <code>K == 0</code>, and handle <code>S == T</code> before expanding neighbors.</li></ul>',
        followUp:
          'How does the algorithm change if edges have positive weights and certain restricted nodes replenish one token upon first visit? What happens if K can be up to 10^5?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Locating All Active Bit Positions in a Sparse Bit Array Using Range Oracles',
        prompt:
          'An immutable binary array A of length N (up to 10^9) contains at most K ones (K <= 1000), while all other entries are zero. You cannot read A directly; instead, you are given an oracle query(L, R) that returns true if at least one 1 exists in the subarray A[L..R] in O(1) time. Find all indices containing 1 while minimizing oracle calls.',
        whyAsked:
          'Tests divide-and-conquer pruning, tight upper-bound query complexity proofs, and disciplined recursion without redundant calls.',
        answerHtml:
          '<p>Use recursive range splitting (binary segment tree pruning) where zero-subtrees are discarded in O(1).</p><ul><li><strong>Algorithm:</strong> Define <code>findOnes(L, R)</code>. First call <code>query(L, R)</code>. If it returns <code>false</code>, return immediately without recursing. If <code>L == R</code>, record <code>L</code> as an active index. Otherwise split at <code>mid = L + ((R - L) &gt;&gt; 1)</code> and recurse on both halves.</li><li><strong>Tight Query Complexity:</strong> Each active bit lies on a unique root-to-leaf path of length <code>ceil(log2 N)</code> in the implicit segment tree. Across <code>K</code> ones, at most <code>K * ceil(log2 N)</code> internal nodes evaluate to <code>true</code>, and each true node spawns at most 2 child queries. Thus total calls are bounded by <code>O(K log(N / K))</code>, roughly <code>2 * K * log2(N / K) + 2K</code>.</li><li><strong>Optimization:</strong> Notice that if <code>query(L, R)</code> is true and <code>query(L, mid)</code> is false, then <code>query(mid + 1, R)</code> is guaranteed to be true and does not need to be re-queried at the top of the right branch.</li><li><strong>Space:</strong> Recursion depth is <code>O(log N)</code> stack frames.</li></ul>',
        followUp:
          'If each oracle call costs 1 unit and returns the exact count of ones in [L, R] instead of a boolean, how can you cut constant factors further when K is unknown?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Maximum Axis-Aligned Rectangle Enclosed by Dynamic Skyscraper Heights or Points',
        prompt:
          'Given an integer array of bar heights H of length N (up to 2*10^5) where width of bar i is W[i] (positive integers), find the maximum area of an axis-aligned rectangle contained entirely inside the histogram. Additionally, support a follow-up where one bar height may be increased by up to D units.',
        whyAsked:
          'Evaluates monotonic stack invariants on non-unit widths and the candidate ability to reason cleanly about boundary extensions.',
        answerHtml:
          '<p>Extend the classic monotonic increasing stack with prefix sums of widths so each popped bar resolves its widest span in amortized O(1).</p><ul><li><strong>Prefix Widths:</strong> Precompute <code>prefW[i]</code> as the cumulative width up to index <code>i</code>. Width between exclusive bounds <code>leftIdx</code> and <code>rightIdx</code> is <code>prefW[rightIdx - 1] - prefW[leftIdx]</code>.</li><li><strong>Monotonic Stack Pass:</strong> Iterate <code>i</code> from <code>0</code> to <code>N</code> (appending a sentinel height <code>0</code> at index <code>N</code>). While the stack is non-empty and <code>H[stack.top()] &gt;= currHeight</code>, pop <code>idx</code>. Its right boundary is <code>i</code> and its left boundary is the new stack top (or <code>-1</code> if empty). Compute area <code>H[idx] * spanWidth</code>.</li><li><strong>Complexity:</strong> Every bar is pushed and popped once: <code>O(N)</code> time and <code>O(N)</code> space.</li><li><strong>Single-Bar Boost Insight:</strong> Increasing bar <code>i</code> can help rectangles bounded by bar <code>i</code> itself (raising <code>H[i]</code> up to <code>min(leftNeighbor, rightNeighbor)</code> if it was the limiting bottleneck) or extending a neighbor rectangle across <code>i</code> if <code>H[i] + D</code> clears a taller adjacent plateau.</li></ul>',
        followUp:
          'How do you adapt this to find the largest all-ones rectangle in an R x C boolean matrix streamed row by row without storing the full matrix?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Compact Serialization and O(1) Subtree Deletion in a Directory Tree',
        prompt:
          'Design an in-memory directory tree where each node has a unique string ID, a parent reference, and an arbitrary number of children. Implement deleteSubtree(nodeId) and serialize()/deserialize() such that serialization preserves arbitrary child ordering and handles special delimiter characters inside directory names.',
        whyAsked:
          'Google frequently tests tree serialization with adversarial string inputs (slashes, newlines, empty names) alongside parent-child pointer consistency.',
        answerHtml:
          '<p>Avoid naive delimiter splitting such as commas or slashes because valid directory names may contain arbitrary UTF-8 characters.</p><ul><li><strong>Length-Prefixed Serialization:</strong> Encode each node in preorder as <code>len(id):id#childCount#</code> followed recursively by its children. Because byte/char length is explicit, delimiters inside <code>id</code> never cause ambiguity.</li><li><strong>Deserialization:</strong> Maintain a cursor index over the stream. Parse the integer length, slice exact <code>len</code> characters for <code>id</code>, parse <code>childCount</code>, and loop <code>childCount</code> times to reconstruct child pointers and register each node in an <code>id -&gt; Node</code> hash map.</li><li><strong>Subtree Deletion:</strong> Removing <code>nodeId</code> requires detaching it from <code>parent.children</code> (use a doubly linked list or hash-indexed child array for <code>O(1)</code> detachment) and purging descendant IDs from the global lookup map via iterative DFS to avoid recursion stack overflow on deep paths.</li><li><strong>Complexity:</strong> Serialization/deserialization runs in <code>O(total chars + N)</code> time and space.</li></ul>',
        followUp:
          'If directories can also have symbolic links forming a DAG rather than a strict tree, how must serialization change to avoid infinite loops and preserve shared references?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Minimizing Peak Worker Load Under Contiguous Task Partitioning',
        prompt:
          'You have N build jobs with execution durations T[0..N-1] (each up to 10^9) that must be executed in order across M contiguous worker batches (1 <= M <= N <= 10^5). Each batch runs jobs sequentially. Minimize the maximum total execution time assigned to any single worker batch.',
        whyAsked:
          'Checks binary search on monotonic feasibility predicates, overflow-safe integer bounds, and tight greedy verification.',
        answerHtml:
          '<p>Because feasibility is monotonic with respect to the maximum allowed batch time <code>cap</code>, binary search directly over the answer space.</p><ul><li><strong>Search Bounds:</strong> Set <code>low = max(T)</code> (a batch must at least hold the largest job) and <code>high = sum(T)</code> using 64-bit integers to avoid 32-bit overflow.</li><li><strong>Greedy Feasibility Check:</strong> Given candidate <code>mid</code>, scan <code>T</code> left to right accumulating <code>currSum</code>. Whenever <code>currSum + T[i] &gt; mid</code>, start a new batch (<code>batches++</code>, <code>currSum = T[i]</code>). Return <code>batches &lt;= M</code>.</li><li><strong>Complexity:</strong> <code>O(N log(sum(T) - max(T)))</code> time and <code>O(1)</code> auxiliary space.</li><li><strong>Edge Cases:</strong> Watch out for <code>T[i] == 0</code> jobs, <code>M == N</code> where answer is simply <code>max(T)</code>, and off-by-one termination in binary search (prefer invariant <code>while (low &lt; high)</code> with <code>high = mid</code> when feasible).</li></ul>',
        followUp:
          'What if jobs can be reordered arbitrarily before partitioning across M workers, and N <= 20 versus N <= 10^5?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Maintaining Sorted Unique Pair Invariants in an Append-Only Coordinate Stream',
        prompt:
          'You receive a stream of integer pairs (x, y) and must periodically report whether any duplicate pair exists and return pairs sorted primarily by x and secondarily by y, subject to merging adjacent overlapping x-ranges [x, y] whenever a query arrives. Optimize for frequent insertions and occasional sorted merges.',
        whyAsked:
          'Tests clean comparator design, structural invariants, and knowing when lazy sorting plus deduplication beats eager balanced-tree maintenance.',
        answerHtml:
          '<p>Choose between eager <code>TreeSet</code> maintenance and lazy append-sort-merge depending on the read/write ratio.</p><ul><li><strong>Lazy Batch Strategy (Write-Heavy):</strong> Append incoming pairs to a dynamic array in <code>O(1)</code> amortized time. On query, sort lexicographically (<code>a.x != b.x ? a.x - b.x : a.y - b.y</code>), deduplicate adjacent identical pairs, and sweep linearly to merge overlapping intervals where <code>next.x &lt;= curr.y</code>.</li><li><strong>Eager Balanced BST Strategy (Read-Heavy):</strong> Maintain an ordered set/Treap keyed by <code>x</code> storing non-overlapping intervals. On insert of <code>[x, y]</code>, binary search the predecessor interval via <code>floor</code>, merge overlapping neighbors forward, and erase absorbed nodes in <code>O(log N)</code> amortized time per insertion.</li><li><strong>Gotcha:</strong> Never write a naive subtraction comparator <code>a.x - b.x</code> in languages with 32-bit signed integers when values can span <code>[-2^31, 2^31 - 1]</code>, as subtraction overflows and breaks strict weak ordering. Use explicit comparisons (<code>Integer.compare</code> or <code>&lt;</code>).</li></ul>',
        followUp:
          'How would you support deleting an arbitrary previously inserted interval [x, y] if merged intervals obscure original boundaries?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Scheduling Precedence-Constrained Tasks with Per-Task Cooldown Windows',
        prompt:
          'Given N compute tasks (up to 5*10^4) with unit execution time, directed dependency edges (u must finish before v), and a global rule that any two tasks sharing the same resource group ID must be separated by at least C time slots (idle slots allowed), compute the minimum total completion time.',
        whyAsked:
          'Combines Kahn topological ordering with greedy priority scheduling on cooldown readiness, testing multi-constraint simulation.',
        answerHtml:
          '<p>Combine topological readiness with a cooldown waiting queue and a greedy max-priority queue.</p><ul><li><strong>Readiness Tracking:</strong> Compute in-degrees for all tasks. A task is topologically ready when <code>indegree == 0</code>, and resource-ready at time <code>t &gt;= lastExecuted[group] + C + 1</code>.</li><li><strong>Priority Heuristic:</strong> Among currently executable tasks, prioritize tasks unlocking the longest downstream critical path (<code>longestPathToSink[u]</code> precomputed in reverse topological order) or highest out-degree in heuristic variants.</li><li><strong>Simulation Structures:</strong> Maintain a <code>cooldownMinHeap</code> ordered by earliest eligible timestamp and an <code>availableMaxHeap</code> ordered by critical-path length. At each tick <code>t</code>, move all tasks with <code>eligibleTime &lt;= t</code> into <code>availableMaxHeap</code>; if empty, fast-forward <code>t</code> directly to the top of <code>cooldownMinHeap</code> instead of ticking idle slots one by one.</li><li><strong>Complexity:</strong> <code>O((N + E) log N)</code> time, avoiding <code>O(N * C)</code> TLE when cooldown <code>C</code> is large.</li></ul>',
        followUp:
          'Prove when critical-path ordering is optimal versus when a dynamic programming or ILP formulation is required for general DAGs.'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Hard',
        title: 'Metadata Synchronization Service with Conflict Resolution and Rate Limiting',
        prompt:
          'Design the metadata synchronization layer for a Google Drive-style desktop client supporting 50M daily active users. Clients synchronize directory tree mutations offline and reconnect in bursts. How do you detect edit conflicts, prevent thundering-herd sync storms, and ensure causal ordering?',
        whyAsked:
          'Evaluates distributed state reconciliation (vector clocks / Lamport versions), client backoff strategies, and metadata storage partitioning.',
        answerHtml:
          '<p>Separate immutable content chunks from mutable hierarchical metadata so renames and moves remain metadata-only operations.</p><ul><li><strong>Monotonic Change Log &amp; Cursors:</strong> Assign every metadata mutation a server-side monotonic revision ID (checkpoint token) per user/shared-drive root. Reconnecting clients send <code>sync(lastSeenRevision)</code> to pull incremental deltas rather than scanning full trees.</li><li><strong>Conflict Detection:</strong> Each file carries a parent-expected <code>etag / version</code>. Concurrent mutations use optimistic concurrency control (compare-and-swap). On mismatch (e.g., edit vs. delete or dual rename), preserve both versions via deterministic conflict naming (<code>file (conflicted copy)</code>) rather than silent last-write-wins data loss.</li><li><strong>Thundering-Herd Mitigation:</strong> Enforce per-tenant token-bucket rate limits at the edge proxy and return <code>Retry-After</code> headers with exponential backoff plus full jitter on client retries.</li><li><strong>Storage Layout:</strong> Partition metadata by <code>rootDriveId</code> in a strongly consistent distributed SQL store (Spanner-like) to guarantee atomic parent-pointer moves without orphan cycles.</li></ul>',
        followUp:
          'How do you prevent cyclic directory moves when User A moves folder X inside Y while User B simultaneously moves Y inside X?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Thread-Safe Bounded Cache with Singleflight Stampede Protection',
        prompt:
          'Implement the concurrency design of a bounded in-memory cache in C++, Java, or Go where 1,000 worker threads concurrently request missing hot keys backed by an expensive downstream RPC. Avoid holding a global lock during network I/O and prevent duplicate backend fetches for the same key.',
        whyAsked:
          'Tests practical concurrency primitives (striped locks, futures/promises, singleflight deduplication) beyond textbook mutexes.',
        answerHtml:
          '<p>Combine sharded map locks (or lock-free concurrent hash map) with per-key in-flight future coalescing (Singleflight pattern).</p><ul><li><strong>Sharded Concurrency:</strong> Partition keys across <code>S</code> independent cache shards (e.g., 64 shards with LRU lists) to minimize lock contention across distinct keys.</li><li><strong>Singleflight Coalescing:</strong> Store <code>CompletableFuture</code> / shared <code>Promise</code> objects as cache placeholders during miss resolution. Thread 1 acquires the shard lock, sees a miss, inserts an incomplete future for key <code>K</code>, releases the shard lock immediately, and executes the RPC.</li><li><strong>Follower Threads:</strong> Threads 2..1000 requesting key <code>K</code> acquire the shard lock briefly, retrieve the same in-flight future, release the lock, and await the future. Only one downstream RPC executes.</li><li><strong>Failure &amp; Cancellation Handling:</strong> If the leader RPC throws or times out, remove the failed future from the map inside a <code>finally</code> block and propagate the error to waiters so poison entries are never cached.</li></ul>',
        followUp:
          'What happens if a waiter thread cancels due to its own request deadline while other waiters still depend on the leader RPC?'
      },
      {
        topic: 'Core CS & Language Internals',
        difficulty: 'Medium-Hard',
        title: 'Diagnosing Cache-Line False Sharing in High-Throughput Worker Counters',
        prompt:
          'You parallelize a log-aggregation job across 8 CPU cores where each thread increments its own slot in an array <code>long counts[8]</code>. Surprisingly, the 8-thread version runs slower than a single-threaded loop. Explain the hardware root cause and how to fix it cleanly across architectures.',
        whyAsked:
          'Probes mechanical sympathy—CPU cache coherency protocols (MESI/MOESI) and memory alignment in performance-critical Google backends.',
        answerHtml:
          '<p>The slowdown is caused by <strong>false sharing</strong> across CPU L1 cache lines.</p><ul><li><strong>Root Cause:</strong> An 8-element <code>long</code> array occupies 64 bytes—the exact size of a typical x86/ARM cache line. Even though Thread 0 writes only <code>counts[0]</code> and Thread 1 writes only <code>counts[1]</code>, both slots sit on the same cache line.</li><li><strong>MESI Invalidation Ping-Pong:</strong> Every write forces the core to obtain exclusive ownership (Modified state), invalidating the cache line in all other cores and stalling pipelines on L1/L2 cache misses and cross-core coherency traffic.</li><li><strong>Fixes:</strong><ul><li><strong>Thread-Local Accumulation:</strong> Accumulate inside a local stack register during the tight loop and merge once at thread completion (zero contention).</li><li><strong>Cache-Line Padding:</strong> Align each counter to <code>alignas(64)</code> (or 128 bytes on Apple Silicon/prefetched x86 pairs) / <code>@Contended</code> in JVM.</li></ul></li></ul>',
        followUp:
          'Why might aligning to 64 bytes still suffer partial stalls on modern x86 CPUs with spatial prefetchers, and why is 128-byte spacing sometimes preferred?'
      },
      {
        topic: 'Behavioral & Googleyness',
        difficulty: 'Medium',
        title: 'Handling Credit Attribution Conflict When a Teammate Presents Joint Work as Solo Output',
        prompt:
          'Tell me about a time—or walk me through how you would handle a situation—where you and a peer co-authored a critical service redesign, and during the design review with senior leadership, the peer presented the architecture as entirely their own contribution.',
        whyAsked:
          'Google Googleyness rounds specifically test psychological safety, low-ego collaboration, direct private feedback, and factual diplomacy.',
        answerHtml:
          '<p>Strong candidates avoid public ambush or passive resentment, prioritizing project clarity first and private accountability second.</p><ul><li><strong>In the Meeting (Keep Focus on Engineering):</strong> Do not derail the executive review with a credit argument. Contribute substantively on the technical trade-offs, edge cases, and metrics you owned—naturally demonstrating deep authorship without sounding defensive.</li><li><strong>1:1 Private Follow-Up:</strong> Within 24 hours, have a calm, non-accusatory conversation using concrete observations: explain how shared visibility affects peer reviews and team trust, and agree on how co-owned artifacts are attributed moving forward.</li><li><strong>Systemic Visibility:</strong> Ensure design docs, PRs, and launch summaries list section owners and co-authors explicitly so recognition does not depend on who holds the microphone.</li><li><strong>Escalation Boundary:</strong> Only involve an engineering manager if the behavior is repeated after direct feedback or impacts formal performance calibration.</li></ul>',
        followUp:
          'What if the peer insists privately that their framing was accurate because they wrote the final summary slides?'
      },
      {
        topic: 'Behavioral & Googleyness',
        difficulty: 'Medium-Hard',
        title: 'Navigating Ambiguous Specifications While Protecting Engineering Quality Under Deadline Shifts',
        prompt:
          'Describe how you proceed when assigned a critical launch feature whose product requirements are incomplete, two stakeholder teams disagree on API semantics, and the target launch date gets pulled forward by three weeks.',
        whyAsked:
          'Measures structured ambiguity navigation, stakeholder alignment, and pragmatic scope negotiation (hallmarks of L3/L4 Googleyness).',
        answerHtml:
          '<p>Demonstrate how you convert open ambiguity into explicit written decisions and phased milestones.</p><ul><li><strong>Time-Boxed Clarification:</strong> Summarize the 2–3 blocking API ambiguities in a brief one-pager with concrete options, latency/maintenance tradeoffs, and a recommended default, forcing alignment in a single 30-minute decision meeting.</li><li><strong>De-Risked Phased Delivery:</strong> Negotiate scope rather than sacrificing test coverage or backward compatibility—ship the core idempotent contract behind a feature flag for Phase 1 while deferring non-blocking customization knobs to Phase 2.</li><li><strong>Explicit Contract Guardrails:</strong> Version the API cleanly and publish automated integration tests so both stakeholder teams validate assumptions early rather than discovering mismatches during launch week.</li></ul>',
        followUp:
          'If leadership refuses to cut any scope and insists on hitting the earlier date, how do you communicate operational risk?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Software Engineer (L3 / University Grad Track)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Triggered after an online coding screening of two graph/DP tasks. The virtual onsite comprised three 45-minute DSA rounds in a plain Google Doc-style editor plus one 45-minute Googleyness & behavioral loop. Clean modular helper functions and explicit complexity narration mattered as much as asymptotic optimality.',
        rounds: [
          {
            name: 'Online Coding Screening',
            duration: '90 mins',
            summary:
              'Two algorithmic problems tested on hidden stress cases where naive O(N^2) timed out cleanly at N = 10^5.',
            actualQuestions: [
              'Minimum operations to equalize subtree sums after edge weights are perturbed.',
              'Dynamic range query counting valid subarrays under XOR constraints.'
            ]
          },
          {
            name: 'Technical Round 1 — Graph State Space',
            duration: '45 mins',
            summary:
              'Started with unweighted shortest path, then added a restricted-node token budget twist at minute 18. Coded clean multi-layer BFS with helper bounds.',
            actualQuestions: [
              'Shortest path from S to T with at most K restricted nodes traversed.',
              'Follow-up: What if certain nodes restore one token once?'
            ]
          },
          {
            name: 'Technical Round 2 — Divide & Conquer + String Tree',
            duration: '45 mins',
            summary:
              'Focused on oracle-based sparse array search and edge-case dry-runs without an IDE compiler.',
            actualQuestions: [
              'Find all 1-indices in a sparse 10^9 bit array using range-OR queries.',
              'Prove exact worst-case query bound in terms of K and N.'
            ]
          },
          {
            name: 'Technical Round 3 + Googleyness',
            duration: '45 mins + 45 mins',
            summary:
              'First session tested interval/rectangle geometry using a monotonic stack; second session probed team conflict and ambiguous deadline handling.',
            actualQuestions: [
              'Maximum rectangle area under variable-width histogram bars.',
              'Describe a situation where a peer took full credit for collaborative work.'
            ]
          }
        ],
        takeaways: [
          'Practice coding in plain text without autocomplete or syntax highlighting; interviewers notice manual off-by-one checks immediately.',
          'Always verify base cases aloud before writing loops (empty arrays, S == T, K == 0, 64-bit sums).',
          'Prepare concise STAR stories focused on low-ego conflict resolution and ambiguity—not just heroic solo coding.'
        ]
      },
      {
        trackLabel: 'Off-Campus SWE-1 (Cloud & Core Infrastructure Track)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Applied via referral with two backend internships on resume. Passed the 45-minute phone screen cleanly, then stumbled in Round 3 of the onsite loop when a brute-to-optimal transition stalled on state compression and clean code structure ran out of time.',
        rounds: [
          {
            name: 'Technical Phone Screen',
            duration: '45 mins',
            summary:
              'Single medium-hard directory tree serialization task with special delimiter edge cases.',
            actualQuestions: [
              'Serialize and deserialize an N-ary directory tree whose folder names may contain arbitrary ASCII symbols.'
            ]
          },
          {
            name: 'Onsite Round 1 — Binary Search on Answer',
            duration: '45 mins',
            summary:
              'Solved contiguous job partitioning quickly and spent remaining 12 minutes discussing weighted worker heterogeneity.',
            actualQuestions: [
              'Minimize maximum worker batch load across M contiguous task partitions.'
            ]
          },
          {
            name: 'Onsite Round 2 — Concurrency & Data Structures',
            duration: '45 mins',
            summary:
              'Designed a thread-safe bounded cache with stampede prevention; interviewer pushed deeply on error propagation during leader RPC failure.',
            actualQuestions: [
              'Design a concurrent in-memory cache that deduplicates simultaneous misses for the same hot key.'
            ]
          },
          {
            name: 'Onsite Round 3 — Precedence Scheduling (Stumble)',
            duration: '45 mins',
            summary:
              'Got stuck attempting a DP formulation on a general DAG instead of Kahn topological simulation with cooldown heaps; left implementation incomplete.',
            actualQuestions: [
              'Minimum total ticks to finish DAG tasks with per-group cooldown C.'
            ]
          }
        ],
        takeaways: [
          'Do not over-invest 15 minutes chasing an intractable DP on a general DAG—recognize simulation + greedy heap invariants early.',
          'Write the high-level helper signatures first so even under time pressure your decomposition signals strong engineering design.',
          'Review singleflight/future patterns for concurrency rounds; mutex-around-RPC is an automatic red flag.'
        ]
      },
      {
        trackLabel: 'Summer Intern to L3 Full-Time Conversion',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Challenge / Fast-Track',
        difficulty: 'Medium-Hard',
        verdict: 'PPO Converted',
        overview:
          'Completed a 12-week software engineering internship and sat through two conversion coding interviews alongside host and co-host feedback reviews. Conversion bar emphasized code readability, unit-test thoroughness during internship PRs, and crisp problem decomposition.',
        rounds: [
          {
            name: 'Internship Project & Code Quality Evaluation',
            duration: '12 Weeks',
            summary:
              'Evaluated on CL/PR review velocity, latency telemetry dashboards, and independence in resolving ambiguous design feedback.',
            actualQuestions: [
              'Defend schema migration rollback safety and canary metrics from internship deliverable.'
            ]
          },
          {
            name: 'Conversion Interview 1 — Stream Invariants',
            duration: '45 mins',
            summary:
              'Maintained sorted unique intervals in an append-only coordinate stream; discussed read-heavy vs write-heavy tradeoffs.',
            actualQuestions: [
              'Maintain merged sorted intervals under streaming insertions and periodic range overlap queries.'
            ]
          },
          {
            name: 'Conversion Interview 2 — Tree & Recursion',
            duration: '45 mins',
            summary:
              'Solved tree-path aggregation using bottom-up postorder return tuples without global mutable state.',
            actualQuestions: [
              'Find maximum diameter path constrained by alternating node parity labels.'
            ]
          }
        ],
        takeaways: [
          'Avoid global variables in tree recursion during Google interviews; return clean state structs/tuples from helper functions.',
          'During an internship, document design alternatives explicitly—your design doc carries major weight in hiring committee packets.',
          'Walk through at least two non-trivial corner test cases line by line after finishing code.'
        ]
      }
    ]
  },

  amazon: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Counting Complete Subarrays Matching Total Distinct Element Cardinality',
        prompt:
          'Given an integer array nums of length N (up to 10^5), a subarray is called complete if the number of distinct elements in the subarray equals the number of distinct elements in the entire array. Return the total count of complete subarrays as a 64-bit integer.',
        whyAsked:
          'Classic Amazon OA and Round-1 sliding-window question checking whether candidates exploit monotonicity of distinct counts instead of O(N^2) enumeration.',
        answerHtml:
          '<p>Use a variable-length two-pointer sliding window exploiting the property that expanding a valid window rightward keeps it valid.</p><ul><li><strong>Step 1:</strong> Count <code>totalDistinct</code> in <code>nums</code> using a hash set in <code>O(N)</code>.</li><li><strong>Step 2:</strong> Maintain <code>left = 0</code> and a frequency map <code>freq</code>. Advance <code>right</code> from <code>0</code> to <code>N - 1</code>, incrementing <code>freq[nums[right]]</code>.</li><li><strong>Step 3:</strong> While <code>freq.size() == totalDistinct</code>, every extension ending at <code>right, right + 1, ..., N - 1</code> with start <code>left</code> is complete—or equivalently, shrink <code>left</code> until invalid and add <code>left</code> to the answer after the shrink loop (since all starts <code>0..left-1</code> remain valid for the current <code>right</code>).</li><li><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(K)</code> space where <code>K</code> is distinct element count.</li><li><strong>Gotcha:</strong> Use 64-bit integer for the result because <code>N * (N + 1) / 2</code> exceeds <code>2^31 - 1</code> when <code>N = 10^5</code>.</li></ul>',
        followUp:
          'How do you adapt this if a subarray must have strictly K distinct elements and updates modify array values online?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Sliding Window Maximum and Minimum Bounds Over Telemetry Streams',
        prompt:
          'Given a telemetry stream of N integers and a window size K, output for every contiguous window of size K the difference between its maximum and minimum values. Also discuss how to extend this to find the longest contiguous subarray whose max - min <= limit.',
        whyAsked:
          'Tests monotonic deque mastery and how two opposing monotonic deques solve bounded-variance window problems in linear time.',
        answerHtml:
          '<p>Maintain two monotonic double-ended queues: a decreasing deque for window maxima and an increasing deque for window minima.</p><ul><li><strong>Fixed Window K:</strong> For each index <code>i</code>, pop back elements smaller than <code>nums[i]</code> from <code>maxDq</code> (and larger than <code>nums[i]</code> from <code>minDq</code>), push <code>i</code>, and evict indices <code>&lt;= i - K</code> from the front of both deques. Once <code>i &gt;= K - 1</code>, record <code>nums[maxDq.front()] - nums[minDq.front()]</code>.</li><li><strong>Bounded-Difference Extension:</strong> Use a dynamic <code>left</code> pointer. Whenever <code>nums[maxDq.front()] - nums[minDq.front()] &gt; limit</code>, advance <code>left</code> and pop front indices <code>&lt; left</code> from either deque. Update <code>bestLen = max(bestLen, right - left + 1)</code>.</li><li><strong>Complexity:</strong> Each index enters and leaves each deque at most once, yielding <code>O(N)</code> time and <code>O(K)</code> (or <code>O(N)</code>) space.</li></ul>',
        followUp:
          'Why is a TreeMap/multiset O(N log K) slower in practice here, and when would you still prefer a heap with lazy deletion?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Multi-Source BFS Propagation on a Grid with Simultaneous Hazards',
        prompt:
          'In an R x C warehouse grid, cells are empty (0), blocked walls (-1), or active fire/spoilage sources (2). Every minute, spoilage spreads orthogonally to adjacent empty cells. Return the minimum minutes until all reachable empty cells spoil, or -1 if any isolated empty cell survives—and handle the variant where a robot moves at speed 1 simultaneously.',
        whyAsked:
          'Evaluates multi-source level-order BFS initialization and separating hazard arrival timestamps from agent traversal.',
        answerHtml:
          '<p>Seed the BFS queue with all initial source cells at distance 0 simultaneously rather than running separate BFS passes per source.</p><ul><li><strong>Simultaneous Seeding:</strong> Scan the grid once, enqueueing every cell with value <code>2</code> while counting <code>freshCount</code>. If <code>freshCount == 0</code>, return <code>0</code> immediately.</li><li><strong>Wavefront Expansion:</strong> Process level by level (tracking queue size per minute) or store <code>dist[r][c]</code> directly. Mutate visited empty cells immediately upon enqueueing (not on dequeue) to prevent duplicate queue insertions and memory blowup.</li><li><strong>Agent Survival Variant:</strong> First run multi-source BFS from all fires to populate <code>fireTime[r][c]</code>. Then run a second BFS for the robot from start to exit, allowing transition into <code>(nr, nc)</code> at time <code>t + 1</code> only if <code>t + 1 &lt; fireTime[nr][nc]</code> (with equality permitted exclusively on the destination cell if specified).</li><li><strong>Complexity:</strong> <code>O(R * C)</code> time and space.</li></ul>',
        followUp:
          'What changes if the grid is conceptually infinite (10^9 x 10^9) with only K <= 500 blocked cells and a single target coordinate?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Merging Two Height-Balanced BSTs into a Single Balanced BST in Linear Time',
        prompt:
          'Given the roots of two Binary Search Trees of sizes N and M, merge them into a single height-balanced BST containing all N + M elements in O(N + M) time. Analyze both the O(N + M) array-assisted version and the O(H1 + H2) in-place DLL version.',
        whyAsked:
          'Amazon frequently asks tree conversions that link inorder traversal, linear two-pointer merging, and O(log N) balanced reconstruction.',
        answerHtml:
          '<p>Because an inorder traversal of a BST yields sorted keys, merging two BSTs reduces to merging two sorted sequences and constructing a balanced tree from the midpoint.</p><ul><li><strong>Array-Assisted Approach (Cleanest):</strong> Perform inorder traversals on both trees into arrays <code>A</code> and <code>B</code>, merge them via two pointers into <code>merged</code>, and build a balanced BST recursively by choosing <code>mid = (lo + hi) / 2</code> as root. Time: <code>O(N + M)</code>; Space: <code>O(N + M)</code>.</li><li><strong>In-Place DLL Approach (Space-Optimal):</strong> Convert both BSTs into sorted doubly linked lists in-place using right/left pointers (<code>O(H1 + H2)</code> recursion stack), merge the two sorted DLLs in <code>O(1)</code> extra pointers, then construct the balanced BST bottom-up using node count <code>N + M</code> by advancing the head pointer across left subtree, root, and right subtree.</li><li><strong>Gotcha:</strong> Decide upfront with the interviewer how duplicate keys across the two BSTs should be handled (preserve duplicates vs. deduplicate).</li></ul>',
        followUp:
          'How would you implement an iterator over the merged sorted order using only O(H1 + H2) space without mutating either input tree?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Minimizing Total Cost of Merging Weighted Cargo Batches',
        prompt:
          'You have N cargo piles with weights W[0..N-1] (N <= 10^5). Merging any two piles of weights X and Y costs X + Y and produces a single pile of weight X + Y. Find the minimum total cost to combine all piles into one, and handle the case where you may merge up to K piles in a single step.',
        whyAsked:
          'Tests Huffman-style greedy proof intuition and the subtle modulo padding invariant for K-ary merges.',
        answerHtml:
          '<p>Greedy pairing of the two smallest active piles minimizes total merge cost because earlier-merged weights are summed repeatedly in subsequent ancestors of the merge tree.</p><ul><li><strong>Binary Merge (K = 2):</strong> Push all weights into a min-heap (<code>PriorityQueue</code>). While <code>heap.size() &gt; 1</code>, pop the two smallest values <code>a</code> and <code>b</code>, add <code>a + b</code> to <code>totalCost</code>, and push <code>a + b</code> back. Time: <code>O(N log N)</code>.</li><li><strong>K-ary Merge Twist:</strong> Each merge reduces pile count by <code>K - 1</code>. If <code>(N - 1) % (K - 1) != 0</code>, greedily merging <code>K</code> items every step leaves fewer than <code>K</code> items at the final root, forcing higher-weight items closer to the root. Fix this by inserting dummy zero-weight piles until <code>(N\' - 1) % (K - 1) == 0</code> before running the min-heap loop.</li><li><strong>Gotcha:</strong> Use 64-bit integers for both heap elements and <code>totalCost</code>.</li></ul>',
        followUp:
          'What if piles are arranged in a line and you may only merge two adjacent piles at each step?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'O(1) Randomized Set Supporting Insert, Delete, and Uniform Random Sampling',
        prompt:
          'Design a data structure supporting insert(val), remove(val), and getRandom() all in O(1) average time. First solve for unique values, then extend the design to support duplicate insertions where getRandom() returns values proportionally to their active frequency.',
        whyAsked:
          'Evaluates combining contiguous array indexing (for uniform O(1) random sampling) with hash-map back-pointers for O(1) swap-with-last removal.',
        answerHtml:
          '<p>Store elements in a dynamic array <code>vals</code> for O(1) random indexing, paired with a hash map mapping values to their indices for O(1) removal.</p><ul><li><strong>Swap-With-Last Deletion:</strong> To remove <code>val</code> without shifting <code>O(N)</code> array items, locate an index <code>idx</code> of <code>val</code>, copy <code>lastVal = vals.back()</code> into <code>vals[idx]</code>, update <code>lastVal</code> index records, and pop the array tail.</li><li><strong>Handling Duplicates:</strong> Map each value to a <code>Set&lt;Integer&gt;</code> (or hash-indexed bucket) of positions in <code>vals</code>. On <code>remove(val)</code>, pick any index <code>idx</code> from <code>posMap[val]</code>, remove <code>idx</code> from <code>posMap[val]</code>, and if <code>idx != vals.size() - 1</code>, move <code>lastVal</code> to <code>idx</code> by removing <code>vals.size() - 1</code> from <code>posMap[lastVal]</code> and adding <code>idx</code>.</li><li><strong>Critical Order-of-Operations Bug:</strong> Always remove <code>idx</code> from <code>posMap[val]</code> and check <code>idx == lastIdx</code> before updating <code>posMap[lastVal]</code>; otherwise deleting the last element or deleting when <code>val == lastVal</code> corrupts the index set!</li></ul>',
        followUp:
          'How do you support weighted random sampling when each key carries an arbitrary floating-point weight that updates dynamically?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Streaming K-th Largest Element Tracker with Sliding Time Eviction',
        prompt:
          'Implement a class that ingests a continuous stream of integers and answers getKthLargest() in O(1) time. Next, explain how the design changes if only elements from the most recent W insertions remain eligible.',
        whyAsked:
          'Tests heap invariants under streaming ingestion and why naive min-heaps break once sliding-window eviction is introduced.',
        answerHtml:
          '<p>A bounded min-heap of size <code>K</code> solves the infinite append-only stream cleanly, whereas sliding eviction requires ordered tree indexing or lazy-deleted dual heaps.</p><ul><li><strong>Append-Only Stream:</strong> Maintain a min-heap capped at size <code>K</code>. On <code>add(x)</code>, push <code>x</code> and if <code>heap.size() &gt; K</code>, pop the minimum. The heap root is always the <code>K</code>-th largest element in <code>O(1)</code> read / <code>O(log K)</code> write time.</li><li><strong>Sliding Window W Extension:</strong> Because elements older than <code>W</code> steps must be evicted regardless of rank, maintain a balanced BST / Order-Statistic Tree (or two heaps—max-heap for bottom <code>W - K</code> and min-heap for top <code>K</code>—using lazy deletion hash counts and balancing active sizes).</li><li><strong>Complexity:</strong> <code>O(log W)</code> amortized per stream event and <code>O(W)</code> memory.</li></ul>',
        followUp:
          'If K = 10^4 and the stream arrives at 500k events/sec with discrete integer scores in [0, 1000], what O(1) structure beats any heap?'
      },
      {
        topic: 'System / LLD Design',
        difficulty: 'Hard',
        title: 'Multi-Car Elevator Controller with State Batching and SCAN/LOOK Scheduling',
        prompt:
          'Design the low-level object-oriented architecture of a multi-elevator control system for a 40-story building with 6 elevator cars. Model states, request dispatching, emergency overrides, and scheduling algorithms (FCFS vs. SCAN/LOOK) with clean extensible interfaces.',
        whyAsked:
          'One of Amazon India top LLD questions—tests SOLID modularity, State/Strategy patterns, and avoidance of starvation.',
        answerHtml:
          '<p>Decompose the system into clear domain entities, a pluggable dispatcher strategy, and finite state transitions per elevator car.</p><ul><li><strong>Core Entities:</strong> <code>ElevatorController</code> (orchestrator), <code>ElevatorCar</code> (id, currentFloor, direction, <code>ElevatorState</code>: IDLE, MOVING_UP, MOVING_DOWN, MAINTENANCE), <code>Door</code>, <code>ExternalRequest(floor, direction)</code>, and <code>InternalRequest(destFloor)</code>.</li><li><strong>Scheduling Strategy (LOOK / SCAN):</strong> Inject a <code>DispatchStrategy</code> interface. Using LOOK, each car maintains two sorted sets (TreeSets): <code>upStops</code> (min-heap order) and <code>downStops</code> (max-heap order). A car finishes all stops in its current direction before reversing—preventing starvation of outer floors while minimizing reversal latency compared to full-shaft SCAN.</li><li><strong>Dispatcher Cost Function:</strong> For an incoming hall call, score candidate cars by distance plus direction alignment penalty (prefer idle cars or cars moving toward the call in the same direction).</li><li><strong>Concurrency &amp; Batching:</strong> Buffer incoming hall calls in a thread-safe queue and tick dispatcher assignment per floor transition so concurrent button presses coalesce cleanly.</li></ul>',
        followUp:
          'How do you extend this design for express elevators serving only floors 20–40 and VIP access-card overrides without modifying ElevatorCar core loop?'
      },
      {
        topic: 'System / LLD Design',
        difficulty: 'Medium-Hard',
        title: 'Extensible File Repository and Composable Search Engine Using SOLID Principles',
        prompt:
          'Design an in-memory file search utility (similar to Unix find) supporting filters on file size, extension, name regex, and creation timestamp, along with arbitrary AND/OR/NOT boolean combinations. Show how your design stays open for extension without modifying existing filter classes.',
        whyAsked:
          'Directly evaluates the Specification / Composite design pattern and Open-Closed Principle favored in Amazon LLD rounds.',
        answerHtml:
          '<p>Apply the <strong>Specification (Predicate) + Composite Pattern</strong> over a lightweight hierarchical file abstraction.</p><ul><li><strong>File Model:</strong> Define an abstract <code>Entry</code> (<code>name</code>, <code>createdAt</code>) extended by <code>File</code> (<code>sizeBytes</code>, <code>extension</code>) and <code>Directory</code> (<code>List&lt;Entry&gt; children</code>).</li><li><strong>Specification Interface:</strong> Define <code>interface FileFilter { boolean matches(File file); }</code>. Implement leaf predicates: <code>MinSizeFilter</code>, <code>ExtensionFilter</code>, <code>RegexNameFilter</code>.</li><li><strong>Boolean Combinators:</strong> Implement <code>AndFilter(List&lt;FileFilter&gt;)</code>, <code>OrFilter(List&lt;FileFilter&gt;)</code>, and <code>NotFilter(FileFilter)</code> implementing the same <code>FileFilter</code> interface. New filters (e.g., owner or checksum) drop in with zero edits to the traversal engine.</li><li><strong>Traversal:</strong> Use an iterative BFS/DFS queue over <code>Directory</code> entries rather than deep recursion to avoid stack overflow on deeply nested file trees, and support lazy streaming/pagination if results exceed memory limits.</li></ul>',
        followUp:
          'How would you add symlink cycle protection and size-sorted top-K output without loading all matching files into a list first?'
      },
      {
        topic: 'System / LLD Design',
        difficulty: 'Medium-Hard',
        title: 'Concurrency-Safe Multi-Level Parking Lot with Tiered Pricing',
        prompt:
          'Design a multi-floor parking lot supporting Motorcycles, Compact Cars, and Trucks, multiple entry/exit gates operating concurrently, nearest-to-gate spot allocation, and pluggable hourly/weekend pricing strategies.',
        whyAsked:
          'Checks concurrency safety during simultaneous gate assignments, inheritance vs. composition for vehicle-spot compatibility, and strategy injection.',
        answerHtml:
          '<p>Model compatibility via capability enums/mappings rather than rigid subclass explosion, and isolate spot allocation per floor/type.</p><ul><li><strong>Spot Allocation:</strong> Maintain a <code>PriorityQueue</code> (min-heap ordered by distance to gate or floor+slot index) per <code>SpotType</code> (COMPACT, LARGE, MOTORCYCLE). A Motorcycle can take MOTORCYCLE first and overflow to COMPACT if configured via an ordered preference list.</li><li><strong>Concurrency Control:</strong> Two entry gates could simultaneously peek the same nearest spot. Guard spot reservation atomically with per-<code>SpotType</code> locks (or optimistic CAS reservation flags) so spot lookup and state transition <code>FREE -&gt; OCCUPIED</code> occur atomically.</li><li><strong>Ticket &amp; Pricing:</strong> Entry issues an immutable <code>Ticket(ticketId, entryTime, spotId, vehicleType)</code>. Exit delegates fee calculation to a <code>PricingStrategy</code> (hourly slabs, flat daily cap, EV charging surcharge) and releases the spot back to the min-heap.</li></ul>',
        followUp:
          'What happens if a customer loses their physical ticket or payment fails after the spot is marked free?'
      },
      {
        topic: 'Behavioral & Leadership Principles',
        difficulty: 'Medium-Hard',
        title: 'Dive Deep & Ownership — Diagnosing a Silent Production Data Corruption Incident',
        prompt:
          'Tell me about a time you uncovered the root cause of a subtle production or project bug that others had dismissed or patched over superficially. How did you isolate it, what trade-offs did you make under pressure, and how did you prevent recurrence?',
        whyAsked:
          'Amazon Bar Raisers probe Dive Deep and Ownership for concrete telemetry-driven debugging rather than vague "we restarted the server" stories.',
        answerHtml:
          '<p>Structure your STAR response to highlight personal ownership, quantitative metrics, and systemic prevention.</p><ul><li><strong>Situation &amp; Symptom:</strong> Describe a specific incident (e.g., intermittent silent truncation, race condition under peak traffic, or cache key collision after a schema bump) with measurable customer impact.</li><li><strong>Dive Deep Action:</strong> Explain how you resisted quick workarounds—reproducing via deterministic unit/stress tests, inspecting logs/thread dumps/SQL query plans, and pinpointing the exact invariant violation.</li><li><strong>Bias for Action &amp; Guardrails:</strong> First apply a safe mitigation/backfill script to protect affected records, then ship the root fix accompanied by regression tests, idempotency assertions, and automated alerting so the failure mode cannot recur silently.</li><li><strong>Result:</strong> Quantify latency reduction, error-rate drop, or hours of manual reconciliation saved.</li></ul>',
        followUp:
          'What did you get wrong in your initial hypothesis, and how did data disproving your intuition steer you to the real bug?'
      },
      {
        topic: 'Behavioral & Leadership Principles',
        difficulty: 'Medium',
        title: 'Disagree and Commit — Challenging an Aggressive Architectural Shortcut',
        prompt:
          'Describe a time you strongly disagreed with a senior engineer or manager over a technical approach or deadline decision. How did you voice your concern, and what did you do once the final decision was made?',
        whyAsked:
          'Tests Amazon Backbone + Disagree and Commit—candidates must show data-backed pushback without ego or passive sabotage.',
        answerHtml:
          '<p>Demonstrate respectful, evidence-backed dissent followed by full execution commitment once leadership weighs the trade-off.</p><ul><li><strong>Data-Backed Challenge:</strong> Never argue from gut feeling. Build a quick benchmark, failure-mode matrix, or cost estimate illustrating why the proposed shortcut risks cascading retries or data loss under 3x traffic.</li><li><strong>Propose Alternatives:</strong> Present a lightweight middle-ground design that satisfies the launch timeline while isolating blast radius (e.g., feature flag + dead-letter queue).</li><li><strong>Commit Wholeheartedly:</strong> If the lead still chooses the original path for business timing reasons, align behind the decision visibly, instrument thorough monitoring around the known risk area, and schedule the follow-up hardening sprint without "I told you so" friction.</li></ul>',
        followUp:
          'Have you ever been proven wrong after strongly pushing back? How did you handle it?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus SDE-1 (Retail & Marketplace Systems)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Cleared HackerRank OA with two full passes on sliding-window and greedy-heap tasks plus strong Workstyle Simulation alignment. The virtual loop ran three rounds covering DSA, LLD, and Leadership Principles; every technical round opened or closed with 15 minutes of probing STAR behavioral follow-ups.',
        rounds: [
          {
            name: 'Online Assessment (Coding + Workstyle)',
            duration: '105 mins',
            summary:
              'Two coding questions solved completely in C++ using monotonic stack/sliding window, followed by Workstyle Assessment favoring Ownership and Customer Obsession consistency.',
            actualQuestions: [
              'Count complete subarrays matching total distinct element count.',
              'Minimum total cost to merge cargo clusters via priority queue.'
            ]
          },
          {
            name: 'Technical Round 1 — DSA & Tree Conversions',
            duration: '60 mins',
            summary:
              'Focused on clean graph BFS and BST merging. Interviewer asked to trace pointer re-linking manually on a 7-node example.',
            actualQuestions: [
              'Multi-source BFS warehouse spoilage propagation with blocked walls.',
              'Merge two BSTs into one balanced BST in O(N + M).'
            ]
          },
          {
            name: 'Technical Round 2 — LLD & OOP Craft',
            duration: '60 mins',
            summary:
              'Designed an extensible file filter utility and added a concurrency follow-up. Also answered two Dive Deep questions on internship caching bugs.',
            actualQuestions: [
              'Design an extensible file search system supporting composite AND/OR/NOT criteria.',
              'LP: Tell me about a time you had to dive deep to resolve an unlogged bug.'
            ]
          },
          {
            name: 'Bar Raiser / Hiring Manager Loop',
            duration: '60 mins',
            summary:
              '35 minutes of intense STAR behavioral probing with 4-level "why" follow-ups, followed by one O(1) randomized data structure coding task.',
            actualQuestions: [
              'Design an O(1) insert/delete/getRandom structure allowing duplicate entries.',
              'LP: Describe a time you disagreed with a peer and committed to their decision.'
            ]
          }
        ],
        takeaways: [
          'Do not treat Leadership Principles as an afterthought; Bar Raisers reject candidates with great DSA if STAR stories lack ownership or concrete metrics.',
          'For Amazon LLD, draw clean class relationships and write compilable interface signatures before jumping into implementation details.',
          'Always ask clarifying questions about duplicate keys, negative inputs, and 64-bit bounds in the first 2 minutes.'
        ]
      },
      {
        trackLabel: 'HackOn / Intern-to-FTE Fast-Track Conversion',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Challenge / Fast-Track',
        difficulty: 'Medium-Hard',
        verdict: 'PPO Converted',
        overview:
          'Secured a 6-month internship via coding challenge and converted through manager evaluation plus a final Bar Raiser calibration interview. Code modularity, unit test coverage, and operational readiness during on-call shadowing drove the positive verdict.',
        rounds: [
          {
            name: 'Coding Challenge & Shortlist',
            duration: '90 mins',
            summary:
              'Solved two medium-hard tasks (sliding window max-min and graph topological order) with full edge-case handling.',
            actualQuestions: [
              'Longest subarray where max minus min does not exceed limit.',
              'Course schedule prerequisite resolution with lexicographical tie-break.'
            ]
          },
          {
            name: 'Intern Midpoint & Final Manager Review',
            duration: '6 Months',
            summary:
              'Delivered an idempotent order-event retry consumer; evaluated on code review independence and rollback safety.',
            actualQuestions: [
              'Explain how your retry pipeline guarantees idempotency during partial DB failures.'
            ]
          },
          {
            name: 'PPO Calibration Technical + LP Round',
            duration: '60 mins',
            summary:
              'Walked through elevator scheduling state design and answered Learn & Be Curious / Bias for Action prompts.',
            actualQuestions: [
              'Model an elevator controller using SCAN/LOOK scheduling and state patterns.',
              'LP: Tell me about a tight deadline where you had to cut non-critical scope safely.'
            ]
          }
        ],
        takeaways: [
          'During an Amazon internship, treat every code review comment as a learning signal and proactively write integration tests.',
          'Know your own project architecture end to end—including metrics, alarms, and failure modes—before conversion interviews.',
          'Practice explaining LLD patterns (Strategy, State, Specification) concisely without over-engineering trivial classes.'
        ]
      },
      {
        trackLabel: 'Off-Campus SDE-1 (AWS / Fulfillment Tech Bar Raiser Loop)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared OA and two strong DSA rounds, but fell short in the Bar Raiser round due to weak Dive Deep ownership examples and a missed edge case in duplicate-handling swap-with-last removal.',
        rounds: [
          {
            name: 'OA + Technical Screen',
            duration: '90 mins',
            summary:
              'Passed OA cleanly and solved sliding-window telemetry tracking in phone screen.',
            actualQuestions: [
              'Sliding window maximum and minimum difference across streaming metrics.'
            ]
          },
          {
            name: 'Onsite Round 1 — DSA',
            duration: '60 mins',
            summary:
              'Solved K-th largest in stream and zigzag level-order traversal cleanly with complexity proofs.',
            actualQuestions: [
              'Streaming K-th largest element tracker.',
              'Zigzag traversal of a binary tree without reversing lists repeatedly.'
            ]
          },
          {
            name: 'Onsite Round 2 — LLD Parking Lot',
            duration: '60 mins',
            summary:
              'Built multi-floor parking lot classes; interviewer flagged missing thread-safety discussion for concurrent entry gates.',
            actualQuestions: [
              'Design a multi-level parking lot with concurrent gates and dynamic pricing.'
            ]
          },
          {
            name: 'Bar Raiser Round (Rejection Trigger)',
            duration: '60 mins',
            summary:
              'Struggled to quantify impact in LP stories (used "we" instead of "I"), and left a corruption bug when removing the last element in duplicate O(1) randomized set.',
            actualQuestions: [
              'O(1) insert/delete/getRandom with duplicates.',
              'LP: Tell me about a mistake in production or project work and how you fixed it.'
            ]
          }
        ],
        takeaways: [
          'Always use "I" for your concrete actions in Amazon LP interviews; vague "we" answers fail Ownership.',
          'In swap-with-last removal with duplicates, dry-run removing the tail element itself and removing when target equals tail value.',
          'Proactively bring up concurrency and locking in multi-gate LLD questions even before the interviewer prompts.'
        ]
      }
    ]
  },

  microsoft: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Multi-Source BFS to Maximize Nearest-Hospital Distance Across a Grid City',
        prompt:
          'Given an N x M grid containing houses (0) and hospitals (1), compute for every house the Manhattan distance to its nearest hospital, and return the maximum distance among all houses. What if there are no hospitals or no houses? Discuss how this maps to unweighted road-network graphs.',
        whyAsked:
          'Frequently asked in Microsoft India virtual interviews to check multi-source BFS intuition and clean handling of degenerate grid inputs.',
        answerHtml:
          '<p>Reverse the perspective: instead of running BFS from every house, enqueue all hospitals simultaneously and expand outward layer by layer.</p><ul><li><strong>Initialization:</strong> Push all cells with value <code>1</code> into a FIFO queue and mark them visited (distance <code>0</code>). If the queue is empty (no hospitals) or full (no houses), return <code>-1</code> as specified.</li><li><strong>BFS Sweep:</strong> Each BFS wave increments <code>dist</code> by 1 for unvisited 4-directional neighbors. Track <code>maxDist</code> whenever a newly discovered house cell is reached.</li><li><strong>General Graph Variant:</strong> On an arbitrary unweighted graph of cities and hospital nodes, identical multi-source BFS runs in <code>O(V + E)</code> time and <code>O(V)</code> space.</li><li><strong>Complexity:</strong> <code>O(N * M)</code> time and <code>O(N * M)</code> space (or <code>O(min(N, M))</code> queue size with in-place marking).</li></ul>',
        followUp:
          'If roads have heterogeneous travel times and you are allowed to build one new hospital at any city, how do you pick the city that minimizes the worst-case distance?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Longest Simple Path with Alternating Node Labels in an Undirected Tree',
        prompt:
          'You are given a tree of N nodes (N <= 10^5) where node i holds a character label S[i] (either A or B, or arbitrary lowercase letters). Find the length of the longest simple path such that no two adjacent nodes along the path share the same character.',
        whyAsked:
          'Tests tree DP / diameter-style bottom-up state aggregation without accidentally quadratic all-pairs path traversal.',
        answerHtml:
          '<p>Root the tree arbitrarily (e.g., at node 0) and compute bottom-up the two longest valid downward branches from each node.</p><ul><li><strong>Tree DP Definition:</strong> Let <code>dfs(u, parent)</code> return the length (in nodes or edges) of the longest valid alternating downward path starting at <code>u</code>.</li><li><strong>Combining Branches:</strong> For each child <code>v</code> of <code>u</code>, recursively compute <code>childLen = dfs(v, u)</code>. Always recurse into every child even if <code>S[v] == S[u]</code> (because a longer valid path may lie strictly inside <code>v</code>\'s subtree!).</li><li><strong>Updating Global Diameter:</strong> Only if <code>S[v] != S[u]</code> can <code>v</code> extend through <code>u</code>. Track the top two valid child lengths <code>top1</code> and <code>top2</code> and update <code>ans = max(ans, 1 + top1 + top2)</code>. Return <code>1 + top1</code> to the parent.</li><li><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(N)</code> recursion/iterative stack space.</li></ul>',
        followUp:
          'How do you avoid stack overflow in languages with shallow default call stacks when the tree is a skewed chain of 10^5 nodes?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Decoding Nested Multiplier Strings Without Exponential Reallocation',
        prompt:
          'Given an encoded string such as <code>3[a2[c]]</code>, decode it to <code>accaccacc</code>. Multi-digit repeat counts (e.g., <code>12[ab]</code>) and arbitrary nesting depth are valid. Analyze both recursive and stack-based approaches and guard against output explosion.',
        whyAsked:
          'Microsoft interviewers test parser state transitions, multi-digit integer accumulation, and avoiding O(L^2) string concatenation.',
        answerHtml:
          '<p>Use either an explicit pair of stacks (counts and string builders) or a shared-index recursive descent parser.</p><ul><li><strong>Two-Stack Approach:</strong> Maintain <code>countStack</code> and <code>strStack</code>, alongside <code>currNum = 0</code> and <code>currStr = StringBuilder()</code>.<ul><li>On digit: <code>currNum = currNum * 10 + (ch - \'0\')</code>.</li><li>On <code>[</code>: push <code>currNum</code> and <code>currStr</code>, then reset both.</li><li>On <code>]</code>: pop <code>repeat = countStack.pop()</code> and <code>prev = strStack.pop()</code>, append <code>currStr</code> <code>repeat</code> times onto <code>prev</code>, and set <code>currStr = prev</code>.</li><li>On letter: append to <code>currStr</code>.</li></ul></li><li><strong>Complexity:</strong> <code>O(outputLength)</code> time using mutable string builders; immutable string concatenation degrades to quadratic work.</li><li><strong>Production Guard:</strong> Enforce a maximum decoded length cap before repeating so malicious inputs like <code>999999[999999[a]]</code> fail fast instead of triggering OOM.</li></ul>',
        followUp:
          'How would you return the K-th character of the decoded string when the decoded length is up to 10^15 without materializing the string?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Counting Negative Elements in a Row- and Column-Sorted Matrix in O(M + N)',
        prompt:
          'Given an M x N integer matrix where every row is sorted non-increasing (or non-decreasing) and every column is similarly sorted, count all strictly negative numbers in O(M + N) time. Discuss why binary-searching every row can be slower and compare.',
        whyAsked:
          'Tests staircase search invariant maintenance and precise complexity comparison between O(M + N) and O(M log N).',
        answerHtml:
          '<p>Apply staircase elimination starting from either the top-right or bottom-left corner, where the two orthogonal moves strictly partition remaining entries.</p><ul><li><strong>Assuming Non-Decreasing Rows &amp; Columns:</strong> Start at top-right <code>(r = 0, c = N - 1)</code> (or bottom-left). Actually, for non-decreasing order, negatives sit in the top-left! Start at bottom-left <code>(r = M - 1, c = 0)</code> or top-right <code>(0, N - 1)</code>: if <code>mat[r][c] &lt; 0</code>, then all <code>r + 1</code> elements above it in column <code>c</code> are negative (when starting at bottom-left? Wait: if <code>mat[r][c] &lt; 0</code> and rows/cols are non-decreasing, everything at <code>(0..r, c)</code> is <code>&lt;= mat[r][c] &lt; 0</code>), so add <code>r + 1</code> and step right (<code>c++</code>); otherwise step up (<code>r--</code>).</li><li><strong>Complexity:</strong> Every step eliminates an entire row or column, finishing in at most <code>M + N</code> steps: <code>O(M + N)</code> time and <code>O(1)</code> space.</li><li><strong>Comparison:</strong> When <code>M &gt;&gt; N</code> (e.g., 10^6 rows, 10 columns), <code>M + N</code> is faster than <code>M log N</code>; when <code>M == 10</code> and <code>N == 10^6</code>, <code>M log N</code> binary search beats <code>M + N</code>!</li></ul>',
        followUp:
          'How do you combine both insights when M and N are wildly skewed to achieve O(min(M, N) * log(max(M, N) / min(M, N) + 1))?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Deleting Target Nodes from a Binary Tree and Returning Disjoint Forest Roots',
        prompt:
          'Given the root of a binary tree with unique node values and a set of target values toDelete, remove all nodes whose values appear in toDelete and return a list of root nodes for the resulting disjoint trees.',
        whyAsked:
          'Checks postorder tree traversal cleanly detaching child pointers before freeing/skipping deleted parents.',
        answerHtml:
          '<p>Process the tree in <strong>postorder</strong> so child subtrees are resolved before deciding whether the current node survives or promotes its children.</p><ul><li><strong>Postorder Helper:</strong> Define <code>prune(node, isRoot)</code>. Put <code>toDelete</code> in a hash set for <code>O(1)</code> membership checks.</li><li><strong>Recursion:</strong> Let <code>deleted = toDeleteSet.contains(node.val)</code>. Recursively set <code>node.left = prune(node.left, deleted)</code> and <code>node.right = prune(node.right, deleted)</code>.</li><li><strong>Root Collection:</strong> If <code>isRoot &amp;&amp; !deleted</code>, append <code>node</code> to the result forest. Return <code>deleted ? null : node</code> to the parent so the parent pointer detaches cleanly.</li><li><strong>Complexity:</strong> <code>O(N + D)</code> time and <code>O(H + D)</code> space, where <code>D = toDelete.length</code>.</li><li><strong>Gotcha:</strong> Using preorder fails awkwardly when consecutive parent-child nodes are both deleted unless extra state is propagated carefully.</li></ul>',
        followUp:
          'What changes if node values are NOT guaranteed to be unique, or if you must preserve the exact parent-child memory cleanup in C++ without leaks?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Bipartite Graph Verification Under Dynamic Edge Additions',
        prompt:
          'Given an undirected graph with N vertices (possibly disconnected) and E edges, determine whether it is 2-colorable (bipartite). Then extend your solution to process edges one by one and identify the exact first edge that breaks bipartiteness.',
        whyAsked:
          'Tests 2-coloring BFS/DFS across disconnected components, and Disjoint Set Union (DSU) with parity offsets for online edge checking.',
        answerHtml:
          '<p>Static graphs are solved with 2-coloring BFS/DFS; online edge streams are solved with Parity DSU (Union-Find with parity).</p><ul><li><strong>Static BFS/DFS:</strong> Initialize <code>color[1..N] = -1</code>. Loop over every vertex <code>i</code>; if uncolored, start BFS setting <code>color[i] = 0</code> and assigning <code>1 - color[u]</code> to neighbors. Any edge <code>(u, v)</code> with <code>color[u] == color[v]</code> reveals an odd cycle and returns <code>false</code>. Time: <code>O(V + E)</code>.</li><li><strong>Online Streaming Edges (Parity DSU):</strong> Maintain <code>parent[u]</code> and <code>parity[u]</code> (distance mod 2 to component root). On edge <code>(u, v)</code>, find roots <code>(ru, pu)</code> and <code>(rv, pv)</code> with path compression updating cumulative parity XOR. If <code>ru == rv</code> and <code>pu == pv</code>, adding <code>(u, v)</code> creates an odd cycle! Otherwise union with <code>parity[ru] = pu ^ pv ^ 1</code>.</li><li><strong>Complexity:</strong> <code>O(E * alpha(N))</code> online time and <code>O(N)</code> space.</li></ul>',
        followUp:
          'How would you support checking whether removing a single proposed edge restores bipartiteness?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'LRU Cache Implementation with O(1) Operations and Thread-Safety Analysis',
        prompt:
          'Design and implement an LRU (Least Recently Used) cache with capacity C supporting get(key) and put(key, value) in O(1) time. Explain sentinel head/tail pointers to eliminate null checks, and outline how locks affect throughput under multi-threaded reads.',
        whyAsked:
          'A staple Microsoft coding round question testing pointer hygiene in doubly linked lists and lock-contention awareness.',
        answerHtml:
          '<p>Pair a hash map (<code>key -&gt; DLLNode</code>) with an intrusive doubly linked list bounded by dummy <code>head</code> and <code>tail</code> sentinel nodes.</p><ul><li><strong>Sentinel Nodes:</strong> Dummy <code>head</code> and <code>tail</code> ensure every real node always has a non-null <code>prev</code> and <code>next</code>, collapsing <code>removeNode(node)</code> and <code>insertAtFront(node)</code> to 4 unconditional pointer assignments.</li><li><strong>Operations:</strong><ul><li><code>get(key)</code>: If absent return <code>-1</code>; else unlink node, attach right after <code>head</code>, return <code>node.val</code>.</li><li><code>put(key, val)</code>: If present, update <code>node.val</code> and move to front. If absent and <code>size == C</code>, unlink <code>tail.prev</code>, erase its key from the map, then insert the new node at front.</li></ul></li><li><strong>Concurrency Bottleneck:</strong> Because even <code>get()</code> mutates linked-list pointers, a reader-writer lock does NOT allow concurrent <code>get()</code> calls to share a read lock safely! Use sharded LRU segments or approximate LRU (Clock/Second-Chance or sampling) for multi-core read scaling.</li></ul>',
        followUp:
          'How would you upgrade this to an LFU (Least Frequently Used) cache still running in strict O(1) time per operation?'
      },
      {
        topic: 'System Design & Data Processing',
        difficulty: 'Hard',
        title: 'External Merge Sort of a 50 GB Log File Within a 512 MB Memory Cap',
        prompt:
          'You need to sort a 50 GB file containing newline-delimited 64-bit timestamps/log records on a single machine limited to 512 MB of RAM and spinning/SSD disk. Design the complete external sort pipeline, buffer sizing, and K-way merge strategy.',
        whyAsked:
          'Classic Microsoft systems question evaluating I/O amplification, K-way min-heap merging, and sequential vs. random disk reads.',
        answerHtml:
          '<p>Execute a two-phase <strong>External K-Way Merge Sort</strong> optimizing for sequential block I/O and bounded heap memory.</p><ul><li><strong>Phase 1 — Sorted Run Generation:</strong> Read chunks sized safely below the RAM cap (e.g., 256–350 MB chunks, leaving headroom for OS/runtime overhead), sort each chunk in memory via Quicksort/Timsort (or Replacement Selection to double average run length to ~2x RAM), and flush ~150–200 sorted temporary run files to disk.</li><li><strong>Phase 2 — K-Way Buffered Merge:</strong> Allocate input read buffers (e.g., 1–2 MB each) for the <code>K</code> run files plus one output write buffer (e.g., 32 MB). Maintain a min-heap of size <code>K</code> storing <code>(currentRecord, runId)</code>.</li><li><strong>I/O Amplification Check:</strong> With 200 runs and 1.5 MB input buffers (300 MB total), a single merge pass completes in <code>O(N log K)</code> CPU and only 1 full read + 1 full write of 50 GB on disk! If runs exceeded buffer budget (say 10,000 tiny runs), perform multi-pass merging to avoid random-seek thrashing.</li><li><strong>Optimization:</strong> Use asynchronous double-buffering so disk reads prefetch the next block while the CPU drains the current buffer.</li></ul>',
        followUp:
          'How does the architecture change if records are variable-length UTF-8 JSON lines up to 1 MB each instead of fixed-width integers?'
      },
      {
        topic: 'Core CS & OS Internals',
        difficulty: 'Medium-Hard',
        title: 'Virtual Memory Translation, TLB Misses, and Copy-on-Write Fork Mechanics',
        prompt:
          'Walk through what happens in hardware and the OS kernel when a user-space process dereferences a virtual address, experiences a TLB miss, and triggers a Copy-on-Write (CoW) page fault after <code>fork()</code>.',
        whyAsked:
          'Microsoft OS rounds drill deep into virtual-to-physical translation, multi-level page tables, and why fork() stays fast.',
        answerHtml:
          '<p>Virtual memory decouples process address isolation from physical RAM layout via hardware MMU translation and kernel page-fault handlers.</p><ul><li><strong>Translation Path:</strong> The CPU splits the virtual address into Page Number + Offset. The MMU checks the <strong>TLB</strong> (Translation Lookaside Buffer). On a TLB hit, physical address resolution takes ~1 cycle.</li><li><strong>TLB Miss &amp; Page Walk:</strong> Hardware (x86-64 4-level/5-level page table walker using CR3) traverses PML4 -&gt; PDPT -&gt; PD -&gt; PT to locate the Page Table Entry (PTE), caching the mapping in the TLB.</li><li><strong>Copy-on-Write after fork():</strong> <code>fork()</code> copies only the parent page tables—marking shared physical frames <strong>read-only</strong> in both parent and child PTEs with a CoW software bit. Reads share the same physical RAM at zero copy cost.</li><li><strong>Write Trap:</strong> On the first write by either process, the MMU raises a page-fault trap. The kernel inspects the CoW flag, allocates a fresh physical frame, copies the 4 KB page, updates the faulting process PTE to writable, and flushes the stale TLB entry.</li></ul>',
        followUp:
          'Why do 2 MB / 1 GB Huge Pages dramatically reduce TLB misses for large databases and JVMs, and what internal fragmentation trade-off do they introduce?'
      },
      {
        topic: 'Core CS & Language Internals',
        difficulty: 'Medium-Hard',
        title: 'C++ vptr/vtable Dispatch, Memory Overhead, and Virtual Destructor Safety',
        prompt:
          'Explain how runtime polymorphism is implemented under the hood in C++ using vtables and vptrs. Why does deleting a derived object through a base pointer cause undefined behavior without a virtual destructor, and what happens inside constructors/destructors when virtual methods are called?',
        whyAsked:
          'Microsoft C++/systems teams expect exact mental models of object memory layout and polymorphic dispatch.',
        answerHtml:
          '<p>C++ implements dynamic dispatch via a per-class read-only function pointer table (<code>vtable</code>) and a hidden per-object pointer (<code>vptr</code>).</p><ul><li><strong>Layout &amp; Cost:</strong> Any class with at least one <code>virtual</code> method gains a hidden <code>vptr</code> (8 bytes on 64-bit systems), typically at offset 0 of the object instance, pointing to its class <code>vtable</code>. A virtual call resolves via two pointer indirections: <code>obj-&gt;vptr[slot](obj, ...)</code>.</li><li><strong>Missing Virtual Destructor:</strong> Calling <code>delete basePtr</code> invokes static dispatch on <code>~Base()</code> when non-virtual, skipping <code>~Derived()</code> and leaking derived resources/members (officially Undefined Behavior).</li><li><strong>Virtual Calls Inside Constructors/Destructors:</strong> During <code>Base::Base()</code>, the derived portion is not yet constructed, so the compiler sets <code>vptr</code> to <code>Base</code>\'s vtable! Calling a virtual method resolves to <code>Base::foo()</code>, never <code>Derived::foo()</code> (and crashes with pure virtual call if unimplemented).</li></ul>',
        followUp:
          'How does virtual inheritance resolve the diamond problem in memory layout, and why do Java/C# avoid multiple implementation inheritance?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'Composite B-Tree Index Ordering, Leftmost Prefix Rules, and Covering Scans',
        prompt:
          'A table <code>Orders(tenant_id, status, created_at, amount)</code> has a composite index on <code>(tenant_id, status, created_at)</code>. Analyze which queries can use the index efficiently, which degrade to range scans or full scans, and how a covering index avoids heap lookups.',
        whyAsked:
          'Tests practical SQL query-plan reasoning rather than textbook normalization definitions.',
        answerHtml:
          '<p>A composite B-Tree sorts keys lexicographically by <code>tenant_id</code>, then <code>status</code>, then <code>created_at</code>, making the <strong>leftmost prefix rule</strong> decisive.</p><ul><li><strong>Full Index Seek:</strong> <code>WHERE tenant_id = 5 AND status = \'PAID\' AND created_at &gt;= \'2025-01-01\'</code> uses all three columns cleanly (equality on leading columns, range on trailing column).</li><li><strong>Range Stops Prefix Usage:</strong> <code>WHERE tenant_id = 5 AND created_at &gt;= \'2025-01-01\'</code> can seek on <code>tenant_id = 5</code> but must scan all statuses for that tenant because <code>status</code> is skipped. Put equality predicates before range predicates in composite index definitions!</li><li><strong>No Index Seek:</strong> <code>WHERE status = \'PAID\'</code> skips the leading column <code>tenant_id</code> and generally triggers a full index/table scan unless skip-scan applies.</li><li><strong>Covering Index:</strong> Including <code>amount</code> via <code>INCLUDE (amount)</code> stores <code>amount</code> in leaf pages, turning an expensive random table-heap lookup into a fast <strong>Index-Only Scan</strong>.</li></ul>',
        followUp:
          'When can adding too many covering indexes hurt write throughput on an order-ingestion OLTP table?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Resolving Architectural Disagreements Across Distributed Engineering Teams',
        prompt:
          'Describe a situation where you received conflicting design feedback from two senior reviewers or partner teams—for example, one prioritizing immediate backward compatibility while another pushed for a breaking schema cleanup. How did you drive alignment?',
        whyAsked:
          'Microsoft Hiring Managers assess collaborative growth mindset, clarity in written specs, and crisp stakeholder synthesis.',
        answerHtml:
          '<p>Show structured technical facilitation instead of picking sides prematurely.</p><ul><li><strong>Surface Hidden Constraints:</strong> Document both perspectives side by side in a brief RFC table comparing migration blast radius, latency overhead, and rollback complexity.</li><li><strong>Bridge via Dual-Write / Adapter Layer:</strong> Propose an incremental path—for example, introducing a versioned adapter or dual-reading both fields for one release window so consumers migrate safely without blocking the cleaner target schema.</li><li><strong>Align &amp; Document:</strong> Confirm sign-off asynchronously in writing with explicit deprecation dates so future maintainers understand why the bridge exists and when to delete it.</li></ul>',
        followUp:
          'What signals tell you a legacy compatibility adapter has outlived its usefulness and is ready for deletion?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus SWE-1 (Azure Core & Cloud Engineering)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Began with a 90-minute Codility online test featuring two medium-hard DSA problems with strict memory limits. Three subsequent virtual interview rounds tested tree DP, matrix search, virtual memory internals, and systems thinking on large-file sorting.',
        rounds: [
          {
            name: 'Codility Online Assessment',
            duration: '90 mins',
            summary:
              'Two algorithmic coding tasks; edge-case cleanliness and zero runtime errors on null/empty sequences were essential.',
            actualQuestions: [
              'Decode nested multiplier expression with multi-digit repeat factors.',
              'Minimum steps in grid with teleportation portals.'
            ]
          },
          {
            name: 'Technical Round 1 — Tree & Matrix DSA',
            duration: '45 mins',
            summary:
              'Started with negative count in sorted matrix (proved O(M+N) invariant), then moved to tree pruning returning forest roots.',
            actualQuestions: [
              'Count negative elements in a row- and column-sorted matrix.',
              'Delete target nodes from binary tree and return forest roots.'
            ]
          },
          {
            name: 'Technical Round 2 — Systems & Core CS',
            duration: '60 mins',
            summary:
              'Deep dive on LRU Cache concurrency pitfalls followed by external merge sort architecture and virtual memory paging.',
            actualQuestions: [
              'Implement LRU Cache and explain why RWLock fails on concurrent get().',
              'Sort a 50 GB file with 512 MB RAM budget.'
            ]
          },
          {
            name: 'AA / Hiring Manager Round',
            duration: '45 mins',
            summary:
              'Discussed internship API design choices, C++ vtable internals, and one bipartite graph validation problem.',
            actualQuestions: [
              'Check if an undirected graph is bipartite; extend to online edges.',
              'Explain virtual destructor behavior and vptr initialization during construction.'
            ]
          }
        ],
        takeaways: [
          'Microsoft interviewers reward clear dry-runs on paper/screen before hitting Run; never rely on trial-and-error debugging.',
          'Core CS (OS paging, virtual memory, indexing, vtables) routinely decides tie-breakers in Round 2 and HM rounds.',
          'Think aloud on space constraints—mentioning external sort buffer math immediately signals systems maturity.'
        ]
      },
      {
        trackLabel: 'Engage / Summer Intern to SDE-1 Conversion',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Challenge / Fast-Track',
        difficulty: 'Medium',
        verdict: 'PPO Converted',
        overview:
          'Entered via the Engage / summer intern track after clearing an online Codility assessment and project mentorship checkpoints. Converted to full-time SDE-1 following an 8-week microservice delivery review and a final AA (As Appropriate) verification round.',
        rounds: [
          {
            name: 'Engage / Intern Codility Online Assessment',
            duration: '90 mins',
            summary:
              'Cleared two medium DSA tasks covering string parsing and array invariants alongside clean edge-case coverage.',
            actualQuestions: [
              'Decode nested multiplier expressions iteratively using stacks.',
              'Count negative elements in a row- and column-sorted matrix in O(M + N).'
            ]
          },
          {
            name: 'Internship Delivery & Mid-Term Check-In',
            duration: '8 Weeks',
            summary:
              'Built telemetry instrumentation for an internal microservice; evaluated on unit test reliability, clean PR diffs, and mentor collaboration.',
            actualQuestions: [
              'Walk through how you structured unit tests and mocked downstream failures.'
            ]
          },
          {
            name: 'Conversion AA Interview',
            duration: '45 mins',
            summary:
              'Solved multi-source BFS hospital-distance problem and answered OS thread-vs-process and database indexing questions.',
            actualQuestions: [
              'Maximize minimum distance from houses to nearest hospitals on a grid.',
              'Explain leftmost prefix rules on composite B-Tree indexes.'
            ]
          }
        ],
        takeaways: [
          'Keep internship PRs small, well-tested, and well-documented—reviewers remember clean engineering habits.',
          'Prepare to discuss your intern project architecture from the perspective of reliability, latency, and observability.',
          'Even in PPO conversions, expect at least one standard DSA + Core CS verification check.'
        ]
      },
      {
        trackLabel: 'Off-Campus SDE-1 (M365 Productivity Suite Loop)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Reached the final 4th AA round after clearing two coding rounds cleanly. Was rejected after struggling to articulate OS Copy-on-Write/TLB internals and failing to handle skewed trees iteratively in the alternating-character longest path problem.',
        rounds: [
          {
            name: 'Online Codility Test',
            duration: '100 mins',
            summary:
              'Passed two string/DP problems and 10 CS multiple-choice questions.',
            actualQuestions: [
              'Longest valid parenthesis substring variants.',
              'Minimum operations to transform string with swap/replace costs.'
            ]
          },
          {
            name: 'Round 1 — DSA',
            duration: '45 mins',
            summary:
              'Coded matrix rotation and linked-list cycle detection cleanly.',
            actualQuestions: [
              'Rotate N x N matrix 90 degrees in place.',
              'Add 1 to a number represented as a linked list without reversing twice.'
            ]
          },
          {
            name: 'Round 2 — Tree DP (Partial Miss)',
            duration: '45 mins',
            summary:
              'Coded alternating-label tree path DP, but initially skipped recursing into same-label children—losing valid subpaths deeper in the tree.',
            actualQuestions: [
              'Longest alternating-character simple path in an undirected tree.'
            ]
          },
          {
            name: 'Final AA Round — Core CS Depth',
            duration: '45 mins',
            summary:
              'Could not clearly trace TLB miss + CoW page-fault flow after fork(), and gave superficial answers on composite index ordering.',
            actualQuestions: [
              'Walk through virtual address translation and CoW page fault handling.',
              'Why can a range predicate break trailing column index usage?'
            ]
          }
        ],
        takeaways: [
          'In tree DP, always distinguish "stopping extension to parent" from "stopping recursion into subtree"—never prune valid interior subtrees.',
          'Brush up deeply on OS internals (page tables, TLB, CoW) and DBMS indexing before Microsoft final AA rounds.',
          'When an interviewer hints at an edge case, pause and trace a counterexample immediately rather than defending flawed code.'
        ]
      }
    ]
  },
  adobe: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Why Merge Sort Outperforms Quicksort on Singly Linked Lists (With O(1) Space Implementation)',
        prompt:
          'Explain both algorithmically and at the hardware memory-hierarchy level why Merge Sort is preferred over Quicksort for sorting linked lists, whereas Quicksort dominates for contiguous arrays. Implement bottom-up iterative Merge Sort on a singly linked list in O(N log N) time and O(1) auxiliary space.',
        whyAsked:
          'A signature Adobe India MTS question probing pointer manipulation discipline alongside CPU cache locality and random-access assumptions.',
        answerHtml:
          '<p>Quicksort relies on <code>O(1)</code> random indexing and contiguous spatial locality, whereas linked lists only expose sequential traversal and cheap <code>O(1)</code> pointer relinking.</p><ul><li><strong>Why Quicksort Suffers on Linked Lists:</strong> Partitioning requires awkward doubly-linked backward scans or extra bucket splicing, degrades cache prefetcher efficiency due to pointer chasing, and hits <code>O(N^2)</code> worst-case without random pivot selection (which itself costs <code>O(N)</code> per step to index!).</li><li><strong>Why Merge Sort Excels on Linked Lists:</strong> Splitting and merging nodes only reassign <code>next</code> pointers—requiring <strong>zero extra node allocations</strong> (unlike array Merge Sort which needs an <code>O(N)</code> scratch buffer).</li><li><strong>Bottom-Up O(1) Space Implementation:</strong> Loop block size <code>step = 1, 2, 4, ... &lt; N</code>. In each pass, walk from dummy head, split two adjacent runs of length <code>step</code> using a <code>split(head, step)</code> helper that returns the remainder pointer and terminates the run with <code>null</code>, merge them via a sorted-merge helper, and stitch onto <code>tail</code>.</li><li><strong>Complexity:</strong> Deterministic <code>O(N log N)</code> worst-case time, <code>O(1)</code> auxiliary space (avoiding even <code>O(log N)</code> recursion stack), and stable sorting.</li></ul>',
        followUp:
          'How do you adapt Merge Sort on a linked list if nodes also hold random skip pointers or if K sorted linked lists arrive as a stream?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Detecting and Safely Unlinking the Cycle Entry Node in a Linked List',
        prompt:
          'Given the head of a singly linked list that may contain a cycle, detect whether a cycle exists in O(1) extra space, return the exact node where the cycle starts, and cleanly unlink the cycle so the list terminates in null without losing any nodes.',
        whyAsked:
          'Checks whether candidates can prove Floyd tortoise-and-hare modular arithmetic rather than merely memorizing pointer loops.',
        answerHtml:
          '<p>Use Floyd\'s two-pointer cycle detection followed by phase-2 distance synchronization.</p><ul><li><strong>Phase 1 (Intersection):</strong> Advance <code>slow</code> by 1 and <code>fast</code> by 2. If <code>fast</code> or <code>fast.next</code> hits <code>null</code>, there is no cycle. Stop when <code>slow == fast</code>.</li><li><strong>Mathematical Proof for Phase 2:</strong> Let <code>a</code> be distance from head to cycle start, <code>b</code> be offset inside cycle where they meet, and <code>c</code> be cycle length. Since <code>fast</code> moved twice as far: <code>2(a + b) = a + b + k*c</code>, simplifying to <code>a = k*c - b = (k - 1)*c + (c - b)</code>. Moving one pointer from <code>head</code> and one from the meeting point at speed 1 guarantees collision at the cycle entry!</li><li><strong>Safe Unlinking:</strong> Once <code>entry</code> is found, keep a trailing pointer <code>prev</code> advancing around the cycle until <code>prev.next == entry</code>, then set <code>prev.next = null</code>.</li><li><strong>Edge Case:</strong> Handle a full-list cycle where <code>entry == head</code> carefully so <code>prev</code> still walks the loop until <code>prev.next == head</code>.</li></ul>',
        followUp:
          'If each node only supports read-only forward iteration and you are given a constant memory budget of 2 pointers, can you compute the cycle length without mutating nodes?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Maximum Subarray Sum Variants — Circular Wrap-Around and Minimum Length Bounds',
        prompt:
          'Solve Kadane\'s maximum subarray sum on an array of N integers (all negative allowed), then extend it to two variants: (1) the array is circular (wrapping from N-1 to 0 without reusing indices), and (2) the subarray must have length at least K.',
        whyAsked:
          'Adobe tests whether candidates understand prefix-sum duals behind Kadane\'s algorithm rather than treating Kadane as a black box.',
        answerHtml:
          '<p>Unify all three variants through prefix-sum minimum tracking and total-sum inversion.</p><ul><li><strong>Standard &amp; All-Negative Guard:</strong> Track <code>curr = max(nums[i], curr + nums[i])</code> and <code>best = max(best, curr)</code> initialized to <code>nums[0]</code> (never <code>0</code>, which breaks when all numbers are negative).</li><li><strong>Circular Array Variant:</strong> A wrapping subarray is equivalent to the entire array minus a contiguous non-wrapping middle subarray. Simultaneously compute <code>maxKadane</code> and <code>minKadane</code>. Answer is <code>max(maxKadane, totalSum - minKadane)</code>—except when <code>maxKadane &lt; 0</code> (all elements negative), where <code>totalSum - minKadane</code> would pick an empty subarray and wrongly return <code>0</code>! Return <code>maxKadane</code> in that case.</li><li><strong>Length &gt;= K Variant:</strong> Maintain prefix sums <code>pref[0..N]</code>. At index <code>i &gt;= K</code>, track <code>minPrefix = min(minPrefix, pref[i - K])</code> and update <code>best = max(best, pref[i] - minPrefix)</code> in <code>O(N)</code> time.</li></ul>',
        followUp:
          'How do you handle a circular maximum subarray whose length also cannot exceed K?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Anagram-Palindrome Feasibility and Minimum Swap/Insertion Transformation',
        prompt:
          'Given a lowercase string S of length N (up to 10^5), determine in O(N) time and O(1) space if any permutation of S forms a palindrome. Next, compute the minimum adjacent swaps needed to turn S into a palindrome (or -1 if impossible).',
        whyAsked:
          'Combines bitmask parity checks with greedy two-pointer minimum-swap construction.',
        answerHtml:
          '<p>Permutation feasibility hinges strictly on character-frequency parity, while minimum adjacent swaps uses greedy outer-matching.</p><ul><li><strong>O(1)-Space Feasibility Check:</strong> Maintain a 26-bit integer <code>mask</code>; for each character <code>c</code>, toggle <code>mask ^= (1 &lt;&lt; (c - \'a\'))</code>. A palindrome permutation exists if and only if at most one bit is set in <code>mask</code>: <code>(mask &amp; (mask - 1)) == 0</code>.</li><li><strong>Minimum Adjacent Swaps:</strong> Once feasibility passes, run two pointers <code>left = 0, right = N - 1</code>. Fix <code>S[left]</code> and scan inward from <code>right</code> to find the rightmost matching character <code>k</code>. If <code>k == left</code> (the unique odd-count character!), do NOT move it straight to the center immediately—swap it once toward center (<code>swap(S[left], S[left + 1])</code>) and keep <code>left</code> unchanged so the remaining characters match cleanly around it! Otherwise bubble <code>S[k]</code> rightward to <code>right</code> counting swaps, and advance both pointers.</li><li><strong>Complexity:</strong> Feasibility is <code>O(N)</code> time / <code>O(1)</code> space; greedy adjacent swaps runs in <code>O(N^2)</code> (or <code>O(N log N)</code> using a Fenwick tree for large <code>N</code>).</li></ul>',
        followUp:
          'Prove why moving the lone middle character all the way to N/2 prematurely can miss the optimal swap sequence, and show how Fenwick tree inversion counting solves N = 10^5.'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Boundary-Safe Spiral Traversal and Coordinate Search in Sorted Matrices',
        prompt:
          'Given an R x C matrix, print its elements in clockwise spiral order using strict boundary pointers without a visited matrix. Then given a matrix sorted row-wise and column-wise, find the K-th smallest element without flattening into O(R*C) extra memory.',
        whyAsked:
          'Tests clean boundary invariant handling and transitioning from matrix traversal to binary search on value range.',
        answerHtml:
          '<p>Explicitly maintain four shrinking walls (<code>top, bottom, left, right</code>) for spiral traversal, and value-space binary search for K-th smallest.</p><ul><li><strong>Spiral Guard Clauses:</strong> Loop while <code>top &lt;= bottom &amp;&amp; left &lt;= right</code>. Traverse top row (<code>top++</code>), right column (<code>right--</code>). Crucially, check <code>if (top &lt;= bottom)</code> before traversing bottom row (<code>bottom--</code>), and <code>if (left &lt;= right)</code> before traversing left column (<code>left++</code>)—preventing duplicate prints on single-row or single-column remnants.</li><li><strong>K-th Smallest in Sorted Matrix:</strong> Binary search over value range <code>[mat[0][0], mat[R-1][C-1]]</code>. For candidate <code>mid</code>, count elements <code>&lt;= mid</code> in <code>O(R + C)</code> using a staircase sweep from bottom-left (if <code>mat[r][c] &lt;= mid</code>, add <code>r + 1</code> and step <code>c++</code>, else <code>r--</code>). Narrow <code>lo/hi</code> until convergence; <code>lo</code> is guaranteed to exist inside the matrix!</li><li><strong>Complexity:</strong> Spiral is <code>O(R*C)</code> time / <code>O(1)</code> extra space; K-th smallest is <code>O((R + C) log(maxVal - minVal))</code>.</li></ul>',
        followUp:
          'When R = 10^5 and C = 10^5, why can value-range binary search still beat a K-way min-heap when K is near R*C / 2?'
      },
      {
        topic: 'Core CS & OS Internals',
        difficulty: 'Medium-Hard',
        title: 'Diagnosing System Thrashing, Working-Set Models, and Page Replacement Policies',
        prompt:
          'Explain what causes thrashing in a multiprogrammed operating system, why CPU utilization collapses sharply once thrashing starts, and how Working-Set tracking and Page Fault Frequency (PFF) control mitigate it compared to global LRU.',
        whyAsked:
          'Adobe India interviews reliably test OS memory management internals because desktop creative suites process multi-gigabyte working sets.',
        answerHtml:
          '<p>Thrashing occurs when active processes collectively require more physical frames than available RAM, causing continuous page faults and disk swap I/O.</p><ul><li><strong>Feedback Collapse Loop:</strong> When page faults rise, threads block on swap I/O; naive CPU schedulers notice low CPU utilization and admit <em>more</em> processes into memory—shrinking per-process frame allocations further and accelerating page faults toward 100% disk saturation.</li><li><strong>Working-Set Model (Denning):</strong> Define <code>W(t, delta)</code> as the set of unique pages referenced in the last <code>delta</code> memory accesses. Suspend/swap out a process entirely if <code>sum(WSS_i) &gt; totalFrames</code> rather than starving all processes simultaneously.</li><li><strong>Page Fault Frequency (PFF):</strong> Track fault rate per process against upper/lower thresholds—allocating frames if faults exceed upper bound and reclaiming if below lower bound.</li><li><strong>Global vs. Local Replacement:</strong> Global LRU lets a memory-hogging process steal frames from healthy peers, triggering cascading thrashing; local replacement isolates fault pressure per process.</li></ul>',
        followUp:
          'Why is true exact LRU impractical in hardware MMU page replacement, and how does the OS Clock (Second-Chance) algorithm approximate it using the Accessed bit?'
      },
      {
        topic: 'Core CS & OS Internals',
        difficulty: 'Medium',
        title: 'Process vs. Kernel Thread Context Switches and 5-Stage CPU Pipeline Hazards',
        prompt:
          'Compare the exact hardware and OS cost of switching between two threads of the same process versus two separate processes. Also explain data, structural, and control hazards in a classic 5-stage CPU pipeline and how forwarding/branch prediction resolve them.',
        whyAsked:
          'Tests core computer architecture and OS knowledge consistently featured in Adobe OA MCQs and Round 1 technical interviews.',
        answerHtml:
          '<p>Thread switches preserve virtual address space mappings, avoiding costly TLB invalidations, while CPU pipelines stall without forwarding and speculation.</p><ul><li><strong>Process vs. Thread Switch:</strong> Both require kernel trap, saving architectural registers (PC, SP, GPRs) into PCB/TCB, and running the scheduler. However, a <strong>process switch</strong> changes the page-table base register (<code>CR3</code> on x86), flushing non-PCID TLB entries and warming cold L1/L2 caches—making process switches significantly slower than intra-process thread switches.</li><li><strong>5-Stage Pipeline (IF, ID, EX, MEM, WB):</strong><ul><li><strong>Structural Hazard:</strong> Two instructions need the same hardware unit simultaneously (fixed by separate I-cache/D-cache).</li><li><strong>Data Hazard (RAW):</strong> Reading a register before an earlier instruction writes it back; solved by <strong>ALU-to-ALU data forwarding (bypassing)</strong>, or a 1-cycle stall bubble for load-use hazards.</li><li><strong>Control Hazard:</strong> Conditional branches alter PC; solved via branch target buffers and dynamic branch predictors (with pipeline flush on misprediction).</li></ul></li></ul>',
        followUp:
          'What is ASID / PCID tagging in modern CPUs, and how does it reduce the TLB flush penalty during process context switches?'
      },
      {
        topic: 'Core CS & Networking',
        difficulty: 'Medium-Hard',
        title: 'TCP vs. UDP Architectural Tradeoffs in Real-Time Media Streaming and Gaming',
        prompt:
          'Why do real-time video conferencing and fast-paced multiplayer games favor UDP over TCP despite UDP offering zero reliability guarantees? Discuss head-of-line (HoL) blocking, congestion control spikes, and how QUIC addresses TCP transport limitations.',
        whyAsked:
          'Probes deep transport-layer understanding beyond memorized header tables.',
        answerHtml:
          '<p>TCP enforces strict byte-stream ordering and lossless retransmission, which actively degrades latency-sensitive real-time streams.</p><ul><li><strong>TCP Head-of-Line (HoL) Blocking:</strong> If packet #10 is lost while packets #11–#20 arrive intact, TCP stalls delivery of #11–#20 to the application until #10 is retransmitted—causing audio/video freezes even when newer frames are already obsolete.</li><li><strong>Latency &amp; Congestion Spikes:</strong> TCP exponential backoff and Nagle/delayed-ACK interactions amplify jitter, whereas a game client prefers dropping stale state #10 and rendering fresh state #12 immediately over UDP.</li><li><strong>Application-Layer Selective Reliability:</strong> Over UDP (via RTP/WebRTC or custom game protocols), developers send ephemeral telemetry unreliably while applying FEC (Forward Error Correction) or selective retransmission only to keyframes/chat events.</li><li><strong>QUIC Advantage:</strong> Built atop UDP, QUIC multiplexes independent streams so packet loss in Stream A never blocks Stream B, integrates TLS 1.3 for 1-RTT/0-RTT setup, and supports connection migration across Wi-Fi/cellular switches via Connection IDs.</li></ul>',
        followUp:
          'Why does HTTP/2 over TCP still suffer from transport-level head-of-line blocking even though it multiplexes multiple HTTP streams?'
      },
      {
        topic: 'Core CS & Security/Networking',
        difficulty: 'Medium-Hard',
        title: 'TLS 1.3 Handshake Mechanics, Forward Secrecy, and Session Resumption in HTTPS',
        prompt:
          'Trace an HTTPS connection establishment using TLS 1.3 from TCP SYN to the first encrypted HTTP request. Explain how ephemeral Diffie-Hellman provides Perfect Forward Secrecy (PFS) and why TLS 1.3 removed RSA static key exchange.',
        whyAsked:
          'Adobe networking rounds regularly probe HTTPS/TLS mechanics to verify end-to-end systems literacy.',
        answerHtml:
          '<p>TLS 1.3 cuts handshake latency from 2-RTT (TLS 1.2) to <strong>1-RTT</strong> by sending Diffie-Hellman key shares upfront in the very first flight.</p><ul><li><strong>Step-by-Step 1-RTT Flow:</strong> After the 3-way TCP handshake (1 RTT), the client sends <code>ClientHello</code> containing supported cipher suites and an ephemeral <code>ECDHE key_share</code>. The server responds with <code>ServerHello</code> (chosen cipher + server <code>key_share</code>), derives handshake keys immediately, and encrypts the rest of its flight: <code>EncryptedExtensions</code>, X.509 <code>Certificate</code>, <code>CertificateVerify</code> (signature proving private key possession), and <code>Finished</code>. The client verifies the certificate chain against trusted root CAs and immediately sends encrypted HTTP data alongside its <code>Finished</code> message.</li><li><strong>Perfect Forward Secrecy (PFS):</strong> Session keys derive from ephemeral ECDHE shares discarded after the session ends. Even if an attacker steals the server\'s long-term RSA/ECDSA private key years later, previously recorded ciphertext cannot be decrypted—fixing the fatal flaw of TLS 1.2 static RSA key transport.</li><li><strong>0-RTT Resumption Trade-Off:</strong> Using PSK session tickets enables 0-RTT early data, but exposes replay risk—so servers must only permit strictly idempotent requests in 0-RTT.</li></ul>',
        followUp:
          'How does OCSP Stapling protect user privacy and reduce TLS handshake tail latency compared to client-initiated CRL/OCSP lookups?'
      },
      {
        topic: 'System / LLD Design',
        difficulty: 'Medium-Hard',
        title: 'Bounded Undo/Redo Command Engine for a Creative Vector Canvas Editor',
        prompt:
          'Design the Undo/Redo subsystem for a Photoshop/Illustrator-style document editor supporting arbitrary edits (move shape, change fill, group layers, crop raster layer) where holding full document snapshots per edit would exhaust RAM.',
        whyAsked:
          'Connects classic Command + Memento patterns directly to Adobe creative product engineering constraints.',
        answerHtml:
          '<p>Use the <strong>Command Pattern</strong> with inverse delta operations and selective coalescing, bounded by memory cost rather than raw step count.</p><ul><li><strong>Command Contract:</strong> Define <code>interface EditCommand { void execute(Doc); void undo(Doc); long memoryBytes(); boolean tryMerge(EditCommand next); }</code>. Store small reversible deltas (e.g., <code>MoveCommand(shapeId, dx, dy)</code>) instead of cloning the full document tree.</li><li><strong>Command Coalescing:</strong> Dragging a slider or nudging an object fires 60 events/sec. Implement <code>tryMerge</code> so consecutive <code>MoveCommand</code>s on the same <code>shapeId</code> within a drag gesture collapse into one clean undo step.</li><li><strong>Dual Stacks &amp; Redo Invalidation:</strong> Maintain <code>undoStack</code> and <code>redoStack</code>. Executing a new user edit pushes to <code>undoStack</code> and clears <code>redoStack</code>.</li><li><strong>Memory-Bounded Eviction + Hybrid Checkpoints:</strong> Track cumulative <code>totalUndoBytes</code> using a doubly ended queue; evict oldest entries once a RAM cap (e.g., 512 MB) is exceeded. For destructive pixel filters where inverse math is lossy, store compressed tile-level diff Mementos (only dirty 256x256 tiles).</li></ul>',
        followUp:
          'How do you extend this undo/redo model cleanly when two remote users collaborate simultaneously on the same cloud document?'
      },
      {
        topic: 'Analytical & Algorithmic Reasoning',
        difficulty: 'Medium',
        title: 'Two-Egg Drop Minimax Strategy and Non-Uniform Burning Rope Timing',
        prompt:
          'Solve two classic Adobe analytical puzzles rigorously: (1) With 2 identical eggs and a 100-floor building, find the minimum worst-case drops to identify the highest safe floor. (2) Given two ropes that each burn completely in 60 minutes at non-uniform rates, measure exactly 45 minutes.',
        whyAsked:
          'Adobe still includes precision logic puzzles in technical screens to test minimax invariants and clear deductive communication.',
        answerHtml:
          '<p>Both problems test whether you balance worst-case step costs instead of defaulting to binary halves.</p><ul><li><strong>Two-Egg Drop (100 Floors):</strong> Binary search fails if Egg 1 breaks at floor 50, forcing 49 linear checks with Egg 2 (50 drops worst-case). To equalize total worst-case drops <code>x</code> across every branch, drop Egg 1 at floor <code>x</code>, then <code>x + (x - 1)</code>, then <code>x + (x - 1) + (x - 2)</code>... because each higher jump consumes 1 extra Egg-1 drop leaving 1 fewer linear Egg-2 drop. Solve <code>x(x + 1) / 2 &gt;= 100</code>, giving <strong><code>x = 14</code> drops</strong> (floors 14, 27, 39, 50, 60, 69, 77, 84, 90, 95, 99, 100).</li><li><strong>45 Minutes with Non-Uniform Ropes:</strong> Because burn rates vary along the length, cutting a rope in half does not yield 30 minutes. Instead, ignite Rope A at <strong>both ends</strong> and Rope B at <strong>one end</strong> simultaneously at <code>t = 0</code>. Rope A finishes burning at <code>t = 30</code> minutes regardless of non-uniform density; at that exact instant, light the other end of Rope B. Its remaining 30-minute burn completes twice as fast in 15 minutes, hitting <strong><code>t = 45</code> minutes</strong>.</li></ul>',
        followUp:
          'How do you generalize the egg-drop bound if you have K eggs and N floors—specifically when K >= log2(N)?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Justifying Technical Debt Remediation Without Derailing Product Release Milestones',
        prompt:
          'Tell me about a time you identified fragile legacy code or performance bottlenecks inside a codebase while your team was focused purely on shipping new user-facing features. How did you make the case to refactor without stalling feature delivery?',
        whyAsked:
          'Adobe HM rounds look for pragmatic engineering ownership—balancing craftsmanship against product velocity.',
        answerHtml:
          '<p>Frame refactoring as measurable risk and velocity protection rather than aesthetic code perfectionism.</p><ul><li><strong>Quantify the Cost:</strong> Measure concrete drag—for example, flaky build failures, memory leak crashes during large exports, or 40% slower feature turnaround due to tightly coupled state.</li><li><strong>Strangler / Boy-Scout Execution:</strong> Propose incremental refactoring isolated behind interfaces and comprehensive characterization tests rather than a risky multi-week "stop-the-world" rewrite.</li><li><strong>Result:</strong> Show both metrics improved: defect rate / export latency dropped while the upcoming feature shipped on schedule cleanly atop the refactored boundary.</li></ul>',
        followUp:
          'When is the right engineering decision to intentionally leave technical debt untouched and document it instead?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Member of Technical Staff (MTS-1, Creative Cloud)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Started with a multi-section online assessment combining quantitative/cognitive puzzles, core OS/CN/DBMS MCQs, and two coding problems. Three subsequent virtual technical rounds mixed linked-list/matrix DSA, deep OS/networking probing, and an Undo/Redo LLD discussion.',
        rounds: [
          {
            name: 'Multi-Section Online Assessment',
            duration: '120 mins',
            summary:
              'Covered aptitude/logic sections, 20 core CS MCQs (paging, TCP headers, C++ pointers), and 2 medium DSA coding tasks.',
            actualQuestions: [
              'Check if a string can be rearranged into a palindrome; output lexicographically smallest palindrome.',
              'Spiral traversal and search in a row/col sorted matrix.'
            ]
          },
          {
            name: 'Technical Round 1 — DSA & Pointer Hygiene',
            duration: '50 mins',
            summary:
              'Deep dive into linked list sorting vs. arrays plus cycle unlinking proof and logic puzzle.',
            actualQuestions: [
              'Why is Merge Sort preferred over Quicksort for linked lists? Implement O(1) space bottom-up merge sort.',
              'Two-egg drop worst-case derivation for 100 floors.'
            ]
          },
          {
            name: 'Technical Round 2 — OS, CN & Creative LLD',
            duration: '60 mins',
            summary:
              'Probed thrashing, process vs. thread TLB flush cost, TCP vs. UDP streaming tradeoffs, and Undo/Redo command design.',
            actualQuestions: [
              'Design a memory-bounded Undo/Redo stack for a vector canvas editor.',
              'Explain TLS 1.3 1-RTT handshake and why static RSA key exchange was dropped.'
            ]
          },
          {
            name: 'Hiring Manager / Director Round',
            duration: '45 mins',
            summary:
              'Reviewed GitHub systems projects, asked how to balance refactoring with deadlines, and tested circular Kadane edge cases.',
            actualQuestions: [
              'Circular maximum subarray sum handling all-negative arrays.',
              'How do you justify refactoring fragile code during a tight release cycle?'
            ]
          }
        ],
        takeaways: [
          'Adobe places unusually strong weight on CS fundamentals (OS virtual memory, thrashing, CPU pipelines, TLS/TCP)—do not prep DSA alone.',
          'Keep your GitHub repositories tidy and ready to walk through design trade-offs; interviewers often open pinned projects live.',
          'Always double-check all-negative and single-element edge cases on Kadane and matrix spiral boundaries.'
        ]
      },
      {
        trackLabel: 'SheCodes / Women-in-Tech Fast-Track Intern Conversion',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Challenge / Fast-Track',
        difficulty: 'Medium-Hard',
        verdict: 'PPO Converted',
        overview:
          'Entered through the Adobe India SheCodes hackathon/assessment track into a summer MTS internship. Converted to full-time MTS-1 following mentor evaluation, a final tech deep dive on project architecture, and core CS verification.',
        rounds: [
          {
            name: 'SheCodes Coding & Cognitive Assessment',
            duration: '90 mins',
            summary:
              'Two coding questions (anagram-palindrome swaps and DP) alongside gamified problem-solving and CS MCQs.',
            actualQuestions: [
              'Minimum adjacent swaps to convert a string into a palindrome.',
              'Count paths in a grid with blocked cells.'
            ]
          },
          {
            name: 'Internship Project Evaluation',
            duration: '10 Weeks',
            summary:
              'Shipped an automated memory profiler plugin for asset rendering pipelines; judged on C++ RAII safety and test coverage.',
            actualQuestions: [
              'How did your optimization eliminate redundant texture allocations during undo operations?'
            ]
          },
          {
            name: 'Final PPO Technical & HR Panel',
            duration: '50 mins',
            summary:
              'Validated linked-list cycle unlinking, process vs. thread context switch overhead, and long-term team alignment.',
            actualQuestions: [
              'Detect and unlink a cycle entry node in a linked list in O(1) space.',
              'Explain Working-Set thrashing prevention and global vs. local replacement.'
            ]
          }
        ],
        takeaways: [
          'In SheCodes and Adobe internships, demonstrating systems polish (memory safety, clean profiler metrics) accelerates PPO sign-off.',
          'Practice explaining OS/CN concepts in clear causal steps rather than textbook buzzwords.',
          'Prepare crisp answers for classic logic puzzles (burning ropes, egg drop) so they do not eat coding time.'
        ]
      },
      {
        trackLabel: 'Off-Campus MTS-1 (Document Cloud Systems Track)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared OA and Round 1 cleanly, then faltered in Round 2 when pushed hard on CPU pipeline forwarding hazards, TLS 1.3 handshake crypto steps, and an off-by-one bug in K-th smallest sorted-matrix value search.',
        rounds: [
          {
            name: 'Online Assessment',
            duration: '120 mins',
            summary:
              'Completed coding questions and CS aptitude comfortably.',
            actualQuestions: [
              'Minimum length >= K maximum subarray sum.',
              'Binary tree boundary traversal.'
            ]
          },
          {
            name: 'Round 1 — DSA & Linked Lists',
            duration: '50 mins',
            summary:
              'Solved linked-list merge sort and burning-rope puzzle smoothly.',
            actualQuestions: [
              'Merge sort on singly linked list.',
              'Measure 45 minutes using two non-uniform ropes.'
            ]
          },
          {
            name: 'Round 2 — Core CS & Matrix Search (Rejection Trigger)',
            duration: '60 mins',
            summary:
              'Confused TLS 1.2 2-RTT vs TLS 1.3 1-RTT flows, struggled on load-use pipeline stall forwarding, and returned a value not in the matrix during K-th smallest binary search.',
            actualQuestions: [
              'K-th smallest element in a row/col sorted matrix.',
              'Walk through TLS 1.3 handshake and CPU pipeline data hazards.'
            ]
          }
        ],
        takeaways: [
          'In value-range binary search (like K-th smallest in sorted matrix), remember why converging on the smallest mid with count >= K guarantees the result actually belongs to the matrix.',
          'Review computer architecture (5-stage pipeline, RAW hazards, branch prediction) alongside OS and CN for Adobe systems roles.',
          'Never guess cryptographic protocol steps—be honest about exact uncertainties while reasoning from first principles (key exchange + authentication + forward secrecy).'
        ]
      }
    ]
  },

  atlassian: {
    qa: [
      {
        topic: 'System / LLD Design',
        difficulty: 'Hard',
        title: 'Thread-Safe Rate Limiter Engine (Token Bucket vs. Sliding Window Log) with Pluggable Policies',
        prompt:
          'Design and implement a modular in-process Rate Limiter in code that supports per-tenant quotas (e.g., 100 requests per 60 seconds, with burst allowance), thread-safe concurrent access across hundreds of worker threads, and pluggable eviction/credit rollover rules.',
        whyAsked:
          'Atlassian Code Design rounds require compiling, runnable, unit-tested OOP code—not hand-wavy whiteboard boxes—often starting with a Rate Limiter and adding live twists.',
        answerHtml:
          '<p>Structure around a clean <code>RateLimiter</code> interface with strategy implementations (<code>TokenBucketRateLimiter</code> and <code>SlidingWindowLogRateLimiter</code>) plus an injectable <code>Clock</code> for deterministic unit testing.</p><ul><li><strong>Token Bucket Algorithm:</strong> Store <code>tokens</code> (double) and <code>lastRefillNanos</code> per <code>clientId</code>. On <code>allowRequest(clientId)</code>, refill lazily: <code>elapsed * refillRatePerNs</code> capped at <code>capacity</code>; if <code>tokens &gt;= 1.0</code>, decrement <code>1.0</code> and return <code>true</code>.</li><li><strong>Sliding Window Log (Exact Burst Protection):</strong> Maintain a bounded FIFO queue/deque of accepted request timestamps per client. Evict timestamps <code>&lt;= now - windowNs</code> from the front; if <code>queue.size() &lt; maxRequests</code>, append <code>now</code> and permit.</li><li><strong>Concurrency Safety:</strong> Use a <code>ConcurrentHashMap&lt;String, BucketState&gt;</code> and synchronize on the per-client <code>BucketState</code> object (fine-grained per-key locking) rather than a global lock—allowing independent tenants to proceed in parallel without race conditions during read-refill-decrement.</li><li><strong>Live Twist (Credit Rollover / Memory Leak):</strong> Guard inactive keys with TTL cleanup/LRU bounding so one-off client IDs never leak memory indefinitely.</li></ul>',
        followUp:
          'How do you evolve this single-node thread-safe limiter into a distributed multi-node limiter using Redis Lua scripts without race conditions or clock skew bugs?'
      },
      {
        topic: 'System / LLD Design',
        difficulty: 'Hard',
        title: 'Extensible Splitwise Expense-Sharing System with Exact, Percentage, and Debt-Simplification Modes',
        prompt:
          'Build the core object model and service methods for an expense-sharing application supporting Equal, Exact, and Percentage splits, group balances, and an optional "simplify debts" mode that minimizes the number of settlement transactions.',
        whyAsked:
          'Tests SOLID decomposition, floating-point vs. integer paise/cents precision hygiene, and graph-based debt settlement.',
        answerHtml:
          '<p>Represent all monetary values strictly in <strong>integer minor units (cents/paise)</strong> to eliminate floating-point rounding drift.</p><ul><li><strong>Entities &amp; Strategy:</strong> <code>User</code>, <code>Group</code>, <code>Expense</code>, and <code>SplitStrategy</code> (<code>EqualSplit</code>, <code>ExactSplit</code>, <code>PercentSplit</code>). Validate invariants inside each strategy: exact splits sum to total; percentages sum to 100.00%; distribute remainder pennies deterministically (e.g., 1 extra cent to the first <code>total % N</code> participants).</li><li><strong>Ledger Representation:</strong> Maintain net balance sheet <code>netBalance[userId]</code> (or pairwise matrix <code>owed[u][v]</code>).</li><li><strong>Debt Simplification Algorithm:</strong> Compute each user\'s net balance (<code>totalPaid - totalOwed</code>). Separate non-zero creditors (<code>&gt; 0</code>) and debtors (<code>&lt; 0</code>). Greedily match the largest creditor with the largest debtor (two heaps) for an efficient <code>O(U log U)</code> settlement yielding at most <code>U - 1</code> transactions (noting exact minimum transaction count is NP-complete via subset-sum partitioning for small <code>U &lt;= 14</code>).</li></ul>',
        followUp:
          'How do you support multi-currency expenses and historical balance audits if a user edits or deletes an old expense?'
      },
      {
        topic: 'System / LLD Design',
        difficulty: 'Medium-Hard',
        title: 'File Tagging and Top-K Collection Analytics Under Concurrent Updates',
        prompt:
          'Design an in-memory service indexing files into collections/tags where each file has a size and belongs to zero or more collections. Support addFile(fileId, size, collections), updateFile(fileId, ...), getTotalSize(), and getTopKCollections(k) ordered by total file size.',
        whyAsked:
          'Classic Atlassian DSA/Code-Design prompt where interviewers escalate from simple maps to real-time updates, deduplication, and concurrency twists.',
        answerHtml:
          '<p>Decouple raw file storage from aggregated collection totals so read queries do not scan all files.</p><ul><li><strong>Data Model:</strong> Maintain <code>files: Map&lt;FileId, FileMeta&gt;</code>, <code>totalUniqueSize</code> (sum of unique files, NOT double-counted across collections!), and <code>collectionSizes: Map&lt;CollectionId, Long&gt;</code>.</li><li><strong>Top-K Maintenance:</strong> For occasional reads, sort/min-heap over <code>collectionSizes</code> in <code>O(C log K)</code>. For read-heavy streams, maintain a balanced <code>TreeSet&lt;CollectionStat&gt;</code> ordered by <code>(-totalSize, collectionId)</code>—removing and re-inserting updated collections in <code>O(log C)</code> per mutation so <code>getTopK(k)</code> runs in <code>O(K)</code>!</li><li><strong>Update &amp; Deduplication Twist:</strong> If <code>addFile</code> is called for an existing <code>fileId</code> or a file lists duplicate collection tags in its input array, deduplicate tags with a <code>Set</code> first and adjust deltas cleanly.</li><li><strong>Concurrent Writes Twist:</strong> Wrap mutations under a <code>ReentrantReadWriteLock</code> or lock-striped command queue; beware that reading <code>totalSize</code> and <code>topK</code> together requires snapshot consistency.</li></ul>',
        followUp:
          'If files can now carry hierarchical parent collections (folder -> subfolder), how do you prevent double-counting sizes across ancestor collections?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'High-Throughput Hit Counter Handling Burst Traffic and Out-of-Order Events',
        prompt:
          'Design a HitCounter tracking hits in the past 5 minutes (300 seconds) with recordHit(timestamp) and getHits(timestamp). First solve for monotonically increasing timestamps with O(1) memory, then explain how to handle 100k hits/sec and out-of-order delayed timestamps.',
        whyAsked:
          'Tests circular-buffer bucketing, memory bounds under traffic spikes, and thread-safe atomic bucket resets.',
        answerHtml:
          '<p>A naive queue grows unboundedly during burst traffic (100k hits/sec = 30M queue nodes in 5 minutes!). Instead, bucket into a fixed-size circular array of 300 slots.</p><ul><li><strong>Fixed Circular Buckets (O(1) Space):</strong> Maintain two arrays of size 300: <code>times[300]</code> and <code>counts[300]</code>. On <code>recordHit(t)</code>, compute <code>idx = t % 300</code>. If <code>times[idx] != t</code>, reset <code>times[idx] = t</code> and <code>counts[idx] = 1</code>; else increment <code>counts[idx]++</code>.</li><li><strong>Querying getHits(t):</strong> Sum <code>counts[i]</code> across all <code>0 &lt;= i &lt; 300</code> where <code>t - times[i] &lt; 300</code>. Both operations are strict <code>O(1)</code> time and <code>O(300)</code> space regardless of QPS!</li><li><strong>Out-of-Order Timestamps Twist:</strong> If late events arrive up to <code>L</code> seconds late (e.g., <code>t &lt; times[idx]</code>), do NOT overwrite a newer bucket! Check <code>if (times[idx] == t)</code> add; <code>else if (t &gt; times[idx])</code> reset; <code>else</code> if within window <code>maxSeenTime - t &lt; 300</code>, store in a small overflow buffer or expand circular window to <code>300 + L</code> slots and only advance slots beyond <code>t</code>.</li></ul>',
        followUp:
          'How do you make recordHit() lock-free or zero-contention across 32 CPU cores?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Minimum Conference Rooms and Dynamic Interval Coalescing for Team Calendars',
        prompt:
          'Given an array of meeting intervals [start, end) where an interval ending at t does NOT conflict with one starting at t, compute the minimum number of conference rooms required. Also support returning the merged busy intervals and finding the earliest free slot of length D across multiple calendars.',
        whyAsked:
          'Evaluates sweep-line event sorting, tie-breaking rules at equal timestamps, and multi-calendar free-slot extraction.',
        answerHtml:
          '<p>Use event-sweep sorting (or min-heap of active end times) with careful boundary tie-breaking.</p><ul><li><strong>Sweep-Line Counting:</strong> Separate starts and ends (or emit <code>(start, +1)</code> and <code>(end, -1)</code> events). When sorting events with identical timestamps, <strong>process <code>-1</code> (meeting end) BEFORE <code>+1</code> (meeting start)</strong> so back-to-back meetings reuse the same room cleanly. Track peak active count. Time: <code>O(N log N)</code>.</li><li><strong>Earliest Free Slot Across Calendars:</strong> Flatten all participants\' busy intervals, sort by <code>start</code>, merge overlapping intervals (<code>curr.end = max(curr.end, next.end)</code> whenever <code>next.start &lt;= curr.end</code>), then scan adjacent merged blocks: the first gap where <code>merged[i+1].start - merged[i].end &gt;= D</code> yields the earliest slot <code>[merged[i].end, merged[i].end + D]</code>.</li><li><strong>Gotcha:</strong> Clamp merged blocks to working-hours bounds <code>[workStart, workEnd]</code> before checking gaps.</li></ul>',
        followUp:
          'How do you answer K dynamic "can we book [s, e)?" queries online without re-sorting all existing intervals on every check?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Inferring Custom Character Ordering (Alien Dictionary) with Invalid Prefix Detection',
        prompt:
          'Given a list of words sorted lexicographically according to an unknown alphabet order, derive a valid character ordering string. Return empty string if the input violates lexicographical validity (including prefix traps or cyclic dependencies).',
        whyAsked:
          'Atlassian tests topological sort edge cases carefully—candidates frequently miss the prefix trap ("abc" before "ab") and duplicate edge inflation.',
        answerHtml:
          '<p>Extract pairwise ordering constraints from adjacent words and run Kahn\'s BFS topological sort with strict validity guards.</p><ul><li><strong>Step 1 — Initialize All Unique Characters:</strong> Every character present anywhere in <code>words</code> must enter the graph with <code>indegree = 0</code>, even isolated characters that never participate in a mismatch.</li><li><strong>Step 2 — Pairwise Edge Extraction:</strong> Compare adjacent words <code>w1 = words[i]</code> and <code>w2 = words[i+1]</code> up to <code>min(len(w1), len(w2))</code>. At the first mismatch index <code>j</code>, add directed edge <code>w1[j] -&gt; w2[j]</code> (using an adjacency <code>Set</code> to avoid duplicate edges inflating <code>indegree</code>!) and break.</li><li><strong>Step 3 — Prefix Trap Check:</strong> If no mismatch is found within the shared prefix and <code>w1.length &gt; w2.length</code> (e.g., <code>"abc"</code> before <code>"ab"</code>), no valid ordering can exist—return <code>""</code> immediately!</li><li><strong>Step 4 — Kahn\'s BFS:</strong> Pop <code>indegree == 0</code> nodes; if final output length <code>&lt; totalUniqueChars</code>, a cycle exists—return <code>""</code>. Complexity: <code>O(totalChars + V + E)</code>.</li></ul>',
        followUp:
          'What if the interviewer asks for the lexicographically smallest valid ordering in standard ASCII when multiple topological orders exist?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Top-K Frequent Entities with Deterministic Tie-Breaking and Time Decay',
        prompt:
          'Given a stream of issue keys or search terms, return the top K most frequent keys, breaking frequency ties alphabetically (or by most recent occurrence). Implement the optimal O(N) bucket-sort solution and compare it against an O(N log K) min-heap.',
        whyAsked:
          'Checks algorithmic trade-offs between hash + min-heap vs. bucket sort, and attention to comparator tie-breaking.',
        answerHtml:
          '<p>Compare asymptotic complexity and memory footprint across both approaches cleanly.</p><ul><li><strong>Min-Heap Approach (O(N log K)):</strong> Count frequencies in a hash map, then push entries into a size-<code>K</code> min-heap ordered by <code>(freq ASC, key DESC)</code> so the smallest frequency (and lexicographically largest key on ties!) sits at the root and gets evicted when <code>heap.size() &gt; K</code>. Finally pop into a list and reverse. Best when <code>K &lt;&lt; U</code> (unique items).</li><li><strong>Bucket Sort Approach (O(N) Time):</strong> Create buckets indexed <code>1..N</code> storing keys of frequency <code>f</code>. Walk buckets from <code>N</code> down to <code>1</code>, sorting within a bucket only if ties occur near cutoff <code>K</code>. Avoids <code>log K</code> heap overhead when <code>K</code> is large.</li><li><strong>Time-Decay Extension:</strong> Track exponentially decayed score <code>score = score * exp(-lambda * (now - lastUpdated)) + 1</code> lazily on each update and query, avoiding periodic background sweeps.</li></ul>',
        followUp:
          'If memory is constrained to 10 MB while processing 1 billion distinct search keys, how does a Count-Min Sketch + Heavy-Hitter Heap approximate Top-K?'
      },
      {
        topic: 'System / LLD Design',
        difficulty: 'Medium-Hard',
        title: 'Jira-Lite Workflow State Machine with Role-Based Transition Guards and Audit History',
        prompt:
          'Design an extensible issue workflow engine (like Jira) supporting custom statuses (TODO, IN_PROGRESS, CODE_REVIEW, DONE), role-gated transitions (e.g., only Reviewer can transition CODE_REVIEW -> DONE), pre/post-transition validators, and an immutable audit trail.',
        whyAsked:
          'Directly mirrors Atlassian product domain modeling—evaluating State/Graph modeling, Guard predicates, and clean separation of configuration vs. runtime instances.',
        answerHtml:
          '<p>Separate the immutable <code>WorkflowDefinition</code> template (shared across thousands of issues) from lightweight per-issue state and audit records.</p><ul><li><strong>Workflow Graph Model:</strong> A <code>WorkflowDefinition</code> maps <code>Status -&gt; List&lt;TransitionRule&gt;</code>, where each <code>TransitionRule</code> specifies <code>targetStatus</code>, <code>List&lt;TransitionGuard&gt;</code> (e.g., <code>RoleGuard</code>, <code>RequiredFieldsGuard</code>), and <code>List&lt;PostAction&gt;</code> (e.g., notify watcher, set resolution timestamp).</li><li><strong>Execution Flow:</strong> Calling <code>issue.transition(targetStatus, actor, context)</code> looks up the matching rule from <code>issue.currentStatus</code>. Validate all guards atomically before mutating <code>issue.currentStatus</code>, append an immutable <code>AuditEntry(from, to, actorId, timestamp)</code>, and execute post-actions.</li><li><strong>Extensibility &amp; Safety:</strong> Because guards implement a clean interface, teams can register custom rules per project without editing core engine code. Check optimistic version numbers on <code>Issue</code> to prevent two simultaneous transitions from corrupting state.</li></ul>',
        followUp:
          'How do you safely migrate 50,000 active issues when a project admin deletes or renames a status in the workflow configuration?'
      },
      {
        topic: 'Code Craft & Testing',
        difficulty: 'Medium-Hard',
        title: 'Writing Deterministic Unit Tests for Time-Dependent and Concurrent Services',
        prompt:
          'In Atlassian Code Design rounds, candidates are expected to write runnable unit tests verifying their LLD implementation. How do you design your classes so time-window algorithms (rate limiters, caches, schedulers) and multi-threaded paths are tested deterministically in milliseconds without Thread.sleep?',
        whyAsked:
          'Atlassian interviewers explicitly penalize flaky Thread.sleep() tests or untested code; dependency injection of clocks and executors is a strong hire signal.',
        answerHtml:
          '<p>Eliminate hidden global dependencies like <code>System.currentTimeMillis()</code> or <code>Instant.now()</code> by injecting abstractions through constructors.</p><ul><li><strong>Clock Injection:</strong> Inject a <code>Clock</code> (or <code>LongSupplier nanoTimeSource</code>) into constructors, defaulting to system monotonic clock in production and a <code>FakeMutableClock</code> in tests. Tests can advance time cleanly by exact milliseconds (<code>clock.advanceMillis(59999)</code> vs. <code>clock.advanceMillis(1)</code>) to assert exact boundary rollover in 0 ms!</li><li><strong>Concurrency Verification Without Sleeps:</strong> Use <code>CountDownLatch</code> (start gate + completion gate) across an <code>ExecutorService</code> of 16–32 threads so all workers fire <code>allowRequest()</code> simultaneously and assert exact total permitted counts under contention.</li><li><strong>Test Pyramid Coverage:</strong> Structure tests covering: (1) happy-path quota exhaustion, (2) exact window boundary reset, (3) zero/negative/invalid config validation exceptions, and (4) concurrent multi-tenant isolation.</li></ul>',
        followUp:
          'Why should rate limiters rely on monotonic clocks (System.nanoTime / CLOCK_MONOTONIC) rather than wall-clock timestamps (System.currentTimeMillis)?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'Optimistic Locking vs. Pessimistic Row Locks in Collaborative Issue Editing',
        prompt:
          'When two Jira users edit the same issue description or sprint board rank concurrently, compare pessimistic locking (SELECT FOR UPDATE) against optimistic concurrency control (version / ETag checks). Which should you choose for web APIs and why?',
        whyAsked:
          'Tests practical concurrency control in SaaS backends where human think-time makes long database locks disastrous.',
        answerHtml:
          '<p>Human-facing web workflows must almost never hold pessimistic database locks across HTTP think-time; <strong>optimistic locking</strong> is the standard choice.</p><ul><li><strong>Why Pessimistic Locks Fail Here:</strong> Acquiring <code>SELECT ... FOR UPDATE</code> when a user opens an edit modal blocks other writers—or deadlocks connections—until the user clicks Save (or closes their laptop without releasing!).</li><li><strong>Optimistic Concurrency Control (OCC):</strong> Add an integer <code>version</code> column to <code>Issues</code>. Client fetches <code>version = 7</code> and sends it back on <code>PATCH</code>. Server executes <code>UPDATE Issues SET ..., version = version + 1 WHERE id = ? AND version = 7</code>.</li><li><strong>Conflict Handling:</strong> If <code>rowsAffected == 0</code>, return <code>409 Conflict</code> with the latest server payload so the UI merges non-overlapping fields (e.g., labels vs. description) or prompts the user cleanly.</li><li><strong>When Pessimistic Wins:</strong> Very short internal transactional sections (such as ledger balance transfers or sequence allocation) with high contention where retry storms would waste CPU.</li></ul>',
        followUp:
          'How do you implement conflict-free sprint backlog reordering (fractional indexing / LexoRank) so moving Issue A rarely collides with moving Issue B?'
      },
      {
        topic: 'Behavioral & Atlassian Values',
        difficulty: 'Medium-Hard',
        title: '"Don\'t #@!% the Customer" & "Open Company, No Bullshit" — Owning a Breaking API Regression',
        prompt:
          'Walk me through a time you shipped a change—or discovered a flaw—that degraded user trust or broke a downstream contract. How did you communicate transparently with stakeholders and protect customers first?',
        whyAsked:
          'Atlassian dedicates an entire 45-minute Values interview specifically evaluating alignment with their 5 explicit company values.',
        answerHtml:
          '<p>Show radical transparency, immediate customer-first rollback over ego defense, and blameless post-mortem rigor.</p><ul><li><strong>Customer-First Mitigation:</strong> Explain how you prioritized rolling back or feature-flagging the broken endpoint within minutes rather than spending hours trying to hotfix forward while customers stayed impacted.</li><li><strong>Open Communication:</strong> Share how you wrote a candid status/incident update detailing exact blast radius, timeline, and workaround—avoiding vague euphemisms ("Open company, no bullshit").</li><li><strong>Blameless Prevention:</strong> Describe the systemic gap closed afterward (e.g., contract schema tests in CI and canary error-budget rollbacks) rather than blaming a teammate or QA.</li></ul>',
        followUp:
          'Describe a time when being candid ("No bullshit") felt uncomfortable with a senior stakeholder—how did you deliver tough feedback constructively?'
      },
      {
        topic: 'Behavioral & Atlassian Values',
        difficulty: 'Medium',
        title: '"Play, as a Team" & "Build with Heart and Balance" — Sustaining Delivery Without Burnout',
        prompt:
          'Tell me about a time your team faced crunch pressure or growing technical friction that risked burnout or silos. How did you foster cross-team collaboration and establish sustainable engineering practices?',
        whyAsked:
          'Checks whether candidates build healthy team habits and unblock peers rather than operating as isolated lone heroes.',
        answerHtml:
          '<p>Highlight shared ownership, knowledge democratization, and sustainable pacing.</p><ul><li><strong>Diagnosing the Bottleneck:</strong> Identify where single-person knowledge silos or flaky manual deployments forced repeated late-night firefighting.</li><li><strong>Team-First Action:</strong> Pair-programmed runbooks, automated repetitive release checks, and redistributed on-call/review loads evenly across teammates ("Play, as a team").</li><li><strong>Sustainable Balance:</strong> Negotiated realistic sprint commitments based on observed velocity rather than unsustainable heroics ("Build with heart and balance"), resulting in higher predictable throughput and zero missed milestones.</li></ul>',
        followUp:
          'How do you respond when a teammate regularly works late nights out of perfectionism and misses asking for help?'
      }
    ],
    experiences: [
      {
        trackLabel: 'Off-Campus P30 / Associate Software Engineer (Jira Platform)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Opened with a 90-minute HackerRank OA of three medium-hard problems. The virtual loop featured three distinct pillars: a DSA interview with mid-stream constraint twists, a live Code Design / Machine Coding round requiring clean compiling OOP + unit tests in an IDE, and a dedicated Atlassian Values interview.',
        rounds: [
          {
            name: 'HackerRank Online Assessment',
            duration: '90 mins',
            summary:
              'Three coding problems emphasizing intervals, string parsing, and graph traversal; full test pass required for shortlist.',
            actualQuestions: [
              'Merge overlapping sprint intervals and locate earliest free team slot.',
              'Topological sort character precedence with cycle & prefix detection.'
            ]
          },
          {
            name: 'Technical Round 1 — DSA with Live Twists',
            duration: '60 mins',
            summary:
              'Solved file-collection top-K analytics; halfway through, interviewer added duplicate collection tags and concurrent write requirements.',
            actualQuestions: [
              'Track total unique file size and top-K collections dynamically.',
              'Twist: Support duplicate collection names, updates, and concurrent readers.'
            ]
          },
          {
            name: 'Technical Round 2 — Code Design (Machine Coding)',
            duration: '60 mins',
            summary:
              'Screen-shared local IDE to build a Rate Limiter with Token Bucket & Sliding Window strategies, injected FakeClock, and JUnit tests.',
            actualQuestions: [
              'Build a thread-safe per-client Rate Limiter with unit tests.',
              'Extend to support burst credit rollover across quiet windows.'
            ]
          },
          {
            name: 'Values & Management Interview',
            duration: '45 mins',
            summary:
              'Explicitly evaluated against the 5 Atlassian Values using past internship/project conflict and customer-impact stories.',
            actualQuestions: [
              'Tell me about a time you prioritized customer trust over convenience or speed.',
              'Describe a time you gave candid feedback to a teammate.'
            ]
          }
        ],
        takeaways: [
          'Set up your local IDE template (language + unit test runner like JUnit/pytest/Jest) before the Code Design round so you spend zero minutes fighting imports.',
          'Inject a Clock abstraction into any time-based LLD—writing deterministic unit tests without Thread.sleep() hugely impresses Atlassian reviewers.',
          'Prepare one specific, authentic story mapped to each of the 5 Atlassian Values; the Values round has independent veto power.'
        ]
      },
      {
        trackLabel: 'On-Campus SDE-1 (Confluence Collaboration Track)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared HackerRank OA and DSA Round 1 strongly, but missed the bar in Code Design when floating-point rounding bugs appeared in Splitwise percentage splits and unit tests were skipped due to time running out.',
        rounds: [
          {
            name: 'HackerRank OA',
            duration: '90 mins',
            summary:
              'Solved 2.5/3 tasks (hit counter, top-K frequent words, and partial DP).',
            actualQuestions: [
              'High-throughput HitCounter over 5-minute window.',
              'Top-K frequent terms with lexicographical tie-break.'
            ]
          },
          {
            name: 'DSA Round',
            duration: '60 mins',
            summary:
              'Solved Meeting Rooms II cleanly and walked through Alien Dictionary prefix edge case.',
            actualQuestions: [
              'Minimum conference rooms required for schedule.',
              'Derive unknown alphabet ordering from sorted dictionary.'
            ]
          },
          {
            name: 'Code Design Round (Rejection Trigger)',
            duration: '60 mins',
            summary:
              'Implemented Splitwise using float doubles (causing $100/3 = $99.99 drift), tightly coupled validation inside one service class, and wrote zero runnable tests before time expired.',
            actualQuestions: [
              'Implement Splitwise supporting equal, exact, and percent splits plus debt simplification.'
            ]
          }
        ],
        takeaways: [
          'Never use floating-point types for money in machine coding—always store integer cents/paise and handle remainder distribution explicitly.',
          'Time-box Code Design cleanly: spend 10 mins aligning interfaces, 30 mins coding core logic, and reserve the last 15 mins strictly for runnable unit tests + edge cases.',
          'Start with clean Strategy interfaces rather than giant if/else blocks inside a single monolithic manager.'
        ]
      },
      {
        trackLabel: 'Summer Intern to Full-Time P30 Conversion (Cloud Reliability)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Challenge / Fast-Track',
        difficulty: 'Medium-Hard',
        verdict: 'PPO Converted',
        overview:
          'Selected into the summer internship after clearing a HackerRank OA and pairing screen, then spent 8 weeks building observability alerts and workflow state validations. Conversion evaluated PR hygiene, team collaboration rituals, and a final Code Design & Values calibration.',
        rounds: [
          {
            name: 'Intern Entry Assessment & Pairing Screen',
            duration: '90 mins + 45 mins',
            summary:
              'Passed three HackerRank DSA problems and a live coding screen emphasizing clean modular interfaces and edge-case tests.',
            actualQuestions: [
              'Merge overlapping sprint intervals and identify earliest shared availability.',
              'Implement a thread-safe sliding-window HitCounter.'
            ]
          },
          {
            name: 'Internship Project & Demo Review',
            duration: '8 Weeks',
            summary:
              'Delivered an asynchronous webhook retry dead-letter processor with thorough integration tests and clean README/runbook.',
            actualQuestions: [
              'Explain how your webhook processor handles duplicate deliveries and optimistic locking conflicts.'
            ]
          },
          {
            name: 'Conversion Design & Values Calibration',
            duration: '60 mins',
            summary:
              'Built a simplified Jira workflow state machine with role guards, plus behavioral probes on "Play, as a team" and blameless post-mortems.',
            actualQuestions: [
              'Model extensible workflow transitions with pre-checks and audit trail.',
              'Share an example of helping unblock a struggling peer during a deadline.'
            ]
          }
        ],
        takeaways: [
          'Atlassian deeply values written communication—clear PR descriptions, decision logs, and Confluence-style runbooks elevate intern evaluations.',
          'Practice combining clean Code Craft (SOLID, small functions, tests) with calm narration during live pairing.',
          'Know optimistic vs. pessimistic concurrency tradeoffs thoroughly when discussing Jira/Confluence backends.'
        ]
      }
    ]
  },
  oracle: {
    qa: [
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Hard',
        title: 'B+ Tree Page Splits, Clustered vs. Non-Clustered Index Scans, and Write Amplification',
        prompt:
          'Explain why relational databases implement B+ Trees rather than classic B-Trees or Red-Black trees for disk-backed indexes. Contrast clustered vs. non-clustered index lookups, and explain what happens internally during a leaf-page split when inserting random UUID primary keys.',
        whyAsked:
          'Oracle Server Technology interviews probe storage-engine B+ Tree mechanics relentlessly, especially page fan-out and random UUID fragmentation.',
        answerHtml:
          '<p>B+ Trees maximize fan-out per 8 KB / 16 KB disk page by storing keys only in internal routing nodes and keeping all data/row-pointers in doubly linked leaf pages.</p><ul><li><strong>Why B+ Trees Beat B-Trees:</strong> Removing tuple payloads from internal nodes fits hundreds of keys per page, keeping tree height at 3–4 levels for tens of millions of rows and enabling fast sequential range scans across linked leaf siblings without backtracking up internal nodes.</li><li><strong>Clustered vs. Non-Clustered:</strong> A clustered index physically orders table rows inside the leaf pages of the primary B+ Tree (1 lookup). A secondary (non-clustered) index stores the secondary key plus the primary key / RowID in its leaves—requiring a <strong>double lookup</strong> (secondary tree + clustered tree/heap) unless the query is covered.</li><li><strong>Random UUID Page-Split Penalty:</strong> Monotonic auto-increment IDs append strictly to the rightmost leaf page. Random UUIDv4 keys scatter inserts across cold pages, causing frequent 50/50 <strong>leaf page splits</strong> (leaving ~50% average page fill), dirtying extra buffer-pool pages, and amplifying WAL/redo logging.</li></ul>',
        followUp:
          'How do UUIDv7 (time-ordered) or Oracle reverse-key indexes solve hot-block contention vs. random page-split amplification?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Hard',
        title: 'ACID Isolation Levels, Phantom Reads, and MVCC Snapshot Visibility Rules',
        prompt:
          'Compare Read Committed, Repeatable Read, and Serializable isolation against dirty reads, non-repeatable reads, and phantom anomalies. Explain how MVCC (Multi-Version Concurrency Control) lets readers proceed without blocking writers, and identify the subtle Write Skew anomaly that Snapshot Isolation still permits.',
        whyAsked:
          'Evaluates exact concurrency-control reasoning central to Oracle DB and enterprise transaction processing.',
        answerHtml:
          '<p>MVCC preserves multiple committed row versions tagged with transaction timestamps/SCN so readers reconstruct a consistent snapshot without acquiring shared read locks.</p><ul><li><strong>Anomalies vs. Isolation Levels:</strong><ul><li><code>Read Committed</code>: Prevents dirty reads; sees newly committed data per statement (permits non-repeatable reads and phantoms).</li><li><code>Repeatable Read / Snapshot</code>: Holds a consistent transaction-start snapshot so repeated reads match; prevents dirty and non-repeatable reads (and phantoms under MVCC snapshot reads, whereas locking Repeatable Read uses gap/next-key locks).</li><li><code>Serializable</code>: Guarantees equivalence to a strict serial schedule.</li></ul></li><li><strong>Write Skew Under Snapshot Isolation:</strong> Suppose two doctors are on call and a constraint requires at least 1 doctor. Both transactions start simultaneously, read <code>count = 2</code> from their snapshot, and update <em>disjoint</em> rows (Doctor A sets <code>on_call = false</code>; Doctor B sets <code>on_call = false</code>). Neither triggers a write-write lock conflict, yet committing both leaves 0 doctors!</li><li><strong>Mitigation:</strong> Serializable Snapshot Isolation (SSI) tracking rw-antidependency cycles, or explicit <code>SELECT ... FOR UPDATE</code> / materialized lock rows.</li></ul>',
        followUp:
          'How does Oracle Undo Tablespace implement consistent-read rollback segments differently from PostgreSQL dead-tuple vacuuming?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Complex Multi-Table SQL Analytical Queries — Correlated Subqueries vs. Window Functions',
        prompt:
          'Given tables <code>Employees(emp_id, dept_id, salary, hire_date)</code> and <code>Departments(dept_id, name)</code>, write SQL to find the top 2 highest-paid employees per department (handling salary ties fairly) and also compute each employee\'s salary delta compared to their department\'s running hire-date average.',
        whyAsked:
          'Oracle AppDev and Server Tech rounds test fluent analytical SQL (DENSE_RANK, window frames, outer joins) over naive correlated subqueries.',
        answerHtml:
          '<p>Use Common Table Expressions (CTEs) paired with SQL Window Functions to compute rankings and partition aggregates in a single table pass.</p><pre><code>WITH ranked AS (\n  SELECT e.emp_id, d.name AS dept_name, e.salary,\n         DENSE_RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS rnk,\n         e.salary - AVG(e.salary) OVER (\n           PARTITION BY e.dept_id ORDER BY e.hire_date\n           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n         ) AS running_delta\n  FROM Employees e\n  LEFT JOIN Departments d ON e.dept_id = d.dept_id\n)\nSELECT emp_id, dept_name, salary, running_delta\nFROM ranked\nWHERE rnk &lt;= 2;</code></pre><ul><li><strong>Why Window Functions Beat Correlated Subqueries:</strong> A correlated subquery like <code>WHERE 2 &gt; (SELECT COUNT(DISTINCT salary) ...)</code> can degrade to <code>O(N^2)</code> per partition without smart optimizer decorrelation, whereas <code>DENSE_RANK()</code> executes in one partition-sort pass.</li><li><strong>Gotcha:</strong> Distinguish <code>ROW_NUMBER()</code> (arbitrary tie cut), <code>RANK()</code> (skips numbers on ties), and <code>DENSE_RANK()</code> (includes tied salaries cleanly without gaps). Also distinguish <code>ROWS BETWEEN</code> vs. default <code>RANGE BETWEEN</code> when duplicate <code>hire_date</code> values exist!</li></ul>',
        followUp:
          'Why can filtering directly inside a WHERE clause on a LEFT JOINed right-table column silently convert your LEFT JOIN into an INNER JOIN?'
      },
      {
        topic: 'Core CS & OS Internals',
        difficulty: 'Medium-Hard',
        title: 'Demand Paging, Page Fault Service Cost, and Deadlock Avoidance vs. Prevention',
        prompt:
          'Compute the effective memory access time (EMAT) if RAM access is 100 ns, page-fault service time is 8 ms, and page-fault probability is p—showing why p must stay tiny. Then contrast Deadlock Prevention (breaking Coffman conditions) against Banker\'s Deadlock Avoidance algorithm.',
        whyAsked:
          'Oracle OA and Server Tech rounds verify quantitative OS performance intuition alongside formal deadlock theory.',
        answerHtml:
          '<p>Even a 0.001% page-fault rate slows memory by orders of magnitude because disk/SSD I/O is ~80,000x slower than DRAM.</p><ul><li><strong>EMAT Calculation:</strong> <code>EMAT = (1 - p) * 100 ns + p * 8,000,000 ns</code>. For slowdown &lt;= 10% (<code>EMAT &lt;= 110 ns</code>), we need <code>p * 7,999,900 &lt;= 10</code>, meaning <code>p &lt;= 1.25 * 10^-6</code> (less than ~1 fault per 800,000 memory accesses!).</li><li><strong>Deadlock Prevention:</strong> Negates one of the four Coffman conditions structurally at design time—most commonly breaking <strong>Circular Wait</strong> by imposing a strict global lock acquisition ordering (<code>lock(A)</code> always before <code>lock(B)</code>) or breaking <strong>Hold-and-Wait</strong> via atomic all-or-nothing lock acquisition.</li><li><strong>Deadlock Avoidance (Banker\'s Algorithm):</strong> Dynamically tracks <code>Max</code>, <code>Allocated</code>, and <code>Need</code> matrices per process and grants a resource request only if simulating completion leaves a <strong>safe sequence</strong>. Requires knowing maximum future resource demands upfront, making it rare in general-purpose kernels compared to strict lock ordering + runtime wait-for-graph cycle detection.</li></ul>',
        followUp:
          'How does an RDBMS like Oracle detect and resolve row-lock deadlocks at runtime rather than preventing them statically?'
      },
      {
        topic: 'Core CS & Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Mutex Ownership vs. Counting Semaphores, Priority Inversion, and Condition Variables',
        prompt:
          'Explain the semantic difference between a Mutex and a Binary Semaphore—especially regarding thread ownership and priority inheritance. Show why condition variable waits MUST always sit inside a <code>while</code> loop rather than an <code>if</code> statement.',
        whyAsked:
          'Checks deep concurrency fundamentals beyond superficial "mutex = 1, semaphore = N" trivia.',
        answerHtml:
          '<p>A mutex enforces strict <strong>thread ownership</strong> (only the locking thread may unlock it), whereas a semaphore is a signaling primitive whose <code>post/V</code> can be invoked by any thread or ISR.</p><ul><li><strong>Ownership &amp; Priority Inversion:</strong> Because the OS knows which thread owns a mutex, kernels can apply <strong>Priority Inheritance</strong>: if a high-priority thread blocks on a mutex held by a low-priority thread (while a medium-priority thread preempts the low-priority one), the mutex owner temporarily inherits high priority to exit the critical section fast. Binary semaphores lack an owner record, making priority inheritance impossible.</li><li><strong>Why Condition Variables Require a <code>while</code> Loop:</strong><ul><li><strong>Spurious Wakeups:</strong> POSIX/JVM threads may wake from <code>cond_wait()</code> without an explicit signal.</li><li><strong>Stolen Predicate (Mesa Semantics):</strong> Between <code>signal()</code> waking Thread B and Thread B reacquiring the mutex, Thread C can barge in, acquire the mutex, and consume the resource—leaving the condition false again when B resumes. Re-checking inside <code>while (!predicate)</code> prevents invariant corruption.</li></ul></li></ul>',
        followUp:
          'Describe the classic Producer-Consumer bounded buffer using one mutex and two condition variables (notFull, notEmpty), and explain when signal() vs. broadcast() is required.'
      },
      {
        topic: 'Core CS & Language Internals',
        difficulty: 'Medium-Hard',
        title: 'C++ RAII Exception Safety vs. JVM Garbage Collection Roots and Escape Analysis',
        prompt:
          'Contrast deterministic C++ RAII resource management (smart pointers and exception-safe destructors) with Java JVM automatic garbage collection. Explain GC Roots, Generational Weak Hypothesis, and how JIT Escape Analysis allocates short-lived objects on the stack.',
        whyAsked:
          'Oracle hires heavily across both C/C++ core systems (DB/OCI) and enterprise Java (JVM/Fusion)—candidates must understand runtime memory lifetimes.',
        answerHtml:
          '<p>C++ ties resource lifetime deterministically to lexical scope via destructors, whereas Java separates object reclamation (heap GC) from non-memory resources (<code>AutoCloseable</code> / <code>try-with-resources</code>).</p><ul><li><strong>C++ RAII &amp; Smart Pointers:</strong> Wrap raw handles in stack objects whose destructors run automatically during normal exit or stack unwinding from exceptions. Prefer <code>std::unique_ptr</code> (zero overhead exclusive ownership) and <code>std::shared_ptr</code> (atomic reference count + control block), breaking cycles with <code>std::weak_ptr</code>. Never throw exceptions out of a destructor during unwinding (calls <code>std::terminate</code>).</li><li><strong>JVM GC &amp; Roots:</strong> Reachability tracing starts from <strong>GC Roots</strong> (active thread stack locals/parameters, static class variables, JNI references, monitor locks). Because most objects die young (Weak Generational Hypothesis), Eden/Survivor minor GCs copy only live survivors—making allocation nearly a pointer bump.</li><li><strong>Escape Analysis:</strong> When the HotSpot C2 JIT proves an object never escapes a method/thread, it applies <strong>scalar replacement</strong> (placing fields directly in CPU registers/stack) and <strong>lock elision</strong>, eliminating heap allocation and GC pressure altogether.</li></ul>',
        followUp:
          'Why can a Java program with zero C++ native code still suffer a fatal OutOfMemoryError memory leak?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Partitioning a String into Maximum Non-Overlapping Label Segments',
        prompt:
          'Given a lowercase string S of length N (up to 10^5), partition S into as many contiguous parts as possible such that each character appears in at most one part. Return the lengths of the parts. Next, adapt the logic when at most K overlapping character exceptions are allowed globally.',
        whyAsked:
          'Directly matches Oracle India technical round string-greedy questions testing interval merging / last-occurrence tracking.',
        answerHtml:
          '<p>Each character spans an implicit interval <code>[firstIndex[c], lastIndex[c]]</code>, turning the problem into merging intervals by greedy right-boundary expansion.</p><ul><li><strong>Greedy Two-Pass O(N) Algorithm:</strong> First pass records <code>lastIdx[c]</code> for every character in <code>S</code> (26-element array). Second pass tracks <code>start = 0</code> and <code>end = 0</code>. At index <code>i</code>, extend <code>end = max(end, lastIdx[S[i]])</code>. Whenever <code>i == end</code>, no character inside <code>[start..end]</code> appears later in <code>S</code>—record segment length <code>end - start + 1</code> and set <code>start = i + 1</code>.</li><li><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(1)</code> space (26-slot array).</li><li><strong>Gotcha:</strong> Do not allocate 26 interval objects and sort them when a single linear pass already processes intervals in sorted start order!</li><li><strong>Allowing K Exceptions Twist:</strong> If splitting before <code>end</code> breaks <code>c</code> across a boundary once, treat cuts greedily via DP over split points where crossing a character span increments cross-count up to budget <code>K</code>.</li></ul>',
        followUp:
          'How do you instead partition S into the MINIMUM number of substrings such that every substring contains NO repeated characters?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Longest Contiguous Subarray with Equal Counts of Zeros and Ones (and K-Balance Generalization)',
        prompt:
          'Given a binary array A of length N (up to 10^5), find the maximum length of a contiguous subarray containing an equal number of 0s and 1s. Extend the technique to find the longest subarray where count(1s) - count(0s) >= 1 (more 1s than 0s).',
        whyAsked:
          'Tests transforming binary balance conditions into prefix sums and earliest-index hash maps vs. monotonic prefix envelopes.',
        answerHtml:
          '<p>Map every <code>0</code> to <code>-1</code> and every <code>1</code> to <code>+1</code> so equal counts correspond to a zero-sum subarray.</p><ul><li><strong>Equal 0s &amp; 1s (O(N)):</strong> Maintain running prefix sum <code>pref</code> and a hash map <code>firstSeen[pref]</code> initialized with <code>firstSeen[0] = -1</code>. At index <code>i</code>, if <code>pref</code> already exists in <code>firstSeen</code>, update <code>best = max(best, i - firstSeen[pref])</code>; otherwise store <code>firstSeen[pref] = i</code> (only store the earliest index!).</li><li><strong>Strictly More 1s Than 0s (<code>pref[j] - pref[i] &gt; 0</code>):</strong> Equality hash maps no longer suffice directly! Either track a monotonic decreasing stack of candidate start prefixes (<code>pref[i]</code>) scanned backward from <code>N</code> down to <code>0</code> in <code>O(N)</code> time, or query a Fenwick tree over shifted prefix coordinates in <code>O(N log N)</code>.</li><li><strong>Gotcha:</strong> Forgetting <code>firstSeen[0] = -1</code> misses valid prefixes starting at index 0.</li></ul>',
        followUp:
          'How do you extend equal-count prefix signatures to 3 distinct symbols (0, 1, 2) having equal counts in a subarray?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'O(1) Randomized Playlist Shuffler Guaranteeing Zero Immediate Repeats',
        prompt:
          'Design a shuffle-play music queue for N songs supporting nextSong() in O(1) time and O(1) extra space (beyond the song array) such that all songs appear uniformly across a cycle without repeating any song within a cooldown window of K songs across cycle boundaries.',
        whyAsked:
          'Oracle frequently asks randomized algorithm design testing Fisher-Yates invariants and boundary-cooldown preservation.',
        answerHtml:
          '<p>Use Fisher-Yates swap-to-back partitioning for uniform O(1) sampling, and isolate the last <code>K</code> recently played songs in an ineligible tail/head zone.</p><ul><li><strong>Basic Cycle (K = 0):</strong> Maintain <code>remaining = N</code>. On <code>nextSong()</code>, pick random <code>idx</code> in <code>[0, remaining - 1]</code>, swap <code>songs[idx]</code> with <code>songs[remaining - 1]</code>, decrement <code>remaining</code>, and return it. When <code>remaining == 0</code>, reset <code>remaining = N</code>.</li><li><strong>Cooldown K Across Cycle Boundaries:</strong> If <code>songs[N - 1]</code> was just played at the end of Cycle 1, resetting <code>remaining = N</code> could immediately pick <code>songs[N - 1]</code> first in Cycle 2! Fix this using a circular cooldown queue of size <code>K</code> (keeping eligible pool size <code>N - K</code>): pick randomly from <code>[0, eligible - 1]</code>, swap the picked song out of the eligible prefix into the end of the eligible zone (or push onto a <code>K</code>-slot cooldown FIFO), and promote the oldest cooled-down song back into the eligible array in <code>O(1)</code>!</li><li><strong>Precondition:</strong> Verify <code>K &lt; N</code>; if <code>K &gt;= N</code>, zero valid choices exist after <code>N</code> plays.</li></ul>',
        followUp:
          'Prove that Fisher-Yates produces every permutation with exact probability 1/N!, and show why naive random-swap i with random(0, N-1) is biased.'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Constructing Minimum-Sum Factor Trees and Bounded-State House Robber DP',
        prompt:
          'Given an integer X > 1, construct a Factor Tree where internal nodes split into two nontrivial divisors a * b = node, minimizing the sum of all nodes in the tree (or counting structurally unique factor trees). Also solve House Robber on a circular neighborhood in O(N) time and O(1) space.',
        whyAsked:
          'Tests recursion + memoization over divisor pairs alongside classic space-optimized DP boundary decoupling.',
        answerHtml:
          '<p>Use memoized divisor decomposition for factor trees and dual linear passes for circular House Robber.</p><ul><li><strong>Minimum-Sum Factor Tree:</strong> Define <code>minSum(x)</code>. Base case: if <code>x</code> is prime, it cannot split further, so <code>minSum(x) = x</code>. Otherwise iterate divisors <code>d</code> from <code>2</code> to <code>sqrt(x)</code>: if <code>x % d == 0</code>, evaluate <code>x + minSum(d) + minSum(x / d)</code> (Wait: splitting a node always adds <code>d + x/d</code> to children sums; choosing the pair with smallest child-subtree sums—often prime-factor pairing—minimizes total sum). Memoize by <code>x</code> so shared factors evaluate once.</li><li><strong>Circular House Robber:</strong> Because house <code>0</code> and house <code>N - 1</code> are adjacent, they cannot both be robbed. Solve two independent <code>O(1)</code>-space linear DP passes: <code>robLinear(0, N - 2)</code> and <code>robLinear(1, N - 1)</code>, returning their maximum (handling <code>N == 1</code> upfront).</li></ul>',
        followUp:
          'What if houses form an arbitrary binary tree (House Robber III) rather than a circle—how do you formulate the two-state tree DP?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Multi-Directional Word Search in a 2D Grid Without Reusing Cells',
        prompt:
          'Given an M x N grid of characters and a dictionary of W target words, return all dictionary words that can be formed by sequentially adjacent (4-directional) cells without reusing the same cell within a single word. Optimize for W = 10,000 words.',
        whyAsked:
          'Tests pruning DFS backtracking with a Trie rather than running W separate grid searches.',
        answerHtml:
          '<p>Build a <strong>Trie</strong> over all dictionary words so a single DFS traversal from each cell matches thousands of shared prefixes simultaneously.</p><ul><li><strong>Trie Construction &amp; Pruning:</strong> Insert all <code>W</code> words into a Trie storing <code>word</code> directly at terminal nodes. When a word is found, append it to results and clear <code>node.word = null</code> to prevent duplicates. Furthermore, prune dead Trie leaf branches upward (tracking child counts) so already-matched words never waste future DFS branches!</li><li><strong>In-Place Visited Marking:</strong> Temporarily replace <code>board[r][c]</code> with <code>\'#\'</code> before recursing into 4 neighbors, then restore the original character on backtrack—saving <code>O(M * N)</code> boolean matrix allocations.</li><li><strong>Complexity:</strong> <code>O(M * N * 4 * 3^(L-1))</code> worst-case where <code>L</code> is max word length, dramatically faster in practice via prefix early-exit and leaf pruning.</li></ul>',
        followUp:
          'How do you reduce search overhead if the dictionary contains words with long shared suffixes rather than prefixes?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Debugging a Production Deadlock in a Legacy Enterprise Service Under Customer SLA Pressure',
        prompt:
          'Describe how you would diagnose and safely resolve an intermittent thread deadlock or connection-pool exhaustion affecting an enterprise customer in production—where blind restarts only buy 2 hours of uptime.',
        whyAsked:
          'Oracle Hiring Managers evaluate systematic incident forensics, minimal-risk hotfixes, and customer SLA discipline.',
        answerHtml:
          '<p>Combine rapid containment with forensic thread/lock capture before restarting the stuck instance.</p><ul><li><strong>Capture Evidence Before Restart:</strong> Never restart blindly first if another healthy replica can take traffic! Capture a thread dump (<code>jstack</code> / <code>gdb thread apply all bt</code>) and active DB lock-wait views (<code>V$LOCK</code> / <code>pg_locks</code>) before cycling the hung node.</li><li><strong>Identify Coffman Cycle:</strong> Inspect thread states (<code>BLOCKED</code> waiting on monitor X while holding monitor Y) to expose the exact inverted lock acquisition order.</li><li><strong>Safe Fix &amp; Rollout:</strong> Enforce a canonical global lock-acquisition order (or <code>tryLock</code> with timeout + jittered retry), deploy via canary with connection-pool wait-time alarms, and document the root-cause analysis clearly for the account team.</li></ul>',
        followUp:
          'How do you prove in CI that two subsystems can no longer acquire locks in conflicting orders?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Member of Technical Staff (Server Technology — OCI/DB)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Cleared Oracle\'s strict non-backtracking proctored OA featuring Quant, CS Core MCQs, and tree-output tracing. Three technical rounds drilled heavily into B+ Tree splits, MVCC isolation anomalies, C++ smart pointers/virtual destructors, and clean O(1)/O(N) algorithmic coding.',
        rounds: [
          {
            name: 'Proctored Non-Backtracking OA',
            duration: '105 mins',
            summary:
              'Timed subsections with zero return navigation: quantitative puzzles, AVL/BST recursion output tracing, OS/DBMS MCQs, and SQL joins.',
            actualQuestions: [
              'Trace recursive tree traversal output and pointer swaps.',
              'Identify BCNF violations and page-fault EMAT calculations.'
            ]
          },
          {
            name: 'Technical Round 1 — Core DBMS & OS Internals',
            duration: '60 mins',
            summary:
              'Whiteboarded B+ Tree split mechanics, MVCC Write Skew counterexamples, and wrote a multi-table window-function SQL query.',
            actualQuestions: [
              'Why do random UUID primary keys degrade B+ Tree throughput?',
              'Demonstrate Write Skew under Snapshot Isolation and fix it.',
              'Top-2 salaries per department using DENSE_RANK.'
            ]
          },
          {
            name: 'Technical Round 2 — DSA & Concurrency',
            duration: '60 mins',
            summary:
              'Solved partition labels, O(1) playlist shuffler with cooldown, and explained mutex ownership vs. semaphores.',
            actualQuestions: [
              'Partition string into maximum segments with disjoint characters.',
              'Design an O(1) playlist shuffler guaranteeing K-song non-repeat.',
              'Why must condition variable waits sit inside a while loop?'
            ]
          },
          {
            name: 'Hiring Manager / Architect Round',
            duration: '45 mins',
            summary:
              'Walked through internship C++ memory safety, RAII vs. JVM GC, and solved the Pirates & Gold logic puzzle.',
            actualQuestions: [
              'Explain unique_ptr vs. shared_ptr control block overhead and weak_ptr cycle breaking.',
              'Longest contiguous subarray with equal 0s and 1s.'
            ]
          }
        ],
        takeaways: [
          'For Oracle Server Technology, DBMS internals (B+ Trees, MVCC, isolation levels, SQL window functions) carry equal weight to DSA.',
          'Practice Oracle non-backtracking OA pacing—never spend 4 minutes stuck on one tricky code-output trace.',
          'Prepare concrete explanations of C++ RAII/destructors or Java GC roots matching the primary language on your resume.'
        ]
      },
      {
        trackLabel: 'On-Campus Applications Engineer (Oracle Fusion AppDev)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium',
        verdict: 'PPO Converted',
        overview:
          'Cleared Oracle\'s campus proctored OA and internship screen before joining the Fusion AppDev team for 8 weeks. Converted to full-time Applications Engineer after demonstrating SQL query tuning, Java debugging, and passing a final DSA + schema conversion loop.',
        rounds: [
          {
            name: 'Proctored Campus OA & Intern Screen',
            duration: '105 mins + 45 mins',
            summary:
              'Completed non-backtracking CS/SQL/Quant subsections and solved linked-list addition and OOP modeling in the intern interview.',
            actualQuestions: [
              'Add two numbers represented by linked lists without reversing inputs.',
              'Write a SQL query identifying departments with above-average attrition.'
            ]
          },
          {
            name: 'Internship Project Evaluation',
            duration: '8 Weeks',
            summary:
              'Optimized a slow multi-join reporting endpoint by replacing correlated subqueries with indexed CTEs and window functions.',
            actualQuestions: [
              'Show how EXPLAIN PLAN changed after adding a composite covering index.'
            ]
          },
          {
            name: 'Conversion Technical & Managerial Loop',
            duration: '60 mins',
            summary:
              'Solved 2D grid word search with Trie pruning, circular House Robber DP, and discussed API backward compatibility.',
            actualQuestions: [
              'Word search across 2D matrix with Trie optimization.',
              'Circular House Robber in O(1) space.'
            ]
          }
        ],
        takeaways: [
          'AppDev loops value practical SQL optimization (replacing N+1 queries and correlated subqueries) as much as LeetCode patterns.',
          'Show crisp debugging stories with before/after query-plan metrics during project deep dives.',
          'Review classic string/DP problems and Java exception/collections internals thoroughly.'
        ]
      },
      {
        trackLabel: 'Off-Campus MTS-1 (Oracle Cloud Infrastructure Storage Loop)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared the proctored OA and Round 1 DSA cleanly, but stumbled in Round 2 OS/concurrency internals and Round 3 storage-engine follow-ups when probed on priority inversion, Write Skew under Snapshot Isolation, and cross-cycle cooldown invariants in O(1) playlist shuffling.',
        rounds: [
          {
            name: 'Proctored Non-Backtracking OA',
            duration: '105 mins',
            summary:
              'Passed timed OS/DBMS/C++ MCQs and recursion output tracing subsections.',
            actualQuestions: [
              'Trace recursive BST pointer transformations and evaluate B+ Tree height bounds.'
            ]
          },
          {
            name: 'Round 1 — DSA & Problem Solving',
            duration: '60 mins',
            summary:
              'Solved longest equal 0/1 subarray and minimum-sum factor tree recursion cleanly.',
            actualQuestions: [
              'Longest contiguous subarray with equal 0s and 1s.',
              'Minimum-sum factor tree decomposition.'
            ]
          },
          {
            name: 'Round 2 — OS, Concurrency & Randomized DSA (Stumble)',
            duration: '60 mins',
            summary:
              'Could not explain priority inheritance on mutexes vs. binary semaphores, misstated why Snapshot Isolation permits Write Skew, and missed the cross-cycle reset boundary in the O(1) playlist shuffler.',
            actualQuestions: [
              'Mutex vs. Binary Semaphore ownership and Priority Inversion.',
              'Playlist shuffler with K-song cooldown across cycle resets.'
            ]
          },
          {
            name: 'Round 3 — HM & Systems Deep Dive',
            duration: '45 mins',
            summary:
              'Walked through storage deadlock triage and C++ RAII resource cleanup, though earlier concurrency gaps sealed the rejection.',
            actualQuestions: [
              'Diagnose an intermittent thread deadlock in an enterprise storage daemon under SLA pressure.'
            ]
          }
        ],
        takeaways: [
          'Always verify boundary transitions on cyclic algorithms (like end-of-cycle -> start-of-next-cycle in playlist shuffling).',
          'Study concurrency primitives at the kernel/scheduler level—priority inversion and spurious wakeups are staple OCI questions.',
          'Trace a concrete 2-transaction timeline table whenever asked to prove isolation anomalies like Write Skew.'
        ]
      }
    ]
  },

  salesforce: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Partitioning a Weighted Tree by Removing One Edge to Minimize Component Sum Difference',
        prompt:
          'Given an undirected tree of N nodes (N <= 10^5) where each node has a positive integer weight W[i] (up to 10^9), find the minimum absolute difference |Sum(Tree1) - Sum(Tree2)| achievable by deleting exactly one edge. Handle 64-bit integer sums cleanly.',
        whyAsked:
          'Directly tests postorder subtree aggregation in a single DFS pass and overflow-safe 64-bit arithmetic, a favorite Salesforce AMTS problem.',
        answerHtml:
          '<p>Removing any edge <code>(u, v)</code> splits the tree into one subtree rooted at child <code>v</code> with sum <code>subSum[v]</code> and the complement with sum <code>totalSum - subSum[v]</code>.</p><ul><li><strong>Two-Pass / Single-Pass DFS:</strong> First compute <code>totalSum</code> across all nodes using <code>long</code> (64-bit) arithmetic. Then run DFS from root <code>0</code>: for each node <code>u</code>, accumulate <code>sub = W[u] + sum(dfs(v))</code> over children <code>v</code>.</li><li><strong>Candidate Evaluation:</strong> For every non-root node <code>u</code> (representing the edge above <code>u</code>), evaluate <code>diff = abs(totalSum - 2 * sub)</code> and minimize <code>bestDiff</code>.</li><li><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(N)</code> stack/adjacency space.</li><li><strong>Gotcha:</strong> What if node weights can be negative, or the graph is actually a binary tree whose edge-cut must also report the product <code>sub * (total - sub) mod (10^9 + 7)</code>? Never take modulo <em>before</em> taking <code>max</code>/<code>min</code>—compare full 64-bit values first and apply modulo only on the final returned answer!</li></ul>',
        followUp:
          'How does the problem change if you must delete TWO edges to split the tree into three components minimizing maxSum - minSum?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Converting a Binary Search Tree In-Place into a Sorted Circular Doubly Linked List',
        prompt:
          'Convert a Binary Search Tree of N nodes in-place into a sorted circular doubly linked list using <code>left</code> as <code>prev</code> and <code>right</code> as <code>next</code>, returning the head (smallest element). Compare recursion stack O(H) vs. iterative Morris-style O(1) space.',
        whyAsked:
          'Checks disciplined pointer re-linking in trees without allocating auxiliary arrays or losing parent-child links mid-traversal.',
        answerHtml:
          '<p>Perform an inorder traversal maintaining persistent <code>first</code> (head) and <code>prev</code> pointers across recursive calls.</p><ul><li><strong>Inorder Relinking:</strong> Helper <code>inorder(node)</code> recurses <code>inorder(node.left)</code>. Then link <code>node</code> with <code>prev</code>: if <code>prev != null</code>, set <code>prev.right = node</code> and <code>node.left = prev</code>; else record <code>first = node</code>. Update <code>prev = node</code> and recurse <code>inorder(node.right)</code>.</li><li><strong>Closing the Circle:</strong> After traversal finishes (guarding <code>root == null</code>!), connect <code>first.left = prev</code> and <code>prev.right = first</code>.</li><li><strong>O(1)-Space Iterative Variant:</strong> Alternatively use iterative Morris Inorder Threading or flatten right-spines cleanly so even deeply skewed trees of 10^5 nodes avoid call-stack overflow.</li><li><strong>Gotcha:</strong> In languages without explicit tail/global encapsulation, wrap <code>first</code> and <code>prev</code> in a tiny state object passed by reference rather than static globals (which fail across consecutive test cases!).</li></ul>',
        followUp:
          'How do you perform the inverse operation—converting a sorted doubly linked list back into a height-balanced BST in O(N) time without random-access indexing?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Smallest Positive Integer Unrepresentable by Any Subset Sum of a Sorted Array',
        prompt:
          'Given a sorted array of N positive integers A[0..N-1] (N <= 10^5), find the smallest positive integer that CANNOT be formed as the sum of any subset of elements from A, in O(N) time and O(1) extra space.',
        whyAsked:
          'Tests crisp mathematical induction on prefix reachable intervals—separating candidates who jump to exponential subset DP from those who spot the O(N) invariant.',
        answerHtml:
          '<p>Maintain the invariant that the prefix processed so far can form every integer in <code>[1, reach]</code> where <code>miss = reach + 1</code> is the smallest currently unformable positive integer.</p><ul><li><strong>Inductive Step:</strong> Initialize <code>miss = 1</code> (we can form empty sum 0, so smallest missing positive is 1). Iterate through sorted <code>x</code> in <code>A</code>:<ul><li>If <code>x &lt;= miss</code>: adding <code>x</code> to all existing sums in <code>[0, miss - 1]</code> produces every value in <code>[x, x + miss - 1]</code>. Since <code>x &lt;= miss</code>, there is no gap, so the contiguous reachable range extends to <code>[0, miss + x - 1]</code>—update <code>miss += x</code>!</li><li>If <code>x &gt; miss</code>: since <code>A</code> is sorted, every remaining element is also <code>&gt; miss</code>, so <code>miss</code> can never be formed—break and return <code>miss</code>!</li></ul></li><li><strong>Complexity:</strong> <code>O(N)</code> time (or <code>O(N log N)</code> if unsorted) and <code>O(1)</code> space (use 64-bit <code>long</code> for <code>miss</code>).</li></ul>',
        followUp:
          'What if you are allowed to insert minimal new coins into A so every integer in [1, Target] becomes formable (Patching Array)?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Largest All-Ones Square Submatrix via Space-Optimized Dynamic Programming',
        prompt:
          'Given an M x N binary matrix filled with \'0\' and \'1\', compute the area of the largest square containing only \'1\'s. Implement it using only O(min(M, N)) auxiliary space, and explain how to reconstruct the top-left coordinate as well.',
        whyAsked:
          'Salesforce frequently tests 2D-to-1D DP space reduction and ensuring the previous diagonal entry <code>dp[i-1][j-1]</code> isn\'t overwritten prematurely.',
        answerHtml:
          '<p>Define <code>dp[i][j]</code> as the side length of the largest all-1s square whose <strong>bottom-right corner</strong> sits at <code>(i, j)</code>.</p><ul><li><strong>Recurrence:</strong> If <code>mat[i][j] == \'1\'</code>, then <code>dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])</code>; else <code>0</code>.</li><li><strong>O(N) Rolling Space Optimization:</strong> Maintain a single 1D array <code>dp[N]</code> plus one scalar variable <code>prevDiag</code> storing the old <code>dp[j - 1]</code> from the previous row before updating <code>dp[j]</code>:<ul><li>Save <code>temp = dp[j]</code> before overwriting.</li><li>If <code>mat[i][j] == \'1\'</code>: <code>dp[j] = 1 + min(dp[j], dp[j-1], prevDiag)</code> (checking <code>j == 0</code> boundary).</li><li>Else <code>dp[j] = 0</code>; then update <code>prevDiag = temp</code>.</li></ul></li><li><strong>Coordinate Tracking:</strong> Whenever <code>dp[j] &gt; maxSide</code>, record <code>maxSide = dp[j]</code> and bottom-right <code>(i, j)</code>; top-left is <code>(i - maxSide + 1, j - maxSide + 1)</code>. Return <code>maxSide * maxSide</code>.</li></ul>',
        followUp:
          'How do you adapt this if at most ONE \'0\' inside the square is allowed to be flipped to \'1\'?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'K-Way Merge of Sorted Arrays/Streams Using a Bounded Min-Heap',
        prompt:
          'Merge K sorted arrays totaling N elements into a single sorted output without concatenating and re-sorting in O(N log N). Compare the Min-Heap approach (O(N log K)) against pairwise Divide-and-Conquer merging in terms of memory and cache behavior.',
        whyAsked:
          'Tests heap tuple management and practical systems awareness of K-way merge efficiency.',
        answerHtml:
          '<p>Both K-way Min-Heap and pairwise Divide-and-Conquer achieve <code>O(N log K)</code> time, beating naive <code>O(N log N)</code> sorting whenever <code>K &lt;&lt; N</code>.</p><ul><li><strong>Min-Heap Approach:</strong> Push the first element of each non-empty array as <code>(value, arrayIdx, elemIdx)</code> into a min-heap of size at most <code>K</code>. Repeatedly pop the minimum, append to output, and push <code>arrays[arrayIdx][elemIdx + 1]</code> if it exists. Space: <code>O(K)</code> auxiliary heap memory—ideal for streaming iterators where arrays cannot fit in RAM simultaneously.</li><li><strong>Divide-and-Conquer Pairwise Merge:</strong> Merge pairs of arrays bottom-up in <code>log2(K)</code> rounds. Each round touches <code>N</code> items sequentially—offering superior CPU cache prefetching for in-memory contiguous arrays while avoiding per-element heap sift-downs!</li><li><strong>Gotcha:</strong> Guard empty inner arrays cleanly during initial heap seeding.</li></ul>',
        followUp:
          'How do you modify the K-way heap if you only need the smallest range [L, R] that includes at least one number from each of the K lists?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Iterative Preorder and O(1)-Space Morris Traversal Without Stack Overflow',
        prompt:
          'Implement iterative preorder traversal of a binary tree first using an explicit stack, and then using Morris Traversal in O(1) extra space while guaranteeing the input tree is restored completely untouched on completion.',
        whyAsked:
          'Salesforce interviewers probe non-recursive tree traversals to check pointer-threading discipline and invariant restoration.',
        answerHtml:
          '<p>Explicit stacks cost <code>O(H)</code> space; Morris traversal borrows null right-child pointers temporarily as return threads to achieve <code>O(1)</code> space.</p><ul><li><strong>Explicit Stack Preorder:</strong> Push <code>root</code>. While non-empty, pop <code>curr</code>, visit <code>curr.val</code>, push <code>curr.right</code> (if non-null), then push <code>curr.left</code> (so left pops first!).</li><li><strong>Morris Preorder (O(1) Space):</strong> Set <code>curr = root</code>. While <code>curr != null</code>:<ul><li>If <code>curr.left == null</code>: record <code>curr.val</code> and move <code>curr = curr.right</code>.</li><li>Else find the inorder predecessor <code>pred</code> (rightmost node in <code>curr.left</code> stopping before <code>pred.right == curr</code>). If <code>pred.right == null</code>, record <code>curr.val</code> (preorder visit!), create thread <code>pred.right = curr</code>, and move <code>curr = curr.left</code>. If <code>pred.right == curr</code>, break thread <code>pred.right = null</code> (restoring tree) and move <code>curr = curr.right</code>.</li></ul></li><li><strong>Complexity:</strong> Each edge is traversed at most 3 times: <code>O(N)</code> time and <code>O(1)</code> space.</li></ul>',
        followUp:
          'Why is Morris traversal unsafe if two concurrent reader threads traverse the same read-only tree simultaneously?'
      },
      {
        topic: 'System / LLD Design',
        difficulty: 'Medium-Hard',
        title: 'Extensible Snakes & Ladders Game Engine with Pluggable Rules and Replay Log',
        prompt:
          'Design the object-oriented LLD for a configurable Snakes & Ladders (or Ludo) board game engine supporting custom board sizes, multiple dice, special jump tiles (snakes, ladders, boost pads), exact-roll-to-100 vs. bounce-back finish rules, and move history replay.',
        whyAsked:
          'A staple Salesforce Futureforce LLD round checking clean separation of board state, turn rules, and Strategy injection.',
        answerHtml:
          '<p>Separate immutable board configuration from mutable turn state and pluggable rule strategies.</p><ul><li><strong>Core Models:</strong> <code>Board(size, Map&lt;Integer, JumpEntity&gt;)</code> where <code>JumpEntity</code> unifies <code>Snake(start &gt; end)</code> and <code>Ladder(start &lt; end)</code> (plus validation preventing cycles or two jumps starting on the same cell!). <code>DiceStrategy</code> (single die, N-dice sum, extra-turn-on-6), <code>Player</code>, and <code>GameEngine</code>.</li><li><strong>Rule Strategies:</strong> Inject <code>BoundaryRule</code> (<code>EXACT_FINISH</code> vs. <code>BOUNCE_BACK</code>) and <code>WinCondition</code> (first finisher vs. continue until N-1 players finish).</li><li><strong>Turn Execution &amp; Replay:</strong> Each <code>playNextTurn()</code> rolls dice, computes candidate position, resolves chained jumps (with cycle guard), updates player position, and appends an immutable <code>MoveEvent(playerId, roll, fromPos, toPos)</code> to an event log so the entire match can be replayed deterministically.</li></ul>',
        followUp:
          'How do you detect during board setup if a sequence of snakes and ladders forms an infinite loop?'
      },
      {
        topic: 'System Design',
        difficulty: 'Hard',
        title: 'Multi-Region Real-Time Messaging Service (WebSockets, Presence Fan-Out, and History Partitioning)',
        prompt:
          'Design a scaled 1-to-1 and group messaging platform (WhatsApp/Slack-style) supporting 100M DAU, low-latency online delivery, offline push fallback, read receipts, and ordered chat history across regions.',
        whyAsked:
          'Salesforce Managerial/Architecture rounds test practical HLD fundamentals: stateful gateway connection routing, message ID ordering, and fan-out tradeoffs.',
        answerHtml:
          '<p>Separate stateless API routing from stateful WebSocket gateway servers backed by a fast session-directory lookup and partitioned append-only message storage.</p><ul><li><strong>Connection &amp; Routing:</strong> Clients hold persistent WebSockets (falling back to long-polling) to regional <strong>Chat Gateways</strong>. Each Gateway registers <code>userId -&gt; gatewayNodeId</code> in a fast distributed key-value store (Redis Cluster) with heartbeats.</li><li><strong>Delivery Flow:</strong> Sender pushes message via Gateway -&gt; Chat Service assigns a monotonically sortable <code>messageId</code> (Snowflake / per-conversation sequence) -&gt; persists to storage -&gt; looks up recipient\'s Gateway (or fans out via pub/sub for groups up to ~500 members) -&gt; pushes over WebSocket, or routes to APNs/FCM push service if offline.</li><li><strong>Database Partitioning:</strong> Partition messages by <code>(conversation_id, bucket_month)</code> clustered by <code>message_id</code> inside a write-optimized wide-column store (Cassandra/DynamoDB) so fetching the latest 50 messages is a single sequential partition slice without cross-shard scatter.</li><li><strong>Ordering &amp; Idempotency:</strong> Clients attach a UUID <code>client_msg_id</code> so retries deduplicate cleanly without duplicate bubbles.</li></ul>',
        followUp:
          'How do you keep presence indicators ("last seen" / "online") from overwhelming the database with heartbeat write storms across 50M concurrent users?'
      },
      {
        topic: 'Core CS & Language Internals',
        difficulty: 'Medium-Hard',
        title: 'Java Checked vs. Unchecked Exceptions, Polymorphic Method Resolution, and Reflection Cost',
        prompt:
          'Explain Java\'s exception hierarchy (Throwable, Error, Exception, RuntimeException), when to design custom checked vs. unchecked exceptions in APIs, and how virtual method dispatch differs from static/private/final method binding and reflection.',
        whyAsked:
          'Salesforce builds core services heavily in Java and Apex—probing Java type/exception discipline and runtime dispatch cost.',
        answerHtml:
          '<p>Java splits failure modes by recoverability and resolves instance methods dynamically via JVM <code>invokevirtual</code> unless explicitly devirtualized.</p><ul><li><strong>Exception Hierarchy:</strong> <code>Throwable</code> splits into <code>Error</code> (fatal JVM faults like <code>OutOfMemoryError</code>—do not catch) and <code>Exception</code>. Subclasses of <code>RuntimeException</code> are <strong>unchecked</strong> (programming bugs or unrecoverable contract breaches like <code>IllegalArgumentException</code>, <code>NullPointerException</code>); other <code>Exception</code> subclasses are <strong>checked</strong> (enforced at compile time for recoverable domain/I/O failures, though modern frameworks often wrap noisy checked exceptions into domain unchecked exceptions cleanly).</li><li><strong>Polymorphic Binding:</strong> Instance methods use dynamic runtime dispatch (<code>invokevirtual</code> / vtable) based on the actual heap object type, whereas <code>static</code>, <code>private</code>, and <code>final</code> methods (and <strong>field accesses!</strong>) resolve statically at compile time based on reference type.</li><li><strong>Reflection Overhead:</strong> Reflection bypasses compile-time type checks, blocks JIT inlining initially, and incurs security/boxing overhead—use <code>MethodHandles</code> or cached metadata in hot paths.</li></ul>',
        followUp:
          'What happens to exception masking if both the try block and the finally block (or AutoCloseable.close()) throw exceptions?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Multi-Tenant CRM Indexing vs. NoSQL Partition-Key Design',
        prompt:
          'In a multi-tenant SaaS CRM (like Salesforce), thousands of enterprise tenants share database clusters with wildly skewed data sizes (100 rows vs. 50M rows). Compare relational composite indexing `(tenant_id, ...)` against NoSQL partition-key design and explain how to avoid hot partitions.',
        whyAsked:
          'Connects database indexing and sharding principles directly to Salesforce\'s signature multi-tenant architecture.',
        answerHtml:
          '<p>Every query and index in a multi-tenant store must scope explicitly by <code>tenant_id</code> while defending against noisy-neighbor skew.</p><ul><li><strong>Relational Multi-Tenant Indexing:</strong> Prefix composite B-Tree indexes with <code>(tenant_id, custom_filter_col)</code> so tenant queries hit contiguous key ranges rather than scanning peer tenants. Beware shared statistics skew: one giant tenant can trick the query planner into choosing bad plans for small tenants unless per-tenant histograms or tenant-scoped plan caches are used.</li><li><strong>NoSQL Partition-Key Skew:</strong> Partitioning solely by <code>tenant_id</code> in Cassandra/DynamoDB turns a 50M-row enterprise tenant into a single hot storage partition! Fix with <strong>write sharding / composite keys</strong> like <code>(tenant_id, shard_bucket)</code> or <code>(tenant_id, month)</code> for ingest-heavy objects.</li><li><strong>Custom Fields Trade-Off:</strong> Flexible tenant schemas use sparse typed pivot tables or JSONB/GIN indexes rather than running DDL <code>ALTER TABLE</code> locks across shared tables.</li></ul>',
        followUp:
          'Why can\'t a single shared B-Tree index easily enforce uniqueness across custom tenant-defined attributes without polymorphic indexing?'
      },
      {
        topic: 'Behavioral & Ohana Values',
        difficulty: 'Medium',
        title: '"Trust" & "Customer Success" — Containing a Multi-Tenant Visibility Leak Before GA',
        prompt:
          'Tell me about a time you caught a subtle security, privacy, or data-integrity issue close to a deadline. How did you handle escalating it when leadership was eager to ship on schedule?',
        whyAsked:
          'Trust is Salesforce\'s #1 core value; interviewers check whether candidates protect data integrity unconditionally over launch vanity.',
        answerHtml:
          '<p>Emphasize proactive verification, calm factual escalation, and zero compromise on tenant isolation or data trust.</p><ul><li><strong>Early Detection:</strong> Describe discovering a missing tenant-scoping predicate, stale cache key across accounts, or weak auth check during integration testing.</li><li><strong>Trust-First Escalation:</strong> Present a clear minimal reproduction and worst-case customer exposure to engineering leadership immediately—never sweep edge-case data leaks under the rug to hit a date.</li><li><strong>Remediation:</strong> Ship a scoped hotfix plus automated cross-tenant authorization tests in CI so every future endpoint validates isolation automatically.</li></ul>',
        followUp:
          'How do you balance velocity with defensive security checks during rapid hackathon or prototype sprints?'
      },
      {
        topic: 'Behavioral & Ohana Values',
        difficulty: 'Medium',
        title: '"Innovation" & "Equality" — Driving Inclusive Consensus Across Product and Security Reviews',
        prompt:
          'Describe a time you introduced a new tool, automation, or architectural idea across teammates with varied experience levels. How did you ensure every voice was heard and turn skeptics into collaborators?',
        whyAsked:
          'Evaluates inclusive mentorship, listening without ego, and pragmatic adoption of engineering improvements.',
        answerHtml:
          '<p>Show collaborative experimentation (proof-of-concept + open feedback) rather than top-down mandates.</p><ul><li><strong>Open Feedback Loop:</strong> Share a concrete improvement (e.g., automated schema linting or modular API scaffolding) piloted on a low-risk module first, inviting junior and senior teammates alike to critique edge cases.</li><li><strong>Listening &amp; Adapting:</strong> Highlight one valid concern raised by a quieter teammate or QA partner that meaningfully improved the final rollout.</li><li><strong>Outcome:</strong> Quantify onboarding time saved or defect reduction alongside stronger cross-team buy-in.</li></ul>',
        followUp:
          'Tell me about a time an idea you championed failed to gain adoption—what did you learn?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus AMTS (Futureforce Core CRM Platform)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Opened with a HackerRank OA (2 coding + 12 Java/SQL/OS MCQs). Three virtual rounds tested tree/array DSA, Snakes & Ladders OOP modeling, Java internals, and a high-level messaging service discussion with the Engineering Manager.',
        rounds: [
          {
            name: 'HackerRank OA',
            duration: '90 mins',
            summary:
              'Two medium-hard DSA tasks plus MCQs on Java exception rules, SQL joins, and OS scheduling.',
            actualQuestions: [
              'Smallest positive integer unrepresentable by subset sums.',
              'Minimum operations to balance tree component sums.'
            ]
          },
          {
            name: 'Technical Round 1 — DSA & Tree Pointers',
            duration: '60 mins',
            summary:
              'Coded Binary Tree to circular DLL in-place and space-optimized Maximal Square DP cleanly.',
            actualQuestions: [
              'Convert BST to sorted circular doubly linked list in-place.',
              'Largest all-ones square submatrix in O(N) space.'
            ]
          },
          {
            name: 'Technical Round 2 — LLD & Core CS',
            duration: '60 mins',
            summary:
              'Built Snakes & Ladders LLD with cycle detection, then drilled Java exception hierarchy and multi-tenant DB indexing.',
            actualQuestions: [
              'Design extensible Snakes & Ladders supporting multiple dice and bounce rules.',
              'Explain checked vs. unchecked exceptions and static vs. dynamic binding in Java.'
            ]
          },
          {
            name: 'Hiring Manager — HLD & Ohana Values',
            duration: '45 mins',
            summary:
              'Whiteboarded a scaled real-time messaging service and answered behavioral questions anchored on Trust and Customer Success.',
            actualQuestions: [
              'Design a multi-region WhatsApp-like messaging architecture.',
              'Tell me about a time you caught a risky bug right before demo/release.'
            ]
          }
        ],
        takeaways: [
          'Salesforce AMTS rounds balance DSA, Java/DB internals, LLD, and light HLD—practice explaining WebSockets and DB partitioning clearly.',
          'Always mention 64-bit arithmetic and modulo ordering pitfalls in tree-sum problems.',
          'Align behavioral examples naturally with Trust, Customer Success, and collaborative feedback.'
        ]
      },
      {
        trackLabel: 'Futureforce Summer Intern to AMTS Conversion',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Challenge / Fast-Track',
        difficulty: 'Medium-Hard',
        verdict: 'PPO Converted',
        overview:
          'Joined Futureforce after clearing a HackerRank OA and technical intern interview, then spent 10 weeks building multi-tenant event ingestion metrics. Conversion relied on manager/mentor sign-off, a final architecture demo, and a PPO calibration interview.',
        rounds: [
          {
            name: 'Futureforce HackerRank OA & Intern Screen',
            duration: '90 mins + 45 mins',
            summary:
              'Passed two medium-hard coding problems and CS MCQs, followed by an interview on BST-to-DLL conversion and Java polymorphism.',
            actualQuestions: [
              'Convert a Binary Search Tree in-place into a circular doubly linked list.',
              'Smallest positive integer unrepresentable by subset sums.'
            ]
          },
          {
            name: 'Internship Project & Architecture Demo',
            duration: '10 Weeks',
            summary:
              'Implemented tenant-aware rate throttling and dead-letter monitoring with strong integration test coverage.',
            actualQuestions: [
              'How did you ensure one noisy tenant could not starve shared Kafka consumers?'
            ]
          },
          {
            name: 'PPO Calibration Technical Interview',
            duration: '45 mins',
            summary:
              'Solved K-way sorted stream merge with min-heap and walked through iterative Morris traversal invariants.',
            actualQuestions: [
              'Merge K sorted streams and find smallest covering range.',
              'Implement iterative preorder traversal without recursion.'
            ]
          }
        ],
        takeaways: [
          'During Futureforce internships, show awareness of multi-tenant fairness, logging hygiene, and trust/security guardrails.',
          'Deliver a crisp mid-point demo with concrete latency/throughput metrics to build early conversion momentum.',
          'Keep DSA fundamentals sharp before final conversion week—trees, heaps, and DP still appear.'
        ]
      },
      {
        trackLabel: 'Off-Campus AMTS (Hyperforce Cloud Infrastructure Loop)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Passed HackerRank OA and Round 1 DSA cleanly, but missed the offer in the final HM/Architecture loop after struggling to address NoSQL hot-partition skew in multi-tenant CRM workloads and missing an overflow/modulo bug in tree edge-cut partitioning.',
        rounds: [
          {
            name: 'HackerRank Online Assessment',
            duration: '90 mins',
            summary:
              'Solved two array/DP tasks and 12 core CS/Java multiple-choice questions.',
            actualQuestions: [
              'Largest all-ones square submatrix in O(min(M, N)) space.',
              'Identify checked vs. unchecked exception propagation behaviors in Java.'
            ]
          },
          {
            name: 'Round 1 — DSA & Tree Partitioning',
            duration: '60 mins',
            summary:
              'Solved tree edge-cut difference problem (forgot 64-bit cast on intermediate sums initially) and K-way merge.',
            actualQuestions: [
              'Partition weighted tree by removing one edge to minimize sum difference.',
              'K-way merge of sorted arrays.'
            ]
          },
          {
            name: 'Round 2 — System Design & Java Internals (Rejection Trigger)',
            duration: '60 mins',
            summary:
              'Proposed partitioning multi-tenant CRM tables purely by tenant_id without composite bucketing, and could not explain dynamic vs. static field binding in Java inheritance.',
            actualQuestions: [
              'Design partition keys for skewed multi-tenant CRM workloads.',
              'Explain field hiding vs. method overriding and reflection cost in Java.'
            ]
          }
        ],
        takeaways: [
          'Never partition skewed multi-tenant tables solely by tenant_id without discussing composite write-sharding or time bucketing.',
          'Remember that in Java, methods are polymorphic (virtual) while fields and static methods bind strictly by reference type.',
          'Check 64-bit integer overflow on every cumulative sum or product problem before declaring code complete.'
        ]
      }
    ]
  },

  servicenow: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Finding Common Elements Across Three Sorted Arrays Without Extra Space',
        prompt:
          'Given three non-decreasing sorted integer arrays A, B, and C (each up to 10^5 elements) that may contain duplicate values, return all unique elements present in all three arrays in O(N1 + N2 + N3) time and O(1) auxiliary space (excluding output).',
        whyAsked:
          'ServiceNow Round 1 screens love clean multi-pointer invariants and catching subtle duplicate-skipping bugs.',
        answerHtml:
          '<p>Run three synchronized index pointers <code>i, j, k</code> starting at <code>0</code>, advancing whichever pointer holds the smallest value—while deduplicating matches cleanly.</p><ul><li><strong>Three-Pointer Advance:</strong> Loop while <code>i &lt; A.length &amp;&amp; j &lt; B.length &amp;&amp; k &lt; C.length</code>.<ul><li>If <code>A[i] == B[j] &amp;&amp; B[j] == C[k]</code>: append <code>A[i]</code> only if output is empty or <code>output.back() != A[i]</code> (cleaner than inner while-loops that risk out-of-bounds bugs!), then advance all three pointers <code>i++, j++, k++</code>.</li><li>Else advance the pointer(s) strictly smaller than <code>max(A[i], B[j], C[k])</code> (or simply advance whichever of <code>A[i], B[j], C[k]</code> is strictly minimum).</li></ul></li><li><strong>Complexity:</strong> Every iteration advances at least one pointer, taking at most <code>N1 + N2 + N3</code> steps in <code>O(1)</code> auxiliary space.</li><li><strong>Gotcha:</strong> Do not allocate a HashSet to deduplicate—checking <code>output.back() != A[i]</code> preserves strict <code>O(1)</code> extra memory because input arrays are sorted!</li></ul>',
        followUp:
          'What if K sorted arrays are given instead of 3, and N1 is tiny (size 10) while N2, N3 are 10^7?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Deep Cloning a Linked List with Arbitrary Random Pointers in O(1) Auxiliary Space',
        prompt:
          'Given a linked list where each node has both a <code>next</code> pointer and a <code>random</code> pointer (pointing to any node or null), produce an independent deep copy without mutating the original list permanently and using O(1) auxiliary memory (excluding output nodes).',
        whyAsked:
          'Tests three-pass pointer interleaving and disciplined restoration of the original linked list structure.',
        answerHtml:
          '<p>Instead of an <code>O(N)</code> HashMap mapping original nodes to clones, interleave each cloned node immediately after its original node.</p><ul><li><strong>Pass 1 (Interleave Clones):</strong> For each <code>curr</code>, allocate <code>copy = new Node(curr.val)</code>, set <code>copy.next = curr.next</code>, and link <code>curr.next = copy</code>. Now <code>curr</code>\'s clone always sits at <code>curr.next</code>!</li><li><strong>Pass 2 (Wire Random Pointers):</strong> Walk original nodes (<code>curr = curr.next.next</code>). If <code>curr.random != null</code>, set <code>curr.next.random = curr.random.next</code>.</li><li><strong>Pass 3 (Unweave Both Lists):</strong> Separate interleaved nodes back into the untouched original chain and the new clone chain: <code>curr.next = copy.next</code> and <code>copy.next = (copy.next != null) ? copy.next.next : null</code>.</li><li><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(1)</code> auxiliary space.</li><li><strong>Gotcha:</strong> Never omit restoring the final <code>curr.next = null</code> on the original list—interviewers test post-condition list integrity!</li></ul>',
        followUp:
          'When is the O(N) HashMap approach actually safer than O(1) interleaving (consider concurrent readers or read-only memory)?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Interval Removal Optimization and Minimum Railway Platforms Sweep-Line',
        prompt:
          'Solve two related greedy interval tasks cleanly: (1) Given intervals [start, end), find the minimum number of intervals to remove so the rest are non-overlapping (touching boundaries [1, 2) and [2, 3) do NOT overlap). (2) Given train arrival and departure timestamps, find the minimum platforms needed so no train waits.',
        whyAsked:
          'ServiceNow asks interval greedy proofs to verify sorting-key choice (end-time vs. start-time) and boundary tie-breaking.',
        answerHtml:
          '<p>Recognize when sorting by <strong>end time</strong> is mandatory versus when decoupling arrival/departure events suffices.</p><ul><li><strong>Non-Overlapping Intervals (Activity Selection Dual):</strong> Sort intervals by <code>end</code> ascending. Keep <code>prevEnd = intervals[0].end</code> and <code>kept = 1</code>. For each subsequent interval, if <code>curr.start &gt;= prevEnd</code>, keep it and update <code>prevEnd = curr.end</code>; otherwise discard it (<code>removed++</code>). Sorting by <code>start</code> fails if a very long interval starts early and blocks 5 short ones!</li><li><strong>Minimum Platforms:</strong> Sort <code>arrivals[]</code> and <code>departures[]</code> independently. Use two pointers <code>i, j</code>: if <code>arr[i] &lt;= dep[j]</code> (equality requires a second platform if a train cannot depart and arrive at the exact same minute—confirm convention!), increment <code>platforms++</code> and <code>i++</code>; else <code>platforms--</code> and <code>j++</code>. Track <code>maxPlatforms</code>.</li><li><strong>Complexity:</strong> Both run in <code>O(N log N)</code> time and <code>O(1)</code> (or <code>O(N)</code> sort) space.</li></ul>',
        followUp:
          'What if each interval also carries a positive profit weight and you want maximum total profit of non-overlapping intervals?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Right View and Top View of a Binary Tree — Level-Order vs. Horizontal Distance',
        prompt:
          'Implement both the Right View and Top View of a binary tree cleanly. Explain why simple recursive DFS without depth tracking fails for Top View, and compare BFS horizontal-distance mapping against depth-guarded DFS.',
        whyAsked:
          'Tests subtle distinction between level-by-level visibility (Right View) and vertical-column topmost visibility (Top View).',
        answerHtml:
          '<p>Right View depends strictly on tree <strong>depth</strong>, whereas Top View depends on <strong>(horizontalDistance, depth)</strong> pairs.</p><ul><li><strong>Right View:</strong> Run BFS level-order and record the last node popped at each level—OR run reverse preorder DFS (<code>root -&gt; right -&gt; left</code>) recording <code>node.val</code> the first time <code>depth == result.size()</code>. Time: <code>O(N)</code>, Space: <code>O(W)</code> or <code>O(H)</code>.</li><li><strong>Why Naive DFS Breaks Top View:</strong> A deep left-subtree branch curving right to <code>hd = +1</code> could be visited before a shallow right child at <code>hd = +1</code>, wrongly hiding the shallow top node!</li><li><strong>Top View Solution (BFS + Range Tracking):</strong> Run BFS carrying <code>(node, hd)</code>. Keep a map (or array shifted by <code>minHd</code>, avoiding <code>TreeMap</code>\'s <code>O(log N)</code> factor!) and record <code>hd -&gt; node.val</code> only the <strong>first time</strong> <code>hd</code> is seen. Track <code>minHd</code> and <code>maxHd</code> to emit columns left-to-right in strict <code>O(N)</code> time!</li></ul>',
        followUp:
          'For Bottom View, if two nodes share the exact same horizontal distance AND the exact same depth, how do you guarantee the rightmost node wins?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Optimal Rod Cutting DP and Segmented Sieve Optimization for Large Prime Ranges',
        prompt:
          'First, solve the Rod Cutting problem for length N with piece prices P[1..N], reconstructing the actual cut lengths chosen. Second, explain how to count all primes in a range [L, R] where L, R <= 10^12 and R - L <= 10^6 using a Segmented Sieve.',
        whyAsked:
          'Directly reflects ServiceNow Round 2 DP/number-theory probes testing unbounded knapsack transitions and memory-bounded prime sieving.',
        answerHtml:
          '<p>Rod Cutting maps cleanly to 1D unbounded knapsack with parent-choice reconstruction, while large-range primality avoids allocating a <code>10^12</code> array.</p><ul><li><strong>Rod Cutting with Reconstruction:</strong> Maintain <code>dp[0..N]</code> and <code>firstCut[0..N]</code>. For <code>len = 1..N</code> and <code>cut = 1..len</code>, if <code>P[cut] + dp[len - cut] &gt; dp[len]</code>, update <code>dp[len]</code> and set <code>firstCut[len] = cut</code>. Walk <code>rem = N</code> subtracting <code>firstCut[rem]</code> to print optimal pieces. Time: <code>O(N^2)</code>.</li><li><strong>Segmented Sieve [L, R]:</strong> Any composite number <code>&lt;= R</code> has a prime factor <code>&lt;= sqrt(R) &lt;= 10^6</code>.<ul><li>Step 1: Run standard Sieve of Eratosthenes up to <code>sqrt(R)</code> starting markings from <code>p * p</code>.</li><li>Step 2: Allocate boolean array <code>isPrime[R - L + 1]</code> initialized true (mark <code>0</code> and <code>1</code> false if <code>L &lt;= 1</code>).</li><li>Step 3: For each base prime <code>p</code>, compute <code>start = max(p * p, ((L + p - 1) / p) * p)</code> and mark multiples <code>m</code> at index <code>m - L</code> false.</li></ul></li><li><strong>Complexity:</strong> Space drops from <code>10^12</code> bits to <code>O(sqrt(R) + (R - L))</code> (~1 MB)!</li></ul>',
        followUp:
          'How does a wheel-factorized sieve (skipping multiples of 2 and 3) cut memory and constant-factor work further?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Boundary Binary Search for First and Last Occurrences in Duplicate-Heavy Arrays',
        prompt:
          'Given a sorted array of N integers with heavy duplicates, implement lowerBound (first index >= target) and upperBound (first index > target) from scratch without standard library helpers, and explain how to avoid overflow and infinite loops.',
        whyAsked:
          'Checks rock-solid binary search invariants—surprisingly many candidates still introduce infinite loops when adapting bounds.',
        answerHtml:
          '<p>Standardize on a single half-open interval invariant <code>[lo, hi)</code> with <code>hi = N</code> so both lower-bound and upper-bound converge cleanly without off-by-one ambiguity.</p><ul><li><strong>Lower Bound (First Index with <code>A[idx] &gt;= target</code>):</strong> Initialize <code>lo = 0, hi = N</code>. While <code>lo &lt; hi</code>, set <code>mid = lo + ((hi - lo) &gt;&gt; 1)</code> (prevents <code>lo + hi</code> signed overflow!). If <code>A[mid] &gt;= target</code>, set <code>hi = mid</code>; else <code>lo = mid + 1</code>. Returns <code>lo</code> in <code>[0..N]</code>.</li><li><strong>Upper Bound (First Index with <code>A[idx] &gt; target</code>):</strong> Identical loop changing only the condition to <code>A[mid] &gt; target</code>!</li><li><strong>Extracting First/Last &amp; Count:</strong> First occurrence is <code>lb</code> (valid only if <code>lb &lt; N &amp;&amp; A[lb] == target</code>); last occurrence is <code>ub - 1</code>; frequency is simply <code>ub - lb</code>.</li><li><strong>Gotcha:</strong> Always check <code>lb &lt; N &amp;&amp; A[lb] == target</code> before indexing <code>A[lb]</code>!</li></ul>',
        followUp:
          'How do you adapt this boundary binary search if the array is sorted and rotated, AND still contains duplicate values?'
      },
      {
        topic: 'System / LLD Design',
        difficulty: 'Medium-Hard',
        title: 'Exception-Safe <code>atoi</code> and Strict Streaming JSON Value Parser API',
        prompt:
          'Design and implement a production-safe <code>parseInt32(String s)</code> function without regex or built-in integer parsing, handling leading/trailing whitespace, signs, non-numeric junk, and exact 32-bit signed overflow/underflow boundaries. Then outline how you structure a recursive-descent JSON parser API with clean error offsets.',
        whyAsked:
          'ServiceNow explicitly tests defensive input parsing, integer overflow prevention before multiplication, and structured parser error reporting.',
        answerHtml:
          '<p>Validate overflow <strong>before</strong> multiplying by 10, and design parsers around explicit error positions rather than cryptic crashes.</p><ul><li><strong>Safe <code>parseInt32</code> Rules:</strong> Reject null/empty inputs cleanly (explicit <code>ParseResult</code> or checked exception—decide contract upfront!). Trim whitespace, consume optional <code>+</code>/<code>-</code> sign, require at least one digit, then accumulate digit <code>d</code>:<ul><li>Before <code>res = res * 10 + d</code>, check <code>if (res &gt; INT_MAX / 10 || (res == INT_MAX / 10 &amp;&amp; d &gt; (isNeg ? 8 : 7)))</code>! Notice checking <code>INT_MIN = -2147483648</code> directly via <code>d &gt; 8</code> (or accumulating in negative space) avoids negating <code>-2147483648</code> which overflows signed 32-bit int!</li></ul></li><li><strong>Recursive-Descent JSON Parser API:</strong> Wrap input in a <code>Cursor(src, pos, line, col)</code> exposing <code>peek()</code>, <code>consume(expected)</code>, and <code>skipWhitespace()</code>. Dispatch <code>parseValue()</code> on the lookahead character: <code>{</code> -&gt; <code>parseObject</code>, <code>[</code> -&gt; <code>parseArray</code>, <code>"</code> -&gt; <code>parseString</code> (handling <code>\\uXXXX</code> escapes), <code>t/f/n</code> -&gt; literals, else <code>parseNumber</code>. Enforce a max nesting depth (e.g., 512) to prevent stack-overflow DoS on malicious <code>[[[[...</code> payloads!</li></ul>',
        followUp:
          'Why is accumulating digits negatively (so target stays in [-2^31, 0]) cleaner in C/C++ than accumulating positively?'
      },
      {
        topic: 'Core CS & Database Design',
        difficulty: 'Hard',
        title: 'Normalized E-Commerce Relational Schema with Audit Triggers and Indexing Strategy',
        prompt:
          'Design a production relational database schema for an E-Commerce order system covering Users, Products, Inventory, Orders, OrderItems, and Payments. Handle historical product price snapshots, atomic inventory reservation, composite indexes, and an automated audit trigger on order status changes.',
        whyAsked:
          'ServiceNow Round 2 routinely assigns live relational schema design—checking 3NF hygiene, price-snapshot immutability, and race-free stock decrements.',
        answerHtml:
          '<p>Normalize core entities to 3NF while preserving immutable transaction snapshots inside <code>OrderItems</code> so future catalog edits never rewrite past invoices.</p><ul><li><strong>Core Tables:</strong><ul><li><code>Users(user_id PK, email UNIQUE, created_at)</code></li><li><code>Products(product_id PK, sku UNIQUE, current_price_cents, active)</code></li><li><code>Inventory(product_id PK/FK, available_qty CHECK (available_qty &gt;= 0), reserved_qty)</code></li><li><code>Orders(order_id PK, user_id FK, status, total_cents, created_at)</code></li><li><code>OrderItems(order_id PK/FK, product_id PK/FK, quantity, unit_price_cents_at_purchase)</code></li><li><code>Payments(payment_id PK, order_id FK, idempotency_key UNIQUE, state, amount_cents)</code></li></ul></li><li><strong>Atomic Stock Deduction (No Lost Updates):</strong> Avoid read-then-write in app code; execute <code>UPDATE Inventory SET available_qty = available_qty - :qty WHERE product_id = :pid AND available_qty &gt;= :qty</code> inside the order transaction and abort if <code>rowsAffected == 0</code>.</li><li><strong>Indexes &amp; Audit Trigger:</strong> Index <code>Orders(user_id, created_at DESC)</code> for fast "My Orders" pagination. Attach an <code>AFTER UPDATE ON Orders</code> trigger checking <code>OLD.status != NEW.status</code> to insert into <code>OrderStatusAudit(order_id, old_status, new_status, changed_at)</code>.</li></ul>',
        followUp:
          'Why should you keep business orchestration (like calling payment gateways) OUT of database triggers even though triggers work well for local audit trails?'
      },
      {
        topic: 'Core CS & Java Internals',
        difficulty: 'Medium-Hard',
        title: 'Java Generics Type Erasure, Bounded Wildcards (PECS), and Concurrent Synchronization',
        prompt:
          'Explain how Java Generics work at compile time vs. bytecode runtime via Type Erasure, why <code>List&lt;Dog&gt;</code> is not a subtype of <code>List&lt;Animal&gt;</code>, and apply the PECS rule (<code>? extends T</code> vs. <code>? super T</code>). Then compare <code>synchronized</code>, <code>ReentrantLock</code>, and <code>volatile</code>.',
        whyAsked:
          'ServiceNow Hiring Managers frequently probe Java Generics and multithreading synchronization directly.',
        answerHtml:
          '<p>Java Generics provide compile-time type safety erased to upper bounds (usually <code>Object</code>) with synthetic bridge/cast instructions in bytecode.</p><ul><li><strong>Invariance &amp; PECS:</strong> Arrays are covariant (<code>Dog[]</code> is an <code>Animal[]</code>, risking runtime <code>ArrayStoreException</code>), whereas generic collections are <strong>invariant</strong>. Apply <strong>PECS (Producer Extends, Consumer Super)</strong>: use <code>List&lt;? extends Animal&gt;</code> when reading/producing <code>Animal</code>s safely; use <code>List&lt;? super Dog&gt;</code> when writing/consuming <code>Dog</code> instances into a destination collection.</li><li><strong>Type Erasure Limitation:</strong> Cannot instantiate <code>new T()</code>, create <code>new T[]</code>, or overload two methods differing only by erased generic parameters like <code>foo(List&lt;String&gt;)</code> vs. <code>foo(List&lt;Integer&gt;)</code>.</li><li><strong>Synchronization Primitives:</strong><ul><li><code>volatile</code>: Guarantees cross-thread <strong>visibility</strong> (happens-before write/read) and prevents instruction reordering, NOT atomicity of <code>count++</code>.</li><li><code>synchronized</code>: Mutual exclusion + visibility via intrinsic object monitor; auto-releases on exception.</li><li><code>ReentrantLock</code>: Adds interruptible lock acquisition, timed <code>tryLock(timeout)</code> (preventing deadlocks), fairness policy, and multiple <code>Condition</code> queues.</li></ul></li></ul>',
        followUp:
          'Explain double-checked locking for a lazy singleton in Java and why omitting volatile allows another thread to observe a half-constructed object.'
      },
      {
        topic: 'Core CS & OS/Networking',
        difficulty: 'Medium',
        title: 'Thread Pool Starvation, Deadlocked Locks, and HTTP Connection Keep-Alive Tuning',
        prompt:
          'A Java microservice exposes synchronous REST endpoints using a fixed 200-thread pool, calling a downstream workflow API over HTTP. Under moderate load, response times spike to 30 seconds even though CPU stays below 10%. Diagnose the possible thread-pool and TCP connection bottlenecks.',
        whyAsked:
          'Tests real-world backend debugging skills across thread pools, blocking I/O, and HTTP connection reuse.',
        answerHtml:
          '<p>Low CPU paired with 30-second latency indicates threads are blocked waiting on I/O, connection pools, or dependent work inside the same executor.</p><ul><li><strong>Thread-Pool Starvation / Deadlock:</strong> If Task A on the shared 200-thread pool submits Task B to the <em>exact same bounded pool</em> and blocks on <code>B.get()</code>, all 200 threads can fill with waiting parents while child tasks sit queued forever! Always isolate blocking/nested stages on separate executors.</li><li><strong>Connection Pool Exhaustion &amp; Missing Timeouts:</strong> Downstream HTTP clients with infinite socket/connect timeouts or tiny default <code>maxPerRoute</code> pools stall all 200 worker threads waiting for an HTTP connection lease. Enforce aggressive connect/read timeouts, bounded retries with circuit breakers, and HTTP/1.1 Keep-Alive (or HTTP/2 multiplexing) to eliminate repeated TCP/TLS handshake stalls.</li></ul>',
        followUp:
          'How do Java 21 Virtual Threads (Project Loom) eliminate thread-per-request OS exhaustion on blocking I/O, and when can synchronized blocks still pin carrier threads?'
      },
      {
        topic: 'Behavioral & Project Defense',
        difficulty: 'Medium-Hard',
        title: 'Defending Normalization vs. Denormalization Tradeoffs in Your Capstone or Internship Project',
        prompt:
          'Pick the most data-intensive project on your resume and defend your database schema choices. Where did you normalize strictly, where did you intentionally denormalize or cache, and how did you handle stale data invalidation?',
        whyAsked:
          'ServiceNow interviewers routinely grill resume projects down to SQL schema choices and API error handling.',
        answerHtml:
          '<p>Give an honest, trade-off-aware architectural defense rather than claiming your student project had zero flaws.</p><ul><li><strong>Normalized Source of Truth:</strong> Explain core entity tables in 3NF eliminating update anomalies (e.g., user profiles, permissions, workflow definitions).</li><li><strong>Intentional Denormalization / Read Cache:</strong> Justify any denormalized counter/summary field or Redis cache with a specific read-to-write ratio (e.g., 200:1 dashboard reads avoiding expensive 5-table joins on every page load) and explain your invalidation strategy (write-through TTL or event-driven cache busting).</li><li><strong>Retrospective Improvement:</strong> Candidly name one limitation (e.g., missing optimistic version column or lack of composite index on <code>tenant_id, created_at</code>) and how you would fix it in v2.</li></ul>',
        followUp:
          'If traffic to that project grew 100x overnight, which single database table or endpoint would break first and why?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Managing Backward-Compatible API Evolution in Enterprise Workflow Platforms',
        prompt:
          'Enterprise customers build integrations atop your REST APIs and cannot upgrade overnight. How do you evolve an API payload or deprecate a legacy field safely without breaking active customer automations?',
        whyAsked:
          'Directly maps to ServiceNow Now Platform engineering values: reliability and zero-surprise upgrades for enterprise tenants.',
        answerHtml:
          '<p>Follow an additive-first contract evolution strategy backed by consumer telemetry.</p><ul><li><strong>Additive Changes Only Within Version:</strong> Add optional fields and default sensible behavior rather than renaming, removing, or tightening validation on existing JSON keys inside an active major version.</li><li><strong>Versioned Endpoints &amp; Dual Support:</strong> When breaking semantics are unavoidable, introduce <code>/v2/</code> (or header versioning) while keeping <code>/v1/</code> translated via a thin adapter layer during a documented deprecation window.</li><li><strong>Deprecation Telemetry:</strong> Log per-tenant usage of deprecated fields/versions so account teams proactively reach out to remaining callers before sunsetting legacy routes.</li></ul>',
        followUp:
          'How do you handle a security fix that requires tightening an API parameter that some enterprise clients previously misused?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Associate Software Engineer (Now Platform Core)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Started with a 75-minute HackerRank OA mixing OS/DBMS/CN/Java MCQs and two coding problems. Three virtual interview rounds tested clean multi-pointer/tree DSA, live e-commerce SQL schema design, exception-safe parser implementation, and Java synchronization with the HM.',
        rounds: [
          {
            name: 'HackerRank Online Assessment',
            duration: '75 mins',
            summary:
              '15 CS fundamentals MCQs (Java threading, normalization, TCP/UDP) plus 2 coding tasks (common elements and DP).',
            actualQuestions: [
              'Common elements across 3 sorted arrays in O(1) extra space.',
              'Rod cutting DP returning max revenue.'
            ]
          },
          {
            name: 'Technical Round 1 — DSA & Tree Views',
            duration: '50 mins',
            summary:
              'Solved Clone List with Random Pointer in O(1) space and compared Right View vs. Top View BFS invariants.',
            actualQuestions: [
              'Deep copy linked list with random pointer without HashMap.',
              'Print Top View and Right View of a binary tree.'
            ]
          },
          {
            name: 'Technical Round 2 — DB Schema & Defensive Parsing',
            duration: '60 mins',
            summary:
              'Designed an E-Commerce relational schema with audit triggers and atomic stock updates, then coded overflow-safe parseInt32.',
            actualQuestions: [
              'Design an E-Commerce DB schema handling price snapshots and order-status audit triggers.',
              'Implement exception-safe atoi handling INT_MIN/INT_MAX boundaries.'
            ]
          },
          {
            name: 'Hiring Manager Round — Java & Project Defense',
            duration: '45 mins',
            summary:
              'Deep dive into internship database indexing, Java Generics PECS wildcards, ReentrantLock vs. synchronized, and API versioning.',
            actualQuestions: [
              'Explain Java Type Erasure and PECS wildcard rules.',
              'How would you diagnose low-CPU high-latency thread pool stalls?'
            ]
          }
        ],
        takeaways: [
          'ServiceNow values clean, defensive coding (overflow checks, null guards, atomic SQL stock updates) far above flashy tricks.',
          'Prepare to design a clean 3NF relational schema with triggers/indexes on a shared doc during Round 2.',
          'Know Java Generics, Collections internals, and multithreading primitives cold—they frequently anchor the HM round.'
        ]
      },
      {
        trackLabel: 'Code to Win / Summer Intern to ASE Conversion',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Challenge / Fast-Track',
        difficulty: 'Medium',
        verdict: 'PPO Converted',
        overview:
          'Secured a summer internship through ServiceNow\'s coding challenge and technical screen, built an automated workflow diagnostic utility in Java, and converted via mentor assessment plus a final technical-managerial calibration conversation.',
        rounds: [
          {
            name: 'Code to Win HackerRank OA',
            duration: '90 mins',
            summary:
              'Cleared OS/DBMS/Java MCQs plus greedy interval scheduling and segmented prime sieve coding tasks.',
            actualQuestions: [
              'Minimum railway platforms required given arrival/departure schedules.',
              'Count primes in [L, R] up to 10^12 using a segmented sieve.'
            ]
          },
          {
            name: 'Intern Technical Screening Interview',
            duration: '45 mins',
            summary:
              'Solved boundary binary search in duplicate-heavy arrays and binary tree Right/Top View traversal.',
            actualQuestions: [
              'First and last occurrence binary search without library helpers.',
              'Compare BFS vs. DFS tradeoffs for Top View of a binary tree.'
            ]
          },
          {
            name: 'Internship Evaluation & Conversion Panel',
            duration: '10 Weeks + 45 mins',
            summary:
              'Evaluated on backward-compatible REST endpoint additions, unit test coverage, and handling volatile/synchronized concurrency.',
            actualQuestions: [
              'Defend schema normalization choices in your intern deliverable.',
              'Explain double-checked locking and volatile visibility guarantees.'
            ]
          }
        ],
        takeaways: [
          'Write thorough defensive unit tests for every edge case during your ServiceNow internship—quality engineering is heavily rewarded.',
          'Practice explaining greedy sorting proof intuitions (why end-time sorting works for interval removal).',
          'Keep your project database and REST error-handling decisions crystal clear.'
        ]
      },
      {
        trackLabel: 'Off-Campus Software Engineer (ITSM Workflow & Integrations)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Passed HackerRank OA and Round 1 DSA smoothly, but received a reject after Round 2 & HM loop due to an unchecked read-then-write inventory race condition in schema design and failing to handle INT_MIN overflow inside custom atoi.',
        rounds: [
          {
            name: 'HackerRank Online Assessment',
            duration: '75 mins',
            summary:
              'Cleared 15 OS/DBMS/Java MCQs and two coding problems covering common array elements and rod cutting DP.',
            actualQuestions: [
              'Find common elements across three sorted arrays in O(1) extra space.',
              'Optimal rod cutting DP returning chosen cut lengths.'
            ]
          },
          {
            name: 'Round 1 — DSA & Number Theory',
            duration: '50 mins',
            summary:
              'Solved non-overlapping intervals and segmented sieve cleanly with clear complexity analysis.',
            actualQuestions: [
              'Minimum intervals to remove for non-overlapping schedule.',
              'Segmented sieve for primes in [L, R] up to 10^12.'
            ]
          },
          {
            name: 'Round 2 — DB & Defensive Parsing (Rejection Trigger)',
            duration: '60 mins',
            summary:
              'Allowed negative stock under concurrent checkouts by checking inventory in Java before updating SQL, and failed INT_MIN = -2147483648 negation in custom atoi.',
            actualQuestions: [
              'E-Commerce order schema and concurrent stock deduction.',
              'Implement 32-bit integer parser handling signs and overflow.'
            ]
          }
        ],
        takeaways: [
          'Always enforce atomic conditional SQL updates (UPDATE ... WHERE stock >= qty) and CHECK constraints instead of app-side check-then-act.',
          'Dry-run custom atoi specifically on "-2147483648", "+2147483647", "  -0042abc", and empty strings.',
          'When asked about Top View of a binary tree, remember BFS guarantees shallowest depth per horizontal distance while naive DFS fails.'
        ]
      }
    ]
  },
  'sap-labs': {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Partial Directional Sorting — First K Elements Ascending and Remaining N-K Descending In-Place',
        prompt:
          'Given an integer array A of length N and an integer K (0 <= K <= N), rearrange A in-place (Wait: clarify whether the first K smallest go ascending or the first K positional elements are sorted ascending while the rest descending) such that both segments meet the specification. Compare full-sort + reverse vs. O(N + K log K + (N-K) log(N-K)) partition when K-partitioned by rank.',
        whyAsked:
          'Frequently asked in SAP Labs India Round 1 to test clarifying ambiguity upfront and achieving clean in-place array partitioning.',
        answerHtml:
          '<p>First clarify the exact problem contract—positional split vs. value-rank split—because interviewers test whether you ask before coding!</p><ul><li><strong>Case A (Positional Split — First K Indices Ascending, Last N-K Indices Descending):</strong> Sort <code>A[0..K-1]</code> ascending in <code>O(K log K)</code>, then sort <code>A[K..N-1]</code> descending (or sort ascending and reverse in-place via two pointers) in <code>O((N - K) log(N - K))</code>. Total time: <code>O(N log N)</code>, <code>O(1)</code> auxiliary space with heapsort/introsort.</li><li><strong>Case B (Value-Rank Split — Smallest K Ascending, Largest N-K Descending):</strong> Sort the entire array ascending in <code>O(N log N)</code>, then reverse the slice <code>A[K..N-1]</code> in <code>O(N - K)</code>! Or use Quickselect around rank <code>K</code> if only partial order was needed.</li><li><strong>Edge Cases:</strong> Guard <code>K == 0</code>, <code>K == N</code>, and <code>N &lt;= 1</code> cleanly so slice indices never underflow.</li></ul>',
        followUp:
          'How do you perform a bitonic merge of an ascending half and descending half into a fully sorted array in O(N) time and O(1) space?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Single-Pass Second Largest Element and Linear-Time K-th Largest via Quickselect',
        prompt:
          'Find the strictly second largest distinct element in an unsorted array of N integers in a single O(N) pass and O(1) space without sorting. Then generalize to finding the K-th largest element in expected O(N) time using Randomized Quickselect, guarding against duplicate-heavy O(N^2) degeneration.',
        whyAsked:
          'Tests duplicate-handling traps (e.g., [5, 5, 4]) in single-pass scans and 3-way Dutch National Flag partitioning in Quickselect.',
        answerHtml:
          '<p>Many candidates fail single-pass second-largest on duplicate maxima like <code>[10, 10, 8]</code> or all-equal arrays like <code>[7, 7, 7]</code>.</p><ul><li><strong>Single-Pass Second Largest:</strong> Initialize <code>first = -INF</code> and <code>second = -INF</code> (using sentinel flag or <code>Long.MIN_VALUE</code>). For each <code>x</code>:<ul><li>If <code>x &gt; first</code>: set <code>second = first; first = x;</code></li><li>Else if <code>x &lt; first &amp;&amp; x &gt; second</code>: set <code>second = x;</code> (crucial <code>x &lt; first</code> guard skips duplicate maxima!).</li></ul>Return error/sentinel if <code>second</code> was never updated.</li><li><strong>Quickselect for K-th Largest (Duplicate-Safe):</strong> Use <strong>3-way partitioning</strong> (<code>&lt; pivot</code>, <code>== pivot</code>, <code>&gt; pivot</code>) with a random pivot. If target index <code>N - K</code> falls inside the <code>== pivot</code> band, return immediately—preventing quadratic <code>O(N^2)</code> runtime when all 10^5 elements are identical!</li></ul>',
        followUp:
          'How does Median-of-Medians guarantee deterministic worst-case O(N) selection, and why do production runtimes still prefer Randomized Quickselect + Introselect fallback?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Stable In-Place Zero Compaction Preserving Relative Order with Minimal Writes',
        prompt:
          'Given an integer array A of length N, move all zeros to the end while preserving the relative order of all non-zero elements in O(N) time and O(1) extra space. Optimize specifically to minimize redundant array writes when few zeros exist.',
        whyAsked:
          'SAP Labs tests whether candidates optimize write-amplification (two-pointer swap vs. overwrite+fill) on a deceptively simple array invariant.',
        answerHtml:
          '<p>Maintain a slow write cursor <code>insertPos = 0</code> tracking the boundary of compacted non-zero elements.</p><ul><li><strong>Write-Optimal Swap Approach:</strong> Loop <code>i</code> from <code>0</code> to <code>N - 1</code>. Whenever <code>A[i] != 0</code>: only if <code>i != insertPos</code>, swap <code>A[insertPos]</code> and <code>A[i]</code>, then increment <code>insertPos++</code>.</li><li><strong>Why Swap Beats Overwrite + Zero-Fill When Few Zeros Exist:</strong> Wait—compare both! If an array has 99% non-zeros and 1 zero at the end, checking <code>i != insertPos</code> performs <strong>zero writes</strong>! Conversely, if an array has 99% zeros and 1 non-zero, overwrite + trailing zero-fill performs <code>N</code> writes, whereas swapping performs only 1 swap (2 writes). Guarding <code>if (i != insertPos)</code> strictly beats unconditional swaps or unconditional fills across sparse and dense zero distributions!</li><li><strong>Complexity:</strong> <code>O(N)</code> time, <code>O(1)</code> space, and strictly stable.</li></ul>',
        followUp:
          'How do you adapt this to partition elements into negative, zero, and positive groups if relative order must be preserved for positives/negatives in O(1) space?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Cycle Detection in Linked Lists — Hash Set vs. Floyd Tortoise-Hare Tradeoffs & Proof',
        prompt:
          'Compare using a HashSet of visited node references against Floyd\'s Tortoise-and-Hare two-pointer algorithm for detecting cycles in a singly linked list. Prove formally why Floyd\'s pointers must collide inside any cycle without jumping over each other, and analyze cache/memory tradeoffs.',
        whyAsked:
          'SAP Labs interviewers ask candidates to justify space-time tradeoffs and prove pointer termination rather than merely reciting slow/fast loops.',
        answerHtml:
          '<p>While a HashSet detects cycles in <code>O(N)</code> time and <code>O(N)</code> heap memory (plus hash collisions and allocator overhead), Floyd\'s algorithm runs in <code>O(N)</code> time and strict <code>O(1)</code> space.</p><ul><li><strong>Collision Proof (No Jumping Over):</strong> Once both <code>slow</code> and <code>fast</code> enter a cycle of length <code>C</code>, let their relative clockwise gap from <code>fast</code> to <code>slow</code> be <code>d</code> (<code>0 &lt;= d &lt; C</code>). Each iteration, <code>fast</code> advances 2 steps and <code>slow</code> advances 1 step—reducing the gap <code>d</code> by exact <code>1</code> modulo <code>C</code> per tick (<code>d -&gt; d - 1 -&gt; ... -&gt; 0</code>). Because the gap shrinks by 1 each step rather than 2, <code>fast</code> can never hop over <code>slow</code>!</li><li><strong>Total Steps Bound:</strong> Entering the cycle takes at most <code>tailLen</code> steps; meeting inside takes at most <code>C</code> steps—strictly <code>&lt;= 2N</code> pointer advances.</li><li><strong>When HashSet Wins:</strong> If nodes reside on disk/remote RPCs where pointer dereferences are expensive and you also want to report the exact back-edge node in a single linear pass without modifying Phase 2!</li></ul>',
        followUp:
          'What happens if fast advances 3 steps per tick instead of 2—could it miss slow forever on certain cycle lengths?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Recursive Pruning of Leaf Nodes Matching Target Criteria in a Binary Tree',
        prompt:
          'Given a binary tree and a target integer T, repeatedly delete all leaf nodes whose value equals T—noting that deleting a leaf may turn its parent into a new leaf equal to T, which must also be deleted. Implement cleanly in O(N) time and analyze recursion vs. iterative postorder.',
        whyAsked:
          'Tests postorder bottom-up propagation where pruning happens only after evaluating pruned children.',
        answerHtml:
          '<p>Evaluate deletion in <strong>postorder</strong> so child subtrees are pruned before testing whether the current node has become a qualifying leaf.</p><ul><li><strong>Postorder Algorithm:</strong> Define <code>pruneLeaves(node, T)</code>:<ul><li>If <code>node == null</code>, return <code>null</code>.</li><li><code>node.left = pruneLeaves(node.left, T);</code></li><li><code>node.right = pruneLeaves(node.right, T);</code></li><li>If <code>node.left == null &amp;&amp; node.right == null &amp;&amp; node.val == T</code>, return <code>null</code>; else return <code>node</code>.</li></ul></li><li><strong>Why Single Pass Suffices:</strong> Because recursion resolves children first, cascading chains of <code>T</code>-valued ancestors naturally become leaves during unwind and get pruned in one <code>O(N)</code> sweep—avoiding naive <code>O(N^2)</code> repeated passes!</li><li><strong>Gotcha:</strong> Even the root node itself may be deleted if the entire tree reduces to <code>null</code>—return the new root cleanly to the caller.</li></ul>',
        followUp:
          'How would you implement this iteratively using a postorder stack without mutating node values or adding parent pointers?'
      },
      {
        topic: 'Web Stack & Browser Internals',
        difficulty: 'Medium-Hard',
        title: 'Complete Browser Navigation Pipeline — DNS, TCP/TLS, Critical Rendering Path, DOM & CSSOM',
        prompt:
          'Trace everything that happens from the moment a user presses Enter on a URL in a browser until the first interactive pixels paint on screen. Focus specifically on DNS resolution, TLS setup, HTML/CSS parsing blocking behavior, Render Tree layout, and Compositing.',
        whyAsked:
          'SAP Labs full-stack/BTP interviews consistently probe browser networking and Critical Rendering Path bottlenecks.',
        answerHtml:
          '<p>Break the pipeline cleanly into Network Resolution, Transport/HTTP, and the Browser Critical Rendering Path (CRP).</p><ul><li><strong>1. DNS &amp; Connection Setup:</strong> Browser checks browser cache -&gt; OS hosts/DNS cache -&gt; recursive ISP/DoH resolver (root -&gt; TLD -&gt; authoritative NS). Then opens TCP 3-way handshake + TLS 1.3 1-RTT handshake (or QUIC/HTTP3).</li><li><strong>2. HTML Streaming &amp; Parser Blocking:</strong> As UTF-8 HTML chunks stream in, the parser builds the <strong>DOM</strong>. Classic <code>&lt;script&gt;</code> tags block HTML parsing until fetched and executed (because JS can inspect DOM/CSSOM); use <code>defer</code> (parallel fetch, ordered execution before <code>DOMContentLoaded</code>) or <code>async</code> (independent execution) to unblock parsing.</li><li><strong>3. CSSOM &amp; Render Tree:</strong> CSS is render-blocking—the browser waits for the <strong>CSSOM</strong> before painting to avoid FOUC (Flash of Unstyled Content), then combines DOM + CSSOM (excluding <code>display: none</code>) into the <strong>Render Tree</strong>.</li><li><strong>4. Layout -&gt; Paint -&gt; Composite:</strong> Layout computes exact box geometry (reflow); Paint rasterizes pixels into layers; GPU <strong>Compositor</strong> merges layers (so CSS <code>transform</code> / <code>opacity</code> animations skip expensive Layout and Paint!).</li></ul>',
        followUp:
          'What is the difference between Reflow (Layout) and Repaint, and how do CSS containment or transform animations keep animations at 60/120 fps?'
      },
      {
        topic: 'JavaScript & React Internals',
        difficulty: 'Medium-Hard',
        title: 'Lexical Closures, Microtask Queue Promise Scheduling, and Stale Closure Bugs in React Hooks',
        prompt:
          'Explain how JavaScript closures retain lexical environment bindings, trace exact console execution order across synchronous code, <code>setTimeout(fn, 0)</code>, and <code>Promise.then()</code> microtasks, and show how stale closures cause subtle bugs in React <code>useEffect</code> / <code>useState</code> intervals.',
        whyAsked:
          'SAP UI5/React and Node/BTP rounds love testing practical async JS event-loop semantics and React hook closure traps.',
        answerHtml:
          '<p>JavaScript runs single-threaded execution on a Call Stack drained alongside two prioritized queues: the <strong>Microtask Queue</strong> (Promises, <code>queueMicrotask</code>) and the <strong>Macrotask Queue</strong> (<code>setTimeout</code>, I/O callbacks).</p><ul><li><strong>Event Loop Priority:</strong> After every synchronous script or macrotask completes, the runtime drains the <strong>entire Microtask Queue</strong> (including newly chained <code>.then()</code> microtasks!) before picking the next macrotask or painting a frame.</li><li><strong>Stale Closure Trap in React:</strong><pre><code>useEffect(() =&gt; {\n  const id = setInterval(() =&gt; setCount(count + 1), 1000);\n  return () =&gt; clearInterval(id);\n}, []);</code></pre>Because the dependency array is <code>[]</code>, the interval callback captures the initial render\'s <code>count = 0</code> forever—repeatedly setting state to <code>0 + 1 = 1</code>!</li><li><strong>Clean Fixes:</strong> Use functional state updates <code>setCount(c =&gt; c + 1)</code> (which always receives the latest queued state without needing <code>count</code> in dependencies), or store mutable latest values in a <code>useRef</code> synced via effect.</li></ul>',
        followUp:
          'How can an infinite recursive Promise.resolve().then(...) chain completely freeze browser UI rendering whereas recursive setTimeout(..., 0) keeps the tab responsive?'
      },
      {
        topic: 'Web Security & Storage',
        difficulty: 'Medium',
        title: 'LocalStorage vs. SessionStorage vs. HttpOnly Cookies vs. HTTP Cache — Auth vs. AuthZ',
        prompt:
          'Compare LocalStorage, SessionStorage, and Cookies across lifetime, scope, capacity, and XSS/CSRF vulnerability surfaces. Explain where JWT/session tokens belong in enterprise web apps, and distinguish Authentication (AuthN) from Authorization (AuthZ) in microservice APIs.',
        whyAsked:
          'Directly matches SAP Labs web-architecture interviews testing secure client storage and enterprise IAM boundaries.',
        answerHtml:
          '<p>Never store sensitive authentication session tokens in Web Storage (<code>localStorage</code>/<code>sessionStorage</code>) if XSS defense matters; prefer <code>HttpOnly; Secure; SameSite</code> cookies.</p><ul><li><strong>Storage Comparison:</strong><ul><li><code>localStorage</code>: ~5–10 MB, persistent across tabs/restarts, synchronous JS access (readable by any injected XSS script!).</li><li><code>sessionStorage</code>: Scoped strictly to a single browser tab/origin session; cleared on tab close; still vulnerable to XSS.</li><li><code>Cookies</code>: ~4 KB, sent automatically by browser on matching origin/domain requests. Marking <code>HttpOnly</code> blocks JS <code>document.cookie</code> reads (XSS-safe), <code>Secure</code> enforces HTTPS, and <code>SameSite=Lax/Strict</code> + CSRF tokens block cross-site request forgery!</li></ul></li><li><strong>HTTP Cache Control:</strong> Use <code>Cache-Control: no-store</code> on authenticated PII responses so shared proxies/browser back-forward caches never persist sensitive enterprise data.</li><li><strong>AuthN vs. AuthZ:</strong> <strong>Authentication</strong> verifies identity ("Who are you?" via OIDC/SAML/JWT signature -&gt; <code>401 Unauthorized</code> on failure). <strong>Authorization</strong> verifies permissions ("Can you approve this invoice?" via RBAC/ABAC/tenant scopes -&gt; <code>403 Forbidden</code> on failure).</li></ul>',
        followUp:
          'Why do stateless JWTs still require a revocation strategy (short TTL + refresh-token rotation or deny-list) in enterprise SaaS?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Enterprise Billing ER Modeling, Outer Join Semantics, and ACID Durability via WAL',
        prompt:
          'Model an ER schema for Enterprise Subscriptions (Customers, Plans, Invoices, Payments supporting partial payments), write a query finding all customers who had zero paid invoices in Q1 (using LEFT JOIN safely), and explain how Write-Ahead Logging (WAL) guarantees Atomicity and Durability after sudden power loss.',
        whyAsked:
          'SAP builds mission-critical ERP/financial systems—relational rigor, outer-join pitfalls, and crash recovery are core expectations.',
        answerHtml:
          '<p>Preserve clean foreign-key cardinality and understand both query semantics and storage-engine crash recovery.</p><ul><li><strong>ER &amp; Partial Payments:</strong> Link <code>Customer 1:N Subscription 1:N Invoice</code> and <code>Invoice 1:N Payment</code> (many-to-one payments per invoice enable partial installments and refunds cleanly without duplicating invoice headers).</li><li><strong>LEFT JOIN Zero-Match Trap:</strong><pre><code>SELECT c.customer_id, c.name\nFROM Customers c\nLEFT JOIN Invoices i\n  ON c.customer_id = i.customer_id\n  AND i.status = \'PAID\'\n  AND i.issued_at &gt;= \'2025-01-01\' AND i.issued_at &lt; \'2025-04-01\'\nWHERE i.invoice_id IS NULL;</code></pre>Putting <code>i.status = \'PAID\'</code> in the <code>WHERE</code> clause would drop customers with zero invoices! Placing date/status filters inside the <code>ON</code> clause preserves unmatched customers so <code>WHERE i.invoice_id IS NULL</code> catches them accurately.</li><li><strong>WAL Crash Recovery:</strong> Before dirty data pages flush from buffer pool to disk, transaction modifications append sequentially to the durable <strong>Write-Ahead Log</strong>. On crash recovery, ARIES-style <strong>Redo</strong> replays committed transactions whose data pages hadn\'t flushed yet (Durability), and <strong>Undo</strong> rolls back uncommitted transactions whose dirty pages reached disk early (Atomicity).</li></ul>',
        followUp:
          'Why is sequential WAL append + delayed asynchronous data-page checkpointing far faster than synchronously flushing random B+ Tree heap pages on every commit?'
      },
      {
        topic: 'Core CS & OS/Networking',
        difficulty: 'Medium',
        title: 'Deadlock Coffman Conditions, Avoidance Tradeoffs, and TCP Congestion Control',
        prompt:
          'List all four Coffman conditions required for a deadlock and give practical software patterns that break each one. Then explain TCP Slow Start, Congestion Avoidance (AIMD), and Fast Retransmit upon 3 duplicate ACKs.',
        whyAsked:
          'Covers staple SAP Labs OS & Networking technical screen topics cleanly and practically.',
        answerHtml:
          '<p>Deadlocks require all four Coffman conditions simultaneously; breaking any single condition eliminates deadlock.</p><ul><li><strong>Breaking Coffman Conditions:</strong><ul><li><em>Mutual Exclusion:</em> Use lock-free atomics (CAS) or immutable snapshots where feasible.</li><li><em>Hold and Wait:</em> Acquire all needed locks atomically upfront or release held locks on failure.</li><li><em>No Preemption:</em> Use timed <code>tryLock(timeout)</code> and back off with jitter.</li><li><em>Circular Wait:</em> Enforce a strict global total ordering on lock IDs (most practical in enterprise codebases!).</li></ul></li><li><strong>TCP Congestion Control:</strong> Sender tracks <code>cwnd</code> (congestion window) capped by receiver <code>rwnd</code>. In <strong>Slow Start</strong>, <code>cwnd</code> doubles per RTT (exponential) until hitting <code>ssthresh</code>, then switches to <strong>Congestion Avoidance</strong> (+1 MSS per RTT, linear additive increase). On <strong>3 Duplicate ACKs</strong> (mild loss, packets still flowing), TCP performs Fast Retransmit and halves <code>cwnd</code> (AIMD multiplicative decrease) instead of resetting all the way to 1 MSS as happens on RTO timeout!</li></ul>',
        followUp:
          'Why does TCP BBR measure bottleneck bandwidth and min-RTT instead of waiting for packet-loss drops to infer congestion?'
      },
      {
        topic: 'Analytical & Algorithmic Reasoning',
        difficulty: 'Medium',
        title: 'Information-Theoretic Decision Trees for Classic Balance-Scale Weighing Puzzles',
        prompt:
          'You have 8 identical-looking coins where 1 coin is slightly heavier, and a two-pan balance scale: find the minimum worst-case weighings required and prove it. Next, generalize the information-theoretic bound for 12 coins where 1 coin differs in weight (unknown whether heavier or lighter) in 3 weighings.',
        whyAsked:
          'SAP Labs Round 2 often throws balance-scale puzzles to check ternary decision-tree reasoning (3 outcomes per weighing) rather than binary halving.',
        answerHtml:
          '<p>A two-pan balance yields <strong>3 distinct outcomes</strong> per weighing (Left heavier, Right heavier, Balanced), giving <code>3^W</code> distinguishable states in <code>W</code> weighings.</p><ul><li><strong>8 Coins (1 Known Heavy):</strong> Binary 4-vs-4 splitting takes 3 weighings, which is suboptimal! Instead divide into <strong>3 vs. 3 vs. 2</strong>:<ul><li>Weigh 3 against 3. If balanced, the heavy coin is among the 2 remaining coins -&gt; weigh 1 vs. 1 (2 weighings total).</li><li>If unbalanced, take the heavier group of 3 -&gt; weigh 1 vs. 1 (if balanced, the third coin is heavy) -&gt; <strong>2 weighings worst-case</strong> (<code>3^2 = 9 &gt;= 8</code>).</li></ul></li><li><strong>12 Coins (Heavy OR Light Unknown):</strong> There are <code>12 * 2 = 24</code> distinct failure hypotheses, fitting within <code>3^3 = 27</code> ternary leaves! Weigh <strong>4 vs. 4</strong> first (leaving 4 aside): if balanced, test 3 of the 4 unknowns against 3 known-good coins to identify both coin and sign in 2 more steps; if unbalanced, rotate subsets asymmetrically across Left/Right/Table in step 2 so each outcome narrows to at most 3 remaining coin-sign possibilities resolved in step 3.</li></ul>',
        followUp:
          'What is the maximum number of coins solvable in 3 weighings if you DO NOT have an extra reference good coin and direction is unknown?'
      },
      {
        topic: 'Behavioral & Program Fit',
        difficulty: 'Medium',
        title: 'Balancing Concurrent M.Tech Academic Rigor with Production Delivery (Scholar@SAP)',
        prompt:
          'For Scholar@SAP (or Dev Associate roles involving parallel upskilling), how do you plan and sustain commitment across 4 years of concurrent work deliverables and BITS M.Tech coursework without dropping engineering quality?',
        whyAsked:
          'SAP Labs HR and Managerial rounds explicitly screen for realistic time-management maturity and long-term commitment to the Scholar@SAP work-integrated program.',
        answerHtml:
          '<p>Demonstrate structured calendar discipline, clear expectation setting with managers, and linking academic rigor back to work impact.</p><ul><li><strong>Structured Time-Blocking:</strong> Explain how you separate deep weekday sprint execution from dedicated evening/weekend coursework blocks—showing prior experience juggling demanding technical internships, hackathons, or lab leadership alongside university exams cleanly.</li><li><strong>Transparent Sprint Planning:</strong> Never hide exam crunches until the last minute; communicate academic milestone dates weeks ahead so sprint capacity is planned accurately with teammates.</li><li><strong>Mutual Reinforcement:</strong> Connect M.Tech systems/AI/database theory directly to improving production ERP/BTP services rather than treating work and study as competing silos.</li></ul>',
        followUp:
          'Describe a past crunch week where two major technical deadlines collided—how did you prioritize without missing either commitment?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Developer Associate (SAP BTP & Cloud ERP)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium',
        verdict: 'Offer Extended',
        overview:
          'Started with a two-part OA containing two straightforward-to-medium coding problems, core CS MCQs, and a consistency/psychometric survey. Two technical rounds plus an HR/Managerial conversation focused heavily on clean array/tree coding, web browser internals, JS closures, and SQL joins.',
        rounds: [
          {
            name: 'Online Assessment (Coding + Core CS + Psychometric)',
            duration: '90 mins',
            summary:
              'Solved partial sorting and stable zero compaction cleanly, plus 20 CS MCQs and a behavioral consistency check.',
            actualQuestions: [
              'Sort first K elements ascending and remaining N-K descending.',
              'Move zeros to end preserving relative order of non-zeros.'
            ]
          },
          {
            name: 'Technical Round 1 — DSA & Resume Walkthrough',
            duration: '45 mins',
            summary:
              'Coded recursive leaf pruning in binary trees, proved Floyd cycle detection, and walked through React project state bugs.',
            actualQuestions: [
              'Delete all leaf nodes matching target value recursively.',
              'Explain React stale closure bugs inside useEffect intervals.'
            ]
          },
          {
            name: 'Technical Round 2 — Web Stack, DBMS & Puzzles',
            duration: '50 mins',
            summary:
              'Deep discussion on URL-to-render browser pipeline, LocalStorage vs. HttpOnly cookies, LEFT JOIN edge cases, and the 8-coin weighing puzzle.',
            actualQuestions: [
              'Trace complete browser rendering from URL press to GPU compositing.',
              'Write a LEFT JOIN query finding customers with zero paid Q1 invoices.',
              'Minimum weighings to find 1 heavy coin among 8.'
            ]
          },
          {
            name: 'Managerial & HR Alignment',
            duration: '30 mins',
            summary:
              'Discussed long-term learning goals, team conflict resolution, and willingness to relocate/work hybrid.',
            actualQuestions: [
              'Tell me about a time you learned a new stack quickly under project pressure.'
            ]
          }
        ],
        takeaways: [
          'SAP Labs asks broader full-stack/web fundamentals (DOM, CSSOM, closures, cookies, AuthN vs. AuthZ) than most DSA-only product interviews.',
          'Always clarify ambiguous sorting/partitioning constraints upfront before writing code.',
          'Answer the OA psychometric/behavioral questions consistently and honestly—contradictory answers across repeated traits trigger automated flags.'
        ]
      },
      {
        trackLabel: 'Scholar@SAP Work-Integrated M.Tech Track Selection',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Challenge / Fast-Track',
        difficulty: 'Medium',
        verdict: 'PPO Converted',
        overview:
          'Entered via campus Scholar@SAP screening combining coding, core CS, and managerial commitment validation for the 4-year work-integrated BITS M.Tech program.',
        rounds: [
          {
            name: 'Scholar@SAP Online Assessment',
            duration: '90 mins',
            summary:
              'Completed two array/string coding questions, core OS/DBMS/CN MCQs, and the consistency psychometric survey.',
            actualQuestions: [
              'Move zeros to the end of an array preserving relative order.',
              'Identify deadlock Coffman conditions and TCP congestion phases.'
            ]
          },
          {
            name: 'Technical Round 1 — DSA & Core CS',
            duration: '45 mins',
            summary:
              'Solved single-pass second largest element with duplicate guards and compared HashSet vs. Floyd cycle detection.',
            actualQuestions: [
              'Find second largest distinct element in single O(N) pass.',
              'Compare HashSet vs. Floyd cycle detection tradeoffs.'
            ]
          },
          {
            name: 'Design, DBMS & Scholar Commitment Panel',
            duration: '50 mins',
            summary:
              'Designed an enterprise subscription ER schema, explained WAL crash recovery, and discussed balancing M.Tech study alongside sprint work.',
            actualQuestions: [
              'Design ER schema for recurring subscriptions and partial invoice payments.',
              'How do you plan to manage weekend M.Tech classes alongside sprint delivery?'
            ]
          }
        ],
        takeaways: [
          'Show genuine enthusiasm and a concrete weekly schedule plan if interviewing for Scholar@SAP—commitment fit is heavily weighted.',
          'Review ACID, WAL durability, and ER modeling carefully for ERP-focused teams.',
          'Practice classic 2-pan balance scale and logical deduction puzzles so you reason calmly aloud.'
        ]
      },
      {
        trackLabel: 'Off-Campus Associate Developer (S/4HANA Full-Stack Loop)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared OA and Round 1 DSA smoothly, then missed the offer in Round 2 after confusing microtask vs. macrotask execution order, placing JWTs in localStorage without addressing XSS, and filtering a LEFT JOIN inside WHERE.',
        rounds: [
          {
            name: 'Online Assessment (Coding + Web/CS MCQs)',
            duration: '90 mins',
            summary:
              'Passed two DSA coding tasks and core DBMS/networking multiple-choice questions.',
            actualQuestions: [
              'Partial directional sorting of first K ascending and N-K descending.',
              'Distinguish AuthN vs. AuthZ HTTP status codes and cache-control headers.'
            ]
          },
          {
            name: 'Technical Round 1 — DSA',
            duration: '45 mins',
            summary:
              'Solved Quickselect with 3-way partition and tree pruning smoothly.',
            actualQuestions: [
              'K-th largest element in unsorted array handling heavy duplicates.',
              'Prune target-value leaves recursively from binary tree.'
            ]
          },
          {
            name: 'Technical Round 2 — Web, JS & SQL (Rejection Trigger)',
            duration: '55 mins',
            summary:
              'Missed Promise microtask draining order before setTimeout, recommended localStorage for auth tokens without XSS mitigation, and wrote a broken LEFT JOIN query filtering right-table status inside WHERE.',
            actualQuestions: [
              'Trace synchronous + Promise.then + setTimeout output order.',
              'Compare LocalStorage vs. HttpOnly Cookies for session tokens.',
              'SQL LEFT JOIN finding zero-invoice customers in Q1.'
            ]
          }
        ],
        takeaways: [
          'Remember the golden LEFT JOIN rule: filters on the optional right table belong in the ON clause, while WHERE checks IS NULL.',
          'Understand JS Event Loop microtask priority and React hook closure capture thoroughly for full-stack SAP interviews.',
          'Always justify client token storage through XSS vs. CSRF threat models rather than picking localStorage by habit.'
        ]
      }
    ]
  },

  freshworks: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Cascading Adjacent Duplicate String Elimination (e.g., ABBABCC -> B) via Stack vs. Recursion',
        prompt:
          'Given a string S of length N (up to 10^5), repeatedly remove all adjacent duplicate characters (two or more identical consecutive characters, or clarify exact pair-removal vs. group-removal rules!) until no more adjacent duplicates remain—for example turning <code>ABBABCC</code> into <code>B</code>. Solve in O(N) time and compare against naive recursive string slicing.',
        whyAsked:
          'A signature Freshworks coding screen question testing whether candidates catch cascading merges ("ABBA" -> "AA" -> "") in a single O(N) stack pass.',
        answerHtml:
          '<p>First clarify whether <em>all</em> adjacent runs of length &gt;= 2 collapse simultaneously (group removal: <code>ABBBAC -&gt; AAC -&gt; C</code>) or strictly pairs cancel (<code>ABBBAC -&gt; ABAC</code>), because <code>ABBABCC -&gt; B</code> follows pair/run cascading!</p><ul><li><strong>Pair-Removal O(N) Stack (<code>AA -&gt; ""</code>):</strong> Maintain a character stack (or mutable <code>StringBuilder</code> used as a stack). For each char <code>c</code>: if stack is non-empty and <code>stack.peek() == c</code>, pop; else push <code>c</code>. On <code>ABBABCC</code>: push <code>A</code>, push <code>B</code>, pop <code>B</code> (<code>BB</code> cancels!), push <code>A</code> -&gt; pops <code>A</code> (<code>AA</code> cancels!), push <code>B</code>, push <code>C</code> -&gt; pops <code>C</code> (<code>CC</code> cancels!) =&gt; remaining stack is <code>"B"</code>!</li><li><strong>Group-Removal Variant (Runs of <code>&gt;= 2</code> or <code>&gt;= K</code>):</strong> Store pairs <code>(char, count)</code> on the stack. Note a tricky case for full run-removal (<code>ABBBA</code> -&gt; <code>AA</code> -&gt; <code>""</code>): if <code>c != stack.peek().char</code> and <code>stack.peek().count &gt;= 2</code>, pop the completed run before testing <code>c</code> against the newly exposed top! Flush a trailing run at string end.</li><li><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(N)</code> space—beating naive recursive re-scanning which degrades to <code>O(N^2)</code> on nested palindromes like <code>abcddcba</code>.</li></ul>',
        followUp:
          'How do you generalize the (char, count) stack cleanly for Candy Crush 1D where any contiguous group of K or more identical characters collapses?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Adding Arbitrary-Precision Numbers Represented as Doubly Linked Lists',
        prompt:
          'Two non-negative integers of up to 10^5 digits are stored in two doubly linked lists (most significant digit at head, least significant digit at tail). Return a new doubly linked list representing their sum without converting to built-in BigInteger/integers and without mutating either input list.',
        whyAsked:
          'Freshworks tests doubly-linked-list tail traversal, unequal-length alignment, final carry propagation, and leading-zero invariants.',
        answerHtml:
          '<p>Exploit the doubly linked list\'s <code>prev</code> pointers to walk backward from both tails directly—avoiding extra stacks or list reversals!</p><ul><li><strong>Locate Tails:</strong> Walk <code>p1</code> to the tail of list 1 and <code>p2</code> to the tail of list 2 in <code>O(N + M)</code>.</li><li><strong>Backward Carry Addition:</strong> Maintain <code>carry = 0</code> and prepend newly allocated result nodes at the front of the output DLL while <code>p1 != null || p2 != null || carry &gt; 0</code>:<ul><li><code>d1 = (p1 != null) ? p1.val : 0</code>; <code>d2 = (p2 != null) ? p2.val : 0</code>;</li><li><code>sum = d1 + d2 + carry</code>; prepend node <code>sum % 10</code> and update <code>carry = sum / 10</code>.</li><li>Advance <code>p1 = p1?.prev</code>, <code>p2 = p2?.prev</code>.</li></ul></li><li><strong>Edge Cases:</strong> Leading zeros on input (strip leading zeros except keeping a single <code>0</code> node if total is zero), and ensure both <code>next</code> and <code>prev</code> pointers on the returned DLL are wired symmetrically!</li><li><strong>Complexity:</strong> <code>O(max(N, M))</code> time and <code>O(1)</code> auxiliary space beyond the output list.</li></ul>',
        followUp:
          'What if the lists are SINGLY linked lists instead of doubly linked, and you are forbidden from reversing the input lists?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Validating a Binary Search Tree Under Duplicate-Key and 32-Bit Integer Boundary Edge Cases',
        prompt:
          'Write a function to verify whether a binary tree is a valid Binary Search Tree. Handle nodes holding <code>Integer.MIN_VALUE</code> or <code>Integer.MAX_VALUE</code> without false positives, and discuss how duplicate keys change the validation invariant.',
        whyAsked:
          'Classic Freshworks trap where naive <code>node.left.val &lt; node.val</code> checks fail on deeper subtrees and 32-bit INT_MIN/INT_MAX sentinels fail.',
        answerHtml:
          '<p>Checking only immediate children fails on counterexamples like <code>[5, 1, 6, null, null, 3, 7]</code> where <code>3 &lt; 6</code> locally yet violates ancestor <code>5</code>. Enforce ancestor bounds <code>(minBound, maxBound)</code> down every path.</p><ul><li><strong>Sentinel-Free Range Validation:</strong> Use nullable <code>Integer min, Integer max</code> (or 64-bit <code>long</code> bounds <code>[Long.MIN_VALUE, Long.MAX_VALUE]</code>) so <code>Integer.MIN_VALUE</code> and <code>Integer.MAX_VALUE</code> node values validate accurately!</li><li><strong>Recursion:</strong> Verify <code>(min == null || node.val &gt; min) &amp;&amp; (max == null || node.val &lt; max)</code>, then recurse left with <code>(min, node.val)</code> and right with <code>(node.val, max)</code>.</li><li><strong>Alternative Inorder Check:</strong> Iterative inorder traversal tracking <code>prevNode</code> (never primitive sentinel!) checking <code>prevNode.val &lt; curr.val</code> uses zero range arithmetic.</li><li><strong>Duplicate Keys Twist:</strong> If convention allows <code>left &lt;= root &lt; right</code>, strictly enforce <code>node.val &lt;= max</code> on left-subtree bound and <code>node.val &gt; min</code> on right-subtree bound—wait: an iterative inorder check <code>prev &lt;= curr</code> cannot distinguish a duplicate in the left child from an illegal duplicate in the right child! Range bounds handle asymmetric duplicate rules cleanly.</li></ul>',
        followUp:
          'Given a Binary Tree that is NOT a valid BST, how do you find the size (or sum) of the largest subtree that IS a valid BST in O(N) time?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Lowest Common Ancestor in Binary Trees with Missing-Node Verification',
        prompt:
          'Given the root of a general binary tree (not necessarily a BST) and two node values p and q, find their Lowest Common Ancestor (LCA). Crucially, handle the case where either p or q might NOT exist in the tree at all.',
        whyAsked:
          'Freshworks interviewers routinely add the missing-node twist because standard textbook LCA silently returns p when q is absent from the tree!',
        answerHtml:
          '<p>Standard one-pass LCA assumes both <code>p</code> and <code>q</code> exist in the tree—returning a non-null node early as soon as <code>p</code> is matched, which wrongly returns <code>p</code> if <code>q</code> is missing.</p><ul><li><strong>Safe Two-Flag Postorder Traversal:</strong> Track booleans <code>foundP</code> and <code>foundQ</code> while running full postorder recursion (never short-circuiting before visiting children when <code>node.val == p</code> or <code>q</code>!).</li><li><strong>Postorder Logic:</strong> Always compute <code>left = dfs(node.left)</code> and <code>right = dfs(node.right)</code> first. Then check if <code>node</code> matches <code>p</code> or <code>q</code> (updating <code>foundP/foundQ</code> and returning <code>node</code>). If both <code>left != null &amp;&amp; right != null</code>, <code>node</code> is the LCA! Otherwise return <code>left != null ? left : right</code>.</li><li><strong>Final Guard:</strong> Return the candidate LCA only if <code>foundP &amp;&amp; foundQ</code>; otherwise return <code>null</code>.</li><li><strong>Complexity:</strong> Single <code>O(N)</code> pass, <code>O(H)</code> recursion space.</li></ul>',
        followUp:
          'How do you answer 10^5 online LCA queries on a static tree of 10^5 nodes in O(log N) per query (Binary Lifting or Euler Tour RMQ)?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Linear-Time Pair-Sum Variations with Duplicates and K-th Largest Unsorted Selection',
        prompt:
          'Given an unsorted array of N integers and target T, count the total number of index pairs (i < j) summing to T in O(N) time (handling duplicates like [3, 3, 3] with T = 6 cleanly), and also count unique value pairs summing to T. Compare against two-pointer sorted approaches.',
        whyAsked:
          'Tests hash-map frequency accumulation ordering and distinguishing index-pair counting from unique-value pair counting.',
        answerHtml:
          '<p>Use single-pass complement frequency accumulation to avoid double-counting or half-value self-pairing bugs.</p><ul><li><strong>Counting All Index Pairs <code>(i &lt; j)</code> in O(N):</strong> Maintain <code>freq</code> map as you scan left to right. Before inserting <code>x = A[i]</code>, add <code>freq.getOrDefault(T - x, 0)</code> to <code>pairCount</code> (use 64-bit <code>long</code>!), THEN increment <code>freq[x]++</code>. For <code>[3, 3, 3]</code> and <code>T = 6</code>, this adds <code>0 + 1 + 2 = 3</code> naturally without dividing by 2 or worrying about <code>3 + 3</code> self-pairing!</li><li><strong>Unique Value Pairs in O(N):</strong> Store values in a <code>seen</code> set and track <code>usedPairs</code> (or normalize <code>min(x, T-x)</code> in a <code>foundLow</code> set) so <code>(3, 3)</code> only counts once when <code>freq[3] &gt;= 2</code>.</li><li><strong>Sorted Two-Pointer Trade-Off:</strong> When <code>O(1)</code> extra memory is mandatory and mutating order is allowed, sort in <code>O(N log N)</code> and run converging <code>lo/hi</code> pointers, multiplying duplicate block counts <code>cntLeft * cntRight</code> (or <code>cnt * (cnt - 1) / 2</code> when <code>A[lo] == A[hi]</code>).</li></ul>',
        followUp:
          'How do you count 4-sum quadruplets across four independent arrays A, B, C, D of size N in O(N^2) time?'
      },
      {
        topic: 'System / Machine Coding',
        difficulty: 'Hard',
        title: 'In-Memory Transactional Key-Value Store Supporting BEGIN, COMMIT, ROLLBACK, and TTL',
        prompt:
          'Design and code an interactive/API-driven in-memory Key-Value Store supporting <code>SET k v [ttl]</code>, <code>GET k</code>, <code>DELETE k</code>, <code>COUNT v</code> (number of keys holding value v), and nested transactions (<code>BEGIN</code>, <code>ROLLBACK</code>, <code>COMMIT</code>). Analyze space efficiency when nested transactions touch only a few keys.',
        whyAsked:
          'Directly mirrors Freshworks\' signature Machine Coding / Advanced Coding round, testing layered state diffs, tombstone deletions, and reverse index consistency.',
        answerHtml:
          '<p>Never clone the entire key-value store on <code>BEGIN</code> (which costs <code>O(N)</code> per transaction!). Instead, maintain a <strong>stack of delta transaction frames</strong> (or undo logs).</p><ul><li><strong>Layered Transaction Stack (Write-Delta Frames):</strong> Maintain base store <code>globalMap</code> and a stack of active transaction maps <code>txStack</code>. On <code>SET(k, v)</code> or <code>DELETE(k)</code> inside a transaction, write <code>(v, expiry)</code> or a <strong><code>TOMBSTONE</code> sentinel</strong> strictly into the top frame <code>txStack.peek()</code>.</li><li><strong>Reads (<code>GET k</code>):</strong> Scan from top of <code>txStack</code> downward to <code>globalMap</code>; return the first hit—returning <code>null</code> immediately if a <code>TOMBSTONE</code> or expired TTL is encountered first!</li><li><strong><code>ROLLBACK</code> &amp; <code>COMMIT</code>:</strong> <code>ROLLBACK</code> simply pops and discards the top frame in <code>O(1)</code>! <code>COMMIT</code> merges the top frame into its parent frame (or into <code>globalMap</code> if outermost), applying deletes and updating a secondary <code>valueCountMap</code> incrementally for <code>O(1)</code> <code>COUNT v</code> queries!</li><li><strong>Gotcha:</strong> Updating <code>COUNT v</code> accurately inside nested transactions requires tracking net value-count deltas per transaction frame—or storing per-key undo entries <code>(key, previousValueEntry)</code> in an undo log per transaction so reads remain <code>O(1)</code> directly against the live map while rollback replays only modified keys in reverse!</li></ul>',
        followUp:
          'Compare the Write-Delta Stack vs. Undo-Log Mutation design when READs happen 100x more often than nested transactions.'
      },
      {
        topic: 'Core CS & SQL Engineering',
        difficulty: 'Medium-Hard',
        title: 'Multi-Table SaaS Helpdesk Analytics Using LEFT JOIN, GROUP BY, HAVING, and Index Tuning',
        prompt:
          'Given Freshdesk-style tables <code>Agents(agent_id, team_id, name)</code>, <code>Tickets(ticket_id, agent_id, status, priority, created_at, resolved_at)</code>, write a SQL query returning all teams and agents who resolved at least 10 high-priority tickets in the last 30 days alongside their average resolution hours—including agents with 0 tickets when threshold is relaxed—and design indexes to avoid full table scans.',
        whyAsked:
          'Freshworks Round 2 heavily tests real-world multi-table SaaS SQL queries (JOIN + GROUP BY + HAVING vs. WHERE) and query optimization.',
        answerHtml:
          '<p>Separate row-level pre-aggregation filters (<code>WHERE</code> / <code>JOIN ... ON</code>) from post-aggregation group filters (<code>HAVING</code>) cleanly.</p><pre><code>SELECT a.agent_id, a.name,\n       COUNT(t.ticket_id) AS resolved_count,\n       ROUND(AVG(TIMESTAMPDIFF(HOUR, t.created_at, t.resolved_at)), 2) AS avg_hours\nFROM Agents a\nLEFT JOIN Tickets t\n  ON a.agent_id = t.agent_id\n  AND t.status = \'RESOLVED\'\n  AND t.priority = \'HIGH\'\n  AND t.resolved_at &gt;= NOW() - INTERVAL 30 DAY\nGROUP BY a.agent_id, a.name\nHAVING COUNT(t.ticket_id) &gt;= 10\nORDER BY resolved_count DESC;</code></pre><ul><li><strong>Why Filter Inside <code>ON</code> When Keeping Zero-Ticket Agents:</strong> Filtering <code>t.priority = \'HIGH\'</code> in <code>WHERE</code> drops unmatched <code>NULL</code> rows from <code>LEFT JOIN</code>; placing ticket predicates inside <code>ON</code> preserves every agent so changing <code>HAVING</code> threshold to <code>&gt;= 0</code> works seamlessly!</li><li><strong>Count Gotcha:</strong> Always use <code>COUNT(t.ticket_id)</code> rather than <code>COUNT(*)</code> with <code>LEFT JOIN</code>, because <code>COUNT(*)</code> counts unmatched <code>NULL</code> right-side rows as <code>1</code> instead of <code>0</code>!</li><li><strong>Index Design:</strong> Create a composite covering index on <code>Tickets(status, priority, resolved_at, agent_id, created_at)</code> (or <code>(agent_id, status, priority, resolved_at)</code> if filtered by specific team agents) so the date-range + status scan runs purely inside the index.</li></ul>',
        followUp:
          'When would you pre-aggregate daily agent metrics into a materialized summary table instead of scanning live Tickets rows?'
      },
      {
        topic: 'Core CS & Database Theory',
        difficulty: 'Medium',
        title: 'Schema Normalization (1NF to BCNF) vs. Controlled Denormalization for SaaS Ticket Feeds',
        prompt:
          'Walk through normalizing an unnormalized helpdesk ticket export table up through 1NF, 2NF, 3NF, and BCNF using concrete functional dependencies. Then explain when you intentionally denormalize a field (like <code>latest_reply_preview</code> or <code>unread_count</code>) in production SaaS feeds.',
        whyAsked:
          'Checks clear mastery of normalization anomalies alongside pragmatic SaaS read-latency engineering.',
        answerHtml:
          '<p>Normalization eliminates insertion, update, and deletion anomalies by ensuring every non-key attribute depends on "the key, the whole key, and nothing but the key."</p><ul><li><strong>1NF -&gt; BCNF Progression:</strong><ul><li><strong>1NF:</strong> Atomic columns, no repeating comma-separated tag arrays inside a single column.</li><li><strong>2NF:</strong> Remove partial dependencies on composite primary keys (e.g., <code>agent_name</code> depending only on <code>agent_id</code> inside <code>(ticket_id, agent_id)</code> moves to <code>Agents</code>).</li><li><strong>3NF:</strong> Remove transitive dependencies among non-key attributes (<code>ticket_id -&gt; company_id -&gt; company_tier</code> splits <code>company_tier</code> out into <code>Companies</code>).</li><li><strong>BCNF:</strong> Every non-trivial functional dependency <code>X -&gt; Y</code> has <code>X</code> as a superkey—resolving edge cases where overlapping candidate keys exist.</li></ul></li><li><strong>Controlled SaaS Denormalization:</strong> Storing <code>reply_count</code> or <code>last_customer_reply_at</code> directly on <code>Tickets</code> avoids scanning millions of <code>TicketComments</code> rows on every agent inbox page load. Protect consistency via transactional updates or idempotent background reconciliation jobs.</li></ul>',
        followUp:
          'What anomaly happens if an agent updates a ticket reply count asynchronously without an idempotency check during retry?'
      },
      {
        topic: 'Core CS & Java Internals',
        difficulty: 'Medium-Hard',
        title: 'JVM Generational Garbage Collection, Memory Leak Patterns, and Safe Upcasting/Downcasting',
        prompt:
          'Explain how JVM Generational GC (Eden, Survivor S0/S1, Old Gen, and G1GC regions) manages object lifecycles, describe three real ways a Java backend leaks memory despite automatic GC, and clarify runtime <code>ClassCastException</code> pitfalls during Upcasting vs. Downcasting.',
        whyAsked:
          'Freshworks Java/Ruby backend interviews probe production JVM memory behavior and OOP type-safety details.',
        answerHtml:
          '<p>Garbage collection reclaims unreachable objects—not objects accidentally kept reachable via forgotten references.</p><ul><li><strong>Generational &amp; G1GC Mechanics:</strong> New allocations bump-allocate into <strong>Eden</strong> (TLABs per thread). Minor GC evacuates live objects between Survivor spaces (<code>S0 &lt;-&gt; S1</code>), aging survivors into <strong>Old Gen</strong>. <strong>G1GC</strong> partitions the heap into equal regions (Young/Old/Humongous) and collects regions with the highest garbage density first to meet predictable pause-time targets (<code>MaxGCPauseMillis</code>).</li><li><strong>Common Java Memory Leaks:</strong> (1) Unbounded static caches/maps or missing <code>evict</code> policies, (2) <code>ThreadLocal</code> values not cleared via <code>remove()</code> on pooled worker threads, (3) Unclosed streams/listeners or non-static inner classes capturing outer references.</li><li><strong>Upcasting vs. Downcasting:</strong> Upcasting (<code>Dog -&gt; Animal</code>) is implicit and always safe. Downcasting (<code>Animal -&gt; Dog</code>) requires explicit cast and throws <code>ClassCastException</code> at runtime if the actual heap instance is a <code>Cat</code>—guard with Java pattern matching <code>if (animal instanceof Dog d)</code> before accessing subclass methods.</li></ul>',
        followUp:
          'Why can forgetting ThreadLocal.remove() in a Tomcat/Spring servlet thread pool leak gigabytes over days even with weak-key ThreadLocalMap entries?'
      },
      {
        topic: 'Core CS & Web Fundamentals',
        difficulty: 'Medium',
        title: 'End-to-End HTTP/2 Request Lifecycle, DNS Caching Layers, and Reverse-Proxy Load Balancing',
        prompt:
          'Trace an API call from browser/mobile client through multi-tier DNS caches, CDN/reverse proxy (Nginx/Envoy), L4 vs. L7 load balancing, and backend connection pooling. Explain why HTTP/2 multiplexing cuts connection overhead compared to HTTP/1.1.',
        whyAsked:
          'Checks solid web infrastructure fluency expected of Freshworks full-stack and backend engineers.',
        answerHtml:
          '<p>Modern SaaS edge tiers terminate TLS and multiplex requests efficiently before forwarding pooled persistent connections upstream.</p><ul><li><strong>DNS Resolution Hierarchy:</strong> Client checks browser DNS cache -&gt; OS resolver -&gt; local router/ISP cache -&gt; recursive lookup respecting TTLs (remember lowering TTL before blue/green DNS cutovers!).</li><li><strong>HTTP/1.1 vs. HTTP/2:</strong> HTTP/1.1 limits browsers to ~6 parallel TCP connections per origin due to head-of-line request ordering; HTTP/2 sends binary interleaved <strong>frames/streams</strong> over a single persistent TCP+TLS connection with HPACK header compression.</li><li><strong>L4 vs. L7 Load Balancing:</strong> L4 routes packets purely on IP/port (fast, zero TLS decryption); L7 terminates TLS, inspects HTTP paths/tenant headers (<code>X-Tenant-ID</code>), enforces rate limits, and routes <code>/api/v2/*</code> to dedicated microservices over keep-alive upstream pools.</li></ul>',
        followUp:
          'If an L7 reverse proxy pools HTTP/1.1 keep-alive connections to backend servers, what subtle race condition occurs if the backend closes an idle socket right as the proxy writes a new request?'
      },
      {
        topic: 'Analytical & Algorithmic Reasoning',
        difficulty: 'Medium',
        title: 'Generalizing the Egg Drop Problem to K Eggs and N Floors via Dynamic Programming',
        prompt:
          'Beyond the classic 2-egg 100-floor puzzle, generalize the minimum worst-case drops needed for K eggs and N floors (e.g., K <= 100, N <= 10^4). Derive the optimal O(K * log N) DP formulation that flips the state definition from "floors -> drops" to "drops -> max reachable floors".',
        whyAsked:
          'Freshworks frequently transitions from the classic 2-egg interview puzzle into the general DP formulation to test state inversion.',
        answerHtml:
          '<p>Standard DP <code>dp[k][n] = 1 + min_x max(dp[k-1][x-1], dp[k][n-x])</code> takes <code>O(K * N^2)</code> (or <code>O(K * N log N)</code> with binary search on <code>x</code>). Inverting the DP table cuts complexity dramatically.</p><ul><li><strong>State Inversion (Moves x Eggs -> Max Floors):</strong> Define <code>reach[m][k]</code> = maximum number of floors we can test deterministically using at most <code>m</code> moves and <code>k</code> eggs.</li><li><strong>Recurrence:</strong> On our first drop from an optimal floor, either the egg breaks (leaving <code>m - 1</code> moves and <code>k - 1</code> eggs below, checking <code>reach[m-1][k-1]</code> floors) or survives (checking <code>reach[m-1][k]</code> floors above), plus the current floor itself! Thus:<pre><code>reach[m][k] = 1 + reach[m - 1][k - 1] + reach[m - 1][k]</code></pre></li><li><strong>Space Optimization &amp; Complexity:</strong> Maintain a 1D array <code>dp[k]</code> updated backward from <code>K</code> down to <code>1</code> each move <code>m</code> until <code>dp[K] &gt;= N</code>. Because <code>dp[K]</code> grows at least exponentially until <code>m</code> exceeds <code>K</code>, the loop terminates in at most <code>O(log N)</code> moves when <code>K</code> is large, taking <code>O(K * M)</code> time and <code>O(K)</code> space!</li></ul>',
        followUp:
          'Prove why for K >= ceil(log2(N + 1)), the optimal minimum drops equals binary search ceil(log2(N + 1)).'
      },
      {
        topic: 'Behavioral & SaaS Craft',
        difficulty: 'Medium',
        title: 'Responding to a High-Severity Multi-Tenant Latency Spike During Peak Support Hours',
        prompt:
          'Suppose a deployment you authored causes p99 latency on the ticket-creation API to jump from 120 ms to 4.5 seconds across enterprise tenants during peak morning hours. Walk through your exact triage, rollback, communication, and post-mortem steps.',
        whyAsked:
          'Evaluates calm incident ownership, customer empathy, and pragmatic craftsmanship valued in Freshworks SaaS teams.',
        answerHtml:
          '<p>Prioritize rapid customer recovery over root-cause perfection during active customer impact.</p><ul><li><strong>Immediate Containment:</strong> Correlate spike timestamp directly against recent deploys/feature flags; roll back the release or disable the offending feature flag immediately to restore p99 latency within minutes rather than debugging live in prod.</li><li><strong>Structured Telemetry Triage:</strong> Once traffic stabilizes, inspect APM traces, slow SQL logs (missing composite index or accidental N+1 query inside a loop), and JVM GC pauses/thread-pool queues in staging/shadow traffic.</li><li><strong>Blameless Prevention:</strong> Add query-count assertions / synthetic load regression checks in CI, tighten canary latency rollback thresholds, and share a clear blameless post-mortem with action items and owners.</li></ul>',
        followUp:
          'How do you decide whether a failing migration can be rolled back cleanly versus needing a forward fix?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Software Engineer (Freshdesk Core Backend)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Opened with a 90-minute HackerRank OA of three coding tasks. Shortlisted candidates completed an interactive machine-coding assignment building an in-memory Key-Value store with transactions, followed by two technical interviews covering DSA, complex SQL joins, Java GC, and the Egg Drop puzzle.',
        rounds: [
          {
            name: 'HackerRank Online Assessment',
            duration: '90 mins',
            summary:
              'Three coding problems covering cascading string duplicate elimination, pair-sum counting, and tree validation.',
            actualQuestions: [
              'Collapse cascading adjacent duplicates in strings (ABBABCC -> B).',
              'Count index pairs summing to target T with duplicates.'
            ]
          },
          {
            name: 'Machine Coding / Advanced Assignment',
            duration: '90 mins',
            summary:
              'Implemented an interactive in-memory Key-Value Store supporting SET, GET, DELETE, COUNT, and nested BEGIN/COMMIT/ROLLBACK.',
            actualQuestions: [
              'Build an in-memory transactional Key-Value Store with O(1) rollback and COUNT support.'
            ]
          },
          {
            name: 'Technical Round 1 — DSA & SQL Mastery',
            duration: '60 mins',
            summary:
              'Walked through machine-coding design decisions, coded arbitrary-precision DLL addition, and wrote a multi-table Freshdesk analytics SQL query.',
            actualQuestions: [
              'Add two numbers represented as doubly linked lists without mutating inputs.',
              'Write LEFT JOIN + GROUP BY + HAVING query on Agents and Tickets with index tuning.'
            ]
          },
          {
            name: 'Technical Round 2 & HR — Java, Web & Puzzles',
            duration: '50 mins',
            summary:
              'Probed JVM generational GC memory leaks, HTTP/2 request lifecycle, general K-egg DP, and incident-response judgment.',
            actualQuestions: [
              'How can a Java backend still suffer OutOfMemoryError leaks?',
              'Generalize Egg Drop to K eggs and N floors.'
            ]
          }
        ],
        takeaways: [
          'Freshworks\' machine-coding round rewards clean transaction-frame separation, zero full-map cloning on BEGIN, and thorough edge-case CLI/unit tests.',
          'Practice multi-table SaaS SQL queries (LEFT JOIN filters in ON vs. WHERE, COUNT(col) vs. COUNT(*), composite indexes) thoroughly.',
          'Review Java GC memory-leak patterns (ThreadLocals, unclosed resources, static caches) and basic HTTP/DNS flows.'
        ]
      },
      {
        trackLabel: 'Off-Campus Software Engineer (Freshservice Machine-Coding Drive)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared HackerRank OA and built a working transactional KV store, but lost points during code review when nested DELETE tombstones leaked through to base store reads and failed the missing-node edge case in Binary Tree LCA during Technical Round 2.',
        rounds: [
          {
            name: 'HackerRank Online Assessment',
            duration: '75 mins',
            summary:
              'Solved three coding tasks covering cascading string duplicate collapse, DLL addition, and pair-sum frequencies.',
            actualQuestions: [
              'Recursively/iteratively remove adjacent duplicates in ABBABCC -> B.',
              'Count index pairs summing to T in O(N) time.'
            ]
          },
          {
            name: 'Machine Coding — Transactional KV Store',
            duration: '90 mins',
            summary:
              'Implemented SET/GET/BEGIN/ROLLBACK; nested transaction DELETE forgot a TOMBSTONE marker, causing GET to fall through and return the stale committed value!',
            actualQuestions: [
              'Transactional in-memory KV store with nested BEGIN/COMMIT/ROLLBACK.'
            ]
          },
          {
            name: 'Technical Round 1 & 2 (Rejection Trigger)',
            duration: '60 mins',
            summary:
              'Solved Validate BST cleanly, but returned p as LCA when q did not exist in the tree and missed COUNT(*) vs COUNT(t.ticket_id) null trap in SQL.',
            actualQuestions: [
              'LCA of binary tree when p or q may be absent.',
              'SaaS helpdesk SQL analytics with LEFT JOIN and HAVING.'
            ]
          }
        ],
        takeaways: [
          'In layered/transactional KV stores, always represent deleted keys explicitly with a TOMBSTONE sentinel—never just erase from the delta map!',
          'In Binary Tree LCA, clarify whether both target nodes are guaranteed to exist; if not, track foundP and foundQ across full postorder traversal.',
          'Remember COUNT(*) counts NULL-padded LEFT JOIN rows as 1—always count a non-null column from the right table.'
        ]
      },
      {
        trackLabel: 'Summer Intern to Full-Time Software Engineer Conversion',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Challenge / Fast-Track',
        difficulty: 'Medium',
        verdict: 'PPO Converted',
        overview:
          'Selected via campus internship OA and technical interview, then completed an 8-week backend internship improving ticket webhook delivery and SQL reporting queries. Converted via mentor evaluation and a 45-minute technical calibration round.',
        rounds: [
          {
            name: 'Intern Entry OA & Technical Screen',
            duration: '75 mins + 45 mins',
            summary:
              'Cleared HackerRank coding (adjacent duplicate collapse and pair sum) followed by a live coding interview on doubly linked lists and HTTP fundamentals.',
            actualQuestions: [
              'Add two arbitrary-precision numbers stored as doubly linked lists.',
              'Walk through end-to-end HTTP/2 request lifecycle and DNS caching.'
            ]
          },
          {
            name: 'Internship Project Evaluation',
            duration: '8 Weeks',
            summary:
              'Added composite indexes and pagination cursors to an internal audit log API, cutting p95 query latency by 70%.',
            actualQuestions: [
              'Explain why keyset cursor pagination beat OFFSET/LIMIT on large ticket audit tables.'
            ]
          },
          {
            name: 'Conversion Calibration Interview',
            duration: '45 mins',
            summary:
              'Solved Validate BST with INT_MIN/INT_MAX boundary safety, walked through 1NF-BCNF normalization, and discussed handling a production latency spike.',
            actualQuestions: [
              'Validate BST handling Integer.MIN_VALUE and duplicate rules.',
              'Walk through 1NF to BCNF and when controlled denormalization helps SaaS feeds.'
            ]
          }
        ],
        takeaways: [
          'Demonstrating practical database wins (cursor pagination, eliminating N+1 queries, index tuning) during a Freshworks internship strongly drives PPO conversion.',
          'Keep core tree recursion, stack string collapsing, and SQL normalization fundamentals sharp for conversion chats.',
          'Show empathy for end-user support agents and enterprise reliability when discussing production trade-offs.'
        ]
      }
    ]
  }
};
