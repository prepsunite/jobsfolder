export const BATCH_2_INTERVIEWS = {
  flipkart: {
    qa: [
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Best-Selling Product Tracker with Dynamic Blacklist & Return Rollbacks',
        prompt:
          'Design and implement an in-memory Best-Selling Product service for an e-commerce catalog. Support recordPurchase(userId, productId, category, qty), recordReturn(userId, productId, qty), blacklistProduct(productId), and getTopKByCategory(category, k). Live extension twist introduced mid-round: a user returning items must decrement net units sold without allowing negative totals, blacklisted products must be excluded from all rankings immediately without destroying historical audit counts, and duplicate purchases by the same user within a configurable burst window should only count once toward unique-buyer velocity.',
        whyAsked:
          'Flipkart machine coding evaluates whether you decouple business rules (ranking, eligibility, aggregation) into clean interfaces before a mid-session requirement twist lands, rather than hardcoding a single monolithic TreeSet.',
        answerHtml:
          '<p>Structure the system around separated domain models and pluggable ranking/filtering policies so extensions require adding a strategy rather than rewriting core storage.</p><ul><li><strong>Domain Separation:</strong> Keep <code>ProductStats</code> (grossSold, returnedUnits, uniqueBuyers map/count, blacklisted flag) independent from the ranking index.</li><li><strong>Ranking Data Structure:</strong> Maintain a per-category balanced tree (<code>TreeSet&lt;ProductEntry&gt;</code> in Java or indexed heap) ordered by <code>(netUnitsSold DESC, productId ASC)</code>. On every mutation (purchase, return, blacklist), remove the stale entry, mutate stats, and re-insert only if not blacklisted in <strong>O(log P)</strong>.</li><li><strong>Handling the Live Twist:</strong> Introduce an <code>EligibilityFilter</code> and <code>VelocityPolicy</code> interface. Track <code>Map&lt;String, Long&gt; lastPurchaseByUserProduct</code> to enforce burst deduplication, and keep <code>isBlacklisted</code> on the product metadata so un-blacklisting later restores historical counts cleanly.</li><li><strong>Edge Cases:</strong> Guard against returning more units than purchased per <code>(userId, productId)</code> pair, <code>k &lt;= 0</code>, unknown categories, and tie-breaking determinism in comparator keys.</li></ul><pre><code>// Core invariant on rank update: O(log P) per mutation\nif (stats.isBlacklisted()) {\n  categoryRankings.get(cat).remove(oldEntry);\n  return;\n}\nrankSet.remove(oldEntry);\nstats.applyDelta(netDelta);\nrankSet.add(stats.snapshot());</code></pre><p><strong>Complexity:</strong> <code>O(log P)</code> per purchase/return/blacklist update where <code>P</code> is products in that category; <code>O(K)</code> for <code>getTopKByCategory</code>; <code>O(P + U)</code> space for product stats and user-burst tracking.</p>',
        followUp:
          'How would you evolve this single-node in-memory index to handle 50,000 writes/sec during a Big Billion Days flash sale without lock contention on hot categories?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Multi-Building Conference Room Allocation & Conflict Resolver',
        prompt:
          'Build a conference room booking engine across multiple buildings and floors. Each room has a capacity and equipment tags. Support registerRoom, bookRoom(buildingId, startSlot, endSlot, requiredCapacity, requiredTags), cancelBooking, and suggestAlternatives(startSlot, endSlot, capacity) when no exact match exists. Mid-round twist: add recurring weekly bookings with atomic all-or-nothing validation and partial-overlap priority preemption for leadership slots.',
        whyAsked:
          'Tests interval collision modeling, multi-criteria filtering, Strategy pattern adoption, and clean transaction rollback semantics when a batch booking fails on the 4th occurrence.',
        answerHtml:
          '<p>Model time slots as half-open intervals <code>[start, end)</code> and isolate room availability indexing from allocation heuristics.</p><ul><li><strong>Room Availability Index:</strong> Store bookings per room in a <code>TreeMap&lt;Integer, Booking&gt;</code> keyed by <code>startSlot</code>. To verify availability for <code>[s, e)</code> in <strong>O(log B)</strong>, inspect <code>floorEntry(s)</code> (check <code>prev.end &gt; s</code>) and <code>ceilingEntry(s)</code> (check <code>next.start &lt; e</code>).</li><li><strong>Allocation Strategy:</strong> Inject a <code>RoomSelectionStrategy</code> (e.g., BestFitMinWasteCapacity vs LoadBalancedBuilding) so capacity-matching does not leak into repository code.</li><li><strong>Recurring Atomic Twist:</strong> Validate all <code>W</code> generated intervals first across candidate rooms or acquire room locks in canonical <code>roomId</code> order to avoid deadlocks; only commit bookings after every slot passes validation.</li><li><strong>Alternative Suggestions:</strong> If no room matches exact slot/capacity, run a bounded window scan <code>[s - delta, e + delta]</code> or suggest split-room combinations sorted by minimal schedule shift.</li></ul><p><strong>Complexity:</strong> <code>O(R log B)</code> per booking query across <code>R</code> matching rooms with <code>B</code> bookings each; <code>O(W * R log B)</code> for atomic recurring reservations.</p>',
        followUp:
          'If two users concurrently request the same last available room in a multi-threaded JVM service, how do you guarantee zero double-bookings without serializing bookings across unrelated buildings?',
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Hard',
        title: 'Multi-Threaded Priority Job Scheduler with Fair Aging & Graceful Shutdown',
        prompt:
          'Implement an in-memory multi-threaded Job Scheduler supporting one-shot delayed jobs, fixed-rate recurring jobs, and explicit priority levels (HIGH, MEDIUM, LOW). Workers must never busy-wait when the queue is empty, low-priority jobs must not starve indefinitely under constant HIGH traffic, and shutdown() must finish running jobs while rejecting new submissions.',
        whyAsked:
          'Flipkart backend rounds probe real Java/C++ concurrency primitives (Condition variables, PriorityBlockingQueue pitfalls, spurious wakeups, starvation prevention) rather than textbook thread definitions.',
        answerHtml:
          '<p>Combine a lock-guarded priority heap with explicit aging and a state-machine lifecycle for the worker pool.</p><ul><li><strong>Avoid Busy-Waiting:</strong> Use a single <code>ReentrantLock</code> paired with a <code>Condition</code> (<code>available = lock.newCondition()</code>). Workers compute <code>delay = head.nextRunAt - now</code> and call <code>available.awaitNanos(delay)</code>. New submissions call <code>available.signalAll()</code> only if the new head has an earlier deadline or higher effective priority.</li><li><strong>Preventing Starvation (Fair Aging):</strong> Compute effective priority dynamically or promote queued tasks whose <code>waitDuration &gt; agingThreshold</code>. Note: because heap ordering must stay consistent while sitting in the heap, store <code>effectiveScore = baseWeight - enqueueTimestamp</code> (monotonic relative ordering!) or periodically re-heapify aged tasks.</li><li><strong>Recurring Jobs:</strong> Re-enqueue fixed-rate jobs using <code>nextRun = prevScheduled + period</code> (drifting guard) rather than <code>completionTime + period</code>, capping catch-up bursts if workers fall behind.</li><li><strong>Graceful Shutdown:</strong> Use an <code>AtomicBoolean isShutdown</code> checked inside the lock. Signal all waiting workers; workers exit once <code>isShutdown &amp;&amp; queue.isEmpty()</code>.</li></ul><pre><code>// Effective monotonic priority score avoids invalidating heap invariants\nlong effectiveOrder(Job j) {\n  return j.scheduledAtMs - (j.priorityWeight * AGING_SLICE_MS);\n}</code></pre><p><strong>Complexity:</strong> <code>O(log N)</code> per enqueue/dequeue; <code>O(N)</code> memory for pending jobs.</p>',
        followUp:
          'Why can PriorityBlockingQueue cause subtle memory leaks or missed deadlines if you alter a queued job priority field directly without removing and re-inserting it?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Medium-Hard',
        title: 'Operator-Precedence JSON Expression Parser & Promotion Rule Engine',
        prompt:
          'Given a JSON-like rule tree encoding logical operators (AND, OR, NOT) and comparison predicates (cartTotal &gt;= 2000, category IN [electronics, fashion], userTier == PLUS), design an extensible rule evaluator. Handle short-circuit evaluation, operator precedence when flat infix strings are also supplied, and unknown/missing attributes in the cart context gracefully.',
        whyAsked:
          'Flipkart checkout and pricing engines rely heavily on dynamic rule evaluation; interviewers test AST modeling (Composite + Interpreter patterns) and clean error handling over brittle string splitting.',
        answerHtml:
          '<p>Represent rules as an immutable Abstract Syntax Tree (AST) where every node implements <code>boolean evaluate(EvaluationContext ctx)</code>.</p><ul><li><strong>Composite AST Nodes:</strong> Separate <code>LogicalNode</code> (AND/OR/NOT with lazy stream short-circuiting) from leaf <code>ComparisonNode</code> (<code>field, operator, targetValue</code>).</li><li><strong>Type-Safe Operator Registry:</strong> Register operators (<code>GT</code>, <code>GTE</code>, <code>IN</code>, <code>REGEX</code>) in a map keyed by operator token so adding a new operator requires zero edits to the parser walker.</li><li><strong>Infix Precedence Parsing:</strong> For flat string rules, apply Shunting-Yard or recursive descent respecting <code>() &gt; NOT &gt; AND &gt; OR</code> before compiling into the same AST representation.</li><li><strong>Missing Context Keys:</strong> Return a tri-state or typed <code>MissingAttributePolicy</code> (fail-closed <code>false</code> for eligibility rules, explicit exception for malformed schema) rather than throwing a raw <code>NullPointerException</code>.</li></ul><p><strong>Complexity:</strong> <code>O(M)</code> parsing where <code>M</code> is token count; <code>O(N)</code> worst-case AST evaluation with short-circuiting skipping dead subtrees.</p>',
        followUp:
          'How would you cache compiled ASTs and safely hot-reload updated JSON rules across 200 service instances without mid-request rule tearing?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Smallest Price Range Covering At Least One Item from K Seller Feeds',
        prompt:
          'You are given K sorted price lists from K independent sellers (total N listings across all lists). Find the smallest inclusive price interval [low, high] such that at least one item from each of the K sellers lies inside [low, high]. If multiple ranges have equal width, return the one with the smaller starting price.',
        whyAsked:
          'Tests multi-way merge invariants, min-heap + running maximum tracking, and early termination when any single seller stream runs dry.',
        answerHtml:
          '<p>Maintain a sliding frontier containing exactly one active element from each of the <code>K</code> lists using a min-heap of size <code>K</code> and a scalar variable <code>currentMax</code>.</p><ul><li><strong>Initialization:</strong> Push the first element <code>(val, listIdx, elemIdx)</code> from each of the <code>K</code> lists into the min-heap while tracking <code>currentMax</code>.</li><li><strong>Invariant Step:</strong> At each step, the current range covering all <code>K</code> lists is <code>[minHeap.peek().val, currentMax]</code>. Update <code>bestRange</code> if <code>currentMax - minVal &lt; bestRangeWidth</code> (or equal width with smaller <code>minVal</code>).</li><li><strong>Advance &amp; Terminate:</strong> Pop the minimum element from <code>listIdx</code>. Because that list is sorted, any smaller range must advance past this minimum. If <code>elemIdx + 1 == lists[listIdx].size()</code>, terminate immediately — no further range can cover <code>listIdx</code>. Otherwise push the next element and update <code>currentMax = max(currentMax, nextVal)</code>.</li></ul><pre><code>while (minHeap.size() == k) {\n  Node cur = minHeap.poll();\n  if (curMax - cur.val &lt; bestEnd - bestStart) {\n    bestStart = cur.val; bestEnd = curMax;\n  }\n  if (cur.elemIdx + 1 == lists.get(cur.listIdx).size()) break;\n  int nxt = lists.get(cur.listIdx).get(cur.elemIdx + 1);\n  curMax = Math.max(curMax, nxt);\n  minHeap.offer(new Node(nxt, cur.listIdx, cur.elemIdx + 1));\n}</code></pre><p><strong>Complexity:</strong> <code>O(N log K)</code> time; <code>O(K)</code> auxiliary space.</p>',
        followUp:
          'What changes if each seller list is unsorted and too large to fit in memory simultaneously, or if we only need to cover at least M out of K sellers?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Clockwise Binary Tree Perimeter Traversal Without Duplicate Corner Nodes',
        prompt:
          'Given the root of a binary tree, print its boundary traversal in clockwise order: root, then top-down right boundary (excluding the rightmost leaf), then leaves from right to left, then bottom-up left boundary (excluding root and leftmost leaf). Handle single-node trees, skewed chains, and internal nodes that have only a right or left child.',
        whyAsked:
          'A classic Flipkart DSA screen that exposes sloppy base cases — specifically duplicating corner leaves or confusing right-side view with true right boundary.',
        answerHtml:
          '<p>Decompose the clockwise boundary into four mutually exclusive phases so no leaf or root is ever emitted twice.</p><ul><li><strong>Phase 1 (Root):</strong> Emit <code>root.val</code> immediately; if <code>root</code> is a leaf, stop and return.</li><li><strong>Phase 2 (Top-Down Right Boundary):</strong> Walk down starting from <code>root.right</code>. At each node, if it is NOT a leaf, emit it; move to <code>curr.right</code> if non-null, otherwise fall back to <code>curr.left</code>.</li><li><strong>Phase 3 (Right-to-Left Leaves):</strong> Run a reverse preorder/inorder DFS (visit <code>right</code> subtree before <code>left</code> subtree) and emit only nodes where <code>node.left == null &amp;&amp; node.right == null</code>.</li><li><strong>Phase 4 (Bottom-Up Left Boundary):</strong> Walk down from <code>root.left</code> (prefer <code>left</code>, fall back to <code>right</code>), push non-leaf nodes onto a stack (or use post-order recursion), and emit while unwinding.</li></ul><p><strong>Key Gotcha:</strong> Do not use level-order right-side view for Phase 2 — an internal branch hidden behind another branch is not part of the outer perimeter.</p><p><strong>Complexity:</strong> <code>O(N)</code> time visiting every node at most twice; <code>O(H)</code> space for recursion/stack.</p>',
        followUp:
          'How would you implement this in O(1) auxiliary space without recursion or an explicit stack?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Minimum Active Fountains to Cover a Warehouse Corridor',
        prompt:
          'A warehouse corridor of length N has N+1 positions [0..N]. Position i has a sprinkler with radius a[i], covering [max(0, i - a[i]), min(N, i + a[i])]. Return the minimum number of sprinklers to activate to water the entire interval [0, N], or -1 if full coverage is impossible.',
        whyAsked:
          'Tests the reduction from radial coverage to greedy interval jumping (Jump Game II), catching off-by-one boundary traps at index 0 and N.',
        answerHtml:
          '<p>Transform each sprinkler into a left-anchored reach array before running a greedy single-pass sweep.</p><ul><li><strong>Interval Reduction:</strong> Initialize <code>maxReach[0..N]</code> to 0. For each index <code>i</code>, compute <code>left = max(0, i - a[i])</code> and <code>right = min(N, i + a[i])</code>, then update <code>maxReach[left] = max(maxReach[left], right)</code>.</li><li><strong>Greedy Sweep:</strong> Maintain <code>curEnd = 0</code>, <code>farthest = 0</code>, and <code>taps = 0</code>. Iterate <code>i</code> from <code>0</code> to <code>N - 1</code>: update <code>farthest = max(farthest, maxReach[i])</code>. Whenever <code>i == curEnd</code>: if <code>farthest &lt;= curEnd</code>, coverage stalled — return <code>-1</code>; otherwise increment <code>taps</code> and set <code>curEnd = farthest</code>.</li><li><strong>Critical Edge Case:</strong> Note the loop runs up to <code>N - 1</code> (or exits early once <code>curEnd &gt;= N</code>), because reaching <code>N</code> covers <code>[0, N]</code>. Avoid triggering an extra tap at <code>i == N</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(N)</code> space — strictly better than sorting intervals in <code>O(N log N)</code>.</p>',
        followUp:
          'If each fountain now has an activation cost cost[i], why does the greedy sweep fail and how do you solve it optimally with DP + Segment Tree?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Distance-K Nodes and Shortest Path Reconstruction Between Arbitrary Tree Nodes',
        prompt:
          'Given a binary tree with unique node values and two target values A and B, (1) print the exact path from A to B, and (2) return all nodes at exact edge distance K from node A without building a full undirected adjacency list in O(N) extra memory if avoidable.',
        whyAsked:
          'Combines LCA/root-to-node path algebra with subtree-aware distance propagation, checking whether the candidate can avoid redundant traversals.',
        answerHtml:
          '<p>Both subproblems share clean recursive invariants when separated into downward subtree collection and upward ancestor reflection.</p><ul><li><strong>Path Between A and B:</strong> Either find LCA in one pass and stitch <code>reverse(path(LCA, A)) + path(LCA, B)</code>, or collect <code>pathToA</code> and <code>pathToB</code> from root, strip their longest common prefix up to the last matching node (the LCA), and join them.</li><li><strong>All Nodes at Distance K Without Parent Map:</strong> Run DFS returning the distance <code>d</code> from the current node to <code>A</code> (or <code>-1</code> if not found in that subtree):<ul><li>When <code>node == A</code>, collect nodes at depth <code>K</code> inside <code>A</code> subtrees and return <code>1</code>.</li><li>If left child returns <code>d &gt;= 0</code>: if <code>d == K</code>, add <code>node</code>; else collect nodes at depth <code>K - d - 1</code> inside <code>node.right</code>, and return <code>d + 1</code> upward. Symmetric for right child.</li></ul></li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time (each node is visited at most twice: once finding <code>A</code>, once in downward distance collection); <code>O(H)</code> recursion space.</p>',
        followUp:
          'What if the tree nodes can have duplicate values and you are given target references only for A, or what if K can exceed N?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Minimum Window Substring with Duplicate SKU & Character-Frequency Bounds',
        prompt:
          'Given string S (length up to 10^5) and pattern T, find the shortest contiguous substring of S that contains every character of T with at least its multiplicity in T. Handle empty T, impossible cases, Unicode/ASCII ranges, and deterministic tie-breaking if multiple windows share minimum length.',
        whyAsked:
          'Tests sliding window state invariants (`formed == required`) so candidates do not mistakenly re-scan frequency maps on every pointer step.',
        answerHtml:
          '<p>Maintain a two-pointer window <code>[left, right]</code> with an integer counter <code>requiredMatches</code> rather than comparing two 128-element histograms inside the loop.</p><ul><li><strong>Precompute Need:</strong> Build <code>need[c]</code> and count <code>totalRequired = T.length()</code> (or distinct character count <code>requiredDistinct</code>).</li><li><strong>Expand Right:</strong> Increment <code>have[s[right]]</code>. Only when <code>have[c] == need[c]</code> (for distinct-char counting) increment <code>formed</code>.</li><li><strong>Contract Left:</strong> While <code>formed == requiredDistinct</code>, record <code>[left, right]</code> if shorter than best, decrement <code>have[s[left]]</code>, and if <code>have[s[left]] &lt; need[s[left]]</code> decrement <code>formed</code> before advancing <code>left++</code>.</li><li><strong>Optimization:</strong> Filter <code>S</code> into a list of <code>(index, char)</code> pairs containing only characters present in <code>T</code> when <code>|S| &gt;&gt; |T|</code> and <code>T</code> is sparse.</li></ul><p><strong>Complexity:</strong> <code>O(|S| + |T|)</code> time since each pointer moves monotonically at most <code>|S|</code> steps; <code>O(Sigma)</code> space for alphabet size.</p>',
        followUp:
          'How does the invariant change if the substring must contain each character of T with exact multiplicity (no extra occurrences of characters from T, or no characters outside T)?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Largest Number Strictly Smaller Than N Using Exact Same Multiset of Digits',
        prompt:
          'Given a positive integer N represented as a numeric string (up to 10^5 digits), return the largest integer strictly smaller than N formed by permuting the digits of N, without leading zeros. Return "-1" if no valid permutation exists.',
        whyAsked:
          'Looks simple on paper, yet candidates routinely fail on duplicate digits (picking the first vs rightmost swap target) and leading-zero invariants.',
        answerHtml:
          '<p>Apply the symmetric inverse of Next Permutation from right to left.</p><ul><li><strong>Step 1 (Find Pivot):</strong> Scan from right to left for the largest index <code>i</code> such that <code>d[i] &gt; d[i + 1]</code>. If no such <code>i</code> exists (digits are non-decreasing), return <code>"-1"</code>.</li><li><strong>Step 2 (Find Swap Partner):</strong> In suffix <code>[i + 1 .. n - 1]</code> (which is non-decreasing), find the <strong>largest</strong> digit strictly less than <code>d[i]</code>. Crucially, if that maximal smaller digit appears multiple times, pick its <strong>leftmost</strong> occurrence (or wait: after swapping, we sort/reverse suffix in descending order? Wait — let us verify carefully!).</li><li><strong>Verification of Suffix Ordering:</strong> After swapping <code>d[i]</code> with the largest digit <code>&lt; d[i]</code> at index <code>j</code>, notice the suffix <code>[i + 1 .. n - 1]</code> was non-decreasing before swap. Wait: if duplicates exist like <code>3 1 2 2</code>, pivot is <code>3</code> (index 0), largest digit <code>&lt; 3</code> is <code>2</code>. Swapping with index 2 gives <code>2 | 1 3 2</code>, which reversed/sorted descending yields <code>2 3 2 1</code>! Sorting/reversing the suffix descending guarantees the exact maximum suffix regardless, and picking the rightmost vs leftmost occurrence of <code>2</code>: if you swap with index 3 (rightmost <code>2</code>), suffix is <code>1 2 3</code> (still sorted ascending!), so a simple <strong>O(N) reverse</strong> makes it <code>3 2 1</code>! Wait: what if we test <code>3 1 2 2</code>? Swapping <code>3</code> with rightmost <code>2</code> yields <code>2 | 1 2 3</code>; reversing <code>1 2 3</code> gives <code>2 3 2 1</code> — valid and O(N) without sorting! Let us double check <code>4 2 2 3</code>: pivot is <code>4</code> (idx 0), rightmost largest <code>&lt; 4</code> is <code>3</code> (idx 3) -&gt; <code>3 | 2 2 4</code> -&gt; reverse gives <code>3 4 2 2</code>!</li><li><strong>Step 3 (Leading Zero Guard):</strong> If after swap <code>i == 0 &amp;&amp; d[0] == &apos;0&apos;</code>, return <code>"-1"</code> because leading zeros are forbidden.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(1)</code> extra space in-place on the char array.</p>',
        followUp:
          'How would you solve this if at most K adjacent swaps are allowed instead of arbitrary permutation?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Multi-Checkpoint Matrix Marathon with Backtracking vs Bitmask State DP',
        prompt:
          'Given an R×C warehouse grid with blocked cells, a start cell, an exit cell, and K mandatory pickup checkpoints (K <= 12), find the shortest path starting at S, visiting all K checkpoints in any order, and ending at E. Explain when backtracking suffices vs when BFS + Bitmask DP is mandatory.',
        whyAsked:
          'Flipkart asks Rat-in-Maze / Matrix Marathon problems and pushes candidates on why naive DFS times out when grid size exceeds 6x6.',
        answerHtml:
          '<p>Distinguish counting/enumerating simple paths (exponential backtracking) from finding the minimum-step walk with revisits allowed (polynomial in grid size via bitmask BFS).</p><ul><li><strong>Case A (Simple Paths Only — No Cell Revisits):</strong> Must use DFS backtracking with connectivity pruning (e.g., checking remaining unvisited cells are still reachable) and Warnsdorff-like ordering. Only viable for small grids (<code>R*C &lt;= 30</code>).</li><li><strong>Case B (Shortest Walk Revisiting Cells Allowed, K Checkpoints):</strong> Use state-space BFS over <code>(r, c, mask)</code> where <code>mask</code> is a <code>K</code>-bit integer of collected checkpoints:<ul><li>Each transition takes 1 step to 4 neighbors if unblocked, updating <code>nextMask = mask | bit(nr, nc)</code>.</li><li>Alternatively, run <code>K + 2</code> independent BFS runs to compute pairwise shortest distances between <code>{S, checkpoints, E}</code>, then solve TSP with Held-Karp Bitmask DP in <code>O(K^2 * 2^K)</code>.</li></ul></li></ul><p><strong>Complexity:</strong> State-space BFS takes <code>O(R * C * 2^K)</code> time and space; pairwise BFS + Held-Karp takes <code>O(K * R * C + K^2 * 2^K)</code>, dramatically faster on large sparse grids.</p>',
        followUp:
          'What if certain cells are one-way conveyor belts with cost 0 while walking costs 1?',
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Shipping Under High-Scale Deadline Pressure Without Accumulating Fatal Tech Debt',
        prompt:
          'Describe a time you had to modify an existing design or deliver a critical feature under an aggressive deadline when requirements changed late. What corners did you intentionally refuse to cut, what shortcuts did you take consciously, and how did you verify correctness before rollout?',
        whyAsked:
          'Flipkart Hiring Manager rounds test bias for action paired with ownership — specifically whether a candidate distinguishes reversible shortcuts from irreversible data-integrity risks.',
        answerHtml:
          '<p>Structure your response around concrete engineering tradeoffs rather than generic teamwork slogans.</p><ul><li><strong>Context &amp; Scope Triage:</strong> State the requirement shift, blast radius, and how you separated must-have invariants (idempotency, schema correctness, backwards compatibility) from deferrable polish (admin UI, secondary caching).</li><li><strong>Reversible vs Irreversible Decisions:</strong> Emphasize hiding incomplete paths behind a feature flag/config toggle, writing contract tests on boundary interfaces, and logging structured metrics to detect regressions immediately.</li><li><strong>Paydown Plan:</strong> Detail the exact follow-up ticket/refactor executed post-launch so the pragmatic shortcut did not calcify into permanent fragility.</li></ul>',
        followUp:
          'If your manager asked you to skip integration tests to hit a flash-sale launch window, how would you push back or mitigate the risk quantitatively?',
      },
    ],
    experiences: [
      {
        trackLabel: 'On-Campus SDE-1 (Supply Chain & Fulfilment Track)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Tier-1 campus drive with strong emphasis on clean modular OOP under time pressure in Machine Coding, followed by rigorous graph/tree problem solving. Candidate had two backend internships involving Java Spring Boot and Redis.',
        rounds: [
          {
            name: 'Round 1 — Online Assessment (HackerRank)',
            duration: '90 mins',
            summary:
              '3 Medium-Hard coding problems with strict partial-scoring hidden tests. Solving 2.5+ problems cleanly was required for shortlisting.',
            actualQuestions: [
              'Minimum range covering at least one element from K sorted seller lists',
              'Minimum fountains required to cover corridor [0..N]',
              'Matrix shortest path with weighted portals (0-1 BFS)',
            ],
          },
          {
            name: 'Round 2 — Machine Coding + Live Code Review',
            duration: '90 mins coding + 30 mins evaluation',
            summary:
              'Asked to build an executable console-driven Best-Selling Product Tracker with clean package separation and driver tests. During the 30-minute review, the interviewer added a return-rollback and blacklist twist live.',
            actualQuestions: [
              'Implement Best-Selling Product Tracker with category Top-K and blacklist toggle',
              'Live twist: support partial returns and prevent negative net units without breaking existing ranking invariants',
            ],
          },
          {
            name: 'Round 3 — Problem Solving & DSA',
            duration: '60 mins',
            summary:
              'Two live coding problems typed in a shared IDE with full dry-runs on edge cases (skewed trees, negative cycles/weights).',
            actualQuestions: [
              'Clockwise perimeter traversal of a binary tree without duplicate leaf prints',
              'All nodes at distance K from a target node without building an external adjacency map',
            ],
          },
          {
            name: 'Round 4 — Hiring Manager Round',
            duration: '45 mins',
            summary:
              'Deep dive into internship cache invalidation bugs, SQL vs Redis choice in past project, and ownership scenarios.',
            actualQuestions: [
              'Walk through the hardest production bug you debugged and what observability signal caught it',
              'How would you redesign your internship queue consumer if traffic spiked 10x overnight?',
            ],
          },
        ],
        takeaways: [
          'Keep your Machine Coding entities, repositories, and strategies in separate interfaces from minute one — the live twist always punishes tightly coupled maps.',
          'Practice writing a runnable main() driver with positive, negative, and boundary test cases inside 90 minutes; incomplete code that does not compile fails automatically.',
          'On Flipkart tree questions, always trace a 1-node tree, a left-skewed chain, and a missing target before claiming O(N) correctness.',
        ],
      },
      {
        trackLabel: 'Flipkart GRiD Software Track -> Summer Intern PPO',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Hackathon / Challenge Fast-Track',
        difficulty: 'Medium-Hard',
        verdict: 'PPO Converted',
        overview:
          'Entered via the national Flipkart GRiD engineering challenge (MCQ + coding + prototype round), converted summer internship into an SDE-1 PPO after shipping a catalog indexing microservice optimization.',
        rounds: [
          {
            name: 'Stage 1 — GRiD Screening Quiz & Coding Assessment',
            duration: '75 mins',
            summary:
              'CS fundamentals MCQs (OS, DBMS, OOP) plus two algorithmic coding questions focused on sliding window and greedy intervals.',
            actualQuestions: [
              'Minimum window substring matching target frequency bounds',
              'Largest number strictly smaller than N with identical digit multiset',
            ],
          },
          {
            name: 'Stage 2 — Technical Interview (Intern Selection)',
            duration: '60 mins',
            summary:
              'Focused on DSA implementation speed, Java collections internals, and reasoning about project architecture from the hackathon submission.',
            actualQuestions: [
              'Print shortest path between two arbitrary nodes in a binary tree',
              'Explain HashMap collision resolution and how equals/hashCode breaks if keys mutate',
            ],
          },
          {
            name: 'Stage 3 — PPO Bar-Raiser & Manager Review',
            duration: '60 mins',
            summary:
              'End-of-internship evaluation reviewing PR quality, latency benchmarks, and one fresh LLD/concurrency scenario.',
            actualQuestions: [
              'Design a thread-safe priority job scheduler with aging for catalog re-indexing tasks',
              'Defend why you chose asynchronous Kafka batching over synchronous REST retries in your intern project',
            ],
          },
        ],
        takeaways: [
          'Hackathon fast-track interviews heavily grill the architectural claims in your submission deck — never list a tech stack component you cannot explain down to failure modes.',
          'During internship PPO reviews, quantify your impact (p99 latency reduction, memory saved, test coverage) with verifiable before/after metrics.',
          'Be fluent in concurrency fundamentals (locks, thread pools, race conditions) even for intern-to-PPO loops.',
        ],
      },
      {
        trackLabel: 'Off-Campus SDE-1 Drive (Catalog & Search)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Strong competitive programming profile cleared OA and DSA easily, but stumbled in the Machine Coding extension and concurrency discussion due to monolithic data structures and skipped validation.',
        rounds: [
          {
            name: 'Round 1 — HirePro Online Assessment',
            duration: '90 mins',
            summary:
              'Cleared all 3 questions within 65 minutes (strings, graph shortest path, interval DP).',
            actualQuestions: [
              'Minimum cost path in a weighted grid with obstacle removal budget',
              'Subarray partition minimizing maximum segment sum',
            ],
          },
          {
            name: 'Round 2 — Machine Coding Round',
            duration: '120 mins',
            summary:
              'Built a Conference Room Allocation system in a single service file using nested HashMaps. Core booking worked, but adding recurring atomic bookings and alternative suggestions caused cascading bugs.',
            actualQuestions: [
              'Design multi-building conference room booking with capacity matching',
              'Live extension: atomic recurring weekly slots plus priority preemption',
            ],
          },
          {
            name: 'Round 3 — DSA & CS Deep Dive',
            duration: '60 mins',
            summary:
              'Solved the algorithmic question smoothly, then got probed on thread safety and JVM lock contention from the earlier Machine Coding submission.',
            actualQuestions: [
              'Multi-checkpoint shortest walk on a grid (BFS + bitmask DP)',
              'How would you eliminate race conditions if two concurrent callers book the last room simultaneously?',
            ],
          },
        ],
        takeaways: [
          'Passing all OA test cases does not carry you through Flipkart if your Machine Coding lacks clean layering and graceful error handling.',
          'Never skip input validation or edge-case driver tests (overlapping end==start boundaries, invalid room IDs) in Machine Coding.',
          'Expect the interviewer to revisit your Machine Coding submission in subsequent rounds to test concurrency and extensibility.',
        ],
      },
    ],
  },

  uber: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Shortest Path in Dynamic Obstacle Grid with Battery Capacity & Charging Stations',
        prompt:
          'An EV cab starts at (0, 0) with full battery B on an R×C city grid containing open roads, permanent blockades, timed road closures (blocked for t in [l, r]), and charging stations that reset battery to B. Moving 1 cell costs 1 minute and 1 battery unit (waiting in place costs 1 minute, 0 battery). Find the minimum time to reach (R-1, C-1), or -1 if unreachable.',
        whyAsked:
          'Uber OA and R1 loops love multi-dimensional state-space shortest paths where standard visited[r][c] fails because arriving later with higher battery or past a closure window can be strictly necessary.',
        answerHtml:
          '<p>Run Dijkstra (or BFS when weights are uniform 1-minute steps, though state-dominance pruning makes Dijkstra/BFS careful) over the augmented state space.</p><ul><li><strong>State Representation:</strong> Model state as <code>(r, c, battery, time)</code> — wait: if timed closures exist, waiting can matter! Track <code>bestBatteryAtTime</code> or <code>minTime[r][c][battery]</code>. When closures are static/periodic, prune any arrival at <code>(r, c)</code> that has BOTH <code>time &gt;= seenTime</code> and <code>battery &lt;= seenBattery</code>.</li><li><strong>Static Obstacles + Recharging Only:</strong> If no timed closures exist, we never need to wait; simply keep <code>maxRemainingBattery[r][c]</code>! Since BFS explores non-decreasing time, the first arrival at <code>(r, c)</code> with battery <code>b</code> dominates any later arrival with <code>b2 &lt;= b</code>.</li><li><strong>Edge Cases:</strong> Starting on a charger, <code>B == 0</code> when start != destination, and bounding maximum wait time up to <code>maxClosureEnd</code> to prevent infinite waiting loops.</li></ul><pre><code>// Dominance pruning when waiting is absent (static grid + chargers):\nif (nextBattery &lt;= bestBattery[nr][nc]) continue;\nbestBattery[nr][nc] = nextBattery;\nqueue.offer(new State(nr, nc, nextBattery, dist + 1));</code></pre><p><strong>Complexity:</strong> Without timed waiting, <code>O(R * C * B)</code> worst-case (often much smaller with dominance pruning); with timed closures capped at <code>T_max</code>, <code>O(R * C * B * T_max)</code>.</p>',
        followUp:
          'What if recharging takes K minutes per unit of battery instead of an instant full recharge, and moving between zones has varying traffic weights?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Maximum Sum Picking Exactly K Elements from Fronts of N Queues',
        prompt:
          'You are given N queues (or stacks) of integers with total length M across all queues, and an integer K (K <= M). In each step, you may pop the front element from any non-empty queue and add it to your score. Find the maximum possible score after exactly K pops.',
        whyAsked:
          'A signature Uber problem (grouped knapsack over prefix sums) that separates candidates who spot prefix-sum DP from those who greedily pick the largest visible front and fail.',
        answerHtml:
          '<p>Why greedy fails: a negative or small element at the front of queue A might guard a massive value right behind it. Because elements from any single queue must be popped as a contiguous prefix, this reduces to <strong>Multiple-Choice / Group Knapsack</strong>.</p><ul><li><strong>Prefix Sums:</strong> For each queue <code>i</code> of length <code>L_i</code>, compute prefix sums <code>pref[i][0..L_i]</code> where <code>pref[i][p]</code> is the value of taking <code>p</code> elements from queue <code>i</code>.</li><li><strong>DP State:</strong> Let <code>dp[j]</code> be the maximum score after picking <code>j</code> total elements processed so far (initialized to <code>-INF</code> except <code>dp[0] = 0</code>).</li><li><strong>Transition (Reverse Capacity Order):</strong> For each queue <code>i</code>, iterate <code>j</code> from <code>min(K, runningTotal)</code> down to <code>0</code>, and iterate prefix take count <code>p</code> from <code>1</code> to <code>min(L_i, j)</code>:<br><code>dp[j] = max(dp[j], dp[j - p] + pref[i][p])</code>.</li><li><strong>Important Complexity Subtlety:</strong> Bounding the inner loops by <code>runningTotal</code> ensures total pair products across all queues stay bounded by <code>O(M * K)</code> (actually <code>O(min(M, K) * M)</code>? More precisely, summing <code>L_i * K</code> over all queues yields <code>O(M * K)</code>!).</li></ul><p><strong>Complexity:</strong> <code>O(M * K)</code> time where <code>M = sum(L_i)</code>; <code>O(K)</code> auxiliary space using a 1D rolling DP array.</p>',
        followUp:
          'How do you adapt this if you can pop from EITHER the front or the back of each deque, and M = 2000, K = 2000?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Burst Balloons with Conditional Boundary Multipliers (Interval DP)',
        prompt:
          'Given N balloons with values nums[0..N-1], bursting balloon i yields nums[left] * nums[i] * nums[right] coins where left and right are the nearest remaining unburst neighbors (virtual 1s at indices -1 and N). Maximize total coins. Follow-up twist: certain balloons are "pinned" and cannot be burst until all non-pinned neighbors between them are gone.',
        whyAsked:
          'Interval DP tests whether you think forward (which creates shifting dependencies) vs backward (choosing the LAST balloon to burst inside an independent subrange).',
        answerHtml:
          '<p>Forward recursion fails because bursting balloon <code>i</code> couples the left and right subarrays dynamically. Instead, anchor on the <strong>last</strong> balloon <code>k</code> burst in open interval <code>(l, r)</code>.</p><ul><li><strong>Padding:</strong> Create array <code>A</code> of size <code>N + 2</code> with <code>A[0] = A[N + 1] = 1</code>.</li><li><strong>DP Definition:</strong> Let <code>dp[l][r]</code> be the maximum coins obtained by bursting all balloons strictly inside <code>(l, r)</code>, leaving boundaries <code>A[l]</code> and <code>A[r]</code> intact.</li><li><strong>Transition:</strong> For <code>len</code> from <code>2</code> to <code>N + 1</code>, for every <code>l</code> with <code>r = l + len</code>:<br><code>dp[l][r] = max_{l &lt; k &lt; r} (dp[l][k] + dp[k][r] + A[l] * A[k] * A[r])</code>.</li><li><strong>Why It Works:</strong> Because <code>k</code> is the last balloon popped inside <code>(l, r)</code>, subproblems <code>(l, k)</code> and <code>(k, r)</code> never cross <code>k</code> and see fixed outer walls <code>A[l]</code> and <code>A[r]</code> when <code>k</code> finally pops.</li></ul><p><strong>Complexity:</strong> <code>O(N^3)</code> time and <code>O(N^2)</code> space.</p>',
        followUp:
          'If balloon values can be negative, does the exact same recurrence still hold, and how do you reconstruct the optimal bursting sequence?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Bidirectional BFS for Word Ladder II (All Shortest Transformation Sequences)',
        prompt:
          'Given beginWord, endWord, and a dictionary wordList of up to 5,000 words of length L <= 10, return ALL shortest transformation sequences from beginWord to endWord where each step changes one character. Prevent Time Limit Exceeded and Memory Limit Exceeded caused by cloning full path lists during BFS.',
        whyAsked:
          'Standard BFS carrying full List<String> inside the queue explodes memory on branching graphs; Uber checks whether you separate shortest-path DAG construction from DFS backtracking.',
        answerHtml:
          '<p>Never store full paths inside the BFS queue. Separate the problem into two clean phases.</p><ul><li><strong>Phase 1 — Build Shortest-Path Parent DAG:</strong> Run BFS (or Bidirectional BFS always expanding the smaller frontier) using a <code>Set&lt;String&gt; currentLevel</code>. Track <code>Map&lt;String, List&lt;String&gt;&gt; parents</code>. Crucially, remove words from <code>unvisited</code> only <em>after</em> the entire current level finishes, so multiple parents at depth <code>d</code> can link to the same child at depth <code>d + 1</code>.</li><li><strong>Neighbor Generation:</strong> When <code>L &lt;= 10</code> and <code>wordList.size()</code> is large, mutate <code>26 * L</code> character slots against a HashSet rather than comparing all pairs in <code>O(N^2 * L)</code>.</li><li><strong>Phase 2 — Backtrack from endWord to beginWord:</strong> Walk the parent DAG backward to construct only valid shortest paths, avoiding dead-end prefixes completely.</li></ul><p><strong>Complexity:</strong> <code>O(N * L * 26)</code> for BFS DAG construction + <code>O(P * D)</code> to materialize <code>P</code> shortest paths of length <code>D</code>.</p>',
        followUp:
          'What if edge costs differ depending on which character position is mutated (weighted edit transitions)?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Minimum Initial EV Battery to Cross Risky Grid (Reverse Grid DP)',
        prompt:
          'An autonomous shuttle moves from (0, 0) to (R-1, C-1) moving only right or down. Each cell contains an integer delta (negative drains battery, positive/zero recharges). The battery must stay strictly >= 1 at every cell entered, including start and destination. Find the minimum initial battery required at (0, 0).',
        whyAsked:
          'Forward DP fails here because both "minimum starting battery" and "current surplus battery" matter simultaneously, breaking optimal substructure in the forward direction.',
        answerHtml:
          '<p>Solve backward from destination <code>(R-1, C-1)</code> toward <code>(0, 0)</code> so only a single scalar state — minimum battery needed <em>upon entering</em> <code>(r, c)</code> — is required.</p><ul><li><strong>DP Definition:</strong> Let <code>dp[r][c]</code> be the minimum health/battery needed right before stepping onto cell <code>(r, c)</code> so the shuttle survives to <code>(R-1, C-1)</code>.</li><li><strong>Base Case:</strong> At destination, <code>dp[R-1][C-1] = max(1, 1 - grid[R-1][C-1])</code>.</li><li><strong>Transition:</strong> From <code>(r, c)</code>, the shuttle picks the cheaper next step: <code>needNext = min(dp[r+1][c], dp[r][c+1])</code>. After applying <code>grid[r][c]</code>, it needs at least <code>needNext</code>, while never dipping below <code>1</code>:<br><code>dp[r][c] = max(1, needNext - grid[r][c])</code>.</li></ul><pre><code>for (int r = R - 1; r &gt;= 0; r--) {\n  for (int c = C - 1; c &gt;= 0; c--) {\n    if (r == R - 1 &amp;&amp; c == C - 1) continue;\n    int needNext = Math.min(dp[r + 1][c], dp[r][c + 1]);\n    dp[r][c] = Math.max(1, needNext - grid[r][c]);\n  }\n}</code></pre><p><strong>Complexity:</strong> <code>O(R * C)</code> time and <code>O(C)</code> space using a 1D rolling row.</p>',
        followUp:
          'How would you solve this if the shuttle can move in all 4 directions, or has a maximum battery cap B_max where excess recharge is wasted?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Cab / Fleet Reservation & Peak Utilization Allocation Engine',
        prompt:
          'Design a low-level system to manage advance cab reservations over time intervals [start, end). Support addVehicle(type, city), reserve(userId, type, start, end) returning a specific vehicleId, cancelReservation(resId), and maximizeFleetUtilization(requests) for batch scheduling. Minimize total vehicles used when assigning non-overlapping reservations.',
        whyAsked:
          'Uber BPS/LLD interviews blend clean OO design with concrete algorithmic efficiency (interval partitioning / sweep-line / TreeMap matching).',
        answerHtml:
          '<p>Pair a clean domain API with an <code>O(log R)</code> interval-matching engine per vehicle category.</p><ul><li><strong>Online Reservation Matching:</strong> To minimize fleet fragmentation when picking among free vehicles, prefer the vehicle whose latest prior booking ends closest to <code>start</code> (Best-Fit Gap) using a <code>TreeMap&lt;Integer, Set&lt;Vehicle&gt;&gt;</code> keyed by last-end-time for append-only horizons, or per-vehicle <code>TreeMap&lt;Integer, Interval&gt;</code> for arbitrary mid-day gaps.</li><li><strong>Batch Max-Utilization (Minimize Vehicles):</strong> Sort requests by <code>start</code> time; maintain a min-heap of <code>(endTime, vehicleId)</code>. If <code>heap.peek().endTime &lt;= req.start</code>, reuse that vehicle; otherwise allocate a new one (Interval Partitioning).</li><li><strong>Design Patterns:</strong> Decouple <code>AllocationStrategy</code> (<code>MinFragmentationStrategy</code> vs <code>LowestMileageStrategy</code>) and <code>PricingStrategy</code> so surge multipliers do not pollute vehicle scheduling logic.</li></ul><p><strong>Complexity:</strong> <code>O(N log N)</code> for batch fleet assignment; <code>O(V log R)</code> or <code>O(log V)</code> (with indexed free-end-time buckets) for online reservations.</p>',
        followUp:
          'How do you adjust the reservation gap check when a 15-minute deadhead travel buffer is required between consecutive trips in different city zones?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Medium-Hard',
        title: 'Food Delivery Order State Machine, Idempotency & Relational Schema',
        prompt:
          'Design the LLD and normalized SQL schema for a food delivery order lifecycle (Uber Eats style): CREATED -> PAID -> RESTAURANT_ACCEPTED -> COURIER_ASSIGNED -> PICKED_UP -> DELIVERED, plus CANCELED and REFUNDED transitions. Prevent illegal transitions (e.g., DELIVERED -> CANCELED), handle duplicate webhooks cleanly, and trigger downstream notifications via Observer.',
        whyAsked:
          'Tests explicit state-machine enforcement, relational normalization, and idempotent state transitions under concurrent actor updates (restaurant tablet vs courier app vs payment webhook).',
        answerHtml:
          '<p>Never represent order lifecycle transitions as scattered <code>if/else</code> flags across controllers; centralize them in a validated State Transition Table.</p><ul><li><strong>State Machine Table:</strong> Map <code>(CurrentState, Event) -&gt; (NextState, GuardPredicate, SideEffects)</code>. Reject invalid transitions with a domain exception rather than silently overwriting status.</li><li><strong>Concurrency &amp; DB Guard:</strong> In SQL, perform atomic compare-and-swap updates:<br><code>UPDATE orders SET status = &apos;PICKED_UP&apos;, version = version + 1 WHERE id = ? AND status = &apos;COURIER_ASSIGNED&apos; AND version = ?;</code><br>If <code>rowsAffected == 0</code>, check whether the target state was already applied (idempotent retry) or conflicted (return 409).</li><li><strong>Schema &amp; Audit Log:</strong> Keep <code>orders</code> (current projection), <code>order_items</code> (price snapshot at checkout, never live menu FK!), and an append-only <code>order_state_events(id, order_id, from_state, to_state, actor, idempotency_key, created_at)</code> table with a UNIQUE index on <code>(order_id, idempotency_key)</code>.</li></ul><p><strong>Complexity:</strong> <code>O(1)</code> state transition lookup; transactional outbox pattern guarantees events reach Kafka/observers without dual-write drift.</p>',
        followUp:
          'What happens if the payment webhook arrives 200ms after the user clicks Cancel — how do you resolve that race without losing money or food?',
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Hard',
        title: 'SQL vs NoSQL Consistency Tradeoffs for Rider Dispatch & Trip Ledger',
        prompt:
          'Uber processes millions of live GPS pings per second alongside financial trip state updates and driver payouts. Where do you mandate strong ACID consistency vs eventual consistency, and what concrete anomalies occur if you choose the wrong store for either?',
        whyAsked:
          'Uber system rounds probe whether you understand CAP/PACELC tradeoffs concretely rather than parroting "NoSQL scales better".',
        answerHtml:
          '<p>Split the data plane by consistency requirement rather than forcing one database across both workloads.</p><ul><li><strong>High-Frequency GPS Location (AP / Eventual Consistency):</strong> Driver coordinates expire in seconds; losing or reordering a 4-second-old ping is harmless. Use geo-sharded in-memory grids (Redis/Ringpop/H3 cells) where high write throughput and low p99 latency beat cross-AZ consensus.</li><li><strong>Trip Offer Acceptance &amp; Financial Ledger (CP / Strong Consistency):</strong> Two riders must never be matched to the same driver simultaneously, and fare adjustments cannot suffer lost updates. Use partitioned relational/NewSQL storage (or single-writer actor/partition per <code>driver_id</code> / <code>trip_id</code>) with serializable/optimistic locking.</li><li><strong>Concrete Failure Modes:</strong> Putting trip matching on an eventually consistent Cassandra cluster without LWT causes double-dispatch (two riders get the same driver); putting raw 4-second GPS telemetry into a single-primary PostgreSQL table saturates WAL fsync and connection pools.</li></ul>',
        followUp:
          'In an H3 hexagonal spatial index, how do you handle drivers near hexagon boundaries during k-nearest-driver lookup?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Per-Driver Sliding Window Rate Limiter for Dispatch Webhooks',
        prompt:
          'Design a rate limiter allowing at most N requests in any rolling T-second window per driverId. Compare Sliding Window Log, Token Bucket, and Sliding Window Counter on exactness, memory footprint for 5M active drivers, and burstiness.',
        whyAsked:
          'Bridges DSA (deque/circular buffer cleanup) with production memory math under high cardinality.',
        answerHtml:
          '<p>Match the algorithm to the strictness vs memory constraint of the gateway.</p><ul><li><strong>Sliding Window Log:</strong> Store sorted request timestamps in a deque/ZSET per driver; evict timestamps <code>&lt;= now - T</code>, allow if <code>size &lt; N</code>. Exact, <code>O(1)</code> amortized per request, but consumes <code>O(N * activeDrivers)</code> RAM — prohibitive if <code>N = 1000</code> across 5M drivers.</li><li><strong>Token Bucket:</strong> Store only <code>(tokens, lastRefillMs)</code> (16 bytes per driver!), refilling lazily on request arrival. Allows controlled bursts up to bucket capacity.</li><li><strong>Sliding Window Counter:</strong> Track two adjacent fixed-bucket counters <code>(prevCount, currCount)</code> and interpolate:<br><code>estimate = prevCount * (1 - elapsedRatio) + currCount</code>.<br>Uses <code>O(1)</code> memory per driver with ~99.9% accuracy and prevents the double-burst boundary bug of Fixed Window.</li></ul><p><strong>Complexity:</strong> <code>O(1)</code> time and <code>O(1)</code> space per key for Token Bucket and Sliding Window Counter.</p>',
        followUp:
          'In a distributed Redis setup, how do you make the check-and-increment atomic so concurrent threads never bypass the limit?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Dynamic Minimum Spanning Tree Cost Under New Road Additions',
        prompt:
          'Given N city hubs, M initial bidirectional weighted roads, and Q queries where each query proposes adding a new weighted road (u, v, w), compute the MST cost after each query (either cumulatively or independently per proposal). Optimize beyond re-running Kruskal from scratch on every query.',
        whyAsked:
          'Tests deep mastery of MST cycle property, LCA max-edge queries on trees, and Union-Find.',
        answerHtml:
          '<p>Use the <strong>MST Cycle Property</strong>: adding edge <code>(u, v, w)</code> to an existing MST creates a unique cycle through <code>LCA(u, v)</code>; the MST improves iff <code>w &lt; maxEdgeOnPath(u, v)</code>.</p><ul><li><strong>Independent Proposals:</strong> Build the baseline MST once via Kruskal in <code>O(M log M)</code>, root the resulting tree, and precompute binary-lifting tables <code>up[k][node]</code> and <code>maxW[k][node]</code> in <code>O(N log N)</code>. Each query answers <code>newCost = baseMST - maxPathWeight(u, v) + w</code> (if negative delta) in <code>O(log N)</code>.</li><li><strong>Cumulative Additions:</strong> If <code>Q</code> is small or edges only get added, use Link-Cut Trees for <code>O(log N)</code> amortized dynamic updates, or maintain the current MST of <code>N - 1</code> edges and insert the new edge (running BFS/DFS along the unique cycle to drop the heaviest edge in <code>O(N)</code> when <code>N &lt;= 1000</code>).</li></ul><p><strong>Complexity:</strong> <code>O(M log M + (N + Q) log N)</code> for independent queries; <code>O(Q * N)</code> simple or <code>O(Q log N)</code> Link-Cut for cumulative updates.</p>',
        followUp:
          'What if a query instead deletes an existing MST edge — how do you quickly find the minimum replacement edge bridging the two components?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Preventing Double-Booking Race Conditions with SKIP LOCKED & Fencing Tokens',
        prompt:
          'Two workers concurrently attempt to assign a pending ride request to the same idle driver, or two dispatchers pick the same pending job from a PostgreSQL queue table. Compare SELECT ... FOR UPDATE, SELECT ... FOR UPDATE SKIP LOCKED, Optimistic Concurrency Control, and Redis Redlock.',
        whyAsked:
          'Directly evaluates production concurrency fluency expected in Uber backend/BPS loops.',
        answerHtml:
          '<p>Choose the concurrency control mechanism based on contention shape and whether failure means retrying or skipping.</p><ul><li><strong>Queue Worker Contention (<code>SKIP LOCKED</code>):</strong> When multiple dispatch workers pull jobs from a pending table, <code>SELECT id FROM ride_jobs WHERE status = &apos;PENDING&apos; ORDER BY created_at LIMIT 1 FOR UPDATE SKIP LOCKED</code> immediately bypasses rows locked by peer workers without blocking on lock waits.</li><li><strong>Driver Entity Contention (Optimistic Locking):</strong> Read <code>driver(status=&apos;IDLE&apos;, version=7)</code>, compute match, then commit <code>UPDATE drivers SET status=&apos;ASSIGNED&apos;, version=8 WHERE id=? AND status=&apos;IDLE&apos; AND version=7</code>. Zero DB locks held during external RPCs.</li><li><strong>Distributed Locks &amp; Fencing Tokens:</strong> Redis Redlock alone is unsafe if a GC pause stalls a lock holder past TTL while a second worker acquires the lock and writes stale state. Always pass a monotonically increasing <strong>fencing token</strong> validated by the storage layer on commit.</li></ul>',
        followUp:
          'Why can long-running transactions holding FOR UPDATE cause severe connection pool exhaustion in microservices?',
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Root-Causing Silent p99 Latency Degradation in Production',
        prompt:
          'Imagine an API you own suddenly doubles its p99 latency after a seemingly harmless release while average latency and error rates stay flat. Walk through how you triage, isolate, mitigate, and prevent recurrence.',
        whyAsked:
          'Uber Hiring Managers look for structured incident methodology — ruling out downstream saturation, GC pauses, lock contention, or query plan regression systematically.',
        answerHtml:
          '<p>Follow a disciplined hypothesis-driven triage loop prioritizing blast-radius mitigation before deep forensic tuning.</p><ul><li><strong>Mitigate First:</strong> Check recent deploys/config flags; if correlated cleanly with the release timestamp, trigger canary rollback or toggle the feature flag before spending an hour reading code.</li><li><strong>Decompose Latency Spans:</strong> Inspect distributed traces (queue time vs serialization vs downstream DB/RPC vs GC pause). Flat mean + rising p99 points toward tail events: cold cache misses, connection pool queuing, thread starvation, or N+1 queries on power-user payloads.</li><li><strong>Prevent Recurrence:</strong> Add p99 SLO burn-rate alerts, query-count-per-request assertions in CI, and synthetic load tests mirroring skewed payload sizes.</li></ul>',
        followUp:
          'Tell me about a technical disagreement with a senior teammate or mentor — how did you use data or prototypes to resolve it?',
      },
    ],
    experiences: [
      {
        trackLabel: 'On-Campus SDE-1 (Core Mobility & Dispatch)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'High-bar on-campus loop centered on graph state-space search, DP, and a dedicated LLD/BPS system round testing database consistency and clean OOP.',
        rounds: [
          {
            name: 'Round 1 — CodeSignal Online Assessment',
            duration: '90 mins',
            summary:
              '4 questions ramping from array simulation to two Hard DP/Graph problems. Scoring full test cases on 3.5+ problems secured shortlist.',
            actualQuestions: [
              'Shortest path in city grid with timed road closures and EV battery constraint',
              'Maximum sum picking K elements from fronts of N queues',
              'Burst balloons variant with fixed multiplier rules',
            ],
          },
          {
            name: 'Round 2 — DSA Technical Interview 1',
            duration: '60 mins',
            summary:
              'Live coding in HackerRank CodePair. Interviewer expected working executable code and clean edge-case tests without hints.',
            actualQuestions: [
              'Minimum initial battery to traverse a grid with negative and positive cells (Dungeon Game DP)',
              'Word Ladder II returning all shortest transformation sequences without MLE',
            ],
          },
          {
            name: 'Round 3 — LLD / BPS System Design Round',
            duration: '60 mins',
            summary:
              'Modeled an advance cab reservation system and walked through SQL schema + locking strategy to avoid double assignment.',
            actualQuestions: [
              'Design a Cab Reservation & Fleet Utilization Allocation Engine',
              'How do you prevent race conditions between two dispatchers booking the same driver?',
            ],
          },
          {
            name: 'Round 4 — Hiring Manager Round',
            duration: '45 mins',
            summary:
              'Evaluated ownership on past distributed projects, SQL vs NoSQL consistency reasoning, and incident debugging rigor.',
            actualQuestions: [
              'Explain why you chose Redis vs PostgreSQL for location tracking vs billing',
              'Walk through how you would debug a sudden p99 spike after a deployment',
            ],
          },
        ],
        takeaways: [
          'Practice interval DP and state-space Dijkstra/BFS (node + extra constraint dimension) — Uber OAs consistently test non-standard shortest paths.',
          'In the BPS/LLD round, explicitly write out database schema constraints, indexes, and optimistic/pessimistic locking SQL rather than stopping at class diagrams.',
          'Always verify CodePair code by writing small unit assertions in main() before handing back control to the interviewer.',
        ],
      },
      {
        trackLabel: 'Uber She++ / Summer Intern -> PPO Conversion',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Hackathon / Challenge Fast-Track',
        difficulty: 'Medium-Hard',
        verdict: 'PPO Converted',
        overview:
          'Selected via diversity coding challenge and technical interviews for a 10-week internship on rider pricing telemetry, converting to a full-time SDE-1 offer via final bar-raiser evaluation.',
        rounds: [
          {
            name: 'Round 1 — HackerRank Screening Test',
            duration: '75 mins',
            summary:
              '3 Medium-Hard DSA problems emphasizing prefix sums, sliding windows, and graph BFS.',
            actualQuestions: [
              'Sliding window rate limiter simulation over timestamp logs',
              'Multi-source BFS shortest distance to nearest charging hub',
            ],
          },
          {
            name: 'Round 2 — Technical DSA + CS Core',
            duration: '60 mins',
            summary:
              'Evaluated clean recursion/DP formulation alongside OS concurrency primitives.',
            actualQuestions: [
              'Maximize points across N queues picking K items from fronts',
              'Explain thread starvation, deadlocks, and how optimistic locking works in SQL',
            ],
          },
          {
            name: 'Round 3 — PPO Final Engineering Review',
            duration: '60 mins',
            summary:
              'Presented intern project design doc (Kafka consumer idempotency & observability dashboard) plus an LLD food-order state machine exercise.',
            actualQuestions: [
              'Design the state transitions and schema for a Food Delivery Order Engine',
              'What happens if your Kafka consumer crashes right after updating Postgres but before committing offset?',
            ],
          },
        ],
        takeaways: [
          'For intern PPO conversions, treat your intern design doc as a production system spec: explicitly document failure modes, DLQs, and idempotency.',
          'Never jump straight to coding in DSA rounds — state brute-force complexity, identify the invariant (prefix sum / state DP), and get buy-in first.',
          'Know how at-least-once message delivery interacts with database uniqueness constraints.',
        ],
      },
      {
        trackLabel: 'Off-Campus SDE-1 (Uber Eats Platform)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Referral-backed off-campus candidate cleared both DSA rounds with clean code, but stumbled in the LLD/BPS round on state-machine invariants and SQL vs NoSQL consistency justification.',
        rounds: [
          {
            name: 'Round 1 — DSA Technical Round',
            duration: '60 mins',
            summary:
              'Solved dynamic MST road-addition query and interval scheduling cleanly in C++.',
            actualQuestions: [
              'Incremental MST update cost when proposing new weighted edges',
              'Minimum fleet size needed for overlapping trip intervals',
            ],
          },
          {
            name: 'Round 2 — DSA Technical Round 2',
            duration: '60 mins',
            summary:
              'Solved Burst Balloons interval DP with minor hint on boundary padding.',
            actualQuestions: [
              'Burst Balloons optimal coin maximization',
              'Detect cycle and shortest path in directed weighted graph',
            ],
          },
          {
            name: 'Round 3 — LLD & System Design (Deciding Round)',
            duration: '60 mins',
            summary:
              'Designed Food Delivery Order System classes quickly, but stored mutable menu prices via foreign key, missed idempotency keys on payment webhooks, and proposed Cassandra for financial settlement without explaining conflict resolution.',
            actualQuestions: [
              'Design Food Delivery Order State & Schema',
              'Justify SQL vs NoSQL choice for order ledger vs courier GPS pings',
            ],
          },
        ],
        takeaways: [
          'At Uber, the LLD/BPS round carries equal weight to DSA — pure CP prep without backend schema & consistency discipline gets rejected at the final hurdle.',
          'Always snapshot immutable historical data (item price at checkout, tax rate) in order tables rather than referencing live mutable catalog rows.',
          'Never pick NoSQL for transactional money/order state unless you can articulate exact quorum and conflict-resolution semantics.',
        ],
      },
    ],
  },

  phonepe: {
    qa: [
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Thread-Safe Multilevel LRU/LFU Cache with Pluggable Eviction Policies',
        prompt:
          'Design and implement an extensible Multilevel Cache system (L1 -> L2 -> ... -> Ln) supporting read(key), write(key, value), and stats(). Each tier has a configurable capacity, read latency, write latency, and independent eviction policy (LRU or LFU). On an L1 miss found at L_i, promote the entry upward into L1..L_{i-1} and accumulate total read/write time. Follow-up: handle concurrent reads/writes safely.',
        whyAsked:
          'PhonePe Machine Coding checks whether you cleanly compose Strategy (EvictionPolicy), Chain of Responsibility (CacheLevel), and O(1) data structures while anticipating concurrency probes during the 30-minute review.',
        answerHtml:
          '<p>Separate the recursive/iterative tier traversal from each tier&apos;s eviction mechanics using an <code>EvictionPolicy&lt;K&gt;</code> interface.</p><ul><li><strong>O(1) LFU &amp; LRU Internals:</strong><ul><li><code>LRU</code>: HashMap + custom Doubly Linked List (O(1) move-to-head and tail eviction).</li><li><code>LFU</code>: <code>Map&lt;K, Node&gt;</code> + <code>Map&lt;Integer, DoublyLinkedList&gt;</code> + scalar <code>minFreq</code> so incrementing frequency and evicting the least-frequent oldest key both run in strict <strong>O(1)</strong>.</li></ul></li><li><strong>Multilevel Promotion:</strong> Read from <code>L1</code> down to <code>Ln</code>, accumulating <code>readTime</code>. Once hit at tier <code>i</code>, propagate writes back up from <code>i-1</code> down to <code>1</code> accumulating <code>writeTime</code>.</li><li><strong>Write Policy &amp; Concurrency:</strong> Implement Write-Through across tiers (skipping redundant writes if value already matches to save latency). Under concurrency, avoid a single global lock across all tiers; use per-key striped locks (<code>Lock[64]</code> indexed by <code>key.hashCode() &amp; 63</code>) or <code>ReentrantReadWriteLock</code> per tier when LRU metadata updates permit bounded lock scope.</li></ul><p><strong>Complexity:</strong> <code>O(T)</code> per operation across <code>T</code> tiers since every tier access/eviction is <code>O(1)</code>.</p>',
        followUp:
          'In a striped-lock design, how do you safely evict an arbitrary LRU tail key belonging to a different stripe without risking a deadlock?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Splitwise Expense Sharing & Minimum-Transaction Debt Simplification',
        prompt:
          'Build an in-memory Splitwise backend supporting group creation, adding expenses with EQUAL, EXACT, and PERCENTAGE split types, viewing per-user net balances, and simplifying group debts to minimize the total number of settlement transactions. Live twist: support dynamic expense editing/deletion and precision rounding down to paise (integer minor units).',
        whyAsked:
          'Classic PhonePe Machine Coding prompt combining financial precision rules (never float/double for currency!), Strategy validation, and NP-hard debt simplification tradeoffs.',
        answerHtml:
          '<p>Store all monetary amounts in integer minor units (paise/cents as <code>long</code>) and separate split validation from debt-graph simplification.</p><ul><li><strong>Rounding Remainder Rule:</strong> For <code>EQUAL</code> and <code>PERCENTAGE</code> splits, assign <code>floor(total / n)</code> (or exact basis points) and deterministically allocate the residual <code>total % n</code> paise to the first <code>r</code> participants (or payer-excluded users) so <code>sum(splits) == total</code> holds strictly.</li><li><strong>SplitStrategy Validation:</strong> Implement <code>EqualSplitValidator</code>, <code>ExactSplitValidator</code>, and <code>PercentSplitValidator</code> (verifying percentages sum to <code>10000</code> basis points).</li><li><strong>Debt Simplification:</strong> Compute net balance per user <code>net[u] = paid - owed</code>, drop zeros, and run:<ul><li><strong>Greedy (Production Default):</strong> Match largest creditor with largest debtor via two heaps in <code>O(U log U)</code> (at most <code>U - 1</code> transactions).</li><li><strong>Exact Minimum Transactions (Small Groups U &lt;= 15):</strong> Backtracking / Bitmask DP partitioning zero-sum subsets to minimize edge count.</li></ul></li></ul><p><strong>Complexity:</strong> <code>O(K)</code> per expense record; <code>O(U log U)</code> greedy settlement or <code>O(3^U)</code> exact subset-DP for small groups.</p>',
        followUp:
          'How do you handle an expense deletion or edit cleanly without corrupting already-recorded settlement payments?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Medium-Hard',
        title: 'Multi-Attribute Product Search Backend with Composite Filters & Dynamic Ranking',
        prompt:
          'Implement an in-memory product catalog search engine where products have arbitrary key-value attributes (brand, price, rating, ramGB, category). Support inverted-index lookups, compound boolean queries (AND, OR, range predicates), and dynamic sorting (price asc, rating desc, relevance).',
        whyAsked:
          'Tests how cleanly you model Specification/Filter composition and secondary indexing in OOP rather than writing O(N) linear scans per query.',
        answerHtml:
          '<p>Combine inverted attribute indexes with a composable Specification filter tree.</p><ul><li><strong>Indexing Layer:</strong> Maintain <code>Map&lt;String, Map&lt;Object, Set&lt;ProductId&gt;&gt;&gt;</code> for exact-match categorical attributes and <code>TreeMap&lt;Comparable, Set&lt;ProductId&gt;&gt;</code> for range-queryable numeric attributes (<code>price</code>, <code>rating</code>).</li><li><strong>Composable Criteria:</strong> Implement <code>Criteria</code> interface (<code>EqualsCriteria</code>, <code>RangeCriteria</code>, <code>AndCriteria</code>, <code>OrCriteria</code>). Intersect candidate ID sets starting from the smallest set size to minimize iteration cost.</li><li><strong>Pluggable Ranking:</strong> Apply a chain of comparators (<code>Comparator&lt;Product&gt;</code>) or weighted scoring strategy after filtering, then paginate with <code>(offset, limit)</code>.</li></ul><p><strong>Complexity:</strong> <code>O(A log P)</code> write per product with <code>A</code> indexed attributes; <code>O(minBucket + R log R)</code> query where <code>R</code> is matched candidate count.</p>',
        followUp:
          'How would you support typo-tolerant prefix search on product titles alongside exact attribute filters?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'BookMyShow Concurrent Seat Locking Engine with TTL Expiry',
        prompt:
          'Design a ticket booking backend supporting shows, auditorium seat layouts (Regular/Recliner), temporary seat holds during payment (5-minute TTL), booking confirmation, and automatic release of expired holds. Address how two users clicking the exact same seats concurrently are handled cleanly.',
        whyAsked:
          'PhonePe reviewers routinely push BookMyShow/Snake-and-Ladder designs straight into concurrency correctness, deadlocks on multi-seat locks, and stale TTL cleanup.',
        answerHtml:
          '<p>Avoid holding DB/JVM locks for 5 minutes while a user types their UPI PIN; instead model explicit soft-lock state with timestamps.</p><ul><li><strong>Seat State Machine:</strong> <code>AVAILABLE -&gt; HELD(holdId, userId, expiresAt) -&gt; BOOKED</code>. Any seat whose <code>status == HELD &amp;&amp; now &gt; expiresAt</code> is treated lazily as <code>AVAILABLE</code>.</li><li><strong>Deadlock-Free Multi-Seat Lock:</strong> When locking seats <code>[S12, S5, S8]</code>, sort seat IDs canonically first! Validate all seats are free/expired under synchronized show lock (or SQL <code>FOR UPDATE</code> ordered by <code>seat_id</code>) before transitioning all atomically — partial holds must never occur.</li><li><strong>Confirmation Validation:</strong> Before marking <code>BOOKED</code>, verify <code>seat.holdId == req.holdId &amp;&amp; now &lt;= seat.expiresAt</code>. If a delayed payment webhook arrives after TTL expiry and another user already grabbed the seat, trigger an automatic refund workflow!</li></ul><p><strong>Complexity:</strong> <code>O(K log K)</code> to sort and lock <code>K</code> requested seats atomically.</p>',
        followUp:
          'If this service scales across 10 stateless nodes with Redis as the lock store, how do you implement atomic multi-seat hold acquisition without partial holds?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'All-O(1) Frequency Data Structure (inc, dec, getMaxKey, getMinKey)',
        prompt:
          'Design a data structure supporting inc(key), dec(key), getMaxKey(), and getMinKey() in strict O(1) worst-case (or O(1) amortized for hash lookup) time complexity. Keys not present start at frequency 1 on inc, and frequency 0 keys are removed on dec.',
        whyAsked:
          'Frequently asked at PhonePe because it requires maintaining sorted frequency buckets dynamically without log(N) heaps or TreeMaps.',
        answerHtml:
          '<p>Maintain a Doubly Linked List of <strong>Frequency Buckets</strong> sorted strictly in ascending order of count, paired with a <code>Map&lt;String, BucketNode&gt;</code>.</p><ul><li><strong>Bucket Structure:</strong> Each <code>BucketNode</code> holds <code>int freq</code>, <code>Set&lt;String&gt; keys</code>, <code>prev</code>, and <code>next</code>. Dummy <code>head</code> and <code>tail</code> sentinels eliminate null checks.</li><li><strong><code>inc(key)</code>:</strong> If absent, insert into bucket <code>freq = 1</code> (creating it after <code>head</code> if <code>head.next.freq != 1</code>). If present in bucket <code>b</code>, move <code>key</code> to <code>b.next</code> if <code>b.next.freq == b.freq + 1</code>, else insert a new bucket <code>b.freq + 1</code> right after <code>b</code>. Remove <code>b</code> if <code>b.keys.isEmpty()</code>.</li><li><strong><code>dec(key)</code>:</strong> Symmetric backward move to <code>b.freq - 1</code> (or delete key completely if <code>b.freq == 1</code>), deleting <code>b</code> if empty.</li><li><strong><code>getMaxKey()</code> / <code>getMinKey()</code>:</strong> Return any element via <code>tail.prev.keys.iterator().next()</code> or <code>head.next.keys.iterator().next()</code> in <strong>O(1)</strong>.</li></ul><p><strong>Complexity:</strong> Strict <code>O(1)</code> average time per operation; <code>O(N)</code> space for <code>N</code> distinct keys.</p>',
        followUp:
          'How would you modify this structure if getMaxKey must also break frequency ties by most-recently-updated key?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Minimum-Cost Graph M-Coloring with Adjacent Conflict Constraints',
        prompt:
          'Given an undirected graph with V vertices (V <= 20), E edges, and M available colors where assigning color c to vertex u costs cost[u][c], assign a color to every vertex such that no two adjacent vertices share the same color and total cost is minimized. Report -1 if no valid coloring exists.',
        whyAsked:
          'PhonePe wraps classic M-Coloring with optimization costs to test branch-and-bound pruning instead of blind exponential search.',
        answerHtml:
          '<p>Combine constraint propagation with lower-bound pruning so unpromising branches terminate early.</p><ul><li><strong>Greedy Lower Bound Precompute:</strong> For each vertex <code>u</code>, precompute <code>minCost[u] = min_c cost[u][c]</code>, and build suffix sums <code>remMinCost[idx]</code>. During backtracking at vertex <code>idx</code>, if <code>currentCost + remMinCost[idx] &gt;= bestCost</code>, prune immediately.</li><li><strong>Variable Ordering Heuristic (MRV):</strong> Order vertices by descending degree (highest-constrained first) so conflicts surface near the root of the recursion tree.</li><li><strong>Special Case Optimization:</strong> Check if the graph is a tree/DAG or bipartite when <code>M == 2</code> (solvable in <code>O(V + E)</code> via DP/BFS).</li></ul><pre><code>if (currCost + remMin[idx] &gt;= bestCost) return;\nfor (int c : sortedColorsByCost[u]) {\n  if (isValid(u, c)) {\n    color[u] = c;\n    dfs(idx + 1, currCost + cost[u][c]);\n    color[u] = -1;\n  }\n}</code></pre><p><strong>Complexity:</strong> Worst-case <code>O(M^V)</code>, practically orders of magnitude faster with cost-sorted color ordering and suffix lower-bound pruning.</p>',
        followUp:
          'If the graph is guaranteed to be a tree and V = 10^5, M = 100, how do you solve this in O(V * M) time?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Split Array Largest Sum (Transaction Batch Load Balancing)',
        prompt:
          'Given an array of N positive transaction weights and K worker shards (1 <= K <= N), partition the array into K non-empty contiguous subarrays so that the maximum subarray sum among the K partitions is minimized. Return that minimized maximum sum.',
        whyAsked:
          'Tests binary search on monotonic answer spaces, overflow safety with 64-bit sums, and exact feasibility-check edge cases.',
        answerHtml:
          '<p>Notice the feasibility predicate <code>canSplit(limit)</code> is monotonic: if we can partition into at most <code>K</code> contiguous segments each summing <code>&lt;= limit</code>, we can also succeed for any <code>limit2 &gt; limit</code>.</p><ul><li><strong>Search Bounds:</strong> Set <code>low = max(nums)</code> (a single item cannot be split) and <code>high = sum(nums)</code> using <code>long</code> to prevent 32-bit integer overflow.</li><li><strong>Feasibility Check:</strong> Greedily pack contiguous elements into the current shard until adding <code>nums[i]</code> exceeds <code>mid</code>, at which point increment <code>shardsUsed++</code> and start a new shard with <code>nums[i]</code>. Return <code>shardsUsed &lt;= K</code>.</li><li><strong>Subtle Trap:</strong> If <code>nums</code> can contain negative values, monotonicity breaks and binary search fails — you must fall back to <code>O(K * N^2)</code> prefix-sum DP.</li></ul><p><strong>Complexity:</strong> <code>O(N log(sum - max))</code> time and <code>O(1)</code> auxiliary space.</p>',
        followUp:
          'If we also want to reconstruct the exact K split boundaries while keeping partitions as balanced as possible, how do you adjust the greedy pass?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Burst Balloons Variant with Asymmetric Boundary Weighting',
        prompt:
          'Given N checkpoints with risk scores a[0..N-1], removing checkpoint i incurs penalty L[i] * a[i] * R[i] where L[i] and R[i] are the nearest surviving left and right checkpoints (boundaries have value 1). Find the minimum total penalty to clear all N checkpoints.',
        whyAsked:
          'Checks whether a candidate truly understands Interval DP state independence vs memorizing a single LeetCode max-coin formula.',
        answerHtml:
          '<p>Invert the perspective from maximization to minimization over open intervals <code>(l, r)</code> using the exact same last-removed invariant.</p><ul><li><strong>Base Cases:</strong> For adjacent boundaries <code>r == l + 1</code>, there are no checkpoints strictly inside <code>(l, r)</code>, so <code>dp[l][r] = 0</code>.</li><li><strong>Recurrence:</strong> Initialize <code>dp[l][r] = INF</code> for <code>r - l &gt;= 2</code>. Pick <code>k</code> in <code>(l, r)</code> as the last checkpoint removed:<br><code>dp[l][r] = min(dp[l][r], dp[l][k] + dp[k][r] + A[l] * A[k] * A[r])</code>.</li><li><strong>Order of Evaluation:</strong> Iterate interval length <code>len</code> from <code>2</code> up to <code>N + 1</code> so sub-intervals <code>(l, k)</code> and <code>(k, r)</code> are finalized before <code>(l, r)</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N^3)</code> time and <code>O(N^2)</code> space.</p>',
        followUp:
          'What if instead of product A[l]*A[k]*A[r], removing k costs only A[k] + min(A[l], A[r]) — can that be solved faster than O(N^3)?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Restore Valid IPv4 Addresses & Minimum Hops in Jump Game II',
        prompt:
          'Part A: Given a digit-only string S (length <= 20), return all valid IPv4 addresses formed by inserting three dots (no leading zeros like "01", each octet in [0..255]). Part B: Given jump capacities nums[0..N-1], find minimum jumps to reach N-1 (or -1 if unreachable).',
        whyAsked:
          'Common PhonePe OA/Tech R1 pair testing disciplined backtracking pruning and O(N) greedy reachability.',
        answerHtml:
          '<p>Both problems punish sloppy boundary checks despite clean conceptual formulations.</p><ul><li><strong>IPv4 Restoration Pruning:</strong> Track <code>(startIdx, segmentsPlaced)</code>. Prune immediately if remaining characters <code>&lt; (4 - segments)</code> or <code>&gt; 3 * (4 - segments)</code>. For a 1..3 digit slice, reject if <code>len &gt; 1 &amp;&amp; s[startIdx] == &apos;0&apos;</code> or parsed integer <code>&gt; 255</code>.</li><li><strong>Jump Game II Reachability:</strong> Maintain <code>currentEnd</code> (furthest index reachable in <code>jumps</code> hops) and <code>farthest</code> (furthest index seen so far). Iterate <code>i</code> from <code>0</code> to <code>N - 2</code>: update <code>farthest = max(farthest, i + nums[i])</code>. When <code>i == currentEnd</code>: if <code>farthest &lt;= currentEnd</code>, return <code>-1</code> (stuck!); else <code>jumps++; currentEnd = farthest</code>.</li></ul><p><strong>Complexity:</strong> Part A runs in <code>O(3^4)</code> constant bounded combinations (at most 81 splits); Part B runs in <code>O(N)</code> time and <code>O(1)</code> space.</p>',
        followUp:
          'In Jump Game II, how would you find the minimum jumps if jumping backward is also allowed from certain indices (Jump Game III/IV style)?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Hard',
        title: 'B-Tree vs B+ Tree Internals, Page Splits & Write Amplification in Payment Ledgers',
        prompt:
          'Why do InnoDB and PostgreSQL use B+ Trees rather than classic B-Trees or Hash Indexes for transactional payment tables? Explain page fanout math, leaf-level range scans, and why random UUIDv4 primary keys hurt write throughput.',
        whyAsked:
          'PhonePe processes massive payment ledger tables; interviewers dig into storage-engine internals to verify real systems literacy.',
        answerHtml:
          '<p>B+ Trees optimize disk I/O by maximizing branching factor per 16KB page and keeping sequential scans cache-friendly.</p><ul><li><strong>B-Tree vs B+ Tree:</strong> Classic B-Trees store row payloads inside internal nodes, shrinking key capacity per page and forcing deeper trees. B+ Trees store only routing keys in internal nodes (high fanout, typically 3–4 levels for 100M+ rows) and pack all data pointers/rows into doubly-linked leaf pages for fast <code>BETWEEN</code> / pagination scans.</li><li><strong>Random UUIDv4 Write Amplification:</strong> Inserting monotonic IDs (auto-increment / UUIDv7) appends to the rightmost leaf page sequentially. Random UUIDv4 inserts scatter across cold leaf pages, causing buffer pool cache misses, frequent 50/50 B+ tree <strong>page splits</strong>, fragmentation, and heavy WAL dirty-page writes.</li><li><strong>Secondary Index Cost:</strong> In InnoDB, secondary indexes store the clustered PK at their leaves — bloated PKs bloat every secondary index too.</li></ul>',
        followUp:
          'When does an LSM-Tree (RocksDB/Cassandra) beat a B+ Tree, and what read-amplification price does it pay?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'ACID Isolation Anomalies, Gap Locks & Nth Highest Salary Execution',
        prompt:
          'Compare READ COMMITTED, REPEATABLE READ, and SERIALIZABLE on Dirty Reads, Non-Repeatable Reads, and Phantom Reads in MySQL InnoDB vs PostgreSQL. Also write an optimized SQL query to return the Nth highest distinct salary per department.',
        whyAsked:
          'Tests precise knowledge of MVCC vs locking behaviors and window-function fluency over slow correlated subqueries.',
        answerHtml:
          '<p>Do not conflate PostgreSQL SSI (Serializable Snapshot Isolation) with MySQL InnoDB Next-Key locking.</p><ul><li><strong>Isolation Subtlety:</strong><ul><li><code>READ COMMITTED</code>: Prevents dirty reads; each statement sees a fresh snapshot, allowing non-repeatable and phantom reads.</li><li><code>REPEATABLE READ</code>: Transactions reuse their first read snapshot. PostgreSQL forbids phantom reads on plain snapshots (though write skew can occur); MySQL InnoDB prevents phantoms on locking reads (<code>FOR UPDATE</code>) via <strong>Next-Key Locks</strong> (record + gap lock).</li><li><code>SERIALIZABLE</code>: Eliminates write skew and all anomalies via predicate locking / SSI aborts.</li></ul></li><li><strong>Nth Highest Salary Per Department:</strong> Avoid <code>O(N^2)</code> correlated subqueries; use <code>DENSE_RANK()</code> with an index on <code>(dept_id, salary DESC)</code>:</li></ul><pre><code>WITH ranked AS (\n  SELECT dept_id, emp_id, salary,\n         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk\n  FROM employees\n)\nSELECT dept_id, emp_id, salary FROM ranked WHERE rnk = :n;</code></pre>',
        followUp:
          'Give a concrete example of Write Skew under Snapshot Isolation (REPEATABLE READ) and show how to fix it.',
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Lock Contention, TLS Handshake Overhead & Connection Pooling in High-TPS Gateways',
        prompt:
          'A PhonePe payment microservice sees CPU spiking on GC and lock contention under 10k RPS, while downstream bank gateways show elevated latency on fresh connections. Diagnose HTTP/HTTPS handshake cost, connection pool sizing, and lock-striping fixes.',
        whyAsked:
          'Bridges networking (TCP + TLS handshake RTTs) with JVM/backend thread contention.',
        answerHtml:
          '<p>Minimize per-request connection setup and shrink critical sections to eliminate thread convoying.</p><ul><li><strong>HTTP/HTTPS Cost:</strong> A fresh HTTPS connection incurs 1 RTT TCP handshake + 1–2 RTT TLS handshake (TLS 1.3 reduces to 1-RTT, or 0-RTT with session resumption, though 0-RTT is unsafe for non-idempotent POST payments due to replay risk!). Always use persistent keep-alive HTTP/1.1 pools or HTTP/2 multiplexed connections to downstream gateways.</li><li><strong>Lock Contention Fix:</strong> Never wrap network calls or heavy serialization inside <code>synchronized</code> blocks. Replace coarse locks with <code>LongAdder</code> for metrics, <code>ConcurrentHashMap.computeIfAbsent</code> carefully (note Java 8 computes hold bucket lock!), or lock-striping on <code>merchantId</code>.</li><li><strong>Pool Sizing:</strong> Oversized DB pools (e.g., 500 threads on 8 DB cores) degrade throughput via context switching; size HikariCP near <code>(cores * 2) + disk_spindles</code> and queue excess work with tight timeouts.</li></ul>',
        followUp:
          'Why is TLS 1.3 0-RTT early data dangerous specifically for UPI payment initiation endpoints?',
      },
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Software Engineer (Payments Core)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Intense 4-stage campus loop testing story-wrapped DSA in OA, full executable LLD in Machine Coding with a 30-minute concurrency grill, and deep DBMS/OS core knowledge.',
        rounds: [
          {
            name: 'Round 1 — Online Assessment',
            duration: '90 mins',
            summary:
              '4 dense story-wrapped DSA questions (graph coloring, binary search on answer, interval DP, string backtracking).',
            actualQuestions: [
              'Split Array Largest Sum disguised as merchant settlement batching',
              'Minimum-cost M-Coloring of conflicting server nodes',
              'Restore valid IPv4 segments from corrupted packet string',
            ],
          },
          {
            name: 'Round 2 — Machine Coding + Concurrency Probe',
            duration: '90 mins + 30 mins review',
            summary:
              'Implemented a Multilevel Cache (LRU/LFU tiers) with pluggable eviction policies and full unit tests. Review focused heavily on thread safety and O(1) LFU correctness.',
            actualQuestions: [
              'Build Multilevel Cache supporting configurable LRU/LFU per level',
              'Review twist: How do you make get/put thread-safe without blocking reads across independent keys?',
            ],
          },
          {
            name: 'Round 3 — DSA & Core CS Deep Dive',
            duration: '60 mins',
            summary:
              'One tricky data-structure design question plus rapid-fire DBMS indexing and OS isolation questions.',
            actualQuestions: [
              'Design O(1) inc/dec/getMaxKey/getMinKey structure (All O`one)',
              'Compare B-Tree vs B+ Tree and explain InnoDB Next-Key locking for phantom reads',
            ],
          },
          {
            name: 'Round 4 — Hiring Manager Round',
            duration: '45 mins',
            summary:
              'Walked through past backend project architecture, TLS connection pooling, and handling payment timeouts idempotently.',
            actualQuestions: [
              'How does HTTPS TLS 1.3 handshake work and why keep persistent downstream pools?',
              'Describe a situation where you spotted a subtle race condition before production',
            ],
          },
        ],
        takeaways: [
          'PhonePe Machine Coding evaluations treat the 30-minute review as a design defense — anticipate concurrency, memory leaks, and extensibility questions.',
          'Practice translating 3-paragraph PhonePe OA word problems quickly into bare mathematical constraints.',
          'Know B+ Tree page mechanics, ACID isolation anomalies, and HTTP/TLS internals cold — Core CS is never skipped.',
        ],
      },
      {
        trackLabel: 'Summer Intern -> Full-Time PPO (Merchant App Backend)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'PPO Converted',
        overview:
          'Converted a 2-month internship into a full-time offer by delivering an asynchronous settlement reconciliation job and passing the final technical bar-raiser.',
        rounds: [
          {
            name: 'Round 1 — Intern Hiring OA',
            duration: '90 mins',
            summary:
              '3 Medium-Hard DSA questions focusing on DP, greedy jumps, and hash-based sliding windows.',
            actualQuestions: [
              'Jump Game II minimum hops with unreachable guard',
              'Burst Balloons interval DP',
            ],
          },
          {
            name: 'Round 2 — Intern Tech Interview',
            duration: '60 mins',
            summary:
              'Live coding plus SQL query optimization and OS deadlock conditions.',
            actualQuestions: [
              'Find Nth highest distinct salary per department using window functions',
              'Implement Splitwise equal and exact split validator cleanly in OOP',
            ],
          },
          {
            name: 'Round 3 — PPO Evaluation Loop',
            duration: '60 mins',
            summary:
              'Code walkthrough of intern PRs, error recovery on partial DB writes, and one live LLD concurrency exercise.',
            actualQuestions: [
              'BookMyShow concurrent seat hold with TTL expiration and deadlock-free multi-seat lock',
              'How did you ensure idempotency in your settlement reconciliation retry worker?',
            ],
          },
        ],
        takeaways: [
          'Never use floating-point double/float for monetary splits in PhonePe LLD rounds — always convert to integer paise.',
          'During internships, write clean integration tests and explicit failure metrics so your PPO panel sees production engineering maturity.',
          'Sort lock IDs canonically whenever locking multiple entities (seats, accounts) simultaneously.',
        ],
      },
      {
        trackLabel: 'Off-Campus SDE-1 Drive (Consumer Platform)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Candidate passed OA and built a working single-threaded Splitwise CLI in Machine Coding, but failed the concurrency review and Core CS lock-contention questions.',
        rounds: [
          {
            name: 'Round 1 — OA Screening',
            duration: '90 mins',
            summary:
              'Solved 3 of 4 coding problems cleanly.',
            actualQuestions: [
              'Split Array Largest Sum',
              'Shortest path in weighted grid',
            ],
          },
          {
            name: 'Round 2 — Machine Coding',
            duration: '90 mins + 30 mins review',
            summary:
              'Splitwise worked for happy paths, but used BigDecimal carelessly without remainder distribution and could not adapt to concurrent group updates during review.',
            actualQuestions: [
              'Design Splitwise with minimum cash-flow settlement',
              'Review probe: How would you prevent stale balance reads when two group members log expenses simultaneously?',
            ],
          },
          {
            name: 'Round 3 — Tech + Core CS',
            duration: '60 mins',
            summary:
              'Struggled explaining B+ tree secondary index lookup overhead and how ReentrantReadWriteLock avoids starvation.',
            actualQuestions: [
              'Why does InnoDB use B+ Trees over Hash Indexes for range queries?',
              'Explain lock contention fixes in high-throughput Java services',
            ],
          },
        ],
        takeaways: [
          'A working single-threaded demo is only half of PhonePe Machine Coding; rehearse thread-safety upgrades (locks, atomics, version fields) before the review.',
          'Do not overlook penny-rounding invariants in fintech LLD prompts.',
          'Revise B+ tree internals, MVCC, and Java concurrency primitives thoroughly even for SDE-1 roles.',
        ],
      },
    ],
  },

  razorpay: {
    qa: [
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'In-Memory Relational Store with Typed Columns, Secondary Indexes & Filtered Queries',
        prompt:
          'Build an in-memory SQL-like Relational Store supporting createTable(name, schema), insert(table, rowMap), createIndex(table, column), and selectWhere(table, predicates, orderBy). Support INT and VARCHAR(maxLen) type/length constraints, NOT NULL checks, and accelerate equality/range queries via secondary indexes.',
        whyAsked:
          'A signature Razorpay Machine Coding task evaluating clean OO abstraction (Table, ColumnSchema, IndexStrategy, QueryPredicate) and index maintenance invariants on mutations.',
        answerHtml:
          '<p>Separate storage layout from secondary indexing and predicate planning so adding new column types or index types does not break table CRUD.</p><ul><li><strong>Schema &amp; Constraint Validation:</strong> Model <code>ColumnDef(name, DataType, maxLength, nullable)</code>. Validate incoming rows atomically before assigning a monotonic internal <code>rowId</code> so failed inserts leave zero partial index state.</li><li><strong>Index Abstraction:</strong> Maintain <code>Map&lt;String, TableIndex&gt;</code> per table:<ul><li><code>HashIndex</code> (<code>Map&lt;Object, Set&lt;Long&gt;&gt;</code>) for <code>O(1)</code> equality lookups.</li><li><code>TreeIndex</code> (<code>TreeMap&lt;Comparable, Set&lt;Long&gt;&gt;</code>) for <code>&gt;, &lt;, BETWEEN</code> range scans and pre-sorted ordering.</li></ul></li><li><strong>Query Planner:</strong> Inspect <code>AND</code> predicates first for an indexed column to narrow candidate <code>rowId</code>s (index scan), falling back to full table scan only when no selective index matches, then apply residual non-indexed predicates.</li><li><strong>Edge Cases:</strong> Guard against mutating caller-passed maps after insert (defensive copy), <code>VARCHAR</code> length overflow, and <code>null</code> keys in <code>TreeMap</code> (keep a separate <code>nullRowIds</code> set).</li></ul><p><strong>Complexity:</strong> <code>O(K log N)</code> per insert across <code>K</code> TreeIndexes; <code>O(log N + M)</code> for indexed range scans returning <code>M</code> matching rows.</p>',
        followUp:
          'How would you support composite multi-column indexes (colA, colB) and implement row-level DELETE/UPDATE without leaving stale rowIds inside indexes?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Hierarchical Document Permission Service (Read/Edit Inheritance & Revocation)',
        prompt:
          'Design a Document & Folder Permission Service (like Google Drive / Razorpay Dashboard RBAC) supporting createFolder, createDoc, moveNode, grantPermission(userId, nodeId, READ|EDIT|ADMIN), revokePermission, and checkAccess(userId, nodeId). Permissions inherit down the folder hierarchy, explicit grants on child nodes can elevate or override, and moving a folder must not create cycles or leak stale inherited access.',
        whyAsked:
          'Tests tree/DAG permission resolution, explicit deny vs role precedence, and cycle detection under concurrent hierarchy mutations.',
        answerHtml:
          '<p>Model permissions cleanly by separating hierarchy topology from access evaluation policy.</p><ul><li><strong>Node &amp; Cycle Guard:</strong> Store <code>parentId</code> per node (enforcing a strict tree/forest). On <code>moveNode(nodeId, newParentId)</code>, walk ancestors from <code>newParentId</code> upward to ensure <code>nodeId</code> is never encountered — preventing cycles in <strong>O(H)</strong>.</li><li><strong>Effective Permission Resolution:</strong> Two standard strategies:<ul><li><strong>Read-Time Ancestor Walk:</strong> Walk from target node up to root, collecting explicit ACL entries (<code>ADMIN &gt; EDIT &gt; READ &gt; DENY</code>). If nearest-override wins, stop at the first explicit entry for <code>userId</code> or user&apos;s groups; if additive-max wins, take the highest non-revoked level along the path.</li><li><strong>Materialized Closure / Path Prefix:</strong> Store materialized path strings <code>/rootId/folderId/docId</code> for fast prefix checks when read volume vastly exceeds folder moves.</li></ul></li><li><strong>Edge Cases:</strong> Revoking an inherited permission on a child node requires an explicit <code>EXPLICIT_DENY</code> marker rather than simply deleting a nonexistent child ACL entry!</li></ul><p><strong>Complexity:</strong> <code>O(H)</code> per permission check and move where <code>H</code> is tree depth (or <code>O(1)</code> with cached versioned ACLs invalidated on ancestor grant/move).</p>',
        followUp:
          'If a folder with 50,000 nested documents is moved under a restricted parent, how do you avoid 50,000 synchronous DB row updates while keeping checkAccess fast?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Medium-Hard',
        title: 'Multi-Channel Failover Notification Router with Circuit Breakers & Idempotency',
        prompt:
          'Design a Payment Notification Router delivering transaction OTPs/receipts across SMS, Email, and Push channels, each backed by multiple external vendors (e.g., Twilio, Gupshup). Support priority routing, automatic failover when a vendor breaches error thresholds, and deduplication if the upstream payment service retries the same notification request.',
        whyAsked:
          'Directly reflects Razorpay production reliability patterns: vendor failover, circuit breaking, and duplicate-alert prevention.',
        answerHtml:
          '<p>Compose Chain of Responsibility across ranked vendors with a stateful Circuit Breaker wrapper per provider.</p><ul><li><strong>Provider Circuit Breaker:</strong> Wrap each <code>VendorClient</code> in a <code>CircuitBreaker(CLOSED, OPEN, HALF_OPEN)</code> tracking sliding failure rate over the last <code>W</code> seconds. In <code>OPEN</code> state, fail fast immediately without wasting timeout threads until cooldown expires.</li><li><strong>Routing &amp; Failover Policy:</strong> Order candidate vendors per channel by configured weight/SLA. On transient failure or open circuit, advance to the secondary vendor; only fall back across channels (e.g., SMS -&gt; Email) if permitted by message urgency policy.</li><li><strong>Idempotency Deduplication:</strong> Require an <code>idempotencyKey</code> (e.g., <code>txnId + eventType</code>). Store <code>PENDING / SENT</code> state atomically before dispatching externally so payment retries return the cached delivery receipt instead of spamming customers twice.</li></ul><p><strong>Complexity:</strong> <code>O(V)</code> worst-case failover across <code>V</code> configured vendors per channel; <code>O(1)</code> deduplication lookup.</p>',
        followUp:
          'If a vendor times out after 3 seconds even though it actually delivered the SMS, how do you prevent duplicate SMS delivery on failover?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Longest Substring with At Most K Distinct Characters',
        prompt:
          'Given a string S of length up to 10^5 and integer K >= 0, find the length (and starting index) of the longest contiguous substring containing at most K distinct characters. Handle K == 0, Unicode/ASCII character sets, and streaming character input where S is not indexable in full.',
        whyAsked:
          'Classic Razorpay OA / Tech R1 sliding window test checking clean frequency decrementing and streaming adaptations.',
        answerHtml:
          '<p>Use a sliding window <code>[left, right]</code> backed by a character frequency map and a live <code>distinctCount</code>.</p><ul><li><strong>Algorithm:</strong> Guard <code>if (k == 0) return 0</code>. Expand <code>right</code>, incrementing <code>freq[c]</code>; if <code>freq[c]</code> transitions from <code>0</code> to <code>1</code>, increment <code>distinctCount</code>. While <code>distinctCount &gt; k</code>, decrement <code>freq[s[left]]</code> (decrementing <code>distinctCount</code> when it hits <code>0</code>) and advance <code>left++</code>. Update <code>bestLen = max(bestLen, right - left + 1)</code>.</li><li><strong>Streaming Follow-Up:</strong> If characters arrive as an unbounded stream without holding full <code>S</code> in memory, store <code>Map&lt;Character, Integer&gt; lastOccurrenceIdx</code> (size at most <code>K + 1</code>). Whenever map size hits <code>K + 1</code>, evict the character with the minimum <code>lastOccurrenceIdx</code> (using a <code>LinkedHashMap</code> in access-order gives <strong>O(1)</strong> oldest-last-seen eviction!) and jump <code>left = evictedIdx + 1</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(K)</code> space using the <code>LinkedHashMap</code> streaming optimization.</p>',
        followUp:
          'How do you modify this to count the total number of substrings with AT MOST K distinct characters vs EXACTLY K distinct characters?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Maximum Path Sum in an N-ary Tree (Root-to-Leaf & Any-to-Any Variants)',
        prompt:
          'Given an N-ary tree where each node holds an integer weight (possibly negative), solve: (1) maximum root-to-leaf path sum, and (2) maximum path sum between any two nodes in the tree (passing through at most one LCA bend).',
        whyAsked:
          'Tests generalizing binary-tree DP to arbitrary branching factors without forgetting negative-weight pruning.',
        answerHtml:
          '<p>Compute post-order downward gains and track the best two child branches at every internal node for the bend path.</p><ul><li><strong>Root-to-Leaf Variant:</strong> Base case: if <code>node.children.isEmpty()</code>, return <code>node.val</code> (do NOT return 0 for empty children — negative leaves must still count!). For internal nodes, return <code>node.val + max_{c in children} rootToLeaf(c)</code>.</li><li><strong>Any-to-Any Path Variant:</strong> Post-order helper <code>maxDown(node)</code> returns the best downward path starting at <code>node</code> and extending into at most one child (clamped at 0 if all children are negative). Inside the node:<ul><li>Maintain the largest two positive child contributions <code>top1 &gt;= 0</code> and <code>top2 &gt;= 0</code>.</li><li>Update global <code>best = max(best, node.val + top1 + top2)</code>.</li><li>Return <code>node.val + top1</code> to parent.</li></ul></li></ul><pre><code>long top1 = 0, top2 = 0;\nfor (Node child : node.children) {\n  long gain = Math.max(0L, maxDown(child));\n  if (gain &gt; top1) { top2 = top1; top1 = gain; }\n  else if (gain &gt; top2) { top2 = gain; }\n}\nglobalMax = Math.max(globalMax, node.val + top1 + top2);\nreturn node.val + top1;</code></pre><p><strong>Complexity:</strong> <code>O(N)</code> time visiting every node once; <code>O(H)</code> stack space.</p>',
        followUp:
          'What if the path is constrained to have at most L edges, or must return the actual node sequence of the winning path?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Graph Bipartition & Odd-Cycle Witness Extraction in Fraud Detection',
        prompt:
          'Given an undirected graph of N accounts and M suspicious conflict links (possibly disconnected), determine whether accounts can be split into two conflict-free groups (Bipartite Check). If impossible, return an explicit odd-length cycle proving the conflict.',
        whyAsked:
          'Razorpay tests graph traversal completeness (handling disconnected components) plus witness reconstruction rather than just returning a boolean.',
        answerHtml:
          '<p>Run BFS 2-coloring over every unvisited component while tracking <code>parent[]</code> and <code>color[]</code>.</p><ul><li><strong>2-Coloring Pass:</strong> Initialize <code>color[0..N-1] = -1</code>. For each unvisited node <code>s</code>, set <code>color[s] = 0</code> and run BFS. For edge <code>(u, v)</code>: if <code>color[v] == -1</code>, set <code>color[v] = color[u] ^ 1</code> and <code>parent[v] = u</code>; else if <code>color[v] == color[u]</code>, we found a same-level or cross-level odd cycle!</li><li><strong>Extracting the Odd Cycle Witness:</strong> Walk <code>u</code> and <code>v</code> upward via <code>parent[]</code> simultaneously (because BFS depth differs by at most 1 when same-color collision occurs!) until reaching their LCA <code>w</code>. Stitch path <code>u -&gt; ... -&gt; w</code> with reversed path <code>v -&gt; ... -&gt; w</code>.</li></ul><p><strong>Complexity:</strong> <code>O(V + E)</code> time and <code>O(V)</code> space.</p>',
        followUp:
          'Can you solve dynamic edge-addition bipartition queries online using DSU with parity weights?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Edit Distance & Wildcard Pattern Matching (? and *) Optimization',
        prompt:
          'Implement both: (1) Minimum Edit Distance (insert, delete, replace) between strings A and B in O(min(|A|, |B|)) space, and (2) Wildcard Matching where ? matches any single character and * matches any sequence including empty.',
        whyAsked:
          'Tests 2D string DP compression and knowing when greedy backtracking beats DP for wildcard matching.',
        answerHtml:
          '<p>Both problems share prefix-matching DP structure, yet Wildcard Matching admits an <code>O(1)</code> space greedy pointer solution.</p><ul><li><strong>Space-Optimized Edit Distance:</strong> Keep a 1D array <code>dp[0..M]</code> representing the previous row and track scalar <code>prevDiag</code> (value of <code>dp[j - 1]</code> before updating) so <code>dp[j]</code> updates cleanly in-place:<br><code>if (A[i-1] == B[j-1]) cur = prevDiag; else cur = 1 + min(prevDiag, dp[j], dp[j-1]);</code>.</li><li><strong>O(1)-Space Greedy Wildcard Matching:</strong> Track pointers <code>sIdx, pIdx</code>, plus <code>starIdx</code> and <code>matchIdx</code>. On mismatch, if a prior <code>*</code> exists at <code>starIdx</code>, backtrack <code>pIdx = starIdx + 1</code> and consume one more character of <code>S</code> via <code>sIdx = ++matchIdx</code>. Collapse consecutive <code>**</code> upfront. Note: greedy works because matching <code>*</code> lazily and advancing one character on failure explores the exact necessary prefixes without exponential branching.</li></ul><p><strong>Complexity:</strong> Edit Distance is <code>O(|A| * |B|)</code> time, <code>O(min(|A|, |B|))</code> space; Greedy Wildcard is <code>O(|S| * |P|)</code> worst-case (average linear) and <code>O(1)</code> space.</p>',
        followUp:
          'Why does the greedy O(1)-space trick NOT work for Regular Expression Matching (a* meaning zero or more of the preceding character)?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Hard',
        title: 'Concurrency Anomalies in REST Payment APIs: Lost Updates, Write Skew & Idempotency',
        prompt:
          'A customer taps "Pay" twice concurrently (or a mobile client retries after a 504 timeout), hitting two API pods simultaneously. Walk through all race anomalies on wallet balance and payment capture tables, and design an airtight database + API idempotency protocol.',
        whyAsked:
          'Core Razorpay backend round question — fintech interviewers reject candidates who rely solely on application-level checks like SELECT then UPDATE.',
        answerHtml:
          '<p>Application-level "check if exists, then insert/deduct" creates a classic Time-of-Check-to-Time-of-Use (TOCTOU) race.</p><ul><li><strong>Idempotency Key Contract:</strong> Require client-generated <code>Idempotency-Key</code> header. Insert into <code>idempotency_keys(merchant_id, key, request_hash, status, response_payload)</code> protected by a <code>UNIQUE (merchant_id, key)</code> constraint.</li><li><strong>Detecting Payload Tampering &amp; In-Flight Races:</strong><ul><li>If duplicate insert fails with unique violation: inspect existing row. If <code>request_hash</code> differs, return <code>422 Unprocessable</code>. If <code>status == IN_PROGRESS</code>, return <code>409 Conflict / Retry-After</code>. If <code>COMPLETED</code>, replay cached <code>response_payload</code>.</li></ul></li><li><strong>Preventing Wallet Lost Update:</strong> Never compute <code>newBalance = oldBalance - amount</code> in app memory and write blindly. Execute atomic conditional update inside the transaction:<br><code>UPDATE wallets SET balance = balance - :amt, version = version + 1 WHERE id = :id AND balance &gt;= :amt;</code></li></ul>',
        followUp:
          'What happens if your DB transaction commits the payment capture, then the pod crashes before sending the response or publishing the settlement event?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Composite Index Column Order, Cardinality Selectivity & Covering Scans',
        prompt:
          'Given a 200M-row transactions(id, merchant_id, status, created_at, amount) table running queries filtering by (merchant_id, status, created_at BETWEEN ...), design the optimal composite index. Explain the Leftmost Prefix Rule, why status-first fails, and how Covering Indexes eliminate heap fetches.',
        whyAsked:
          'Razorpay backend interviews inspect real SQL query tuning intuition rather than textbook index definitions.',
        answerHtml:
          '<p>Order composite index columns by equality predicates first, range predicates last — balancing cardinality and query patterns.</p><ul><li><strong>Optimal Column Order:</strong> Put <code>(merchant_id, status, created_at)</code> (or <code>INCLUDE (amount)</code>). Equality columns (<code>merchant_id</code>, <code>status</code>) narrow the B+ tree search to a tight contiguous leaf slice, allowing <code>created_at BETWEEN</code> to execute a single sequential leaf range scan.</li><li><strong>Why Range-First Fails:</strong> An index on <code>(created_at, merchant_id)</code> matches the time window across ALL merchants, forcing the engine to scan millions of irrelevant merchants&apos; rows inside the time slice.</li><li><strong>Why Low-Cardinality-First Hurts:</strong> Putting <code>status</code> (3 values) before <code>merchant_id</code> (500k values) reduces skip effectiveness when <code>merchant_id</code> alone is queried without <code>status</code>, violating the Leftmost Prefix Rule.</li><li><strong>Covering Index (Index-Only Scan):</strong> Adding <code>amount</code> (via <code>INCLUDE (amount)</code> in Postgres or trailing column) lets <code>SUM(amount)</code> resolve strictly from index leaf pages without random heap page I/O.</li></ul>',
        followUp:
          'Under heavy write volume on transactions, what is the downside of adding INCLUDE columns or 5 composite indexes on the same table?',
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Reliable Merchant Webhook Delivery Engine with Backoff & Poison Pill Isolation',
        prompt:
          'Razorpay delivers payment.captured webhooks to thousands of merchant endpoints. Some merchants respond in 50ms, while one misbehaving merchant hangs for 30s and blocks worker threads. Design a resilient webhook dispatcher with exponential backoff, HMAC verification, and noisy-neighbor isolation.',
        whyAsked:
          'Tests production queue architecture: head-of-line blocking, bulkheads, HMAC replay prevention, and Dead Letter Queues.',
        answerHtml:
          '<p>Isolate slow merchants so one down endpoint cannot starve healthy merchants sharing the same worker pool.</p><ul><li><strong>Noisy-Neighbor Isolation (Bulkheads):</strong> Enforce strict connect/read timeouts (e.g., 2s/5s) and route retries for failing merchants into delayed retry tiers (e.g., 1m, 5m, 30m, 2h with jitter) or per-merchant concurrency caps / circuit breakers so healthy merchants stay in the fast lane.</li><li><strong>HMAC Security &amp; Replay Defense:</strong> Sign <code>timestamp + &quot;.&quot; + rawBody</code> with merchant webhook secret (HMAC-SHA256) in header <code>X-Signature</code> and verify via constant-time comparison. Include timestamp tolerance (5 mins) to block replay attacks.</li><li><strong>Poison Pill Quarantine:</strong> After <code>N</code> consecutive failures, move webhook to a DLQ / disable endpoint with merchant dashboard alert rather than looping indefinitely.</li></ul>',
        followUp:
          'Why should you sign the raw byte payload rather than re-serializing parsed JSON fields before computing HMAC?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Merge K Sorted Settlement Streams with Deterministic Deduplication',
        prompt:
          'You receive K time-ordered settlement feeds containing duplicate transactionId events (possibly with updated status versions). Merge all K feeds into a single sorted stream in O(N log K) time, keeping only the latest version per transactionId.',
        whyAsked:
          'Combines K-way merge heap mechanics with stateful stream deduplication under out-of-order/duplicate records.',
        answerHtml:
          '<p>Run a standard K-way min-heap merge ordered by <code>(timestamp ASC, version DESC, txnId ASC)</code> while tracking deduplication cleanly.</p><ul><li><strong>Important Nuance:</strong> If two feeds carry the same <code>txnId</code> at different timestamps, keeping only the latest version requires either a <code>Map&lt;String, Record&gt;</code> (bounded if within a sliding time watermark) or sorting/merging by <code>(txnId, version)</code> when batching offline.</li><li><strong>Streaming Watermark Case:</strong> Maintain a min-heap of K stream heads plus a sliding-window deduplication map evicted once timestamps fall behind <code>currentWatermark - maxSkew</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N log K)</code> time and <code>O(K + W)</code> space where <code>W</code> is active watermark window size.</p>',
        followUp:
          'If each feed is too big for RAM and resides on disk, how do you size your read buffers during external K-way merge?',
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Balancing Hotfix Speed Against Auditability in Regulated Fintech Systems',
        prompt:
          'During an incident affecting checkout conversion, you identify a quick patch that bypasses a secondary validation step vs a clean 4-hour fix. How do you make the call, communicate risk to stakeholders, and ensure financial audit trails remain intact?',
        whyAsked:
          'Razorpay HM deep dives test fintech judgment — knowing when "move fast" violates compliance, ledger immutability, or silent-corruption risk.',
        answerHtml:
          '<p>Differentiate non-negotiable financial invariants from recoverable UX/validation steps.</p><ul><li><strong>Invariant Gate:</strong> Never bypass ledger double-entry checks, idempotency guards, or signature verification. Only relax non-authoritative checks (e.g., secondary enrichment timeout) with explicit fallback tagging.</li><li><strong>Controlled Mitigation:</strong> Gate the temporary mitigation behind a dynamic config toggle with strict expiry, tag affected transactions with an audit flag for async reconciliation, and document exact blast radius in the incident channel before rollout.</li></ul>',
        followUp:
          'Tell me about a design decision in your project that you later realized was over-engineered or wrong — what triggered the realization?',
      },
    ],
    experiences: [
      {
        trackLabel: 'On-Campus SDE-1 (Payments Gateway & Checkout)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Comprehensive 4-round campus loop balancing HackerEarth OA (coding + CS MCQs), backend SQL/DSA screening, 90-minute Machine Coding, and an architecture-heavy HM deep dive.',
        rounds: [
          {
            name: 'Round 1 — HackerEarth Online Assessment',
            duration: '90 mins',
            summary:
              '3 coding problems plus 15 MCQs covering DBMS isolation levels, HTTP status codes, OS virtual memory, and SQL indexing.',
            actualQuestions: [
              'Longest substring with at most K distinct characters',
              'Graph bipartition check returning an odd cycle on failure',
              'Wildcard matching DP / greedy optimization',
            ],
          },
          {
            name: 'Round 2 — Technical Screening (DSA + Backend CS)',
            duration: '60 mins',
            summary:
              'Coded N-ary tree max path sum, then spent 25 minutes designing composite SQL indexes and solving REST payment double-charge races.',
            actualQuestions: [
              'Maximum path sum in an N-ary tree with negative node weights',
              'Design idempotency key table and atomic balance deduction query for concurrent REST retries',
            ],
          },
          {
            name: 'Round 3 — Machine Coding / LLD',
            duration: '90 mins',
            summary:
              'Built an In-Memory Relational Store supporting schema constraints, secondary indexes, and WHERE filters with clean test coverage.',
            actualQuestions: [
              'Implement In-Memory Relational Store with INT/VARCHAR validation, Hash/Tree indexes, and filtered SELECT',
            ],
          },
          {
            name: 'Round 4 — Hiring Manager Deep Dive',
            duration: '50 mins',
            summary:
              'Grilled every component of resume projects, asked how to isolate slow merchant webhooks from healthy ones, and probed ownership tradeoffs.',
            actualQuestions: [
              'Design a Multi-Channel Failover Webhook Router with noisy-neighbor bulkheads',
              'How would you tune a slow composite query on a 200M-row transactions table?',
            ],
          },
        ],
        takeaways: [
          'Razorpay pays equal attention to CS/Backend fundamentals (idempotency, SQL index ordering, REST error semantics) and DSA — never treat OA MCQs lightly.',
          'In Machine Coding, keep schema validation atomic before mutating indexes so failed inserts never leave dirty index pointers.',
          'In the HM round, prepare to defend every box on your project architecture diagram down to retry policies and database constraints.',
        ],
      },
      {
        trackLabel: 'Off-Campus Backend Engineer Drive (Banking & RazorpayX)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Waitlisted -> Offer',
        overview:
          'Experienced-fresher/off-campus loop testing practical LLD permission hierarchies, edit-distance DP, and database anomaly troubleshooting. Waitlisted briefly before final team match offer.',
        rounds: [
          {
            name: 'Round 1 — Technical Coding & CS',
            duration: '60 mins',
            summary:
              'Implemented space-optimized Edit Distance and discussed PostgreSQL MVCC write skew.',
            actualQuestions: [
              'Edit Distance in O(min(M, N)) space',
              'Explain how Repeatable Read handles phantom reads in Postgres vs MySQL InnoDB',
            ],
          },
          {
            name: 'Round 2 — LLD & Machine Coding',
            duration: '75 mins',
            summary:
              'Built a Document Permission Service handling inheritance, explicit deny overrides, and cycle prevention on folder moves.',
            actualQuestions: [
              'Design Hierarchical Document Permission Service supporting READ/EDIT/ADMIN and moveNode',
            ],
          },
          {
            name: 'Round 3 — Hiring Manager Architecture Probe',
            duration: '45 mins',
            summary:
              'Discussed webhook HMAC verification, dead-letter triage, and how to handle downstream timeout uncertainty.',
            actualQuestions: [
              'How do you verify webhook authenticity and stop replay attacks?',
              'Walk through an outage or bug where you had to balance speed against audit correctness',
            ],
          },
        ],
        takeaways: [
          'In permission-tree LLD problems, explicitly handle EXPLICIT_DENY vs missing-ACL so revoking inherited access actually blocks the user.',
          'Practice O(min(M, N)) DP space optimization; interviewers routinely ask to drop 2D tables to 1D.',
          'Understand HMAC raw-body signing and timestamp windows for webhook security questions.',
        ],
      },
      {
        trackLabel: 'On-Campus SDE-1 (Merchant Risk & Settlement)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Strong competitive coder cleared OA and Machine Coding cleanly, but failed the HM Technical Deep Dive due to shaky answers on SQL composite index selectivity and API concurrency.',
        rounds: [
          {
            name: 'Round 1 — HackerEarth OA',
            duration: '90 mins',
            summary:
              'Solved all 3 coding problems in 55 minutes; scraped by on DBMS MCQs.',
            actualQuestions: [
              'Merge K sorted streams with deduplication',
              'Longest substring with at most K distinct chars',
            ],
          },
          {
            name: 'Round 2 — Machine Coding',
            duration: '75 mins',
            summary:
              'Implemented Notification Router with vendor fallback cleanly in Java.',
            actualQuestions: [
              'Build multi-channel notification failover router with circuit breaker',
            ],
          },
          {
            name: 'Round 3 — HM Technical Deep Dive',
            duration: '45 mins',
            summary:
              'Recommended SELECT-then-UPDATE in application code for balance deduction without recognizing TOCTOU race, and ordered composite index with created_at range first.',
            actualQuestions: [
              'How do you prevent double spending under concurrent REST requests?',
              'Order columns in a composite index for (merchant_id, status, created_at range)',
            ],
          },
        ],
        takeaways: [
          'At Razorpay, application-level read-check-write without DB atomic guards or unique constraints is an instant red flag in fintech backend rounds.',
          'Memorize the Equality-Before-Range composite index rule and test yourself on EXPLAIN scan types.',
          'Prepare concrete failure-mode stories for every REST API project on your resume.',
        ],
      },
    ],
  },

  swiggy: {
    qa: [
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Calendar Meeting & Availability Manager with Recurring Slots & Common Free Windows',
        prompt:
          'Design an extensible Calendar & Meeting Scheduler supporting registerUser, createMeeting(organizer, participants, interval, recurrenceRule), respondToInvite(ACCEPT/DECLINE), cancelMeeting, and findCommonFreeSlots(participants, dateRange, durationMins). Handle overlapping conflicts, recurring expansions, and timezone normalization cleanly.',
        whyAsked:
          'Classic Swiggy Machine Coding prompt testing interval algebra, Strategy pattern for recurrence rules, and clean domain separation under 90 minutes.',
        answerHtml:
          '<p>Normalize all timestamps to UTC epoch minutes internally and separate recurrence generation from interval-merging queries.</p><ul><li><strong>Interval Storage &amp; Conflict Check:</strong> Store per-user accepted/busy intervals in a <code>TreeMap&lt;Long, MeetingSlot&gt;</code> (or merge intervals on demand) so conflict detection runs in <code>O(log B)</code>.</li><li><strong>Finding Common Free Windows:</strong> Collect all busy intervals across all <code>P</code> participants inside <code>[rangeStart, rangeEnd]</code>, sort by <code>start</code>, merge overlapping intervals into a unified busy timeline in <code>O(B log B)</code>, and scan the gaps between merged busy blocks filtering for <code>gap &gt;= durationMins</code>.</li><li><strong>Recurrence Abstraction:</strong> Define <code>RecurrenceRule</code> interface (<code>DailyRule</code>, <code>WeeklyRule</code>, <code>MonthlyRule</code>) generating concrete occurrences lazily within query horizons rather than materializing infinite future rows!</li><li><strong>Edge Cases:</strong> Declined invites must not block a user&apos;s free slots; boundary-touching meetings <code>[10:00, 11:00)</code> and <code>[11:00, 12:00)</code> do not conflict.</li></ul><p><strong>Complexity:</strong> <code>O(B log B)</code> for group free-slot discovery across <code>B</code> total meetings in the query window.</p>',
        followUp:
          'How do you handle editing or canceling a single occurrence of a recurring series without breaking the remaining series?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Delivery Partner Allocation Engine by Proximity, Rating & Order Batching',
        prompt:
          'Build an in-memory Swiggy-style Delivery Partner Allocation service. Drivers update coordinates dynamically, restaurants emit ready-for-pickup orders, and the allocator matches orders to available drivers using configurable scoring strategies (nearest distance, highest rating, or multi-order batching along similar headings). Prevent two concurrent orders from grabbing the same driver.',
        whyAsked:
          'Directly mirrors Swiggy dispatch domain — testing Strategy pattern, spatial bucketing optimization, and atomic assignment state.',
        answerHtml:
          '<p>Decouple spatial candidate lookup from scoring/eligibility policies so new dispatch heuristics plug in cleanly.</p><ul><li><strong>Spatial Candidate Index:</strong> Partition the city into coarse grid cells (e.g., 1km × 1km buckets keyed by <code>(floor(lat/step), floor(lon/step))</code>). Search the restaurant&apos;s bucket and expanding rings of neighboring cells before falling back globally, avoiding full-fleet scans.</li><li><strong>Dispatch Strategy Interface:</strong> Inject <code>DriverScoringStrategy</code> combining Haversine/Manhattan distance, driver rating, and active batch count (allowing up to 2 orders if drop locations lie within a corridor angle/detour threshold).</li><li><strong>Concurrency-Safe Claim:</strong> Store driver status with <code>AtomicReference&lt;DriverState&gt;</code> or per-driver lock; transition <code>AVAILABLE -&gt; ASSIGNED</code> via compare-and-set so concurrent order dispatches never double-book a rider.</li></ul><p><strong>Complexity:</strong> <code>O(C + K log K)</code> per match where <code>C</code> is nearby grid candidates and <code>K</code> is top scored drivers.</p>',
        followUp:
          'If a driver rejects an assignment after 15 seconds, how do you re-dispatch cleanly while suppressing repeated offers to the same rejecting driver?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Medium-Hard',
        title: 'Extensible Snake & Ladder Engine with Custom Board Rules & Bot Strategies',
        prompt:
          'Design a modular Snake & Ladder game supporting variable board sizes, arbitrary obstacles (snakes, ladders, speed-boosts, mines), multiple dice policies (single, double-roll-on-6, three-6s penalty), and pluggable player strategies. Mid-round twist: add undo-last-turn and ensure an obstacle chain never creates an infinite loop.',
        whyAsked:
          'Swiggy Machine Coding tests clean OOP extensibility (Open-Closed Principle) and cycle detection when loading board configurations.',
        answerHtml:
          '<p>Replace hardcoded <code>if (snake) ... else if (ladder)</code> checks with a unified <code>BoardJump</code> / <code>CellEffect</code> abstraction.</p><ul><li><strong>Cycle Detection on Board Setup:</strong> Before starting the game, run a visited-set graph walk from every jump source (<code>start -&gt; end</code>) to verify there are no cycles (e.g., snake tail landing on a ladder base leading back to the snake head).</li><li><strong>Dice &amp; Rule Strategies:</strong> Encapsulate dice behavior in <code>DiceStrategy</code> and exact-win/bounce-back landing in <code>MovementPolicy</code>.</li><li><strong>Undo Support (Command / Memento):</strong> Record compact <code>TurnSnapshot(playerId, prevPos, diceHistory)</code> on a stack so undoing restores state deterministically without recomputing from turn 0.</li></ul><p><strong>Complexity:</strong> <code>O(V)</code> setup cycle validation; <code>O(1)</code> per turn execution and undo.</p>',
        followUp:
          'How would you compute the minimum number of dice throws to win a given board configuration programmatically?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Medium-Hard',
        title: 'Splitwise Group Settlement Service with Clean Domain Separation',
        prompt:
          'Implement an in-memory group expense sharing service supporting EQUAL, EXACT, and PERCENT splits, per-pair net balance queries, and one-click group debt simplification. Focus on clean package layering (Model, Strategy, Service, Repository) and precise integer/decimal arithmetic.',
        whyAsked:
          'Swiggy evaluates code readability, SOLID adherence, and defensive validation in Machine Coding.',
        answerHtml:
          '<p>Model splits via an abstract <code>Split</code> hierarchy validated by a <code>SplitValidatorFactory</code>, keeping balance ledger updates decoupled from expense creation.</p><ul><li><strong>Ledger Invariant:</strong> Every expense update must maintain <code>sum_all_users(netBalance) == 0</code>. Use integer paise/cents (<code>long</code>) and distribute remainder <code>amount % count</code> deterministically so rounding errors never accumulate.</li><li><strong>Observer / Balance Sheet:</strong> Maintain pairwise net map <code>balances[u][v]</code> for fast user-to-user queries alongside <code>netTotal[u]</code> for O(U log U) greedy min-heap settlement simplification.</li></ul><p><strong>Complexity:</strong> <code>O(P)</code> per expense across <code>P</code> participants; <code>O(U log U)</code> for greedy settlement plan generation.</p>',
        followUp:
          'If a user belongs to multiple groups, how do you support simplifying debts globally across all groups vs strictly within one group?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'In-Place 90-Degree Matrix Rotation & Row with Maximum 1s in Sorted Binary Matrix',
        prompt:
          'Part A: Rotate an N×N matrix 90 degrees clockwise strictly in-place (O(1) extra space). Part B: Given an R×C binary matrix where each row is sorted (0s followed by 1s), find the 0-based index of the first row with the maximum number of 1s in strictly O(R + C) time.',
        whyAsked:
          'Frequent Swiggy Tech R1 pair testing clean index symmetry without off-by-one swaps and linear staircase traversal.',
        answerHtml:
          '<p>Both matrix problems achieve optimal bounds by exploiting geometric/monotonic invariants.</p><ul><li><strong>In-Place 90-Degree Clockwise Rotation:</strong> Transpose the matrix across the main diagonal (swap <code>mat[i][j]</code> with <code>mat[j][i]</code> ONLY for <code>j &gt; i</code> — iterating full <code>j</code> swaps twice and undoes it!), then reverse every row left-to-right. (For counter-clockwise: reverse each row first, then transpose — or transpose then reverse columns).</li><li><strong>Row with Max 1s in O(R + C):</strong> Start at the top-right corner <code>(r = 0, c = C - 1)</code>. While <code>r &lt; R &amp;&amp; c &gt;= 0</code>: if <code>mat[r][c] == 1</code>, record <code>bestRow = r</code> and step left <code>c--</code> (seeking strictly more 1s); else step down <code>r++</code>. Because <code>c</code> only decreases and <code>r</code> only increases, total steps &lt;= <code>R + C</code>.</li></ul><p><strong>Complexity:</strong> Part A <code>O(N^2)</code> time / <code>O(1)</code> space; Part B <code>O(R + C)</code> time / <code>O(1)</code> space.</p>',
        followUp:
          'What if the matrix in Part B is sparse (10^5 rows, very few 1s total) vs dense — when does binary searching rows outperform or underperform the staircase walk?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: '3-Sum Unique Triplets & Binary Strings Without Consecutive 1s',
        prompt:
          'Part A: Given an integer array of length N, return all unique triplets [a, b, c] summing to zero without duplicate triplets in the output. Part B: Count binary strings of length N containing no consecutive 1s (return modulo 10^9+7 for N up to 10^18).',
        whyAsked:
          'Tests duplicate-skipping hygiene in sorted two-pointers and spotting Fibonacci DP + matrix exponentiation scaling.',
        answerHtml:
          '<p>Avoid hash-set deduplication overhead in 3-Sum and scale the DP recurrence cleanly for massive <code>N</code>.</p><ul><li><strong>3-Sum Duplicate-Free Two Pointers:</strong> Sort array in <code>O(N log N)</code>. Fix <code>i</code>; skip if <code>i &gt; 0 &amp;&amp; nums[i] == nums[i - 1]</code> (and break early if <code>nums[i] &gt; 0</code>). Run two pointers <code>l = i + 1, r = N - 1</code>; upon finding <code>sum == 0</code>, advance <code>l++</code> and <code>r--</code> while skipping consecutive identical values on both ends.</li><li><strong>Binary Strings Without Consecutive 1s:</strong> Let <code>end0[i]</code> and <code>end1[i]</code> be valid strings of length <code>i</code> ending in 0 and 1. Transitions: <code>end0[i] = end0[i-1] + end1[i-1]</code> and <code>end1[i] = end0[i-1]</code>, yielding <code>total[i] = F_{i+2}</code> (Fibonacci). For <code>N &lt;= 10^18</code>, use 2×2 <strong>Matrix Exponentiation</strong> in <code>O(log N)</code>!</li></ul><p><strong>Complexity:</strong> 3-Sum <code>O(N^2)</code> time / <code>O(1)</code> auxiliary space; Binary Strings <code>O(N)</code> linear or <code>O(log N)</code> via matrix exponentiation.</p>',
        followUp:
          'In 3-Sum, how do you solve the problem if sorting the original input array or mutating it is forbidden, and memory is tightly constrained?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Two-Pass Grid DP Maximizing Positive & Negative Cell Rewards (Cherry Pickup)',
        prompt:
          'An N×N grid contains positive rewards, negative penalties, and blocked cells (-10^9). A delivery bot moves from (0, 0) to (N-1, N-1) using only Right/Down moves, then returns to (0, 0) using only Left/Up moves. Any cell reward/penalty is collected AT MOST ONCE across both passes. Find the maximum total score, or report impossible.',
        whyAsked:
          'A notorious Swiggy DP trap: greedy two-pass DP fails because the first pass can greedily ruin the only high-value or viable return path.',
        answerHtml:
          '<p>Model the round trip simultaneously as <strong>two bots walking forward</strong> from <code>(0, 0)</code> to <code>(N-1, N-1)</code> at identical Manhattan step count <code>t = r1 + c1 = r2 + c2</code>.</p><ul><li><strong>Why Independent Two-Pass Fails:</strong> Taking the single max path first and zeroing its cells does not guarantee the combined sum of two paths is maximal (classic counterexample: two diagonally offset rewards).</li><li><strong>Coupled State Space:</strong> Because both bots take <code>t</code> steps, <code>c1 = t - r1</code> and <code>c2 = t - r2</code>, reducing 4D <code>(r1, c1, r2, c2)</code> down to <strong>3D</strong> <code>dp[t][r1][r2]</code> (or <code>dp[r1][c1][r2]</code>).</li><li><strong>Transition &amp; Double-Count Guard:</strong> Collect <code>grid[r1][c1]</code>, plus <code>grid[r2][c2]</code> ONLY if <code>(r1, c1) != (r2, c2)</code>. Combine with max of the 4 predecessor pairs <code>{(r1-1, r2-1), (r1-1, r2), (r1, r2-1), (r1, r2)}</code>, ignoring blocked cells initialized to <code>-INF</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N^3)</code> time and <code>O(N^2)</code> space using rolling step layer <code>t</code>.</p>',
        followUp:
          'How do you adapt this if cells can have negative weights vs strict impassable obstacles, and how do you reconstruct both paths?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Add Two Forward-Order Linked Lists Without Reversing Inputs or Overflowing Integers',
        prompt:
          'Two non-negative integers of arbitrary length (up to 10^5 digits) are stored in singly linked lists with the most significant digit at the head. Return their sum as a new linked list in the same forward order WITHOUT reversing the input lists and WITHOUT converting to BigInt/strings.',
        whyAsked:
          'Tests clean stack alignment or length-padded recursion, plus handling carry propagation at the head (e.g., 999 + 1 = 1000).',
        answerHtml:
          '<p>Align least-significant digits from right to left using two stacks (or length-differential recursion) without mutating input pointers.</p><ul><li><strong>Two-Stack Approach (Safe Against Stack Overflow at 10^5 Nodes):</strong> Push all digits of <code>L1</code> onto <code>s1</code> and <code>L2</code> onto <code>s2</code>. Pop pairs while either stack is non-empty or <code>carry &gt; 0</code>, compute <code>sum = d1 + d2 + carry</code>, create node <code>sum % 10</code>, and prepend to the result head!</li><li><strong>O(1) Extra Space Note:</strong> If output nodes do not count as extra space and input mutability is forbidden, you can actually reverse the <em>result</em> list after summing left-to-right without carry? Careful: forward pass tracking the last non-9 digit (carry-chain pointer) works in <code>O(1)</code> auxiliary space! Pad shorter list virtually by walking <code>len1 - len2</code> steps, create raw sums in result list, and keep a pointer <code>lastNonNine</code> so any carry >= 10 propagates cleanly in O(1) space.</li></ul><p><strong>Complexity:</strong> <code>O(N + M)</code> time; <code>O(N + M)</code> stack space (or <code>O(1)</code> auxiliary space with the <code>lastNonNine</code> forward technique).</p>',
        followUp:
          'Trace the lastNonNine O(1)-space algorithm on 9 -> 9 -> 9 plus 1 to show it produces 1 -> 0 -> 0 -> 0 cleanly.',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Lowest Common Ancestor (LCA) in Binary Tree & BST with Missing-Node Validation',
        prompt:
          'Given a binary tree and two target values p and q, return their Lowest Common Ancestor. Catch: p or q might NOT exist in the tree (return null if either is absent), and nodes may not have parent pointers.',
        whyAsked:
          'The standard 5-line LeetCode LCA silently returns p when q is missing from the tree! Swiggy interviewers specifically inject missing-key tests to catch blind memorization.',
        answerHtml:
          '<p>Standard LCA assumes both <code>p</code> and <code>q</code> exist because returning early on <code>root == p</code> stops searching below <code>p</code>.</p><ul><li><strong>Fix (Full Post-Order + Existence Flags):</strong> Traverse both left and right subtrees <em>first</em> before returning, tracking <code>foundP</code> and <code>foundQ</code> booleans! Only return the candidate LCA node if both flags became <code>true</code>.</li><li><strong>BST Fast Path:</strong> In a Binary Search Tree, walk iteratively comparing <code>p.val</code> and <code>q.val</code> against <code>curr.val</code> in <code>O(H)</code> time and <code>O(1)</code> space — then explicitly verify existence of both <code>p</code> and <code>q</code> from the split node downward!</li></ul><pre><code>// Must visit both children before short-circuiting so missing keys are detected\nNode left = dfs(node.left, p, q);\nNode right = dfs(node.right, p, q);\nif (node.val == p) { foundP = true; return node; }\nif (node.val == q) { foundQ = true; return node; }\nif (left != null &amp;&amp; right != null) return node;\nreturn left != null ? left : right;</code></pre><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(H)</code> space on general binary trees.</p>',
        followUp:
          'How do you answer 10^5 LCA queries on a static tree of 10^5 nodes in O(log N) per query?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'JVM volatile, Happens-Before Memory Visibility & G1GC vs ZGC Pause Tradeoffs',
        prompt:
          'Explain why a non-volatile boolean stopRequested flag updated by Thread A can be invisible forever to a tight loop in Thread B on multi-core CPUs. Compare volatile vs synchronized, and contrast G1GC vs ZGC pause-time mechanics for latency-sensitive microservices.',
        whyAsked:
          'Swiggy backend services run heavily on Java/Golang; HM and Tech rounds probe JVM memory model and GC pause tuning.',
        answerHtml:
          '<p>Without synchronization, the JIT compiler may hoist <code>while (!stopRequested)</code> into a register read once, and CPU store buffers/cache lines delay visibility.</p><ul><li><strong><code>volatile</code> Guarantees:</strong> Enforces a <strong>Happens-Before</strong> edge: writes to a <code>volatile</code> variable flush to main memory/coherent cache with memory barriers preventing instruction reordering across the barrier. Crucially, <code>volatile</code> guarantees <em>visibility and ordering</em>, NOT atomicity for compound read-modify-write operations like <code>count++</code>.</li><li><strong><code>synchronized</code> Guarantees:</strong> Provides both mutual exclusion (atomicity) and happens-before visibility upon monitor unlock/lock.</li><li><strong>G1GC vs ZGC:</strong> G1 divides heap into regions and runs incremental concurrent marking, but still incurs Stop-The-World (STW) evacuation pauses proportional to live-set copying (~10–100ms). ZGC uses <strong>colored pointers</strong> and <strong>load barriers</strong> to relocate objects concurrently with sub-millisecond STW pauses regardless of multi-GB heap size, trading modest throughput (~5–10%) for predictable p99 latency.</li></ul>',
        followUp:
          'What causes G1GC "Evacuation Failure (to-space exhausted)" Full GC spikes and what flags or allocation fixes resolve them?',
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'End-to-End Request Lifecycle: DNS -> TCP -> Load Balancer Algorithms -> Microservice',
        prompt:
          'Trace everything that happens when a customer taps "Place Order" on Swiggy: DNS resolution, TCP/TLS setup, L4 vs L7 Load Balancing (Round Robin vs Least Connections vs Consistent Hashing), and upstream service handling. When does Round Robin fail badly?',
        whyAsked:
          'Classic Swiggy HM / Core CS infrastructure probe checking holistic networking & distributed load distribution awareness.',
        answerHtml:
          '<p>Trace each network hop cleanly while highlighting tail-latency failure modes at the load balancer.</p><ul><li><strong>DNS &amp; TCP/TLS:</strong> Browser/app checks local/OS DNS cache -&gt; recursive resolver -&gt; Anycast edge DNS returning CDN/ALB IP. Client completes TCP 3-way handshake + TLS 1.3 1-RTT key exchange (amortized via persistent HTTP/2 keep-alive connections inside mobile SDKs).</li><li><strong>L4 vs L7 Load Balancer:</strong> L4 routes packets by IP/port tuples with minimal overhead; L7 terminates TLS, inspects HTTP paths/headers/cookies, and enforces rate limits and retries.</li><li><strong>Why Round Robin Fails:</strong> Round Robin assumes homogeneous request cost and uniform backend capacity. If one endpoint runs heavy PDF/search queries (slow) while another serves lightweight health checks, or one pod degrades via GC pauses, Round Robin blindly keeps pouring equal traffic onto the slow pod. <strong>Least Connections</strong> (or <strong>Power of Two Choices</strong> with EWMA latency) shifts traffic away from congested backends automatically.</li></ul>',
        followUp:
          'If your L7 load balancer uses sticky sessions on userId, what happens during a sudden pod autoscaling event or AZ failure?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'ACID Guarantees & B-Tree Indexing for Live Order Tracking Queries',
        prompt:
          'A live order tracking dashboard queries active orders by (restaurant_id, status, updated_at DESC) alongside high-frequency courier location writes. Explain how ACID durability works via Write-Ahead Logging (WAL) and why over-indexing kills write throughput.',
        whyAsked:
          'Tests understanding of WAL sequential durability and read-vs-write index amplification tradeoffs.',
        answerHtml:
          '<p>Databases achieve ACID durability without random disk seeks on every commit by appending mutations sequentially first.</p><ul><li><strong>WAL &amp; Durability:</strong> Before acknowledging <code>COMMIT</code>, the engine writes redo/undo log records sequentially to the Write-Ahead Log (<code>fsync</code>) while dirty B+ tree data pages stay buffered in RAM and flush asynchronously via checkpoints.</li><li><strong>Order Tracking Index Design:</strong> A composite index on <code>(restaurant_id, status, updated_at DESC)</code> (or a <strong>partial index</strong> <code>WHERE status IN (&apos;PREPARING&apos;, &apos;PICKED_UP&apos;)</code> in Postgres!) keeps the index tiny — excluding millions of historical <code>DELIVERED</code> rows.</li><li><strong>Write Amplification Cost:</strong> Every extra secondary index requires an additional B+ tree lookup and leaf update (plus WAL logging) on inserts and indexed-column status transitions.</li></ul>',
        followUp:
          'How does group commit inside Postgres/MySQL amortize fsync latency under concurrent order commits?',
      },
    ],
    experiences: [
      {
        trackLabel: 'On-Campus SDE-1 (Delivery Logistics & ETA)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Focused 4-round campus process featuring a Golang/Java friendly OA, solid DSA screening, an extensible Driver Allocation Machine Coding round, and an infrastructure-oriented HM round.',
        rounds: [
          {
            name: 'Round 1 — HackerRank Online Assessment',
            duration: '90 mins',
            summary:
              '3 coding questions (DP, greedy matrix, linked list). Clean edge-case coverage on all 3 cleared the bar.',
            actualQuestions: [
              'Count binary strings without consecutive 1s (large N modulo 10^9+7)',
              'Add two forward-order linked lists without reversing inputs',
              'Row with maximum 1s in sorted binary matrix',
            ],
          },
          {
            name: 'Round 2 — Technical DSA Round',
            duration: '60 mins',
            summary:
              'Live coding in Java. Interviewer pushed hard on missing-node edge cases in tree LCA and optimizing Cherry Pickup from 4D to 3D DP.',
            actualQuestions: [
              'Lowest Common Ancestor in a binary tree when p or q may not exist',
              'Two-pass grid DP collecting positive/negative rewards (Cherry Pickup)',
            ],
          },
          {
            name: 'Round 3 — Machine Coding Round',
            duration: '90 mins',
            summary:
              'Designed a Delivery Partner Allocation Engine with spatial grid buckets, rating/distance Strategy scoring, and atomic assignment.',
            actualQuestions: [
              'Implement Delivery Partner Allocation service with proximity, rating, and batching strategies',
            ],
          },
          {
            name: 'Round 4 — Hiring Manager & Core CS',
            duration: '45 mins',
            summary:
              'Walked through full DNS-to-service request lifecycle, JVM volatile/G1GC tuning, and past distributed caching work.',
            actualQuestions: [
              'Trace DNS -> TCP -> Load Balancer -> Service; compare Round Robin vs Least Connections',
              'Explain volatile happens-before visibility vs AtomicInteger',
            ],
          },
        ],
        takeaways: [
          'Swiggy loves clean, extensible Strategy/Observer patterns in Machine Coding — write interfaces before concrete implementations.',
          'Never blindly recite LeetCode 5-line LCA; verify how missing nodes behave when interviewer tests edge inputs.',
          'Brush up on end-to-end networking (DNS, TCP/TLS, LB algorithms) and JVM GC/memory visibility before your HM round.',
        ],
      },
      {
        trackLabel: 'Summer Intern -> PPO Conversion (Instamart Fulfillment)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'PPO Converted',
        overview:
          'Converted a 2-month backend internship (building dark-store inventory threshold alerts in Java/Kafka) into a full-time SDE-1 offer via final design + DSA bar-raiser.',
        rounds: [
          {
            name: 'Round 1 — Intern Online Assessment',
            duration: '75 mins',
            summary:
              '3 coding questions in Java/Golang covering in-place matrix transforms and sorted two-pointer deduplication.',
            actualQuestions: [
              'In-place 90-degree clockwise matrix rotation',
              '3-Sum unique triplets without HashSet overhead',
            ],
          },
          {
            name: 'Round 2 — Intern DSA & Machine Coding Screen',
            duration: '60 mins',
            summary:
              'Live coding on Snake & Ladder cycle validation plus composite SQL indexing queries.',
            actualQuestions: [
              'Validate cycles in a Snake & Ladder board configuration',
              'Design composite index for active order tracking',
            ],
          },
          {
            name: 'Round 3 — PPO Final Technical Review',
            duration: '60 mins',
            summary:
              'Reviewed internship service PRs, partial-index optimization on Postgres orders table, plus a live Calendar Availability Machine Coding problem.',
            actualQuestions: [
              'Design Calendar Meeting & Common Free-Slot Manager',
              'How would a partial Postgres index reduce write amplification on active orders?',
            ],
          },
        ],
        takeaways: [
          'In Calendar/Booking LLD rounds, remember interval merging for common free slots and UTC normalization.',
          'For PPO conversion, connect every optimization you shipped during internship directly to DB query plans or p95 latency metrics.',
          'Validate cycle invariants early in graph-like board games (Snake & Ladder).',
        ],
      },
      {
        trackLabel: 'Off-Campus Backend Drive (Consumer Search & Feed)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared OA and DSA R1 smoothly, implemented a solid Splitwise Machine Coding solution, but fell short in HM Core CS due to shallow understanding of Load Balancing and JVM memory visibility.',
        rounds: [
          {
            name: 'Round 1 — DSA Screening',
            duration: '60 mins',
            summary:
              'Solved forward linked-list addition and sorted binary matrix row-max-1s cleanly.',
            actualQuestions: [
              'Add two numbers in linked lists without reversing',
              'Row with maximum 1s in O(R + C)',
            ],
          },
          {
            name: 'Round 2 — Machine Coding',
            duration: '90 mins',
            summary:
              'Built Splitwise service cleanly with paise rounding and greedy debt simplification.',
            actualQuestions: [
              'Implement Splitwise with EQUAL/EXACT/PERCENT splits and debt simplification',
            ],
          },
          {
            name: 'Round 3 — HM & Core CS',
            duration: '45 mins',
            summary:
              'Confused volatile atomicity (claimed volatile makes count++ thread-safe) and could not explain why Round Robin degrades when backend pod response times are skewed.',
            actualQuestions: [
              'Does volatile make count++ atomic in Java? Why or why not?',
              'Compare Round Robin vs Least Connections under heterogeneous request latency',
            ],
          },
        ],
        takeaways: [
          'Never conflate volatile memory visibility with read-modify-write atomicity in JVM interviews.',
          'Swiggy HM rounds weigh practical distributed-systems fundamentals (LB algorithms, WAL, GC pauses) heavily alongside behavioral fit.',
          'Practice explaining how L4/L7 load balancers react to slow or degraded downstream pods.',
        ],
      },
    ],
  },

  paypal: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Coloring an N×3 Grid with Three Colors Modulo 10^9+7 (Equivalence-State DP)',
        prompt:
          'You have a grid of N rows and 3 columns to paint using 3 colors (Red, Yellow, Green) such that no two horizontally or vertically adjacent cells share the same color. Compute the total valid paintings modulo 10^9 + 7 for N up to 10^6 (and discuss O(log N) scaling for N <= 10^18).',
        whyAsked:
          'A staple PayPal HackerRank OA / R1 DP problem testing state-symmetry compression from 27 raw row states down to just 2 transition classes.',
        answerHtml:
          '<p>Any valid row of length 3 falls into one of two symmetry classes: <code>ABA</code> (outer two cells match, middle differs — 6 patterns) or <code>ABC</code> (all three cells distinct — 6 patterns).</p><ul><li><strong>Transition Derivation:</strong><ul><li>From an <code>ABA</code> row (say R-Y-R), valid next rows are 3 <code>ABA</code> patterns (Y-R-Y, G-R-G, Y-G-Y) and 2 <code>ABC</code> patterns (Y-R-G, G-R-Y).</li><li>From an <code>ABC</code> row (say R-Y-G), valid next rows are 2 <code>ABA</code> patterns (Y-R-Y, Y-G-Y) and 2 <code>ABC</code> patterns (Y-G-R, G-R-Y).</li></ul></li><li><strong>O(N) / O(1)-Space Recurrence:</strong> Initialize <code>aba = 6, abc = 6</code> for <code>N = 1</code>:<br><code>nextAba = (3 * aba + 2 * abc) % MOD</code><br><code>nextAbc = (2 * aba + 2 * abc) % MOD</code>.<br>Answer is <code>(aba + abc) % MOD</code>.</li><li><strong>Large-N Scaling:</strong> For <code>N = 10^18</code>, raise the 2×2 transition matrix <code>[[3, 2], [2, 2]]</code> to power <code>N - 1</code> via binary exponentiation in <code>O(log N)</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time / <code>O(1)</code> space (or <code>O(log N)</code> time via matrix exponentiation).</p>',
        followUp:
          'How do you generalize this if the grid has K columns (K <= 5) instead of 3, and certain cells are pre-colored?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Search in Rotated Sorted Array (Distinct vs Duplicate Elements)',
        prompt:
          'Given a rotated ascending sorted array nums and a target, return its index (or -1) in O(log N) time. Then solve the follow-up where duplicates are allowed (e.g., [1, 0, 1, 1, 1]) and explain why worst-case time degrades.',
        whyAsked:
          'Classic PayPal DSA screen checking binary search invariant rigor and whether candidates spot the nums[left] == nums[mid] == nums[right] ambiguity.',
        answerHtml:
          '<p>At every step, at least one half <code>[left..mid]</code> or <code>[mid..right]</code> must remain monotonically sorted when elements are distinct.</p><ul><li><strong>Distinct Elements:</strong> Check <code>nums[mid] == target</code>. If <code>nums[left] &lt;= nums[mid]</code>, the left half is sorted: test <code>nums[left] &lt;= target &amp;&amp; target &lt; nums[mid]</code> to go left, else go right. Otherwise right half is sorted: test <code>nums[mid] &lt; target &amp;&amp; target &lt;= nums[right]</code>.</li><li><strong>Duplicates Allowed Gotcha:</strong> When <code>nums[left] == nums[mid] &amp;&amp; nums[mid] == nums[right]</code>, neither half can be guaranteed sorted (consider <code>[1, 0, 1, 1, 1]</code> vs <code>[1, 1, 1, 0, 1]</code>). Safely shrink both boundaries: <code>left++; right--</code> before continuing!</li></ul><p><strong>Complexity:</strong> <code>O(log N)</code> for distinct elements; <code>O(log N)</code> average and <code>O(N)</code> worst-case with duplicates; <code>O(1)</code> space.</p>',
        followUp:
          'How do you find the exact rotation pivot (minimum element index) when duplicates exist?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Merging Intersecting Intervals & Bitwise Unique Element Isolation',
        prompt:
          'Part A: Given N intervals [start, end], merge all overlapping intervals and return the disjoint sorted set (plus count maximum concurrent overlaps). Part B: Every element in an array appears twice except two distinct elements (or appears thrice except one). Isolate the unique element(s) in O(N) time and O(1) space.',
        whyAsked:
          'Tests interval sweep discipline and non-trivial XOR bit-partitioning beyond the trivial single-number XOR.',
        answerHtml:
          '<p>Separate sorting-based sweep invariants from bit-level parity arithmetic.</p><ul><li><strong>Intervals &amp; Max Concurrency:</strong> Sort by <code>start ASC</code>. Maintain <code>merged</code> list; merge when <code>curr.start &lt;= lastMerged.end</code> via <code>lastMerged.end = max(lastMerged.end, curr.end)</code>. For max concurrent overlaps, split into <code>(start, +1)</code> and <code>(end, -1)</code> events (processing <code>-1</code> before <code>+1</code> on ties for half-open intervals) and sweep.</li><li><strong>Two Unique Elements (Rest Appear Twice):</strong> XOR all numbers to get <code>xorAll = a ^ b != 0</code>. Extract rightmost set bit <code>diffBit = xorAll &amp; (-xorAll)</code>; partition numbers by <code>(x &amp; diffBit) != 0</code> and XOR each bucket separately to isolate <code>a</code> and <code>b</code>.</li><li><strong>One Unique Element (Rest Appear Thrice):</strong> Sum bit counts at each bit position <code>0..31</code> modulo 3 (or track state variables <code>ones, twos</code>) to reconstruct the unique integer cleanly even for negative numbers.</li></ul><p><strong>Complexity:</strong> Part A <code>O(N log N)</code> time; Part B <code>O(N)</code> time / <code>O(1)</code> space.</p>',
        followUp:
          'What if intervals represent merchant batch windows and we must answer Q online overlap queries without sorting on every query?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'K-Frogs Queue Simulation & Minimum Subarray Partition by Disjoint Character Sets',
        prompt:
          'Part A: Simulate K circular queue rounds / croak-sequence matching ("croak" interleaved across concurrent frogs) returning the minimum simultaneous frogs needed, or -1 if invalid. Part B: Split a string S into the minimum number of contiguous substrings such that no character appears in two different substrings (or each substring has unique chars).',
        whyAsked:
          'Reflects PayPal OA/Tech problem style combining state-count simulation with greedy interval-last-occurrence partitioning.',
        answerHtml:
          '<p>Both problems reduce to tracking active state counts and greedy end-boundary extension without nested backtracking.</p><ul><li><strong>Interleaved "croak" Minimum Frogs:</strong> Maintain stage counters <code>c, r, o, a, k</code> and <code>activeFrogs</code>. Each incoming letter must find a predecessor count <code>&gt; 0</code> (decrement predecessor, increment current); encountering <code>&apos;c&apos;</code> increments <code>activeFrogs</code>, while <code>&apos;k&apos;</code> decrements <code>activeFrogs</code>. Track <code>maxActive</code>; at the end, verify <code>activeFrogs == 0</code> (no unfinished frogs), else return <code>-1</code>.</li><li><strong>Disjoint-Charset Substring Partition:</strong><ul><li><em>Variant 1 (No char shared across substrings):</em> Precompute <code>lastIdx[ch]</code>. Sweep <code>i</code> updating <code>end = max(end, lastIdx[s[i]])</code>; cut whenever <code>i == end</code> (minimum cuts = maximum partition labels!). Wait: to minimize number of parts where no char appears in two parts, cutting ONLY at <code>i == end</code> gives the <strong>maximum</strong> disjoint parts, whereas keeping the whole string is 1 part; if the constraint is "each part has all distinct chars", sweep left-to-right maintaining a 26-bit mask and cut greedily right before a duplicate enters!</li></ul></li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(1)</code> space (fixed alphabet).</p>',
        followUp:
          'How do you adapt the distinct-char partition if each substring is allowed at most M distinct characters and at most L length?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Case-Insensitive First Repeated Word in Delimiter-Noisy Text Stream',
        prompt:
          'Given a paragraph string containing mixed-case words and multiple delimiters (spaces, tabs, commas, semicolons, hyphens), return the first word (preserving its original casing) that repeats case-insensitively. Clarify whether "first repeated" means first word whose second occurrence appears earliest vs earliest first-occurrence index.',
        whyAsked:
          'PayPal HackerRank screens include deceptive string tokenization traps where naive split(" ") fails on consecutive delimiters or wrong tie semantics.',
        answerHtml:
          '<p>Clarify the exact tie-breaking definition upfront, then handle multi-delimiter scanning in a single pass.</p><ul><li><strong>Semantics Distinction:</strong><ul><li><em>Earliest Second Occurrence:</em> Stream words one by one, lowercase each token via <code>Locale.ROOT</code>, check <code>seen.contains(lower)</code> — the very first hit is the earliest duplicate arrival.</li><li><em>Earliest First Occurrence (that later repeats):</em> Build <code>Map&lt;String, Integer&gt; freq</code> plus original first-seen order, then scan tokens from index 0 and return the first token whose <code>freq.get(lower) &gt;= 2</code>.</li></ul></li><li><strong>Tokenization Hygiene:</strong> Scan character indices directly using a delimiter lookup table rather than regex splitting to avoid allocating empty tokens on consecutive punctuation like <code>&quot;pay,  pal&quot;</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(W)</code> space for <code>W</code> distinct normalized words.</p>',
        followUp:
          'Why is Locale.ROOT critical when lowercasing strings in Turkish/locale-sensitive JVM environments?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Hard',
        title: 'SQL Execution Plan Analysis, SARGable Predicates & Index Optimization',
        prompt:
          'Given an EXPLAIN ANALYZE output showing a Sequential Scan on a 50M-row payments table for WHERE YEAR(created_at) = 2025 AND LOWER(merchant_email) = "ops@acme.com" OR status = "FAILED", diagnose every index-killing anti-pattern and rewrite both the query and indexes for sub-10ms execution.',
        whyAsked:
          'PayPal interviews are uniquely heavy on real SQL query tuning; wrapping indexed columns in functions or sloppy ORs immediately disqualifies candidates.',
        answerHtml:
          '<p>Make every filter predicate <strong>SARGable</strong> (Search ARGument-able) so the optimizer can perform B+ tree range/equality seeks.</p><ul><li><strong>Anti-Pattern 1 (<code>YEAR(created_at) = 2025</code>):</strong> Applying a function to an indexed column defeats B+ tree ordering and forces a full scan. Rewrite as half-open range:<br><code>created_at &gt;= &apos;2025-01-01 00:00:00&apos; AND created_at &lt; &apos;2026-01-01 00:00:00&apos;</code>.</li><li><strong>Anti-Pattern 2 (<code>LOWER(merchant_email)</code>):</strong> Either store normalized lowercase email, use a case-insensitive collation, or create a <strong>functional / expression index</strong> <code>CREATE INDEX idx_email_lower ON payments (LOWER(merchant_email))</code>.</li><li><strong>Anti-Pattern 3 (<code>OR</code> across unindexed/disjoint columns):</strong> Mixing <code>AND</code> with unparenthesized <code>OR status = &apos;FAILED&apos;</code> breaks operator precedence (<code>AND</code> binds tighter!) and often forces sequential scan. Parenthesize explicitly and consider rewriting disjoint indexed branches with <code>UNION ALL</code> (deduping if needed) so each branch uses its own index seek.</li></ul>',
        followUp:
          'When will a database optimizer intentionally choose a Sequential Scan over an available B-Tree index even for a valid SARGable predicate?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK) for Risk Velocity Queries',
        prompt:
          'Write a single SQL query against transactions(txn_id, account_id, amount, txn_time, status) to: (1) fetch the top 3 highest-value COMPLETED transactions per account (handling ties cleanly), and (2) flag any account whose rolling 3-transaction total exceeds $10,000.',
        whyAsked:
          'PayPal SQL rounds test window frame clauses (ROWS BETWEEN vs RANGE BETWEEN) and tie semantics across ROW_NUMBER vs DENSE_RANK.',
        answerHtml:
          '<p>Window functions compute per-partition rankings and moving aggregates in a single sort/pass without expensive self-joins.</p><ul><li><strong>Tie Semantics:</strong> <code>ROW_NUMBER()</code> assigns arbitrary unique ranks on equal amounts (good for strict 3-row cap); <code>DENSE_RANK()</code> keeps all tied values within top 3 distinct amounts without gaps.</li><li><strong>Rolling 3-Transaction Frame:</strong> Use <code>ROWS BETWEEN 2 PRECEDING AND CURRENT ROW</code> (physical row count) rather than <code>RANGE</code> (value-based peers).</li></ul><pre><code>WITH scored AS (\n  SELECT txn_id, account_id, amount, txn_time,\n    DENSE_RANK() OVER (PARTITION BY account_id ORDER BY amount DESC) AS amt_rnk,\n    SUM(amount) OVER (\n      PARTITION BY account_id ORDER BY txn_time\n      ROWS BETWEEN 2 PRECEDING AND CURRENT ROW\n    ) AS rolling_3_sum\n  FROM transactions\n  WHERE status = &apos;COMPLETED&apos;\n)\nSELECT * FROM scored WHERE amt_rnk &lt;= 3 OR rolling_3_sum &gt; 10000;</code></pre><p><strong>Index Hint:</strong> Composite index on <code>(status, account_id, txn_time)</code> avoids sorting overhead for the rolling sum partition.</p>',
        followUp:
          'How do you change the window frame to compute a rolling 10-minute sum per account regardless of how many transactions occurred inside those 10 minutes?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'LEFT OUTER JOIN Filtering Traps (WHERE vs ON) & Three-Valued NULL Logic',
        prompt:
          'A query lists all merchants and their March 2026 chargeback counts: SELECT m.id, COUNT(*) FROM merchants m LEFT JOIN chargebacks c ON m.id = c.merchant_id WHERE c.month = "2026-03" GROUP BY m.id. Identify BOTH subtle bugs in this query and fix them.',
        whyAsked:
          'One of the highest-signal SQL debugging questions at PayPal — exposing silent LEFT-to-INNER conversion and COUNT(*) counting NULL-extended rows as 1.',
        answerHtml:
          '<p>This query contains two classic SQL traps that silently corrupt merchant reporting.</p><ul><li><strong>Bug 1 (<code>WHERE</code> kills unmatched rows):</strong> Placing <code>c.month = &apos;2026-03&apos;</code> in the <code>WHERE</code> clause filters out every merchant with zero chargebacks (where <code>c.month</code> is <code>NULL</code>), turning the <code>LEFT JOIN</code> into an <code>INNER JOIN</code>! Move right-table filters into the <code>ON</code> clause: <code>ON m.id = c.merchant_id AND c.month = &apos;2026-03&apos;</code>.</li><li><strong>Bug 2 (<code>COUNT(*)</code> returns 1 instead of 0):</strong> For an unmatched merchant, the joined row still exists with <code>c.*</code> columns set to <code>NULL</code>, so <code>COUNT(*)</code> counts 1! Always use <code>COUNT(c.id)</code> so <code>NULL</code> rows count as <code>0</code>.</li><li><strong>Bonus NULL Gotcha:</strong> Never write <code>WHERE m.id NOT IN (SELECT merchant_id FROM blocked)</code> if <code>blocked.merchant_id</code> can contain even a single <code>NULL</code> — SQL three-valued logic evaluates <code>x != NULL</code> as <code>UNKNOWN</code>, returning zero rows! Use <code>NOT EXISTS</code> instead.</li></ul>',
        followUp:
          'Explain why LEFT JOIN ... WHERE right.id IS NULL behaves differently from NOT EXISTS when the right table has duplicate matching keys or NULL join keys.',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'GROUP BY, HAVING & Correlated vs Uncorrelated Subqueries on Ledger Aggregates',
        prompt:
          'Explain the logical SQL execution order of FROM, JOIN, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, and LIMIT. Given orders(id, customer_id, amount), find customers whose average order value exceeds the global average order value — compare JOIN/CTE vs correlated subquery execution.',
        whyAsked:
          'Checks whether candidates put non-aggregate filters lazily into HAVING and understand O(N^2) correlated subquery traps on older engines.',
        answerHtml:
          '<p>Logical evaluation flows: <code>FROM/JOIN -&gt; WHERE -&gt; GROUP BY -&gt; HAVING -&gt; SELECT -&gt; WINDOW -&gt; DISTINCT -&gt; ORDER BY -&gt; LIMIT</code>.</p><ul><li><strong><code>WHERE</code> vs <code>HAVING</code>:</strong> Always filter individual rows in <code>WHERE</code> <em>before</em> grouping so indexes prune rows early and groups shrink; reserve <code>HAVING</code> strictly for post-aggregation predicates like <code>HAVING SUM(amount) &gt; 5000</code>.</li><li><strong>Avoiding Correlated Subquery Overhead:</strong> A correlated subquery inside <code>HAVING AVG(amount) &gt; (SELECT AVG(amount) FROM orders o2 WHERE o2.region = o1.region)</code> can execute once per outer group unless decorrelated by the optimizer. Pre-computing regional averages in a CTE/derived table and joining guarantees a single scan per side.</li></ul><pre><code>WITH global_avg AS (SELECT AVG(amount) AS avg_amt FROM orders)\nSELECT o.customer_id, AVG(o.amount) AS cust_avg\nFROM orders o CROSS JOIN global_avg g\nGROUP BY o.customer_id, g.avg_amt\nHAVING AVG(o.amount) &gt; g.avg_amt;</code></pre>',
        followUp:
          'Why does SELECT alias usage work in ORDER BY in standard SQL, yet fail inside WHERE or HAVING in PostgreSQL?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Medium-Hard',
        title: 'Extensible Sudoku Validator & Bitmask-Accelerated Backtracking Solver',
        prompt:
          'Design a clean N×N (default 9×9) Sudoku validator and solver supporting partial board validation, solving via backtracking, and extensibility to 16×16 Hexadoku grids. Optimize constraint checks using bitmasks and Minimum Remaining Values (MRV) heuristic.',
        whyAsked:
          'PayPal LLD rounds frequently assign Sudoku/Board design to check clean abstraction plus bitmask optimization.',
        answerHtml:
          '<p>Separate board state representation, constraint indexing, and search heuristic so grid size <code>N = K^2</code> is parameterized cleanly.</p><ul><li><strong>O(1) Constraint Bitmasks:</strong> Maintain three arrays <code>rowMask[N]</code>, <code>colMask[N]</code>, <code>boxMask[N]</code> (using <code>int</code> for 9×9 or <code>BitSet</code> for larger <code>N</code>). A digit <code>d</code> is valid at <code>(r, c)</code> iff bit <code>d</code> is 0 in all three masks.</li><li><strong>MRV Heuristic (Dramatic Speedup):</strong> Instead of scanning empty cells sequentially row-by-row, pick the empty cell with the <strong>fewest</strong> legal candidate bits (<code>Integer.bitCount(availableMask)</code>). On hard 9×9 puzzles, MRV shrinks search nodes by 100×–1000×.</li><li><strong>Extensibility:</strong> Encapsulate <code>BoardGeometry(size, subgridRows, subgridCols)</code> and <code>ConstraintChecker</code> so switching 9×9 to 16×16 requires zero solver logic edits.</li></ul><p><strong>Complexity:</strong> Worst-case exponential in empty cells, practically sub-millisecond for 9×9 with bitmasks + MRV.</p>',
        followUp:
          'How do you verify whether a given partial Sudoku puzzle has a UNIQUE solution rather than stopping at the first solution?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Medium-Hard',
        title: 'In-Memory File & Folder Hierarchy with Quota Tracking & Path Normalization',
        prompt:
          'Design an in-memory File System supporting mkdir(path), addFile(path, contentSize), ls(path), du(path) returning total subtree bytes in O(1) or O(depth), and enforcing per-directory storage quotas. Handle edge cases like "/a//b/../c", deleting non-empty folders, and overwriting existing files.',
        whyAsked:
          'Tests Composite pattern cleanly alongside cached aggregate propagation on write paths.',
        answerHtml:
          '<p>Model directories and files under a common <code>FsNode</code> abstraction (Composite pattern) while propagating size deltas upward on writes.</p><ul><li><strong>Path Normalization:</strong> Canonicalize paths using a stack (ignoring empty segments from <code>//</code> or <code>.</code>, popping on <code>..</code> with root guard). Reject creating a file where a directory of the same name already exists.</li><li><strong>Quota &amp; Subtree Size Maintenance:</strong> Store <code>long subtreeBytes</code> on every <code>DirNode</code>. Before committing <code>addFile</code> (or overwrite with delta <code>newSize - oldSize</code>), walk ancestors up to root checking <code>dir.subtreeBytes + delta &lt;= dir.quota</code>. Only if all ancestor quotas pass, apply <code>+delta</code> up the ancestor chain!</li><li><strong>Read Complexity:</strong> Both <code>du(path)</code> and <code>ls(path)</code> (using a <code>TreeMap&lt;String, FsNode&gt;</code> for sorted children) run fast without recursive subtree traversals on every query.</li></ul><p><strong>Complexity:</strong> <code>O(D)</code> for <code>du</code>, <code>addFile</code>, and quota validation where <code>D</code> is path depth; <code>O(C)</code> for <code>ls</code> over <code>C</code> direct children.</p>',
        followUp:
          'If symbolic links (symlinks) are introduced, how do you prevent infinite loops during recursive search or size calculation?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Real-Time Top-K Merchant Volume Scoreboard with Concurrent Updates & Caching',
        prompt:
          'Design a service ingesting live payment events recordTransaction(merchantId, amount) and serving getTopKMerchants(k) in sub-millisecond latency. Compare exact TreeSet/SkipList tracking vs Count-Min Sketch + Heap approximation when merchant cardinality reaches 10M.',
        whyAsked:
          'Blends LLD (indexed scoreboard) with PayPal-scale caching/cardinality awareness in Manager rounds.',
        answerHtml:
          '<p>Match exactness requirements to merchant cardinality and read/write ratio.</p><ul><li><strong>Exact In-Memory Scoreboard (Up to ~1M active merchants):</strong> Pair <code>ConcurrentHashMap&lt;String, Long&gt; totals</code> with a lock-guarded or striped <code>TreeSet&lt;MerchantScore&gt;</code> (ordered by <code>total DESC, id ASC</code>). On update, remove old score tuple and insert updated tuple in <code>O(log M)</code>. Cache the top-K snapshot for e.g. 100ms if ultra-high QPS read traffic hits <code>getTopK</code>.</li><li><strong>Massive Cardinality Approximation (10M+ keys, tight RAM):</strong> Use a <strong>Count-Min Sketch</strong> (fixed <code>w x d</code> counter matrix, O(1) memory) paired with a bounded min-heap of size <code>K</code> (Heavy Hitters / Top-K pattern). Never store 10M raw keys in memory; instead query the sketch on every increment and promote into the K-heap if estimated volume exceeds heap min.</li></ul><p><strong>Complexity:</strong> Exact TreeSet is <code>O(log M)</code> update / <code>O(K)</code> read; Sketch + Heap is <code>O(d + log K)</code> update / <code>O(K log K)</code> sorted read.</p>',
        followUp:
          'How do you support a sliding 24-hour Top-K window instead of all-time cumulative totals without keeping every individual transaction in RAM?',
      },
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Software Engineer (Risk & Checkout SQL Platform)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Balanced campus loop testing HackerRank DP + SQL MCQs in OA, followed by two technical interviews heavily testing SQL execution plans/joins alongside LeetCode Medium-Hard DSA and clean LLD.',
        rounds: [
          {
            name: 'Round 1 — HackerRank Online Assessment',
            duration: '90 mins',
            summary:
              '2 coding questions plus 12 technical MCQs (SQL joins, DBMS normal forms, C++/Java output snippets).',
            actualQuestions: [
              'Coloring an N×3 grid with 3 colors modulo 10^9+7',
              'Case-insensitive first repeated word with multi-delimiter cleanup',
            ],
          },
          {
            name: 'Round 2 — Technical Round 1 (DSA + Heavy SQL)',
            duration: '60 mins',
            summary:
              'Solved rotated array search quickly, then spent 30 minutes debugging broken SQL queries and designing window functions.',
            actualQuestions: [
              'Search in Rotated Sorted Array with and without duplicates',
              'Fix a broken LEFT JOIN + COUNT(*) query with WHERE filter bug',
              'Write a rolling 3-transaction sum and DENSE_RANK top-3 query',
            ],
          },
          {
            name: 'Round 3 — Technical / LLD & Manager Round',
            duration: '60 mins',
            summary:
              'Implemented In-Memory File System with quota propagation and discussed SARGable SQL index optimization.',
            actualQuestions: [
              'Design In-Memory File & Folder Hierarchy with quota enforcement',
              'Why does YEAR(created_at) = 2025 defeat B-tree indexes and how do you rewrite it?',
            ],
          },
        ],
        takeaways: [
          'PayPal weighs SQL depth far more heavily than most product peers — master window functions, LEFT JOIN NULL traps, and EXPLAIN SARGability.',
          'For HackerRank DP grids like N×3 coloring, look immediately for row-state symmetry compression.',
          'Clarify edge-case definitions (like "first repeated word" order) before writing code.',
        ],
      },
      {
        trackLabel: 'Summer Intern -> PPO Conversion (Core Payments API)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium',
        verdict: 'PPO Converted',
        overview:
          'Entered via campus internship selection (DSA + Sudoku LLD), shipped a latency-profiling and query-caching module during the summer, and converted via manager + peer panel review.',
        rounds: [
          {
            name: 'Round 1 — Intern Selection Coding & Tech',
            duration: '60 mins',
            summary:
              'Focused on clean interval merging, XOR bit tricks, and basic DBMS ACID properties.',
            actualQuestions: [
              'Merge overlapping intervals and find max concurrent meetings',
              'Find two unique numbers when every other element appears twice',
            ],
          },
          {
            name: 'Round 2 — Intern LLD + Manager Review',
            duration: '45 mins',
            summary:
              'Designed Sudoku Validator/Solver cleanly and answered behavioral ownership questions.',
            actualQuestions: [
              'Implement Sudoku solver using bitmasks and explain MRV heuristic',
            ],
          },
          {
            name: 'Round 3 — End-of-Internship PPO Panel',
            duration: '60 mins',
            summary:
              'Evaluated production PR quality, unit/integration test coverage, and Top-K scoreboard caching tradeoffs.',
            actualQuestions: [
              'Design a real-time Top-K merchant scoreboard with sliding window caching',
            ],
          },
        ],
        takeaways: [
          'Bitmask optimizations in constraint problems like Sudoku instantly signal strong algorithmic polish.',
          'During PayPal internships, invest early in clean integration tests and SQL query plan verification on staging DBs.',
          'Practice explaining tradeoffs between exact TreeSet indexes and approximate sketches for high-cardinality metrics.',
        ],
      },
      {
        trackLabel: 'Off-Campus SE-1 Drive (Merchant Onboarding)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared OA and solved DSA problems cleanly, but failed Round 2 due to missing SQL LEFT JOIN NULL-logic traps and failing to fix non-SARGable queries.',
        rounds: [
          {
            name: 'Round 1 — HackerRank OA',
            duration: '90 mins',
            summary:
              'Cleared K-frogs simulation and disjoint-charset partitioning.',
            actualQuestions: [
              'Minimum simultaneous frogs croaking',
              'Split string into disjoint-character partitions',
            ],
          },
          {
            name: 'Round 2 — DSA Technical Interview',
            duration: '60 mins',
            summary:
              'Solved overlapping intervals and rotated array search cleanly in Java.',
            actualQuestions: [
              'Merge intersecting merchant settlement intervals',
              'Search in rotated sorted array with duplicates',
            ],
          },
          {
            name: 'Round 3 — SQL & Backend Deep Dive (Elimination)',
            duration: '60 mins',
            summary:
              'Got tripped up by NOT IN with NULL values, WHERE on right-joined table, and correlated subquery complexity.',
            actualQuestions: [
              'Why does NOT IN return 0 rows when subquery contains a single NULL?',
              'Optimize a slow query using YEAR(created_at) and HAVING on non-aggregated column',
            ],
          },
        ],
        takeaways: [
          'Do not treat SQL as an afterthought when interviewing at PayPal — weak SQL causes direct rejection even after acing DSA.',
          'Practice rewriting correlated subqueries into CTEs/window functions and always check NULL three-valued logic.',
          'Know the exact difference between WHERE and HAVING in logical execution order.',
        ],
      },
    ],
  },

  walmart: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Minimum-Cost Package Distribution Over Connected Store Network (DSU & MST)',
        prompt:
          'Walmart has N fulfillment hubs and M bidirectional shipping lanes with activation cost w. Additionally, converting hub i into an independent origin depot costs depotCost[i]. You must ensure every hub either is a depot itself or connects via active lanes to at least one depot. Find the minimum total cost.',
        whyAsked:
          'A classic Walmart SparkPlug / SDE graph twist: standard MST fails if disconnected components or cheaper local depots exist unless you model a virtual super-source node!',
        answerHtml:
          '<p>Reduce the depot-or-edge optimization cleanly into a standard Minimum Spanning Tree problem using a <strong>virtual node <code>0</code></strong>.</p><ul><li><strong>Graph Reduction:</strong> Create node <code>0</code> representing the external supply root. For every hub <code>i</code> (<code>1..N</code>), add an edge <code>(0, i, depotCost[i])</code>. Combine these <code>N</code> virtual edges with the <code>M</code> inter-hub edges <code>(u, v, w)</code>.</li><li><strong>Why It Works:</strong> Any spanning tree of the <code>(N + 1)</code>-node graph ensures every hub connects to node <code>0</code> via one or more hubs directly attached to <code>0</code> (the chosen depots) — and Kruskal&apos;s MST automatically picks the exact optimal subset of depots and lanes!</li><li><strong>DSU Implementation:</strong> Implement Disjoint Set Union with both <strong>path compression</strong> and <strong>union by rank/size</strong> so edge merges run in <code>O(alpha(N))</code> amortized.</li></ul><pre><code>// Combine virtual depot edges + road edges, then run Kruskal\nfor (int i = 1; i &lt;= n; i++) edges.add(new Edge(0, i, depotCost[i]));\nCollections.sort(edges, Comparator.comparingInt(e -&gt; e.cost));\nfor (Edge e : edges) {\n  if (dsu.union(e.u, e.v)) totalCost += e.cost;\n}</code></pre><p><strong>Complexity:</strong> <code>O((N + M) log(N + M))</code> time and <code>O(N + M)</code> space.</p>',
        followUp:
          'What if up to K hubs are already pre-designated as mandatory depots before optimization begins?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Algebraic Expression Simplification with Nested Brackets & Sign Flips',
        prompt:
          'Given an algebraic string containing lowercase variables (a..z), +, -, and arbitrarily nested parentheses (e.g., "a-(b-(c+a)-d)"), simplify the expression by removing all brackets, cancelling opposite terms, and returning the canonical sorted algebraic result (e.g., "-b+c+d" or "2a-b").',
        whyAsked:
          'Frequently reported in Walmart Unstop/SparkPlug coding rounds; candidates trip over cascading unary minus flips across nested parentheses.',
        answerHtml:
          '<p>Track the <strong>effective cumulative sign</strong> (+1 or -1) on a stack as you enter and exit parentheses.</p><ul><li><strong>Sign Stack Invariant:</strong> Initialize stack with <code>[+1]</code> (global positive context). Keep <code>localSign = +1</code> updated whenever reading <code>&apos;+&apos;</code> or <code>&apos;-&apos;</code> before a term or bracket.</li><li><strong>Bracket Handling:</strong><ul><li>On <code>&apos;(&apos;</code>: push <code>stack.peek() * localSign</code> onto the stack and reset <code>localSign = +1</code>!</li><li>On <code>&apos;)&apos;</code>: pop the top context sign and reset <code>localSign = +1</code>.</li><li>On variable/coefficient: accumulate <code>coeff[var] += stack.peek() * localSign * parsedMultiplier</code>, then reset <code>localSign = +1</code>.</li></ul></li><li><strong>Canonical Formatting:</strong> Iterate <code>&apos;a&apos;..&apos;z&apos;</code>, omit zero-coefficient terms, suppress <code>&apos;1&apos;</code> multiplier (keep <code>&apos;-&apos;</code> for <code>-1</code>), and suppress leading <code>&apos;+&apos;</code> on the first non-zero term (return <code>"0"</code> if all cancel).</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(D)</code> stack space for nesting depth <code>D</code>.</p>',
        followUp:
          'How does the parser change if multiplication like 2*(a-(b+c)) is also allowed?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Search in Bitonic Array & Pivot Discovery in Rotated Sorted Array',
        prompt:
          'Part A: Given a bitonic array (strictly increasing up to a peak, then strictly decreasing) of distinct integers, find a target value in O(log N) comparisons. Part B: Find the minimum pivot element index in a rotated sorted array with duplicates.',
        whyAsked:
          'Tests clean binary search boundary conditions without infinite mid-loop hangs.',
        answerHtml:
          '<p>Both problems rely on monotonic slope comparisons at <code>mid</code> against its neighbor or right endpoint.</p><ul><li><strong>Bitonic Array Search:</strong><ul><li>Step 1 (Find Peak): Binary search with <code>lo = 0, hi = N - 1</code> while <code>lo &lt; hi</code>. Compare <code>arr[mid] &lt; arr[mid + 1]</code>: if true, peak lies right (<code>lo = mid + 1</code>); else peak is at or left of <code>mid</code> (<code>hi = mid</code>).</li><li>Step 2 (Dual Binary Search): Run ascending binary search on <code>[0..peak]</code>; if not found, run descending binary search on <code>[peak+1..N-1]</code>.</li></ul></li><li><strong>Rotated Pivot with Duplicates:</strong> Compare <code>arr[mid]</code> with <code>arr[hi]</code> (NOT <code>arr[lo]</code>!): if <code>arr[mid] &gt; arr[hi]</code>, pivot lies strictly right (<code>lo = mid + 1</code>); if <code>arr[mid] &lt; arr[hi]</code>, pivot is at or left (<code>hi = mid</code>); if <code>arr[mid] == arr[hi]</code>, decrement <code>hi--</code> safely!</li></ul><p><strong>Complexity:</strong> <code>O(log N)</code> for distinct bitonic search; <code>O(log N)</code> average / <code>O(N)</code> worst-case for rotated duplicates.</p>',
        followUp:
          'Why is comparing arr[mid] against arr[hi] cleaner than comparing against arr[lo] when finding the minimum in a rotated array?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Burning Binary Tree Time & Exact Wave-by-Wave Burn Sequence',
        prompt:
          'Given the root of a binary tree with unique values and a target fire-start node value, fire spreads in 1 second to the parent, left child, and right child of every currently burning node. Return both the minimum time to burn the entire tree AND the list of node values burned at each second t = 0, 1, 2, ...',
        whyAsked:
          'Walmart Tech rounds love multi-layer tree BFS problems requiring clean parent-pointer augmentation and exact level-order wave grouping.',
        answerHtml:
          '<p>Convert the tree&apos;s implicit directed edges into undirected reachability via a parent map, then run level-by-level BFS from the target node.</p><ul><li><strong>Step 1 (Parent Map + Target Lookup):</strong> Run a single DFS/BFS from <code>root</code> populating <code>Map&lt;TreeNode, TreeNode&gt; parent</code> and capturing the reference to <code>targetNode</code>.</li><li><strong>Step 2 (Level-Order Burn BFS):</strong> Push <code>targetNode</code> into a queue and <code>visited</code> set. In each wave, record <code>levelSize = q.size()</code>, collect all <code>levelSize</code> node values into wave <code>t</code>, and enqueue unvisited <code>node.left</code>, <code>node.right</code>, and <code>parent.get(node)</code>.</li><li><strong>Edge Case:</strong> If target is the root of a single-node tree, time is <code>0</code> with wave <code>[[root.val]]</code> (wait: verify whether problem defines 0 seconds vs 1 second for root-only; state your assumption clearly: burning starts at <code>t = 0</code> so time to burn all others is <code>waves.size() - 1</code>).</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(N)</code> space.</p>',
        followUp:
          'Can you compute the minimum burn time (without wave listing) in a single post-order DFS pass without building a parent map?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Top View of Binary Tree Without Vertical-Order Depth Inversion Bugs',
        prompt:
          'Given a binary tree, return its Top View from leftmost horizontal distance to rightmost. Explain why naive DFS (preorder/inorder) produces wrong results on certain skewed-branch trees and prove why BFS fixes it.',
        whyAsked:
          'A classic Walmart trap question: candidates who write DFS without tracking depth get tricked when a deep left-subtree branch reaches horizontal distance +1 before a shallow right-child.',
        answerHtml:
          '<p>Horizontal distance <code>hd</code> alone is insufficient in DFS because DFS can visit a deeper node at <code>hd = +1</code> (via left-right-right-right) before visiting <code>root.right</code> at depth 1!</p><ul><li><strong>BFS Solution (Cleanest):</strong> Perform level-order traversal storing <code>(node, hd)</code> pairs. Because BFS visits strictly non-decreasing depths, the <strong>first</strong> time any <code>hd</code> is seen is guaranteed to be the shallowest (topmost) node at that column!</li><li><strong>Avoid TreeMap O(N log N) Overhead:</strong> Track <code>minHd</code> and <code>maxHd</code> while storing columns in a <code>HashMap&lt;Integer, Integer&gt;</code>, then iterate <code>hd</code> from <code>minHd</code> to <code>maxHd</code> in <strong>O(N)</strong> total time!</li><li><strong>If Forced to Use DFS:</strong> Store <code>(val, depth)</code> per <code>hd</code> and overwrite only when <code>currDepth &lt; storedDepth</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time with HashMap + <code>[minHd..maxHd]</code> bounds; <code>O(N)</code> space.</p>',
        followUp:
          'How do you adapt the exact same logic for Bottom View when two nodes share both the same horizontal distance AND the same depth?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Hard',
        title: 'Java HashMap Internals: Perturbation, Bucket Collision & Java 8 Treeification',
        prompt:
          'Walk through what happens inside Java 8+ HashMap during put(key, value) and resize(). Cover hash perturbation (h ^ (h >>> 16)), power-of-2 indexing, TREEIFY_THRESHOLD = 8, MIN_TREEIFY_CAPACITY = 64, and what breaks silently if a mutable key field affects hashCode().',
        whyAsked:
          'Walmart Core Java interviews probe JDK collection source-code depth beyond surface-level "it uses an array of linked lists".',
        answerHtml:
          '<p>Java 8 HashMap combines bit-spread hashing, power-of-two capacity masking, and adaptive Red-Black treeification to defeat hash-collision DoS.</p><ul><li><strong>Hash Perturbation &amp; Bucket Index:</strong> Computes <code>(h = key.hashCode()) ^ (h &gt;&gt;&gt; 16)</code> so high bits mix into low bits when table size <code>n</code> is small, then indexes via <code>(n - 1) &amp; hash</code> (fast modulo for power-of-2 <code>n</code>).</li><li><strong>Java 8 Treeification:</strong> When a bucket chain reaches <code>TREEIFY_THRESHOLD (8)</code> nodes, HashMap does NOT immediately convert it to a Red-Black Tree if table capacity <code>&lt; MIN_TREEIFY_CAPACITY (64)</code> — it first <strong>resizes</strong> to spread keys! Once capacity &gt;= 64, chains &gt;= 8 become balanced Red-Black Trees (<code>O(log K)</code> worst-case lookup) and untreeify back to lists if shrinking below 6.</li><li><strong>Resize Optimization:</strong> Doubling <code>n -&gt; 2n</code> splits each bucket cleanly into two chains: nodes with <code>(hash &amp; oldCap) == 0</code> stay at <code>idx</code>, while <code>!= 0</code> move to <code>idx + oldCap</code> without rehashing!</li><li><strong>Mutable Key Trap:</strong> Mutating a key&apos;s fields after insertion alters its <code>hashCode()</code>, stranding it in the old bucket — <code>map.get(key)</code> returns <code>null</code> and <code>map.remove(key)</code> leaks memory forever.</li></ul>',
        followUp:
          'Why did Java 8 remove the infinite-loop linked-list cycle bug on concurrent HashMap resize that plagued Java 7, yet concurrent HashMap usage is still unsafe?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Designing a Truly Immutable Java Class Containing a Mutable HashMap',
        prompt:
          'Implement an immutable OrderMetadata Java class holding an id, timestamp, and a Map<String, List<String>> tags. Show every safeguard needed in class declaration, fields, constructor, getters, and deserialization/reflection edge cases.',
        whyAsked:
          'A staple Walmart Core Java LLD probe catching candidates who forget deep defensive copies in BOTH the constructor and the getter.',
        answerHtml:
          '<p>Shallow <code>Collections.unmodifiableMap</code> or copying only top-level references leaves nested mutable structures vulnerable.</p><ul><li><strong>5 Rules of Deep Immutability:</strong><ol><li>Declare class <code>final</code> (or private constructor + static factory) so subclasses cannot override getters to return mutable state.</li><li>Make all fields <code>private final</code> with no setters.</li><li><strong>Constructor Deep Copy:</strong> Do not store the caller&apos;s map or its inner <code>List&lt;String&gt;</code> references! Build a new map copying every inner list (<code>List.copyOf(entry.getValue())</code>).</li><li><strong>Getter Defensive Copy / Unmodifiable Deep View:</strong> Return <code>Map.copyOf(...)</code> or a fresh copy (and ensure inner values are <code>List.copyOf</code> immutable lists, because <code>Collections.unmodifiableMap</code> still exposes mutable inner lists!).</li><li><strong>Date/Custom Objects:</strong> Prefer immutable <code>java.time.Instant</code> over mutable <code>java.util.Date</code>.</li></ol></li></ul><pre><code>public final class OrderMetadata {\n  private final String id;\n  private final Map&lt;String, List&lt;String&gt;&gt; tags;\n  public OrderMetadata(String id, Map&lt;String, List&lt;String&gt;&gt; input) {\n    this.id = Objects.requireNonNull(id);\n    Map&lt;String, List&lt;String&gt;&gt; copy = new HashMap&lt;&gt;();\n    input.forEach((k, v) -&gt; copy.put(k, List.copyOf(v)));\n    this.tags = Collections.unmodifiableMap(copy);\n  }\n  public Map&lt;String, List&lt;String&gt;&gt; getTags() { return tags; } // Safe: outer &amp; inner lists are unmodifiable!\n}</code></pre>',
        followUp:
          'How do Java 17+ Records behave with mutable Map components — do Records guarantee deep immutability automatically?',
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Hard',
        title: 'Double-Checked Locking Singleton (volatile) & Multi-Threaded Barrier Coordination',
        prompt:
          'Write a thread-safe lazy Singleton in Java using Double-Checked Locking and explain at the CPU/JIT instruction level why omitting volatile causes subtle production crashes. Then show how to coordinate 4 parallel inventory worker threads so a summary aggregator runs only after all 4 finish.',
        whyAsked:
          'Tests Java Memory Model instruction-reordering mastery and practical java.util.concurrent coordination.',
        answerHtml:
          '<p>Without <code>volatile</code>, object construction is non-atomic and susceptible to instruction reordering.</p><ul><li><strong>Why <code>volatile</code> Is Mandatory:</strong> <code>instance = new Singleton()</code> compiles into 3 steps: (1) allocate memory, (2) invoke constructor, (3) assign reference to <code>instance</code>. The JIT/CPU may reorder (3) before (2)! Thread B checking the outer <code>if (instance == null)</code> sees a non-null reference and accesses an uninitialized half-baked object! Marking <code>private static volatile Singleton instance</code> creates a happens-before memory barrier forbidding publication before constructor completion.</li><li><strong>Alternative (Initialization-on-Demand Holder):</strong> A static nested class <code>Holder { static final Singleton INSTANCE = new Singleton(); }</code> leverages JVM class-initialization lock with zero runtime volatile read overhead.</li><li><strong>Worker Coordination:</strong> Use <code>CountDownLatch(4)</code> (one-shot gate: workers call <code>latch.countDown()</code> in <code>finally</code>, aggregator calls <code>latch.await()</code>), or <code>CompletableFuture.allOf(f1, f2, f3, f4).thenRun(aggregate)</code> for non-blocking composition. Use <code>CyclicBarrier</code> when threads repeat phases together.</li></ul>',
        followUp:
          'If one of the 4 CompletableFuture inventory calls fails or hangs indefinitely, how do you enforce a strict 200ms timeout with graceful partial fallback?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'B+ Tree Page Splitting & Avoiding Cross-Join Combination Explosions in Retail SQL',
        prompt:
          'A junior engineer writes a query joining stores, daily_promos, and sku_categories without complete join predicates, producing a 400M-row temporary sort spill before GROUP BY. Diagnose the cross-join cardinality explosion and explain how B+ Tree leaf linkage affects join strategies.',
        whyAsked:
          'Walmart retail analytics interviews test both SQL join-predicate hygiene and storage-engine join mechanics (Nested Loop vs Hash vs Merge Join).',
        answerHtml:
          '<p>Missing or partial join keys silently produce Cartesian products that explode memory and disk temp tables.</p><ul><li><strong>Cross-Join Explosion Fix:</strong> Always qualify every multi-table join with full composite key predicates (e.g., <code>ON s.store_id = p.store_id AND p.promo_date = ...</code>) and aggregate/filter high-cardinality tables in CTEs <em>before</em> joining!</li><li><strong>B+ Tree &amp; Join Strategy Selection:</strong><ul><li><strong>Index Nested Loop Join:</strong> Wins when outer table is small/filtered and inner join key has a B+ Tree index (<code>O(R_outer * log N_inner)</code>).</li><li><strong>Sort-Merge Join:</strong> Exploits pre-sorted B+ Tree leaf order (no extra sort needed!) when scanning large ranges across two sorted tables.</li><li><strong>Hash Join:</strong> Wins for large unsorted equi-joins by hashing the smaller filtered relation in memory.</li></ul></li></ul>',
        followUp:
          'When you actually want all (store × SKU) combinations intentionally for an out-of-stock report, how do you bound memory and paginate cleanly?',
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Hard',
        title: 'High-Level Design of TinyURL for Retail Flash-Sale Campaigns (100M DAU)',
        prompt:
          'Design a URL shortener supporting 100M redirects/day and 1M new campaign links/day with custom aliases, expiration TTL, and click analytics. Address collision-free short-code generation without centralized DB bottlenecks, read-heavy Redis caching, and 301 vs 302 HTTP semantics.',
        whyAsked:
          'Standard Walmart HLD prompt evaluating end-to-end scale estimation, key-generation architectures, and HTTP caching nuances.',
        answerHtml:
          '<p>Reads outnumber writes 100:1, so optimize the redirect path for single-hop cache hits while keeping key allocation lock-free.</p><ul><li><strong>HTTP 301 vs 302:</strong> Use <code>302 Found</code> (or <code>307</code>) if you need accurate server-side click analytics or dynamic link expiration; <code>301 Moved Permanently</code> causes browsers/CDNs to cache the redirect and bypass your analytics servers!</li><li><strong>Collision-Free Key Generation (Token Range Service):</strong> Rather than running retry loops on random MD5 hashes, run a lightweight Key Generation Service (Zookeeper/etcd-backed) allocating disjoint numeric ranges (e.g., 1M IDs per batch) to stateless app pods, which encode IDs in <strong>Base62</strong> (7 chars = <code>62^7 = 3.5 trillion</code> keys). Shuffle bits / XOR with a secret permutation so sequential URLs are non-guessable!</li><li><strong>Read Path &amp; Caching:</strong> Cache hot short-codes in Redis (80/20 rule: ~20% links drive 80% flash-sale traffic) with negative caching (bloom filter or short-TTL sentinel) against cache penetration attacks. Emit click events asynchronously via Kafka to ClickHouse/BigQuery so redirects never block on analytics writes.</li></ul>',
        followUp:
          'How do you handle a viral Walmart Black Friday short link generating 200k RPS on a single Redis shard (hot-key bottleneck)?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'Tricky C++/Java Output Tracing: Field Shadowing, Virtual Dispatch & finally Traps',
        prompt:
          'Trace the exact execution of: (1) a Parent reference holding a Child instance where both declare int x and override getX(), and (2) a try-catch-finally block where try executes return 1 and finally executes return 2 (or mutates a local primitive vs object reference).',
        whyAsked:
          'Walmart SparkPlug Round 1 packs 25 rapid output/CS MCQs into 25 minutes; these exact binding and finally semantics differentiate high scorers.',
        answerHtml:
          '<p>Separate compile-time static binding (fields, static methods, overloading) from runtime dynamic dispatch (non-static, non-private, non-final overridden methods).</p><ul><li><strong>Field Shadowing vs Polymorphism:</strong> In Java/C++, fields are resolved by the <strong>reference type</strong> at compile time, whereas overridden instance methods dispatch dynamically on the <strong>runtime object</strong>. Thus <code>Parent p = new Child();</code> prints <code>Parent.x</code> for <code>p.x</code>, but invokes <code>Child.getX()</code> for <code>p.getX()</code>!</li><li><strong><code>finally</code> Return &amp; Mutation Traps:</strong><ul><li>Returning inside <code>finally</code> <strong>overrides</strong> any return value or thrown exception from <code>try/catch</code> (always a bug!).</li><li>If <code>try</code> does <code>int a = 1; return a;</code> and <code>finally</code> sets <code>a = 2;</code> (without returning), the method still returns <code>1</code> because the return slot already latched the primitive copy before <code>finally</code> ran — whereas mutating fields inside a returned <code>StringBuilder</code> object DOES reflect in the caller!</li></ul></li></ul>',
        followUp:
          'In Java, what happens when a Parent constructor invokes an overridable method that reads a Child field initialized inline?',
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Engineering Reliability & Rollback Discipline for High-Traffic Omnichannel Releases',
        prompt:
          'Walmart serves both online checkout and physical store POS systems simultaneously. Describe how you ensure backward compatibility during schema/API evolution and how you handle conflicting priorities from product vs reliability stakeholders.',
        whyAsked:
          'Walmart Managerial rounds probe operational maturity: zero-downtime migrations, canary rollbacks, and data-backed prioritization.',
        answerHtml:
          '<p>Frame reliability as an enabler of release velocity via incremental, reversible rollouts.</p><ul><li><strong>Zero-Downtime Schema Evolution (Expand-Contract):</strong> Never rename or drop a live column in one deploy while old pods still read it. First add the new column + dual-write, backfill history, switch reads, then drop the old column in a subsequent release.</li><li><strong>Priority Negotiation:</strong> Quantify operational risk (checkout error budget, POS offline fallback) in concrete metrics so product tradeoffs become transparent engineering choices rather than opinion battles.</li></ul>',
        followUp:
          'Tell me about a time you automated a manual or error-prone workflow in a project or internship — how did you measure its impact?',
      },
    ],
    experiences: [
      {
        trackLabel: 'Walmart SparkPlug Campus Challenge -> SDE Track',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Hackathon / Challenge Fast-Track',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Fast-track national campus drive on Unstop featuring rapid 25-minute MCQs under AI proctoring, high-accuracy coding, and 3 interview rounds covering graphs, Java internals, and TinyURL HLD.',
        rounds: [
          {
            name: 'Round 1 — Rapid CS & Output MCQ Quiz (Unstop)',
            duration: '25 mins',
            summary:
              '25 tight MCQs on Java inheritance/field shadowing, SQL joins, OS scheduling, and pointer outputs. Speed and zero guesswork were critical.',
            actualQuestions: [
              'Java Parent p = new Child() field shadowing vs method overriding output',
              'try-finally primitive return override vs object mutation output',
            ],
          },
          {
            name: 'Round 2 — Proctored Coding Assessment',
            duration: '60 mins',
            summary:
              '2 algorithmic coding questions under strict webcam/tab monitoring. Both needed full hidden test-case passes.',
            actualQuestions: [
              'Minimum-cost package distribution using virtual depot node + DSU MST',
              'Algebraic expression simplification with nested brackets and sign flips',
            ],
          },
          {
            name: 'Round 3 — Technical DSA + Core Java',
            duration: '60 mins',
            summary:
              'Solved Burning Tree wave sequence and grilled deeply on HashMap Java 8 treeification and immutable class design.',
            actualQuestions: [
              'Minimum time to burn binary tree and print burn waves',
              'Design truly immutable Java class wrapping a mutable HashMap',
              'Explain HashMap hash perturbation and MIN_TREEIFY_CAPACITY = 64',
            ],
          },
          {
            name: 'Round 4 — Design + Managerial Round',
            duration: '50 mins',
            summary:
              'Walked through TinyURL HLD (301 vs 302, token range service, Redis caching) plus behavioral reliability scenarios.',
            actualQuestions: [
              'Design TinyURL for 100M daily redirects',
              'Explain Double-Checked Locking Singleton and why volatile is mandatory',
            ],
          },
        ],
        takeaways: [
          'SparkPlug Round 1 is a 1-minute-per-question sprint — drill Java output tracing, finally blocks, and SQL predicates beforehand.',
          'Walmart Core Java questioning goes deep into JDK internals (HashMap treeification thresholds, defensive deep copies, volatile barriers).',
          'For HLD rounds like TinyURL, proactively discuss 301 vs 302 analytics implications and hot-key caching.',
        ],
      },
      {
        trackLabel: 'On-Campus SDE-1 (Walmart Global Tech — Supply Chain)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Standard campus hiring drive emphasizing bitonic/rotated binary search, tree views, thread coordination, and clean SQL join debugging.',
        rounds: [
          {
            name: 'Round 1 — Campus Online Assessment',
            duration: '75 mins',
            summary:
              '20 CS MCQs + 2 coding problems (bitonic search and tree view).',
            actualQuestions: [
              'Search target in bitonic array in O(log N)',
              'Top View of Binary Tree without depth-ordering bug',
            ],
          },
          {
            name: 'Round 2 — Technical Interview',
            duration: '60 mins',
            summary:
              'Coded Top View via BFS, fixed a cross-join SQL bug, and implemented CountDownLatch worker synchronization.',
            actualQuestions: [
              'Why does naive DFS fail on Top View of Binary Tree?',
              'Coordinate 4 parallel worker threads before running final aggregation',
              'Diagnose cross-join cardinality explosion in retail SQL query',
            ],
          },
          {
            name: 'Round 3 — Hiring Manager Round',
            duration: '45 mins',
            summary:
              'Discussed internship projects, expand-contract zero-downtime DB migrations, and conflict resolution.',
            actualQuestions: [
              'How do you rename or split a database column with zero downtime?',
            ],
          },
        ],
        takeaways: [
          'Always explain why BFS guarantees correct Top View ordering over naive DFS before coding.',
          'Be comfortable writing multi-threaded coordination code (CountDownLatch, CompletableFuture) without syntax blunders.',
          'Frame past project work around reliability, metrics, and backward compatibility.',
        ],
      },
      {
        trackLabel: 'On-Campus SparkPlug Drive (Core Retail Platform)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared Unstop MCQ + Coding and solved DSA tree questions cleanly, but missed key Core Java memory-model and HLD caching details in the final technical/design round.',
        rounds: [
          {
            name: 'Round 1 — Unstop MCQ + Coding',
            duration: '85 mins',
            summary:
              'Passed all coding test cases on expression simplification and rotated array pivot.',
            actualQuestions: [
              'Nested bracket algebraic simplification',
              'Pivot in rotated sorted array with duplicates',
            ],
          },
          {
            name: 'Round 2 — Technical Interview',
            duration: '60 mins',
            summary:
              'Solved Burning Tree cleanly; struggled explaining why HashMap mutating keys leak memory and returned shallow copy in Immutable class.',
            actualQuestions: [
              'Immutable class holding HashMap<String, List<String>>',
              'Burning tree from target node',
            ],
          },
          {
            name: 'Round 3 — Design & Managerial (Elimination)',
            duration: '50 mins',
            summary:
              'Omitted volatile in Double-Checked Locking Singleton and could not explain instruction reordering, plus suggested HTTP 301 for TinyURL despite requiring live click analytics.',
            actualQuestions: [
              'Thread-safe Double-Checked Locking Singleton',
              'TinyURL HLD with click analytics and expiration',
            ],
          },
        ],
        takeaways: [
          'Never skip nested defensive copies when designing immutable classes holding collections of mutable objects.',
          'Know exact CPU/JIT instruction-reordering reasons behind volatile in Double-Checked Locking.',
          'Remember 301 browser caching bypasses analytics servers — pick 302/307 whenever click tracking is required.',
        ],
      },
    ],
  },

  zoho: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Run-Length String Expansion (a1b10 -> abbbbbbbbbb) Without Regex or Stdlib Parsers',
        prompt:
          'Given an encoded string like "a1b10c3" (or nested/multi-letter groups like "a0b12"), expand it in a single pass WITHOUT using regex, String.split(), Integer.parseInt(), or StringBuilder helpers (implement raw char buffer/array management in C/Java). Handle counts of 0, multi-digit counts, and malformed inputs.',
        whyAsked:
          'Zoho Round 2 strictly forbids built-in helper libraries to verify raw pointer/array manipulation and multi-digit accumulation bugs.',
        answerHtml:
          '<p>Parse characters and multi-digit counts explicitly via ASCII arithmetic in an index-driven loop.</p><ul><li><strong>Multi-Digit Accumulation:</strong> When encountering a letter <code>ch = s[i++]</code>, loop while <code>i &lt; n &amp;&amp; s[i] &gt;= &apos;0&apos; &amp;&amp; s[i] &lt;= &apos;9&apos;</code>:<br><code>count = count * 10 + (s[i] - &apos;0&apos;);</code><br>Guard against <code>count == 0</code> (emit nothing!) and cap against overflow if huge counts are passed.</li><li><strong>Two-Pass Exact Allocation (Zero Reallocation in C):</strong> Perform a dry-run pass first to compute exact expanded output length, allocate <code>char out[totalLen + 1]</code> once, then fill in the second pass!</li><li><strong>Edge Cases:</strong> Trailing letter with no digit (reject or default to 1 per clarified spec), multi-digit <code>&quot;b10&quot;</code> vs single digit <code>&quot;b1&quot;</code> followed by <code>&quot;0&quot;</code>, and empty input.</li></ul><pre><code>// Pure index-based parsing without Integer.parseInt\nint i = 0;\nwhile (i &lt; len) {\n  char ch = s[i++];\n  int count = 0;\n  while (i &lt; len &amp;&amp; s[i] &gt;= &apos;0&apos; &amp;&amp; s[i] &lt;= &apos;9&apos;) {\n    count = count * 10 + (s[i++] - &apos;0&apos;);\n  }\n  for (int k = 0; k &lt; count; k++) out[outIdx++] = ch;\n}</code></pre><p><strong>Complexity:</strong> <code>O(N + M)</code> time where <code>M</code> is expanded output length; <code>O(1)</code> extra scratch space beyond the output buffer.</p>',
        followUp:
          'How do you expand nested bracketed expressions like "3[a2[bc]]" without built-in Stack classes?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'In-Place Odd-Position Descending & Even-Position Ascending Sort Without Stdlib',
        prompt:
          'Given an integer array A[0..N-1], sort elements at odd positions (1-based: indices 0, 2, 4...) in descending order and elements at even positions (1-based: indices 1, 3, 5...) in ascending order, strictly in-place (O(1) extra array space) and WITHOUT calling Arrays.sort or Collections.sort.',
        whyAsked:
          'Signature Zoho Round 2 problem checking whether candidates can adapt QuickSort/MergeSort/HeapSort to strided index arithmetic without copying into temporary lists.',
        answerHtml:
          '<p>Adapt QuickSort or HeapSort directly using strided virtual indexing <code>realIdx = start + 2 * k</code> so zero auxiliary arrays are allocated.</p><ul><li><strong>Virtual Stride Mapping:</strong><ul><li>Descending group (0-based even indices <code>0, 2, 4...</code>): length <code>n1 = (N + 1) / 2</code>, virtual element <code>k</code> maps to <code>A[2 * k]</code>.</li><li>Ascending group (0-based odd indices <code>1, 3, 5...</code>): length <code>n2 = N / 2</code>, virtual element <code>k</code> maps to <code>A[2 * k + 1]</code>.</li></ul></li><li><strong>Strided HeapSort (Guaranteed O(N log N) Worst-Case &amp; O(1) Space):</strong> Build a min-heap (for descending output on even indices) and max-heap (for ascending output on odd indices) by simply translating virtual index <code>k</code> to <code>2*k</code> or <code>2*k + 1</code> inside <code>siftDown</code>!</li></ul><pre><code>void siftDownStrided(int[] a, int heapSize, int root, int offset, boolean asc) {\n  while (2 * root + 1 &lt; heapSize) {\n    int child = 2 * root + 1;\n    if (child + 1 &lt; heapSize &amp;&amp; shouldSwap(a[offset + 2*child], a[offset + 2*(child+1)], asc))\n      child++;\n    if (!shouldSwap(a[offset + 2*root], a[offset + 2*child], asc)) break;\n    swap(a, offset + 2*root, offset + 2*child);\n    root = child;\n  }\n}</code></pre><p><strong>Complexity:</strong> <code>O(N log N)</code> worst-case time; strict <code>O(1)</code> auxiliary space.</p>',
        followUp:
          'How do you sort all odd-valued numbers descending and even-valued numbers ascending in-place without knowing their positions beforehand?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Merge Overlapping Intervals & Diagonal/Spiral Matrix Traversal from Scratch',
        prompt:
          'Without using ArrayList, Arrays.sort, or HashMap: (1) given N pairs [start, end], sort and merge overlapping intervals in-place returning the new compacted count; (2) print an R×C rectangular matrix in clockwise spiral order and anti-diagonal zig-zag order.',
        whyAsked:
          'Zoho evaluators inspect clean loop boundary invariants on non-square matrices (1×N, N×1, 3×5) where naive loops duplicate middle rows/columns.',
        answerHtml:
          '<p>Write custom QuickSort/MergeSort for intervals and guard every boundary reversal in rectangular spirals explicitly.</p><ul><li><strong>In-Place Interval Merge:</strong> Implement manual QuickSort on <code>intervals[0..N-1]</code> by <code>start ASC</code>. Keep write pointer <code>w = 0</code>; for <code>i = 1..N-1</code>, if <code>intervals[i][0] &lt;= intervals[w][1]</code>, set <code>intervals[w][1] = max(intervals[w][1], intervals[i][1])</code>; else copy to <code>intervals[++w]</code>. Return <code>w + 1</code>.</li><li><strong>Rectangular Spiral Invariant:</strong> Maintain <code>top = 0, bottom = R - 1, left = 0, right = C - 1</code>. Emit top row, right col, then check <code>if (top &lt;= bottom)</code> before emitting bottom row right-to-left, and check <code>if (left &lt;= right)</code> before emitting left col bottom-to-top!</li><li><strong>Diagonal Zig-Zag:</strong> Iterate diagonal sum <code>d = 0..(R + C - 2)</code>; flip direction by parity <code>d % 2 == 0</code> clamping <code>r</code> in <code>[max(0, d - C + 1), min(R - 1, d)]</code>.</li></ul><p><strong>Complexity:</strong> Interval merge <code>O(N log N)</code> time / <code>O(log N)</code> stack; Spiral/Diagonal <code>O(R * C)</code> time / <code>O(1)</code> extra space.</p>',
        followUp:
          'Given an integer N, generate an N×N matrix filled spirally from 1 to N^2 starting at the center and spiraling outward.',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'First Non-Repeating Character in a Stream Without Built-in HashMap or Queue',
        prompt:
          'Characters arrive one by one in a lowercase stream S of length up to 10^5. After each character arrives, output the first character seen so far that has appeared only once (or "#" if none). Implement strictly using raw arrays / manual doubly linked list nodes — zero HashMap, LinkedHashMap, or ArrayDeque.',
        whyAsked:
          'Tests building a true O(1)-removal LinkedHashSet-equivalent data structure manually from pointers and fixed ASCII tables.',
        answerHtml:
          '<p>Combine a 26-slot frequency/pointer table with a manual Doubly Linked List of single-occurrence candidates.</p><ul><li><strong>Manual Data Structure:</strong> Maintain <code>int freq[26]</code>, <code>Node* nodeRef[26]</code> (pre-allocated pool of 26 <code>Node</code> objects — zero heap churn!), and sentinel <code>head</code> / <code>tail</code> pointers.</li><li><strong>On Arrival of <code>ch</code> (index <code>idx = ch - &apos;a&apos;</code>):</strong><ul><li><code>freq[idx]++</code>.</li><li>If <code>freq[idx] == 1</code>: append <code>nodeRef[idx]</code> right before <code>tail</code> in <strong>O(1)</strong>.</li><li>If <code>freq[idx] == 2</code>: unlink <code>nodeRef[idx]</code> from the doubly linked list in <strong>O(1)</strong> using its <code>prev</code> and <code>next</code> pointers!</li><li>Emit <code>head.next == tail ? &apos;#&apos; : head.next.ch</code>.</li></ul></li></ul><p><strong>Complexity:</strong> Strict <code>O(1)</code> per stream character (<code>O(N)</code> total) and <code>O(1)</code> space (26 nodes).</p>',
        followUp:
          'If the stream contains arbitrary 16-bit Unicode characters instead of a..z, how do you replace the 26-slot array cleanly without built-in HashMap?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Validate Binary Search Tree Using Strict Bounds & Overflow-Safe Inorder',
        prompt:
          'Given the root of a binary tree whose nodes can hold ANY 32-bit signed integer including Integer.MIN_VALUE and Integer.MAX_VALUE, verify if it is a strict BST (left < root < right everywhere). Implement both recursive bound propagation and iterative stack inorder without magic sentinel overflow bugs.',
        whyAsked:
          'Candidates often use Integer.MIN_VALUE as prev sentinel and fail on single-node trees holding Integer.MIN_VALUE.',
        answerHtml:
          '<p>Avoid magic integer sentinels by passing nullable node pointers or 64-bit bounds.</p><ul><li><strong>Recursive Bound Passing (Node-Pointer Bounds):</strong> Pass <code>TreeNode minNode, TreeNode maxNode</code> instead of primitive ints! At each node: reject if <code>(minNode != null &amp;&amp; node.val &lt;= minNode.val) || (maxNode != null &amp;&amp; node.val &gt;= maxNode.val)</code>. Recurse left with <code>(minNode, node)</code> and right with <code>(node, maxNode)</code>. Zero overflow possible!</li><li><strong>Iterative Inorder (Zero Sentinel Bug):</strong> Track <code>TreeNode prev = null</code> while unwinding a manual stack; whenever <code>prev != null &amp;&amp; curr.val &lt;= prev.val</code>, return <code>false</code>, then set <code>prev = curr</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(H)</code> space.</p>',
        followUp:
          'If a valid BST had exactly two nodes swapped by mistake, how do you detect and restore it in O(1) space using Morris Traversal?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Progressive Console App: Railway Ticket Reservation (Confirmed, RAC, Waitlist & Auto-Promotion)',
        prompt:
          'Build an interactive console Railway Reservation System (classic Zoho Round 3, 3+ hours). Support booking tickets with berth preferences (L, M, U), senior/child priority for Lower berths, 63 Confirmed berths, 18 RAC (side-lower split), and 10 Waitlist slots. On cancellation of a Confirmed ticket, automatically promote the head of RAC to the freed Confirmed berth and move the head of Waitlist into RAC.',
        whyAsked:
          'Zoho Round 3 tests multi-hour modular design, state consistency across cascading promotions, and surviving 3–4 live feature additions.',
        answerHtml:
          '<p>Separate <code>Ticket</code>, <code>Passenger</code>, <code>BerthInventory</code>, and <code>BookingManager</code> cleanly so cascading cancellations never leave orphan berth slots.</p><ul><li><strong>Berth &amp; Queue State:</strong> Maintain free-berth pools by type (<code>Queue&lt;Integer&gt; freeLower, freeMid, freeUpper, freeSideLower</code>), plus FIFO queues <code>racQueue</code> and <code>waitlistQueue</code>, and <code>Map&lt;Integer, Ticket&gt; activeTickets</code>.</li><li><strong>Allocation Priority Rule:</strong> Grant Lower berth preferentially to seniors (&gt;= 60) or parents traveling with infants (&lt; 5 yrs, who do not consume a berth!). Fallback gracefully from requested preference -&gt; other available confirmed berth -&gt; RAC -&gt; Waitlist -&gt; Reject.</li><li><strong>Cancellation &amp; Cascade Promotion:</strong><ul><li>If cancelling a <code>WAITLIST</code> ticket: simply remove from <code>waitlistQueue</code>.</li><li>If cancelling an <code>RAC</code> ticket: remove from <code>racQueue</code>, pop head of <code>waitlistQueue</code> into RAC (inheriting that RAC slot!).</li><li>If cancelling a <code>CONFIRMED</code> ticket: return its specific berth number/type back to the free pool; if <code>racQueue</code> is non-empty, pop the head RAC passenger, assign them that newly freed Confirmed berth, then pop the head of <code>waitlistQueue</code> into the vacated RAC slot!</li></ul></li><li><strong>Live Twist Readiness:</strong> Keep ticket status transitions in helper methods so adding partial-passenger PNR cancellation or dynamic chart printing takes 10 minutes.</li></ul><p><strong>Complexity:</strong> <code>O(1)</code> booking and <code>O(1)</code> cascading cancellation (or <code>O(Q)</code> if removing mid-queue WL/RAC ticket in plain arrays).</p>',
        followUp:
          'Live extension twist: How do you modify your data structures to support partial cancellation of 1 passenger out of a 4-passenger family PNR while keeping seat adjacency?',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Hard',
        title: 'Progressive Console App: Taxi Booking (Ola/Uber Clone) with Tie-Breaking & Earnings',
        prompt:
          'Build a console Taxi Booking application with 4+ taxis initialized at point A across a 6-point linear route (A..F, 15km apart, 60 mins travel per segment). Implement bookTaxi(customerId, pickup, drop, pickupTime) assigning the free taxi closest to pickup; on distance ties, pick the taxi with the LOWEST total earnings. Calculate fare (Rs 100 base for first 5km + Rs 10/km thereafter) and print taxi trip logs.',
        whyAsked:
          'One of Zoho&apos;s most famous Round 3 console app prompts — verifying exact availability time math, tie-breaking comparators, and clean extensibility.',
        answerHtml:
          '<p>Model <code>Taxi</code> state cleanly with <code>currentLocation</code>, <code>freeTime</code>, <code>totalEarnings</code>, and <code>List&lt;Trip&gt; trips</code>.</p><ul><li><strong>Eligibility &amp; Distance Math:</strong> A taxi at <code>taxi.currentLocation</code> becoming free at <code>taxi.freeTime</code> can serve a booking at <code>pickup</code> at <code>pickupTime</code> iff:<br><code>taxi.freeTime + Math.abs(taxi.currentLocation - pickup) * 60 &lt;= pickupTime</code>? Wait — carefully check problem convention! In Zoho&apos;s classic spec, either taxi must already be free at <code>pickupTime</code> AND distance <code>|curr - pickup|</code> is minimal (some variants require reaching by <code>pickupTime</code>: <code>freeTime + travelToPickup &lt;= pickupTime</code>, while simpler variants assume <code>freeTime &lt;= pickupTime</code> and charge/move from <code>curr</code> to <code>pickup</code>; clarify and document explicitly!).</li><li><strong>Selection Comparator:</strong> Filter eligible taxis, pick minimum <code>Math.abs(taxi.location - pickup)</code>, break ties by <code>taxi.totalEarnings ASC</code>, then <code>taxi.id ASC</code>.</li><li><strong>Fare &amp; State Update:</strong> Distance <code>km = Math.abs(drop - pickup) * 15</code>; <code>fare = 100 + Math.max(0, km - 5) * 10</code>; update <code>taxi.freeTime = pickupTime + Math.abs(drop - pickup) * 60</code>, <code>taxi.location = drop</code>, <code>taxi.totalEarnings += fare</code>.</li></ul><p><strong>Complexity:</strong> <code>O(T)</code> per booking across <code>T</code> taxis (or <code>O(log T)</code> with indexed buckets per point).</p>',
        followUp:
          'Live extension twist: Add customer cancellation with a 50-rupee penalty if cancelled within 15 minutes of pickup, and support ride-sharing along overlapping segments.',
      },
      {
        topic: 'Machine Coding & LLD',
        difficulty: 'Medium-Hard',
        title: 'Progressive Console App: IT Asset Management / Task Manager with Live Extensions',
        prompt:
          'Design a menu-driven console IT Asset & Task Management application tracking employees, hardware assets (laptops, monitors with serials/warranty), assignments, maintenance history, and role-based reports (most-repaired vendor, assets expiring within K days). Structure your code so live Round 3 twists (e.g., transfer history audit, software license seats) slot in cleanly.',
        whyAsked:
          'Zoho Round 3 frequently introduces new console apps mid-year; interviewers watch how cleanly you structure repositories, entities, and CLI menus for rapid iterative change.',
        answerHtml:
          '<p>Apply strict separation between CLI I/O, Domain Services, and In-Memory Repositories so business rules never mix with <code>Scanner</code> reads.</p><ul><li><strong>Entity &amp; Audit Modeling:</strong> Separate <code>Asset</code> (static identity + current status <code>AVAILABLE/ASSIGNED/REPAIR</code>) from append-only <code>AllocationEvent</code> / <code>MaintenanceRecord</code> logs. Keeping history immutable makes reporting ("assets assigned to employee X in Q1") trivial!</li><li><strong>Clean CLI Command Dispatcher:</strong> Map menu choices to small handler methods with explicit input validation loops so malformed dates or duplicate serial numbers never crash the console app.</li><li><strong>Extensibility for Live Twists:</strong> Maintain secondary lookup maps (e.g., <code>byVendor</code>, <code>byEmployee</code>) updated via repository methods so adding "top vendor by repair cost" requires adding one query method rather than rewriting core storage.</li></ul>',
        followUp:
          'How would you add undo/rollback for the last asset transfer command and persist state cleanly to a flat CSV/JSON file on exit?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'C/Java Output Tracing: Pointer Decay, Post-Increment Precedence & Static Recursion',
        prompt:
          'Trace exact outputs and Undefined Behavior risks for classic Zoho Round 1 snippets: (1) static int x = 5 inside a recursive C function printing before and after recursive call; (2) 2D array pointer expression *(*(a + 1) + 2) vs *(&a + 1) - a; (3) post-increment inside conditional short-circuit (a++ && ++b || c++).',
        whyAsked:
          'Zoho Round 1 is a manual fill-in-the-blank exam (no compiler!) where pointer arithmetic and static lifetime traps filter 80%+ of applicants.',
        answerHtml:
          '<p>Trace memory addresses, sequence points, and storage duration methodically without guessing.</p><ul><li><strong>Static Local Variable in Recursion:</strong> A <code>static</code> local variable shares ONE memory slot across all stack frames! If <code>f()</code> decrements <code>static int x = 3</code> before recursing (<code>if (--x) f(); printf(&quot;%d&quot;, x);</code>), by the time recursion unwinds, <code>x</code> is ALREADY <code>0</code> — every unwinding frame prints <code>0</code>, NOT <code>1, 2, 3</code>!</li><li><strong>Pointer Decay Arithmetic:</strong> Given <code>int a[3][4]</code>: <code>a</code> decays to <code>int (*)[4]</code>, so <code>a + 1</code> jumps <code>4 * sizeof(int)</code> bytes to row 1; <code>*(a + 1)</code> decays to <code>int *</code> pointing to <code>a[1][0]</code>; adding <code>+ 2</code> yields <code>a[1][2]</code>. Meanwhile <code>&amp;a</code> has type <code>int (*)[3][4]</code>, so <code>*(&amp;a + 1) - (int*)a</code> equals total elements (<code>12</code>) if cast, or type-pointer arithmetic difference.</li><li><strong>Short-Circuit Guard:</strong> In <code>a++ &amp;&amp; ++b || c++</code>, <code>&amp;&amp;</code> binds tighter than <code>||</code>, and left-to-right evaluation stops evaluating right-hand operands whenever the outcome is already determined (<code>0 &amp;&amp; ...</code> skips <code>++b</code>; <code>1 || ...</code> skips <code>c++</code>!).</li></ul>',
        followUp:
          'Why is printf("%d %d", i++, ++i) Undefined Behavior in C, whereas in Java left-to-right operand evaluation is strictly specified?',
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Classic Zoho Analytical Puzzles: 25 Horses, 3 Bulbs, 45-Min Ropes & Poisoned Wine',
        prompt:
          'Solve concisely with exact proofs: (1) Minimum races to find top 3 fastest among 25 horses on a 5-lane track (no stopwatch); (2) Identify which of 3 switches outside a closed room controls which of 3 bulbs inside (1 room entry allowed); (3) Measure 45 minutes using two uneven 60-minute ropes; (4) Find 1 poisoned bottle among 1000 wines in 1 round using minimum testers.',
        whyAsked:
          'Zoho Technical HR rounds routinely test calm analytical reasoning under puzzle constraints.',
        answerHtml:
          '<p>State the exact invariant/information-theoretic trick behind each puzzle clearly.</p><ul><li><strong>25 Horses (5 Lanes) -&gt; 7 Races:</strong> Run 5 heats of 5 horses (5 races). Race the 5 heat winners (6th race) to crown 1st overall (say <code>A1</code>). Only 5 candidates can still be 2nd or 3rd: <code>A2, A3</code> (from <code>A1</code>&apos;s heat), <code>B1, B2</code> (2nd heat winner &amp; runner-up), and <code>C1</code> (3rd heat winner). Race those 5 in the 7th race!</li><li><strong>3 Switches, 3 Bulbs -&gt; Physical Thermal State:</strong> Turn Switch 1 ON for 5 minutes, then turn it OFF. Turn Switch 2 ON and enter immediately. Lit bulb = Switch 2; unlit + warm bulb = Switch 1; unlit + cold bulb = Switch 3.</li><li><strong>45 Minutes with Two 60-Min Uneven Ropes:</strong> Light Rope A at BOTH ends and Rope B at ONE end at <code>t = 0</code>. Rope A finishes in 30 mins; immediately light the other end of Rope B, which burns its remaining 30 mins in 15 mins -&gt; <code>30 + 15 = 45</code> mins!</li><li><strong>1000 Wines -&gt; 10 Testers (Binary Encoding):</strong> Label bottles <code>1..1000</code> in 10-bit binary (<code>2^10 = 1024 &gt;= 1000</code>). Tester <code>k</code> drinks from every bottle whose bit <code>k</code> is 1. The pattern of affected testers reconstructs the exact binary ID of the poisoned bottle in 1 round.</li></ul>',
        followUp:
          'How many races are needed for 25 horses if you need the top 3 AND the track has 5 lanes, vs if there are 25 horses and you want top 3 with a 6-lane track?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Build Dynamic StringBuilder & KMP Pattern Matching from Zero Dependencies',
        prompt:
          'Implement an amortized O(1)-append DynamicCharBuffer (like StringBuilder) and an O(N + M) substring search (KMP) in pure array code without using String.indexOf, StringBuilder, or ArrayList.',
        whyAsked:
          'Reinforces Zoho&apos;s zero-stdlib rule while testing amortized doubling math and prefix-function LPS construction.',
        answerHtml:
          '<p>Pair geometric capacity doubling with the KMP Longest Proper Prefix-Suffix (LPS) failure array.</p><ul><li><strong>Geometric Doubling Buffer:</strong> Allocate <code>char[] buf</code> starting at capacity 16; when full, allocate <code>newCap = cap * 2</code> and manually copy characters. Across <code>N</code> appends, total copy work sums <code>16 + 32 + ... + N &lt; 2N</code> -&gt; <code>O(1)</code> amortized per append!</li><li><strong>KMP Search:</strong> Precompute <code>lps[0..M-1]</code> where <code>lps[i]</code> is the length of the longest proper prefix of <code>pat[0..i]</code> that is also a suffix. On mismatch at <code>pat[j]</code> while scanning <code>text[i]</code>, fall back via <code>j = lps[j - 1]</code> without ever moving <code>i</code> backward!</li></ul><p><strong>Complexity:</strong> <code>O(N + M)</code> KMP search time; <code>O(M)</code> space for <code>lps</code>.</p>',
        followUp:
          'Why is increasing capacity by a fixed constant (+100 chars) O(N^2) instead of O(N) over N appends?',
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Defending Round 3 Console Architecture & Iterative Refactoring Ownership',
        prompt:
          'In Zoho Technical HR, reviewers inspect your Round 3 console app line-by-line and ask why you chose specific classes/arrays, what breaks if input volume scales 100x, and how you refactored when a live twist clashed with your initial schema.',
        whyAsked:
          'Zoho values engineers who write clean self-contained code without framework crutches and stay calm across 3–4 hours of live extensions.',
        answerHtml:
          '<p>Treat the Technical HR review as a collaborative engineering debrief rather than a defensive exam.</p><ul><li><strong>Own Imperfections Candidly:</strong> Acknowledge any shortcut taken for speed during the 3-hour sprint (e.g., linear scan over taxi list) and immediately state the exact index structure (per-location priority queue) that brings it to <code>O(log T)</code>.</li><li><strong>Highlight Modularity Wins:</strong> Point out where separating validation, state mutation, and display formatting allowed you to add Round 3 twists cleanly without breaking earlier features.</li></ul>',
        followUp:
          'Why do you prefer building core systems from fundamentals vs pulling in heavy third-party abstractions?',
      },
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Software Developer (Zoho CRM Core)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Full-day 4-round Zoho campus marathon: tricky no-compiler C/aptitude Round 1, 2.5-hour no-stdlib DSA Round 2, 3.5-hour progressive Railway Reservation console app in Round 3, and Technical HR with puzzles.',
        rounds: [
          {
            name: 'Round 1 — Written Aptitude & C Output Tracing',
            duration: '60 mins',
            summary:
              '20 fill-in-the-blank quant/logical questions plus 15 C pointer/static-recursion output snippets (no multiple choice!).',
            actualQuestions: [
              'Static local variable inside recursive C function unwinding',
              '2D array pointer decay and short-circuit ++/-- precedence',
            ],
          },
          {
            name: 'Round 2 — Manual DSA Coding (Zero Stdlib)',
            duration: '150 mins',
            summary:
              '5 progressive problems solved one-on-one in C/Java without Arrays.sort, HashMap, or String.split. Evaluator tested edge cases live after each problem.',
            actualQuestions: [
              'Run-length string expansion a1b10 handling 0 counts',
              'Sort odd positions descending and even positions ascending in-place',
              'First non-repeating character in stream using manual doubly linked list',
              'Rectangular spiral matrix traversal',
            ],
          },
          {
            name: 'Round 3 — Progressive Console App (Railway Reservation)',
            duration: '210 mins',
            summary:
              'Built full menu-driven Railway Ticket Booking system with 63 CNF, 18 RAC, 10 WL slots, senior lower-berth priority, and cascading RAC/WL promotions. Survived 2 live twists.',
            actualQuestions: [
              'Implement Railway Reservation with CNF/RAC/WL and auto-promotion on cancellation',
              'Live twist 1: Add infant tracking (no berth consumed, parent gets lower berth priority)',
              'Live twist 2: Support partial passenger cancellation inside a multi-passenger PNR',
            ],
          },
          {
            name: 'Round 4 — Technical HR & Puzzles',
            duration: '45 mins',
            summary:
              'Reviewed Round 3 design decisions, solved 25 horses & 3 bulbs puzzles, and discussed long-term engineering growth.',
            actualQuestions: [
              '25 horses 5 lanes minimum races for top 3',
              '3 switches 3 bulbs in closed room',
              'How would you persist your Railway app state safely across crashes?',
            ],
          },
        ],
        takeaways: [
          'Train explicitly WITHOUT stdlib helpers (write your own QuickSort/HeapSort, linked lists, and string parsers) — Round 2 disqualifies anyone reaching for Collections.sort.',
          'In Round 3, invest the first 15 minutes designing clean POJOs and helper methods; Zoho evaluators ALWAYS drop 2–3 live twists onto your console app.',
          'Round 1 has no negative-marking MCQ guessing — practice manual C pointer tracing and quant fill-in-the-blanks.',
        ],
      },
      {
        trackLabel: 'Off-Campus Pool Drive (Zoho Desk)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Off-campus pool drive following the classic Zoho multi-round format with Taxi Booking console app in Round 3 and string/matrix algorithms in Round 2.',
        rounds: [
          {
            name: 'Round 1 — Written Screening',
            duration: '60 mins',
            summary:
              'Quantitative puzzles + Java/C loop and recursion tracing.',
            actualQuestions: [
              'Time/work and ratio fill-in-the-blanks',
              'Recursive string-reversal pointer output',
            ],
          },
          {
            name: 'Round 2 — DSA Without Collections',
            duration: '120 mins',
            summary:
              'Solved 4 problems cleanly using raw arrays and custom node classes.',
            actualQuestions: [
              'Merge overlapping intervals without Arrays.sort',
              'Validate BST handling Integer.MIN_VALUE and Integer.MAX_VALUE safely',
              'KMP substring search without String.indexOf',
            ],
          },
          {
            name: 'Round 3 — Console App (Taxi Booking)',
            duration: '180 mins',
            summary:
              'Implemented Ola/Uber console clone with distance + lowest-earnings tie-breaking and dynamic trip history printing.',
            actualQuestions: [
              'Design Taxi Booking across points A..F with nearest + lowest-earnings tie breaker',
              'Live twist: add cancellation penalty and print per-taxi earnings summary',
            ],
          },
        ],
        takeaways: [
          'Read Taxi Booking / Railway Booking fare and tie-breaking rules carefully — Zoho evaluators verify exact rupee/time outputs on sample bookings.',
          'Keep console display logic completely separate from booking state mutations.',
          'Always test Integer.MIN_VALUE / empty string / single-element edge cases before calling the evaluator over.',
        ],
      },
      {
        trackLabel: 'On-Campus Software Developer Drive',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared Round 1 and Round 2 cleanly, built basic Railway Booking in Round 3 using parallel primitive arrays, but could not cleanly support cascading PNR partial-cancellation twist without corrupting berth counters.',
        rounds: [
          {
            name: 'Round 1 — Written Aptitude & C Output Tracing',
            duration: '60 mins',
            summary:
              'Cleared quant fill-in-the-blanks and static/pointer recursion output questions without a compiler.',
            actualQuestions: [
              'Static local variable inside recursive C unwinding',
              '2D pointer arithmetic output tracing',
            ],
          },
          {
            name: 'Round 2 — Manual DSA Coding (Zero Stdlib)',
            duration: '150 mins',
            summary:
              'Solved 4 out of 5 manual DSA problems including diagonal matrix and string expansion cleanly.',
            actualQuestions: [
              'String expansion a1b10',
              'Diagonal zig-zag matrix traversal',
            ],
          },
          {
            name: 'Round 3 — Progressive Console App (Elimination)',
            duration: '200 mins',
            summary:
              'Stored passengers across disconnected parallel arrays (names[], ages[], berths[]) instead of Ticket/Passenger objects. When the evaluator added PNR partial cancellation + RAC promotion, indices drifted out of sync.',
            actualQuestions: [
              'Build Railway Ticket Reservation with CNF/RAC/WL',
              'Live extension: Cancel single passenger from multi-passenger PNR and promote RAC',
            ],
          },
        ],
        takeaways: [
          'Never use parallel primitive arrays in Zoho Round 3 — model proper objects (Passenger, Ticket, Berth) with clear IDs.',
          'Test cascading state updates (Cancel CNF -> Promote RAC -> Promote WL) immediately after writing them.',
          'Leave clean hooks for adding attributes to Ticket/Booking without refactoring 200 lines of Scanner boilerplate.',
        ],
      },
    ],
  },

  'epam-systems': {
    qa: [
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Abstract Class vs Interface (Java 8+): Diamond Conflict Resolution & State Semantics',
        prompt:
          'In Java 8+, interfaces support default, static, and private methods. Explain when an Abstract Class is still strictly irreplaceable over an Interface, how the compiler resolves diamond conflicts when two interfaces define identical default methods, and why interface variables are implicitly public static final.',
        whyAsked:
          'EPAM Java rounds go straight past textbook lists into Java 8+ diamond disambiguation, constructor chains, and memory state constraints.',
        answerHtml:
          '<p>Even with <code>default</code> and <code>static</code> methods, interfaces cannot hold mutable per-instance state or constructors.</p><ul><li><strong>When Abstract Class Wins:</strong><ul><li>Shared mutable instance fields (e.g., <code>protected final ConnectionPool pool</code>) and constructor initialization chains (<code>super(...)</code>).</li><li>Non-public / <code>protected</code> helper contracts restricted to subclasses, or overriding <code>Object</code> methods like <code>equals</code>/<code>hashCode</code>/<code>toString</code> (interfaces are forbidden from providing <code>default</code> implementations of <code>java.lang.Object</code> methods!).</li></ul></li><li><strong>Diamond Resolution Rules (3 Precedence Laws):</strong><ol><li><strong>Class Always Wins:</strong> A superclass method overrides any interface <code>default</code> method.</li><li><strong>Sub-interface Wins:</strong> If Interface B extends Interface A and overrides the default method, B wins.</li><li><strong>Explicit Disambiguation Required:</strong> If two unrelated interfaces <code>A</code> and <code>B</code> define the same default method, compilation fails unless the implementing class overrides it and delegates explicitly via <code>A.super.foo()</code>.</li></ol></li><li><strong>Interface Static Methods:</strong> Are NOT inherited by implementing classes (must be invoked via <code>InterfaceName.method()</code>), avoiding accidental shadowing collisions.</li></ul>',
        followUp:
          'Why does Java explicitly forbid an interface default method from overriding Object.equals or Object.hashCode?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Hard',
        title: 'HashMap Collision Resolution, Treeification & Fail-Fast vs Fail-Safe Iterators',
        prompt:
          'Explain how Java HashMap handles collisions and Java 8 Red-Black tree conversion, then contrast Fail-Fast iterators (ArrayList, HashMap) vs Fail-Safe / Weakly Consistent iterators (ConcurrentHashMap, CopyOnWriteArrayList). How does ConcurrentHashMap achieve thread safety in Java 8 without segment-level locking?',
        whyAsked:
          'A guaranteed EPAM Round 2/4 Core Java deep dive separating candidates who know modCount and CAS bucket locking from vague "it is synchronized" answers.',
        answerHtml:
          '<p>Connect collection concurrency guarantees directly to their internal structural invariants.</p><ul><li><strong>Fail-Fast (<code>modCount</code>):</strong> Standard collections maintain an integer <code>modCount</code> incremented on every structural change (add/remove/resize). The iterator caches <code>expectedModCount</code> at creation and throws <code>ConcurrentModificationException</code> on mismatch — except when mutating via <code>iterator.remove()</code>!</li><li><strong>Fail-Safe / Snapshot (<code>CopyOnWriteArrayList</code>):</strong> Mutating methods clone the underlying array under a lock, leaving active iterators traversing the immutable old snapshot (great for rare-write listener lists, disastrous for frequent writes).</li><li><strong>Java 8 <code>ConcurrentHashMap</code> (Weakly Consistent):</strong> Dropped Java 7&apos;s fixed 16 <code>Segment</code> locks in favor of <strong>CAS (Compare-And-Swap)</strong> for inserting into an empty bucket head, and per-bucket-head <code>synchronized (firstNode)</code> locking only on collision! Reads (<code>get()</code>) are completely lock-free using <code>volatile</code> node fields; iterators reflect updates made before/possibly during traversal without throwing CME.</li></ul>',
        followUp:
          'Why does ConcurrentHashMap forbid null keys and null values whereas HashMap permits them?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'ArrayList vs LinkedList CPU Cache Locality & final / finally / finalize Reality',
        prompt:
          'Even though LinkedList has O(1) middle-node deletion once you hold the node, why does ArrayList routinely beat LinkedList even for insertions/deletions in modern benchmarks? Also contrast final, finally, and why finalize() was deprecated in Java 9 and removed/marked for removal.',
        whyAsked:
          'EPAM tests modern JVM systems intuition (CPU L1/L2 cache lines and Cleaner vs finalize) rather than obsolete textbook claims.',
        answerHtml:
          '<p>Big-O asymptotic notation ignores pointer chasing, heap allocation pressure, and CPU cache-line prefetching.</p><ul><li><strong><code>ArrayList</code> vs <code>LinkedList</code> Cache Reality:</strong> <code>ArrayList</code> stores object references contiguously in a single array (4 bytes per compressed OOPS pointer), giving sequential L1/L2 cache prefetching; <code>System.arraycopy</code> moves contiguous blocks in SIMD-accelerated native memory. <code>LinkedList</code> allocates a separate ~24-byte <code>Node(item, prev, next)</code> heap object per element, scattering pointers across RAM (cache misses on every hop) and inflating GC pressure.</li><li><strong><code>final</code> / <code>finally</code> / <code>finalize</code>:</strong><ul><li><code>final</code>: prevents variable reassignment (reference only!), method overriding, or class inheritance.</li><li><code>finally</code>: executes cleanup code regardless of exception (skipped only on <code>System.exit()</code>, JVM crash, or infinite loop/daemon death).</li><li><code>finalize()</code>: deprecated in Java 9 because it runs unpredictably on a single low-priority finalizer thread, can resurrect dead objects, stalls GC reclamation across two cycles, and opens security vulnerabilities. Replace with <code>AutoCloseable</code> + try-with-resources (or <code>java.lang.ref.Cleaner</code>).</li></ul></li></ul>',
        followUp:
          'How does ArrayList growth factor (1.5x via oldCap + (oldCap >> 1)) compare to Vector (2x), and why does 1.5x allow better memory reuse?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'volatile vs AtomicInteger, Checked vs Unchecked Exceptions & Suppressed Exceptions',
        prompt:
          'Explain why volatile int count++ fails under 10 threads while AtomicInteger succeeds using hardware CAS. Also explain Java Checked vs Unchecked exception design philosophy and what happens if BOTH the try block AND close() throw exceptions inside try-with-resources.',
        whyAsked:
          'Probes concurrency atomicity and clean exception-handling semantics essential for EPAM enterprise Java client projects.',
        answerHtml:
          '<p>Distinguish memory visibility from atomic read-modify-write and understand try-with-resources exception preservation.</p><ul><li><strong><code>volatile</code> vs <code>AtomicInteger</code>:</strong> <code>count++</code> compiles to 3 distinct instructions (read, add 1, write). Two threads both read <code>5</code> and both write <code>6</code>, losing an increment even with <code>volatile</code>. <code>AtomicInteger.incrementAndGet()</code> loops using CPU <strong>Compare-And-Swap (CAS)</strong> (<code>Unsafe.compareAndSwapInt</code> / <code>VarHandle</code>) until the expected value still matches. Under extreme contention, <code>LongAdder</code> stripes counters across cells to beat single-word CAS retries.</li><li><strong>Checked vs Unchecked Exceptions:</strong> Checked (<code>IOException</code>, <code>SQLException</code>) represent recoverable external boundary failures callers must explicitly handle or propagate; Unchecked (<code>RuntimeException</code>) represent programming bugs or invariant violations (<code>IllegalArgumentException</code>, <code>NullPointerException</code>).</li><li><strong>Try-With-Resources Suppression:</strong> Unlike legacy <code>try-finally</code> (where an exception in <code>finally.close()</code> silently overwrites and hides the primary exception from <code>try</code>!), try-with-resources throws the primary <code>try</code> exception and attaches the <code>close()</code> exception via <code>primaryEx.addSuppressed(closeEx)</code>!</li></ul>',
        followUp:
          'What is the ABA problem in lock-free CAS programming, and how does AtomicStampedReference solve it?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'In-Place Duplicate Detection via Index Negation & Two-Sum Variants',
        prompt:
          'Given an integer array nums of length N where every element satisfies 1 <= nums[i] <= N, find ALL elements that appear twice in strictly O(N) time and O(1) extra space. Explain how to extend Two-Sum when input is sorted vs unsorted vs streaming.',
        whyAsked:
          'Classic EPAM Round 2 Java-only coding question checking sign-flip cyclic indexing and careful bounds checking.',
        answerHtml:
          '<p>Use the input array itself as a visited bitset via sign negation when values lie strictly within <code>[1..N]</code>.</p><ul><li><strong>Index-Negation Algorithm:</strong> For each element <code>x = Math.abs(nums[i])</code>, map to index <code>idx = x - 1</code>. If <code>nums[idx] &lt; 0</code>, we have visited <code>x</code> before — add <code>x</code> to result (and avoid emitting a third time if elements can appear &gt;2 times by flipping/adding <code>+N</code> or checking carefully!). Otherwise negate <code>nums[idx] = -nums[idx]</code>.</li><li><strong>Restoration &amp; Immutability Caveat:</strong> Always restore absolute values in a final pass if caller forbids mutating the input array; if array is strictly read-only and <code>1..N-1</code> with 1 duplicate, use Floyd Cycle Detection instead!</li><li><strong>Two-Sum Tradeoffs:</strong> Unsorted -&gt; single-pass <code>HashMap&lt;Integer, Integer&gt;</code> in <code>O(N)</code> time/space; Sorted -&gt; two pointers in <code>O(N)</code> time / <code>O(1)</code> space.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(1)</code> auxiliary space.</p>',
        followUp:
          'If elements in [1..N] can appear 3 or 4 times, why does simple sign-negation print duplicates multiple times, and how does adding N (modulo N) fix it?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Spiral Matrix Traversal & In-Place 90-Degree Matrix Rotation in Java',
        prompt:
          'Implement two clean Java methods: (1) return all elements of an M×N matrix in clockwise spiral order handling 1×N and M×1 edge shapes; (2) rotate an N×N matrix 90 degrees clockwise in-place (and explain how to rotate 90 degrees counter-clockwise without extra matrix allocation).',
        whyAsked:
          'EPAM R2 Java coding screens rely on clean boundary control without IndexOutOfBoundsException.',
        answerHtml:
          '<p>Maintain shrinking boundaries with explicit guard checks on reverse passes for spiral traversal, and decompose rotation into transpose + mirror.</p><ul><li><strong>Spiral Matrix Boundaries:</strong> Keep <code>top = 0, bottom = m - 1, left = 0, right = n - 1</code>. Emit top row (<code>left..right</code>, <code>top++</code>) and right col (<code>top..bottom</code>, <code>right--</code>). Then <strong>guard</strong> <code>if (top &lt;= bottom)</code> before emitting bottom row, and <code>if (left &lt;= right)</code> before emitting left col! Without those two guards, a <code>1×5</code> or <code>3×1</code> matrix prints elements twice.</li><li><strong>Clockwise vs Counter-Clockwise 90° Rotation:</strong><ul><li>Clockwise: Transpose (<code>j &gt; i</code>) -&gt; Reverse each row.</li><li>Counter-Clockwise: Transpose (<code>j &gt; i</code>) -&gt; Reverse each column (or Reverse each row first -&gt; Transpose).</li></ul></li></ul><p><strong>Complexity:</strong> <code>O(M * N)</code> time and <code>O(1)</code> auxiliary space (excluding output list).</p>',
        followUp:
          'How do you rotate an N×N matrix in-place by 90 degrees using single-cycle 4-way corner swaps instead of two passes?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Longest Substring Without Repeating Characters (Last-Seen Jump Optimization)',
        prompt:
          'Given a string S of length up to 10^5, find the length of the longest substring with all unique characters. Optimize the sliding window so the left pointer jumps directly in O(1) instead of creeping step-by-step.',
        whyAsked:
          'Tests subtle pointer-monotonicity bugs when jumping left directly (moving left backward!).',
        answerHtml:
          '<p>Store each character&apos;s most recent index in an array/map, and enforce monotonic <code>left</code> movement.</p><ul><li><strong>Last-Seen Jump Bug to Avoid:</strong> Suppose <code>S = &quot;abba&quot;</code>. At <code>i = 2 (&apos;b&apos;)</code>, <code>left</code> jumps to <code>lastSeen[&apos;b&apos;] + 1 = 2</code>. At <code>i = 3 (&apos;a&apos;)</code>, <code>lastSeen[&apos;a&apos;]</code> is <code>0</code>! Naive <code>left = lastSeen[&apos;a&apos;] + 1 = 1</code> would move <code>left</code> <strong>backward</strong> into the duplicate <code>&apos;b&apos;</code>s!</li><li><strong>Correct Invariant:</strong> Always clamp: <code>left = Math.max(left, lastSeen[c] + 1)</code>!</li></ul><pre><code>int[] lastSeen = new int[128];\nArrays.fill(lastSeen, -1);\nint left = 0, best = 0;\nfor (int right = 0; right &lt; s.length(); right++) {\n  char c = s.charAt(right);\n  left = Math.max(left, lastSeen[c] + 1);\n  lastSeen[c] = right;\n  best = Math.max(best, right - left + 1);\n}</code></pre><p><strong>Complexity:</strong> Single-pass <code>O(N)</code> time and <code>O(Sigma)</code> space.</p>',
        followUp:
          'How would you print the actual lexicographically smallest longest substring if multiple substrings tie for maximum length?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Thread-Safe LRU Cache Implementation in Pure Java (No LinkedHashMap Shortcut)',
        prompt:
          'Implement an O(1) LRU Cache with capacity cap supporting get(key) and put(key, value) from scratch using HashMap + custom Doubly Linked List (explicitly forbidden from extending LinkedHashMap). Then explain how to make it thread-safe and why read-heavy LRU locks differently from plain HashMap.',
        whyAsked:
          'A staple EPAM Round 4 live coding test checking pointer manipulation hygiene and concurrency awareness.',
        answerHtml:
          '<p>Sentinel dummy <code>head</code> and <code>tail</code> nodes eliminate every null-pointer branch on edge insertions and tail evictions.</p><ul><li><strong>Doubly Linked List + HashMap:</strong> Keep <code>Map&lt;Integer, Node&gt; map</code>. On <code>get(k)</code>: if absent return <code>-1</code>; else unlink node and attach right after <code>head</code>. On <code>put(k, v)</code>: if key exists, update value and move to front; else if <code>map.size() == cap</code>, remove <code>tail.prev</code> from both list and map, then insert new node after <code>head</code>!</li><li><strong>Thread-Safety Nuance:</strong> Note that even <code>get(k)</code> mutates linked-list pointers (moving accessed node to MRU head)! Therefore a <code>ReadWriteLock</code> does NOT allow concurrent <code>get()</code> calls without corrupting list links unless you use a coarse <code>ReentrantLock</code>, a lock-free access ring buffer (Caffeine/Window-TinyLFU pattern), or sharded LRU partitions.</li></ul><p><strong>Complexity:</strong> <code>O(1)</code> time for both <code>get</code> and <code>put</code>; <code>O(cap)</code> space.</p>',
        followUp:
          'How does Java LinkedHashMap.removeEldestEntry work internally, and how would you add per-key TTL expiration to this LRU Cache?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Number of Islands via Iterative BFS vs Recursive DFS Stack Limits',
        prompt:
          'Given an M×N grid of "1" (land) and "0" (water), count the number of connected islands (4-directional). Explain why recursive DFS fails with StackOverflowError on a 1000×1000 snake grid in Java and implement iterative BFS/DSU safely.',
        whyAsked:
          'EPAM interviewers push beyond textbook DFS into real JVM stack frame limits (~10k depth) and visited-marking timing bugs.',
        answerHtml:
          '<p>Mark cells visited <strong>when enqueuing</strong> (not when dequeuing!) to prevent exponential duplicate queue pushes.</p><ul><li><strong>Why Enqueue-Time Marking Is Critical:</strong> If you mark <code>grid[r][c] = &apos;0&apos;</code> only after polling from the BFS queue, diagonal neighbors push the same shared cell twice, cascading into <code>O(2^N)</code> duplicate entries and OutOfMemoryError!</li><li><strong>StackOverflow Avoidance:</strong> On a <code>1000×1000</code> grid snaking back and forth, recursion reaches depth <code>10^6</code>, overflowing default 1MB JVM thread stacks. Iterative BFS with <code>ArrayDeque&lt;int[]&gt;</code> (or packed <code>int idx = r * cols + c</code> primitives to cut GC!) runs safely on the heap.</li></ul><p><strong>Complexity:</strong> <code>O(M * N)</code> time; <code>O(min(M, N))</code> queue space for BFS vs <code>O(M * N)</code> worst-case DFS stack.</p>',
        followUp:
          'How do you answer "Number of Islands II" dynamically as land cells are added one by one in O(log*(MN)) per update?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Coin Change (Minimum Coins vs Distinct Combinations) DP Loop-Order Trap',
        prompt:
          'Solve both Coin Change problems for coins[] and target amount A: (1) minimum number of coins summing to A (or -1), and (2) total number of distinct COMBINATIONS summing to A. Explain why swapping the two nested for-loops changes combinations into permutations!',
        whyAsked:
          'One of the easiest DP bugs to commit live in EPAM interviews — testing deep intuition on DP state ordering.',
        answerHtml:
          '<p>Loop order in unbounded knapsack dictates whether coin order matters.</p><ul><li><strong>Minimum Coins (Order Independent):</strong> Initialize <code>dp[0] = 0</code> and <code>dp[1..A] = A + 1</code> (avoid <code>Integer.MAX_VALUE</code> so <code>+ 1</code> never overflows!). Transition: <code>dp[x] = min(dp[x], 1 + dp[x - coin])</code>. Loop order does not affect min-count.</li><li><strong>Distinct Combinations vs Permutations:</strong><ul><li><code>for (int coin : coins) for (int x = coin; x &lt;= A; x++) dp[x] += dp[x - coin];</code> -&gt; Counts <strong>Combinations</strong> (<code>{1, 2}</code> counted once), because coin 1 is completely processed before coin 2 ever enters!</li><li><code>for (int x = 1; x &lt;= A; x++) for (int coin : coins) ...</code> -&gt; Counts <strong>Permutations</strong> (<code>1+2</code> and <code>2+1</code> counted separately), because every step can append any coin in arbitrary order.</li></ul></li></ul><p><strong>Complexity:</strong> <code>O(C * A)</code> time and <code>O(A)</code> space.</p>',
        followUp:
          'How do you adapt the combination loop if each coin can be used AT MOST ONCE (0/1 Knapsack)?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Floyd Cycle Detection: Mathematical Proof of Entry Node & Loop Removal',
        prompt:
          'Detect whether a singly linked list has a cycle in O(1) space, prove mathematically why resetting slow to head and stepping both pointers by 1 finds the exact cycle entry node, and safely unlink the cycle.',
        whyAsked:
          'EPAM Round 4 interviewers ask candidates to prove WHY Floyd&apos;s phase-2 works rather than memorizing the two-loop recipe.',
        answerHtml:
          '<p>Let <code>L</code> be distance from head to cycle entry, <code>C</code> be cycle length, and <code>x</code> be distance from cycle entry to first collision point.</p><ul><li><strong>Algebraic Proof:</strong> At collision, slow traveled <code>L + x</code> and fast traveled <code>L + x + k*C</code> (some integer <code>k &gt;= 1</code>). Since fast moves at 2× speed:<br><code>2(L + x) = L + x + k*C  =&gt;  L + x = k*C  =&gt;  L = (k - 1)*C + (C - x)</code>.</li><li><strong>Consequence:</strong> Walking <code>L</code> steps from <code>head</code> reaches the cycle entry at the exact same moment walking <code>L</code> steps from the collision point finishes <code>(k - 1)</code> full loops plus the remaining <code>(C - x)</code> arc back to the cycle entry!</li><li><strong>Removing the Cycle Safely:</strong> Stop one step before the entry node on the loop pointer (or handle the edge case where <code>L == 0</code>, i.e., tail points directly to <code>head</code>!) so <code>prev.next = null</code> breaks the cycle cleanly.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and strict <code>O(1)</code> space.</p>',
        followUp:
          'What happens to the fast-pointer meeting guarantee if fast moves 3 steps at a time instead of 2?',
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Engineering Quality, SOLID Principles & Constructive Group Discussion Leadership',
        prompt:
          'EPAM includes both a Group Discussion (R3) and engineering quality probes in R4/R5. How do you demonstrate structured technical communication in a GD without talking over peers, and how do you justify writing unit tests (JUnit/Mockito) and SOLID code on tight client delivery timelines?',
        whyAsked:
          'EPAM evaluates global consulting readiness: articulate communication in GDs and disciplined test/clean-code craftsmanship.',
        answerHtml:
          '<p>Consulting engineering rewards clarity, active synthesis, and verifiable test quality over loud dominance.</p><ul><li><strong>GD Execution Playbook:</strong> Open concisely with a structured framework (e.g., technical vs operational vs user impact), listen actively to cite a peer&apos;s valid point by building on it, watch time, and summarize balanced consensus if the room stalls.</li><li><strong>Clean Code &amp; Testing Justification:</strong> Frame JUnit/Mockito unit tests and Dependency Inversion (constructor injection) as regression insurance that speeds up refactoring and protects client SLAs rather than bureaucratic overhead.</li></ul>',
        followUp:
          'Give an example of applying Open-Closed or Dependency Inversion Principle in one of your Java projects to make testing easier.',
      },
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Junior Software Engineer (Java Cloud Engineering)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Structured 5-round EPAM Java engineering drive: MyAnatomy screening, Java-only coding test, Group Discussion, deep Core Java + DSA live round, and Managerial/HR wrap-up.',
        rounds: [
          {
            name: 'Round 1 — MyAnatomy Screening & Java-Only Coding',
            duration: '120 mins',
            summary:
              'Cleared aptitude/Core CS screening followed by 15 tricky Core Java MCQs and 3 Medium-Hard Java-only coding problems.',
            actualQuestions: [
              'In-place duplicate detection in [1..N] array',
              'Longest substring without repeating characters',
              'Clockwise spiral matrix traversal',
            ],
          },
          {
            name: 'Round 2 — Group Discussion',
            duration: '25 mins',
            summary:
              'Evaluated collaborative communication on a tech-impact topic ("AI code assistants vs foundational engineering rigor"). Balanced listening and structured summary stood out.',
            actualQuestions: [
              'Group topic: Balancing AI developer velocity with code quality and security ownership',
            ],
          },
          {
            name: 'Round 3 — Live Java, OOP & DSA Technical Round',
            duration: '75 mins',
            summary:
              'Deep Core Java probe (HashMap internals, Abstract vs Interface diamond rules, volatile vs AtomicInteger) plus implementing Thread-Safe LRU Cache and Floyd Cycle proof.',
            actualQuestions: [
              'Implement LRU Cache from scratch without LinkedHashMap',
              'Prove Floyd Cycle entry-point formula',
              'Compare ConcurrentHashMap Java 8 bucket locking vs CopyOnWriteArrayList',
            ],
          },
          {
            name: 'Round 4 — Managerial & HR Round',
            duration: '35 mins',
            summary:
              'Discussed JUnit/Mockito testing habits, SOLID principles in capstone project, and relocation/client flexibility.',
            actualQuestions: [
              'How do you structure unit tests for external API dependencies?',
            ],
          },
        ],
        takeaways: [
          'EPAM enforces Java-only execution in Round 2 and drills JDK internals deeply in Round 4 — know HashMap, ConcurrentHashMap, Abstract vs Interface, and Exceptions cold.',
          'In the Group Discussion, never interrupt peers aggressively; structured synthesis and respectful engagement pass reliably.',
          'Practice implementing LRU Cache and Coin Change cleanly in pure Java without IDE autocomplete.',
        ],
      },
      {
        trackLabel: 'Off-Campus Junior Java Engineer (Banking Client Delivery)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Off-campus Java drive emphasizing SOLID architecture, multi-threading, grid BFS safety, and exception-suppression details.',
        rounds: [
          {
            name: 'Round 1 — Java Online Assessment',
            duration: '90 mins',
            summary:
              'Core Java MCQs + 2 coding tasks (Number of Islands and Coin Change).',
            actualQuestions: [
              'Number of Islands iterative BFS avoiding StackOverflow',
              'Coin Change minimum coins and combinations',
            ],
          },
          {
            name: 'Round 2 — Live Technical Interview',
            duration: '60 mins',
            summary:
              'Walked through ArrayList vs LinkedList CPU cache locality, try-with-resources suppressed exceptions, and rotated 90-degree matrix in-place.',
            actualQuestions: [
              'Why does ArrayList beat LinkedList in practice despite O(1) node unlink?',
              'What happens when both try and AutoCloseable.close() throw exceptions?',
              'Rotate N×N matrix 90 degrees clockwise in O(1) space',
            ],
          },
          {
            name: 'Round 3 — Delivery Manager & HR',
            duration: '40 mins',
            summary:
              'Assessed Agile sprint collaboration, code review etiquette, and project ownership.',
            actualQuestions: [
              'How do you respond to critical feedback during a peer code review?',
            ],
          },
        ],
        takeaways: [
          'Know modern Java nuances (Cleaner vs deprecated finalize, try-with-resources getSuppressed, Java 8 interface default conflict rules).',
          'Mention JVM stack-overflow risk and enqueue-time visited marking when solving grid BFS/DFS problems.',
          'Connect OOP answers to concrete SOLID examples from your own repositories.',
        ],
      },
      {
        trackLabel: 'On-Campus Drive (Enterprise Java Track)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared MyAnatomy, Java coding, and Group Discussion, but failed Round 4 due to swapping Coin Change loop order and weak ConcurrentHashMap/volatile internals.',
        rounds: [
          {
            name: 'Round 1 — MyAnatomy & Java Coding Screen',
            duration: '90 mins',
            summary:
              'Cleared aptitude/CS MCQs and solved Java coding tasks (Two Sum, Spiral Matrix).',
            actualQuestions: [
              'Two Sum and Spiral Matrix',
              'Core Java exception & collection MCQs',
            ],
          },
          {
            name: 'Round 2 — Group Discussion',
            duration: '25 mins',
            summary:
              'Structured collaborative discussion on remote engineering collaboration and code review rigor.',
            actualQuestions: [
              'GD on remote engineering collaboration and async documentation',
            ],
          },
          {
            name: 'Round 3 — Live Java & DSA Technical (Elimination)',
            duration: '60 mins',
            summary:
              'Wrote permutation loop order instead of combination loop order in Coin Change, could not explain why volatile count++ loses updates, and believed Java 8 ConcurrentHashMap still uses 16 fixed Segments.',
            actualQuestions: [
              'Coin Change distinct combinations',
              'How does Java 8 ConcurrentHashMap synchronize concurrent puts?',
              'Why is volatile insufficient for count++?',
            ],
          },
        ],
        takeaways: [
          'Memorize and verify the Coin Change loop-order distinction (coins outer = combinations, amount outer = permutations) on a small trace like coins=[1,2], amount=3.',
          'Update Java concurrency knowledge to Java 8+ (CAS + synchronized bucket head, not Java 7 Segments).',
          'Be ready to prove why algorithms work mathematically (Floyd cycle, DP transitions) during live Round 4 probes.',
        ],
      },
    ],
  },

  'publicis-sapient': {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: '"Programmer String" — Maximum Index Gap Between Two Disjoint Target Anagrams',
        prompt:
          'A "programmer string" contains all letters of "programmer" (3 r, 2 m, 2 e, 1 p, 1 o, 1 g, 1 a — total 11 letters, possibly interspersed with extra noise characters). Given string S of length up to 10^5, find the number of characters strictly between the rightmost-possible end of the FIRST leftmost programmer string and the leftmost-possible start of the SECOND rightmost programmer string (i.e., maximize the gap between two disjoint programmer substrings, or return 0 if none/overlapping).',
        whyAsked:
          'A signature Publicis Sapient ASDE HackerRank OA problem where candidates frequently trip over exact letter multiplicities (triple r, double m, double e) and greedy bidirectional scanning.',
        answerHtml:
          '<p>Because we want the maximum gap between two disjoint substrings each containing the target multiset, the first substring should end as <strong>early</strong> as possible from the left, and the second should start as <strong>late</strong> as possible from the right.</p><ul><li><strong>Target Multiset Verification:</strong> <code>&quot;programmer&quot;</code> (length 10! Wait — check carefully: <code>p(1) r(3) o(1) g(1) a(1) m(2) e(1)</code> = 1+3+1+1+1+2+1 = 10 characters: p-r-o-g-r-a-m-m-e-r!). Count frequencies directly from the constant string <code>&quot;programmer&quot;</code> in code instead of hardcoding counts manually!</li><li><strong>Two-Pointer Bidirectional Greedy:</strong><ul><li>Scan <code>i</code> from <code>0</code> rightward, decrementing required counts; stop at the smallest index <code>leftEnd</code> where all 10 required letters are satisfied.</li><li>Scan <code>j</code> from <code>N - 1</code> leftward with a fresh required-counts array; stop at the largest index <code>rightStart</code> where all 10 required letters are satisfied.</li><li>Return <code>Math.max(0, rightStart - leftEnd - 1)</code> (if neither completes or they overlap, return <code>0</code>).</li></ul></li></ul><pre><code>// Compute exact target counts programmatically to avoid manual miscounting\nint[] need = new int[26];\nfor (char c : &quot;programmer&quot;.toCharArray()) need[c - &apos;a&apos;]++;</code></pre><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(1)</code> space.</p>',
        followUp:
          'What if instead of maximizing the gap between the outermost two occurrences, you must find the MINIMUM gap between any two disjoint programmer substrings?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Dijkstra Shortest Path with Lazy Deletion & Negative-Weight Failure Proof',
        prompt:
          'Implement Dijkstra shortest path on a sparse directed weighted graph (V <= 10^5, E <= 2*10^5) using a PriorityQueue without decreaseKey. Explain why skipping stale heap entries (d > dist[u]) preserves O((V+E) log V) complexity, and construct a 3-node counterexample proving why Dijkstra fails on negative edges even without negative cycles.',
        whyAsked:
          'Publicis Sapient ASDE HackerRank/live rounds test clean graph implementation and theoretical awareness of greedy relaxation invariants.',
        answerHtml:
          '<p>Standard library heaps lack <code>decreaseKey</code>, so insert updated shorter pairs lazily and discard outdated pops immediately.</p><ul><li><strong>Lazy Deletion Guard:</strong> Before relaxing neighbors of popped <code>(d, u)</code>, check <code>if (d &gt; dist[u]) continue;</code>. Without this single guard, an already-settled node re-relaxes its adjacency list redundantly, degrading dense graphs toward <code>O(E^2)</code>!</li><li><strong>Why Negative Edges Break Dijkstra:</strong> Dijkstra greedily assumes once a vertex <code>u</code> is popped as minimum, no future path can lower <code>dist[u]</code>. Counterexample: <code>A -&gt; B (cost 2)</code>, <code>A -&gt; C (cost 5)</code>, <code>C -&gt; B (cost -10)</code>. Dijkstra pops <code>B</code> first at cost 2 and finalizes it, missing the <code>5 + (-10) = -5</code> path via <code>C</code>! Use Bellman-Ford (<code>O(V * E)</code>) or SPFA when negative weights exist.</li></ul><p><strong>Complexity:</strong> <code>O((V + E) log V)</code> time and <code>O(V + E)</code> space.</p>',
        followUp:
          'If graph weights are exclusively 0 or 1 (like free vs paid network hops), how do you drop the log V factor and solve in O(V + E)?',
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Count Subarrays with Exactly K Distinct Elements (AtMost Reduction)',
        prompt:
          'Given an integer array nums of length N <= 10^5 and integer K, return the total number of contiguous subarrays containing EXACTLY K distinct integers. Why does a direct two-pointer window fail for Exact-K, and how does the AtMost(K) - AtMost(K - 1) identity solve it in O(N)?',
        whyAsked:
          'Common Publicis Sapient OA / Tech sliding-window trap where shrinking a single window misses valid nested prefixes.',
        answerHtml:
          '<p>Direct sliding window fails on <code>Exact(K)</code> because when <code>[left..right]</code> has <code>K</code> distinct elements, advancing <code>left</code> might keep <code>K</code> distinct elements (if duplicates exist at <code>left</code>), forcing ambiguous branching on when to advance <code>left</code> vs <code>right</code>.</p><ul><li><strong>Monotonic Reduction Identity:</strong> Every subarray with <code>&lt;= K</code> distinct integers has either <code>== K</code> or <code>&lt;= K - 1</code> distinct integers, and the sets are disjoint:<br><code>exact(K) = atMost(K) - atMost(K - 1)</code>.</li><li><strong>Computing <code>atMost(K)</code> in O(N):</strong> For each <code>right</code>, expand window and shrink <code>left</code> only while <code>distinct &gt; K</code>. All subarrays ending at <code>right</code> and starting at any index in <code>[left..right]</code> satisfy <code>&lt;= K</code> distinct elements, adding <code>(right - left + 1)</code> to total! Guard <code>if (K &lt; 0) return 0</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time across two linear passes and <code>O(N)</code> space for frequency map.</p>',
        followUp:
          'Can you also solve Exact-K in a SINGLE pass using a 3-pointer sliding window (leftNear, leftFar, right) without calling atMost twice?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Java 8 Streams: map vs flatMap, Lazy Evaluation & Parallel Stream Hazards',
        prompt:
          'Given List<Order> where each Order holds List<LineItem>, extract distinct discounted SKU IDs using Java Streams. Contrast map vs flatMap, explain why intermediate operations do not execute without a terminal operation (stream fusion), and identify two catastrophic bugs when adding .parallelStream() blindly.',
        whyAsked:
          'Publicis Sapient ASDE Java rounds test Java 8 functional pipelines thoroughly in live editors.',
        answerHtml:
          '<p>Streams are lazy, single-use pipelines that pull elements element-by-element (vertical loop fusion) only when triggered by a terminal operation.</p><ul><li><strong><code>map</code> vs <code>flatMap</code>:</strong> <code>map(Order::getItems)</code> produces <code>Stream&lt;List&lt;LineItem&gt;&gt;</code> (1-to-1 transform); <code>flatMap(o -&gt; o.getItems().stream())</code> flattens nested collections into a single <code>Stream&lt;LineItem&gt;</code> (1-to-many transform).</li><li><strong>Lazy Evaluation &amp; Short-Circuiting:</strong> Intermediate ops (<code>filter</code>, <code>map</code>, <code>flatMap</code>) merely record pipeline stages; calling <code>findFirst()</code> stops processing the moment the first valid element emerges instead of filtering the entire collection upfront!</li><li><strong><code>.parallelStream()</code> Hazards:</strong><ol><li><strong>Shared Mutable State Race:</strong> Mutating an external <code>ArrayList</code> inside <code>.forEach()</code> causes lost updates or <code>ArrayIndexOutOfBoundsException</code>; always use thread-safe <code>collect(Collectors.toList())</code>.</li><li><strong>ForkJoinPool Starvation:</strong> Parallel streams share the JVM global <code>ForkJoinPool.commonPool()</code>! Blocking I/O (DB/HTTP calls) inside a parallel stream stalls parallel computation across unrelated endpoints in the entire microservice.</li></ol></li></ul>',
        followUp:
          'How does Collectors.toMap handle duplicate keys by default, and what merge function + map supplier signature prevents IllegalStateException?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Functional Interfaces (Predicate, Consumer, Supplier, Function) & Effectively Final Rule',
        prompt:
          'Explain the four core java.util.function interfaces with real pipeline examples, show how to compose dynamic validation rules with Predicate.and()/negate(), and explain at the JVM capture level why lambdas require local variables to be final or effectively final.',
        whyAsked:
          'Frequently tested in Publicis Sapient live Java interviews alongside Stream refactoring tasks.',
        answerHtml:
          '<p>Functional interfaces (annotated <code>@FunctionalInterface</code>, single abstract method) power composable, declarative behavior injection.</p><ul><li><strong>Core Four Contracts:</strong><ul><li><code>Predicate&lt;T&gt;</code> (<code>boolean test(T)</code>): filtering/validation; supports chaining <code>isActive.and(hasBalance.negate())</code>.</li><li><code>Function&lt;T, R&gt;</code> (<code>R apply(T)</code>): transformations; composes via <code>andThen</code> / <code>compose</code>.</li><li><code>Consumer&lt;T&gt;</code> (<code>void accept(T)</code>): side effects (logging, publishing events).</li><li><code>Supplier&lt;T&gt;</code> (<code>T get()</code>): lazy factories/deferred evaluation (e.g., <code>logger.debug(() -&gt; expensiveSerialize())</code>).</li></ul></li><li><strong>Why Effectively Final Is Required:</strong> Local variables live on the executing thread&apos;s stack frame and disappear once the method returns, whereas the lambda object may outlive the method or run on another thread! Therefore Java captures local primitives/references <strong>by value copy</strong>; disallowing reassignment prevents confusing race conditions where mutating a local variable appears out of sync with the captured lambda copy. (Instance fields on <code>this</code> remain mutable because the lambda captures <code>this</code>!).</li></ul>',
        followUp:
          'What is the runtime difference between an anonymous inner class and a lambda expression (invokedynamic) in bytecode and memory allocation?',
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Java HashMap Resizing, Load Factor 0.75 Math & equals/hashCode Contract Violations',
        prompt:
          'Why does HashMap default to initial capacity 16 and load factor 0.75 (threshold = 12)? Trace the exact bugs triggered if a custom Employee class overrides equals() without hashCode(), or overrides hashCode() using a mutable department field.',
        whyAsked:
          'Staple Publicis Sapient Technical Round Java fundamental probe.',
        answerHtml:
          '<p>Load factor <code>0.75</code> balances space overhead vs Poisson collision probability (~0.5 average chain length under random hashing) before doubling capacity.</p><ul><li><strong>Resizing Cost &amp; Presizing:</strong> Doubling <code>16 -&gt; 32 -&gt; 64</code> re-distributes entries across buckets in <code>O(N)</code>; if you know you will insert 1,000 keys, construct <code>new HashMap&lt;&gt;(2048)</code> (next power of 2 &gt;= <code>1000 / 0.75</code>) to eliminate 7 intermediate rehashes!</li><li><strong>Contract Failure 1 (<code>equals</code> overridden, <code>hashCode</code> omitted):</strong> Two logically equal <code>new Employee(101)</code> instances inherit distinct <code>Object.hashCode()</code> identity hashes, landing in different buckets! A <code>HashSet</code> stores duplicates, and <code>map.get(new Employee(101))</code> returns <code>null</code>.</li><li><strong>Contract Failure 2 (<code>hashCode</code> overridden, <code>equals</code> omitted):</strong> Both keys hit the same bucket, then fail reference equality <code>k1 == k2</code>, again storing duplicates and breaking lookups.</li></ul>',
        followUp:
          'Can two unequal objects legitimately return the same hashCode, and does HashMap remain functionally correct if every object returns hashCode() = 42?',
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Java Multithreading: Producer-Consumer wait/notify Spurious Wakeups & Executor Backpressure',
        prompt:
          'Implement a bounded blocking Producer-Consumer buffer using synchronized + wait()/notifyAll(). Explain why wait() MUST sit inside a while loop instead of an if check, why notifyAll() prevents deadlock over notify(), and how ThreadPoolExecutor handles queue saturation.',
        whyAsked:
          'Tests classic synchronization correctness without slipping into busy-wait loops or missed-signal deadlocks.',
        answerHtml:
          '<p>Always wrap condition waits in a <code>while</code> loop and prefer <code>notifyAll()</code> when multiple thread roles share one monitor.</p><ul><li><strong>Why <code>while</code> Instead of <code>if</code>:</strong> (1) <strong>Spurious Wakeups:</strong> OS/JVM threads can wake from <code>wait()</code> without an explicit notify; (2) <strong>Stolen Condition:</strong> Between <code>notifyAll()</code> and re-acquiring the monitor lock, another consumer thread may have already emptied the single item! Re-checking the predicate inside <code>while (queue.isEmpty())</code> prevents <code>NoSuchElementException</code>.</li><li><strong>Why <code>notifyAll()</code> Over <code>notify()</code>:</strong> If producers and consumers wait on the same intrinsic monitor and buffer capacity is 1, a producer calling <code>notify()</code> might accidentally wake another sleeping producer instead of a consumer — putting all threads to sleep permanently (deadlock)! Using <code>ReentrantLock</code> with two separate <code>Condition</code> objects (<code>notFull</code>, <code>notEmpty</code>) avoids waking the wrong role altogether.</li><li><strong>ThreadPoolExecutor Backpressure:</strong> Size bounded <code>BlockingQueue</code> intentionally (never unbounded <code>LinkedBlockingQueue</code> under burst traffic!) and pair with <code>CallerRunsPolicy</code> to slow down upstream callers gracefully instead of crashing with OOM.</li></ul>',
        followUp:
          'Compare Executors.newFixedThreadPool vs Executors.newCachedThreadPool — why can both cause OutOfMemoryError in production?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'SQL Aggregate Transaction Queries Over Rolling Windows (GROUP BY, HAVING & Window SUM)',
        prompt:
          'Given orders(order_id, customer_id, order_date, amount, status), write SQL queries to: (1) find customers whose COMPLETED spend in the last 30 days exceeds $5,000 across at least 4 orders, and (2) compute each customer&apos;s rolling 7-day cumulative spend per order date.',
        whyAsked:
          'Publicis Sapient Technical & Managerial rounds test both standard aggregate filtering (WHERE vs HAVING) and time-interval window framing.',
        answerHtml:
          '<p>Separate pre-aggregation row filters (<code>WHERE</code>) from post-aggregation group filters (<code>HAVING</code>), and use <code>RANGE BETWEEN INTERVAL</code> for calendar-day rolling windows.</p><ul><li><strong>Query 1 (Aggregate Threshold):</strong> Filter <code>status</code> and <code>order_date</code> in <code>WHERE</code> first so indexes prune rows before grouping, then enforce <code>COUNT(*) &gt;= 4 AND SUM(amount) &gt; 5000</code> in <code>HAVING</code>.</li><li><strong>Query 2 (Rolling 7-Day Window):</strong> Unlike <code>ROWS BETWEEN</code> (fixed row count), <code>RANGE BETWEEN INTERVAL &apos;6 days&apos; PRECEDING AND CURRENT ROW</code> handles sparse days where a customer places multiple orders on one day and skips three days!</li></ul><pre><code>-- Query 2: Calendar-accurate 7-day rolling spend per customer\nSELECT customer_id, order_date, amount,\n  SUM(amount) OVER (\n    PARTITION BY customer_id\n    ORDER BY order_date\n    RANGE BETWEEN INTERVAL &apos;6 days&apos; PRECEDING AND CURRENT ROW\n  ) AS rolling_7d_spend\nFROM orders\nWHERE status = &apos;COMPLETED&apos;;</code></pre>',
        followUp:
          'What happens if a customer has 0 orders on intermediate days and you need a daily time-series table showing 0s for silent days?',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Database Normalization (1NF to BCNF) vs Intentional Denormalization & ACID',
        prompt:
          'Walk a messy unnormalized e-commerce order schema through 1NF, 2NF, 3NF, and BCNF with concrete functional dependency anomalies. Then explain a real production scenario where you intentionally violate 3NF (denormalize) and how you prevent stale-data drift.',
        whyAsked:
          'Publicis Sapient Managerial Tech rounds specifically probe schema design rigor (1NF–BCNF) alongside practical read-scaling compromises.',
        answerHtml:
          '<p>Normalization eliminates insertion, update, and deletion anomalies by enforcing clean functional dependencies.</p><ul><li><strong>Progression Step-by-Step:</strong><ul><li><strong>1NF:</strong> Atomic columns, no repeating comma-separated item lists or duplicate rows.</li><li><strong>2NF:</strong> Eliminate <em>partial dependencies</em> on composite keys (e.g., <code>product_name</code> depending only on <code>product_id</code> inside <code>(order_id, product_id)</code> moves to <code>products</code>).</li><li><strong>3NF:</strong> Eliminate <em>transitive dependencies</em> (e.g., <code>zip_code -&gt; city</code> stored on <code>users</code> moves to <code>zip_lookup</code>).</li><li><strong>BCNF:</strong> Every non-trivial functional dependency <code>X -&gt; Y</code> must have <code>X</code> as a <strong>superkey</strong> (fixes rare edge cases where a prime key attribute depends on a non-superkey attribute).</li></ul></li><li><strong>Intentional Denormalization:</strong> Storing historical <code>unit_price_snapshot</code> and <code>merchant_name</code> on <code>order_items</code> avoids expensive multi-table joins on order-history reads AND preserves point-in-time invoice accuracy even when catalog prices later change! For mutable cached totals (e.g., <code>customer.total_orders</code>), maintain consistency via transactional triggers or idempotent event projections.</li></ul>',
        followUp:
          'How does a schema in 3NF fail BCNF? Give a concrete 3-column example.',
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'OS Deadlocks, Virtual Memory Paging & TCP Congestion Control Fundamentals',
        prompt:
          'Explain Coffman&apos;s 4 necessary deadlock conditions with concrete resource-breaking fixes, trace a CPU memory access through TLB + Page Table + Page Fault handling, and explain how TCP Slow Start and Congestion Avoidance react to packet loss.',
        whyAsked:
          'Core CS fundamentals covered in Publicis Sapient Managerial Tech rounds.',
        answerHtml:
          '<p>Connect OS/network theory directly to observable system symptoms.</p><ul><li><strong>Deadlock Prevention:</strong> All 4 conditions (Mutual Exclusion, Hold-and-Wait, No Preemption, Circular Wait) must hold simultaneously. In backend code, breaking <strong>Circular Wait</strong> via canonical lock ordering (<code>lock(min(idA, idB))</code> before <code>lock(max(idA, idB))</code>) is the cleanest zero-starvation fix.</li><li><strong>Virtual Memory &amp; TLB:</strong> CPU issues virtual address -&gt; checks hardware <strong>TLB</strong> cache; on TLB miss, walks multi-level page table (4 levels in x86-64); if page is marked non-present, triggers OS <strong>Page Fault</strong> trap to load page from disk/swap (orders of magnitude slower!).</li><li><strong>TCP Congestion Control:</strong> Sender starts with small <code>cwnd</code> (<strong>Slow Start</strong>: doubles <code>cwnd</code> every RTT exponentially up to <code>ssthresh</code>), then grows linearly (<strong>Congestion Avoidance</strong>). On 3 duplicate ACKs (fast retransmit), halves <code>cwnd</code> (AIMD); on full timeout, resets <code>cwnd = 1 MSS</code> and re-enters Slow Start.</li></ul>',
        followUp:
          'Why does thrashing happen when the working set of active processes exceeds physical RAM, and how do OS schedulers detect and mitigate it?',
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium',
        title: 'CI/CD Pipeline Stages, Blue-Green vs Canary Rollouts & Safe DB Migrations',
        prompt:
          'Design a production CI/CD pipeline for a Java Spring Boot microservice deployed to Kubernetes/Cloud. Compare Blue-Green vs Canary deployments, explain artifact immutability, and detail how to roll back safely when a release includes a schema change.',
        whyAsked:
          'Publicis Sapient ASDE loops explicitly include Agile/CI-CD/Cloud engineering hygiene in Managerial Tech rounds.',
        answerHtml:
          '<p>Build once, promote an immutable container artifact across environments, and decouple code deploy from destructive schema edits.</p><ul><li><strong>Pipeline Gates:</strong> Commit -&gt; Build &amp; Unit Tests -&gt; Static Analysis / SAST &amp; Dependency Vulnerability Scan (SonarQube/Trivy) -&gt; Build immutable Docker image tagged by Git SHA -&gt; Integration/Contract Tests in Ephemeral/Staging -&gt; Progressive Production Rollout.</li><li><strong>Blue-Green vs Canary:</strong> Blue-Green spins up a full parallel Green environment and flips the load balancer atomically (instant rollback by flipping back, 2× peak infra cost). Canary shifts 1% -&gt; 10% -&gt; 50% -&gt; 100% traffic while watching automated error/p99 SLO gates (minimal blast radius, requires backward-compatible wire formats).</li><li><strong>Safe Rollbacks with DB Migrations:</strong> Never couple destructive <code>DROP COLUMN</code> with new code; use backward-compatible <strong>Expand-Contract</strong> migrations (Flyway/Liquibase) so rolling back the application pod leaves the database readable by both old and new versions.</li></ul>',
        followUp:
          'Why should environment secrets and config live outside the Docker image rather than being baked in at build time?',
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Agile/Scrum Sprint Tradeoffs, Scope Creep & Values-Aligned Client Empathy',
        prompt:
          'In an Agile sprint, a client requests a high-visibility feature mid-sprint while your team is already discovering critical test flakiness / tech debt in the checkout service. How do you handle the Scrum trade-off, communicate transparently, and align with blameless engineering values?',
        whyAsked:
          'Publicis Sapient ends with a dedicated Managerial + Values HR gate evaluating collaboration, Agile discipline, and integrity.',
        answerHtml:
          '<p>Demonstrate pragmatic Scrum ownership: protect sprint commitments through transparent capacity tradeoffs rather than silent heroics or rigid refusal.</p><ul><li><strong>Mid-Sprint Scope Negotiation:</strong> Never absorb unestimated scope silently on top of committed story points — that erodes test quality. Surface the exact capacity impact with the Product Owner/Scrum Master so a lower-priority story is swapped out or the new request enters the next sprint backlog.</li><li><strong>Framing Tech Debt in Client Value Terms:</strong> Translate flaky tests or brittle modules into concrete business risk (delayed hotfixes, checkout regression risk) and propose allocating a predictable 15–20% sprint capacity slice to pay it down incrementally.</li><li><strong>Blameless Post-Mortem Culture:</strong> Focus incident reviews on systemic guardrails (missing CI checks, unclear runbooks) rather than blaming individuals.</li></ul>',
        followUp:
          'Describe a time a teammate missed a deliverable or broke a shared branch right before a demo — how did you step in?',
      },
    ],
    experiences: [
      {
        trackLabel: 'On-Campus ASDE-1 (Digital Commerce & Cloud)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Clean 4-stage campus loop combining a HackerRank coding + Java/Cloud MCQ OA, a hands-on Java + SQL + DSA live interview, an Agile/Schema/OS Managerial round, and Values HR.',
        rounds: [
          {
            name: 'Round 1 — HackerRank Online Assessment',
            duration: '90 mins',
            summary:
              '2 Medium-Hard coding problems plus 15 MCQs covering Java 8 streams, SQL joins, and cloud/CI-CD basics.',
            actualQuestions: [
              'Programmer String — maximize gap between two disjoint target anagrams',
              'Count subarrays with exactly K distinct integers',
            ],
          },
          {
            name: 'Round 2 — Technical Interview (Java + SQL + DSA)',
            duration: '60 mins',
            summary:
              'Live-coded Dijkstra shortest path and stream flatMap pipelines, then debugged HashMap equals/hashCode breaks and wrote rolling 7-day SQL window aggregates.',
            actualQuestions: [
              'Implement Dijkstra using PriorityQueue and explain negative-edge failure counterexample',
              'Contrast Stream map vs flatMap and parallelStream shared-state pitfalls',
              'Write SQL rolling 7-day cumulative spend per customer using RANGE INTERVAL',
            ],
          },
          {
            name: 'Round 3 — Managerial Technical Round',
            duration: '45 mins',
            summary:
              'Walked through database normalization (1NF to BCNF), Coffman deadlock avoidance, CI/CD Canary rollbacks, and Agile sprint scope negotiation.',
            actualQuestions: [
              'Normalize an e-commerce order table from 1NF to BCNF and justify when to denormalize price snapshots',
              'Compare Blue-Green vs Canary deployments with DB migration rollback safety',
            ],
          },
          {
            name: 'Round 4 — Values HR Round',
            duration: '30 mins',
            summary:
              'Evaluated teamwork, client empathy, handling constructive disagreement, and adaptability across tech stacks.',
            actualQuestions: [
              'Tell me about a time you handled conflicting feedback or mid-sprint requirement changes',
            ],
          },
        ],
        takeaways: [
          'Publicis Sapient OA almost always tests "Programmer String" or sliding-window anagram/distinct-K patterns — verify letter multiplicities programmatically.',
          'Prepare Java 8 functional interfaces, Streams (map vs flatMap), and HashMap internals thoroughly for the live Technical Round.',
          'Managerial Tech rounds truly test Agile/Scrum, CI/CD, SQL normalization, and OS/CN fundamentals — do not treat them as purely behavioral.',
        ],
      },
      {
        trackLabel: 'Off-Campus ASDE Drive (Java Microservices & Data)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Waitlisted -> Offer',
        overview:
          'Off-campus drive focusing on Java concurrency, SQL window aggregates, and pragmatic Agile engineering judgment. Placed on brief waitlist before final cohort confirmation.',
        rounds: [
          {
            name: 'Round 1 — AMCAT / HackerRank Screening',
            duration: '75 mins',
            summary:
              'Coding problems on sliding window + graph traversal plus CS/Java MCQs.',
            actualQuestions: [
              'Subarrays with exactly K distinct elements',
              'Shortest path on weighted directed graph',
            ],
          },
          {
            name: 'Round 2 — Java & SQL Technical Round',
            duration: '60 mins',
            summary:
              'Implemented Producer-Consumer bounded queue using synchronized/wait/notifyAll and explained why effectively final variables are enforced for lambdas.',
            actualQuestions: [
              'Write bounded Producer-Consumer and explain while vs if on wait()',
              'Why must local variables captured by Java lambdas be effectively final?',
              'SQL GROUP BY + HAVING query filtering active 30-day high-value accounts',
            ],
          },
          {
            name: 'Round 3 — Engineering Manager & Values',
            duration: '45 mins',
            summary:
              'Discussed TCP congestion control, TLB page faults, CI/CD artifact immutability, and blameless post-mortems.',
            actualQuestions: [
              'Explain TCP Slow Start vs Congestion Avoidance',
              'How do you negotiate technical debt reduction inside an Agile client sprint?',
            ],
          },
        ],
        takeaways: [
          'In multithreading coding questions, proactively explain spurious wakeups and why wait() belongs inside a while loop.',
          'Know SQL window functions with RANGE BETWEEN INTERVAL for time-series rolling queries.',
          'Be ready to connect CI/CD practices (SAST scans, immutable SHA tags, expand-contract DB migrations) to real project workflows.',
        ],
      },
      {
        trackLabel: 'On-Campus ASDE-1 Drive',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared OA cleanly on sliding window and graph problems, but stumbled in the Technical & Managerial rounds on Java 8 Stream mechanics, BCNF normalization, and wait/notify synchronization.',
        rounds: [
          {
            name: 'Round 1 — HackerRank OA',
            duration: '90 mins',
            summary:
              'Solved Programmer String and Dijkstra cleanly.',
            actualQuestions: [
              'Programmer String anagram gap',
              'Dijkstra shortest path',
            ],
          },
          {
            name: 'Round 2 — Live Java + SQL + DSA (Elimination)',
            duration: '60 mins',
            summary:
              'Confused map vs flatMap return types, used if instead of while around wait() in Producer-Consumer (and notify() instead of notifyAll()).',
            actualQuestions: [
              'Flatten nested order line items with Java Streams',
              'Implement wait/notify Producer-Consumer',
            ],
          },
          {
            name: 'Round 3 — Managerial Technical Debrief',
            duration: '40 mins',
            summary:
              'Could not articulate why 3NF differs from BCNF or explain Blue-Green vs Canary DB migration rollback safety.',
            actualQuestions: [
              'Explain 3NF vs BCNF with an example',
              'How do you roll back a release safely if it includes a database schema migration?',
            ],
          },
        ],
        takeaways: [
          'Never treat Java 8 Streams or Functional Interfaces as syntax trivia — practice live transformations (flatMap, Collectors.groupingBy) without IDE hints.',
          'Always check Producer-Consumer edge cases (while loop guard, notifyAll or separate Condition variables).',
          'Prepare concrete schema examples for 1NF, 2NF, 3NF, and BCNF rather than vague definitions.',
        ],
      },
    ],
  },
};




