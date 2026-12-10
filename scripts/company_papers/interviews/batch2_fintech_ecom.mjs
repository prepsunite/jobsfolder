export const BATCH_2_INTERVIEWS = {
  "flipkart": {
    "qa": [
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "Big Billion Days Flash-Sale Inventory Reservation Without Over-Selling",
        "prompt": "Design the inventory reservation tier for a Flipkart flash sale where 2 million concurrent users attempt to buy 5,000 units of a single smartphone SKU within 10 seconds. Prevent negative stock, release abandoned carts within 7 minutes, and avoid single-row DB lock meltdowns.",
        "whyAsked": "Tests hot-SKU contention mitigation, atomic Redis/DB reservation semantics, and asynchronous TTL expiry reconciliation under extreme write skew.",
        "answerHtml": "<p>Separate high-velocity reservation gating at the edge cache from durable ledger persistence so MySQL row locks never sit directly behind 2M RPS.</p><ul><li><strong>Hot-SKU Counter Sharding:</strong> Split the 5,000 units across <code>N</code> Redis shards (e.g., 50 buckets of 100 units each: <code>sku:123:shard:{0..49}</code>). Route incoming checkout requests uniformly; if a shard hits 0, fall back to a secondary non-empty shard tracked via a Redis bitmap.</li><li><strong>Atomic Reservation via Lua:</strong> Execute a single-threaded Redis Lua script that checks <code>DECRBY</code> &gt;= 0, writes a reservation record <code>res:{orderId}</code> with <code>reserved_qty</code>, and inserts <code>(orderId, expiryTs)</code> into a Redis ZSET (or delayed Kafka topic) in one atomic step.</li><li><strong>Durable DB Outbox &amp; Saga:</strong> Once Redis grants a hold, enqueue a durable reservation event to Kafka. The DB consumer performs an idempotent conditional update: <code>UPDATE inventory SET reserved = reserved + ?, available = available - ? WHERE sku_id = ? AND available &gt;= ?</code>.</li><li><strong>7-Minute Expiry Sweeper:</strong> A sweeper polls ZSET entries with <code>score &lt;= now</code>, atomically transitions <code>RESERVED -&gt; EXPIRED</code> in DB, and restores stock back into the Redis shard counter.</li></ul><p><strong>Tradeoff:</strong> Sharded Redis counters trade slight tail fragmentation (last few units hopping shards) for 50x higher write throughput and zero DB row-lock pileups.</p>",
        "followUp": "What happens if Redis grants a reservation, crashes before AOF fsync, and restarts with stale stock counts while the DB already committed holds?"
      },
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "Idempotent Order State Machine & Out-of-Order Event Reconciliation",
        "prompt": "During checkout, a user triggers payment and simultaneously hits Cancel Order on another tab. Payment gateway webhook (PAYMENT_SUCCESS) and cancellation command (USER_CANCELLED) arrive at different order-service pods out of order. Design an architecture that guarantees deterministic state convergence and consistent downstream events.",
        "whyAsked": "Probes distributed state-machine modeling, Kafka partition ordering, and the Transactional Outbox pattern over naive distributed transactions.",
        "answerHtml": "<p>Enforce single-writer serialization per <code>orderId</code> alongside optimistic state transitions and a Transactional Outbox.</p><ul><li><strong>Partitioned Ordering:</strong> Route all commands and webhooks for an order to the same Kafka partition keyed by <code>orderId</code>, eliminating concurrent cross-pod races for the vast majority of flows.</li><li><strong>Deterministic Transition Guard:</strong> Store an explicit FSM table with a monotonic <code>version</code> column. Use conditional SQL updates: <code>UPDATE orders SET state = ?, version = version + 1 WHERE order_id = ? AND state IN (...) AND version = ?</code>.</li><li><strong>Resolving the Cancel vs Payment Race:</strong> If <code>CANCELLED</code> commits first, the late <code>PAYMENT_SUCCESS</code> transition is rejected by the FSM guard and immediately emits a compensating <code>REFUND_REQUIRED</code> event into the outbox table within the same ACID transaction.</li><li><strong>Transactional Outbox:</strong> Never write to DB and publish to Kafka in two uncoordinated steps; insert into <code>order_outbox</code> inside the same local DB commit and tail via Debezium CDC.</li></ul><pre><code>// Guarded state transition prevents illegal overwrite\nUPDATE orders SET status = 'CANCELLED', version = version + 1\nWHERE id = :orderId AND status IN ('CREATED', 'PAYMENT_PENDING') AND version = :v;</code></pre><p><strong>Gotcha:</strong> Even with Kafka partitioning, HTTP webhook retries can race with synchronous API calls; always keep the DB conditional <code>WHERE status IN (...)</code> guard as the source of truth.</p>",
        "followUp": "How do you prevent Debezium outbox consumers from triggering duplicate refunds if a consumer pod crashes after calling the payment gateway but before committing its Kafka offset?"
      },
      {
        "topic": "Machine Coding & LLD",
        "difficulty": "Hard",
        "title": "Best-Selling Product Tracker with Dynamic Blacklist & Return Rollbacks",
        "prompt": "Implement an in-memory Best-Selling Product service supporting recordPurchase(userId, productId, category, qty), recordReturn(userId, productId, qty), blacklistProduct(productId), and getTopKByCategory(category, k). Live twist: returns decrement net units sold without going negative, blacklisted items vanish immediately from rankings while preserving historical audit counts, and repeat purchases by the same user within a burst window count only once toward unique-buyer velocity.",
        "whyAsked": "Flipkart machine coding checks whether you separate domain state from ranking indices and inject policy interfaces before mid-round twists arrive.",
        "answerHtml": "<p>Decouple mutable product statistics from the per-category ranking index and encapsulate eligibility and burst rules behind strategy interfaces.</p><ul><li><strong>Domain vs Index Separation:</strong> Store <code>ProductStats</code> (grossSold, returnedUnits, uniqueBuyers, blacklisted flag) in a primary map, and maintain a per-category balanced tree (<code>TreeSet&lt;ProductEntry&gt;</code>) sorted by <code>(netUnitsSold DESC, productId ASC)</code>.</li><li><strong>O(log P) Rank Updates:</strong> Before mutating stats, remove the old immutable snapshot from the category <code>TreeSet</code>, apply the delta, and re-insert only if <code>!stats.isBlacklisted()</code>. Never mutate comparator keys while an element resides inside a <code>TreeSet</code>.</li><li><strong>Live Twist Extensions:</strong> Add an <code>EligibilityFilter</code> (blacklist check) and <code>VelocityPolicy</code> (tracks <code>(userId, productId) -&gt; lastTimestamp</code>) without touching core aggregation logic. Clamp returns against per-user purchased units so <code>netUnitsSold</code> never drops below 0.</li></ul><pre><code>rankSet.remove(oldSnapshot);\nstats.recordReturn(userId, qty);\nif (!stats.isBlacklisted()) rankSet.add(stats.toRankSnapshot());</code></pre><p><strong>Complexity:</strong> <code>O(log P)</code> per purchase, return, or blacklist call; <code>O(K)</code> for <code>getTopKByCategory</code>; <code>O(P + U)</code> memory.</p>",
        "followUp": "How would you scale this in-memory ranker across 12 JVM pods with 50,000 writes/sec during a sale event without distributed lock bottlenecks?"
      },
      {
        "topic": "System Design (LLD)",
        "difficulty": "Hard",
        "title": "Multi-Building Conference Room Allocation & Atomic Recurring Bookings",
        "prompt": "Design a conference room booking engine spanning multiple buildings and floors with room capacity and equipment tags. Support registerRoom, bookRoom(buildingId, start, end, capacity, tags), cancelBooking, and suggestAlternatives. Mid-round twist: add atomic weekly recurring bookings (all-or-nothing across 12 weeks) and deadlock-free concurrency.",
        "whyAsked": "Evaluates interval conflict detection, Strategy pattern decoupling, and multi-resource lock ordering in concurrent JVM backends.",
        "answerHtml": "<p>Model reservations as half-open intervals <code>[start, end)</code> and isolate room selection heuristics from overlap validation.</p><ul><li><strong>O(log B) Overlap Check:</strong> Store each room&#39;s bookings in a <code>TreeMap&lt;Long, Booking&gt;</code> keyed by <code>start</code>. A candidate slot <code>[s, e)</code> conflicts iff <code>floorEntry(s).value.end &gt; s</code> or <code>ceilingEntry(s).key &lt; e</code>.</li><li><strong>Strategy Injection:</strong> Expose a <code>RoomSelectionStrategy</code> (e.g., <code>BestFitMinCapacityWaste</code> vs <code>LoadBalancedFloor</code>) so ranking criteria evolve cleanly.</li><li><strong>Atomic Recurring Reservations &amp; Deadlock Prevention:</strong> When booking a recurring series across rooms or validating multi-room holds, sort target <code>roomId</code> keys lexicographically before acquiring per-room <code>ReentrantLock</code>s. Validate all 12 occurrences first; commit only if every week succeeds, otherwise release locks with zero partial state.</li><li><strong>Alternative Suggestions:</strong> Scan bounded time shifts <code>[s - delta, e + delta]</code> ranked by minimal displacement from requested start time.</li></ul><p><strong>Complexity:</strong> <code>O(R log B)</code> per single booking across <code>R</code> filtered rooms; <code>O(W * R log B)</code> for <code>W</code>-week atomic series.</p>",
        "followUp": "How do you adapt the TreeMap interval check if leadership bookings are allowed to preempt lower-priority meetings with partial overlap?"
      },
      {
        "topic": "System Design (LLD)",
        "difficulty": "Medium-Hard",
        "title": "Multi-Threaded Priority Job Scheduler with Fair Aging & Graceful Shutdown",
        "prompt": "Design an in-memory multi-threaded Job Scheduler supporting one-shot delayed tasks, fixed-rate recurring tasks, and priority tiers (HIGH, MEDIUM, LOW). Workers must avoid busy-waiting when idle, LOW tasks must not starve indefinitely under sustained HIGH load, and shutdown() must drain active jobs while rejecting new ones.",
        "whyAsked": "Tests real Java concurrency primitives (ReentrantLock, Condition variables, spurious wakeups) and priority-heap invariants.",
        "answerHtml": "<p>Pair a single <code>ReentrantLock</code> + <code>Condition</code> with an immutable heap priority key that incorporates enqueue aging.</p><ul><li><strong>Zero Busy-Waiting:</strong> Workers acquire the lock, inspect <code>head = pq.peek()</code>, and call <code>available.await()</code> if empty or <code>available.awaitNanos(head.nextRunAt - now)</code> if scheduled in the future. Loop the condition check to survive spurious wakeups.</li><li><strong>Starvation Prevention Without Corrupting the Heap:</strong> Never compute dynamic priority on current clock time inside a heap comparator (mutating relative order breaks heap invariants). Instead compute a static monotonic effective key at enqueue time: <code>effectiveScore = scheduledAtMs - priorityWeight * AGING_SLICE_MS</code>, or run periodic promotion by pop-and-reinsert.</li><li><strong>Fixed-Rate Drift Guard &amp; Shutdown:</strong> Compute <code>nextRun = prevScheduled + period</code> (clamped to <code>now</code> on severe lag). Set <code>volatile boolean shutdown</code> under lock, reject new submissions, and let workers exit once <code>shutdown &amp;&amp; pq.isEmpty()</code>.</li></ul><pre><code>long effectiveOrder(Job j) {\n  return j.scheduledAtMs - (j.priority.weight * AGING_SLICE_MS);\n}</code></pre><p><strong>Complexity:</strong> <code>O(log N)</code> enqueue/dequeue; <code>O(N)</code> heap storage.</p>",
        "followUp": "Why does mutating a queued job&#39;s priority field directly inside Java&#39;s PriorityBlockingQueue cause missed deadlines or orphaned elements?"
      },
      {
        "topic": "Networking & Infra Architecture",
        "difficulty": "Medium-Hard",
        "title": "L4 vs L7 Load Balancing, Keep-Alive Races & Checkout Retry Storms",
        "prompt": "Flipkart&#39;s checkout edge sits behind an L4 network load balancer feeding L7 Envoy proxies into Spring Boot services. Explain why you need both L4 and L7, how an HTTP keep-alive idle timeout mismatch causes sporadic 502 errors, and how to stop a downstream retry storm from taking down checkout.",
        "whyAsked": "Tests production networking fundamentals beyond textbook OSI definitions: connection lifecycle, half-closed sockets, and retry amplification math.",
        "answerHtml": "<p>Combine L4 packet forwarding for horizontal TLS/TCP scale with L7 HTTP-aware routing, while aligning socket lifecycles and retry budgets.</p><ul><li><strong>L4 vs L7 Split:</strong> L4 (Maglev/IPVS) hashes 5-tuples at wire speed without terminating TLS, spreading millions of connections across L7 Envoy instances. L7 terminates TLS, inspects URL paths/headers (canary cookies, rate limits), and maintains warm upstream connection pools.</li><li><strong>The Keep-Alive 502 Race:</strong> If Spring Boot&#39;s upstream keep-alive timeout is 60s and Envoy&#39;s pooled connection idle timeout is 65s, Envoy can send a new request onto a socket at 60.001s just as Spring sends a TCP <code>FIN</code>, triggering a <code>502 Bad Gateway</code>. Always configure the proxy idle timeout strictly <em>shorter</em> than the backend server timeout (e.g., 55s vs 60s).</li><li><strong>Retry Storm Containment:</strong> Naive 3x retries at 3 service hops amplify load by <code>3^3 = 27x</code>. Enforce exponential backoff with full jitter, cap retries via a per-client retry budget (e.g., &lt;= 10% of total requests), and retry only idempotent or explicitly safe failures.</li></ul><p><strong>Key Rule:</strong> Never retry non-idempotent POST checkout calls without an idempotency key, and disable retries at inner layers when outer deadlines are nearly exhausted.</p>",
        "followUp": "How does TCP TIME_WAIT accumulation happen between Envoy and backend pods, and how do persistent HTTP/2 upstream pools eliminate it?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Smallest Price Range Covering At Least One Item from K Seller Feeds",
        "prompt": "Given K sorted seller price lists containing N total items, derive the optimal algorithm to find the smallest inclusive interval [low, high] containing at least one price from every seller (tie-break on smaller low). Prove correctness and early termination.",
        "whyAsked": "Evaluates multi-way merge invariant derivation, sliding frontier bounds, and optimality proof without redundant pairwise comparisons.",
        "answerHtml": "<p>Maintain a K-element active frontier holding one pointer per list using a min-heap plus a scalar <code>currentMax</code>.</p><ul><li><strong>Invariant Proof:</strong> At any step, let <code>m = minHeap.peek().val</code> and <code>M = currentMax</code>. Every list contributes one element inside <code>[m, M]</code>, so <code>[m, M]</code> is valid. Because all lists are sorted non-decreasingly, advancing any list <em>other</em> than the one holding <code>m</code> can only keep <code>m</code> unchanged while potentially increasing <code>M</code> — never shrinking <code>M - m</code>. Thus the only candidate improvement is advancing the list owning <code>m</code>.</li><li><strong>Early Termination:</strong> The moment the popped minimum belongs to the last element of its seller list, no future frontier can include that seller; terminate immediately.</li><li><strong>Alternative &amp; Bottleneck Comparison:</strong> Merging all <code>N</code> items into one sorted array and running a two-pointer frequency window takes <code>O(N log N)</code> if unsorted, or <code>O(N log K)</code> with heap merge — our direct K-heap avoids materializing the merged array and keeps memory strictly <code>O(K)</code>.</li></ul><pre><code>while (minHeap.size() == k) {\n  Node cur = minHeap.poll();\n  if (curMax - cur.val &lt; bestEnd - bestStart) { bestStart = cur.val; bestEnd = curMax; }\n  if (cur.idx + 1 == lists.get(cur.list).size()) break;\n  int nxt = lists.get(cur.list).get(cur.idx + 1);\n  curMax = Math.max(curMax, nxt);\n  minHeap.offer(new Node(nxt, cur.list, cur.idx + 1));\n}</code></pre><p><strong>Complexity:</strong> <code>O(N log K)</code> worst-case time; <code>O(K)</code> auxiliary space.</p>",
        "followUp": "How do you adapt the invariant if we only need to cover at least M out of K sellers, or if each list is an unbounded disk stream?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Minimum Active Fountains & Weighted Activation Cost Reduction",
        "prompt": "A corridor [0..N] has a sprinkler at every integer position i covering [max(0, i - a[i]), min(N, i + a[i])]. First prove the O(N) greedy interval reduction for minimum count; then explain why greedy fails when each sprinkler has cost[i] and derive the O(N log N) DP + Segment Tree solution.",
        "whyAsked": "Tests the boundary between greedy exchange arguments (unweighted Jump Game II) and interval DP with range-minimum queries (weighted).",
        "answerHtml": "<p>Map each sprinkler to a left-anchored reach array for unweighted count, then switch to right-endpoint DP with RMQ when weights are introduced.</p><ul><li><strong>Part 1 — O(N) Unweighted Proof:</strong> Precompute <code>maxReach[L] = max(maxReach[L], R)</code> where <code>L = max(0, i - a[i])</code> and <code>R = min(N, i + a[i])</code>. Sweep <code>i = 0..N-1</code> tracking <code>curEnd</code> and <code>farthest</code>. Whenever <code>i == curEnd</code>, we must pick an interval starting at &lt;= <code>curEnd</code>; by greedy exchange, picking the one maximizing <code>R</code> dominates all others. If <code>farthest &lt;= curEnd</code>, return <code>-1</code>.</li><li><strong>Part 2 — Why Greedy Fails with Cost:</strong> A longer interval might cost 1000 while two overlapping shorter intervals cost 10 each, breaking greedy choice.</li><li><strong>Part 3 — Weighted O(N log N) DP:</strong> Sort intervals by right endpoint <code>R</code> (or bucket by <code>R</code>). Define <code>dp[x]</code> = min cost to cover <code>[0, x]</code>. For an interval <code>[L, R]</code> with cost <code>c</code>, it extends any prefix ending in <code>[L, R]</code> (or <code>L-1</code> if discrete): <code>dp[R] = min(dp[R], min_{j in [L..R]} dp[j] + c)</code>. Maintain <code>dp[0..N]</code> in a min-Segment Tree for <code>O(log N)</code> range-min queries and point updates.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> unweighted; <code>O(N log N)</code> weighted with Segment Tree.</p>",
        "followUp": "Why is querying [L..R] rather than only dp[L] critical when continuous intervals [0, N] overlap at endpoints?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Distance-K Nodes & Shortest Path Reconstruction Between Arbitrary Tree Nodes",
        "prompt": "Given a binary tree with unique node values and targets A and B (A != B), design an algorithm to return all nodes at exact edge distance K from A and reconstruct the exact path from A to B without building a full O(N) undirected adjacency map.",
        "whyAsked": "Checks recursive distance-propagation invariants and O(H) auxiliary space mastery over brute-force parent-hash-map + BFS.",
        "answerHtml": "<p>Use a single DFS returning the upward distance from target <code>A</code> while collecting downward subtree nodes at complementary distances.</p><ul><li><strong>Distance-K Invariant (O(H) Space):</strong> Define <code>dfs(node)</code> returning distance from <code>node</code> to <code>A</code> (or <code>-1</code> if <code>A</code> is not in <code>node</code>&#39;s subtree). When <code>node == A</code>, collect downward at depth <code>K</code> and return <code>0</code>. If left child returns <code>d &gt;= 0</code>, then <code>node</code> is at distance <code>d + 1</code> from <code>A</code>: if <code>d + 1 == K</code>, emit <code>node</code>; otherwise collect downward inside the <em>right</em> child at depth <code>K - d - 2</code>. Symmetrically handle right child.</li><li><strong>A-to-B Path via LCA Stitching:</strong> Compute paths <code>root-&gt;A</code> and <code>root-&gt;B</code> on the fly (or find LCA first, then trace <code>LCA-&gt;A</code> reversed + <code>LCA-&gt;B</code>), avoiding parent maps over all <code>N</code> nodes.</li><li><strong>Edge Cases:</strong> Guard <code>K == 0</code> (returns <code>[A]</code>), <code>K &gt;= N</code> (empty list), and verify both <code>A</code> and <code>B</code> exist before stitching paths.</li></ul><pre><code>int dl = dfs(node.left);\nif (dl != -1) {\n  if (dl + 1 == k) res.add(node.val);\n  else collectDown(node.right, k - dl - 2, res);\n  return dl + 1;\n}</code></pre><p><strong>Complexity:</strong> <code>O(N)</code> time visiting each node O(1) times; <code>O(H)</code> stack space.</p>",
        "followUp": "How does the space complexity change if the tree is skewed (H = N) and recursion stack overflow is a constraint in production?"
      },
      {
        "topic": "Database Internals & MVCC",
        "difficulty": "Medium-Hard",
        "title": "Preventing Double-Coupon Redemption Under Read Committed vs Repeatable Read",
        "prompt": "A promo service lets users redeem a limited-budget coupon (max 1,000 redemptions total, 1 per user) inside Postgres/MySQL. Two concurrent requests from the same user or two users claiming the last unit run under READ COMMITTED. Explain the exact anomalies that break naive SELECT-then-UPDATE code and how to fix both cleanly.",
        "whyAsked": "Tests hands-on MVCC isolation semantics (lost update, write skew) rather than memorized ACID acronyms.",
        "answerHtml": "<p>Naive <code>SELECT remaining FROM coupons</code> followed by <code>UPDATE</code> suffers from lost updates under <code>READ COMMITTED</code> and even snapshot write skew under Postgres <code>REPEATABLE READ</code>.</p><ul><li><strong>Why Naive Code Fails:</strong> Two transactions read <code>remaining = 1</code> concurrently, both pass the application check, and both decrement — yielding <code>remaining = -1</code> (lost update) or violating the 1-per-user rule if checked via separate <code>SELECT COUNT(*)</code> under snapshot isolation (write skew).</li><li><strong>Single-Statement Atomic Update:</strong> Enforce total cap atomically at the row lock level: <code>UPDATE coupons SET remaining = remaining - 1 WHERE coupon_id = ? AND remaining &gt; 0 RETURNING remaining</code>. Under InnoDB/Postgres, the <code>UPDATE</code> acquires an exclusive row lock and re-evaluates the <code>WHERE</code> predicate against the latest committed row version.</li><li><strong>Per-User Uniqueness:</strong> Enforce a database <code>UNIQUE (coupon_id, user_id)</code> constraint on <code>coupon_redemptions</code> inside the same transaction; if insert throws unique-violation, roll back the decrement cleanly.</li></ul><p><strong>Gotcha:</strong> Relying purely on Postgres <code>REPEATABLE READ</code> without <code>FOR UPDATE</code> or conditional predicates will raise serialization errors only on conflicting updates to the <em>same</em> row, NOT write skew across separate insert rows.</p>",
        "followUp": "If 10,000 users claim the same popular coupon simultaneously, how do you avoid 10,000 transactions piling onto one MySQL row lock?"
      },
      {
        "topic": "Java Concurrency & Runtime",
        "difficulty": "Medium-Hard",
        "title": "Diagnosing G1GC Humongous Allocations & Unbounded ThreadPool OOMs",
        "prompt": "During a catalog spike, a Flipkart microservice suffers 4-second stop-the-world GC pauses followed by OutOfMemoryError despite 16 GB heap. Heap metrics show rapid Old Gen growth from 3 MB product-bundle JSON strings and Executors.newFixedThreadPool queues growing to 400,000 tasks. Diagnose both root causes and prescribe exact JVM fixes.",
        "whyAsked": "Probes JVM G1GC region mechanics and ExecutorService failure modes in high-throughput production services.",
        "answerHtml": "<p>Two classic JVM anti-patterns compound here: G1GC humongous object fragmentation and unbounded task queuing masking backpressure.</p><ul><li><strong>G1GC Humongous Allocations:</strong> In G1GC, any object exceeding 50% of a heap region (with 16 GB heap, region size is often 4–8 MB, so 3 MB JSON char/byte arrays hit humongous thresholds if region size is 4 MB) is allocated directly in Old Gen as contiguous humongous regions. They bypass Young Gen survivor spaces and trigger expensive Full GCs/mixed collections. Fix: stream JSON via Jackson streaming/pagination instead of giant DTO buffers, or tune <code>-XX:G1HeapRegionSize=16m</code> so 3 MB stays normal-region allocated.</li><li><strong>Unbounded ThreadPool Queue:</strong> <code>Executors.newFixedThreadPool</code> uses an unbounded <code>LinkedBlockingQueue</code>. When downstream DB slows down, incoming HTTP payloads stay pinned in 400k queued Runnables, exhausting heap.</li><li><strong>Bounded Backpressure Fix:</strong> Instantiate a custom <code>ThreadPoolExecutor</code> with a bounded <code>ArrayBlockingQueue</code> (e.g., 512) and a shedding policy (<code>AbortPolicy</code> returning HTTP 429/503 fast, or <code>CallerRunsPolicy</code> for non-HTTP batch workers).</li></ul><p><strong>Diagnostic Tooling:</strong> Confirm via GC logs (<code>-Xlog:gc*</code> looking for <code>Pause Young (Concurrent Start) (G1 Humongous Allocation)</code>) and <code>jmap -histo:live</code>.</p>",
        "followUp": "Why can CallerRunsPolicy on an HTTP servlet thread pool dangerously stall health-check endpoints and trigger cascading orchestrator restarts?"
      },
      {
        "topic": "Incident & Engineering Judgment",
        "difficulty": "Medium",
        "title": "Triaging a Checkout P99 Latency Spike While Service CPU Remains Below 30%",
        "prompt": "Ten minutes after a routine release, checkout P99 latency jumps from 180ms to 4.5s and error rates climb, yet service pod CPU is 25% and memory is flat. Walk through your live triage sequence, root-cause hypotheses, and immediate customer-impact mitigation.",
        "whyAsked": "Evaluates structured incident debugging (distinguishing I/O wait/lock contention from CPU saturation) and pragmatic production mitigation.",
        "answerHtml": "<p>Low CPU paired with soaring tail latency points immediately to blocking I/O waits, connection pool exhaustion, or downstream lock contention rather than compute bottlenecks.</p><ul><li><strong>Step 1 — Check Thread &amp; Pool Saturation:</strong> Inspect HikariCP <code>active</code>/<code>pending</code> connection metrics and JVM thread dumps (<code>WAITING</code> on <code>HikariPool.getConnection</code> or <code>RUNNABLE</code> in socket read). A missing timeout on a downstream HTTP client or unindexed query holds threads idle without burning CPU.</li><li><strong>Step 2 — Correlate Release Diff &amp; Downstream Dependencies:</strong> Check distributed traces (Jaeger/Zipkin) to isolate whether time is spent inside DB queries (lock waits / plan flip), Redis, or an external fraud/recommendation call added in the release.</li><li><strong>Step 3 — Mitigate Before Deep-Diving:</strong> If tied to the new release, trigger immediate canary/deployment rollback. Simultaneously shed non-critical synchronous enrichments (e.g., loyalty preview or cross-sell widgets) via feature flags or circuit breakers so core payment capture recovers within seconds.</li></ul><p><strong>Post-Incident Guardrail:</strong> Enforce strict socket connect/read timeouts, HikariCP <code>leak-detection-threshold</code>, and P99 latency alerts on individual downstream spans.</p>",
        "followUp": "How do you decide between rolling back immediately versus hot-patching a missing DB index when the release also included a schema migration?"
      }
    ],
    "experiences": [
      {
        "trackLabel": "On-Campus SDE-1 (Supply Chain & Fulfilment Track)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Hard",
        "verdict": "Offer Extended",
        "overview": "Tier-1 campus drive prioritizing a runnable, extensible 90-minute Machine Coding build in Round 2, followed by rigorous graph/tree problem solving and an architectural Hiring Manager loop.",
        "rounds": [
          {
            "name": "Round 1 — Online Assessment (HackerRank)",
            "duration": "90 mins",
            "summary": "3 Medium-Hard coding problems with strict partial-scoring hidden test suites. Solving 2.5+ problems cleanly within optimal time complexity secured shortlisting.",
            "actualQuestions": [
              "Minimum range covering at least one element from K sorted seller lists",
              "Minimum fountains required to cover corridor `[0..N]`",
              "Matrix shortest path with weighted portals (0-1 BFS)"
            ]
          },
          {
            "name": "Round 2 — Machine Coding + Live Code Review & Extension",
            "duration": "90 mins coding + 30 mins evaluation",
            "summary": "Built an executable console-driven Best-Selling Product Tracker with clean package separation (`model`, `repository`, `service`, `strategy`) and a working `Main` driver demonstrating Must-Have cases before touching bonus features. During the 30-minute review, the interviewer added a live return-rollback and blacklist twist.",
            "actualQuestions": [
              "Implement runnable Best-Selling Product Tracker with category Top-K and blacklist toggle",
              "Live extension: support partial returns and prevent negative net units without breaking existing ranking invariants"
            ]
          },
          {
            "name": "Round 3 — Problem Solving & DSA",
            "duration": "60 mins",
            "summary": "Two live coding problems typed in a shared IDE with full manual dry-runs on edge cases (single-node, skewed trees, missing targets).",
            "actualQuestions": [
              "Clockwise perimeter traversal of a binary tree without duplicate leaf prints",
              "All nodes at distance K from a target node without building an external adjacency map"
            ]
          },
          {
            "name": "Round 4 — Hiring Manager Round",
            "duration": "45 mins",
            "summary": "Deep dive into internship cache invalidation bugs, SQL vs Redis tradeoffs in past projects, and ownership under production incidents.",
            "actualQuestions": [
              "Walk through the hardest production bug you debugged and what observability signal caught it",
              "How would you redesign your internship queue consumer if traffic spiked 10x overnight?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium-Hard across OA and PS/DS (Heaps/K-way Merge, Greedy Intervals, 0-1 BFS, Binary Trees, Binary Search on Answer) targeting `O(N log K)` / `O(N)` bounds, plus a 90-minute local IDE runnable CLI Machine Coding build with zero compilation errors.",
          "**Core Subjects & System Design Depth:** Clean OOP/SOLID layering (`Entity`, `Repository`, `Service`, `Strategy` interfaces) and LLD concurrency safety (`TreeSet` re-indexing, `ReentrantLock` / `ConcurrentHashMap`) are tested live; HLD focuses on project-level Redis caching, Kafka consumers, and SQL vs NoSQL choices.",
          "**Real Round Eliminators & Traps:** Submitting uncompilable or partially broken Machine Coding, chasing Bonus requirements before finishing Must-Have workflows, or tightly coupling maps so the 30-minute live extension breaks existing ranking invariants.",
          "**Pre-Interview Preparation Checklist:** Practice 4–5 timed 90-minute Machine Coding prompts (Flipkart Daily, Splitwise, Auction, Cab Booking) with a full `Main` test driver; rehearse tree edge-case dry-runs (1-node, skewed, missing target) and internship architecture metrics."
        ]
      },
      {
        "trackLabel": "Flipkart GRiD Software Track -> Summer Intern PPO",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "Hackathon / Challenge Fast-Track",
        "difficulty": "Medium-Hard",
        "verdict": "PPO Converted",
        "overview": "Entered via the national Flipkart GRiD engineering challenge (MCQ + coding + prototype submission), then converted the summer internship into an SDE-1 PPO through production PR reviews and a fresh concurrency LLD round.",
        "rounds": [
          {
            "name": "Stage 1 — GRiD Screening Quiz & Coding Assessment",
            "duration": "75 mins",
            "summary": "Core CS fundamentals MCQs (OS, DBMS, OOP) paired with two algorithmic coding questions focused on sliding window bounds and greedy digit permutations.",
            "actualQuestions": [
              "Minimum window substring matching target frequency bounds",
              "Largest number strictly smaller than N with identical digit multiset"
            ]
          },
          {
            "name": "Stage 2 — Technical Interview (Intern Selection)",
            "duration": "60 mins",
            "summary": "Focused on live DSA implementation speed, Java Collections internals, and defending architectural choices from the hackathon prototype.",
            "actualQuestions": [
              "Print shortest path between two arbitrary nodes in a binary tree",
              "Explain `HashMap` collision resolution and how `equals`/`hashCode` breaks if keys mutate"
            ]
          },
          {
            "name": "Stage 3 — PPO Bar-Raiser & Manager Review",
            "duration": "60 mins",
            "summary": "End-of-internship evaluation reviewing production PR quality, p99 latency benchmarks, and a runnable LLD concurrency exercise with live extension.",
            "actualQuestions": [
              "Design a thread-safe priority job scheduler with aging and graceful `shutdown()` for catalog re-indexing tasks",
              "Defend why you chose asynchronous Kafka batching over synchronous REST retries in your intern project"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium to Medium-Hard (Sliding Window, Greedy/Next-Permutation variants, Binary Tree LCA/path stitching) with clean `O(N)` implementations, paired with concurrency-safe LLD coding during PPO bar-raiser.",
          "**Core Subjects & System Design Depth:** Deep Java internals (`HashMap` Java 8 treeification, `equals`/`hashCode`, `ReentrantLock` + `Condition`, `PriorityBlockingQueue`), OS/DBMS MCQs, and event-driven Kafka batching vs synchronous REST latency tradeoffs.",
          "**Real Round Eliminators & Traps:** Listing buzzword components in a GRiD deck without understanding failure modes, failing to quantify internship impact (p99 latency, throughput, test coverage), or missing busy-wait / starvation bugs in scheduler LLD.",
          "**Pre-Interview Preparation Checklist:** Audit every component of your hackathon/internship project down to retry policies and failure modes; implement a producer-consumer and priority scheduler using `ReentrantLock` and `Condition` without busy waiting."
        ]
      },
      {
        "trackLabel": "Off-Campus SDE-1 Drive (Catalog & Search)",
        "cycle": "2024–2025 Hiring Cycle",
        "driveType": "Off-Campus",
        "difficulty": "Hard",
        "verdict": "Rejected in Final Loop",
        "overview": "Strong competitive programming profile cleared HirePro OA and PS/DS easily, but stumbled in the 120-minute Machine Coding live extension and concurrency follow-up due to monolithic nested maps and skipped validation.",
        "rounds": [
          {
            "name": "Round 1 — HirePro Online Assessment",
            "duration": "90 mins",
            "summary": "Cleared all 3 coding questions within 65 minutes (strings, grid shortest path with obstacle budget, interval DP).",
            "actualQuestions": [
              "Minimum cost path in a weighted grid with obstacle removal budget",
              "Subarray partition minimizing maximum segment sum"
            ]
          },
          {
            "name": "Round 2 — Machine Coding Round (Live Demo & Extension)",
            "duration": "120 mins",
            "summary": "Built a Conference Room Allocation system in a single monolithic service file using nested `HashMap`s. Basic booking compiled, but the live extension for atomic 12-week recurring bookings and alternative slot suggestions introduced cascading state corruption.",
            "actualQuestions": [
              "Design runnable multi-building conference room booking with capacity matching",
              "Live extension: atomic recurring weekly slots (all-or-nothing) plus alternative time suggestions"
            ]
          },
          {
            "name": "Round 3 — DSA & CS Deep Dive",
            "duration": "60 mins",
            "summary": "Solved the grid + bitmask BFS problem smoothly, then got probed on why the earlier Machine Coding design would deadlock or double-book under concurrent callers.",
            "actualQuestions": [
              "Multi-checkpoint shortest walk on a grid (BFS + bitmask DP)",
              "How would you eliminate race conditions and deadlocks when locking multiple rooms atomically?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium-Hard to Hard in OA/DSA (BFS with state/bitmask, Binary Search on Answer, Interval DP), plus runnable 90–120 minute IDE Machine Coding capable of absorbing mid-review feature extensions cleanly.",
          "**Core Subjects & System Design Depth:** Strategy/Repository separation, half-open interval conflict detection (`TreeMap` `floorEntry`/`ceilingEntry`), and canonical lock ordering across multi-resource transactions to prevent deadlocks.",
          "**Real Round Eliminators & Traps:** Assuming a 100% OA score carries you through Flipkart when Machine Coding is written in a monolithic file with nested maps, skipped `[start, end)` validation, and brittle coupling that snaps on live extensions.",
          "**Pre-Interview Preparation Checklist:** Enforce strict package structure (`models`, `repo`, `strategy`, `service`, `exceptions`, `Main`) in every Machine Coding drill; always add boundary tests (`end == start`, invalid IDs, rollback on partial failure) in `Main`."
        ]
      }
    ]
  },
  "uber": {
    "qa": [
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "Geospatial Driver Indexing: Google S2 / H3 vs QuadTree for Live Dispatch",
        "prompt": "Design Uber&#39;s real-time driver location index ingesting GPS updates every 4 seconds from 5 million active drivers while serving sub-50ms k-nearest-driver queries. Compare QuadTree, Geohash, and Uber H3 hexagonal cells, and explain how you handle stale coordinates and shard hot spots.",
        "whyAsked": "Uber&#39;s foundational HLD probe tests geospatial indexing tradeoffs, write amplification under dynamic trees, and boundary distortion.",
        "answerHtml": "<p>Use a static hierarchical grid (H3 or S2) in a sharded in-memory geospatial store rather than a dynamically rebalancing QuadTree under 1.25M writes/sec.</p><ul><li><strong>Why H3 Beats QuadTree &amp; Geohash:</strong> QuadTrees suffer write-lock contention during split/merge rebalancing across 1.25M updates/sec. Geohashes have 8 neighbors with unequal corner distances (diagonal distortion). H3 hexagons have <strong>6 equidistant neighbors</strong>, making radial k-ring expansion clean and uniform.</li><li><strong>Write Path &amp; Partitioning:</strong> Partition the location service by city/coarse H3 resolution (e.g., Res 4/5 via consistent hashing / Ringpop). Each driver ping overwrites only their current entry in an in-memory map + per-cell driver set with a short TTL (e.g., 15s) to auto-evict dropped connections.</li><li><strong>Read Path (K-Nearest Query):</strong> Map rider lat/lng to H3 Res 8/9 cell; fetch drivers in the center cell plus <code>k-ring(1)</code> and <code>k-ring(2)</code> in parallel, then rank top candidates via road-network ETA (OSRM/contraction hierarchies) rather than raw Haversine distance.</li></ul><p><strong>Tradeoff:</strong> Choosing H3 Res 8 (~0.7 km2) balances cell cardinality against k-ring fan-out; sparse suburbs expand to larger k-rings dynamically.</p>",
        "followUp": "How do you avoid reading stale driver locations from the location cache when a driver just accepted another trip 300ms ago?"
      },
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "Dynamic Surge Pricing & Dispatch Matching Without Herd Oscillation",
        "prompt": "Design the surge pricing and trip-dispatch pipeline for a metro city during sudden rain. Demand spikes 8x in 3 minutes. How do you compute surge multipliers smoothly across adjacent zones, prevent \"cliff pricing\" at cell boundaries, and ensure two riders never lock the same driver?",
        "whyAsked": "Tests streaming window aggregation, spatial smoothing, and distributed offer locking under extreme demand spikes.",
        "answerHtml": "<p>Decouple streaming supply/demand computation from synchronous dispatch matching, using spatial smoothing and single-offer driver leases.</p><ul><li><strong>Streaming Surge Pipeline:</strong> Ingest rider app-open/request events and driver supply pings into Kafka, aggregated by Flink over 1–2 minute sliding windows per H3 hexagon.</li><li><strong>Preventing Cliff Pricing &amp; Oscillation:</strong> Smooth raw surge ratios across neighboring k-ring(1) cells using a weighted spatial kernel so drivers do not flock across a single street boundary chasing 2.5x vs 1.1x. Apply hysteresis (minimum delta + cooldown) before bumping multipliers.</li><li><strong>Batch Matching vs Greedy FIFO:</strong> Collect requests in 2–5 second city-zone batch windows and solve bipartite min-cost matching (minimizing total pickup ETA) instead of greedy FIFO, which improves global city wait times.</li><li><strong>Driver Offer Leasing:</strong> Acquire an exclusive short-lived lease (e.g., 15s offer TTL) on <code>driver_id</code> with a monotonic fencing token before pushing the offer over WebSocket/gRPC; if declined or expired, release immediately.</li></ul><p><strong>Key Guardrail:</strong> Attach a signed <code>surge_quote_id</code> with 3-minute TTL to the rider&#39;s upfront fare quote so price remains consistent between preview and booking confirmation.</p>",
        "followUp": "If a major concert ends and 20,000 riders open the app inside one H3 cell, how do you prevent surge Flink windows or dispatch matchers from hitting OOM or severe lag?"
      },
      {
        "topic": "Machine Coding & LLD",
        "difficulty": "Hard",
        "title": "Cab Reservation & Fleet Utilization Engine with Pluggable Dispatch Policies",
        "prompt": "Implement an in-memory Ride & Fleet Allocation system supporting driver registration, vehicle tiers (GO, PREMIER, XL), trip request matching, driver cancellation re-dispatch, and fleet utilization metrics. Mid-round twist: add scheduled advance rides that reserve drivers 30 minutes ahead without starving instant on-demand pickups.",
        "whyAsked": "Uber LLD evaluates clean state-machine modeling, interface-driven dispatch rules, and interval conflict handling for advance reservations.",
        "answerHtml": "<p>Separate vehicle inventory/availability intervals from matching strategies and enforce an explicit Trip lifecycle state machine.</p><ul><li><strong>State Machine &amp; Availability:</strong> Model <code>DriverStatus</code> (<code>OFFLINE</code>, <code>AVAILABLE</code>, <code>OFFER_PENDING</code>, <code>ON_TRIP</code>) alongside a per-driver <code>TreeMap&lt;Long, TimeSlot&gt;</code> for scheduled rides so instant pickups verify zero overlap with upcoming 30-minute lockouts.</li><li><strong>Strategy &amp; Filter Pipeline:</strong> Compose <code>CandidateFilter</code> (tier, capacity, no reservation conflict within buffer) with <code>DispatchScoringStrategy</code> (ETA weight + driver acceptance/rating + idle balance) and <code>SurgePricingStrategy</code>.</li><li><strong>Re-Dispatch on Cancellation:</strong> Keep an immutable list of rejected/cancelled driver IDs per <code>Trip</code> to exclude them on automatic re-match retries, capping retries before transitioning to <code>NO_DRIVERS_AVAILABLE</code>.</li></ul><pre><code>// Guarded instant-trip eligibility checks advance schedule buffer\nboolean isFreeForInstant(Driver d, long now, long estDuration) {\n  return d.status == AVAILABLE &amp;&amp; !d.schedule.hasConflict(now, now + estDuration + BUFFER_MS);\n}</code></pre><p><strong>Complexity:</strong> <code>O(K log K)</code> candidate scoring over <code>K</code> nearby drivers; <code>O(log S)</code> reservation overlap check per driver.</p>",
        "followUp": "How do you persist and recover pending advance-ride lockouts if the allocation service restarts 10 minutes before a scheduled airport pickup?"
      },
      {
        "topic": "System Design (LLD)",
        "difficulty": "Medium-Hard",
        "title": "Multi-Actor Food Delivery Order State Machine & Normalized vs Event Schema",
        "prompt": "Design the LLD state machine and database schema for a 4-actor delivery workflow (Eater, Restaurant, Courier, Support). Handle concurrent transitions (e.g., Eater cancels while Restaurant marks Food Ready) and support full timeline auditability.",
        "whyAsked": "Tests domain-driven state modeling, concurrency guards, and separating hot OLTP state from append-only audit logs.",
        "answerHtml": "<p>Model state transitions declaratively as an explicit transition table guarded by actor authorization and optimistic locking.</p><ul><li><strong>Transition Table:</strong> Map <code>(CurrentState, EventType, ActorRole) -&gt; NextState</code> plus side-effect hooks (e.g., <code>(PREPARING, CANCEL, EATER) -&gt; CANCELLED_WITH_FEE</code>, whereas <code>(READY_FOR_PICKUP, CANCEL, EATER)</code> is rejected or routed to Support).</li><li><strong>Dual Storage Schema:</strong> Keep a compact <code>orders</code> OLTP table storing current <code>status</code>, <code>version</code>, and actor IDs for fast reads, paired with an append-only <code>order_state_events(event_id, order_id, from_state, to_state, actor, idempotency_key, created_at)</code> table written in the same transaction.</li><li><strong>Courier Reassignment Decoupling:</strong> Separate <code>OrderFulfillmentState</code> from <code>CourierAssignmentState</code> so a courier cancelling mid-pickup triggers courier re-dispatch without cancelling the restaurant&#39;s preparation flow.</li></ul><p><strong>Key Gotcha:</strong> Coupling courier status and restaurant order status into a single enum creates combinatorial state explosion and breaks partial recovery.</p>",
        "followUp": "How would you expose real-time timeline updates to the Eater app without polling the OLTP orders table every 2 seconds?"
      },
      {
        "topic": "Networking & Edge Infrastructure",
        "difficulty": "Medium-Hard",
        "title": "Mobile Driver Telemetry over Lossy Cellular Networks: QUIC/HTTP3 vs TCP",
        "prompt": "Drivers in dense basements and moving vehicles experience frequent packet loss and Wi-Fi-to-4G handoffs. Explain why HTTP/2 over TCP stalls both GPS ping uploads and incoming trip-dispatch offers simultaneously, and how QUIC/HTTP3 plus client-side network engineering resolve this.",
        "whyAsked": "Uber deeply probes mobile-edge transport protocols, head-of-line blocking, and connection migration.",
        "answerHtml": "<p>Eliminate transport-layer head-of-line blocking and IP-bound socket resets by adopting QUIC over UDP alongside adaptive client telemetry buffering.</p><ul><li><strong>TCP Head-of-Line Blocking in HTTP/2:</strong> Although HTTP/2 multiplexes streams at the app layer, all streams share one kernel TCP byte stream. A single lost GPS ping packet stalls delivery of an independent high-priority trip-offer stream until TCP retransmits and reorders the missing segment.</li><li><strong>QUIC/HTTP3 Advantages:</strong> QUIC runs over UDP with independent per-stream delivery; packet loss on telemetry stream A never stalls trip-offer stream B. QUIC&#39;s <strong>Connection ID</strong> decouples the session from the 4-tuple <code>(srcIP, srcPort)</code>, enabling seamless 0-RTT migration when a phone switches from Wi-Fi to LTE without a fresh TCP+TLS handshake.</li><li><strong>Client Resilience:</strong> Buffer GPS points locally in a ring buffer during dead zones, batch-upload compressed deltas on reconnect, and apply jittered exponential backoff on push-channel reconnects to avoid thundering herds after tower outages.</li></ul><p><strong>Tradeoff:</strong> Some corporate/restrictive carrier NATs throttle UDP 443; production mobile gateways maintain an automatic fallback to HTTP/2 + TLS 1.3 over TCP.</p>",
        "followUp": "Why do short UDP NAT binding timeouts on mobile carriers force keep-alive tuning for QUIC dispatch push channels?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Constrained Battery Matrix Shortest Path via State-Space Dijkstra",
        "prompt": "Given an R x C city grid where each cell has travel cost and either a charging station (resets battery to max capacity B) or road segments draining 1 battery unit per step, find the minimum-cost path from start to destination. Prove why standard 2D visited[r][c] Dijkstra fails and derive the pruned state-space invariant.",
        "whyAsked": "Classic Uber graph/Dijkstra twist testing state-graph expansion and dominance pruning.",
        "answerHtml": "<p>Expand graph vertices into <code>(row, col, battery)</code> states and prune strictly dominated arrivals.</p><ul><li><strong>Why 2D Dijkstra Fails:</strong> Reaching cell <code>(r, c)</code> earlier with lower cost but <code>battery = 1</code> might strand you before the next charger, whereas arriving slightly costlier with <code>battery = 5</code> succeeds. Cost and remaining battery are incomparable without tracking the extra state dimension.</li><li><strong>Dominance Pruning Invariant:</strong> In Dijkstra (non-negative step costs), states pop in monotonically non-decreasing order of <code>cost</code>. Maintain <code>maxBatterySeen[r][c]</code> (initialized to -1). When popping <code>(cost, r, c, bat)</code>: if <code>bat &lt;= maxBatterySeen[r][c]</code>, prune immediately — we already visited <code>(r, c)</code> with &lt;= cost AND &gt;= battery, which strictly dominates the current path. Otherwise update <code>maxBatterySeen[r][c] = bat</code>.</li><li><strong>Charging Transition:</strong> At a charging cell, transition directly to <code>nextBat = B</code> (or allow partial charge if charging cost is linear per unit).</li></ul><pre><code>if (cur.bat &lt;= maxBat[cur.r][cur.c]) continue; // strictly dominated\nmaxBat[cur.r][cur.c] = cur.bat;</code></pre><p><strong>Complexity:</strong> <code>O(R * C * B * log(R * C * B))</code> worst case, dramatically reduced in practice by dominance pruning.</p>",
        "followUp": "What changes if charging costs k dollars per unit of battery instead of being free, so full charging at every station is no longer always optimal?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Burst Balloons & Interval DP Subproblem Independence Proof",
        "prompt": "Given N balloons with coin values nums[i], bursting balloon i yields nums[left] * nums[i] * nums[right] coins. Derive the interval DP recurrence, prove why choosing the LAST balloon to burst makes subproblems independent while choosing the FIRST fails, and analyze complexity.",
        "whyAsked": "Tests deep dynamic programming formulation: inverting transition order to eliminate cross-boundary dependencies.",
        "answerHtml": "<p>Invert the perspective from \"which balloon bursts first\" to \"which balloon bursts <em>last</em> inside open interval <code>(l, r)</code>\".</p><ul><li><strong>Why First-Burst Fails:</strong> If you burst index <code>k</code> first, neighbors <code>k-1</code> and <code>k+1</code> become adjacent, coupling the left and right subproblems so neither can be solved independently.</li><li><strong>Last-Burst Independence Proof:</strong> Pad <code>A = [1, ...nums, 1]</code> of length <code>N + 2</code>. Let <code>dp[l][r]</code> be the maximum coins obtained by bursting all balloons strictly inside open bounds <code>(l, r)</code>, assuming boundaries <code>l</code> and <code>r</code> remain intact throughout. If <code>k</code> (<code>l &lt; k &lt; r</code>) is the <em>last</em> balloon burst inside <code>(l, r)</code>, all balloons in <code>(l, k)</code> and <code>(k, r)</code> are already gone when <code>k</code> pops — so <code>k</code>&#39;s neighbors are guaranteed to be <code>A[l]</code> and <code>A[r]</code>!</li><li><strong>Recurrence:</strong> <code>dp[l][r] = max_{l &lt; k &lt; r} (dp[l][k] + dp[k][r] + A[l] * A[k] * A[r])</code>, iterated by increasing interval length <code>len = 2..N+1</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N^3)</code> time and <code>O(N^2)</code> space.</p>",
        "followUp": "If each burst has a multiplier cap or balloons can be adjacent-merged with addition instead of multiplication, when does Knuth optimization reduce O(N^3) to O(N^2)?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Max Sum Picking K Elements from Fronts of N Queues (Prefix-Knapsack Proof)",
        "prompt": "Given N queues (arrays) of varying lengths and an integer K, in each step you may pop the front element of any non-empty queue. Maximize the sum of K popped elements. Prove why greedy fails and derive the exact DP complexity bound.",
        "whyAsked": "Frequently asked at Uber to test multi-choice knapsack reduction and tight amortized complexity analysis.",
        "answerHtml": "<p>Reduce front-popping to choosing a prefix length from each queue via grouped knapsack DP.</p><ul><li><strong>Why Greedy Fails:</strong> Queue A might have <code>[1, 1000]</code> and Queue B <code>[10, 10]</code> with <code>K = 2</code>. Greedy picks <code>10 + 10 = 20</code>, missing <code>1 + 1000 = 1001</code> buried behind a small gatekeeper.</li><li><strong>Grouped Knapsack Formulation:</strong> Precompute prefix sums <code>pref[i][t]</code> for taking the first <code>t</code> elements of queue <code>i</code>. Let <code>dp[c]</code> be the max sum picking <code>c</code> total elements so far. For each queue <code>i</code> of length <code>L_i</code>, iterate <code>c</code> downward from <code>K</code> to <code>1</code>, trying prefix take <code>t = 1..min(c, L_i)</code>: <code>dp[c] = max(dp[c], dp[c - t] + pref[i][t])</code>.</li><li><strong>Tight Complexity Proof:</strong> Summing inner work across all queues gives <code>sum_i (K * min(K, L_i)) &lt;= K * sum_i L_i = O(K * TotalElements)</code> (and at most <code>O(N * K^2)</code>), far tighter than naive <code>O(N * K * maxLen)</code>.</li></ul><pre><code>for (int[] q : queues) {\n  for (int c = k; c &gt;= 1; c--) {\n    int pref = 0;\n    for (int t = 1; t &lt;= Math.min(c, q.length); t++) {\n      pref += q[t - 1];\n      dp[c] = Math.max(dp[c], dp[c - t] + pref);\n    }\n  }\n}</code></pre><p><strong>Complexity:</strong> <code>O(K * min(TotalElements, N * K))</code> time; <code>O(K)</code> space.</p>",
        "followUp": "What changes if you can pop from EITHER the front OR the back of each queue (a deque)?"
      },
      {
        "topic": "Database Internals & MVCC",
        "difficulty": "Hard",
        "title": "SQL vs NoSQL Consistency Tradeoffs: Trip Billing Ledger vs Driver Telemetry",
        "prompt": "Uber uses strongly consistent relational/NewSQL storage for trip fares and payments, while driver GPS pings and trip-history archives use NoSQL (Cassandra/Schemaless). Justify this split using CAP/PACELC tradeoffs, and explain how you handle an edit-fare adjustment racing with trip completion.",
        "whyAsked": "Probes concrete distributed database tradeoffs rather than vague \"SQL is structured, NoSQL scales\" generalizations.",
        "answerHtml": "<p>Partition storage strictly by consistency and write-pattern invariants rather than trying to force one engine onto both workloads.</p><ul><li><strong>Driver Telemetry (AP / PA-EL under PACELC):</strong> Millions of ephemeral 4-second GPS writes tolerate brief stale reads (eventual consistency) but must never block availability during cross-AZ partitions. Wide-column LSM stores (Cassandra) turn high-rate updates into sequential append-only memtable/SSTable writes without lock contention.</li><li><strong>Trip Billing &amp; Fare Ledger (CP / PC-EC):</strong> Financial settlements, toll adjustments, and driver payouts forbid lost updates or double charges. Use transactional SQL/Spanner with ACID serializable or repeatable-read row locks and idempotency keys.</li><li><strong>Handling Completion vs Adjustment Race:</strong> Make the trip ledger append-only: initial fare creates a base entry, and post-trip toll/wait-time adjustments append delta rows keyed by <code>(trip_id, adjustment_reason)</code> rather than overwriting the base column in place.</li></ul><p><strong>Key Gotcha:</strong> Running secondary analytical range queries directly on Cassandra without proper partition-key bucketing (<code>(city_id, day_bucket)</code>) creates massive tombstones and coordinator OOMs.</p>",
        "followUp": "Why do frequent DELETEs or TTL expirations in Cassandra degrade read latency via tombstone accumulation, and how do you mitigate it?"
      },
      {
        "topic": "Distributed Concurrency & Consensus",
        "difficulty": "Medium-Hard",
        "title": "Distributed Driver Dispatch Locking & Fencing Tokens Against GC Pauses",
        "prompt": "Suppose Uber uses a Redis SET NX PX lock to ensure only one dispatcher assigns a driver at a time. Worker A acquires the lock with a 5-second TTL, hits a 7-second JVM GC pause, and wakes up thinking it still holds the lock while Worker B already reassigned the driver. How do fencing tokens solve this?",
        "whyAsked": "Tests deep understanding of distributed lock safety failures (Kleppmann critique) and monotonic fencing enforcement.",
        "answerHtml": "<p>A lease TTL alone provides liveness, NOT mutual exclusion across arbitrary process pauses; safety requires the storage/state tier to validate a monotonic fencing token.</p><ul><li><strong>Why Redis SET NX Fails Alone:</strong> When Worker A resumes after its 7s GC pause, its local clock check passed before the pause; it fires an assignment write to the Trip/Driver store, overwriting Worker B&#39;s newer assignment.</li><li><strong>Fencing Token Protocol:</strong> The lock service (ZooKeeper zxid, etcd revision, or Redis Lua <code>INCR</code> counter) returns a strictly increasing integer token <code>T</code> on every lock acquisition (Worker A gets <code>T = 41</code>, Worker B gets <code>T = 42</code>).</li><li><strong>Storage-Side Validation:</strong> Every write to the Driver Dispatch store includes <code>T</code> and executes an atomic conditional check: <code>UPDATE driver_dispatch SET trip_id = ?, fence_token = ? WHERE driver_id = ? AND fence_token &lt; ?</code>. Worker A&#39;s late write with <code>T = 41</code> is deterministically rejected because <code>42</code> was already committed.</li></ul><p><strong>Gotcha:</strong> Even Redlock over 5 Redis nodes does NOT protect against GC pauses after lock acquisition without storage-enforced fencing tokens.</p>",
        "followUp": "If your lock server is a single Redis instance that restarts and resets its INCR counter, how do you preserve fencing monotonicity?"
      },
      {
        "topic": "Go & Runtime Internals",
        "difficulty": "Medium-Hard",
        "title": "Diagnosing Go Goroutine Leaks, Unbuffered Channel Deadlocks & Timer Retention",
        "prompt": "A Go dispatch service spawns goroutines to fan out ETA lookups across 5 candidate drivers with a 40ms timeout. Over 24 hours, RSS memory climbs linearly to OOM and pprof shows 400,000 parked goroutines. Identify the exact channel/timer bugs causing this leak and fix them.",
        "whyAsked": "Uber heavily uses Go for high-concurrency dispatch/telemetry backends; interviewers test real goroutine lifecycle leaks.",
        "answerHtml": "<p>Timeout fan-outs leak goroutines whenever slow workers block forever sending results to an abandoned unbuffered channel.</p><ul><li><strong>Bug 1 — Unbuffered Channel Leak on Timeout:</strong> If the parent returns after <code>&lt;-ctx.Done()</code> (40ms), the 4 remaining slow RPC goroutines finish at 120ms and block permanently trying to send <code>resCh &lt;- eta</code> because nobody is reading <code>resCh</code> anymore. Fix: size the buffered channel to match worker count (<code>make(chan Result, numWorkers)</code>) OR select on <code>case resCh &lt;- eta: case &lt;-ctx.Done():</code>.</li><li><strong>Bug 2 — <code>time.After</code> in Loops:</strong> Calling <code>time.After(40 * time.Millisecond)</code> inside a recurring <code>select</code> loop allocates a new runtime timer that cannot be GC&#39;d until it fires. Fix: reuse a single <code>time.NewTimer</code> with explicit <code>Stop()</code> + channel drain.</li><li><strong>Bug 3 — Missing Context Propagation:</strong> Passing <code>context.Background()</code> to downstream HTTP/gRPC calls lets timed-out sockets linger past the 40ms SLA.</li></ul><pre><code>select {\ncase resCh &lt;- eta:\ncase &lt;-ctx.Done():\n  return // guarantees zero goroutine leak on parent timeout\n}</code></pre><p><strong>Verification:</strong> Inspect <code>/debug/pprof/goroutine?debug=2</code> and run tests with <code>goleak</code> in CI.</p>",
        "followUp": "Why must you drain a reused Go time.Timer channel after Stop() returns false before calling Reset()?"
      },
      {
        "topic": "Incident & Engineering Judgment",
        "difficulty": "Medium",
        "title": "Reconciling an Erroneous Surge Multiplier Deploy Overcharging Airport Trips",
        "prompt": "A config push accidentally sets surge floor to 3.5x across an entire metro airport zone for 18 minutes before alerting fires. Describe your immediate containment, customer refund reconciliation strategy, and safeguard design to prevent recurrence.",
        "whyAsked": "Assesses crisis triage speed, financial reconciliation correctness, and automated blast-radius guardrails.",
        "answerHtml": "<p>Contain ongoing exposure within seconds via feature-flag/config rollback before touching historical data, then reconcile asynchronously with strict idempotency.</p><ul><li><strong>Immediate Containment:</strong> Trigger automated config rollback (or emergency surge cap override to 1.0x) rather than waiting for a full code build-and-deploy cycle. Communicate transparently with Support ops so riders aren&#39;t misrouted.</li><li><strong>Idempotent Asynchronous Refund Job:</strong> Query affected completed/in-progress trips in the exact <code>[t_start, t_end]</code> window and airport geofence. Recompute expected non-buggy fare, compute delta, and append an idempotent <code>SURGE_CORRECTION_REFUND</code> ledger credit keyed by <code>(trip_id, incident_id)</code>; rate-limit payment gateway refund calls so refunds don&#39;t DDOS live checkout traffic.</li><li><strong>Preventive Guardrails:</strong> Add hard sanity bounds in config validators (e.g., max floor cap), canary rollout to 1% of hexagons with anomaly rollback on P95 surge jump &gt; 2 sigma, and dual-approval for pricing config changes.</li></ul><p><strong>Key Principle:</strong> Decouple dynamic pricing configs from code deploys, but treat pricing configs with the same canary/rollback rigor as binary releases.</p>",
        "followUp": "For trips still in-progress when the rollback lands, should you honor the lower corrected fare or wait until trip completion?"
      }
    ],
    "experiences": [
      {
        "trackLabel": "On-Campus SDE-1 (Core Mobility & Dispatch)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Hard",
        "verdict": "Offer Extended",
        "overview": "High-bar on-campus loop driven by CodeSignal OA speed, live state-space Graph/DP coding on CodePair, a dedicated concurrency LLD/BPS round, and Geo-distributed system reasoning in the HM round.",
        "rounds": [
          {
            "name": "Round 1 — CodeSignal Online Assessment",
            "duration": "70–90 mins",
            "summary": "4 speed-calibrated questions ramping from array simulation to two Hard DP/Graph problems. Clearing full test cases on 3.5–4 problems quickly was critical to beat the CodeSignal cutoff.",
            "actualQuestions": [
              "Shortest path in city grid with timed road closures and EV battery constraint",
              "Maximum sum picking K elements from fronts of N queues",
              "Burst balloons variant with fixed multiplier rules"
            ]
          },
          {
            "name": "Round 2 — DSA Technical Interview 1",
            "duration": "60 mins",
            "summary": "Live executable coding in HackerRank CodePair. Interviewer expected optimal complexity and self-written edge-case assertions without hints.",
            "actualQuestions": [
              "Minimum initial battery to traverse a grid with negative and positive cells (Dungeon Game DP)",
              "Word Ladder II returning all shortest transformation sequences without MLE"
            ]
          },
          {
            "name": "Round 3 — LLD / BPS Concurrency & Schema Round",
            "duration": "60 mins",
            "summary": "Modeled a concurrent Cab Reservation & Fleet Utilization Engine with advance scheduling lockouts, then wrote the SQL schema and locking strategy to stop double-dispatch.",
            "actualQuestions": [
              "Design a Cab Reservation & Fleet Utilization Allocation Engine supporting instant and advance rides",
              "How do you prevent race conditions between two dispatchers locking the same driver concurrently?"
            ]
          },
          {
            "name": "Round 4 — Hiring Manager & Geo-Architecture Round",
            "duration": "45 mins",
            "summary": "Evaluated high-scale geospatial driver tracking tradeoffs (H3/QuadTree, Redis vs Postgres billing), Kafka event pipelines, and p99 incident triage.",
            "actualQuestions": [
              "Compare QuadTree vs H3 hexagonal cells and explain Redis vs PostgreSQL for live GPS pings vs trip billing",
              "Walk through how you would debug a sudden p99 dispatch spike after a deployment"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium-Hard to Hard under severe CodeSignal OA time pressure (4 problems in 70–90 mins; `>= 3.5` solved cleanly), targeting Graphs/State-Space Dijkstra, Grid BFS, Intervals/Line Sweep, Tries, and Interval DP in executable CodePair.",
          "**Core Subjects & System Design Depth:** Concurrency-safe LLD (driver state machines, `TreeMap` schedule lockouts, optimistic/pessimistic locks, Rate Limiter) plus Geo-distributed HLD concepts (H3 vs QuadTree/Geohash, Kafka surge windows, sharded location stores).",
          "**Real Round Eliminators & Traps:** Dropping CodeSignal score due to slow pacing on Q1/Q2, hitting MLE on Word Ladder II, or stopping at passive OOP class diagrams in LLD without specifying SQL constraints, indexes, and race-condition locks.",
          "**Pre-Interview Preparation Checklist:** Drill timed 70-minute 4-problem CodeSignal mocks; master multi-dimensional Dijkstra/BFS and Interval DP; practice writing runnable LLD with explicit concurrency locks and H3/QuadTree geospatial HLD comparisons."
        ]
      },
      {
        "trackLabel": "Uber She++ / Summer Intern -> PPO Conversion",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "Hackathon / Challenge Fast-Track",
        "difficulty": "Medium-Hard",
        "verdict": "PPO Converted",
        "overview": "Selected via diversity coding challenge and technical interviews for a 10-week internship on rider pricing telemetry, converting to an SDE-1 offer via a production-spec design review and LLD state-machine round.",
        "rounds": [
          {
            "name": "Round 1 — HackerRank Screening Test",
            "duration": "75 mins",
            "summary": "3 Medium-Hard DSA problems emphasizing sliding window rate limiters, prefix sums, and multi-source grid BFS.",
            "actualQuestions": [
              "Sliding window rate limiter simulation over timestamp logs",
              "Multi-source BFS shortest distance to nearest charging hub"
            ]
          },
          {
            "name": "Round 2 — Technical DSA + CS Core",
            "duration": "60 mins",
            "summary": "Evaluated clean DP formulation alongside OS concurrency primitives and database locking semantics.",
            "actualQuestions": [
              "Maximize points across N queues picking K items from fronts",
              "Explain thread starvation, deadlocks, and how optimistic locking works in SQL"
            ]
          },
          {
            "name": "Round 3 — PPO Final Engineering Review",
            "duration": "60 mins",
            "summary": "Presented intern project design doc (Kafka consumer idempotency, surge window aggregation, observability) plus an LLD food-order state machine exercise.",
            "actualQuestions": [
              "Design the state transitions, concurrency guards, and schema for a Food Delivery Order Engine",
              "What happens if your Kafka consumer crashes right after updating Postgres but before committing offset?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium-Hard (Sliding Window logs, Multi-source Grid BFS, Prefix Sum, Queue/Knapsack DP) with clean invariant explanation before typing executable code.",
          "**Core Subjects & System Design Depth:** Explicit LLD state machines with optimistic `version` guards, OS concurrency (starvation, deadlocks), and streaming Kafka at-least-once delivery paired with DB idempotency keys.",
          "**Real Round Eliminators & Traps:** Jumping straight into code without validating constraints, or presenting an intern project doc without documenting failure modes, DLQs, and duplicate-delivery reconciliation.",
          "**Pre-Interview Preparation Checklist:** Structure every intern/project review around a formal design doc (SLAs, failure modes, Kafka offset/DB idempotency); rehearse multi-source BFS and interval/sliding-window implementations."
        ]
      },
      {
        "trackLabel": "Off-Campus SDE-1 (Uber Eats Platform)",
        "cycle": "2024–2025 Hiring Cycle",
        "driveType": "Off-Campus",
        "difficulty": "Hard",
        "verdict": "Rejected in Final Loop",
        "overview": "Referral-backed off-campus candidate cleared both Graph/Interval/DP DSA rounds cleanly, but failed the deciding LLD & System Design round due to missing concurrency guards and weak geospatial vs transactional storage choices.",
        "rounds": [
          {
            "name": "Round 1 — DSA Technical Round",
            "duration": "60 mins",
            "summary": "Solved dynamic MST edge-addition query and overlapping trip interval fleet-size calculation cleanly in C++.",
            "actualQuestions": [
              "Incremental MST update cost when proposing new weighted edges",
              "Minimum fleet size needed for overlapping trip intervals (Line Sweep / Min-Heap)"
            ]
          },
          {
            "name": "Round 2 — DSA Technical Round 2",
            "duration": "60 mins",
            "summary": "Solved Burst Balloons interval DP and directed weighted graph cycle detection with minor boundary hint.",
            "actualQuestions": [
              "Burst Balloons optimal coin maximization",
              "Detect cycle and shortest path in directed weighted graph"
            ]
          },
          {
            "name": "Round 3 — LLD & System Design (Deciding Round)",
            "duration": "60 mins",
            "summary": "Sketched Food Delivery Order classes quickly, but referenced live mutable menu prices via foreign key, omitted idempotency keys on payment/courier transitions, and chose Cassandra for financial settlement without explaining quorum or geospatial H3 indexing for courier tracking.",
            "actualQuestions": [
              "Design Food Delivery Order State & Concurrent Transition Schema",
              "Justify SQL vs NoSQL + H3 geospatial indexing for order ledger vs live courier GPS pings"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Hard mastery on Graphs (MST, Dijkstra, cycle detection), Intervals/Line Sweep, and Interval DP in executable CodePair with zero memory/TLE mistakes.",
          "**Core Subjects & System Design Depth:** Transactional ACID SQL schemas (immutable price snapshots, idempotent state transitions) vs high-write geospatial H3/in-memory stores + Kafka pipelines for 4-second GPS telemetry.",
          "**Real Round Eliminators & Traps:** Treating Uber as a pure CP loop and failing the LLD/BPS design gate by referencing mutable catalog prices, skipping lock/idempotency guards, or misapplying NoSQL to financial state.",
          "**Pre-Interview Preparation Checklist:** Practice designing full end-to-end order/ride state machines with SQL DDL + optimistic locks, and review Uber H3 geospatial indexing, surge smoothing, and Kafka dispatch pipelines."
        ]
      }
    ]
  },
  "phonepe": {
    "qa": [
      {
        "topic": "Networking & Distributed Ledger",
        "difficulty": "Hard",
        "title": "Idempotent Double-Entry UPI Payment Ledger & Exactly-Once Settlement",
        "prompt": "Design PhonePe&#39;s core payment ledger supporting P2P/merchant UPI transfers at 10,000+ TPS. Mobile clients frequently retry timed-out payment requests over flaky networks. Guarantee zero double-debits, zero phantom credits, and mathematically verifiable reconciliation.",
        "whyAsked": "PhonePe&#39;s signature FinTech probe: double-entry accounting invariants combined with idempotent API execution and NPCI async callbacks.",
        "answerHtml": "<p>Combine an immutable double-entry journal where every transaction sums to zero with an idempotency state machine enforced at the DB unique-key layer.</p><ul><li><strong>Double-Entry Invariant:</strong> Never just update <code>balance = balance - amt</code>. For every transfer, insert balanced rows inside a single ACID transaction: <code>DEBIT(payer_escrow, +amt)</code> and <code>CREDIT(payee_escrow, +amt)</code> sharing a <code>txn_id</code>. Periodic auditors verify <code>SUM(credits) - SUM(debits) == 0</code> per transaction.</li><li><strong>Idempotency State Machine:</strong> Require client-generated <code>idempotency_key</code> stored with a <code>UNIQUE</code> index and payload hash. On retry: if hash mismatches, return <code>422</code>; if state is <code>PENDING_NPCI</code>, return current pending status without re-calling NPCI; if <code>SUCCESS</code>/<code>FAILED</code>, replay the stored response deterministically.</li><li><strong>Balance Materialization:</strong> Update materialized wallet balance rows in the same local transaction only when moving out of <code>PENDING</code>, acquiring locks in canonical account order to prevent deadlocks.</li></ul><pre><code>INSERT INTO ledger_entries (txn_id, account_id, direction, amount_paise)\nVALUES (:id, :payer, 'DEBIT', :amt), (:id, :payee, 'CREDIT', :amt);</code></pre><p><strong>Key Gotcha:</strong> Caching idempotency responses only in Redis fails if Redis evicts keys or restarts mid-flight; always anchor the canonical idempotency key in the relational ledger DB.</p>",
        "followUp": "If a user initiates two separate Rs 500 transfers with different idempotency keys 50ms apart while holding Rs 600, how do you prevent negative balance?"
      },
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "Saga Outbox Pattern vs 2PC Across Wallet, Bank Switch & Cashback Rewards",
        "prompt": "A PhonePe merchant payment deducts Rs 100 from Wallet, charges Rs 400 via UPI Bank Switch, and credits Rs 25 Cashback on success. Explain why Two-Phase Commit (2PC) fails across these services, and design a resilient Saga + Transactional Outbox pipeline.",
        "whyAsked": "Tests distributed transaction tradeoffs across external third-party boundaries (NPCI/Banks) where XA/2PC locks are impossible.",
        "answerHtml": "<p>2PC is unusable because external bank switches do not participate in XA prepare/commit protocols and holding DB locks across 5–10s bank latencies collapses throughput.</p><ul><li><strong>Orchestrated Saga Workflow:</strong> Break the flow into forward steps and explicit compensations: (1) Hold Rs 100 in Wallet (<code>WALLET_HOLD</code>); (2) Call Bank Switch for Rs 400; (3a) On Bank Success, confirm Wallet hold (<code>CAPTURE</code>) and emit <code>REWARD_ELIGIBLE</code>; (3b) On Bank Failure/Timeout-Reconciled-Failed, run compensating <code>RELEASE_HOLD</code> on Wallet.</li><li><strong>Transactional Outbox Guarantee:</strong> Whenever Wallet or Order service commits a local state change, write the next Saga command into an <code>outbox_events</code> table in the <em>same</em> local ACID commit. A CDC relay (Debezium) publishes reliably to Kafka, guaranteeing at-least-once Saga progression even if pods crash right after commit.</li><li><strong>Semantic Lock Isolation:</strong> Use an explicit <code>HOLD</code> balance bucket rather than mutating <code>available_balance</code> blindly, preventing dirty reads or overdrafts while the Saga is in flight.</li></ul><p><strong>Tradeoff:</strong> Sagas surrender strict isolation (intermediate holds are visible) in exchange for high availability and non-blocking external calls.</p>",
        "followUp": "What happens if the Bank Switch times out after 10s, the Saga releases the Wallet hold, and NPCI later sends a delayed SUCCESS callback?"
      },
      {
        "topic": "Networking & Distributed Ledger",
        "difficulty": "Hard",
        "title": "Multi-Switch Gateway Failover, mTLS & HMAC-SHA256 Webhook Verification",
        "prompt": "PhonePe integrates with multiple sponsor bank switches for UPI routing. Design the outbound mTLS + dynamic failover router and the inbound webhook verification pipeline protecting against signature forgery, timing attacks, and replay attacks.",
        "whyAsked": "Probes production FinTech network security (mTLS, HMAC constant-time verify, replay windows) and smart gateway failover.",
        "answerHtml": "<p>Combine passive health-scored switch routing with mutual TLS transport and replay-hardened HMAC payload verification.</p><ul><li><strong>Smart Switch Failover:</strong> Maintain per-switch sliding-window metrics (success rate, P95 latency, HTTP 5xx/timeout ratio) over 30s buckets. Route traffic via weighted round-robin; trip a local circuit breaker on sustained degradation while sending 1–2% canary probes to detect recovery without stampeding a recovering bank switch.</li><li><strong>Zero-Downtime mTLS:</strong> Terminate mTLS at the egress/ingress gateway with automated short-lived X.509 certificate rotation (dual active truststore overlap) so certificate expiry never drops NPCI traffic.</li><li><strong>Hardened HMAC Webhook Verification:</strong> Compute <code>HMAC_SHA256(secret, timestamp + \".\" + rawBodyBytes)</code> over exact raw wire bytes (never re-serialized JSON, which changes whitespace/key ordering). Compare digests using <code>MessageDigest.isEqual</code> (constant-time) to block timing side-channels, reject timestamps older than +/- 300s, and deduplicate <code>event_id</code> in Redis/DB to block replays.</li></ul><p><strong>Key Gotcha:</strong> Always support two active webhook secrets during key rotation (<code>current</code> and <code>previous</code>) before retiring old credentials.</p>",
        "followUp": "Why must you avoid calling String.equals() when comparing HMAC signatures in Java/Node backends?"
      },
      {
        "topic": "System Design (HLD)",
        "difficulty": "Medium-Hard",
        "title": "Circuit Breakers, Bulkheads & Preventing Retry Storms on Bank Brownouts",
        "prompt": "One major issuer bank (say 25% of UPI volume) begins timing out at 8 seconds instead of responding in 200ms. Without isolation, all Tomcat/Netty worker threads block on that bank, crashing payments for healthy banks too. Design the bulkhead, circuit breaker, and retry budget controls.",
        "whyAsked": "Tests fault isolation patterns that keep healthy payment rails alive during partial downstream brownouts.",
        "answerHtml": "<p>Isolate blast radius per bank switch using bulkheads, fail fast with circuit breakers, and enforce bounded retry budgets.</p><ul><li><strong>Per-Bank Bulkheads:</strong> Assign isolated semaphores or bounded thread/connection pools per sponsor bank (e.g., max 150 concurrent in-flight calls to Bank A). When Bank A stalls at 8s, requests beyond 150 immediately fail fast with <code>BulkheadFull</code> without touching threads serving Bank B or C.</li><li><strong>Count/Time-Window Circuit Breaker:</strong> Configure Resilience4j with a sliding window (e.g., 100 calls, 50% slow-call threshold &gt; 2s or failure rate &gt; 40%) to trip <code>OPEN</code> for 20s, failing instantaneously at sub-millisecond cost while allowing 5 <code>HALF_OPEN</code> probes to test recovery.</li><li><strong>Stopping Retry Storms:</strong> Never auto-retry timed-out bank debit calls blindly (risks double debit or queue amplification). Allow automatic rerouting only on clean pre-connect / <code>503</code> rejections through an alternate healthy switch, capped by a global token-bucket retry budget (&lt; 10% traffic).</li></ul><p><strong>Result:</strong> Healthy banks continue operating at 200ms SLA while the degraded issuer is gracefully shed and surfaced in UI.</p>",
        "followUp": "How do you tune slow-call thresholds differently during daytime peak vs 3 AM low-volume maintenance windows so 3 slow requests do not falsely trip the breaker?"
      },
      {
        "topic": "Machine Coding & LLD",
        "difficulty": "Hard",
        "title": "Splitwise Group Expense Simplifier & Concurrent Edit Versioning",
        "prompt": "Implement a Splitwise backend supporting EQUAL, EXACT, and PERCENT splits, per-pair balances, and a simplifyGroupDebts(groupId) engine that minimizes total settlement transfers. Extend it to handle concurrent expense additions to the same group safely without global locking.",
        "whyAsked": "Classic PhonePe machine coding test assessing exact integer currency arithmetic, graph debt simplification, and optimistic concurrency.",
        "answerHtml": "<p>Represent all currency in integer paise (never floats), decouple split validation via Strategy pattern, and simplify net balances rather than individual edges.</p><ul><li><strong>Strategy &amp; Remainder Precision:</strong> Validate splits upfront (<code>sum == total</code> for EXACT, <code>sum == 10000 bps</code> for PERCENT). For EQUAL splits like Rs 100 across 3 people, distribute integer floor <code>3333</code> paise and assign the remaining <code>1</code> paisa deterministically so total debits equal credits to the exact paisa.</li><li><strong>Debt Simplification Engine:</strong> Collapse pairwise edges into each user&#39;s net balance <code>net[u]</code> (<code>totalOwedToU - totalUOwed</code>), dropping zeros. Finding the absolute minimum number of transactions is NP-hard (partitioning into maximal zero-sum subsets via bitmask DP <code>O(3^N)</code> for small groups <code>N &lt;= 15</code>); for larger groups, greedily match <code>maxCreditor</code> with <code>maxDebtor</code> using two heaps in <code>O(N log N)</code>, achieving &lt;= <code>N - 1</code> transactions.</li><li><strong>Concurrent Group Safety:</strong> Lock per <code>groupId</code> in-memory (striped lock or per-group <code>ReentrantLock</code>) or use DB optimistic versioning (<code>version</code> column on <code>groups</code>) on settlement writes.</li></ul><p><strong>Complexity:</strong> <code>O(N log N)</code> greedy simplification; <code>O(3^N)</code> exact minimum subset partitioning for small groups.</p>",
        "followUp": "Why is minimizing the exact number of cash transfers NP-complete, and when does greedy max-creditor/max-debtor matching produce 1 extra transfer?"
      },
      {
        "topic": "System Design (LLD)",
        "difficulty": "Hard",
        "title": "Thread-Safe Multi-Level LFU/LRU Cache with O(1) Frequency Promotion",
        "prompt": "Design an in-memory LFU Cache (evict least-frequently used, tie-break by LRU) with strict O(1) get and put. Then explain how to eliminate global lock contention when 64 worker threads read hot merchant configs concurrently.",
        "whyAsked": "Combines tricky pointer-invariant LLD with practical multi-core concurrency scaling (striping / read-buffer batching).",
        "answerHtml": "<p>Maintain a map of keys to nodes plus a map of integer frequencies to doubly-linked lists, tracking a scalar <code>minFreq</code>.</p><ul><li><strong>O(1) LFU Mechanics:</strong> Store <code>keyMap: key -&gt; Node(k, v, freq)</code> and <code>freqMap: freq -&gt; DoublyLinkedList</code>. On <code>get(k)</code>, unlink node from <code>freqMap[f]</code>; if that list becomes empty and <code>f == minFreq</code>, increment <code>minFreq++</code>. Append node to <code>freqMap[f + 1]</code> head. On capacity-full <code>put</code>, evict tail of <code>freqMap[minFreq]</code> (LRU within min frequency), then insert new node at <code>freq = 1</code> and reset <code>minFreq = 1</code>.</li><li><strong>Scaling to 64 Threads:</strong> A single <code>ReentrantLock</code> serializes even read hits because <code>get()</code> mutates frequency lists! Fix via two techniques: (1) <strong>Cache Striping</strong> across 64 independent LFU shards keyed by <code>hash(key) &amp; 63</code>, or (2) <strong>Caffeine-style Read Buffers</strong>: record reads into lock-free thread-local/striped ring buffers and drain frequency updates asynchronously under a TryLock.</li></ul><pre><code>if (oldList.isEmpty() &amp;&amp; node.freq == minFreq) minFreq++;\nnode.freq++;\nfreqMap.computeIfAbsent(node.freq, k -&gt; new DLL()).addFirst(node);</code></pre><p><strong>Complexity:</strong> <code>O(1)</code> worst-case time per operation; <code>O(Capacity)</code> memory.</p>",
        "followUp": "How do you adapt LFU so a merchant key that spiked 100,000 hits yesterday does not permanently pollute the cache once traffic stops (LFU aging)?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Minimum-Cost Graph M-Coloring with Branch-and-Bound Pruning",
        "prompt": "Given an undirected graph of V vertices (V <= 20), M colors, and a cost matrix cost[u][c] to assign color c to vertex u, find the minimum total cost to validly color all vertices such that no adjacent vertices share a color (or report impossible). Derive tight pruning bounds.",
        "whyAsked": "PhonePe asks M-coloring variants to test backtracking state-space pruning and constraint propagation.",
        "answerHtml": "<p>Combine Degree/MRV variable ordering with suffix lower-bound pruning in Branch-and-Bound.</p><ul><li><strong>Precomputation:</strong> For each vertex <code>u</code>, precompute its minimum possible color cost <code>minNodeCost[u] = min_c cost[u][c]</code>, and build suffix sums <code>suffixMin[idx] = sum_{j &gt;= idx} minNodeCost[order[j]]</code>.</li><li><strong>Vertex Ordering Heuristic (MRV / Degree):</strong> Sort vertices in descending order of degree (most constrained first) so adjacency conflicts trigger early cutoffs near the root of the search tree rather than deep at leaf level.</li><li><strong>Branch-and-Bound Cutoff:</strong> During DFS at index <code>idx</code> with accumulated <code>currCost</code>: if <code>currCost + suffixMin[idx] &gt;= bestCost</code>, prune the entire subtree immediately! Additionally sort candidate colors at node <code>u</code> by <code>cost[u][c]</code> ascending so the first valid coloring establishes a tight upper bound <code>bestCost</code> early.</li><li><strong>Conflict Check in O(1):</strong> Maintain an adjacency bitmask <code>adjMask[u]</code> and per-color vertex bitmask <code>colorMask[c]</code>; color <code>c</code> is valid iff <code>(adjMask[u] &amp; colorMask[c]) == 0</code>.</li></ul><p><strong>Complexity:</strong> Worst-case <code>O(M^V)</code>, reduced by orders of magnitude via bitmask O(1) validity checks + suffix lower bounds.</p>",
        "followUp": "If V = 1000 and the graph is a tree (acyclic), how do you solve minimum-cost M-coloring in polynomial O(V * M) time?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Split Array Largest Sum (Painter&#39;s Partition) Monotonicity Proof",
        "prompt": "Split an array of N non-negative integers into at most K non-empty contiguous subarrays such that the maximum subarray sum is minimized. Prove why binary search on the answer is valid, prove the greedy packing invariant, and compare against DP.",
        "whyAsked": "Tests rigorous feasibility-predicate monotonicity and exchange-argument proofs.",
        "answerHtml": "<p>Binary search over the candidate maximum subarray sum <code>X</code> inside <code>[max(nums), sum(nums)]</code>.</p><ul><li><strong>Monotonicity Proof:</strong> Let <code>F(X)</code> be true iff the array can be partitioned into <code>&lt;= K</code> contiguous segments each with sum <code>&lt;= X</code>. Any valid partition for <code>X</code> is trivially valid for all <code>X&#39; &gt; X</code>. Hence <code>F(X)</code> transitions monotonically from <code>false</code> to <code>true</code>, validating binary search for the smallest <code>X</code>.</li><li><strong>Greedy Feasibility Proof (Exchange Argument):</strong> Scan left to right, greedily extending the current segment as long as <code>curSum + nums[i] &lt;= X</code>; start a new segment otherwise. Suppose an optimal partition starts a split earlier than necessary; shifting that split rightward until reaching cap <code>X</code> leaves strictly fewer (or equal) elements for remaining segments, never increasing segment count.</li><li><strong>Comparison with DP:</strong> Bottom-up DP <code>dp[k][i]</code> takes <code>O(K * N^2)</code> time, whereas binary search + greedy scan runs in <code>O(N log(Sum))</code> — essential when <code>N = 10^5</code>.</li></ul><p><strong>Edge Case:</strong> Use <code>long</code> for <code>low/high/curSum</code> to avoid 32-bit signed integer overflow when summing <code>10^5</code> elements of <code>10^9</code>.</p>",
        "followUp": "Why does binary search on the answer fail if the array contains negative numbers, and what algorithm takes over?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "O(1) Add, Remove, and Min/Max Frequency Tracker Invariant",
        "prompt": "Design a data structure supporting inc(key), dec(key), getMaxKey(), and getMinKey() all in strict O(1) worst-case time (no amortized tree/heap O(log N) operations). Prove how bucket pointers preserve ordering under arbitrary increments and decrements.",
        "whyAsked": "Classic PhonePe/All-O-One data structure proving pointer discipline without relying on heaps or TreeMaps.",
        "answerHtml": "<p>Maintain a doubly-linked list of frequency buckets kept in strictly increasing order of frequency, indexed by a key-to-bucket map.</p><ul><li><strong>Data Layout:</strong> Sentinels <code>head</code> (freq 0) and <code>tail</code> (freq +inf) bound doubly-linked <code>Bucket(int freq, Set&lt;String&gt; keys)</code> nodes. A hash map <code>keyBucket: key -&gt; Bucket</code> points straight to the active bucket of each key.</li><li><strong>inc(key) Invariant:</strong> If key is absent, place it in the bucket with <code>freq == 1</code> (inserting one right after <code>head</code> if <code>head.next.freq != 1</code>). If key is in bucket <code>B</code> (freq <code>f</code>), target bucket is <code>B.next</code> if <code>B.next.freq == f + 1</code>, else splice a new bucket <code>(f + 1)</code> immediately after <code>B</code>. Remove key from <code>B.keys</code>; if empty, unlink <code>B</code>.</li><li><strong>dec(key) Invariant:</strong> Symmetrically move key from <code>B</code> to <code>B.prev</code> (or splice <code>f - 1</code> before <code>B</code> if needed); if <code>f == 1</code>, simply delete key from <code>keyBucket</code> and <code>B.keys</code>.</li><li><strong>O(1) Queries:</strong> <code>getMinKey()</code> reads any element from <code>head.next.keys</code>; <code>getMaxKey()</code> reads from <code>tail.prev.keys</code>.</li></ul><p><strong>Complexity:</strong> Strict <code>O(1)</code> worst-case per operation (with standard O(1) hash set ops); <code>O(N)</code> space.</p>",
        "followUp": "What edge case breaks inc/dec if you unlink an empty bucket B BEFORE checking B.next or B.prev?"
      },
      {
        "topic": "Database Internals & MVCC",
        "difficulty": "Hard",
        "title": "Canonical Wallet Lock Ordering & UUIDv4 vs UUIDv7 B+ Tree Page Splits",
        "prompt": "Two concurrent P2P transfers (Alice->Bob and Bob->Alice) execute inside InnoDB using SELECT ... FOR UPDATE on the wallets table. Explain the exact deadlock cycle and fix, then explain why using random UUIDv4 primary keys on a 500M-row ledger destroys write IOPS compared to UUIDv7/TSID.",
        "whyAsked": "Probes InnoDB locking mechanics and storage-engine B+ Tree page-splitting physics.",
        "answerHtml": "<p>Prevent transactional deadlocks via canonical lock ordering and eliminate random B+ Tree page splits via time-ordered primary keys.</p><ul><li><strong>Deadlock Cycle &amp; Fix:</strong> Tx1 locks Alice then waits for Bob; Tx2 locks Bob then waits for Alice. Fix by always acquiring wallet row locks in ascending canonical order: <code>first = min(payerId, payeeId)</code>, <code>second = max(payerId, payeeId)</code>, using a single sorted query <code>SELECT * FROM wallets WHERE id IN (?, ?) ORDER BY id FOR UPDATE</code>.</li><li><strong>Why UUIDv4 Destroys Write IOPS:</strong> InnoDB clusters table rows physically inside a B+ Tree ordered by Primary Key. Random UUIDv4 inserts target arbitrary 16KB leaf pages across the entire 500M-row tree — causing constant buffer-pool cache misses (random disk reads) and 50%-full page splits (write amplification + fragmentation).</li><li><strong>UUIDv7 / TSID Solution:</strong> Time-prefixed 128-bit UUIDv7 keys append sequentially to the rightmost leaf pages in memory, preserving buffer-pool locality and ~90%+ page fill factor while staying globally unique across shards.</li></ul><p><strong>Gotcha:</strong> Even with canonical ordering, foreign-key checks or secondary unique index gap locks can still introduce deadlocks; keep transactions tiny and retry on SQLSTATE <code>40001</code>.</p>",
        "followUp": "How does InnoDB detect a deadlock immediately vs waiting 50 seconds for innodb_lock_wait_timeout, and when should you disable deadlock detection at ultra-high concurrency?"
      },
      {
        "topic": "Java Concurrency & Internals",
        "difficulty": "Medium-Hard",
        "title": "Fixing Hot-Account Lock Contention: Synchronized Monitors vs LongAdder Striping",
        "prompt": "A major utility biller merchant receives 3,000 payments/sec. Updating a single merchant_metrics atomic counter and locking the merchant wallet row on every payment causes severe thread contention. Compare synchronized, AtomicLong CAS, and LongAdder/sharded-account solutions.",
        "whyAsked": "Distinguishes theoretical thread safety from multi-core CPU cache-line bouncing and DB hot-row serialization.",
        "answerHtml": "<p>Resolve in-memory counter contention via CPU-striped accumulation (<code>LongAdder</code>) and DB hot-row contention via sub-account sharding.</p><ul><li><strong>Synchronized vs AtomicLong vs LongAdder:</strong> <code>synchronized</code> parks contending threads via OS mutexes (context-switch overhead). <code>AtomicLong</code> uses lock-free CAS, but under 3,000 writes/sec on 32 cores, every CAS invalidates the L1/L2 cache line across cores (cache-line ping-pong). <code>LongAdder</code> maintains a striped array of <code>Cell</code> counters hashed per thread so cores update independent cache lines, summing only on rare <code>sum()</code> reads.</li><li><strong>Hot Merchant DB Wallet Fix:</strong> Split hot merchant accounts into <code>K</code> sub-ledgers (e.g., <code>merchant_x#0..15</code>). Incoming credits pick a random shard <code>[0..15]</code>, cutting row-lock contention by 16x; an async batch job sweeps sub-ledgers into the master settlement account every few minutes.</li></ul><p><strong>Tradeoff:</strong> <code>LongAdder</code> uses more memory and gives an eventually consistent snapshot during concurrent <code>sum()</code> calls — ideal for metrics, never for strict debit balances.</p>",
        "followUp": "Why is @Contended padding critical inside LongAdder&#39;s Cell class to prevent false sharing across CPU cores?"
      },
      {
        "topic": "Incident & Engineering Judgment",
        "difficulty": "Medium",
        "title": "Handling \"Money Debited, Txn Pending\" During an NPCI Switch Brownout",
        "prompt": "NPCI&#39;s UPI switch experiences a 12-minute packet-drop incident: PhonePe receives timeouts on 30% of debit calls, meaning the customer&#39;s bank may or may not have debited funds. Users flood support seeing \"Payment Pending\". Outline your exact automated state resolution and UX/ops strategy.",
        "whyAsked": "Tests FinTech judgment: never auto-refund an uncertain pending transaction before authoritative reconciliation.",
        "answerHtml": "<p>Never mark a timed-out payment as <code>FAILED</code> or issue an auto-refund until the bank/NPCI switch confirms terminal failure — doing otherwise causes unrecoverable double-loss if the debit actually succeeded.</p><ul><li><strong>Bounded Status Polling (UDIR / CheckTxn):</strong> Keep the transaction in <code>PENDING</code> and enqueue it onto a delayed status-check scheduler with staggered backoff (<code>10s, 30s, 2m, 10m, 30m</code>) querying NPCI&#39;s authoritative Transaction Status API.</li><li><strong>T+1 Settlement File Reconciliation:</strong> Any edge case still unresolved after polling windows closes via automated T+1 NPCI settlement file ingestion, triggering deterministic credit-to-merchant or reversal-to-payer scripts.</li><li><strong>User &amp; Merchant Experience:</strong> Display clear reassuring copy (\"Awaiting confirmation from your bank — funds are safe; auto-reversed within 48h if failed\"), suppress retry buttons on the exact order to prevent accidental double-pay, and trigger instant webhook notifications once terminal status resolves.</li></ul><p><strong>Key Principle:</strong> In payments, \"unknown\" is a first-class terminal-pending state, never an alias for \"failed\".</p>",
        "followUp": "How do you prevent your own CheckTxn recovery poller from overwhelming NPCI right as the switch recovers from the brownout?"
      }
    ],
    "experiences": [
      {
        "trackLabel": "On-Campus Software Engineer (Payments Core)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Hard",
        "verdict": "Offer Extended",
        "overview": "Intense 4-stage campus loop testing story-wrapped DSA in OA, a runnable 90-minute Machine Coding round with a live concurrency/extension review, and deep DBMS/OS/networking core probing.",
        "rounds": [
          {
            "name": "Round 1 — Online Assessment",
            "duration": "90 mins",
            "summary": "4 dense story-wrapped DSA questions (graph coloring, binary search on answer, interval DP, string backtracking) requiring fast reduction to core constraints.",
            "actualQuestions": [
              "Split Array Largest Sum disguised as merchant settlement batching",
              "Minimum-cost M-Coloring of conflicting server nodes",
              "Restore valid IPv4 segments from corrupted packet string"
            ]
          },
          {
            "name": "Round 2 — Runnable Machine Coding + Live Extension Review",
            "duration": "90 mins coding + 30 mins review",
            "summary": "Implemented a runnable Multilevel Cache (`LRU`/`LFU` tiers) with pluggable eviction policies and CLI driver tests. The 30-minute review introduced a live extension for key-level thread safety and TTL expiry without blocking independent reads.",
            "actualQuestions": [
              "Build runnable Multilevel Cache supporting configurable `LRU`/`LFU` per tier",
              "Live extension: add striped locking / per-key concurrency and TTL eviction without breaking `O(1)` LFU invariants"
            ]
          },
          {
            "name": "Round 3 — DSA & Core CS Deep Dive",
            "duration": "60 mins",
            "summary": "One `O(1)` data-structure design question plus rapid-fire DBMS indexing and OS isolation internals.",
            "actualQuestions": [
              "Design `O(1)` `inc`/`dec`/`getMaxKey`/`getMinKey` structure (`All O'one`)",
              "Compare B-Tree vs B+ Tree and explain InnoDB Next-Key locking for phantom reads"
            ]
          },
          {
            "name": "Round 4 — Hiring Manager & Architecture Round",
            "duration": "45 mins",
            "summary": "Walked through past backend project architecture, TLS 1.3 connection pooling, and idempotent payment state machines under gateway timeouts.",
            "actualQuestions": [
              "How does HTTPS TLS 1.3 handshake work and why keep persistent downstream pools?",
              "Design idempotency keys and distributed locks for a payment state machine under network timeouts"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium-Hard across OA and live rounds (Graphs/TopoSort, Binary Search on Answer, Sliding Window, Priority Queue, `O(1)` DS design like All O'one/LFU), plus a runnable 90-minute local IDE Machine Coding build.",
          "**Core Subjects & System Design Depth:** Deep thread-safe OOP/LLD (`ConcurrentHashMap`, striped `ReentrantLock`s, Strategy pattern), DBMS internals (B+ Trees, InnoDB Next-Key locks, ACID isolation), Networking (TLS 1.3, connection pooling), and payment idempotency/state machines.",
          "**Real Round Eliminators & Traps:** Failing to parse long story-wrapped OA prompts fast, writing non-runnable Machine Coding, or collapsing during the 30-minute live review when asked to extend for thread safety or idempotent state transitions.",
          "**Pre-Interview Preparation Checklist:** Drill timed 90-minute runnable Machine Coding prompts (Payment Gateway, Splitwise, Pendency System, Multilevel Cache) with unit/driver tests; revise InnoDB locking, B+ Trees, and payment idempotency state machines."
        ]
      },
      {
        "trackLabel": "Summer Intern -> Full-Time PPO (Merchant App Backend)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "PPO Converted",
        "overview": "Converted a 2-month internship into a full-time offer by shipping an idempotent settlement reconciliation worker and passing a runnable concurrency LLD + Core CS bar-raiser.",
        "rounds": [
          {
            "name": "Round 1 — Intern Hiring OA",
            "duration": "90 mins",
            "summary": "3 Medium-Hard DSA questions focusing on DP, greedy jumps, and hash-based sliding windows.",
            "actualQuestions": [
              "Jump Game II minimum hops with unreachable guard",
              "Burst Balloons interval DP"
            ]
          },
          {
            "name": "Round 2 — Intern Tech Interview",
            "duration": "60 mins",
            "summary": "Live coding of runnable Splitwise validation, SQL window query optimization, and OS deadlock conditions.",
            "actualQuestions": [
              "Find Nth highest distinct salary per department using window functions",
              "Implement Splitwise equal and exact split validator cleanly in OOP using integer paise"
            ]
          },
          {
            "name": "Round 3 — PPO Evaluation Loop",
            "duration": "60 mins",
            "summary": "Code walkthrough of intern PRs, idempotency on partial DB writes, and a live BookMyShow concurrency LLD exercise with TTL extension.",
            "actualQuestions": [
              "BookMyShow concurrent seat hold with TTL expiration and deadlock-free multi-seat lock",
              "How did you ensure idempotency in your settlement reconciliation retry worker?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium to Medium-Hard (Interval DP, Greedy, Sliding Window, Priority Queue) plus clean modular OOP implementation in live interviews.",
          "**Core Subjects & System Design Depth:** Monetary integer-paise invariants, canonical lock ordering for deadlock-free multi-seat/account locking, SQL window functions (`DENSE_RANK`), and idempotent async reconciliation retries.",
          "**Real Round Eliminators & Traps:** Using floating-point `double`/`float` for monetary splits in fintech LLD, acquiring locks in arbitrary order (causing deadlocks), or lacking integration tests/metrics during internship PPO review.",
          "**Pre-Interview Preparation Checklist:** Practice fintech LLD edge cases (integer paise rounding, remainder distribution, TTL seat locks) and review SQL window queries plus idempotent retry patterns."
        ]
      },
      {
        "trackLabel": "Off-Campus SDE-1 Drive (Consumer Platform)",
        "cycle": "2024–2025 Hiring Cycle",
        "driveType": "Off-Campus",
        "difficulty": "Hard",
        "verdict": "Rejected in Final Loop",
        "overview": "Candidate cleared OA and demoed a working single-threaded Splitwise CLI in Machine Coding, but failed the live concurrency extension and Core CS database lock-contention questions.",
        "rounds": [
          {
            "name": "Round 1 — OA Screening",
            "duration": "90 mins",
            "summary": "Solved 3 of 4 story-wrapped DSA problems cleanly within 90 minutes.",
            "actualQuestions": [
              "Split Array Largest Sum",
              "Shortest path in weighted grid"
            ]
          },
          {
            "name": "Round 2 — Runnable Machine Coding & Live Extension",
            "duration": "90 mins + 30 mins review",
            "summary": "Splitwise CLI compiled for single-threaded happy paths, but used `BigDecimal` without remainder allocation and could not safely support the live extension for concurrent group expense updates.",
            "actualQuestions": [
              "Design runnable Splitwise CLI with minimum cash-flow settlement",
              "Live extension: prevent stale balance reads when two group members log expenses simultaneously"
            ]
          },
          {
            "name": "Round 3 — Tech + Core CS (Elimination)",
            "duration": "60 mins",
            "summary": "Struggled explaining B+ tree secondary index lookup overhead and how `ReentrantReadWriteLock` prevents writer starvation under contention.",
            "actualQuestions": [
              "Why does InnoDB use B+ Trees over Hash Indexes for range queries?",
              "Explain lock contention fixes (`ConcurrentHashMap`, striped locks, optimistic CAS) in high-throughput Java services"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium-Hard (Binary Search on Answer, Weighted Graph Shortest Path) plus 90-minute runnable OOP Machine Coding that cleanly handles edge cases and live concurrency extensions.",
          "**Core Subjects & System Design Depth:** Java concurrency (`ConcurrentHashMap`, `ReentrantReadWriteLock`, CAS/version fields), integer-paise split accuracy, and DBMS internals (InnoDB B+ Tree clustered vs secondary indexes, MVCC).",
          "**Real Round Eliminators & Traps:** Treating a single-threaded Machine Coding demo as sufficient while failing live thread-safety extensions, dropping penny/paise rounding remainders, or blanking on B+ Tree / lock-contention internals.",
          "**Pre-Interview Preparation Checklist:** Always build thread-safety hooks (`ConcurrentHashMap`, per-group locks, version fields) into your Machine Coding service layer, and revise InnoDB B+ Tree internals and Java lock-striping."
        ]
      }
    ]
  },
  "razorpay": {
    "qa": [
      {
        "topic": "Networking & Distributed Ledger",
        "difficulty": "Hard",
        "title": "Idempotent Payment Capture API & Double-Entry Ledger Reconciliation",
        "prompt": "Design Razorpay&#39;s POST /v1/payments/{id}/capture endpoint supporting an X-Idempotency-Key header. Handle concurrent duplicate retries arriving 5ms apart, mismatched payload retries reusing the same key, and guarantee double-entry ledger balance integrity.",
        "whyAsked": "Razorpay&#39;s core payment API challenge: eliminating concurrent race windows during idempotency checks while preserving ledger invariants.",
        "answerHtml": "<p>Use an atomic idempotency lock row in the relational DB paired with request-fingerprint hashing and balanced ledger postings.</p><ul><li><strong>Fingerprint Verification:</strong> Hash canonical request method, path, and body into <code>request_hash</code>. On incoming request, perform an atomic <code>INSERT INTO idempotency_keys (key, merchant_id, request_hash, state) VALUES (...) ON CONFLICT DO NOTHING</code>.</li><li><strong>Concurrent 5ms Race Handling:</strong> If insert succeeds, this pod owns execution; run capture + double-entry ledger inserts (<code>DEBIT merchant_auth_hold</code>, <code>CREDIT merchant_payable</code>, <code>CREDIT platform_fee</code>) and update the idempotency row with <code>status = COMPLETED</code> + serialized HTTP response inside the <em>same</em> transaction. If insert conflicts: compare <code>request_hash</code> (return <code>422 Unprocessable Entity</code> on mismatch); if <code>state == IN_PROGRESS</code>, return <code>409 Conflict / Retry-After</code> rather than executing twice.</li><li><strong>Stale Lock Recovery:</strong> Attach a <code>locked_until</code> timestamp so if a pod crashes mid-capture without DB commit, the transaction rolls back automatically and the stale <code>IN_PROGRESS</code> row expires safely.</li></ul><p><strong>Key Gotcha:</strong> Storing idempotency state outside the ledger transaction (e.g., Redis only) risks capturing money in Postgres while crashing before writing the Redis replay cache.</p>",
        "followUp": "Why should you return 422 rather than silently returning the cached response when a merchant accidentally reuses an X-Idempotency-Key with a different capture amount?"
      },
      {
        "topic": "Networking & Distributed Ledger",
        "difficulty": "Hard",
        "title": "Webhook Delivery Engine: HMAC-SHA256 Signing, Key Rotation & Noisy-Merchant Isolation",
        "prompt": "Design Razorpay&#39;s outbound webhook delivery service pushing millions of payment.captured events to thousands of merchant servers. Handle slow/down merchant endpoints without stalling healthy merchants, prevent replay/tampering via HMAC-SHA256, and support zero-downtime secret rotation.",
        "whyAsked": "Tests asynchronous webhook architecture, raw-byte cryptographic signing, and multi-tenant head-of-line isolation.",
        "answerHtml": "<p>Decouple webhook enqueueing from delivery workers using tiered retry queues and per-merchant circuit breakers.</p><ul><li><strong>Raw-Byte HMAC-SHA256 Signing:</strong> Sign the exact serialized UTF-8 payload bytes (plus timestamp header) using the merchant&#39;s webhook secret and attach <code>X-Razorpay-Signature</code>. Never let intermediary middleware parse and re-stringify JSON before signing/verifying, as key ordering or float formatting breaks HMAC matches.</li><li><strong>Zero-Downtime Secret Rotation:</strong> Support overlapping <code>active</code> and <code>retiring</code> secrets (24h grace period) by emitting dual signatures or documenting dual-secret verification during rotation windows.</li><li><strong>Noisy-Merchant Isolation:</strong> Never let one merchant whose server takes 10s to respond clog global Kafka consumer partitions. Route retries through exponential backoff delay topics (<code>1m, 5m, 30m, 2h</code>), maintain a per-merchant circuit breaker (auto-disabling webhooks after sustained 5xx/timeouts + alerting merchant dashboard), and enforce strict 3–5s TCP connect/read timeouts.</li></ul><p><strong>Gotcha:</strong> Disable HTTP redirects (<code>301/302</code>) on outbound webhook clients to prevent SSRF attacks and unintended signature header leakage.</p>",
        "followUp": "How do you protect Razorpay&#39;s outbound webhook workers against SSRF if a malicious merchant registers a cloud metadata IP (169.254.169.254/latest/meta-data) or private RFC1918 address?"
      },
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "Dynamic Payment Gateway Smart Router (Success-Rate Weighted Failover)",
        "prompt": "Razorpay routes card and netbanking transactions across multiple bank acquirers (Gateway A, B, C). Build a real-time smart router that automatically shifts traffic away from a degrading gateway within 30 seconds while avoiding oscillation flaps and blind starvation of recovering gateways.",
        "whyAsked": "Probes real-time streaming telemetry, multi-armed bandit / hysteresis control loops, and safe exploration.",
        "answerHtml": "<p>Use sliding-window success scoring by granular routing tuple <code>(gateway, payment_method, card_network, issuer_bank)</code> combined with hysteresis and bounded exploration.</p><ul><li><strong>Granular Telemetry Aggregation:</strong> A single gateway might fail on HDFC Visa Debit while succeeding 99% on ICICI Credit. Stream terminal payment outcomes into Flink/Redis sliding windows (e.g., last 60s and 5m) computing rolling success rate and P95 latency per granular tuple.</li><li><strong>Preventing Oscillation Flaps:</strong> Naive \"always pick highest rate\" routes 100% of traffic onto Gateway B, overloading B until it degrades, flipping 100% back to A. Use weighted probabilistic routing proportional to smoothed score, require a minimum sample threshold (e.g., <code>N &gt;= 30</code> txns) before penalizing, and enforce cooldown hysteresis before weight shifts.</li><li><strong>Recovery Exploration (Epsilon-Greedy / Thompson Sampling):</strong> Reserve 2–5% canary traffic (or decay penalties over time) for downgraded gateways so recovery is automatically detected without manual intervention.</li></ul><p><strong>Key Guardrail:</strong> Separate <em>merchant/user errors</em> (wrong OTP, insufficient funds) from <em>gateway/infra errors</em> (HTTP 5xx, timeout) so high user-drop rates don&#39;t falsely trip gateway health scores.</p>",
        "followUp": "How do you safely handle a sudden surge on a gateway whose success rate looks like 100% only because it only processed 2 transactions in the last minute?"
      },
      {
        "topic": "Machine Coding & LLD",
        "difficulty": "Hard",
        "title": "In-Memory Relational Database with VARCHAR Validation & Secondary Indexing",
        "prompt": "Build an in-memory SQL-like database supporting CREATE TABLE (INT, VARCHAR(N), NOT NULL), INSERT, SELECT with WHERE equality/range filters, and CREATE INDEX on columns. Support dynamic index creation on populated tables and thread-safe concurrent reads/writes.",
        "whyAsked": "A signature Razorpay machine coding problem evaluating schema modeling, index-maintenance invariants, and query planning.",
        "answerHtml": "<p>Separate <code>Catalog/Schema</code>, <code>TableStorage</code>, <code>IndexManager</code>, and <code>QueryPlanner</code> so adding new index types (Hash vs B-Tree) needs zero table-code edits.</p><ul><li><strong>Storage &amp; Validation:</strong> Assign each inserted row a monotonic internal <code>rowId</code> stored in a primary map/array. Enforce column type checks, <code>VARCHAR(maxLen)</code> bounds, and <code>NOT NULL</code> constraints via a <code>ColumnValidator</code> chain before mutating any index.</li><li><strong>Dual Index Strategy:</strong> Maintain a <code>TableIndex</code> interface implemented by <code>HashIndex</code> (<code>Map&lt;Object, Set&lt;Long&gt;&gt;</code> for <code>O(1)</code> equality) and <code>TreeIndex</code> (<code>TreeMap&lt;Comparable, Set&lt;Long&gt;&gt;</code> for range scans). When <code>CREATE INDEX</code> runs on an existing table, scan existing rows under write lock to backfill before registering the index.</li><li><strong>Query Planner &amp; Concurrency:</strong> Inspect <code>WHERE</code> predicates: if an indexed column matches, resolve candidate <code>rowId</code>s via index lookup then apply remaining residual predicates; otherwise fall back to full scan. Guard each table with a <code>ReentrantReadWriteLock</code> allowing parallel <code>SELECT</code>s and exclusive <code>INSERT</code>/<code>CREATE INDEX</code>.</li></ul><p><strong>Complexity:</strong> <code>O(1)</code> equality or <code>O(log N + K)</code> range index lookup vs <code>O(N)</code> full scan; <code>O(I * log N)</code> write overhead for <code>I</code> indexes.</p>",
        "followUp": "How would you support composite AND/OR predicates using index intersection without scanning the larger candidate set?"
      },
      {
        "topic": "System Design (LLD)",
        "difficulty": "Medium-Hard",
        "title": "Multi-Channel Failover Notification Router with Per-Provider Rate Limits",
        "prompt": "Design a Notification Service supporting Email (SendGrid/SES), SMS (Twilio/Gupshup), and WhatsApp. Support priority-ordered channel failover (if SMS provider 1 fails or hits rate limits, fall back to SMS provider 2 or WhatsApp), template rendering, and strict deduplication.",
        "whyAsked": "Tests Chain-of-Responsibility / Strategy composition, token-bucket rate limiting, and idempotent dispatch logging.",
        "answerHtml": "<p>Separate message templating from transport routing and wrap every provider adapter with a rate limiter and circuit breaker.</p><ul><li><strong>Routing &amp; Failover Chain:</strong> Define a <code>ChannelRoutingPolicy</code> per notification type (e.g., OTP: <code>[SMS_Primary -&gt; SMS_Backup -&gt; WhatsApp]</code>; Invoice: <code>[Email_Primary -&gt; Email_Backup]</code>). Iterate the ordered chain until one provider returns an accepted status.</li><li><strong>Per-Provider Rate Limiting:</strong> Wrap each <code>ProviderClient</code> in a decorator holding a Token Bucket limiter (e.g., 500 SMS/sec) and health state. If throttled or open-circuited, skip straight to the next fallback provider in sub-millisecond time.</li><li><strong>Idempotent Delivery Guard:</strong> Require a caller-supplied <code>notificationId</code>; record <code>(notificationId, status)</code> in a deduplication store so retries never double-send OTPs or payment receipts.</li></ul><p><strong>Key Gotcha:</strong> Render channel-specific templates (HTML for Email, 160-char plain text for SMS) lazily inside each channel adapter rather than forcing one generic body format.</p>",
        "followUp": "If SMS_Primary returns HTTP 200 Accepted but silently drops delivery 30 seconds later (async DLR failure), how does your failover chain trigger SMS_Backup?"
      },
      {
        "topic": "System Design (LLD)",
        "difficulty": "Medium-Hard",
        "title": "Hierarchical Document Permission Service with Inherited ACLs & Explicit Denies",
        "prompt": "Design a Document & Folder Permission Service supporting nested folders, READ/EDIT/ADMIN roles, direct user grants, group memberships, and inheritance with explicit DENY overrides. Optimize permission checks for deep folder trees under heavy read traffic.",
        "whyAsked": "Evaluates tree traversal precedence rules, group expansion, and cache invalidation on inherited ACL changes.",
        "answerHtml": "<p>Enforce deterministic precedence resolution and cache materialized permissions or ancestor-closure paths cleanly.</p><ul><li><strong>Precedence Rule:</strong> Resolve effective permission for <code>(user, resource)</code> by evaluating <code>OWNER &gt; EXPLICIT_DENY &gt; EXPLICIT_ALLOW &gt; INHERITED (nearest ancestor wins, DENY beats ALLOW at equal depth)</code>, folding in the user&#39;s <code>groupIds</code> at each level.</li><li><strong>Fast Read Path:</strong> Walking 15 parent folders per API read is slow if uncached. Maintain either: (a) a precomputed <strong>Ancestor Closure Table</strong> allowing single-query fetch of all ancestor ACLs sorted by depth, or (b) a Redis cache keyed by <code>(userId, resourceId, aclEpoch)</code>.</li><li><strong>O(1) Subtree Invalidation via Epoch:</strong> Instead of walking 100,000 child documents when a top-level folder ACL changes, bump a single <code>folder_acl_version</code> (or global tenant ACL epoch) included in cache keys, lazily invalidating stale subtree cache entries.</li></ul><p><strong>Edge Case:</strong> Reject folder-move operations that introduce cycles (<code>isAncestor(newParent, folder)</code> check under lock).</p>",
        "followUp": "How do you prevent privilege escalation when a user with EDIT on a subfolder moves it out of a parent folder where they had an EXPLICIT_DENY?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Wildcard Pattern Matching: DP Transition Proof vs Greedy Two-Pointer O(N+M)",
        "prompt": "Implement wildcard matching for string S and pattern P containing \"?\" (any single char) and \"*\" (any sequence including empty). Derive the O(N*M) DP recurrence, compress space to O(M), and prove the O(N+M) greedy backtracking invariant.",
        "whyAsked": "Tests ability to optimize 2D DP down to 1D and further to greedy two-pointer backtracking when wildcard semantics allow it.",
        "answerHtml": "<p>Notice that because <code>*</code> matches <em>any</em> character sequence independently of previous characters (unlike regex <code>a*</code>), a greedy single-star backtrack suffices.</p><ul><li><strong>2D DP &amp; 1D Space Compression:</strong> Define <code>dp[i][j]</code> = match for <code>S[0..i-1]</code> and <code>P[0..j-1]</code>. If <code>P[j-1] == &#39;*&#39;</code>, <code>dp[i][j] = dp[i][j-1]</code> (match empty) <code>|| dp[i-1][j]</code> (consume <code>S[i-1]</code>). Rolling 1D array preserves <code>prevDiag</code> for exact match and updates left-to-right in <code>O(M)</code> space.</li><li><strong>O(N + M) Greedy Two-Pointer Proof:</strong> Maintain <code>si, pi</code> plus checkpoint <code>starIdx = -1, matchIdx = 0</code>. On mismatch, if <code>starIdx != -1</code>, backtrack <code>pi = starIdx + 1</code> and advance <code>si = ++matchIdx</code> (letting that <code>*</code> absorb one more char). Why do we never need to backtrack to an <em>earlier</em> <code>*</code>? Because if <code>*1 ... *2</code> exists, anything <code>*1</code> absorbs could equivalently be absorbed by <code>*2</code> once <code>*2</code> is reached — so keeping only the latest <code>*</code> checkpoint is globally optimal!</li></ul><pre><code>if (pi &lt; p.length() &amp;&amp; p.charAt(pi) == '*') {\n  starIdx = pi++; matchIdx = si;\n} else if (starIdx != -1) {\n  pi = starIdx + 1; si = ++matchIdx;\n} else return false;</code></pre><p><strong>Complexity:</strong> Greedy runs in <code>O(N * M)</code> worst-case adversarial (<code>O(N + M)</code> typical) and <code>O(1)</code> space.</p>",
        "followUp": "Why does this O(1)-space greedy latest-star trick break for regular expression matching where \"a*\" binds to a specific preceding token?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "N-ary Tree Root-to-Leaf Max Path & Arbitrary Node-to-Node Extension",
        "prompt": "Given an N-ary tree with possibly negative integer weights, first find the maximum root-to-leaf path sum. Then extend the proof to find the maximum path sum between ANY two nodes in the N-ary tree without revisiting edges.",
        "whyAsked": "Separates simple top-down recursion from post-order dual-branch path stitching under negative edge/node cases.",
        "answerHtml": "<p>Root-to-leaf is a top-down accumulation; arbitrary node-to-node requires tracking the top two positive downward branches at every subtree root.</p><ul><li><strong>Part 1 — Root-to-Leaf:</strong> Recurse passing <code>runningSum + node.val</code>; update global max <em>only</em> when <code>node.children.isEmpty()</code> (crucial when a non-leaf node has negative children — stopping early at an internal node is illegal for root-to-leaf!).</li><li><strong>Part 2 — Arbitrary Node-to-Node Proof:</strong> Any simple path has a unique highest node (its LCA). At node <code>u</code>, compute <code>down(c) = max(0, bestSinglePathDown(c))</code> for every child <code>c</code>. Keep only the two largest child gains <code>max1, max2</code>. The best path peaking at <code>u</code> has sum <code>u.val + max1 + max2</code>, while the single branch returned upward to <code>u</code>&#39;s parent is <code>u.val + max1</code> (never both branches, which would fork).</li></ul><pre><code>int max1 = 0, max2 = 0;\nfor (Node c : u.children) {\n  int g = Math.max(0, dfs(c));\n  if (g &gt; max1) { max2 = max1; max1 = g; } else if (g &gt; max2) max2 = g;\n}\nglobalBest = Math.max(globalBest, u.val + max1 + max2);\nreturn u.val + max1;</code></pre><p><strong>Complexity:</strong> <code>O(N)</code> single-pass time; <code>O(H)</code> recursion stack.</p>",
        "followUp": "How do you adapt the algorithm if all node weights are negative and empty paths are forbidden?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Longest Substring with At Most K Distinct Characters over Streaming Input",
        "prompt": "Find the length of the longest substring with at most K distinct characters in a string of length N. Then adapt your solution for an unbounded streaming character feed where you cannot retain the full string in memory and character alphabet size is arbitrary Unicode.",
        "whyAsked": "Tests sliding window monotonicity proof and streaming last-occurrence pruning when O(N) string retention is forbidden.",
        "answerHtml": "<p>Use a monotonic two-pointer window for in-memory strings, and a balanced BST / LinkedHashMap of last-seen indices for unbounded streams.</p><ul><li><strong>Monotonicity Proof:</strong> As <code>right</code> advances, distinct count never decreases. Once <code>distinct &gt; K</code>, advancing <code>left</code> strictly shrinks or preserves distinct count until <code>== K</code>. Because no valid window ending at <code>right + 1</code> can start left of the shrunk <code>left</code>, neither pointer ever moves backward, proving <code>O(N)</code> total steps.</li><li><strong>Unbounded Stream Adaptation:</strong> You cannot index <code>s.charAt(left)</code> if the stream isn&#39;t stored! Instead, track <code>LinkedHashMap&lt;Character, Integer&gt; lastPos</code> (maintaining insertion/update order in <code>O(1)</code>). Whenever a new character causes <code>lastPos.size() &gt; K</code>, pop the oldest entry (<code>lastPos.entrySet().iterator().next()</code>) whose <code>lastSeen</code> is guaranteed to be the smallest across all <code>K+1</code> active characters, and jump <code>left = oldest.lastSeen + 1</code>!</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time and <code>O(K)</code> streaming memory — independent of total stream length <code>N</code>!</p>",
        "followUp": "Why does LinkedHashMap in access-order mode find the exact minimum lastSeen index in O(1) without a TreeMap or PriorityQueue?"
      },
      {
        "topic": "Database Internals & MVCC",
        "difficulty": "Hard",
        "title": "Composite Index Column Ordering (ESR Rule) & Preventing REST Lost Updates",
        "prompt": "A payments query filters by WHERE merchant_id = ? AND status IN ('CAPTURED', 'REFUNDED') AND created_at &gt;= ? ORDER BY created_at DESC LIMIT 50. Design the optimal composite B+ Tree index using the ESR rule, then explain how ETag/versioning prevents lost updates on concurrent PATCH /refunds.",
        "whyAsked": "Razorpay tests practical SQL query tuning and optimistic concurrency control in REST microservices.",
        "answerHtml": "<p>Order composite index columns by <strong>Equality, Sort, Range (ESR)</strong> to maximize prefix filtering and eliminate in-memory sorting.</p><ul><li><strong>Optimal Composite Index:</strong> Put equality predicate <code>merchant_id</code> first. Wait on <code>status</code> vs <code>created_at</code>: because <code>status</code> uses <code>IN (...)</code> (multi-value range/list) and <code>created_at</code> is both a range filter AND the <code>ORDER BY</code> column: (1) <code>(merchant_id, created_at DESC, status)</code> allows a single contiguous index scan in pre-sorted <code>created_at DESC</code> order, avoiding filesort when <code>LIMIT 50</code> hits quickly; (2) <code>(merchant_id, status, created_at)</code> narrows <code>status</code> first via index-skip/union, then sorts. Benchmarking selectivity decides: if 95% of rows are <code>CAPTURED</code>, putting <code>created_at DESC</code> second wins by halting after 50 rows!</li><li><strong>Covering Index Bonus:</strong> Including projected columns via Postgres <code>INCLUDE (amount, currency)</code> enables an <code>Index Only Scan</code> with zero heap fetches.</li><li><strong>REST Lost-Update Guard:</strong> Return an <code>ETag</code> (row <code>version</code>) on <code>GET</code>; require <code>If-Match</code> on <code>PATCH</code> and execute <code>UPDATE ... SET version = version + 1 WHERE id = ? AND version = ?</code>, returning <code>412 Precondition Failed</code> if 0 rows match.</li></ul><p><strong>Key Gotcha:</strong> Putting a range column <code>created_at &gt; ?</code> <em>before</em> an equality column <code>merchant_id = ?</code> ruins B+ Tree prefix selectivity for all columns after the range.</p>",
        "followUp": "Why does Postgres Index Only Scan still occasionally visit heap pages if autovacuum has not updated the visibility map?"
      },
      {
        "topic": "Go & Java Concurrency",
        "difficulty": "Medium-Hard",
        "title": "Deadline Propagation & Connection Pool Exhaustion Under Card-Network Brownouts",
        "prompt": "A payment orchestration gateway calls Fraud Service, then Acquirer Switch, with an outer 3-second client SLA. Both downstream clients are hardcoded with 3-second timeouts. When Fraud takes 2.5s and Acquirer takes 2.5s, explain why connection pools collapse and how deadline propagation fixes it.",
        "whyAsked": "Tests distributed timeout budgeting and preventing \"zombie work\" on abandoned requests.",
        "answerHtml": "<p>Hardcoded per-hop timeouts ignore elapsed upstream time, causing downstream work to continue burning connections long after the caller already disconnected.</p><ul><li><strong>Why Pools Collapse:</strong> Client drops at 3.0s, yet Fraud (2.5s) + Acquirer (2.5s) run for 5.0s total. Those dangling outbound HTTP connections remain pinned in the gateway&#39;s connection pool and thread pool, triggering cascading pool exhaustion across healthy traffic.</li><li><strong>End-to-End Deadline Propagation:</strong> Compute <code>deadline = start + 3000ms</code> at ingress and pass remaining budget via HTTP header (<code>X-Request-Deadline-Ms</code>) or gRPC <code>context.WithDeadline</code>. Before calling Acquirer, compute <code>remaining = deadline - now</code> (500ms); if <code>remaining &lt; minViableAcquirerMs</code>, abort immediately without opening an Acquirer socket!</li><li><strong>Cancellation Hooks:</strong> Bind outbound HTTP client/DB driver timeouts dynamically to <code>min(configuredTimeout, remainingBudget)</code> and abort async handlers if the ingress socket closes.</li></ul><p><strong>Key Rule:</strong> Reserve a small processing margin (e.g., 50ms) so outer layers don&#39;t time out at the exact millisecond inner layers finish.</p>",
        "followUp": "Why is propagating a relative \"TTL in ms\" safer across servers with slight NTP clock skew than propagating an absolute UTC timestamp?"
      },
      {
        "topic": "Incident & Engineering Judgment",
        "difficulty": "Medium",
        "title": "Diagnosing Duplicate Webhook Deliveries Firing 5 Minutes Apart for Merchants",
        "prompt": "A top merchant complains they received two identical payment.captured webhooks with the same payload 5 minutes apart, causing their fulfillment system to ship two orders. Walk through your technical diagnosis and the protocol fix on both sides.",
        "whyAsked": "Probes at-least-once webhook delivery realities and constructive merchant-facing engineering communication.",
        "answerHtml": "<p>At-least-once delivery is unavoidable in distributed webhooks; a 5-minute gap is the classic signature of a read-timeout or unacked worker retry.</p><ul><li><strong>Root-Cause Isolation:</strong> Check webhook delivery logs for that <code>event_id</code>. Most commonly, the merchant server took 5.2s (processing order fulfillment synchronously before responding <code>200 OK</code>) while Razorpay&#39;s webhook HTTP timeout was 5.0s. Razorpay marked attempt #1 timed out and scheduled retry #2 via backoff at +5 minutes.</li><li><strong>Immediate Mitigation &amp; Merchant Guidance:</strong> Advise the merchant to (1) deduplicate strictly by <code>event_id</code> / <code>payment.id</code> using a DB unique constraint, and (2) acknowledge webhooks immediately with <code>200 OK</code> after pushing the verified payload to an internal queue rather than running synchronous DB/shipping logic inline.</li><li><strong>Platform Improvements:</strong> Expose clear delivery-attempt logs + response-latency diagnostics in the Merchant Webhook Dashboard so merchants spot slow-handler timeouts proactively.</li></ul><p><strong>Key Principle:</strong> Exactly-once webhooks do not exist over HTTP; idempotent receivers + fast async ingestion are mandatory.</p>",
        "followUp": "If your own webhook worker crashed AFTER receiving HTTP 200 from the merchant but BEFORE committing delivery status to DB, how does your system avoid alarming the merchant?"
      }
    ],
    "experiences": [
      {
        "trackLabel": "On-Campus SDE-1 (Payments Gateway & Checkout)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Hard",
        "verdict": "Offer Extended",
        "overview": "Comprehensive 4-round campus loop balancing HackerEarth OA (coding + CS MCQs), backend SQL/DSA screening, a runnable 90-minute Machine Coding round with live filter extensions, and a webhook/idempotency HM deep dive.",
        "rounds": [
          {
            "name": "Round 1 — HackerEarth Online Assessment",
            "duration": "90 mins",
            "summary": "3 coding problems plus 15 Core CS MCQs covering DBMS isolation levels, HTTP status codes, OS virtual memory, and SQL indexing.",
            "actualQuestions": [
              "Longest substring with at most K distinct characters",
              "Graph bipartition check returning an odd cycle on failure",
              "Wildcard matching DP / greedy optimization"
            ]
          },
          {
            "name": "Round 2 — Technical Screening (DSA + Backend CS)",
            "duration": "60 mins",
            "summary": "Coded N-ary tree max path sum, then spent 25 minutes designing composite SQL indexes and solving REST payment double-charge races.",
            "actualQuestions": [
              "Maximum path sum in an N-ary tree with negative node weights",
              "Design idempotency key table and atomic balance deduction query for concurrent REST retries"
            ]
          },
          {
            "name": "Round 3 — Runnable Machine Coding / LLD + Live Extension",
            "duration": "90 mins",
            "summary": "Built a runnable In-Memory Relational Store supporting schema constraints, secondary indexes, and `WHERE` filters with clean driver tests; extended live to support compound `AND`/`OR` predicates and rollback on constraint failure.",
            "actualQuestions": [
              "Implement runnable In-Memory Relational Store with `INT`/`VARCHAR` validation, Hash/Tree indexes, and filtered `SELECT`",
              "Live extension: add compound predicate filtering without dirty index updates on failed inserts"
            ]
          },
          {
            "name": "Round 4 — Hiring Manager Architecture Deep Dive",
            "duration": "50 mins",
            "summary": "Grilled resume project failure modes, merchant webhook bulkheads, Redis queues, and composite index tuning on 200M-row MySQL tables.",
            "actualQuestions": [
              "Design a Multi-Channel Failover Webhook Router with noisy-neighbor bulkheads and Redis retry queues",
              "How would you tune a slow composite query on a 200M-row transactions table?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium to Medium-Hard (Sliding Window, Trees, Graph Bipartition/Cycles, Intervals) plus a 90-minute runnable Machine Coding round (In-Memory DB, Splitwise, Logger, Webhook Retry) built for live predicate/rule extensions.",
          "**Core Subjects & System Design Depth:** Heavy backend pragmatism — REST webhook retries, Idempotency keys, Rate Limiting, MySQL composite index ordering & isolation levels, Redis retry queues, and atomic index/table mutation in LLD.",
          "**Real Round Eliminators & Traps:** Treating OA CS MCQs lightly, mutating secondary indexes before validating constraints in Machine Coding (leaving corrupt pointers), or failing to defend retry/isolation failure modes in resume architecture boxes.",
          "**Pre-Interview Preparation Checklist:** Practice runnable In-Memory DB and Payment Webhook Retry Machine Coding with extensible filter interfaces; drill MySQL `EXPLAIN` composite indexing, idempotency table schemas, and transaction isolation."
        ]
      },
      {
        "trackLabel": "Off-Campus Backend Engineer Drive (Banking & RazorpayX)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "Off-Campus",
        "difficulty": "Hard",
        "verdict": "Waitlisted -> Offer",
        "overview": "Off-campus backend loop testing practical runnable LLD permission hierarchies with live edge-case extensions, space-optimized DP, MVCC anomaly debugging, and webhook HMAC security.",
        "rounds": [
          {
            "name": "Round 1 — Technical Coding & CS",
            "duration": "60 mins",
            "summary": "Implemented space-optimized Edit Distance and diagnosed PostgreSQL MVCC write skew vs MySQL InnoDB locking.",
            "actualQuestions": [
              "Edit Distance in `O(min(M, N))` space",
              "Explain how `REPEATABLE READ` handles phantom reads in Postgres vs MySQL InnoDB"
            ]
          },
          {
            "name": "Round 2 — Runnable LLD & Machine Coding",
            "duration": "75 mins",
            "summary": "Built a runnable Document Permission Service handling inheritance, explicit deny overrides, and cycle prevention on folder moves, then extended live for group-role precedence.",
            "actualQuestions": [
              "Design runnable Hierarchical Document Permission Service supporting `READ`/`EDIT`/`ADMIN` and `moveNode`",
              "Live extension: support `EXPLICIT_DENY` overrides across multi-group memberships"
            ]
          },
          {
            "name": "Round 3 — Hiring Manager Architecture Probe",
            "duration": "45 mins",
            "summary": "Discussed HMAC webhook signature verification, replay attack timestamp windows, dead-letter triage, and timeout uncertainty.",
            "actualQuestions": [
              "How do you verify webhook authenticity and stop replay attacks?",
              "Walk through an outage or bug where you balanced release speed against financial audit correctness"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium (Strings/Hashing, 1D space-optimized DP, Trees/Cycle detection) combined with a 75–90 minute runnable LLD build featuring clean driver tests and live rule extensions.",
          "**Core Subjects & System Design Depth:** PostgreSQL vs MySQL InnoDB MVCC isolation semantics (write skew, phantom reads), HMAC raw-body webhook security + replay windows, and clean hierarchical ACL evaluation.",
          "**Real Round Eliminators & Traps:** Conflating missing-ACL with `EXPLICIT_DENY` in permission-tree LLD (allowing revoked inherited access to leak), failing `O(min(M, N))` DP space reduction, or ignoring raw-body HMAC verification nuances.",
          "**Pre-Interview Preparation Checklist:** Implement runnable tree/ACL and webhook-retry LLD problems with `Main` test suites; review Postgres vs InnoDB `REPEATABLE READ` anomalies and REST webhook security."
        ]
      },
      {
        "trackLabel": "On-Campus SDE-1 (Merchant Risk & Settlement)",
        "cycle": "2024–2025 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "Rejected in Final Loop",
        "overview": "Strong competitive coder cleared HackerEarth OA and runnable Notification Router Machine Coding cleanly, but failed the HM Technical Deep Dive due to TOCTOU balance-deduction bugs and misordered MySQL composite indexes.",
        "rounds": [
          {
            "name": "Round 1 — HackerEarth OA",
            "duration": "90 mins",
            "summary": "Solved all 3 coding problems in 55 minutes; scraped by on DBMS/Backend MCQs.",
            "actualQuestions": [
              "Merge K sorted streams with deduplication",
              "Longest substring with at most K distinct chars"
            ]
          },
          {
            "name": "Round 2 — Runnable Machine Coding",
            "duration": "75 mins",
            "summary": "Implemented a runnable Notification Router with vendor fallback and live circuit-breaker threshold extension cleanly in Java.",
            "actualQuestions": [
              "Build runnable multi-channel notification failover router with live circuit-breaker extension"
            ]
          },
          {
            "name": "Round 3 — HM Technical Deep Dive (Elimination)",
            "duration": "45 mins",
            "summary": "Proposed `SELECT`-then-`UPDATE` in application code for balance deduction without recognizing the TOCTOU race condition, and placed the `created_at` range column first in a composite index.",
            "actualQuestions": [
              "How do you prevent double spending under concurrent REST requests?",
              "Order columns in a composite index for `(merchant_id, status, created_at range)`"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium (Sliding Window, Merge K Sorted Streams, Hashing) plus 75–90 minute runnable SOLID Machine Coding that stays clean under live failover/circuit-breaker twists.",
          "**Core Subjects & System Design Depth:** Atomic DB conditional updates (`UPDATE ... WHERE balance >= ?`), idempotency keys, and the MySQL Equality-Before-Range composite index rule (`(merchant_id, status, created_at)`).",
          "**Real Round Eliminators & Traps:** Recommending application-level read-check-write (`SELECT` then `UPDATE`) for financial balances in a fintech interview, or ordering a range column ahead of equality filters in a composite index.",
          "**Pre-Interview Preparation Checklist:** Audit every backend project for TOCTOU races and missing unique constraints; drill MySQL composite index selectivity and `EXPLAIN` plan analysis before the HM round."
        ]
      }
    ]
  },
  "swiggy": {
    "qa": [
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "Hyperlocal Order Dispatch & Delivery Partner Batching Pipeline",
        "prompt": "Design Swiggy&#39;s real-time dispatch engine matching pending food orders to nearby delivery partners across a dense metro city. Explain why greedy first-come-first-served dispatch increases city-wide food wait time, and how rolling bipartite batch matching + order clubbing works at scale.",
        "whyAsked": "Swiggy&#39;s core marketplace HLD: balancing food freshness (just-in-time rider arrival), batching efficiency, and geospatial concurrency.",
        "answerHtml": "<p>Replace greedy immediate assignment with rolling 15–30 second bipartite optimization windows partitioned by hyperlocal H3 zones.</p><ul><li><strong>Why Greedy FIFO Fails:</strong> Assigning Order 1 to the only nearby rider 15 minutes before the restaurant finishes cooking leaves that rider idle while Order 2 (already hot and ready 200m away) sits waiting for a distant rider.</li><li><strong>Rolling Batch Bipartite Matching:</strong> Accumulate un-assigned orders (whose <code>predicted_prep_ready_time - travel_eta &lt;= dispatch_horizon</code>) and available/soon-free riders in a city zone every 20 seconds. Construct a bipartite cost graph where edge weight combines <code>driver_travel_eta</code>, <code>food_wait_penalty</code>, <code>SLA_breach_risk</code>, and <code>batching_compatibility</code> (same direction/drop cluster), solved via Min-Cost Max-Flow / Hungarian matching.</li><li><strong>Just-in-Time Dispatch (JIT):</strong> Defer dispatching until <code>now + travel_eta &gt;= predicted_food_ready</code> so riders arrive right as food is packed, unlocking dual-order batching opportunities while food cooks.</li></ul><p><strong>Tradeoff:</strong> A 20-second batch delay adds negligible latency to a 35-minute delivery while cutting empty rider miles by 15–20%.</p>",
        "followUp": "How do you prevent a single rider from being locked into two different zone-optimizer batches when a restaurant sits near a city-zone boundary?"
      },
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "Real-Time Restaurant Prep-Time & Dynamic Delivery ETA Pipeline",
        "prompt": "Design the low-latency ETA prediction system displayed on Swiggy&#39;s restaurant listing and checkout screens (100k+ QPS on listing feeds, strict 40ms SLA). Combine live kitchen load, rider supply, and road speeds while feeding back actual prep timestamps.",
        "whyAsked": "Tests two-tier ML feature serving (coarse listing cache vs exact checkout prediction) and streaming feedback loops.",
        "answerHtml": "<p>Split the architecture into a fast coarse-grained listing estimator and a high-precision checkout/post-order predictor backed by a streaming feature store.</p><ul><li><strong>Listing Page (100k QPS, 40ms SLA):</strong> Calling a full ML model for 50 restaurants per user scroll is too expensive. Precompute per-restaurant <code>prep_time_p50</code> every 60s in Redis/Aerospike (updated by active KDS order counts + merchant \"busy\" signals) and combine with zone-level H3-to-H3 travel-time lookup tables in memory.</li><li><strong>Checkout &amp; Dispatch (High Precision):</strong> Run a low-latency feature-store lookup (live rider density in H3 k-ring, restaurant queue depth, weather flag, item-complexity score) into a lightweight GBDT/ONNX model served in-process or via gRPC.</li><li><strong>Closed-Loop Telemetry:</strong> Stream <code>ORDER_ACCEPTED</code>, <code>RIDER_ARRIVED_RESTAURANT</code>, <code>FOOD_PICKED_UP</code>, and <code>DELIVERED</code> events via Kafka into Flink to continuously recalibrate per-merchant prep bias (compensating for restaurants that tap \"Food Ready\" prematurely).</li></ul><p><strong>Key Gotcha:</strong> Always separate <code>first_mile_eta</code> (rider-to-restaurant), <code>prep_time</code>, and <code>last_mile_eta</code>; computing <code>max(first_mile, prep) + last_mile</code> models parallel execution accurately.</p>",
        "followUp": "If a restaurant forgets to press \"Food Ready\" on their tablet 40% of the time, how can rider GPS dwell-time telemetry infer true kitchen delay automatically?"
      },
      {
        "topic": "Machine Coding & LLD",
        "difficulty": "Hard",
        "title": "Calendar Meeting & Multi-Participant Availability Conflict Manager",
        "prompt": "Implement an in-memory Calendar & Meeting Scheduler supporting user registration, working hours, booking meetings with multiple attendees, cancelling/declining, and findFirstCommonFreeSlots(userIds, durationMins, searchWindow). Twist: add recurring daily/weekly meetings and room-capacity matching.",
        "whyAsked": "Swiggy machine coding evaluates clean domain value objects, interval-merging algorithms, and extensible recurrence rules.",
        "answerHtml": "<p>Represent all times as immutable UTC epoch intervals <code>[start, end)</code> and isolate recurrence expansion from busy-interval merging.</p><ul><li><strong>Per-User Busy Index:</strong> Store accepted meetings per user in a <code>TreeMap&lt;Long, Meeting&gt;</code> (or expand recurring rules lazily within the queried <code>searchWindow</code> via a <code>RecurrenceRule</code> interface).</li><li><strong>Finding Common Free Slots (O(M log M)):</strong> Fetch each participant&#39;s busy intervals + outside-working-hours blocks inside <code>searchWindow</code>. Collect all intervals into one list, sort by <code>start</code>, merge overlapping intervals in one linear pass, and scan the complement gaps &gt;= <code>durationMins</code>.</li><li><strong>Atomic Multi-User Booking:</strong> Acquire user locks in sorted <code>userId</code> order before checking conflicts and committing so two concurrent schedulers booking overlapping attendees never deadlock or double-book.</li></ul><pre><code>// Merge busy intervals then check gaps &gt;= duration\nif (cur.start &gt; mergedEnd &amp;&amp; cur.start - mergedEnd &gt;= durationMs) {\n  freeSlots.add(new Interval(mergedEnd, cur.start));\n}\nmergedEnd = Math.max(mergedEnd, cur.end);</code></pre><p><strong>Complexity:</strong> <code>O(M log M)</code> across <code>M</code> total busy intervals inside the query window; <code>O(M)</code> auxiliary space.</p>",
        "followUp": "How do you adapt findFirstCommonFreeSlots if one attendee is marked \"optional\" and may be double-booked only when zero fully-free slots exist?"
      },
      {
        "topic": "System Design (LLD)",
        "difficulty": "Medium-Hard",
        "title": "Hyperlocal Rider Allocation Engine with Pluggable Scoring Strategies",
        "prompt": "Design the LLD for Swiggy&#39;s Rider Allocation service matching an order to top candidate delivery partners based on proximity, idle wait time, rider rating, and current active-bag capacity (for clubbing). Ensure new ranking rules can be A/B tested without modifying core dispatch orchestration.",
        "whyAsked": "Tests Strategy + Chain-of-Filters + Registry patterns for clean A/B experimentation.",
        "answerHtml": "<p>Decompose allocation into three decoupled stages: Eligibility Filtering, Pluggable Scoring, and Atomic Offer Lease.</p><ul><li><strong>Filter Chain (<code>RiderFilter</code>):</strong> Composable predicates eliminating ineligible riders early (online status, max active orders &lt; 2, vehicle supports bulk/fragile order, excluded previously-rejected riders for this order).</li><li><strong>Scoring Strategy (<code>ScoringPolicy</code>):</strong> Inject normalized weighted scorers (e.g., <code>0.5 * etaScore + 0.3 * idleTimeScore + 0.2 * clubbingOverlapScore</code>). Bind policies by experiment ID in a <code>StrategyFactory</code> so city-level A/B flags swap algorithms dynamically.</li><li><strong>Order-Clubbing Guard:</strong> Encapsulate bag volume/weight and SLA detour bounds inside a <code>BatchEligibilityEvaluator</code> so second-order assignment never exceeds hot-food delivery guarantees for the first order.</li></ul><p><strong>Key Gotcha:</strong> Normalize raw features (minutes, stars, rupees) onto <code>[0, 1]</code> before applying weights, otherwise raw distance in meters dominates 5-star ratings.</p>",
        "followUp": "How do you test a new ML scoring strategy in shadow mode against production orders without altering live rider dispatches?"
      },
      {
        "topic": "Networking & Infra Architecture",
        "difficulty": "Medium-Hard",
        "title": "DNS to TCP to Load Balancer: Round Robin vs Least Connections at Dinner Peak",
        "prompt": "Trace a Swiggy search request from mobile app to backend pod (DNS, TLS 1.3, L7 Load Balancer). Then explain why Round Robin degrades tail latency during uneven restaurant-search query costs while Least Connections / Peak-EWMA outperforms it, and how ephemeral port exhaustion happens.",
        "whyAsked": "Swiggy explicitly tests full-stack network lifecycle understanding and load-balancer scheduling algorithms.",
        "answerHtml": "<p>Understanding packet/connection state across every hop exposes why naive load-balancing fails under heavy-tailed request costs.</p><ul><li><strong>Request Lifecycle:</strong> App resolves DNS (respecting local OS/JVM TTL cache), opens TCP 3-way handshake + TLS 1.3 1-RTT (or 0-RTT resumption) to edge L7 ALB/Envoy, which routes over persistent HTTP/2 or pooled HTTP/1.1 connections to backend pods.</li><li><strong>Round Robin vs Least Connections / EWMA:</strong> Restaurant searches with complex dietary filters take 120ms while simple keyword hits take 8ms. Round Robin blindly sends equal traffic to a pod currently choking on 10 slow 120ms queries, queueing fast 8ms requests behind them. <strong>Least Connections</strong> (or Envoy&#39;s <strong>Peak EWMA</strong> latency-weighted routing) steers new traffic to pods with fewer active in-flight requests and faster recent responses.</li><li><strong>Ephemeral Port Exhaustion:</strong> If an L7 proxy opens fresh TCP connections per backend call instead of pooling <code>keep-alive</code> sockets, 60s <code>TIME_WAIT</code> sockets exhaust the ~28k–64k ephemeral port range per target IP:port at ~1,000 RPS. Reuse persistent pooled connections!</li></ul><p><strong>Gotcha:</strong> In JVM clients, default <code>networkaddress.cache.ttl</code> can pin stale DNS records forever unless explicitly capped (e.g., 30s) during ALB IP scaling.</p>",
        "followUp": "Why can Least Connections still create a \"herd\" onto a newly booted cold pod whose JIT isn&#39;t warmed up yet, and how does Slow-Start warmup prevent it?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Two-Pass Grid DP for Maximum Points & Dual-Collector Cherry Pickup Proof",
        "prompt": "Given an N x N grid with positive reward cells, negative penalty cells, and blocked walls (-1), first derive the single-pass max-points DP. Then prove why running two greedy single-collector passes fails for a round-trip (0,0)->(N-1,N-1)->(0,0) and derive the O(N^3) coupled DP invariant.",
        "whyAsked": "Tests spotting subtle non-independent greedy reductions and replacing them with synchronized step-state DP.",
        "answerHtml": "<p>A round trip is equivalent to two walkers moving simultaneously from <code>(0, 0)</code> to <code>(N-1, N-1)</code> at synchronized Manhattan step <code>t = r + c</code>.</p><ul><li><strong>Why Two Sequential Passes Fail:</strong> Picking the locally maximum first trip can leave two disjoint positive clusters unreachable by a single second pass, whereas taking two slightly suboptimal paths jointly collects both clusters without revisiting empty cells.</li><li><strong>Synchronized Step Invariant:</strong> At step <code>t = r1 + c1 = r2 + c2</code>, columns <code>c1 = t - r1</code> and <code>c2 = t - r2</code> are uniquely determined by <code>(t, r1, r2)</code>! Let <code>dp[t][r1][r2]</code> be max points collected by both walkers reaching <code>(r1, c1)</code> and <code>(r2, c2)</code>.</li><li><strong>No Double-Counting Guarantee:</strong> Because both walkers always have identical <code>r + c == t</code>, they can occupy the same cell <em>if and only if</em> <code>r1 == r2</code> at the same step <code>t</code>! Add <code>grid[r1][c1]</code> once if <code>r1 == r2</code>, else add <code>grid[r1][c1] + grid[r2][c2]</code>, transitioning from the 4 combinations of previous steps <code>(r1, r2), (r1-1, r2), (r1, r2-1), (r1-1, r2-1)</code>.</li></ul><p><strong>Complexity:</strong> <code>O(N^3)</code> time; <code>O(N^2)</code> space by rolling over step <code>t</code>.</p>",
        "followUp": "How do you compress this DP cleanly to O(N^2) memory without overwriting values needed in the current step t?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Binary Strings Without Consecutive Ones & O(log N) Matrix Exponentiation",
        "prompt": "Count the number of binary strings of length N containing no consecutive \"1\"s modulo 10^9 + 7. Derive the state recurrence for N <= 10^6, then prove the 2x2 matrix exponentiation solution for N = 10^18.",
        "whyAsked": "Shows progression from state-machine DP to Fibonacci identity and fast linear-recurrence matrix exponentiation.",
        "answerHtml": "<p>Track valid string counts by their ending bit, collapse into Fibonacci recurrence, and apply binary exponentiation for giant <code>N</code>.</p><ul><li><strong>State Recurrence Derivation:</strong> Let <code>end0[i]</code> and <code>end1[i]</code> be valid strings of length <code>i</code> ending in <code>0</code> and <code>1</code>. Appending <code>0</code> is always valid: <code>end0[i] = end0[i-1] + end1[i-1]</code>. Appending <code>1</code> requires previous bit <code>0</code>: <code>end1[i] = end0[i-1]</code>. Total <code>T[i] = end0[i] + end1[i]</code> satisfies <code>T[i] = T[i-1] + T[i-2]</code> with <code>T[1] = 2, T[2] = 3</code>.</li><li><strong>O(log N) Matrix Exponentiation for N = 10^18:</strong> Represent <code>[T[i], T[i-1]]^T = [[1, 1], [1, 0]] * [T[i-1], T[i-2]]^T</code>. Raise the <code>2x2</code> transition matrix to power <code>N - 2</code> via repeated squaring modulo <code>10^9 + 7</code>.</li><li><strong>Overflow Guard:</strong> In 64-bit integer arithmetic, multiplying two values up to <code>10^9 + 6</code> reaches <code>10^18</code> (fits signed 64-bit <code>long</code>, NOT 32-bit <code>int</code>), applying <code>% MOD</code> after every product.</li></ul><pre><code>// Transition matrix M = [[1, 1], [1, 0]]\n// Result for N &gt;= 2: (M^(N-2) * [3, 2]^T)[0]</code></pre><p><strong>Complexity:</strong> <code>O(log N)</code> time and <code>O(1)</code> space for <code>N &lt;= 10^18</code>.</p>",
        "followUp": "How does the transition matrix size change if strings cannot contain K consecutive ones (e.g., no \"111\")?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Adding Two Linked Lists Without Reversal & Single-Pass Unverified-Target LCA",
        "prompt": "Add two non-negative numbers represented as forward-order singly linked lists (most significant digit at head) in O(N) time WITHOUT reversing or modifying the input lists. Then derive a single-pass Lowest Common Ancestor (LCA) invariant that handles the case where one target node might NOT exist in the tree.",
        "whyAsked": "Swiggy tests strict pointer-immutability constraints and subtle LCA false-positive traps.",
        "answerHtml": "<p>Align forward-order digits via length padding (or two stacks) for list addition, and decouple existence flags from LCA candidate bubbling.</p><ul><li><strong>List Addition Without Reversal:</strong> Compute lengths <code>L1, L2</code>. Either push nodes onto two stacks (<code>O(N)</code> space) or recursively align by passing <code>offset = |L1 - L2|</code> down the longer list first, returning carry from tail back to head while constructing new result nodes right-to-left! Using recursion/stacks leaves input lists strictly untouched.</li><li><strong>Why Naive LCA Fails on Missing Targets:</strong> Standard LCA returns <code>root</code> immediately when <code>root == p || root == q</code>. If <code>p</code> is in the tree and <code>q</code> is absent, naive LCA falsely returns <code>p</code> as the LCA!</li><li><strong>Verified Single-Pass LCA:</strong> Run full post-order traversal (never short-circuit early when <code>node == p</code>; recurse into children first!) and track boolean counters <code>foundP, foundQ</code> (or return <code>foundCount</code>). Return the node where both targets exist in distinct subtrees (or one is root and the other found below) AND verify <code>foundP &amp;&amp; foundQ</code> at the root.</li></ul><p><strong>Complexity:</strong> <code>O(N)</code> time for both; <code>O(max(L1, L2))</code> stack space and <code>O(H)</code> tree height space.</p>",
        "followUp": "Can you add two forward-order linked lists in O(1) auxiliary space without recursion, stacks, or mutating the input lists?"
      },
      {
        "topic": "Database Internals & MVCC",
        "difficulty": "Medium-Hard",
        "title": "Menu Catalog Cache Stampede Prevention & Cart Write-Pattern Tradeoffs",
        "prompt": "During an IPL match break, 80,000 users open a popular restaurant menu simultaneously right as its Redis cache key expires, threatening to crush the Postgres catalog DB. Compare singleflight, logical-TTL soft expiry, and distributed mutexes, and contrast Write-Through vs Write-Behind for user shopping carts.",
        "whyAsked": "Tests practical caching patterns under extreme skewed read traffic vs stateful cart persistence.",
        "answerHtml": "<p>Eliminate thundering herd DB misses on hot menu keys via soft-TTL background refresh + in-process singleflight coalescing.</p><ul><li><strong>Stampede Prevention:</strong> (1) <strong>Per-Pod Singleflight:</strong> Coalesce concurrent cache-miss requests for the same <code>restaurant_id</code> on a JVM/Go instance into one DB call shared across all waiting requests. (2) <strong>Logical Soft Expiry (Stale-While-Revalidate):</strong> Store <code>{payload, softExpireAt}</code> inside Redis with a much longer hard TTL. Requests seeing <code>now &gt; softExpireAt</code> immediately serve the slightly stale menu while asynchronously triggering <em>one</em> background refresh via a Redis <code>SET NX</code> lock.</li><li><strong>Cart Write-Through vs Write-Behind:</strong> User carts are low-volume per user but require crash survival and cross-device consistency. Use <strong>Write-Through</strong> (or synchronous Redis + async Kafka consumer with short retry) — pure Write-Behind risks losing cart items on Redis crash, annoying users mid-checkout.</li></ul><p><strong>Gotcha:</strong> Apply random jitter (+/- 15%) to cache TTLs during bulk menu ingestion so thousands of restaurants don&#39;t expire at the exact same second.</p>",
        "followUp": "If a restaurant disables an out-of-stock dish via Partner App, how do you propagate that update inside 2 seconds despite stale-while-revalidate caching?"
      },
      {
        "topic": "Java Concurrency & JVM Internals",
        "difficulty": "Medium-Hard",
        "title": "Java volatile Happens-Before Semantics, False Sharing & G1GC Pause Tuning",
        "prompt": "Explain exactly what Java&#39;s volatile guarantees (and does NOT guarantee) at the CPU memory-barrier and JMM happens-before level. Why can two volatile counters in the same object degrade throughput by 5x under multi-core writes, and how do you tune G1GC for sub-30ms dispatch pauses?",
        "whyAsked": "Swiggy Java backend rounds probe JMM memory barriers, hardware L1 cache coherence, and low-latency GC tuning.",
        "answerHtml": "<p><code>volatile</code> enforces visibility and instruction-reordering barriers, not mutual exclusion or cache-line isolation.</p><ul><li><strong>Happens-Before &amp; Atomicity Trap:</strong> Writing to a <code>volatile</code> variable emits store-load/store-store barriers so any subsequent read by another thread sees all prior writes made before the volatile store. However, compound read-modify-write ops (<code>count++</code>) are three steps (load, inc, store) and still lose updates without <code>AtomicInteger</code>/CAS.</li><li><strong>False Sharing:</strong> CPU cores cache memory in 64-byte cache lines. Placing two unrelated hot <code>volatile long</code> fields adjacent inside one class puts both on the same 64-byte line; Core 1 writing Field A invalidates Core 2&#39;s cached Field B (MESI protocol). Fix with <code>@Contended</code> (with <code>-XX:-RestrictContended</code>) or explicit padding fields.</li><li><strong>G1GC Low-Pause Tuning:</strong> Set <code>-XX:MaxGCPauseMillis=25</code>, keep Young Gen sized generously (avoiding premature promotion to Old Gen), eliminate humongous allocations, and size heap consistently (<code>-Xms == -Xmx</code>) with <code>-XX:+AlwaysPreTouch</code> to prevent OS page-fault stalls during dinner surge.</li></ul><p><strong>Key Gotcha:</strong> <code>-XX:MaxGCPauseMillis</code> is a soft target, not a hard SLA; if allocation rate exceeds collector bandwidth, G1GC still falls back to Full GC.</p>",
        "followUp": "Why does double-checked locking require volatile on the singleton field even if all fields inside the singleton object are immutable?"
      },
      {
        "topic": "System Design (LLD)",
        "difficulty": "Medium",
        "title": "Extensible Group-Order Bill Splitter with Exact Paise Remainder Allocation",
        "prompt": "Design an extensible Bill-Splitting engine for Swiggy Group Orders supporting EQUAL, EXACT, PERCENT, and ITEM_SHARE splits plus delivery-fee/packaging pro-rata distribution. Ensure zero floating-point rounding drift across any number of participants.",
        "whyAsked": "Tests precision financial modeling (integer minor units + deterministic remainder rules) and clean Strategy polymorphism.",
        "answerHtml": "<p>Perform every calculation in integer paise (<code>long</code>) and distribute division remainders deterministically so sums match total invoice exactly.</p><ul><li><strong>Precision &amp; Remainder Rule:</strong> Never use <code>double</code>/<code>float</code>. Store amounts in paise. When dividing <code>1000</code> paise equally among 3 users, assign base <code>1000 / 3 = 333</code> to all, and allocate the remainder <code>1000 % 3 = 1</code> paisa (+1 each to the first <code>R</code> users sorted deterministically by <code>userId</code> or payer-last convention).</li><li><strong>Pro-Rata Tax &amp; Packaging Fee:</strong> Pro-rate GST and delivery fees proportionally to each participant&#39;s subtotal using largest-remainder (Hamilton) method: allocate integer floors first, then distribute leftover paise to users with the largest fractional remainders.</li><li><strong>Strategy Composition:</strong> Encapsulate each split mode behind <code>SplitCalculator.computeShares(OrderContext)</code> with strict pre-persistence invariant check <code>assert sum(shares) == order.grandTotalPaise</code>.</li></ul><p><strong>Key Gotcha:</strong> Rounding each user&#39;s percentage independently causes off-by-1-paisa ledger mismatches unless remainder absorption is explicitly handled.</p>",
        "followUp": "If one participant cancels one item post-checkout via partial refund, how do you attribute tax and fee refunds cleanly across the group?"
      },
      {
        "topic": "Incident & Engineering Judgment",
        "difficulty": "Medium",
        "title": "IPL Match-Break Traffic Surge Causes 504 Timeouts on Restaurant Listing API",
        "prompt": "At 9:30 PM during an IPL innings break, traffic spikes 6x in 90 seconds. The personalized restaurant-feed API starts returning HTTP 504 Gateway Timeouts because the ML ranking service cannot keep up. Outline your immediate degradation playbook and long-term architectural fix.",
        "whyAsked": "Tests pragmatic graceful degradation (preserving core ordering capability over personalization) during sudden flash traffic.",
        "answerHtml": "<p>Shed expensive personalization gracefully so users can still browse nearby open restaurants and place orders at sub-200ms latency.</p><ul><li><strong>Immediate Degradation Switch:</strong> Flip a pre-built runtime feature flag (or automatic circuit-breaker fallback on the ML ranker) to bypass personalized ML scoring and serve precomputed hyperlocal popularity/ETA-sorted lists cached at Redis/CDN edge per H3 zone.</li><li><strong>Non-Critical Feature Shedding:</strong> Temporarily disable secondary synchronous calls (personalized offer badges, dynamic banner carousels, review-snippet hydration) and tighten timeouts to 80ms so slow optional enrichments never drag down the core feed.</li><li><strong>Long-Term Prevention:</strong> Pre-warm zone-level fallback feeds continuously, apply predictive autoscaling before known cricket/festival windows, and decouple core availability/price data from heavy ML ranking pipelines.</li></ul><p><strong>Key Principle:</strong> Serving a fast, slightly generic restaurant feed converts orders; timing out waiting for a perfect ML score yields zero revenue.</p>",
        "followUp": "How do you configure CDN/edge rate limiting so genuine hungry users aren&#39;t blocked while scraper bots hitting the feed during peak are shed?"
      }
    ],
    "experiences": [
      {
        "trackLabel": "On-Campus SDE-1 (Delivery Logistics & ETA)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Hard",
        "verdict": "Offer Extended",
        "overview": "Focused 4-round campus process featuring a Golang/Java-friendly OA, edge-case-heavy DSA screening, a runnable 90-minute SOLID Machine Coding round with live strategy extensions, and an infrastructure-focused HM round.",
        "rounds": [
          {
            "name": "Round 1 — HackerRank Online Assessment",
            "duration": "90 mins",
            "summary": "3 coding questions (DP, greedy matrix, linked list) where complete edge-case coverage secured shortlist.",
            "actualQuestions": [
              "Count binary strings without consecutive 1s (large N modulo `10^9+7`)",
              "Add two forward-order linked lists without reversing inputs",
              "Row with maximum 1s in sorted binary matrix"
            ]
          },
          {
            "name": "Round 2 — Technical DSA Round",
            "duration": "60 mins",
            "summary": "Live coding in Java. Interviewer probed missing-node edge cases in tree LCA and compressing Cherry Pickup from 4D to 3D DP.",
            "actualQuestions": [
              "Lowest Common Ancestor in a binary tree when `p` or `q` may not exist",
              "Two-pass grid DP collecting positive/negative rewards (Cherry Pickup)"
            ]
          },
          {
            "name": "Round 3 — Runnable Machine Coding + Live Extension",
            "duration": "90 mins",
            "summary": "Built a runnable Delivery Partner Allocation Engine using Strategy interfaces, spatial buckets, and driver tests; extended live to add order batching and surge priority weights without modifying core dispatch orchestration.",
            "actualQuestions": [
              "Implement runnable Delivery Partner Allocation service with proximity and rating strategies",
              "Live extension: plug in multi-order batching strategy without altering existing dispatcher code"
            ]
          },
          {
            "name": "Round 4 — Hiring Manager & Core CS",
            "duration": "45 mins",
            "summary": "Walked through end-to-end DNS-to-service request lifecycle, order matching/async queues, and JVM `volatile`/G1GC tuning.",
            "actualQuestions": [
              "Trace DNS -> TCP -> Load Balancer -> Service; compare Round Robin vs Least Connections",
              "Explain `volatile` happens-before visibility vs `AtomicInteger`"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium to Medium-Hard (3D Grid DP, Binary Trees with edge guards, Linked Lists, Matrix search) plus a 90–120 minute runnable SOLID OOP Machine Coding build extensible to new live rules.",
          "**Core Subjects & System Design Depth:** Interface-first SOLID design (Strategy/Observer), order-matching & async queue HLD, L4/L7 networking (DNS, TCP/TLS, LB algorithms), and JVM concurrency/G1GC internals.",
          "**Real Round Eliminators & Traps:** Tight coupling in Machine Coding that forces a rewrite during the live extension, blindly reciting 5-line LeetCode LCA without checking missing nodes, or superficial networking/GC answers in HM.",
          "**Pre-Interview Preparation Checklist:** Practice 90-minute runnable SOLID Machine Coding (Food Delivery, Restaurant Inventory, Task Scheduler) with pluggable interfaces; review missing-node tree checks and end-to-end HTTP/LB request tracing."
        ]
      },
      {
        "trackLabel": "Summer Intern -> PPO Conversion (Instamart Fulfillment)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "PPO Converted",
        "overview": "Converted a 2-month Instamart backend internship (dark-store inventory threshold alerts in Java/Kafka) into an SDE-1 offer via a final runnable Calendar Machine Coding + DB optimization bar-raiser.",
        "rounds": [
          {
            "name": "Round 1 — Intern Online Assessment",
            "duration": "75 mins",
            "summary": "3 coding questions in Java/Golang covering in-place matrix transforms and sorted two-pointer deduplication.",
            "actualQuestions": [
              "In-place 90-degree clockwise matrix rotation",
              "3-Sum unique triplets without `HashSet` overhead"
            ]
          },
          {
            "name": "Round 2 — Intern DSA & Machine Coding Screen",
            "duration": "60 mins",
            "summary": "Live coding on Snake & Ladder cycle validation plus composite SQL indexing queries.",
            "actualQuestions": [
              "Validate cycles in a Snake & Ladder board configuration",
              "Design composite index for active order tracking"
            ]
          },
          {
            "name": "Round 3 — PPO Final Technical Review",
            "duration": "60 mins",
            "summary": "Reviewed internship service PRs, partial-index optimization on Postgres orders table, plus a runnable Calendar Availability Machine Coding prompt with live recurring-slot extension.",
            "actualQuestions": [
              "Design runnable Calendar Meeting & Common Free-Slot Manager with live recurring-slot extension",
              "How would a partial Postgres index reduce write amplification on active orders?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium (In-place Matrix, Two Pointers, Graph Cycle validation, Interval Merging) plus clean runnable OOP/LLD coding that handles live feature extensions gracefully.",
          "**Core Subjects & System Design Depth:** Interval merging and UTC normalization in scheduling LLD, Postgres partial/composite indexing (`EXPLAIN` plans), and async Kafka alert pipelines from internship work.",
          "**Real Round Eliminators & Traps:** Missing infinite-loop cycle validation in board-game LLD, forgetting timezone/boundary edge cases in calendar slot merging, or failing to tie internship PRs to concrete DB/latency metrics.",
          "**Pre-Interview Preparation Checklist:** Document every internship optimization with `EXPLAIN ANALYZE` or p95 before/after numbers; drill interval merging and runnable SOLID OOP scheduling problems."
        ]
      },
      {
        "trackLabel": "Off-Campus Backend Drive (Consumer Search & Feed)",
        "cycle": "2024–2025 Hiring Cycle",
        "driveType": "Off-Campus",
        "difficulty": "Hard",
        "verdict": "Rejected in Final Loop",
        "overview": "Cleared OA and DSA R1 smoothly, implemented a runnable Splitwise Machine Coding solution with live extension, but fell short in HM Core CS due to Java memory-visibility misconceptions and shallow load-balancing reasoning.",
        "rounds": [
          {
            "name": "Round 1 — DSA Screening",
            "duration": "60 mins",
            "summary": "Solved forward linked-list addition and sorted binary matrix row-max-1s cleanly.",
            "actualQuestions": [
              "Add two numbers in linked lists without reversing",
              "Row with maximum 1s in `O(R + C)`"
            ]
          },
          {
            "name": "Round 2 — Runnable Machine Coding",
            "duration": "90 mins",
            "summary": "Built a runnable Splitwise service cleanly with paise rounding, greedy debt simplification, and live support for `PERCENT` split validation.",
            "actualQuestions": [
              "Implement runnable Splitwise with `EQUAL`/`EXACT`/`PERCENT` splits, debt simplification, and live validation twist"
            ]
          },
          {
            "name": "Round 3 — HM & Core CS (Elimination)",
            "duration": "45 mins",
            "summary": "Claimed `volatile` makes `count++` thread-safe in Java and could not explain why Round Robin degrades when backend pod latencies are skewed.",
            "actualQuestions": [
              "Does `volatile` make `count++` atomic in Java? Why or why not?",
              "Compare Round Robin vs Least Connections under heterogeneous request latency"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium (Linked Lists, Sorted Matrix Two-Pointer, Greedy Graph simplification) plus a 90-minute runnable SOLID OOP Machine Coding round resilient to live extensions.",
          "**Core Subjects & System Design Depth:** JVM Memory Model (`volatile` visibility vs `AtomicInteger`/CAS atomicity, G1GC pauses), L4/L7 Load Balancing (Round Robin vs Least Connections under slow pods), and WAL/async queue tradeoffs.",
          "**Real Round Eliminators & Traps:** Conflating `volatile` visibility with read-modify-write atomicity, or assuming Swiggy's HM round is pure behavioral while failing distributed-systems/LB fundamentals.",
          "**Pre-Interview Preparation Checklist:** Revise JVM JMM (`volatile`, `synchronized`, `AtomicInteger`, happens-before) and trace how load balancers, circuit breakers, and async queues behave when one downstream pod degrades."
        ]
      }
    ]
  },
  "paypal": {
    "qa": [
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "Idempotent Cross-Currency Checkout & Exactly-Once Wallet Settlement Ledger",
        "prompt": "Design PayPal’s core wallet-to-merchant checkout service handling 50,000 TPS globally. Clients retry timed-out POST requests with exponential backoff while downstream FX conversion and acquirer banks can stall for 8 seconds. Guarantee no double debits, atomic double-entry ledger balance, and graceful state recovery.",
        "whyAsked": "PayPal’s signature system-design probe testing idempotency keys, saga state machines, and ledger isolation.",
        "answerHtml": "<p>Couple strict idempotency leasing at the API gateway with a double-entry ledger and asynchronous compensation.</p><ul><li><strong>Atomic Idempotency State Machine:</strong> Persist <code>(merchant_id, idempotency_key, request_hash)</code> in transactional storage as <code>IN_PROGRESS</code> before firing downstream calls. Concurrent duplicate retries inspect the row: if <code>request_hash</code> mismatches, reject with HTTP 422; if completed, replay stored cached response; if in-flight, return 409/202 Retry-After without re-charging.</li><li><strong>Authorized Hold then Capture:</strong> Lock funds in ledger as a balanced debit/credit <code>PENDING_HOLD</code> entry referencing an immutable FX quote ID, then complete asynchronously via Outbox event to downstream bank settlement rather than holding a distributed 2PC lock over external HTTP sockets.</li><li><strong>Deterministic Deadlock Ordering:</strong> Always lock wallet account rows in ascending <code>account_id</code> order during P2P transfers so two concurrent reverse transfers can never deadlock each other.</li></ul>",
        "followUp": "If the database commits the debit + outbox row, and the Pod crashes before publishing to Kafka, how does Debezium/CDC or polling close the gap cleanly?"
      },
      {
        "topic": "Networking & Security Infrastructure",
        "difficulty": "Hard",
        "title": "Merchant Webhook Delivery Pipeline with mTLS, HMAC-SHA256 & Slow-Receiver Isolation",
        "prompt": "Architect PayPal’s webhook dispatch platform notifying 500,000 heterogeneous merchants on payment capture/dispute events. A handful of offline merchants tarpit TCP connections for 30s without closing sockets. Prevent worker-pool starvation, guarantee replay/tamper resistance, and support at-least-once delivery.",
        "whyAsked": "Evaluates outbound network isolation (bulkheading/host-tier queues), cryptographic verification, and backpressure.",
        "answerHtml": "<p>Never share one global HTTP client pool across healthy and misbehaving external webhook endpoints.</p><ul><li><strong>Per-Domain Circuit Breaker &amp; Tiered Queues:</strong> Route events dynamically between Fast Delivery topics and Slow/Backoff retry topics keyed by destination domain hash. If a merchant endpoint triggers consecutive timeouts or 5xx responses, trip an exponential circuit breaker and isolate retries onto low-priority dead-letter queues so compliant merchants stay unaffected.</li><li><strong>Webhook Cryptographic Authentication:</strong> Sign the exact canonical payload + timestamp header with merchant-scoped HMAC-SHA256 secrets plus a transmission UUID; enforce strict ±5 minute timestamp skew validation on the receiver side to stop replay attacks, while internal hops enforce mutual TLS (mTLS).</li></ul>",
        "followUp": "How do you safely rotate a merchant webhook signing secret zero-downtime while in-flight retries generated under the previous key are still draining?"
      },
      {
        "topic": "System Design (HLD)",
        "difficulty": "Medium-Hard",
        "title": "Multi-Acquirer Payment Routing & Active-Active Anomaly Failover Engine",
        "prompt": "A regional card acquirer suddenly drops from 99.4% authorization success to 62% during Black Friday traffic without returning clean HTTP 500s (it silently soft-declines timeouts). Design an adaptive smart payment router that shifts traffic across secondary processors while avoiding feedback oscillation.",
        "whyAsked": "Tests real-time windowed health scoring, hysteresis dampening, and passive/active circuit breaking in payments.",
        "answerHtml": "<p>Binary up/down health checks miss silent soft-decline degradation; routing needs rolling sliding-window SLIs with controlled traffic probing.</p><ul><li><strong>Sliding Window Scorecard:</strong> Aggregate rolling 30s outcomes partitioned by <code>(acquirer, card_network, BIN_prefix, currency)</code> separating user-fault declines (insufficient funds) from infra failures (timeout, gateway 5xx, issuer unreachable).</li><li><strong>Dampened Canary Shifting:</strong> Instead of flipping 100% of volume instantly (which overloads backup acquirers into cascading failure), cap failover ramp with hysteresis cooldowns and hold back 2–5% canary probes on the degraded processor to detect recovery automatically.</li></ul>",
        "followUp": "Why must idempotent acquirer retries enforce strict Visa/Mastercard lifecycle rules rather than re-submitting a fresh raw card authorization after an ambiguous network timeout?"
      },
      {
        "topic": "System & LLD Design",
        "difficulty": "Medium-Hard",
        "title": "Real-Time Top-K Velocity Fraud Detector & Sliding-Window IP/Account Rate Limiter",
        "prompt": "Design a payment fraud-velocity module checking two invariants at 25,000 QPS before issuing risk approval: (1) total spend per card in the trailing 10 minutes must not exceed threshold X, and (2) surface the top-50 highest-velocity destination merchant IDs over any trailing 5-minute window.",
        "whyAsked": "Combines sliding-window memory efficiency with approximate vs exact heavy-hitter streaming tradeoffs.",
        "answerHtml": "<p>Exact per-event retention across millions of cards blows up Redis RAM under burst attacks; discrete time-bucketed rings slash overhead while staying bounded.</p><ul><li><strong>10-Minute Velocity Aggregation:</strong> Store 10 one-minute hash buckets per card (or a sub-minute Sliding Window Counter interpolated across adjacent buckets) inside Redis pipelined Lua scripts—updating exact counts and TTL cleanly in O(1).</li><li><strong>Top-50 Merchant Stream:</strong> Exact heap+map works per shard, while across distributed partitions Space-Saving / HeavyKeeper or Count-Min Sketch + Min-Heap merges top-K summaries across worker shards every 5 seconds with formal additive error guarantees.</li></ul>",
        "followUp": "Why can naive fixed-window counters at minute boundaries allow 2x the allowed velocity limit in a 2-second burst across 00:59 to 01:01?"
      },
      {
        "topic": "System & LLD Design",
        "difficulty": "Medium-Hard",
        "title": "Hierarchical RBAC Folder & Settlement Report Engine with Snapshot Caching",
        "prompt": "Design an enterprise merchant portal directory & permissions system supporting nested organization units, inherited read/refund/export roles, explicit deny overrides, and O(1) authorization checks on API requests.",
        "whyAsked": "Tests tree permission modeling, explicit-deny dominance, and cache invalidation on hierarchy moves.",
        "answerHtml": "<p>Avoid walking N parent hierarchy hops on every synchronous checkout API call.</p><ul><li><strong>Materialized Path / Closure Table:</strong> Store tree structure in PostgreSQL using a closure table <code>(ancestor_id, descendant_id, depth)</code> so inherited roles resolve via one indexed join, alongside explicit <code>DENY &gt; ALLOW</code> precedence evaluation.</li><li><strong>Compiled Token / Versioned Epoch Cache:</strong> Cache resolved effective capability bitmasks per <code>(user_id, org_id, role_version)</code> in Redis; increment the org-level <code>role_version</code> counter whenever any ancestor policy updates so stale entitlements invalidate immediately in O(1).</li></ul>",
        "followUp": "What edge cases happen if two admins simultaneously move an org subtree creating a cycle in parent pointers?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Coloring an N x 3 Payment Reconciliation Grid Modulo 10^9 + 7 (Linear Recurrence Approach)",
        "prompt": "Frequently seen in PayPal’s advanced assessments: given N rows by 3 columns and 3 settlement tag colors such that no two adjacent cells (horizontal or vertical) share a color, explain why brute DFS fails above N=10 and derive the O(1)-state DP & O(log N) matrix exponentiation optimization.",
        "whyAsked": "Tests whether candidates recognize symmetrical pattern equivalence classes across rows instead of tracking all 27 permutations.",
        "answerHtml": "<p>A row of 3 cells with no horizontal matches has <code>3 * 2 * 2 = 12</code> valid colorings, partitioning strictly into just <strong>two symmetry classes</strong>!</p><ul><li><strong>Symmetry State Compression:</strong> Class A (<code>ABA</code> two-color pattern, 6 combinations) transitions to <code>3 * ABA + 2 * ABC</code> in the next row. Class B (<code>ABC</code> three-color pattern, 6 combinations) transitions to <code>2 * ABA + 2 * ABC</code>.</li><li><strong>Complexity Collapse:</strong> Reduces <code>O(N * 12^2)</code> down to <code>O(N)</code> with 2 scalar variables (or <code>O(log N)</code> via 2x2 matrix binary exponentiation when <code>N &lt;= 10^{18}</code>)!</li></ul>",
        "followUp": "How does the number of equivalence classes change if columns scale from 3 to M = 5?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Minimum-Moves K-Token Synchronization on Directed Cyclic Pipelines (BFS vs State Symmetry)",
        "prompt": "PayPal’s K-Frogs queue / token synchronization problem asks for the minimum synchronized moves across interdependent queue positions until all targets align without collisions. Analyze why naive state BFS explodes and how you prune symmetries or use meet-in-the-middle.",
        "whyAsked": "Evaluates candidate ability to quantify state-space size before coding and apply bitmask canonicalization / A* bounds.",
        "answerHtml": "<p>Before allocating a visited hash set, compute exact branching factor <code>b^d</code> and state cardinality <code>binom(N, K)</code>.</p><ul><li><strong>Canonical State Hashing:</strong> Sort indistinguishable token positions and pack them into a single 64-bit integer bitmask so unordered equivalent states collapse completely instead of being explored K! times.</li><li><strong>Bidirectional BFS + Lower-Bound Admissible Heuristic:</strong> Searching from both Start and Goal halves exponent depth (<code>O(b^{d/2})</code>). Ordering remaining steps via Hungarian / minimum-matching lower bound prunes hopeless queue branches instantly.</li></ul>",
        "followUp": "How do you detect unreachable configurations mathematically in O(N) parity/inversion checks before starting BFS?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Rotated Sorted Array Binary Search Under Duplicate Elements & Overflow Invariants",
        "prompt": "Standard rotated binary search fails silently when duplicates exist (`[1,0,1,1,1]`) or integer mid-point overflow occurs. Formally prove the loop invariant splitting sorted vs contaminated halves and when time degrades to O(N).",
        "whyAsked": "Tests rigorous boundary-invariant proofs over memorized binary search snippets.",
        "answerHtml": "<p>At least one half of a rotated strictly distinct array is guaranteed sorted. Duplicates violate monotonicity across <code>nums[lo] == nums[mid] == nums[hi]</code>.</p><ul><li><strong>Safe Three-Way Branch:</strong> Compute <code>mid = lo + ((hi - lo) &gt;&gt; 1)</code>. If <code>nums[lo] == nums[mid] &amp;&amp; nums[mid] == nums[hi]</code>, neither half proves monotonicity cleanly—safely shrink boundaries <code>lo++; hi--</code> (causing worst-case <code>O(N)</code> on arrays like <code>[1,1,...,0,1]</code>, which is an information-theoretic lower bound!).</li><li><strong>Non-Duplicate Half Check:</strong> Otherwise check <code>nums[lo] &lt;= nums[mid]</code> to prove left sortedness, verifying target range inclusivity strictly on closed bounds.</li></ul>",
        "followUp": "Prove why no deterministic algorithm can achieve o(N) worst-case search when arbitrary duplicate values exist in a rotated sorted array."
      },
      {
        "topic": "Core CS & SQL Query Internals",
        "difficulty": "Medium-Hard",
        "title": "Diagnosing Slow SQL Queries: Index Scan Suppression, Implicit Casts & Window Functions",
        "prompt": "A PayPal reconciliation query filtering `WHERE DATE(created_at) = \"2026-12-01\" AND status != \"FAILED\"` does a full 80M-row sequential scan despite an index on `(created_at, status)`. Trace query planner failure modes and rewrite for index-only seek + ties-safe ranking.",
        "whyAsked": "PayPal technical rounds heavily scrutinize SQL execution plans, SARGability, and window function edge cases.",
        "answerHtml": "<p>Wrapping indexed columns inside scalar functions destroys SARGability (Search ARGument-ability) because B+ Tree keys store raw timestamps, not evaluated function outputs.</p><ul><li><strong>Two Silent Index Killers:</strong> (1) <code>DATE(created_at)</code> forces row-by-row function evaluation—rewrite as bounded range <code>created_at &gt;= '2026-12-01 00:00:00' AND created_at &lt; '2026-12-02 00:00:00'</code>. (2) Implicit type coercion (comparing <code>VARCHAR</code> column against bare integer literal) silently disables indexes in MySQL/Postgres!</li><li><strong>Window Ties Precision:</strong> Use <code>DENSE_RANK() OVER (PARTITION BY merchant_id ORDER BY amount DESC)</code> rather than `LIMIT 1 OFFSET N-1` so equal high-value transactions are never dropped ambiguously.</li></ul>",
        "followUp": "Why does selecting a wide extra column not present in a secondary composite index trigger random Heap/Clustered key lookups—and how does a Covering Index (`INCLUDE`) avoid them?"
      },
      {
        "topic": "Core CS & Database Internals",
        "difficulty": "Medium-Hard",
        "title": "MVCC Snapshot Isolation, Phantom Reads & Lost Updates in Account Balance Updates",
        "prompt": "Trace step-by-step how two concurrent transactions reading a $100 merchant balance under PostgreSQL REPEATABLE READ vs READ COMMITTED either suffer a Lost Update or throw a serialization failure. Contrast optimistic version CAS vs SELECT ... FOR UPDATE.",
        "whyAsked": "Essential database concurrency rigor for financial systems where wrong isolation choices leak money.",
        "answerHtml": "<p>Naive read-then-write in application memory fails even under Snapshot Isolation unless guarded cleanly.</p><ul><li><strong>Isolation Failure Modes:</strong> Under <code>READ COMMITTED</code>, T1 and T2 both read $100, compute $80 and $70, and commit silently—overwriting one deduction (Lost Update!). Under Postgres <code>REPEATABLE READ</code>, first-committer-wins detects concurrent row modification and aborts the second transaction with <code>SQLSTATE 40001</code> (serialization failure requiring client retry).</li><li><strong>Correct Patterns:</strong> (1) Atomic relative SQL update <code>UPDATE balances SET amt = amt - ? WHERE id = ? AND amt &gt;= ?</code> locks strictly at commit without stale read window; (2) Optimistic CAS <code>WHERE version = ?</code> retries cleanly under low contention; (3) Pessimistic <code>SELECT ... FOR UPDATE</code> serializes hot ledger rows cleanly at higher lock hold cost.</li></ul>",
        "followUp": "What is a Write Skew anomaly in REPEATABLE READ (e.g., maintaining >= $0 combined across two linked accounts) that atomic single-row locking still misses without SERIALIZABLE SSI?"
      },
      {
        "topic": "Language & Runtime Internals",
        "difficulty": "Medium",
        "title": "Java 8+ Streams Laziness, GC Allocation Pressure & BigDecimal Precision Traps",
        "prompt": "Identify why a high-throughput settlement transformer written with nested Java 8 parallelStream() and naive new BigDecimal(double) silently miscalculates tax cents and deadlocks the shared ForkJoinPool during DB calls.",
        "whyAsked": "Probes Java production pitfalls in FinTech systems beyond introductory Streams syntax.",
        "answerHtml": "<p>Both bugs cause silent production damage: binary floating-point contamination and common-pool thread starvation.</p><ul><li><strong>BigDecimal Floating Contamination:</strong> Calling <code>new BigDecimal(0.1)</code> passes binary approximation <code>0.10000000000000000555...</code>! Always pass String literals (<code>new BigDecimal(\"0.1\")</code>) or integer minor units (`long cents`), and check <code>compareTo() == 0</code> rather than <code>equals()</code> (since <code>1.0</code> vs <code>1.00</code> differ in scale under `equals()`).</li><li><strong>parallelStream() Blocking Hazard:</strong> All default `parallelStream()` pipelines share one JVM-wide <code>ForkJoinPool.commonPool()</code> sized to <code>cores - 1</code>. Executing blocking HTTP/SQL I/O inside it starves unrelated asynchronous tasks across the entire microservice!</li></ul>",
        "followUp": "When do short-lived Stream lambda objects get Scalar Replaced by JIT Escape Analysis versus triggering Young-Gen GC churn?"
      },
      {
        "topic": "Engineering Judgment & Post-Mortem",
        "difficulty": "Medium-Hard",
        "title": "Handling Duplicate Webhook Storms & Stale Ledger Reconciliation After a Cloud AZ Outage",
        "prompt": "Following a 12-minute availability zone partition, a message broker redelivers 400,000 queued capture webhooks, spiking DB CPU to 99% while customer support reports mismatched settlement totals. Structure your recovery & reconciliation sequence.",
        "whyAsked": "Evaluates calm financial incident command: stop bleeding first, verify idempotency, then reconcile cleanly.",
        "answerHtml": "<p>Prioritize stabilizing active checkout latency before draining historical backlog and reconciling state drift.</p><ul><li><strong>Triage &amp; Stabilization:</strong> Rate-limit backlog consumer concurrency (shed backlog refill via token bucket so live checkouts keep DB pool headroom), verify idempotency keys deduplicate redeliveries without double-posting credits, and inspect replication lag on read replicas.</li><li><strong>Deterministic Reconciliation:</strong> Compare internal immutable ledger event IDs against acquirer end-of-day settlement files (`three-way match`: Order Auth &harr; Wallet Ledger &harr; Bank Settlement), isolating true orphan records into a remediation queue rather than running manual ad-hoc SQL edits on live tables.</li></ul>",
        "followUp": "How do you design daily automated reconciliation jobs so 0.001% rounding or cross-midnight cutoff differences don’t page on-call unnecessarily?"
      }
    ],
    "experiences": [
      {
        "trackLabel": "On-Campus Software Engineer (Risk & Checkout SQL Platform)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "Offer Extended",
        "overview": "Balanced campus loop pairing a time-pressured HackerRank OA (DP + SQL MCQs) with two technical rounds heavily probing SQL execution plans, window functions, concurrency, payment security, and modular LLD.",
        "rounds": [
          {
            "name": "Round 1 — HackerRank Online Assessment",
            "duration": "90 mins",
            "summary": "2 coding problems plus 12 technical MCQs (SQL joins, DBMS normal forms, C++/Java concurrency & output snippets) where high speed and zero edge-case misses were required.",
            "actualQuestions": [
              "Coloring an `N x 3` grid with 3 colors modulo `10^9+7`",
              "Case-insensitive first repeated word with multi-delimiter cleanup"
            ]
          },
          {
            "name": "Round 2 — Technical Round 1 (DSA + Heavy SQL)",
            "duration": "60 mins",
            "summary": "Solved rotated array search quickly in CodePair, then spent 30 minutes debugging broken SQL joins and writing window-function aggregations.",
            "actualQuestions": [
              "Search in Rotated Sorted Array with and without duplicates",
              "Fix a broken `LEFT JOIN` + `COUNT(*)` query with a `WHERE` filter bug",
              "Write a rolling 3-transaction sum and `DENSE_RANK` top-3 query"
            ]
          },
          {
            "name": "Round 3 — Technical / LLD, Security & Manager Round",
            "duration": "60 mins",
            "summary": "Implemented In-Memory File System with thread-safe quota propagation, rewrote non-SARGable SQL predicates, and discussed OAuth2/JWT/TLS payment idempotency.",
            "actualQuestions": [
              "Design In-Memory File & Folder Hierarchy with thread-safe quota enforcement",
              "Why does `YEAR(created_at) = 2025` defeat B-tree indexes and how do you rewrite it?",
              "How do OAuth2/JWT, TLS, and idempotency keys secure payment API retries?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium-Hard across HackerRank OA and CodePair (State-Compressed DP, Graphs/BFS, Intervals, Rotated Binary Search, String Parsing, LRU Cache) with strict edge-case handling and clean modular code.",
          "**Core Subjects & System Design Depth:** Heavy SQL mastery (`LEFT JOIN`, Window Functions `DENSE_RANK`/`LAG`, SARGable predicates, ACID, Sharding), Java concurrency/OOP LLD, and Payment Security/API Design (OAuth2, JWT, TLS, Idempotency).",
          "**Real Round Eliminators & Traps:** Treating PayPal like pure LeetCode and failing SQL `LEFT JOIN` filtering bugs, non-SARGable `YEAR()` index killers, or sloppy unmodularized CodePair implementations.",
          "**Pre-Interview Preparation Checklist:** Practice writing Window Functions (`DENSE_RANK`, rolling frames) and fixing broken `LEFT JOIN` queries without an engine; review OAuth2/JWT/TLS payment security and SARGable indexing."
        ]
      },
      {
        "trackLabel": "Summer Intern -> PPO Conversion (Core Payments API)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Medium",
        "verdict": "PPO Converted",
        "overview": "Entered via campus internship selection (DSA + Sudoku LLD + ACID SQL), shipped a query-caching and Java thread-pool profiling module during the summer, and converted via manager + peer panel review.",
        "rounds": [
          {
            "name": "Round 1 — Intern Selection Coding & Tech",
            "duration": "60 mins",
            "summary": "Focused on clean interval merging, XOR bit tricks, SQL joins, and DBMS ACID isolation properties.",
            "actualQuestions": [
              "Merge overlapping intervals and find max concurrent meetings",
              "Find two unique numbers when every other element appears twice"
            ]
          },
          {
            "name": "Round 2 — Intern LLD + Manager Review",
            "duration": "45 mins",
            "summary": "Designed a clean Sudoku Validator/Solver with bitmask state and discussed Java concurrency + behavioral ownership.",
            "actualQuestions": [
              "Implement Sudoku solver using bitmasks and explain MRV heuristic"
            ]
          },
          {
            "name": "Round 3 — End-of-Internship PPO Panel",
            "duration": "60 mins",
            "summary": "Evaluated production PR quality, integration test coverage, SQL query plan tuning, and Top-K concurrent scoreboard caching tradeoffs.",
            "actualQuestions": [
              "Design a thread-safe real-time Top-K merchant scoreboard with sliding window caching"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium (Intervals, Bit Manipulation, Backtracking with bitmask pruning, Heap/TreeSet Top-K) written cleanly in HackerRank/CodePair.",
          "**Core Subjects & System Design Depth:** DBMS ACID & SQL query plan tuning, Java concurrency (`ConcurrentHashMap`, thread pools) in internship services, and exact `TreeSet` vs sliding-window cache tradeoffs.",
          "**Real Round Eliminators & Traps:** Brute-forcing constraint problems without bitmask/pruning optimizations, skipping SQL `EXPLAIN` verification on staging DBs during internship, or weak thread-safety reasoning on shared caches.",
          "**Pre-Interview Preparation Checklist:** Drill bitmask backtracking and interval merging; during internships, validate every new SQL query with `EXPLAIN` and write automated integration tests for concurrent cache paths."
        ]
      },
      {
        "trackLabel": "Off-Campus SE-1 Drive (Merchant Onboarding)",
        "cycle": "2024–2025 Hiring Cycle",
        "driveType": "Off-Campus",
        "difficulty": "Hard",
        "verdict": "Rejected in Final Loop",
        "overview": "Cleared HackerRank OA speed gate and solved CodePair DSA problems cleanly, but was eliminated in Round 3 due to SQL three-valued NULL traps, non-SARGable queries, and weak transaction-isolation answers.",
        "rounds": [
          {
            "name": "Round 1 — HackerRank OA",
            "duration": "90 mins",
            "summary": "Cleared K-frogs simulation and disjoint-charset partitioning within 60 minutes.",
            "actualQuestions": [
              "Minimum simultaneous frogs croaking",
              "Split string into disjoint-character partitions"
            ]
          },
          {
            "name": "Round 2 — DSA Technical Interview",
            "duration": "60 mins",
            "summary": "Solved overlapping settlement intervals and rotated array search cleanly in Java.",
            "actualQuestions": [
              "Merge intersecting merchant settlement intervals",
              "Search in rotated sorted array with duplicates"
            ]
          },
          {
            "name": "Round 3 — SQL & Backend Deep Dive (Elimination)",
            "duration": "60 mins",
            "summary": "Tripped on `NOT IN` with `NULL` values, filtering a `LEFT JOIN` right-table column in `WHERE`, and failing to rewrite correlated subqueries into CTEs/window functions.",
            "actualQuestions": [
              "Why does `NOT IN` return 0 rows when a subquery contains a single `NULL`?",
              "Optimize a slow query using `YEAR(created_at)` and `HAVING` on a non-aggregated column"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium to Medium-Hard (Greedy Intervals, String Partitioning, Binary Search) solved rapidly on HackerRank OA and CodePair.",
          "**Core Subjects & System Design Depth:** Three-valued SQL `NULL` logic (`NOT IN` vs `NOT EXISTS`), `WHERE` vs `HAVING` execution order, CTE/window rewrites, SARGable index ranges, and ACID isolation/sharding.",
          "**Real Round Eliminators & Traps:** Assuming DSA alone clears PayPal — SQL optimization traps (`NOT IN` with `NULL`, `LEFT JOIN` + `WHERE` turning into `INNER JOIN`, non-SARGable functions) trigger immediate rejection.",
          "**Pre-Interview Preparation Checklist:** Practice rewriting correlated subqueries into CTEs + window functions; memorize SQL logical execution order (`FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY`) and `NULL` traps."
        ]
      }
    ]
  },
  "walmart": {
    "qa": [
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "Omnichannel Flash-Sale Cart Reservation & Store-Level Stock Consistency Across 5,000 Stores",
        "prompt": "Design Walmart’s omnichannel inventory platform syncing POS checkout lanes across 5,000 physical stores alongside 1M RPS online Thanksgiving/Black Friday traffic. Handle regional partitions without overselling limited-stock pickup items.",
        "whyAsked": "Tests hybrid online/offline distributed state, CAP tradeoffs, and hotspot counter partitioning.",
        "answerHtml": "<p>Separate store-local low-latency POS authority from sharded online edge reservation pools.</p><ul><li><strong>Buffered Online Safety Margin:</strong> Never expose 100% of a physical store’s last 3 units directly to uncoordinated online carts while in-store shoppers carry baskets around aisles! Reserve an online safety threshold (ATP — Available To Promise buffer) and sync store POS scans via edge Kafka/CDC streams in sub-second batches.</li><li><strong>Partitioned Flash-Sale Counters:</strong> For online-only warehouse SKUs under 1M RPS bursts, stripe inventory counts across <code>K</code> Redis keys (e.g., 64 shards) with atomic Lua decrements + time-bounded checkout leases synced back to CockroachDB/Cassandra/SQL ledger asynchronously.</li></ul>",
        "followUp": "If a store loses broadband internet to the cloud for 20 minutes, should physical POS registers block sales or stay AP, and how do you reconcile negative-ATP conflicts cleanly afterward?"
      },
      {
        "topic": "System Design (HLD)",
        "difficulty": "Hard",
        "title": "High-Throughput URL Shortener / Campaign Deep-Link Router (Zero-Collision Base62 & Edge Caching)",
        "prompt": "Frequently queried in Walmart technical loops: design a TinyURL / promotional deep-link service handling 100K redirects/sec (read-heavy 100:1) with zero slug collisions, custom vanity links, analytics without write lock contention, and single-digit millisecond P99.",
        "whyAsked": "Probes ID generation tradeoffs (KGS/Snowflake vs MD5 truncation collisions), CDN/Redis negative caching, and async click telemetry.",
        "answerHtml": "<p>Eliminate synchronous DB checks on URL creation AND eliminate DB writes on every click redirect.</p><ul><li><strong>Zero-Collision Key Generation:</strong> Rather than hashing URLs with MD5 and retrying DB collisions, dispense monotonic IDs from sharded Redis/ZooKeeper ID range leases (Key Generation Service allocating pre-shuffled disjoint ID blocks like `[10M..11M]` per app pod) converted into Base62 (`[0-9a-zA-Z]`) zero-coordination locally!</li><li><strong>Sub-5ms Read Path &amp; Async Analytics:</strong> Terminate 302/301 redirects via CDN + clustered Redis (caching hot links + short-TTL Bloom filter/negative cache against unknown-slug cache-penetration attacks), streaming click events asynchronously to Kafka/ClickHouse batches instead of incrementing counters synchronously in PostgreSQL.</li></ul>",
        "followUp": "Why choose HTTP 302 (Temporary) over HTTP 301 (Permanent) if Walmart wants accurate click attribution analytics or the ability to update target campaign landing pages?"
      },
      {
        "topic": "System & LLD Design",
        "difficulty": "Medium-Hard",
        "title": "Supply-Chain Hub-and-Spoke Package Routing Engine (DSU / Minimum Cost Relay Network)",
        "prompt": "Based on SparkPlug logistics problems: design a modular regional dispatch service choosing hub-to-store delivery links vs installing direct micro-fulfillment relays (`cost[node]`) so every store connects to at least one powered hub at minimum cost.",
        "whyAsked": "Tests how Walmart links algorithmic MST/DSU Super-Node reductions with clean OOP service interfaces.",
        "answerHtml": "<p>Transform per-node relay activation costs cleanly into standard weighted edges from a virtual source hub!</p><ul><li><strong>Virtual Super-Node MST Reduction:</strong> Create a synthetic Root Node `0`. Add edge `(0, i)` with weight `install_cost[i]` for installing a self-powered relay at node `i`, plus all physical road/truck edges `(u, v, route_cost)`. Running Kruskal’s MST with path-compressed Union-Find produces the globally minimum cost spanning forest automatically in <code>O(E log E)</code>!</li><li><strong>Extensibility (LLD):</strong> Abstract distance/fuel/cold-chain weights behind an injectable `RouteCostPolicy` Strategy interface so adding refrigerated vs dry-freight constraints doesn’t rewrite core DSU/MST solver classes.</li></ul>",
        "followUp": "If hubs also carry a hard maximum daily package throughput capacity `cap[i]`, why does standard Kruskal MST fail and what algorithmic class replaces it?"
      },
      {
        "topic": "Networking & Microservice Resilience",
        "difficulty": "Medium-Hard",
        "title": "TCP/HTTP Keep-Alive Pool Exhaustion & Retry Amplification Across Service Mesh Hops",
        "prompt": "During peak checkout, Walmart’s Cart service calls Pricing -> Tax -> Promo synchronously with 3 retries per hop and default HTTP/1.1 connection pools. Explain why downstream latency hiccups trigger a 27x retry storm and ephemeral port / TIME_WAIT exhaustion.",
        "whyAsked": "Tests deep networking & cascading-failure awareness expected of retail platform SDE-1/SDE-2 hires.",
        "answerHtml": "<p>Unbounded multiplicative retries across N synchronous microservice hops amplify a minor 2% slowness into a self-inflicted DDoS.</p><ul><li><strong>3^3 Retry Amplification &amp; Deadlines:</strong> A 3-hop chain retrying 3 times per hop sends up to <code>3 * 3 * 3 = 27</code> requests downstream for one user tap! Always propagate a <strong>request-scoped remaining Deadline/Budget</strong> header so a hop aborts immediately if caller budget is near zero, retry ONLY idempotent reads with jittered backoff + Retry Budgets (cap retries at ~10% of total RPS).</li><li><strong>Keep-Alive &amp; TIME_WAIT Pooling:</strong> Reusing persistent HTTP/1.1 keep-alive pools (or multiplexed HTTP/2 gRPC channels) avoids exhausting local <code>65,535</code> ephemeral ports in <code>TIME_WAIT</code> and eliminates 3-way TCP + TLS handshake latency on every RPC.</li></ul>",
        "followUp": "How do half-open stale TCP connections inside an idle Keep-Alive pool cause sporadic \"Connection Reset by Peer\" 502s behind an L4 load balancer?"
      },
      {
        "topic": "Concurrency & Java Runtime Internals",
        "difficulty": "Hard",
        "title": "Double-Checked Locking volatile Singleton, Immutable Object Defensive Copying & HashMap Collisions",
        "prompt": "Walmart Java panels rigorously inspect three traps: (1) Why does Double-Checked Locking break silently without `volatile`? (2) How can a caller mutate a \"final immutable\" class holding a `HashMap`? (3) How does Java 8 `HashMap` resist hash-flooding DoS?",
        "whyAsked": "Verifies JVM instruction reordering, reference escape bugs, and JDK collection mechanics.",
        "answerHtml": "<p>All three stem from subtle JVM memory visibility and shallow reference copying.</p><ul><li><strong>DCL + Object Publication Race:</strong> Without <code>volatile</code>, JIT/CPU may reorder <code>instance = alloc;</code> <em>before</em> running constructor field writes! Thread B sees non-null `instance` and reads uninitialized zeroed fields. <code>volatile</code> prevents write-reordering past reference publication.</li><li><strong>True Immutable Class:</strong> Declare class `final`, all fields `private final`, omit setters, AND perform <strong>deep/defensive copies inside both constructor (`new HashMap&lt;&gt;(inputMap)`) AND getter (`Collections.unmodifiableMap(...)` or fresh copy)</strong>—otherwise callers holding the original `inputMap` reference mutate internal state externally!</li><li><strong>Java 8 HashMap Defense:</strong> Converts linked collision buckets (`>= 8` nodes once capacity >= 64) into Red-Black balanced trees (`O(log N)` worst case instead of `O(N)` linked list DoS), shrinking back at 6 nodes to avoid hysteresis thrashing.</li></ul>",
        "followUp": "Why is an `enum Singleton` immune even to Reflection and Deserialization instantiation attacks where DCL Singleton fails?"
      },
      {
        "topic": "System & Concurrency Architecture",
        "difficulty": "Medium-Hard",
        "title": "Coordinator Barriers & Lock-Free Producer-Consumer Aggregation Across Worker Threads",
        "prompt": "Design an in-memory multi-threaded batch price reconciler verifying 10M store-item records across 16 CPU cores without `ConcurrentHashMap` hot-key lock contention or thread starvation.",
        "whyAsked": "Directly echoes Walmart multi-threaded coordination questions probing thread-local sharding over shared locks.",
        "answerHtml": "<p>Synchronizing every single item update across 16 threads onto shared counters destroys multi-core scaling via cache-line bouncing.</p><ul><li><strong>Thread-Local Partitioning + Reduce:</strong> Partition input ranges (or key hashes <code>hash(sku) % 16</code>) strictly so each worker owns its own disjoint partition locally without locks (Zero False Sharing, zero CAS contention), then merge final partition summaries using `CompletableFuture.allOf()` or `Phaser`/`CountDownLatch`!</li><li><strong>Work Stealing vs Fixed Partitions:</strong> If price tiers are skewed, partition into ~64 small tasks over a `ForkJoinPool` (or lock-free SPMC work-stealing deque) so idle cores pick up leftover skew cleanly.</li></ul>",
        "followUp": "Why does `CyclicBarrier` support reusable generation rounds while `CountDownLatch` is single-use—and when can a pooled thread deadlocked at a `CyclicBarrier` stall all remaining workers?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Simplifying Nested Algebraic Parentheses & Sign Reversals Without Evaluation Stack Blowup",
        "prompt": "Given an expression string of length up to 10^5 containing arbitrarily deep brackets `-(a-(b-(c+d)))`, `+`, `-`, and multi-character identifiers, prove how to emit canonical flattened terms in linear O(N) time and O(depth) stack without quadratic string copying.",
        "whyAsked": "SparkPlug classic testing stack invariant discipline vs naive recursive substring rebuilding (O(N^2)).",
        "answerHtml": "<p>Only the <strong>cumulative sign parity (+1 / -1)</strong> of enclosing unary/binary `-` contexts matters when brackets open!</p><ul><li><strong>Sign Stack Invariant:</strong> Maintain a sign stack initialized with `+1`. Scanning left-to-right, whenever a `(` follows a local sign `s in {+1, -1}`, push <code>stack.peek() * s</code>; pop on `)`. Every literal term multiplies simply by <code>stack.peek() * local_op</code>!</li><li><strong>Linear O(N) Frequency Map Aggregation:</strong> Accumulate signed term frequencies in a single pass rather than rebuilding intermediate strings per bracket pair—eliminating quadratic concatenation entirely and flattening double-negations cleanly in `O(N)`.</li></ul>",
        "followUp": "How does this sign-parity model generalize if `[` ... `]` also supports scalar multipliers like `2*(a - 3*(b - c))`?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Minimum Time to Burn Binary Tree / Alert Propagation from Arbitrary Target Node Without Parent Pointers",
        "prompt": "Given an N-node binary tree representing warehouse conveyor dependencies where a fault at arbitrary node `target` spreads every second to parent, left, and right neighbors, derive both the Two-Pass BFS approach and Single-Pass DFS Height/Distance proof.",
        "whyAsked": "Tests single-pass recursive distance invariant vs extra O(N) parent hash-map BFS.",
        "answerHtml": "<p>Converting the tree into an undirected graph via `parentMap` + BFS takes O(N) extra hash storage. A single DFS achieves O(H) auxiliary stack space cleanly.</p><ul><li><strong>Single-Pass DFS Return Contract:</strong> At each subtree root `u`, let helper return `(height, distToTarget)` (encoding negative/flag when `target` is inside subtree):<ul><li>If `target` is in Left subtree at depth `d`, right subtree burns completely in <code>d + 1 + rightHeight</code> seconds!</li><li>Track global max across every ancestor split + target’s own downward subtree depth!</li></ul></li></ul>",
        "followUp": "What if K simultaneous independent fault nodes start burning at t = 0 with different per-edge propagation delays?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Medium-Hard",
        "title": "Bitonic Array Search & Rotated Pivot Discovery Without Ambiguous Boundary Loops",
        "prompt": "Walmart interviews repeatedly pair Bitonic Peak Search and Rotated Array Search. Prove how strictly monotonic comparisons guarantee termination without infinite `lo == mid` hangs across 3-element edge cases.",
        "whyAsked": "Exposes brittle off-by-one binary search bugs (`lo <= hi` vs `lo < hi`, updating `lo = mid` instead of `mid + 1`).",
        "answerHtml": "<p>Peak-finding compares strictly adjacent slopes (`arr[mid] &lt; arr[mid + 1]`) so `lo < hi` is guaranteed to make progress on every step.</p><ul><li><strong>Three-Phase Bitonic Strategy:</strong> (1) Locate peak `p` using `if (a[mid] &lt; a[mid+1]) lo = mid + 1; else hi = mid;` (`lo` terminates cleanly on peak because `mid` strictly falls below `hi`, avoiding index out-of-bounds!). (2) Binary search ascending `[0..p]`. (3) Binary search descending `[p+1..n-1]`.</li></ul>",
        "followUp": "Does Peak-Finding still find a local peak in O(log N) if an array has multiple peaks (not strictly bitonic), provided adjacent elements are distinct?"
      },
      {
        "topic": "Core CS & Database Internals",
        "difficulty": "Medium-Hard",
        "title": "SQL Cross-Join Tournament Scheduling, B+ Tree Page Splits & Composite Index Cardinality",
        "prompt": "Write a non-duplicate round-robin pairing SQL query (matching all warehouse hubs / cricket teams cleanly once per pair) and explain why inserting UUIDv4 primary keys into a MySQL InnoDB B+ Tree degrades write throughput by 3–5x compared to sequential keys.",
        "whyAsked": "Connects SQL join symmetry filtering with real B+ Tree clustered page-split storage mechanics.",
        "answerHtml": "<p>Prevent duplicate mirrored pairs `(A, B)` and `(B, A)` with strict lexicographical inequality <code>t1.id &lt; t2.id</code> instead of `t1.id != t2.id`.</p><ul><li><strong>InnoDB Clustered UUIDv4 Fragmentation:</strong> InnoDB physically orders all table rows by Clustered Primary Key inside 16KB B+ Tree leaf pages. Random UUIDv4 inserts land across arbitrary cold pages—evicting buffer pool RAM, fragmenting leaf pages down to ~50% fill factor, and multiplying random page splits + dirty write amplification. Sequential time-ordered UUIDv7 or 64-bit Snowflake IDs append cleanly to the rightmost leaf!</li></ul>",
        "followUp": "Why do secondary indexes in InnoDB store the Clustered Primary Key rather than physical disk tuple pointers (`ctid` in PostgreSQL), and what is the tradeoff when updating a non-indexed column?"
      },
      {
        "topic": "Core CS & Concurrency Internals",
        "difficulty": "Medium",
        "title": "HashMap vs ConcurrentHashMap Null-Key Rules & Live-Lock Risk on Unsynchronized Resize",
        "prompt": "Why does `ConcurrentHashMap` explicitly forbid `null` keys and values while standard `HashMap` allows a single `null` key, and what catastrophic bug happened in JDK 7 `HashMap` when two threads called `.put()` concurrently without locking?",
        "whyAsked": "Walmart Java panels use the null-ambiguity question to test API semantics alongside concurrency design.",
        "answerHtml": "<p>In single-threaded `HashMap`, calling <code>containsKey(k)</code> after seeing `get(k) == null` is safe because state cannot change between calls.</p><ul><li><strong>Null Ambiguity in Concurrency:</strong> In `ConcurrentHashMap`, between checking `get(k) == null` and calling `containsKey(k)`, another thread can insert or delete the key! Blocking `null` completely guarantees `get(k) == null` unambiguously means \"absent\" atomically!</li><li><strong>JDK 7 Circular Linked-List Infinite Loop:</strong> Concurrent unsynchronized resizing reversed bucket linked-list pointers out of order across two threads, tying a bucket into a permanent cycle so any subsequent `get()` spun at 100% CPU forever (fixed in JDK 8 by tail-preserving order, though still unsafe without `ConcurrentHashMap`).</li></ul>",
        "followUp": "Why does `ConcurrentHashMap.size()` return an estimate under concurrent mutation rather than locking all segments globally?"
      },
      {
        "topic": "Engineering Judgment & Leadership",
        "difficulty": "Medium",
        "title": "Adapting Mid-Sprint Architecture Changes When Downstream Legal/Tax Compliance Rules Shift",
        "prompt": "Three days before a major fulfillment microservice launch, Product/Compliance adds a mandatory state-level hazardous-item shipping rule invalidating your hardcoded validation pipeline. Explain how you de-risk the release without accumulating permanent spaghetti conditionals.",
        "whyAsked": "Mirrors Walmart managerial behavioral questions around shifting requirements and maintainable craft.",
        "answerHtml": "<p>Isolate volatility behind an extensible policy interface and feature flags rather than patching `if-else` branches across controllers.</p><ul><li><strong>Immediate Delivery vs Long-Term Hygiene:</strong> Align quickly with Product on exact Day-1 launch SKU coverage vs Edge cases; extract validation checks into an ordered <code>List&lt;ComplianceRule&gt;</code> chain-of-responsibility loaded by config/state code, wrap the new rule behind a dark-launch feature flag so rollback takes seconds without redeploying, and write parameterized regression tests before shipping.</li></ul>",
        "followUp": "If testing reveals a subtle edge case 4 hours before launch, how do you decide cleanly between shipping behind a restrictive kill-switch versus delaying deployment?"
      }
    ],
    "experiences": [
      {
        "trackLabel": "Walmart SparkPlug Campus Challenge -> SDE Track",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "Hackathon / Challenge Fast-Track",
        "difficulty": "Hard",
        "verdict": "Offer Extended",
        "overview": "Fast-track national campus drive on Unstop featuring a high-speed 25-minute AI-proctored MCQ sprint, strict proctored coding, and 3 interview rounds probing graphs, deep Java/Spring internals, concurrency, and TinyURL HLD.",
        "rounds": [
          {
            "name": "Round 1 — Rapid AI-Proctored CS & Output MCQ Quiz (Unstop)",
            "duration": "25 mins",
            "summary": "25 high-speed MCQs under strict webcam/tab AI proctoring covering Java inheritance/field shadowing, SQL joins, OS scheduling, and pointer outputs (1 min per question).",
            "actualQuestions": [
              "Java `Parent p = new Child()` field shadowing vs method overriding output",
              "`try-finally` primitive return override vs object mutation output"
            ]
          },
          {
            "name": "Round 2 — AI-Proctored Coding Assessment",
            "duration": "60 mins",
            "summary": "2 algorithmic coding questions under strict webcam, eye-tracking, and tab-switch proctoring. Full hidden test-case passes at speed were required.",
            "actualQuestions": [
              "Minimum-cost package distribution using virtual depot node + DSU MST",
              "Algebraic expression simplification with nested brackets and sign flips"
            ]
          },
          {
            "name": "Round 3 — Technical DSA + Deep Core Java",
            "duration": "60 mins",
            "summary": "Solved Burning Tree wave sequence and grilled deeply on Java 8 `HashMap` treeification, `ConcurrentHashMap`, Streams, and immutable class design.",
            "actualQuestions": [
              "Minimum time to burn binary tree and print burn waves",
              "Design a truly immutable Java class wrapping a mutable `HashMap`",
              "Explain `HashMap` hash perturbation and `MIN_TREEIFY_CAPACITY = 64`"
            ]
          },
          {
            "name": "Round 4 — Design + Managerial Round",
            "duration": "50 mins",
            "summary": "Walked through TinyURL / Checkout HLD (`301` vs `302`, token range service, Redis caching) plus concurrency Double-Checked Locking and reliability scenarios.",
            "actualQuestions": [
              "Design TinyURL for 100M daily redirects with click analytics",
              "Explain Double-Checked Locking Singleton and why `volatile` is mandatory"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium to Medium-Hard under strict AI-proctored OA speed (25 MCQs in 25 mins + 2 full-pass coding Qs in 60 mins: DSU/MST, Trees, Stack expression parsing, DP).",
          "**Core Subjects & System Design Depth:** Deep Java & Spring Boot internals (`HashMap` treeification, `ConcurrentHashMap`, Streams, JVM memory, `volatile` JMM barriers, immutable defensive copies), SQL joins, and high-scale Inventory/TinyURL HLD.",
          "**Real Round Eliminators & Traps:** Triggering AI-proctoring flags (tab switches, looking away, external monitors), running out of time on the 1-min/question MCQ sprint, or shallow Java concurrency / `volatile` answers.",
          "**Pre-Interview Preparation Checklist:** Ensure a quiet, clean single-screen desk for AI proctoring; drill 1-minute Java output MCQs, `HashMap`/`ConcurrentHashMap` source mechanics, and high-scale caching/redirect HLD."
        ]
      },
      {
        "trackLabel": "On-Campus SDE-1 (Walmart Global Tech — Supply Chain)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "Offer Extended",
        "overview": "Standard campus hiring drive featuring a strict AI-proctored HackerEarth/Unstop OA followed by live coding on binary search/trees, Java thread coordination, and retail SQL join debugging.",
        "rounds": [
          {
            "name": "Round 1 — AI-Proctored Campus Online Assessment",
            "duration": "75 mins",
            "summary": "20 rapid Core CS/Java MCQs + 2 LC Medium coding problems under strict browser-lock and webcam proctoring.",
            "actualQuestions": [
              "Search target in bitonic array in `O(log N)`",
              "Top View of Binary Tree without depth-ordering bug"
            ]
          },
          {
            "name": "Round 2 — Technical Interview (DSA, Concurrency & SQL)",
            "duration": "60 mins",
            "summary": "Coded Top View via BFS, fixed a retail cross-join SQL cardinality bug, and wrote `CountDownLatch` / `CompletableFuture` parallel worker synchronization.",
            "actualQuestions": [
              "Why does naive DFS fail on Top View of Binary Tree?",
              "Coordinate 4 parallel worker threads using `CountDownLatch` before running final aggregation",
              "Diagnose cross-join cardinality explosion in a retail inventory SQL query"
            ]
          },
          {
            "name": "Round 3 — Hiring Manager & Zero-Downtime DB Round",
            "duration": "45 mins",
            "summary": "Discussed Spring Boot service projects, expand-contract zero-downtime DB migrations, and cross-team ownership.",
            "actualQuestions": [
              "How do you rename or split a production database column with zero downtime?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium (Bitonic/Rotated Binary Search, Binary Tree Views/Traversals, Arrays, DP) solved cleanly and fast inside proctored OA timers.",
          "**Core Subjects & System Design Depth:** Practical Java concurrency (`CountDownLatch`, `CompletableFuture`, `ExecutorService`), Spring Boot / JVM memory basics, SQL join debugging, and expand-contract DB migrations.",
          "**Real Round Eliminators & Traps:** Coding Top View with naive DFS without tracking depth (breaking on deeper left branches), syntax blunders in live Java thread coordination, or failing to spot SQL join fan-out.",
          "**Pre-Interview Preparation Checklist:** Practice live `CountDownLatch` / `CompletableFuture` coordination snippets without autocomplete, verify BFS depth rules on tree views, and revise SQL join cardinality + zero-downtime migrations."
        ]
      },
      {
        "trackLabel": "On-Campus SparkPlug Drive (Core Retail Platform)",
        "cycle": "2024–2025 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Hard",
        "verdict": "Rejected in Final Loop",
        "overview": "Cleared AI-proctored Unstop MCQ + Coding and solved Burning Tree cleanly, but stumbled on deep Java immutability, JVM instruction-reordering (`volatile`), and HLD HTTP caching semantics in the final round.",
        "rounds": [
          {
            "name": "Round 1 — Unstop AI-Proctored MCQ + Coding",
            "duration": "85 mins",
            "summary": "Passed all coding test cases on nested bracket simplification and rotated array pivot within the proctored window.",
            "actualQuestions": [
              "Nested bracket algebraic simplification",
              "Pivot in rotated sorted array with duplicates"
            ]
          },
          {
            "name": "Round 2 — Technical Interview (DSA + Java Internals)",
            "duration": "60 mins",
            "summary": "Solved Burning Tree cleanly; struggled explaining why mutating `HashMap` keys causes memory leaks and returned only a shallow copy in an Immutable class.",
            "actualQuestions": [
              "Design an immutable Java class holding `HashMap<String, List<String>>`",
              "Burning tree from target node"
            ]
          },
          {
            "name": "Round 3 — Design & Managerial (Elimination)",
            "duration": "50 mins",
            "summary": "Omitted `volatile` in Double-Checked Locking Singleton without knowing CPU/JIT instruction reordering, and picked HTTP `301` for TinyURL despite requiring live click analytics.",
            "actualQuestions": [
              "Thread-safe Double-Checked Locking Singleton and JMM reordering",
              "TinyURL HLD with click analytics and link expiration"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium (Trees/BFS, Binary Search, Stack parsing) under fast AI-proctored OA constraints.",
          "**Core Subjects & System Design Depth:** Deep Java immutability (nested deep copies), JMM instruction reordering (`volatile` in DCL Singleton), `HashMap` key mutation hazards, and HTTP `301` vs `302` caching in high-scale HLD.",
          "**Real Round Eliminators & Traps:** Writing shallow copies for nested mutable collections in Java immutability questions, omitting `volatile` in DCL Singleton, or choosing HTTP `301` when click analytics require `302`/`307`.",
          "**Pre-Interview Preparation Checklist:** Drill deep defensive copying of nested collections (`Map<String, List<T>>`), JMM happens-before / reordering rules, and HTTP status code tradeoffs in HLD."
        ]
      }
    ]
  },
  "zoho": {
    "qa": [
      {
        "topic": "Machine Coding & LLD",
        "difficulty": "Hard",
        "title": "Zoho Round 3 Signature: Railway Reservation Engine (Confirmed, RAC & Waitlist Auto-Promotion)",
        "prompt": "Design a stateful Railway Ticket Reservation console engine from scratch using clean OOP WITHOUT external libraries: support `book(passenger)`, `cancel(ticketId)`, upper/middle/lower berth preference + child/senior allocation priority, finite Confirmed -> RAC (side-lower split) -> Waitlist queues, and cascading O(1)/clean waitlist-to-RAC-to-Confirmed auto-promotion on cancellation.",
        "whyAsked": "Zoho’s #1 hallmark Round 3 machine-coding assessment evaluating state-transition rigor, clean entity separation, and progressive requirement extensions.",
        "answerHtml": "<p>Model explicit ticket status queues cleanly using linked-order reservation lists (`Queue` built cleanly over arrays/linked pointers or clean encapsulated repository classes) and deterministic promotion hooks.</p><ul><li><strong>Core Domain Entities:</strong> <code>Passenger</code>, <code>BerthSlot(berthNo, berthType, status)</code>, <code>Ticket(pnr, slotId, state in {CONFIRMED, RAC, WL, CANCELLED})</code>, and <code>ReservationService</code> encapsulating `BookingLedger` + `BerthPool`.</li><li><strong>Cascading Cancellation Promotion:</strong> Cancelling a `CONFIRMED` ticket frees its exact `BerthSlot`: immediately pop head of `RAC` queue into that exact berth (upgrading ticket status `RAC &rarr; CONFIRMED`, freeing one half-berth RAC slot), then immediately pop head of `WL` queue into the vacated RAC slot (`WL &rarr; RAC`)!</li><li><strong>Critical Edge Traps:</strong> Infants (`age &lt; 5`) register on parent ticket without consuming a berth slot; seniors (`age &gt;= 60`) get priority lower-berth check before falling back cleanly to available alternatives.</li></ul>",
        "followUp": "If Zoho’s interviewer adds a Round-3 twist midway — \"Support multi-leg segment reservations (`Chennai -> Vijayawada -> Delhi`) sharing the same physical berth when segments don’t overlap\" — how does your `BerthSlot` availability bitmap adapt?"
      },
      {
        "topic": "Machine Coding & LLD",
        "difficulty": "Hard",
        "title": "Extensible Call-Taxi Fleet Dispatch & Dynamic Earnings Balancer (Zero-Framework OOP)",
        "prompt": "Design an Ola/Uber-style Point-to-Point Call Taxi system across 6 linear points (`A..F`, 15km apart, 60min travel per segment): select free taxis prioritizing minimum distance from pickup point, breaking ties cleanly by lowest cumulative earnings today, calculating dynamic fare (`100` for first 5km + `10/km`), and printing audit logs.",
        "whyAsked": "Tests classic Zoho progressively-extended console LLD balancing greedy proximity dispatch with starvation-fair earnings tie-breaking.",
        "answerHtml": "<p>Clean encapsulation separates trip pricing rules from fleet dispatch matching so pricing/location extensions don’t rewrite booking loops.</p><ul><li><strong>Eligibility Filter &amp; Multi-Key Comparator:</strong> Filter `taxi.freeAtTime <= request.pickupTime`. Compare eligible taxis strictly on: (1) <code>abs(taxi.currentPoint - request.pickupPoint)</code> ascending; (2) <code>taxi.totalEarnings</code> ascending (fair work rotation!); (3) <code>taxi.id</code> ascending deterministic tie-break.</li><li><strong>State Transition Update:</strong> Compute arrival time <code>freeAtTime = pickupTime + abs(drop - pickup)</code> (in hours per segment), fare <code>100 + max(0, distanceKm - 5) * 10</code>, update `taxi.currentPoint = dropPoint`, and append immutable `TripRecord` for audit summary printing.</li></ul>",
        "followUp": "How do you extend this engine in 10 minutes if surge pricing varies by time-of-day OR road distances migrate from a 1D line to an arbitrary weighted city graph?"
      },
      {
        "topic": "System & Storage Engine LLD",
        "difficulty": "Hard",
        "title": "Building an In-Memory Mini Relational Table Engine with B-Tree Indexing & Write-Ahead Log",
        "prompt": "Zoho builds entire software suites from scratch (databases, Zoho Mail, CRM). Design an in-memory key-value / tabular store from scratch supporting `INSERT`, `SELECT WHERE col = val`, `BEGIN/COMMIT/ROLLBACK` transactions, and secondary hash/B-Tree indexes without external DB libraries.",
        "whyAsked": "Probes Zoho first-principles engineering mindset—understanding how databases actually work inside instead of treating ORM as magic.",
        "answerHtml": "<p>Combine row-ID storage tables with explicit inverted secondary index maps and an undo/redo transaction log.</p><ul><li><strong>Storage &amp; Indexing:</strong> Store base rows in an auto-incrementing slot array or `Map&lt;RowId, Row&gt;`. Maintain per-indexed-column map (`BTreeMap&lt;ColVal, Set&lt;RowId&gt;&gt;`) for range/equality acceleration (`O(log N)` instead of full table scan).</li><li><strong>Transactional `BEGIN / ROLLBACK`:</strong> Maintain a per-transaction Undo Log recording inverse mutations (`BEFORE_IMAGE` for updates, `DELETE_ID` for inserts, `RESTORE_ROW` for deletes). `ROLLBACK` replays Undo records strictly in reverse chronological order so failed multi-step mutations leave zero partial corruption!</li></ul>",
        "followUp": "If Zoho asks you to add an isolated `READ COMMITTED` snapshot view so uncommitted writes inside Transaction A aren’t visible to Transaction B, how do you version rows?"
      },
      {
        "topic": "System Design (HLD & Infrastructure)",
        "difficulty": "Medium-Hard",
        "title": "Multi-Tenant Zoho-Style Mail & Collaboration Notification Dispatcher with Backpressure",
        "prompt": "Design a high-throughput SaaS tenant notification & activity-stream service routing @mentions, email alerts, and calendar reminders for 50,000 organizations without noisy-neighbor organizations starving small accounts.",
        "whyAsked": "Connects Zoho’s real multi-tenant SaaS engineering challenges with fair-queuing architecture.",
        "answerHtml": "<p>Global shared FIFO queues let one bulk-importing enterprise freeze notifications for every other tenant.</p><ul><li><strong>Per-Tenant Fair Queuing &amp; Shuffle Sharding:</strong> Assign tenant keys via consistent hashing / shuffle-sharded worker pools so even a noisy org flooding 500K events can affect at most a tiny shard subset. Apply per-tenant rate quotas at ingestion so spikes enter isolated delayed partitions rather than clogging real-time interactive mentions.</li><li><strong>Priority Separation:</strong> Separate low-latency interactive triggers (OTP, live chat, password reset) onto dedicated high-priority queues physically isolated from bulk digest mailings.</li></ul>",
        "followUp": "How do you handle SMTP/webhook retries for bounced customer mail domains cleanly without storing unbounded retry state in RAM?"
      },
      {
        "topic": "Networking & Concurrency Internals",
        "difficulty": "Medium-Hard",
        "title": "Building a Custom HTTP/1.1 Keep-Alive Thread-Pool Server on Raw TCP Sockets",
        "prompt": "Without Spring/Netty/Express frameworks, outline how you build a bounded concurrent HTTP server using raw POSIX/Java TCP sockets: handle partial packet reads across `recv()`, HTTP Keep-Alive socket reuse, and slow-loris timeout eviction.",
        "whyAsked": "Zoho routinely strips away high-level frameworks to test genuine TCP framing, byte-stream boundaries, and thread pool mechanics.",
        "answerHtml": "<p>TCP is a <strong>byte stream</strong>, never a message-framed protocol—a single HTTP header or JSON body often splits across multiple `recv()` reads or packs pipelined requests back-to-back.</p><ul><li><strong>Explicit Byte-Buffer State Machine:</strong> Maintain per-socket read buffer scanning up to `\\r\\n\\r\\n` headers, parse `Content-Length` (or `Transfer-Encoding: chunked`), and keep excess trailing bytes inside the socket buffer for the next Keep-Alive request!</li><li><strong>Thread-Pool + Selector Defense:</strong> Bounded queues reject bursts gracefully (`503`), while an idle-timeout reaper closes sockets failing to finish headers within 5 seconds (defending against Slowloris thread starvation).</li></ul>",
        "followUp": "Why does thread-per-connection fail at 20,000 idle Keep-Alive connections, and how does NIO `Selector`/`epoll` resolve it?"
      },
      {
        "topic": "System & Concurrency Design",
        "difficulty": "Medium-Hard",
        "title": "Deadlock-Free In-Memory LRU + TTL Eviction Store Written Without `LinkedHashMap`",
        "prompt": "In Zoho Round 2/3, built-in `LinkedHashMap` helpers are often banned. Design a thread-safe O(1) LRU + passive/active TTL eviction cache built completely from raw nodes, manual hash-bucket chaining, and striped locking.",
        "whyAsked": "Combines foundational pointer manipulation from scratch with real production cache safety.",
        "answerHtml": "<p>Build an open-chained hash table pointing directly to nodes threaded inside a Sentinel Doubly Linked List (`head &harr; tail` dummy sentinels).</p><ul><li><strong>Custom Bucket Chaining:</strong> Store two distinct pointer pairs on every entry node: `hashNext` (for bucket collision chaining) AND `prev / next` (for LRU recency links)—cutting object allocation count in half!</li><li><strong>Striped Concurrency &amp; TTL:</strong> Partition into 16 independent lock-striped shards (`hash % 16`) so multi-core reads/writes scale cleanly, and attach `expiresAt` checked lazily on `get()` plus bounded sample sweeps per `put()`.</li></ul>",
        "followUp": "Why must sentinel dummy `head` and `tail` nodes be used on the Doubly Linked List instead of `null`-checking single head/tail pointers?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Zero-Stdlib Globbing / Wildcard Pattern Matching (`?`, `*`, `+`) Proof & O(1)-Space Optimization",
        "prompt": "Zoho Round 2 prohibits regex engines. Given text `S` and pattern `P` containing wildcards (`*` matches 0+, `?` matches 1), derive the exact O(|S|*|P|) DP recurrence, compress it to O(|P|) 1D space, and contrast it with Greedy Two-Pointer Backtracking (`O(|S|*|P|)` worst case, O(1) space!).",
        "whyAsked": "Highlights Zoho’s signature demand: rolling custom string matching cleanly from first principles with optimal memory bounds.",
        "answerHtml": "<p>Two distinct optimal paradigms exist depending on whether you optimize worst-case bounds or zero heap allocation.</p><ul><li><strong>Rolling 1D DP:</strong> Transition <code>dp[i][j]</code> depends only on row <code>i-1</code> and left cell <code>dp[i][j-1]</code> (`*` branch: match empty `dp[i][j-1]` OR consume one char `dp[i-1][j]`), compressing memory strictly to `O(|P|)` using 1 single boolean array + `prevDiag` scalar!</li><li><strong>Zero-Allocation Greedy Star-Backtracking (O(1) Space):</strong> Track just `starIdx` and `matchPos` whenever `*` appears: greedily consume 0 chars first; on mismatch, rewind `pIdx = starIdx + 1` and advance `sIdx = ++matchPos`. Why does only the <em>latest</em> `*` need saving? Because any substring match skipped by an earlier `*` can equivalently be absorbed by the latest `*`!</li></ul>",
        "followUp": "Why does Greedy Two-Pointer single-star backtracking FAIL if you replace wildcard `*` with regex Kleene closure `a*` (preceding character repetition)?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "Recursive Nested String Expansion & Expression Normalization Without Built-In Parsers (`3[a2[b]]` / `a1b10`)",
        "prompt": "Solve nested multiplier expansion + consecutive duplicate flattening cleanly using a single deterministic pass or explicit stack without `String.repeat()`, `Integer.parseInt()`, or regex helpers.",
        "whyAsked": "Directly targets Zoho Round 2 string parsing + recursion pitfalls where nested brackets and multi-digit counts trip naive character readers.",
        "answerHtml": "<p>Write a modular recursive-descent index cursor (`int pos[]` passed by reference) or explicit `(prevString, repeatCount)` stack.</p><ul><li><strong>Recursive Descent Cleanliness:</strong> Each `decode()` call loops until hitting `]` or end-of-string: accumulate multi-digit integer counts <code>num = num * 10 + (ch - '0')</code> manually; on `[`, advance past `[`, recurse to get inner expanded slice, append `num` times manually via custom char buffer doubling, then reset `num = 0`.</li><li><strong>Memory &amp; Pitfall Guard:</strong> Validate output buffer sizing against exponential nested expansions (`9[9[9[a]]]`) by capping max output length defensively before OOM!</li></ul>",
        "followUp": "How do you adapt the recursive descent parser cleanly to also invert compressed strings back into shortest run-length representation (`aaabbb` -> `a3b3`) when adjacent repeated substrings collapse?"
      },
      {
        "topic": "Hard Algorithmic Approach",
        "difficulty": "Hard",
        "title": "In-Place Custom Odd-Desc / Even-Asc Partition & O(N log N) Index-Free Inversion Proof Without Collections",
        "prompt": "In Zoho Round 2, you must sort odd-index elements descending and even-index elements ascending—or count array inversions—strictly without `Arrays.sort()`/`Collections.sort()` helpers. Design a custom MergeSort/QuickSort strategy avoiding O(N^2) pivot traps.",
        "whyAsked": "Verifies students actually understand sorting internals and custom MergeSort implementation rather than blindly calling stdlib.",
        "answerHtml": "<p>Implementing naive Quicksort with last-element pivot hits <code>O(N^2)</code> on sorted inputs; MergeSort guarantees strict <code>O(N log N)</code> worst-case complexity AND naturally adapts to inversion counting.</p><ul><li><strong>Odd/Even Stride Partitioning Without Extra Sort Buffers:</strong> Use parity-aware stride indices (<code>evenIdx = 2*k</code>, <code>oddIdx = 2*k+1</code>) directly inside a lightweight MergeSort / Gap Shell-Sort variant—or partition into two contiguous halves first, MergeSort `[0..mid]` ascending and `[mid+1..n-1]` descending using one shared scratch array of size `N/2`, then interleave cleanly!</li></ul>",
        "followUp": "Can you sort odd positions descending and even positions ascending strictly in O(1) auxiliary space AND guaranteed O(N log N) time (hint: Heapsort on strided virtual index maps)?"
      },
      {
        "topic": "Core CS & Database Internals",
        "difficulty": "Medium-Hard",
        "title": "Switch-Case Jump Tables vs Long if-else Ladders & StringBuilder Amortization Internals",
        "prompt": "Zoho technical rounds regularly ask why Java/C++ `switch` statements can outperform long `if-else` chains under the hood, and trace exact heap churn when concatenating strings inside tight loops.",
        "whyAsked": "Evaluates compiler/bytecode-level understanding rather than vague syntax rules.",
        "answerHtml": "<p>Compilers compile dense `switch` statements into `tableswitch` jump tables rather than sequential conditional branches.</p><ul><li><strong>tableswitch vs lookupswitch (O(1) vs O(log N) vs O(N)):</strong> If case constants are dense integers (`1, 2, 3, 4`), `javac`/`gcc` emits an O(1) indexed offset jump table (`tableswitch`)—zero chained branch mispredictions! Sparse cases emit sorted `lookupswitch` using O(log K) binary search. Naive `if-else` always executes linear `O(K)` branches.</li><li><strong>String Loop O(N^2) Allocation:</strong> Because `String` is immutable, `s += ch` inside a loop allocates a fresh backing `byte[]` copy of size `1, 2, ..., N` (`O(N^2)` bytes copied!). `StringBuilder` maintains a mutable exponentially doubling char buffer (`2x` capacity growth), achieving amortized `O(N)` work (`StringBuffer` adds unnecessary per-method `synchronized` lock overhead unless shared across threads).</li></ul>",
        "followUp": "Why did modern Java (`JDK 9+`) replace `byte[] + coder` Compact Strings and `invokedynamic` `StringConcatFactory` for single-expression `+` concatenation?"
      },
      {
        "topic": "Core CS & SQL Schema Modeling",
        "difficulty": "Medium-Hard",
        "title": "Normalizing Round-3 LLD State into Relational PostgreSQL Tables & Partial Indexes",
        "prompt": "Convert your Round 3 Railway/Asset Management object model into normalized SQL tables supporting high-concurrency berth seat allocation without double-booking under simultaneous HTTP requests.",
        "whyAsked": "Checks whether Zoho candidates bridge OOP memory models cleanly into production ACID database constraints.",
        "answerHtml": "<p>Application-level checks alone fail under multi-pod web servers; enforce uniqueness right at the storage constraint layer.</p><ul><li><strong>Schema &amp; Uniqueness Invariant:</strong> Define `berth_allocations(id, train_run_id, berth_no, segment_mask, status, pnr)` with a PostgreSQL partial unique index: <code>CREATE UNIQUE INDEX uq_active_berth ON berth_allocations(train_run_id, berth_no) WHERE status = 'CONFIRMED';</code> so two concurrent transactions simply cannot both commit the same berth!</li><li><strong>Historical Audit Normalization:</strong> Keep immutable `reservation_ledger_events` referencing `pnr` foreign keys so cancellations never overwrite historical audit trails.</li></ul>",
        "followUp": "In MySQL (which lacks PostgreSQL partial unique indexes), how do generated virtual columns achieve the exact same active-only uniqueness constraint?"
      },
      {
        "topic": "Puzzles & Analytical Reasoning",
        "difficulty": "Medium-Hard",
        "title": "First-Principles Proof: 25-Horses Minimal Races & Asymmetric Burning-Rope State Graph",
        "prompt": "Zoho panel interviews still test sharp logical proofs: prove cleanly why 7 races (not 6) is the information-theoretic minimum for top-3 among 25 horses on 5 tracks, and how non-uniform ropes generalize beyond 45 minutes.",
        "whyAsked": "Evaluates structured elimination reasoning and clear whiteboard communication in Zoho’s TR/HR panels.",
        "answerHtml": "<p>Break symmetry cleanly via tournament elimination rather than heuristic guessing.</p><ul><li><strong>25-Horses 7-Race Proof:</strong> Races 1–5 rank each group of 5 (`A1 > A2 > A3...`). Race 6 pits the 5 winners `[A1, B1, C1, D1, E1]`; suppose overall order becomes `A1 > B1 > C1 > D1 > E1`. Immediately `D1, E1` and their entire groups cannot make top 3; `C2..C5`, `B3..B5`, `A4..A5` are eliminated! Only <strong>5 candidates</strong> remain for Silver &amp; Bronze: `[A2, A3, B1, B2, C1]`—fitting cleanly inside Race 7!</li><li><strong>Rope State Graph:</strong> Each rope has only one clean invariant transition rate (`1x` lit one end, `2x` lit both ends). Lighting Rope 1 at BOTH ends + Rope 2 at ONE end yields `t = 30m` when Rope 1 finishes; simultaneously lighting Rope 2’s remaining end burns its last `30m` at `2x` speed = `+15m` &rarr; exact `45m`.</li></ul>",
        "followUp": "Generalize cleanly: given N^2 horses and N-lane track, is top-3 still resolvable in `N + 2` races? What breaks if N = 3?"
      }
    ],
    "experiences": [
      {
        "trackLabel": "On-Campus Software Developer (Zoho CRM Core)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Hard",
        "verdict": "Offer Extended",
        "overview": "Classic full-day 4-round Zoho campus marathon: non-MCQ C pointer & aptitude Round 1, 2.5-hour zero-stdlib DSA Round 2, 3.5-hour progressive Railway Reservation console app in Round 3, and Technical HR with puzzles.",
        "rounds": [
          {
            "name": "Round 1 — Written Aptitude & C/Java Output Tracing",
            "duration": "60 mins",
            "summary": "20 fill-in-the-blank quant/logical questions plus 15 C pointer/static-recursion output snippets (no multiple-choice guessing!).",
            "actualQuestions": [
              "Static local variable inside recursive C function unwinding",
              "2D array pointer decay and short-circuit `++`/`--` precedence"
            ]
          },
          {
            "name": "Round 2 — Manual DSA Coding (Zero Built-in Libraries)",
            "duration": "150 mins",
            "summary": "5 progressive problems solved one-on-one in C/Java with strictly NO built-in collections/helpers (`Arrays.sort`, `HashMap`, `String.split`, C++ STL). Evaluator tested edge cases live after each problem.",
            "actualQuestions": [
              "Run-length string expansion `a1b10` handling 0 counts",
              "Sort odd positions descending and even positions ascending in-place without `Arrays.sort`",
              "First non-repeating character in stream using a manual doubly linked list",
              "Rectangular spiral matrix traversal"
            ]
          },
          {
            "name": "Round 3 — Progressive 3.5h Console Mini-App (Railway Reservation)",
            "duration": "210 mins",
            "summary": "Built a complete menu-driven Railway Ticket Booking console app (63 CNF, 18 RAC, 10 WL slots, senior lower-berth priority, cascading RAC/WL promotions) and survived 2 live feature extensions.",
            "actualQuestions": [
              "Implement Railway Reservation Console App with CNF/RAC/WL and auto-promotion on cancellation",
              "Live twist 1: Add infant tracking (no berth consumed, parent gets lower berth priority)",
              "Live twist 2: Support partial passenger cancellation inside a multi-passenger PNR"
            ]
          },
          {
            "name": "Round 4 — Technical HR & Logic Puzzles",
            "duration": "45 mins",
            "summary": "Reviewed Round 3 object design decisions, solved classic logic puzzles, and discussed long-term product engineering fit.",
            "actualQuestions": [
              "25 horses 5 lanes minimum races for top 3",
              "3 switches 3 bulbs in closed room",
              "How would you persist your Railway app state safely across crashes?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Easy-Med to Medium solved strictly WITHOUT built-in libraries/collections in Round 2 (manual sorting, manual linked lists, character-array parsing), followed by a 2–4 hour progressive Console Mini-App in Round 3.",
          "**Core Subjects & System Design Depth:** Clean OOP domain modeling (`Passenger`, `Ticket`, `Berth`, `BookingManager`), C pointer/static/memory tracing in Round 1, file/DB state persistence reasoning, and classic algorithmic puzzles.",
          "**Real Round Eliminators & Traps:** Calling `Collections.sort` / `Arrays.sort` / `HashMap` / C++ STL in Round 2 (instant disqualification), failing non-MCQ C output tracing in Round 1, or writing spaghetti procedural code in Round 3 that breaks on live twists.",
          "**Pre-Interview Preparation Checklist:** Practice implementing QuickSort, custom HashMaps/LinkedLists, and string tokenizers from scratch; build Railway Reservation, Taxi Booking, and Call Center console apps cleanly under a 3-hour timer, and revise classic puzzles (25 horses, 3 bulbs, burning ropes)."
        ]
      },
      {
        "trackLabel": "Off-Campus Pool Drive (Zoho Desk)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "Off-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "Offer Extended",
        "overview": "Off-campus pool drive following Zoho's 4-round funnel: manual pointer/quant screening, No-Stdlib coding in Round 2, a 3-hour Taxi Booking console mini-app in Round 3, and Technical HR puzzles in Round 4.",
        "rounds": [
          {
            "name": "Round 1 — Written Screening",
            "duration": "60 mins",
            "summary": "Fill-in-the-blank quantitative puzzles + Java/C loop, pointer, and recursion tracing.",
            "actualQuestions": [
              "Time/work and ratio fill-in-the-blanks",
              "Recursive string-reversal pointer output"
            ]
          },
          {
            "name": "Round 2 — Manual DSA Without Collections/Stdlib",
            "duration": "120 mins",
            "summary": "Solved 4 string/matrix/tree problems cleanly using raw arrays, manual sorting, and custom node classes without `java.util` collections or STL.",
            "actualQuestions": [
              "Merge overlapping intervals without `Arrays.sort` or `ArrayList`",
              "Validate BST handling `Integer.MIN_VALUE` and `Integer.MAX_VALUE` safely",
              "KMP substring search without `String.indexOf`"
            ]
          },
          {
            "name": "Round 3 — Progressive Console Mini-App (Taxi Booking)",
            "duration": "180 mins",
            "summary": "Implemented Call-Taxi Booking across points A..F with distance + lowest-earnings tie-breaking, dynamic trip history printing, and a live cancellation-penalty twist.",
            "actualQuestions": [
              "Design Taxi Booking Console App across points A..F with nearest + lowest-earnings tie breaker",
              "Live twist: add cancellation penalty and print per-taxi earnings summary"
            ]
          },
          {
            "name": "Round 4 — Technical HR & Puzzles",
            "duration": "40 mins",
            "summary": "Walked through Taxi Booking tie-breaking edge cases, solved classic rope/coin puzzles, and discussed role expectations.",
            "actualQuestions": [
              "Measure 45 minutes using two non-uniform 60-minute burning ropes",
              "8 identical-looking coins with 1 heavier coin — minimum weighings on a balance scale"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** Raw-array DSA in Round 2 with ZERO standard library helpers (manual merge sort, raw `char[]` KMP, custom tree/list structs) and a 3-hour progressive Console Mini-App in Round 3.",
          "**Core Subjects & System Design Depth:** Separating console I/O from domain state (`Taxi`, `Booking`, `FareCalculator`), boundary safety (`Integer.MIN_VALUE`, empty inputs), and structured logical puzzle deduction in Round 4.",
          "**Real Round Eliminators & Traps:** Reaching for `ArrayList`/`String.split`/`indexOf` in Round 2, misreading exact rupee/time tie-breaking rules in Taxi Booking, or mixing `Scanner` I/O directly inside state-mutation loops.",
          "**Pre-Interview Preparation Checklist:** Solve 20 classic Zoho Round 2 matrix/string problems using only `char[]` and `int[]`; practice building Call Taxi Booking with clean domain models and revise burning-rope / coin-weighing puzzles."
        ]
      },
      {
        "trackLabel": "On-Campus Software Developer Drive",
        "cycle": "2024–2025 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Hard",
        "verdict": "Rejected in Round 3",
        "overview": "Cleared Round 1 pointer tracing and Round 2 zero-stdlib coding cleanly, built basic Railway Booking in Round 3 using parallel primitive arrays, but failed the progressive PNR partial-cancellation twist when array indices drifted out of sync.",
        "rounds": [
          {
            "name": "Round 1 — Written Aptitude & C Output Tracing",
            "duration": "60 mins",
            "summary": "Cleared quant fill-in-the-blanks and static/pointer recursion output questions without a compiler.",
            "actualQuestions": [
              "Static local variable inside recursive C unwinding",
              "2D pointer arithmetic output tracing"
            ]
          },
          {
            "name": "Round 2 — Manual DSA Coding (Zero Stdlib)",
            "duration": "150 mins",
            "summary": "Solved 4 out of 5 manual DSA problems including diagonal zig-zag matrix and string expansion cleanly with raw loops.",
            "actualQuestions": [
              "String expansion `a1b10` using raw character buffers",
              "Diagonal zig-zag matrix traversal without helper containers"
            ]
          },
          {
            "name": "Round 3 — Progressive 3.5h Console Mini-App (Elimination)",
            "duration": "200 mins",
            "summary": "Stored passengers across disconnected parallel arrays (`names[]`, `ages[]`, `berths[]`) instead of `Ticket`/`Passenger` objects. When the evaluator added PNR partial cancellation + cascading RAC promotion, indices drifted out of sync.",
            "actualQuestions": [
              "Build Railway Ticket Reservation Console App with CNF/RAC/WL",
              "Live extension: Cancel single passenger from multi-passenger PNR and cascade-promote RAC -> CNF and WL -> RAC"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** Pure-loop matrix/string manipulation without stdlib in Round 2, plus building a maintainable 3+ hour multi-stage Console Mini-App in Round 3 that survives incremental live extensions.",
          "**Core Subjects & System Design Depth:** Object-oriented entity modeling (`Ticket`, `Passenger`, `BerthAllocator`, `QueueManager`), strict state-transition consistency, and C memory/pointer execution tracing.",
          "**Real Round Eliminators & Traps:** Using parallel primitive arrays (`names[]`, `ages[]`, `berths[]`) or monolithic `main()` boilerplate in Round 3 — the moment Zoho drops Requirement #2/#3, parallel arrays corrupt berth counters.",
          "**Pre-Interview Preparation Checklist:** Never write parallel arrays in Zoho Round 3; spend the first 15 minutes sketching `Entity` classes and `BookingService` methods, and test cascading Cancel -> RAC -> WL promotions immediately."
        ]
      }
    ]
  },
  "epam-systems": {
    "qa": [
      {
        "topic": "Java Runtime & Collections Internals",
        "difficulty": "Hard",
        "title": "HashMap Hashing, equals/hashCode Violation & Java 8 Treeification (8 vs 6 Thresholds)",
        "prompt": "EPAM core Java interviews drill deep inside `java.util.HashMap`: trace what happens step-by-step during `put(k, v)`, explain why breaking `hashCode()` when overriding `equals()` causes ghost duplicates, and explain why Java 8 treeifies at 8 nodes yet untreeifies at 6.",
        "whyAsked": "EPAM’s top signature Java filter checking genuine JDK internal mastery over memorized API usage.",
        "answerHtml": "<p><code>HashMap</code> spreads high bits cleanly via `(h = key.hashCode()) ^ (h &gt;&gt;&gt; 16)` to avoid clustering under power-of-two table masks `(n - 1) &amp; hash`.</p><ul><li><strong>Treeification (8) vs Untreeify (6) Hysteresis:</strong> Under random hashes, Poisson probability of 8 keys hitting one bucket is &lt; `0.00000006`, signaling severe collision/hash-DoS—so buckets above length 8 convert to `TreeNode` Red-Black Trees (`O(log N)`) provided table size `>= 64` (otherwise it resizes first!). Keeping untreeify threshold at **6** leaves a 2-node hysteresis buffer so repeated insert/delete around 7–8 doesn’t thrash between linked-list and tree formats!</li><li><strong>Broken equals/hashCode Contract:</strong> If `a.equals(b)` is `true` while `a.hashCode() != b.hashCode()`, `b` lands in a completely different bucket from `a`, storing two logically equal keys simultaneously and returning `null` on lookups!</li></ul>",
        "followUp": "Why can mutating an object’s field used inside `hashCode()` AFTER inserting it into a `HashMap` cause an irreversible memory leak where `map.remove(key)` returns `null`?"
      },
      {
        "topic": "JVM Memory & GC Internals",
        "difficulty": "Hard",
        "title": "Diagnosing Heap Young/Old Gen, Metaspace vs StackOverflowError in Spring Microservices",
        "prompt": "Walk through JVM runtime memory regions (Eden, Survivor S0/S1, Tenured Old Gen, Metaspace, Thread Stacks). Contrast exact root causes and heap-dump signatures distinguishing `OutOfMemoryError: Java heap space`, `Metaspace`, and `StackOverflowError`.",
        "whyAsked": "Verifies ability to troubleshoot real JVM production crashes rather than guessing `-Xmx` values.",
        "answerHtml": "<p>Each JVM crash maps cleanly to a distinct memory pool exhaustion signature.</p><ul><li><strong>Heap Young &rarr; Old Promotion:</strong> Objects allocate in TLAB/Eden via fast bump-pointer; survivors copy across `S0/S1` until reaching max tenuring age (or premature promotion if Survivor fills!) into Old Gen. `OOM: Java heap space` occurs either from genuine retention (e.g., unbounded static caches/ThreadLocals never cleared!) or live set exceeding `-Xmx`.</li><li><strong>Metaspace (Native Memory):</strong> Stores loaded class metadata + bytecode (replaced PermGen in Java 8). Triggered by unbounded dynamic CGLIB/ByteBuddy proxy class generation or classloader leaks during hot redeploys (`Unbounded ClassLoaders`).</li><li><strong>Thread Stacks:</strong> Thread-private frames holding primitives &amp; object references. Unbounded recursion triggers `StackOverflowError`; spawning thousands of OS threads exhausts native OS RAM (`OOM: unable to create native thread`).</li></ul>",
        "followUp": "How can a leaked `ThreadLocal` inside a Tomcat/Jetty thread-pool worker leak an entire user request payload long after the HTTP response finished?"
      },
      {
        "topic": "OOP & Java 8 Language Internals",
        "difficulty": "Medium-Hard",
        "title": "Java 8 Interface Default/Static Diamond Resolution vs Abstract Class Statefulness",
        "prompt": "Since Java 8 added concrete `default` and `static` methods to Interfaces, why does `abstract class` still exist? Trace how `javac` resolves the Diamond Problem when a class implements two interfaces sharing an identical `default` signature.",
        "whyAsked": "Classic EPAM OOP round separating fluent Java 8 architects from rote \"interfaces have only abstract methods\" answers.",
        "answerHtml": "<p>Interfaces still cannot hold mutable non-static instance fields or constructors; `abstract class` models shared stateful base templates (\"is-a\" core identity) while interfaces model cross-cutting behavioral capabilities (\"can-do\").</p><ul><li><strong>Three Compiler Resolution Rules for Conflicts:</strong> (1) Class/superclass implementations ALWAYS beat interface defaults (\"Class Wins Rule\"); (2) If one interface extends the other (`SubIf extends SuperIf`), the more specific sub-interface wins; (3) If two unrelated interfaces collide on the same `default` signature, `javac` fails compilation—forcing explicit disambiguation inside the class via <code>InterfaceA.super.methodName()</code>.</li><li><strong>Static Interface Methods Are Never Inherited:</strong> Calling `ImplClass.staticHelper()` won’t compile; they belong strictly to `InterfaceName.staticHelper()`.</li></ul>",
        "followUp": "Why can’t an interface declare a `default` implementation overriding `Object.equals()` or `Object.hashCode()`?"
      },
      {
        "topic": "Java Concurrency & Async Runtime",
        "difficulty": "Hard",
        "title": "JMM Happens-Before (`volatile`, `synchronized`, CAS) & CompletableFuture Thread-Pool Traps",
        "prompt": "Compare `synchronized` monitor locks, `ReentrantLock`, and `volatile` + `AtomicInteger` CAS at the JVM/OS level, and explain how naive `CompletableFuture.supplyAsync()` without an explicit Executor starves I/O microservices.",
        "whyAsked": "Tests production Java concurrency precision required across EPAM Java client engagements.",
        "answerHtml": "<p>Choose synchronization primitives by contention pattern and whether blocking vs spin-CAS happens safely.</p><ul><li><strong>Monitor Lock vs CAS Tradeoff:</strong> `synchronized` uses unbiased/lightweight stack locks escalating to OS mutex (`futex` park/unpark context switch) under heavy contention. `AtomicInteger` leverages hardware CPU `CMPXCHG` CAS loops—ultra-fast under low/medium contention, yet suffers cache-line ping-pong CPU burn under extreme hot-key contention (`LongAdder` cells outperform `AtomicLong` 10x there!).</li><li><strong>CompletableFuture CommonPool Trap:</strong> Omitting the second `Executor` argument routes work onto `ForkJoinPool.commonPool()`. Always inject a dedicated bounded `Executor` for HTTP/DB I/O stages (or Java 21 Virtual Threads!) and watch `.thenApply()` vs `.thenApplyAsync()` thread context switching!</li></ul>",
        "followUp": "How does `StampedLock` optimistic reading avoid blocking readers entirely under zero-write workloads compared to `ReentrantReadWriteLock`?"
      },
      {
        "topic": "Core Java Exception & Resource Internals",
        "difficulty": "Medium",
        "title": "try-with-resources Suppressed Exceptions, finally Override Pitfalls & Error vs Checked Exceptions",
        "prompt": "Trace byte-for-byte what happens if BOTH the `try` block AND `AutoCloseable.close()` throw exceptions, or if a `finally` block contains a `return` statement. When should an enterprise REST API convert Checked vs Unchecked exceptions?",
        "whyAsked": "Reveals hidden exception swallowing bugs frequently tested in EPAM Java debugging rounds.",
        "answerHtml": "<p>Manual `finally { conn.close(); }` patterns silently overwrite the original root exception whenever `close()` fails!</p><ul><li><strong>try-with-resources Preservation:</strong> The bytecode retains the primary `try` block exception as the thrown root cause and attaches any `close()` failure onto <code>rootEx.addSuppressed(closeEx)</code> so debugging never loses the trigger!</li><li><strong>finally return Hazard:</strong> Executing `return` directly inside `finally` silently discards BOTH pending `try` return values AND uncaught exceptions thrown inside `try/catch`—strictly forbidden in clean code!</li><li><strong>Spring/REST Practice:</strong> Domain services should throw meaningful Unchecked runtime domain exceptions handled centrally by `@RestControllerAdvice` instead of polluting signatures with brittle checked SQL exceptions.</li></ul>",
        "followUp": "Why is catching `Throwable` or `Error` (like `OutOfMemoryError`) inside normal business handlers a dangerous anti-pattern?"
      },
      {
        "topic": "Spring Boot & Backend Architecture",
        "difficulty": "Medium-Hard",
        "title": "Spring AOP Proxy Bypass on Self-Invocation (`@Transactional`) & HikariCP Pool Sizing",
        "prompt": "An EPAM Java service calls `this.saveLedger()` (`@Transactional(propagation = REQUIRES_NEW)`) from another method inside the same `@Service` bean. Explain why Spring silently skips opening a new transaction, and explain why raising DB connection pool size from 20 to 200 often WORSENS latency.",
        "whyAsked": "Tests real-world Spring/JDBC internals over annotated boilerplate.",
        "answerHtml": "<p>Spring AOP wraps beans in CGLIB/JDK dynamic proxies ONLY when callers cross the external proxy boundary.</p><ul><li><strong>Self-Invocation Proxy Bypass:</strong> Calling `this.saveLedger()` invokes the raw target object directly, bypassing Spring’s transaction interceptor completely! Fix by injecting the collaborator via a separate service bean, moving `@Transactional` to the outer entry point cleanly, or avoiding self-invocation hacks.</li><li><strong>Little’s Law / HikariCP Sizing:</strong> Databases bottleneck on CPU cores and disk I/O context switching (`connections ~ (2 * disk_cores) + spindles`). Cranking pool size to 200 causes 200 active threads thrashing row locks and OS context switches instead of waiting cleanly in a tight 15-connection Hikari queue (`maximumPoolSize ~ 10-20`)!</li></ul>",
        "followUp": "In Spring Boot, why does a `synchronized` controller method fail completely under `@Transactional` unless the lock sits OUTSIDE the transaction boundary?"
      },
      {
        "topic": "Core CS & SQL Database Internals",
        "difficulty": "Medium-Hard",
        "title": "SQL Execution Plans, Composite Index Leftmost-Prefix Rules & Read Committed vs Repeatable Read",
        "prompt": "Given an index `CREATE INDEX idx_orders ON orders(tenant_id, status, created_at)`, explain which predicates use B+ Tree seeks vs full scans, and distinguish Phantom Reads from Non-Repeatable Reads across SQL isolation levels.",
        "whyAsked": "Ensures candidates design indexes mathematically instead of slapping single-column indexes everywhere.",
        "answerHtml": "<p>Composite B+ Tree keys sort lexicographically left-to-right: skipping `tenant_id` breaks contiguous range locality across the index.</p><ul><li><strong>Leftmost-Prefix Rule:</strong> Filtering `(tenant_id, status)` or `(tenant_id, created_at)` uses the leading index (though range on `created_at` stops equality lookups for later columns). Querying strictly `WHERE status = 'PAID'` cannot use `idx_orders` for a fast index seek! Order columns Equality-first, Sort/Range-last (ERS rule).</li><li><strong>Isolation Nuances:</strong> Non-Repeatable Read re-reads the <em>same existing row</em> and sees committed updates (`READ COMMITTED`); Phantom Read re-runs a <em>range predicate</em> and observes newly inserted matching rows! InnoDB `REPEATABLE READ` blocks phantoms via gap locks (next-key locking).</li></ul>",
        "followUp": "Why can adding 6 extra secondary indexes onto an append-heavy audit table stall batch `INSERT` jobs by 4x?"
      },
      {
        "topic": "Networking & Microservices Security",
        "difficulty": "Medium",
        "title": "Stateless JWT Signature Verification vs Instant Session Revocation & HTTP/2 Head-of-Line",
        "prompt": "Contrast stateful Redis session IDs against stateless RSA/EdDSA JWT tokens when immediate employee/user logout is required upon credential compromise, and explain HTTP/2 stream multiplexing vs TCP Head-of-Line blocking.",
        "whyAsked": "Bridges enterprise Web/API security architecture with modern transport behavior.",
        "answerHtml": "<p>Pure stateless JWTs cannot be revoked before expiry without reintroducing per-request lookup state!</p><ul><li><strong>Pragmatic Hybrid Revocation:</strong> Issue ultra-short-lived Access JWTs (`5–10m`) paired with opaque DB/Redis-backed Refresh Tokens (which revoke instantly on logout/password reset) OR maintain a tiny Redis blacklist storing only `jti` IDs of explicitly revoked active tokens until expiry.</li><li><strong>HTTP/2 vs TCP HoL:</strong> HTTP/2 fixes HTTP-level pipelining blocking by multiplexing independent streams over 1 TCP connection, yet a <em>single</em> dropped TCP packet stalls ALL multiplexed HTTP/2 streams at the OS kernel TCP receive buffer until retransmitted (resolved only by QUIC/HTTP/3 independent UDP streams).</li></ul>",
        "followUp": "Why must JWT verification libraries enforce explicit allowed algorithm whitelists (`RS256` only) rather than reading the untrusted header `alg` field directly (`alg: none` exploit)?"
      },
      {
        "topic": "Algorithmic Approach Breakdown",
        "difficulty": "Hard",
        "title": "Thread-Safe O(1) LRU Cache Using Intrusive Doubly Linked List & Collision-Resistant Hash Indexing",
        "prompt": "Design and reason through an O(1) LRU Cache (`get`, `put`) handling edge cases cleanly: 0-capacity caches, updating existing key recency without leaks, and thread safety under heavy concurrent `get()` read workloads.",
        "whyAsked": "Core EPAM coding-interview classic checking clean state invariants and why raw `ReentrantReadWriteLock` still blocks concurrent `get()` recency promotions!",
        "answerHtml": "<p>Here is the critical concurrency insight most candidates miss: a standard `get(k)` MUTATES the doubly-linked list order—meaning `get()` cannot run under a shared Read lock!</p><ul><li><strong>Core Structure:</strong> Sentinel `dummyHead &harr; dummyTail` eliminates every single boundary `if (head == null)` bug; `HashMap&lt;K, Node&gt;` gives O(1) node access, followed by `unlink(node)` + `insertFront(node)`.</li><li><strong>Concurrent Production Scaling (Caffeine / Segmented Ring):</strong> Wrapping the whole LRU inside one Mutex serializes all reads! Production caches like Caffeine either stripe across N independent shards OR batch read hits into a lock-free ring buffer (`ReadBuffer`), draining promotions asynchronously on a single thread!</li></ul>",
        "followUp": "How do you adapt the eviction policy into LFU (Least Frequently Used) still in strict O(1) time per `get` and `put`?"
      },
      {
        "topic": "Algorithmic Approach Breakdown",
        "difficulty": "Medium-Hard",
        "title": "Flood-Fill Island Counting vs Dynamic Disjoint-Set Union (Number of Islands II) Approach",
        "prompt": "Compare DFS/BFS traversal (`O(R*C)` memory pitfall under recursive DFS on 10^4x10^4 grids!) against streaming incremental land additions where water turns to land one cell at a time and island count must update dynamically per query.",
        "whyAsked": "Tests candidate transition from static DFS flood fill to incremental Disjoint Set Union (Union-Find) complexity.",
        "answerHtml": "<p>Recursive DFS on a 10^4 &times; 10^4 snake-shaped island allocates 10^8 stack frames and crashes immediately with `StackOverflowError`—use iterative BFS queue (`O(min(R, C))` queue space when flipping visited bits eagerly on enqueue!).</p><ul><li><strong>Incremental Dynamic Islands (Union-Find):</strong> Running full BFS on each of `K` land-addition queries explodes to `O(K * R * C)`. Instead, maintain a DSU over flattened index `r * C + c`. Adding a new land cell starts with `islands++`, checks its 4 neighbors, and whenever a land neighbor belongs to a <em>different</em> DSU root, unions them and decrements `islands--` in amortized `O(alpha(RC))` per query!</li></ul>",
        "followUp": "Notice the subtle BFS memory trap: if you mark `visited[nr][nc] = true` on POP instead of ENQUEUE, how many duplicate copies of one cell end up in the queue?"
      },
      {
        "topic": "Algorithmic Approach Breakdown",
        "difficulty": "Medium-Hard",
        "title": "Minimum Coins Unbounded Knapsack vs Greedy Failure Proof & Bottom-Up 1D Compression",
        "prompt": "Prove cleanly with a small counterexample why greedy largest-coin-first fails on arbitrary denominations (`[1, 3, 4]`, target `6`), then derive how iterative 1D DP avoids stack overflow and prevents overcounting integer overflow (`INF = amount + 1`).",
        "whyAsked": "Classic EPAM DP problem evaluating proof of optimal substructure over blind recursion.",
        "answerHtml": "<p>Greedy takes `4 + 1 + 1 = 3` coins on `[1, 3, 4]` for `6`, missing optimal `3 + 3 = 2` coins because arbitrary weights lack the matroid canonical coin property.</p><ul><li><strong>DP Recurrence &amp; Overflow Guard:</strong> Set `dp[0] = 0` and all `dp[x] = amount + 1` (never `Integer.MAX_VALUE`, which overflows silently on `1 + dp[x - c]`!). Iterate `a` from `1..amount` checking `dp[a] = min(dp[a], 1 + dp[a - c])`.</li><li><strong>Permutation vs Combination Loop Order Nuance:</strong> For <em>counting ways</em> (Coin Change II), outer loop MUST iterate over coins first and inner loop over amounts—switching loops double-counts permutations `[1, 2]` and `[2, 1]` as distinct ways!</li></ul>",
        "followUp": "When denominations ARE infinite multiples `[1, 10, 100]` or target `amount = 10^12`, why does `O(N * amount)` DP collapse and how would you handle large targets with small coin counts?"
      },
      {
        "topic": "Engineering Judgment & Delivery",
        "difficulty": "Medium",
        "title": "Triage & Clean Rollback Strategy for a Failing Client Integration Test During Sprint Release",
        "prompt": "An automated Jenkins pipeline fails an end-to-end Spring Boot integration test 2 hours before a client demo, showing intermittent Hibernate `LazyInitializationException` under concurrent load. How do you triage root cause vs patch safely?",
        "whyAsked": "Tests disciplined engineering hygiene and Agile release accountability valued by EPAM delivery managers.",
        "answerHtml": "<p>Never hot-patch `spring.jpa.open-in-view=true` blindly to mask Hibernate lazy-loading bugs in production!</p><ul><li><strong>Root-Cause Fix:</strong> `LazyInitializationException` occurs when accessing an uninitialized `@OneToMany` collection after the `@Transactional` Hibernate Session closed (often triggered when Jackson serializes an entity returned straight from a Controller!).</li><li><strong>Clean Resolution:</strong> Map responses explicitly to explicit DTOs inside the service transaction boundary, fetch required associations deterministically via `JOIN FETCH` or `@EntityGraph` (killing both `LazyInitializationException` AND hidden N+1 queries simultaneously!), and add a deterministic concurrency test in CI before shipping.</li></ul>",
        "followUp": "Why does keeping `Open Session in View` enabled harm connection pool availability during slow downstream JSON serialization or client reads?"
      }
    ],
    "experiences": [
      {
        "trackLabel": "On-Campus Junior Software Engineer (Java Cloud Engineering)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "Offer Extended",
        "overview": "Structured 4-round EPAM Java engineering drive: language-locked MyAnatomy Java OA, collaborative Group Discussion, deep zero-IDE Core Java 8 + SOLID + DSA live round, and Managerial/HR engineering quality wrap-up.",
        "rounds": [
          {
            "name": "Round 1 — MyAnatomy Screening & Language-Locked Java OA",
            "duration": "120 mins",
            "summary": "Cleared aptitude/Core CS screening followed by 15 tricky Core Java MCQs and 3 Medium-Hard Java-locked coding problems (Python/C++ disabled).",
            "actualQuestions": [
              "In-place duplicate detection in `[1..N]` array",
              "Longest substring without repeating characters",
              "Clockwise spiral matrix traversal"
            ]
          },
          {
            "name": "Round 2 — Group Discussion",
            "duration": "25 mins",
            "summary": "Evaluated collaborative communication on a tech-impact topic (\"AI code assistants vs foundational engineering rigor\"). Balanced listening and structured synthesis stood out.",
            "actualQuestions": [
              "Group topic: Balancing AI developer velocity with code quality and security ownership"
            ]
          },
          {
            "name": "Round 3 — Zero-IDE Live Java 8, SOLID & DSA Technical Round",
            "duration": "75 mins",
            "summary": "Coded in a restricted zero-autocomplete editor: implemented a Thread-Safe LRU Cache without `LinkedHashMap`, refactored a method using Java 8 Streams (`groupingBy`/`flatMap`) + SOLID patterns, and drilled `ConcurrentHashMap` and `CompletableFuture` internals.",
            "actualQuestions": [
              "Implement Thread-Safe LRU Cache from scratch without `LinkedHashMap` in a plain editor",
              "Prove Floyd Cycle entry-point formula",
              "Compare Java 8 `ConcurrentHashMap` CAS/synchronized bucket locking vs `CopyOnWriteArrayList` and `CompletableFuture` chaining"
            ]
          },
          {
            "name": "Round 4 — Managerial, Spring Boot & SQL Round",
            "duration": "35 mins",
            "summary": "Discussed JUnit/Mockito testing habits, SOLID principles and Spring Boot DI in capstone projects, SQL joins/indexes, and client delivery readiness.",
            "actualQuestions": [
              "How do you structure JUnit/Mockito unit tests for external API dependencies and verify SQL query indexes?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium in a strictly language-locked (Java) OA and restricted zero-IDE live editor (Sliding Window, Spiral Matrix, Floyd Cycle, custom LRU Cache without `LinkedHashMap`, Java 8 Stream pipelines).",
          "**Core Subjects & System Design Depth:** Deep JDK 8+ internals (`HashMap` treeify threshold, `equals`/`hashCode`, Streams, `CompletableFuture`, `volatile`, `ConcurrentHashMap`), SOLID principles, Design Patterns (Singleton/Factory/Strategy), Spring Boot, and SQL Joins/Indexes.",
          "**Real Round Eliminators & Traps:** Relying on IDE autocomplete for Java 8 Streams/Collections in Round 3, aggressive interrupting during Group Discussion, or giving superficial textbook OOP definitions without SOLID code examples.",
          "**Pre-Interview Preparation Checklist:** Practice writing Java 8 Streams (`Collectors.groupingBy`, `flatMap`), `CompletableFuture`, and custom LRU Cache in a plain text editor without autocomplete; prepare concrete SOLID & JUnit/Mockito examples."
        ]
      },
      {
        "trackLabel": "Off-Campus Junior Java Engineer (Banking Client Delivery)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "Off-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "Offer Extended",
        "overview": "Off-campus Java drive emphasizing language-locked OA execution, zero-IDE debugging/refactoring with Java 8 Streams and SOLID, exception-suppression internals, and SQL query tuning.",
        "rounds": [
          {
            "name": "Round 1 — Language-Locked Java Online Assessment",
            "duration": "90 mins",
            "summary": "Core Java 8 MCQs + 2 Java-only coding tasks (Number of Islands and Coin Change).",
            "actualQuestions": [
              "Number of Islands iterative BFS avoiding `StackOverflowError`",
              "Coin Change minimum coins and combinations"
            ]
          },
          {
            "name": "Round 2 — Zero-IDE Live Technical & Debugging Interview",
            "duration": "60 mins",
            "summary": "Debugged broken Java 8 Stream & `try-with-resources` code in a plain editor, compared `ArrayList` vs `LinkedList` CPU cache locality, refactored an `if-else` block using Strategy/SOLID, and rotated an `N x N` matrix in-place.",
            "actualQuestions": [
              "Why does `ArrayList` beat `LinkedList` in practice despite `O(1)` node unlink?",
              "What happens when both `try` and `AutoCloseable.close()` throw exceptions?",
              "Rotate `N x N` matrix 90 degrees clockwise in `O(1)` space and refactor billing rules with Java 8 Streams"
            ]
          },
          {
            "name": "Round 3 — Delivery Manager, SQL & HR",
            "duration": "40 mins",
            "summary": "Assessed Agile sprint collaboration, SQL `JOIN`/index fundamentals, Spring Boot layering, and peer code-review etiquette.",
            "actualQuestions": [
              "How do you respond to critical feedback during a peer code review and prevent N+1 SQL queries in Spring Boot?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium in Java-only OA and zero-IDE live interviews (Iterative Grid BFS, Coin Change DP, In-place Matrix transforms, Stream debugging & refactoring).",
          "**Core Subjects & System Design Depth:** Modern Java nuances (`Cleaner` vs `finalize`, `try-with-resources` `getSuppressed()`, Java 8 default interface conflicts, CPU cache locality), SOLID Design Patterns, Spring Boot, and SQL Joins/N+1 prevention.",
          "**Real Round Eliminators & Traps:** Writing recursive DFS on large grids without noting `StackOverflowError`, blanking on Java 8 `Streams`/exception internals in a no-IDE editor, or vague SOLID answers disconnected from real code.",
          "**Pre-Interview Preparation Checklist:** Drill live debugging of Java Stream/exception snippets without an IDE; revise CPU cache locality (`ArrayList` vs `LinkedList`), Spring Boot N+1 fixes, and SOLID refactoring examples."
        ]
      },
      {
        "trackLabel": "On-Campus Drive (Enterprise Java Track)",
        "cycle": "2024–2025 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "Rejected in Round 3",
        "overview": "Cleared MyAnatomy Java-locked coding and Group Discussion, but failed the Round 3 zero-IDE Java & DSA technical round due to swapping Coin Change loop order and outdated Java 7 `ConcurrentHashMap` internals.",
        "rounds": [
          {
            "name": "Round 1 — MyAnatomy & Language-Locked Java Screen",
            "duration": "90 mins",
            "summary": "Cleared aptitude/CS MCQs and solved Java-only coding tasks (Two Sum, Spiral Matrix).",
            "actualQuestions": [
              "Two Sum and Spiral Matrix in Java",
              "Core Java exception, Streams & collection MCQs"
            ]
          },
          {
            "name": "Round 2 — Group Discussion",
            "duration": "25 mins",
            "summary": "Structured collaborative discussion on remote engineering collaboration and code review rigor.",
            "actualQuestions": [
              "GD on remote engineering collaboration and async documentation"
            ]
          },
          {
            "name": "Round 3 — Zero-IDE Java & DSA Technical (Elimination)",
            "duration": "60 mins",
            "summary": "Wrote permutation loop order instead of combination loop order in Coin Change without testing a small trace, could not explain why `volatile count++` loses updates, and believed Java 8 `ConcurrentHashMap` still uses 16 fixed `Segment` locks.",
            "actualQuestions": [
              "Coin Change distinct combinations",
              "How does Java 8 `ConcurrentHashMap` synchronize concurrent `put()` calls?",
              "Why is `volatile` insufficient for `count++`?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium in Java-only OA and zero-IDE Round 3 (Two Sum, Matrix, Coin Change DP, Floyd Cycle) where manual trace verification is mandatory without compiler hints.",
          "**Core Subjects & System Design Depth:** Java 8+ concurrency (`ConcurrentHashMap` CAS + `synchronized` bin head, `volatile` vs `AtomicInteger`, `CompletableFuture`), JDK `HashMap` treeification, SOLID, and SQL Joins/Indexes.",
          "**Real Round Eliminators & Traps:** Swapping Coin Change loop order without hand-tracing `coins=[1,2], amount=3`, quoting outdated Java 7 `Segment` locking for `ConcurrentHashMap`, or relying on IDE autocomplete for Stream/Collection APIs.",
          "**Pre-Interview Preparation Checklist:** Always hand-trace DP loops on tiny inputs before submitting in a plain editor; update concurrency notes to Java 8+ (`CAS + synchronized` buckets) and drill `HashMap` / `CompletableFuture` internals."
        ]
      }
    ]
  },
  "publicis-sapient": {
    "qa": [
      {
        "topic": "Java 8 Runtime & Streams Internals",
        "difficulty": "Medium-Hard",
        "title": "Java 8 Lazy Stream Pipelines, Collectors.toMap Collision Merge & Stateful Short-Circuiting",
        "prompt": "Publicis Sapient ASDE Java rounds probe beyond `.filter().map()`: trace why intermediate Stream operations execute ZERO times without a terminal op, fix an `IllegalStateException` when converting `List<Order>` to `Map<CustomerId, Order>` via `toMap()`, and avoid stateful side-effects inside lambdas.",
        "whyAsked": "Evaluates clean functional Java proficiency required in Publicis Sapient digital platform delivery.",
        "answerHtml": "<p>Streams execute <strong>vertically (element-by-element) and lazily</strong> only when a terminal operation pulls data—allowing `.findFirst()` to exit after checking 1 match instead of materializing intermediate collections!</p><ul><li><strong>Handling Duplicate Keys in `toMap()`:</strong> 2-arg `Collectors.toMap(Order::customerId, Function.identity())` crashes with `IllegalStateException: Duplicate key` on repeat customers! Always supply a 3rd merge resolver: `Collectors.toMap(Order::customerId, Function.identity(), (oldOrder, newOrder) -&gt; newOrder.ts().isAfter(oldOrder.ts()) ? newOrder : oldOrder)` (or use `groupingBy`!).</li><li><strong>Lambda Purity:</strong> Never mutate external non-final lists inside `.map()`/`.forEach()`—parallel evaluation causes silent lost updates and race conditions. Collect cleanly downstream.</li></ul>",
        "followUp": "How do you cleanly wrap checked exceptions (like `IOException` / JSON parse failures) thrown inside Java 8 Stream lambdas without swallowing trace stacks?"
      },
      {
        "topic": "Java Internals & Collections",
        "difficulty": "Medium-Hard",
        "title": "HashMap Resize Rehash Shift, Load Factor Tradeoffs & ArrayList vs LinkedList Locality",
        "prompt": "Explain why `ArrayList` dominates `LinkedList` even for mid-list insertions in real-world modern CPUs despite O(N) vs O(1) linked pointer manipulation, and trace how `HashMap` doubles bucket capacity using a single bit check instead of re-computing hashes.",
        "whyAsked": "Tests hardware cache-locality intuition and Java internals beyond Big-O textbook formulas.",
        "answerHtml": "<p>LinkedList loses dramatically on modern hardware because chasing fragmented heap nodes stalls CPU L1/L2 prefetchers (cache misses cost ~60–100ns each) AND consumes 32–40 bytes per element in `Node(prev, next, item)` headers!</p><ul><li><strong>ArrayList vs LinkedList Reality:</strong> `ArrayList` packs references contiguously, enabling `System.arraycopy` native vectorized memory moves in nanoseconds (`O(N)` tiny cache-hot copy beats `O(N/2)` linked pointer traversal by 10x!).</li><li><strong>Java 8 HashMap Single-Bit Resize:</strong> When doubling capacity `16 &rarr; 32`, every entry’s hash stays either at `oldIndex` (if bit `(hash &amp; oldCap) == 0`) or moves strictly to `oldIndex + oldCap` (`!= 0`)! Java 8 maintains two linked chains (`loHead` / `hiHead`) per bucket without recomputing `hashCode()` once!</li></ul>",
        "followUp": "Why is `HashMap` default load factor `0.75` chosen statistically over `0.5` or `1.0`?"
      },
      {
        "topic": "System Design (HLD & Microservices)",
        "difficulty": "Hard",
        "title": "Resilient Order & Payment Microservices Saga Using Transactional Outbox & Circuit Breakers",
        "prompt": "Architect a Publicis Sapient retail omnichannel microservice coordinating Inventory, Payment, and Loyalty Points without distributed 2PC locks. Handle broker downtime cleanly and stop downstream cascading hangs with Resiliency4j/Circuit Breakers.",
        "whyAsked": "Directly reflects Sapient’s enterprise cloud transformation consulting projects on Spring Boot + Kafka.",
        "answerHtml": "<p>Avoid distributed XA/2PC transactions across HTTP/micro-services; combine Choreography/Orchestration Sagas with the Transactional Outbox.</p><ul><li><strong>Transactional Outbox + Debezium CDC:</strong> Commit local domain state (`orders`) AND an `outbox_events` row inside ONE ACID local DB transaction! A CDC relay (Debezium) tails the Postgres/MySQL WAL and publishes reliably to Kafka—guaranteeing <strong>zero dual-write gaps</strong> even if Kafka or network partitions hit mid-checkout!</li><li><strong>Compensating Transactions &amp; Resilience:</strong> If Payment succeeds yet Inventory fails downstream, the orchestrator emits an idempotent `REFUND_PAYMENT` command. Protect synchronous reads with bounded timeouts + Circuit Breaker (sliding failure rate threshold &gt; 50% &rarr; fast-fail OPEN state with cached/graceful fallback!).</li></ul>",
        "followUp": "Because CDC Outbox guarantees at-least-once event delivery, how does a downstream Loyalty service prevent crediting bonus points twice on redelivery?"
      },
      {
        "topic": "Networking, Security & Auth Architecture",
        "difficulty": "Medium-Hard",
        "title": "End-to-End OAuth 2.0 Authorization Code + PKCE Flow, TLS 1.3 & BFF Token Hygiene",
        "prompt": "A retail Single-Page App (React) communicates with Spring Cloud Gateway APIs. Explain why storing long-lived JWTs in browser `localStorage` invites XSS theft, how OAuth 2.0 + PKCE blocks authorization-code interception, and trace TLS 1.3 1-RTT savings.",
        "whyAsked": "Verifies cloud-native frontend-to-backend security fluency expected in Publicis Sapient full-stack digital pods.",
        "answerHtml": "<p>Browser `localStorage` is readable by any injected third-party JavaScript XSS payload; secure production architectures keep raw refresh/access tokens out of browser JS completely.</p><ul><li><strong>BFF + HttpOnly Cookies + PKCE:</strong> Terminate OAuth tokens inside a thin Backend-For-Frontend (BFF) gateway issuing encrypted `HttpOnly; Secure; SameSite=Lax` session cookies cleanly (paired with CSRF tokens or Origin checks). Mobile/SPAs exchanging authorization codes directly MUST generate a cryptographically random `code_verifier` and send its SHA-256 `code_challenge` so intercepted codes cannot be exchanged without the secret verifier!</li><li><strong>TLS 1.3 Speedup:</strong> Drops legacy RSA static key exchange, enforces forward-secret ECDHE inside the client’s very first `ClientHello` key_share extension—cutting full HTTPS handshake round trips from 2-RTT down to **1-RTT**!</li></ul>",
        "followUp": "Why is TLS 1.3 0-RTT Early Data unsafe for non-idempotent endpoints like `POST /checkout`?"
      },
      {
        "topic": "Database & SQL Internals",
        "difficulty": "Medium-Hard",
        "title": "Multi-Table SQL Window Analytics, Cohort Rolling Spend & Composite Indexing Tradeoffs",
        "prompt": "Write a SQL query finding customers whose rolling 30-day transaction spend crossed $5,000 inside any calendar quarter while excluding cancelled orders—without missing active customers during sparse days—and explain index maintenance costs.",
        "whyAsked": "Directly echoes Publicis Sapient’s scenario SQL interviews combining window frames with sargable filtering.",
        "answerHtml": "<p>Watch PostgreSQL/SQL `RANGE BETWEEN INTERVAL '30 days' PRECEDING AND CURRENT ROW` vs `ROWS BETWEEN` traps—`ROWS` counts physical rows regardless of calendar gaps, while `RANGE` accurately spans calendar timestamps!</p><pre><code>SELECT DISTINCT customer_id, quarter_label\nFROM (\n  SELECT customer_id,\n    DATE_TRUNC('quarter', tx_ts) AS quarter_label,\n    SUM(amount) OVER (\n      PARTITION BY customer_id\n      ORDER BY tx_ts\n      RANGE BETWEEN INTERVAL '29 days' PRECEDING AND CURRENT ROW\n    ) AS rolling_30d\n  FROM transactions\n  WHERE status = 'COMPLETED'\n) t WHERE rolling_30d &gt;= 5000;</code></pre><ul><li><strong>Write Amplification Warning:</strong> Indexing `(status, customer_id, tx_ts) INCLUDE (amount)` turns this read into an ultra-fast Covering Index scan while modestly slowing inserts—benchmark heavy write tables before adding wide covering indexes.</li></ul>",
        "followUp": "What subtle boundary bug happens if two transactions for the same customer occur at the exact same timestamp inside a `ROWS` vs `RANGE` window frame?"
      },
      {
        "topic": "Core CS & Database Architecture",
        "difficulty": "Medium",
        "title": "Normalization (1NF to BCNF) vs Intentional Read-Replica Denormalization & ACID Isolation",
        "prompt": "Walk through an unnormalized e-commerce order table violating 1NF/2NF/3NF/BCNF update anomalies, explain when a senior engineer intentionally re-introduces denormalization, and compare Postgres `READ COMMITTED` vs `REPEATABLE READ`.",
        "whyAsked": "Tests disciplined schema design maturity rather than dogmatic memorization of normal forms.",
        "answerHtml": "<p>Normalization eliminates redundant update/delete anomalies across OLTP write paths, whereas strategic denormalization accelerates heavy analytical read paths.</p><ul><li><strong>1NF &rarr; BCNF Checkpoints:</strong> 1NF forbids multi-valued arrays inside columns; 2NF removes partial dependencies on composite primary keys; 3NF removes transitive non-key dependencies (`zip &rarr; city`); BCNF demands every determinant (`X &rarr; Y`) be a superkey.</li><li><strong>When to Intentionally Denormalize:</strong> Snapshot historical `unit_price_at_checkout` &amp; `shipping_address` directly on `order_items` (so updating catalog price never alters past receipts!), or maintain materialized totals on dashboards fed asynchronously via CQRS/read replicas!</li></ul>",
        "followUp": "Why is storing a precomputed `product_review_avg` column via synchronous `UPDATE products` during high-traffic checkout a hidden contention bottleneck?"
      },
      {
        "topic": "OS & Runtime Internals",
        "difficulty": "Medium",
        "title": "OS Context Switch Mechanics, Virtual Memory Page Tables & Thread Pool Blocking Starvation",
        "prompt": "Trace everything the OS kernel swaps during a Process context switch vs a Thread context switch inside one JVM, and explain why virtual memory + TLB misses slow down memory-fragmented workloads.",
        "whyAsked": "Standard Sapient managerial-round CS depth check connecting OS fundamentals to backend latency.",
        "answerHtml": "<p>Process switching is vastly heavier than intra-process thread switching primarily due to address-space/TLB invalidation.</p><ul><li><strong>Process vs Thread Switch:</strong> Both save/restore CPU general registers, PC, SP, and FPU state. However, switching across <em>different processes</em> flips the CR3 Page-Directory base register—flushing TLB address translation entries (without PCID/ASID tags) and polluting L1/L2 caches, triggering costly page-table walk stalls afterward! Threads inside one JVM share virtual memory, leaving TLB intact.</li><li><strong>Blocking IO on Small Thread Pools:</strong> Blocking OS threads waiting on downstream sockets forces OS context switches AND pins stack memory (~1MB/thread)—motivating async reactive I/O or Virtual Threads.</li></ul>",
        "followUp": "How do Linux PCID (Process Context Identifiers) and HugePages (`2MB` pages vs `4KB`) cut TLB miss overhead in large JVM/DB processes?"
      },
      {
        "topic": "Cloud CI/CD & Agile Engineering",
        "difficulty": "Medium",
        "title": "Zero-Downtime DB Migrations (Expand-Contract) & Blue-Green Canary Rollback Pipelines",
        "prompt": "Your Agile team must rename/split a live PostgreSQL column serving 5,000 RPS during a Blue-Green Kubernetes rollout without breaking v1 pods running simultaneously alongside v2 pods. Design the exact deployment sequence.",
        "whyAsked": "Probes Sapient CI/CD + Agile production discipline (\"How do you actually deploy safely in sprints?\").",
        "answerHtml": "<p>Executing `ALTER TABLE RENAME COLUMN` directly breaks running v1 pods instantly OR holds exclusive metadata lock blocking all queries!</p><ul><li><strong>Expand-and-Contract (4-Step Safe Migration):</strong> (1) <em>Expand</em>: Add nullable `new_col` alongside `old_col` (`NOT NULL` added later via non-blocking `NOT VALID` + `VALIDATE CONSTRAINT`); (2) Deploy code writing to BOTH columns while reading `old_col` (`dual-write`); (3) Backfill historical null rows in throttled small batches (`1000 rows/tx`); (4) Switch reads to `new_col`, deploy removal of `old_col` only after 100% of v1 pods drain!</li></ul>",
        "followUp": "During a Canary rollout where v2 gets 5% traffic, which exact signals (error budget, P99 tail latency, JVM heap growth) automate instant rollback?"
      },
      {
        "topic": "Algorithmic Approach Breakdown",
        "difficulty": "Hard",
        "title": "Programmer String Distance Optimization via Bidirectional Frequency Window Proof",
        "prompt": "Publicis Sapient’s signature HackerRank problem asks: given a long string S, find the number of characters separating the earliest minimal substring containing an anagram of `\"programmer\"` on the left from the latest minimal substring on the right. Derive exact linear O(N) logic and overlap edge cases.",
        "whyAsked": "Verifies crisp dual-pass pointer invariants and overlap boundary checks under OA time pressure.",
        "answerHtml": "<p>Greedy minimal prefix + greedy minimal suffix decouples the problem into two strictly independent `O(N)` linear scans without backtracking.</p><ul><li><strong>Two-Pass Pointer Proof:</strong> Left pass scans `i = 0..n-1` decrementing needed char counts for `\"programmer\"` (`remaining` hits 0 cleanly at smallest end index `leftEnd`)! Even if `S` repeats &#39;p&#39; extra times inside `[0..leftEnd]`, stopping at the <em>very first</em> index where all required multiset counts saturate guarantees minimum length/right-boundary `leftEnd`! Mirror scan right-to-left `j = n-1..0` finds earliest start `rightStart`. Answer: <code>max(0, rightStart - leftEnd - 1)</code>!</li></ul>",
        "followUp": "What changes if the question asks instead for the shortest substring containing ANY permutation contiguously (no intervening unrelated characters allowed inside the window)?"
      },
      {
        "topic": "Algorithmic Approach Breakdown",
        "difficulty": "Hard",
        "title": "Counting Exact K-Distinct Subarrays via AtMost(K) - AtMost(K-1) & Shortest Path State Graphs",
        "prompt": "Explain mathematically why naive two-pointer sliding window FAILS directly on \"count subarrays with EXACTLY K distinct integers\" (missing nested prefixes!), derive `atMost(K) - atMost(K - 1)`, and adapt Dijkstra when edge switches toggle discount passes.",
        "whyAsked": "Tests core sliding-window monotonicity vs non-monotonic equality conditions cleanly.",
        "answerHtml": "<p>Direct two-pointer sliding assumes monotonicity: shrinking left makes condition monotonically stay invalid or valid. \"Exactly K\" violates single-pass left shrinking whenever expanding right hits a duplicate already inside the window (forcing duplicate valid left pointers to skip!).</p><ul><li><strong>Monotonic Reduction:</strong> Both `atMost(K)` and `atMost(K - 1)` ARE strictly monotonic! For fixed right `r`, every start index in `[l..r]` forms a valid `<= K` subarray (`r - l + 1` choices). Subtracting `exact(K) = atMost(K) - atMost(K - 1)` yields exact O(N) count in two clean linear passes!</li><li><strong>State-Space Dijkstra:</strong> When edges offer a one-time half-cost coupon, expand state to `(node, couponUsed in {0,1})` cleanly inside one min-heap.</li></ul>",
        "followUp": "When CAN \"exact K distinct\" be computed in a single pass with a third middle pointer `mid` instead of calling `atMost` twice?"
      },
      {
        "topic": "Algorithmic Approach Breakdown",
        "difficulty": "Medium-Hard",
        "title": "Cycle-Entry Proof & Two-Pointer Intersection Without Extra Hash Storage in Linked Lists",
        "prompt": "Prove mathematically why resetting one pointer to `head` after fast/slow collision and stepping both at speed `1` meets precisely at the cycle entry node—and extend this insight to find duplicate array elements in O(1) extra space.",
        "whyAsked": "Checks whether candidates can derive Floyd’s distance congruence (`L = k*C - X`) on whiteboard rather than reciting code.",
        "answerHtml": "<p>Let distance from `head` to cycle entry be `L`, cycle entry to collision inside loop be `X`, and full cycle circumference be `C`.</p><ul><li><strong>Algebraic Proof:</strong> Slow traveled `L + X`, fast traveled twice as far: `2(L + X) = L + X + k*C`, simplifying immediately to <code>L + X = k*C &rArr; L = (k - 1)*C + (C - X)</code>! Advancing one pointer `L` steps from `head` simultaneously wraps the loop pointer from `X` forward by `(C - X)` + whole multiples of `C`, colliding squarely at the cycle entry!</li><li><strong>Array Duplicate Transfer:</strong> Interpreting values `1..N` in `N+1`-length array as `next` pointers (`idx &rarr; nums[idx]`) turns read-only O(1)-space duplicate search directly into Floyd’s cycle entry!</li></ul>",
        "followUp": "Why fails naive O(1) XOR trick if duplicate appears multiple times or non-1..N gaps exist, unlike Floyd’s functional-graph model?"
      },
      {
        "topic": "Behavioral & Consulting Craft",
        "difficulty": "Medium",
        "title": "Handling Ambiguous Client Requirements & Defending Code Quality During Compressed Sprints",
        "prompt": "During a client sprint review at Publicis Sapient, a stakeholder asks to bypass unit/integration tests for 3 new payment API endpoints so a Marketing feature launches tomorrow morning. How do you communicate risk cleanly without appearing obstructive?",
        "whyAsked": "Evaluates Sapient’s core values around Openness, Empathy, Inclusive Collaboration, and engineering ownership.",
        "answerHtml": "<p>Frame quality gates in terms of <strong>business blast radius and customer trust</strong> rather than rigid developer dogma.</p><ul><li><strong>Collaborative Negotiation:</strong> Acknowledge launch urgency explicitly; quantify exact risk (shipping unverified payment mutations risks silent ledger corruption or chargeback fines &gt;&gt; 1 day revenue). Propose a concrete scoped compromise: write focused contract &amp; happy/idempotency tests on the critical checkout path right now (~2 hours), launch behind a feature flag/10% canary if validated, and isolate non-critical marketing UI polish to a follow-up PR.</li></ul>",
        "followUp": "Tell me about a time a technical teammate disagreed strongly with your architectural choice during a project—how did you converge without stalling delivery?"
      }
    ],
    "experiences": [
      {
        "trackLabel": "On-Campus ASDE-1 (Digital Commerce & Cloud)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "Offer Extended",
        "overview": "Clean 4-stage campus loop combining a HackerRank OA (`Programmer String` + Java/SQL MCQs), a live Pair-Programming & Code Refactoring round (Java 8 Streams, SOLID, SQL), an Agile/Schema Managerial round, and Values HR.",
        "rounds": [
          {
            "name": "Round 1 — HackerRank Online Assessment",
            "duration": "90 mins",
            "summary": "2 Medium-Hard coding problems plus 15 MCQs covering Java 8 Streams, SQL joins, and cloud/CI-CD basics.",
            "actualQuestions": [
              "Programmer String — maximize gap between two disjoint target anagrams",
              "Count subarrays with exactly K distinct integers"
            ]
          },
          {
            "name": "Round 2 — Pair Programming, Java 8 Refactoring & SQL Round",
            "duration": "60 mins",
            "summary": "Paired with the interviewer in a plain/restricted editor to refactor procedural order-filtering code into clean SOLID Strategy classes + Java 8 `Stream.flatMap` pipelines, debugged `HashMap` `equals`/`hashCode` failures, coded Dijkstra, and wrote rolling 7-day SQL window aggregates.",
            "actualQuestions": [
              "Refactor procedural discount logic into SOLID + Java 8 `map`/`flatMap` pipelines and explain `parallelStream` shared-state pitfalls",
              "Implement Dijkstra using `PriorityQueue` and explain negative-edge failure counterexample",
              "Write SQL rolling 7-day cumulative spend per customer using `RANGE INTERVAL`"
            ]
          },
          {
            "name": "Round 3 — Managerial Technical & Microservices Round",
            "duration": "45 mins",
            "summary": "Walked through database normalization (1NF to BCNF), Coffman deadlock avoidance, Microservices CI/CD Canary rollbacks, and Agile/Scrum sprint scope negotiation.",
            "actualQuestions": [
              "Normalize an e-commerce order table from 1NF to BCNF and justify when to denormalize price snapshots",
              "Compare Blue-Green vs Canary deployments with DB migration rollback safety"
            ]
          },
          {
            "name": "Round 4 — Values HR Round",
            "duration": "30 mins",
            "summary": "Evaluated client empathy, pair-programming openness, handling constructive disagreement, and adaptability across tech stacks.",
            "actualQuestions": [
              "Tell me about a time you handled conflicting feedback or mid-sprint requirement changes"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium (`Programmer String` anagram gap, Sliding Window `exactly K`, Dijkstra) in HackerRank OA, plus live Pair Programming / Code Refactoring writing clean Java 8 Streams and SOLID classes without heavy IDE crutches.",
          "**Core Subjects & System Design Depth:** Java 8 Streams (`map` vs `flatMap`, `parallelStream` hazards), SOLID & Design Patterns, SQL (`JOIN`, Window `RANGE INTERVAL`, ACID, 1NF–BCNF), Microservices CI/CD (Canary/Blue-Green), and Agile/Scrum collaboration.",
          "**Real Round Eliminators & Traps:** Writing procedural scripts instead of clean OOP/Streams during Pair Programming, ignoring edge-case/unit-test thinking while pairing, or treating the Managerial Tech round as pure behavioral without SQL/CI-CD depth.",
          "**Pre-Interview Preparation Checklist:** Master `Programmer String` and `atMost(K) - atMost(K-1)` sliding-window templates; practice refactoring procedural Java loops into Java 8 Streams + SOLID Strategy classes while narrating test cases aloud."
        ]
      },
      {
        "trackLabel": "Off-Campus ASDE Drive (Java Microservices & Data)",
        "cycle": "2025–2026 Hiring Cycle",
        "driveType": "Off-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "Waitlisted -> Offer",
        "overview": "Off-campus drive pairing HackerRank/AMCAT screening with a live Pair Programming & debugging round (Producer-Consumer, Java 8 lambdas, SQL aggregation) and an Engineering Manager Microservices/Agile deep dive.",
        "rounds": [
          {
            "name": "Round 1 — AMCAT / HackerRank Screening",
            "duration": "75 mins",
            "summary": "Coding problems on sliding window + graph traversal alongside Java 8/SQL/Core CS MCQs.",
            "actualQuestions": [
              "Subarrays with exactly K distinct elements",
              "Shortest path on weighted directed graph"
            ]
          },
          {
            "name": "Round 2 — Pair Programming: Java Concurrency, Streams & SQL",
            "duration": "60 mins",
            "summary": "Paired live to debug and fix a broken Producer-Consumer bounded queue (`synchronized`/`wait`/`notifyAll`), explained `effectively final` lambda rules, and wrote `GROUP BY`/`HAVING` SQL queries.",
            "actualQuestions": [
              "Debug and fix bounded Producer-Consumer explaining `while` vs `if` on `wait()`",
              "Why must local variables captured by Java 8 lambdas be effectively final?",
              "Write SQL `GROUP BY` + `HAVING` query filtering active 30-day high-value accounts"
            ]
          },
          {
            "name": "Round 3 — Engineering Manager & Agile Values",
            "duration": "45 mins",
            "summary": "Discussed TCP congestion control, TLB page faults, CI/CD immutable artifacts, Microservices boundaries, and blameless post-mortems.",
            "actualQuestions": [
              "Explain TCP Slow Start vs Congestion Avoidance",
              "How do you negotiate technical debt reduction inside an Agile client sprint?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium (Sliding Window, Shortest Path) in OA plus collaborative live Pair Programming & Debugging in restricted/plain editors with proactive test-case enumeration.",
          "**Core Subjects & System Design Depth:** Java multithreading (`wait()`/`notifyAll()` spurious-wakeup `while` guards, lambda variable capture), Java 8 Streams/SOLID, SQL `GROUP BY`/`HAVING`/Window queries, OS/CN fundamentals, and Agile CI/CD.",
          "**Real Round Eliminators & Traps:** Defensive or silent behavior during live Pair Programming, missing `while`-loop spurious-wakeup checks in Producer-Consumer debugging, or weak `GROUP BY`/`HAVING` SQL semantics.",
          "**Pre-Interview Preparation Checklist:** Rehearse debugging multi-threaded Java snippets (`wait`/`notifyAll`, `ConcurrentHashMap`) aloud as a pair programmer; drill SQL `GROUP BY`/`HAVING` + Window functions and CI/CD expand-contract migrations."
        ]
      },
      {
        "trackLabel": "On-Campus ASDE-1 Drive",
        "cycle": "2024–2025 Hiring Cycle",
        "driveType": "On-Campus",
        "difficulty": "Medium-Hard",
        "verdict": "Rejected in Final Loop",
        "overview": "Cleared HackerRank OA on `Programmer String` and Dijkstra, but fell short across Round 2 Pair Programming and Round 3 Managerial Debrief due to procedural Java code, `flatMap` confusion, `wait/notify` bugs, and shallow BCNF/rollback answers.",
        "rounds": [
          {
            "name": "Round 1 — HackerRank OA",
            "duration": "90 mins",
            "summary": "Solved `Programmer String` and Dijkstra cleanly within 60 minutes.",
            "actualQuestions": [
              "Programmer String anagram gap",
              "Dijkstra shortest path"
            ]
          },
          {
            "name": "Round 2 — Live Pair Programming: Java + SQL + Refactoring",
            "duration": "60 mins",
            "summary": "Wrote procedural nested loops instead of clean SOLID/Streams (`map` vs `flatMap` return-type errors without IDE autocomplete), and used `if` instead of `while` around `wait()` with `notify()` instead of `notifyAll()`.",
            "actualQuestions": [
              "Flatten nested order line items with Java 8 Streams and SOLID interfaces",
              "Implement and test `wait`/`notify` Producer-Consumer"
            ]
          },
          {
            "name": "Round 3 — Managerial Technical Debrief (Elimination)",
            "duration": "40 mins",
            "summary": "Could not articulate why 3NF differs from BCNF with a table example or explain Blue-Green vs Canary DB migration rollback safety.",
            "actualQuestions": [
              "Explain 3NF vs BCNF with an example",
              "How do you roll back a Microservices release safely if it includes a database schema migration?"
            ]
          }
        ],
        "takeaways": [
          "**DSA & Coding Depth Required:** LC Medium (`Programmer String`, Dijkstra) in OA, followed by zero-IDE / restricted-editor Pair Programming requiring fluent Java 8 Streams (`flatMap`, `groupingBy`) and SOLID refactoring.",
          "**Core Subjects & System Design Depth:** Java 8 functional pipelines, SOLID/Design Patterns, thread-safe `while`-guarded `wait`/`notifyAll`, DBMS 1NF–BCNF normalization + ACID, and Microservices Canary/expand-contract rollback patterns.",
          "**Real Round Eliminators & Traps:** Writing procedural scripts instead of modular SOLID/Streams during pairing, relying on IDE autocomplete for `flatMap` signatures, missing `while`/`notifyAll` edge cases, or vague BCNF/DB-rollback answers.",
          "**Pre-Interview Preparation Checklist:** Practice writing `flatMap` and `Collectors.groupingBy` pipelines in a plain editor without IDE assistance; prepare concrete 3NF vs BCNF schema examples and zero-downtime DB migration rollback plans."
        ]
      }
    ]
  }
};
