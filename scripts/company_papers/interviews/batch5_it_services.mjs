/**
 * Batch 5 Technical Interview Question Banks & Candidate Hiring Experiences
 * Companies: tcs, infosys, wipro, hcltech, capgemini, tech-mahindra, ltimindtree, hexaware, mphasis, persistent-systems, virtusa
 */

export const BATCH_5_INTERVIEWS = {
  tcs: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Run-Length String Compression with Case Sensitivity and Single-Pass In-Place Space Bounds',
        prompt:
          'Given a character buffer containing mixed-case ASCII letters such as "aaabbCCC", compress consecutive repeating characters into character followed by count (producing "a3b2C3"). Handle counts >= 10 (multi-digit counts), preserve case sensitivity ("a" != "A"), and modify the character array in-place using O(1) extra space when the input is mutable.',
        whyAsked:
          'TCS Prime and Digital panels frequently start with string compression because naive String concatenation creates O(N^2) heap churn and candidates often botch multi-digit count formatting or in-place write pointers.',
        answerHtml:
          '<p>Maintain separate read and write cursors on the mutable char array so compressed output never overwrites unread characters (since any run of length >= 2 shrinks or stays equal, and length 1 writes just 1 char if singletons omit <code>1</code>, or wait—note the spec: TCS variants either output <code>a3b2C3</code> with counts for all chars or omit <code>1</code>; clarify with the interviewer first).</p><ul><li><strong>Clarify Singleton Rule:</strong> If singletons keep <code>1</code> (e.g., <code>ab</code> -> <code>a1b1</code>), output length can double to <code>2N</code>, requiring a <code>StringBuilder</code> in Java or a pre-sized buffer. If singletons omit <code>1</code> (<code>a3b2c</code>), compressed length is strictly <code>&lt;= N</code> and in-place two-pointer compression works in <code>O(1)</code> space.</li><li><strong>Two-Pointer Pass (O(1) Space Variant):</strong> Advance <code>read</code> to find the end of the maximal contiguous run of <code>chars[read]</code>. Write <code>chars[write++] = currChar</code>. If <code>runLen &gt; 1</code>, convert <code>runLen</code> to decimal digits (or extract digits and reverse the digit slice) into <code>chars[write++]</code>.</li><li><strong>Complexity:</strong> <code>O(N)</code> time since each character is read once and written at most once; <code>O(1)</code> auxiliary space in-place (or <code>O(N)</code> with <code>StringBuilder</code> when <code>1</code> is appended).</li></ul><pre><code>int compress(char[] chars) {\n  int write = 0, read = 0;\n  while (read &lt; chars.length) {\n    char ch = chars[read];\n    int start = read;\n    while (read &lt; chars.length &amp;&amp; chars[read] == ch) read++;\n    chars[write++] = ch;\n    int count = read - start;\n    if (count &gt; 1) {\n      for (char d : String.valueOf(count).toCharArray()) chars[write++] = d;\n    }\n  }\n  return write;\n}</code></pre>',
        followUp:
          'How do you modify the algorithm if the input is a UTF-8 byte stream where multi-byte emojis or accented characters cannot be split mid-codepoint?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Array-Backed Circular Queue with Lock-Free Wraparound and Full-vs-Empty Disambiguation',
        prompt:
          'Implement a fixed-capacity Circular Queue supporting enqueue, dequeue, peekFront, and isFull in O(1) time without using built-in collection classes. Explain why a naive front == rear check cannot distinguish an empty queue from a full queue, and resolve it cleanly.',
        whyAsked:
          'Tests low-level index arithmetic, off-by-one boundary discipline, and whether the candidate understands ring buffers used in network drivers and producer-consumer pipelines.',
        answerHtml:
          '<p>When <code>front == rear</code> holds for both empty and completely full states in a size-<code>K</code> array, you have two classic disambiguation strategies.</p><ul><li><strong>Strategy A (Explicit Size Counter — Recommended):</strong> Maintain <code>int size = 0</code> alongside <code>front = 0</code> and <code>rear = -1</code> (or <code>rear = 0</code> as next write slot). <code>isEmpty()</code> checks <code>size == 0</code> and <code>isFull()</code> checks <code>size == capacity</code>. Wrap indices via <code>(idx + 1) % capacity</code>.</li><li><strong>Strategy B (Sentinel Slot):</strong> Allocate <code>capacity + 1</code> slots and sacrifice one slot so full is defined as <code>(rear + 1) % (capacity + 1) == front</code>.</li><li><strong>Power-of-Two Optimization:</strong> In high-throughput systems (LMAX Disruptor / ring buffers), sizing capacity as <code>2^k</code> replaces expensive modulo division with bitwise masking: <code>(idx + 1) &amp; (capacity - 1)</code>.</li><li><strong>Gotcha:</strong> Resetting pointers improperly after the last element is dequeued causes stale references to prevent garbage collection in Java unless the dequeued array slot is explicitly nulled out (<code>buf[front] = null</code>).</li></ul>',
        followUp:
          'How would you make this Circular Queue safe for a single producer thread and a single consumer thread without acquiring a heavy synchronized lock on every operation?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Validating AVL Balance and Recovering Corrupted Binary Search Tree Invariants',
        prompt:
          'Given the root of a binary tree, determine in a single bottom-up pass whether it satisfies both strict Binary Search Tree (BST) ordering and AVL height-balance (|height(left) - height(right)| <= 1 for every node). Then describe how you fix a BST where exactly two nodes were swapped by mistake.',
        whyAsked:
          'TCS Prime panels pair tree traversals with structural invariants to verify candidates do not write O(N^2) top-down height recalculations or miss subtree min/max bounds.',
        answerHtml:
          '<p>Top-down checking computes height repeatedly in <code>O(N^2)</code> worst-case time; a single post-order traversal validates both properties in <code>O(N)</code>.</p><ul><li><strong>Single-Pass BST + AVL Check:</strong> Each recursive call returns a tuple <code>(isValid, height, minVal, maxVal)</code>. A node is valid iff both subtrees are valid, <code>left.maxVal &lt; node.val &lt; right.minVal</code> (use <code>long</code> bounds to avoid <code>Integer.MIN_VALUE</code>/<code>MAX_VALUE</code> collisions), and <code>Math.abs(left.height - right.height) &lt;= 1</code>.</li><li><strong>Recovering Two Swapped Nodes in BST:</strong> Perform an in-order traversal tracking <code>prev</code>. Normally <code>prev.val &lt; curr.val</code>. An inversion occurs when <code>prev.val &gt; curr.val</code>:<ul><li>On the first inversion, record <code>first = prev</code> and <code>second = curr</code>.</li><li>On a second inversion (if swapped nodes are non-adjacent in sorted order), update <code>second = curr</code>.</li></ul>Swap the values of <code>first</code> and <code>second</code> at the end.</li><li><strong>Space Optimization:</strong> Using Morris In-Order Traversal reduces auxiliary stack space from <code>O(H)</code> to <code>O(1)</code> by temporarily threading right pointers of inorder predecessors.</li></ul>',
        followUp:
          'If an AVL tree receives a batch of insertions in sorted order, trace exactly when LL vs LR rotations trigger and why LR requires two pointer rotations.'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Longest Contiguous Subarray with Bounded Sum and Negative Numbers vs Positive-Only Windowing',
        prompt:
          'Given an integer array A of length N (up to 10^5) and target K, find the length of the longest contiguous subarray whose sum equals K. Analyze why the two-pointer sliding window succeeds when all elements are positive but fails as soon as negative numbers are allowed.',
        whyAsked:
          'Exposes candidates who blindly apply sliding window templates without proving monotonicity of the window invariant.',
        answerHtml:
          '<p>Sliding window requires monotonicity: expanding right must strictly increase (or non-decrease) the metric, and shrinking left must strictly decrease it. Negative elements break monotonicity because extending right can decrease the sum and shrinking left can increase it.</p><ul><li><strong>Positive / Non-Negative Case:</strong> Two pointers <code>left</code> and <code>right</code> track <code>windowSum</code>. While <code>windowSum &gt; K</code>, subtract <code>A[left++]</code>. Record <code>maxLen</code> whenever <code>windowSum == K</code>. Time <code>O(N)</code>, Space <code>O(1)</code>.</li><li><strong>General Integer Case (Positives, Zeros, Negatives):</strong> Use prefix sums with a HashMap <code>firstSeenIndex</code> mapping <code>prefixSum -&gt; earliest index</code> (seeded with <code>0 -&gt; -1</code>). At index <code>i</code> with cumulative sum <code>S</code>, check if <code>S - K</code> exists in the map; if so, candidate length is <code>i - firstSeenIndex.get(S - K)</code>.</li><li><strong>Crucial Invariant:</strong> Only insert <code>S</code> into the map via <code>putIfAbsent(S, i)</code> so the earliest index is preserved, maximizing subarray length when zero-sum segments exist.</li><li><strong>Complexity:</strong> <code>O(N)</code> expected time and <code>O(N)</code> space.</li></ul>',
        followUp:
          'How does the solution change if you instead need the longest contiguous subarray whose sum is at most K with negative numbers present?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Cycle Detection, Entry Node Proof, and Safe Removal in a Singly Linked List',
        prompt:
          'Detect whether a singly linked list contains a cycle using O(1) extra memory, locate the exact starting node of the cycle, and unlink the cycle cleanly. Prove mathematically why resetting slow to head after collision finds the cycle entry.',
        whyAsked:
          'A staple verification question in TCS Digital/Prime interviews to separate rote memorization of Floyd\'s tortoise-and-hare code from genuine mathematical understanding.',
        answerHtml:
          '<p>Use Floyd\'s two-pointer cycle detection (<code>slow</code> moves 1 step, <code>fast</code> moves 2 steps).</p><ul><li><strong>Mathematical Proof:</strong> Let <code>L</code> be the distance from <code>head</code> to cycle start, <code>C</code> be the cycle length, and <code>d</code> be the distance from cycle start to the meeting point. When they meet: <code>dist(fast) = 2 * dist(slow)</code>, so <code>L + k1*C + d = 2*(L + k2*C + d)</code>, which simplifies to <code>L + d = (k1 - 2*k2) * C</code>, meaning <code>L ≡ -d (mod C)</code>. Advancing one pointer from <code>head</code> by <code>L</code> steps moves the pointer at the meeting spot by <code>L</code> steps into <code>d + L ≡ 0 (mod C)</code>—landing both simultaneously at the cycle entry.</li><li><strong>Clean Removal:</strong> Once <code>entry</code> is identified, keep one pointer at <code>entry</code> and walk around the cycle until <code>curr.next == entry</code>, then set <code>curr.next = null</code>.</li><li><strong>Edge Case:</strong> If the cycle starts at <code>head</code> itself (<code>L == 0</code>), do not skip checking <code>tail.next == head</code>; walking around the cycle from <code>entry</code> handles <code>L == 0</code> cleanly without special casing.</li></ul>',
        followUp:
          'What happens if fast advances 3 steps per iteration instead of 2? Could fast jump over slow indefinitely without colliding?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Java Autoboxing Traps, Integer Cache Boundaries, and Static Binding vs Dynamic Dispatch',
        prompt:
          'Explain why Integer a = 127; Integer b = 127; (a == b) evaluates to true while Integer c = 128; Integer d = 128; (c == d) evaluates to false in standard JVMs. In the same vein, predict what happens when a subclass defines a static method with the same signature as a superclass static method and both are invoked via a Parent reference holding a Child instance.',
        whyAsked:
          'TCS Prime interviewers probe subtle Java runtime traps to gauge whether candidates have debugged real heap allocation and polymorphism bugs.',
        answerHtml:
          '<p>Both behaviors stem from how the JVM handles object identity caching and compile-time vs runtime method resolution.</p><ul><li><strong>Integer Cache (-128 to 127):</strong> Autoboxing calls <code>Integer.valueOf(int)</code>, which caches boxed instances for <code>[-128, 127]</code> per JLS 5.1.7 (upper bound tunable via <code>-XX:AutoBoxCacheMax</code>). Thus <code>127</code> returns the same pooled reference, whereas <code>128</code> allocates two distinct heap objects, making reference equality <code>==</code> false. Always use <code>.equals()</code> or unbox before comparison.</li><li><strong>Unboxing NullPointerException &amp; Heap Churn:</strong> Mixing <code>Long</code> objects inside hot loops (<code>Long sum = 0L; sum += i;</code>) creates millions of temporary boxed objects and triggers NPE if an unboxed reference is <code>null</code>.</li><li><strong>Static Method Hiding vs Overriding:</strong> <code>static</code> methods belong to the class, not the object instance, and are resolved via <code>invokestatic</code> using the compile-time declared type of the reference (<strong>static binding</strong>). Calling <code>parentRef.staticFn()</code> invokes <code>Parent.staticFn()</code> even if <code>parentRef</code> points to a <code>Child</code> object—the child hides rather than overrides the method.</li></ul>',
        followUp:
          'How are private and final instance methods dispatched in JVM bytecode (`invokespecial` vs `invokevirtual`), and can the JIT still inline virtual calls?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Hard',
        title: 'HashMap Resize Loops vs ConcurrentHashMap Segment/CAS Mechanics Under Multi-Threaded Load',
        prompt:
          'Compare HashMap, Collections.synchronizedMap(), and ConcurrentHashMap under high read/write concurrency. Explain what failed inside Java 7 HashMap during concurrent resizing, how Java 8 HashMap mitigates hash-flooding DoS attacks, and how ConcurrentHashMap achieves thread safety in Java 8+.',
        whyAsked:
          'Tests deep Java Collections mastery and production debugging awareness—frequently asked in TCS Prime & Digital technical panels.',
        answerHtml:
          '<p><code>HashMap</code> provides zero thread safety; using it across threads without external synchronization leads to lost updates, visibility staleness, or CPU-pegging corruption.</p><ul><li><strong>Java 7 Infinite Loop Bug:</strong> During concurrent <code>resize()</code>, Java 7 prepended entries into new buckets, reversing linked-list order. Two threads interleaving pointer updates created a circular linked list inside a bucket, causing subsequent <code>get()</code> calls to spin at 100% CPU forever. Java 8 preserves insertion order during resize, preventing the cycle, though data corruption/races still occur.</li><li><strong>Treeification (Java 8+):</strong> When a single bucket exceeds <code>TREEIFY_THRESHOLD = 8</code> (and table capacity &gt;= <code>MIN_TREEIFY_CAPACITY = 64</code>), the linked list converts to a balanced Red-Black Tree, bounding worst-case lookup from <code>O(N)</code> to <code>O(log N)</code> against hash collisions.</li><li><strong>ConcurrentHashMap Architecture (Java 8+):</strong> Drops Java 7 fixed <code>Segment</code> locks in favor of CAS (<code>Compare-And-Swap</code>) on empty bucket heads (via <code>Unsafe</code>/<code>VarHandle</code>) and fine-grained <code>synchronized</code> locking only on the head node of a non-empty bucket during writes. Reads are lock-free via <code>volatile</code> table and node value/next references.</li><li><strong>Null Constraints:</strong> <code>ConcurrentHashMap</code> forbids <code>null</code> keys and values because <code>get(k) == null</code> would be ambiguous between key-absent and value-null in concurrent <code>containsKey</code> races.</li></ul>',
        followUp:
          'Why is `map.putIfAbsent` or `computeIfAbsent` preferred over checking `containsKey` followed by `put` on a ConcurrentHashMap, and what happens if `computeIfAbsent` mutates another key in the same map?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Comparable vs Comparator Contracts, TimSort Stability, and JDBC Connection Pooling Lifecycle',
        prompt:
          'Contrast Comparable and Comparator in Java when sorting multi-attribute domain records, highlighting the transitivity and equals-consistency pitfalls. Then trace the full lifecycle of a JDBC query and explain why creating raw DriverManager connections per HTTP request crashes production services.',
        whyAsked:
          'Connects core Java API contracts with real backend persistence bottlenecks encountered in TCS enterprise Java/Spring engagements.',
        answerHtml:
          '<p><strong>Comparable vs Comparator:</strong></p><ul><li><code>Comparable&lt;T&gt;</code> defines the single natural ordering inside the entity via <code>compareTo(T o)</code>. <code>Comparator&lt;T&gt;</code> decouples external/multi-criteria sort strategies (<code>Comparator.comparing(Emp::dept).thenComparingInt(Emp::salary)</code>).</li><li><strong>Contract Trap:</strong> Violating anti-symmetry or transitivity causes Java <code>TimSort</code> to throw <code>IllegalArgumentException: Comparison method violates its general contract</code>. Also avoid subtraction <code>a.id - b.id</code> due to overflow; use <code>Integer.compare</code>.</li></ul><p><strong>JDBC Lifecycle &amp; Connection Pooling:</strong></p><ul><li>Raw JDBC involves: load driver -> TCP + TLS handshake + DB auth (<code>DriverManager.getConnection</code>) -> <code>PreparedStatement</code> (precompiled parameterized execution plan preventing SQL injection) -> <code>ResultSet</code> cursor fetch -> explicit <code>close()</code> in try-with-resources to avoid socket/cursor leaks.</li><li>TCP + DB session setup takes tens of milliseconds and exhausts DB <code>max_connections</code> under load. A pool (e.g., HikariCP) pre-warms persistent connections, leases them in microseconds, validates liveness, and resets session state upon <code>close()</code> return.</li></ul>',
        followUp:
          'If a HikariCP pool has maximumPoolSize=10 and 200 concurrent Tomcat threads wait for a connection while each query takes 50ms, how do you size the pool and set connectionTimeout?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'DELETE vs TRUNCATE vs DROP, WHERE vs HAVING, and Normalization Tradeoffs (1NF to BCNF)',
        prompt:
          'Explain the transaction log, locking, auto-increment reset, and trigger behavior differences among DELETE, TRUNCATE, and DROP. Contrast WHERE vs HAVING in query execution order, and give a concrete schema example that satisfies 3NF yet violates BCNF.',
        whyAsked:
          'Core RDBMS fluency is heavily tested in TCS Prime/Digital unified TR+MR panels, especially around execution order and schema anomalies.',
        answerHtml:
          '<p><strong>DELETE vs TRUNCATE vs DROP:</strong></p><ul><li><code>DELETE</code> (DML): Row-by-row removal supporting <code>WHERE</code>, fires <code>ON DELETE</code> triggers, acquires row locks, writes full undo/redo logs per row, rollbackable, preserves identity counter.</li><li><code>TRUNCATE</code> (DDL): Deallocates entire data pages in <code>O(1)</code> metadata/extent operations, acquires table-level schema lock, bypasses row delete triggers, resets identity seed, cannot take <code>WHERE</code> (only rollbackable inside explicit transactions in engines like PostgreSQL/SQL Server, auto-commits in MySQL/Oracle).</li><li><code>DROP</code> (DDL): Destroys table data, schema definition, indexes, grants, and triggers permanently.</li></ul><p><strong>SQL Logical Execution Order:</strong> <code>FROM/JOIN -&gt; WHERE -&gt; GROUP BY -&gt; HAVING -&gt; SELECT -&gt; DISTINCT -&gt; ORDER BY -&gt; LIMIT</code>. Hence <code>WHERE</code> filters raw rows before aggregation (and can use B-Tree indexes), whereas <code>HAVING</code> filters post-aggregation groups.</p><p><strong>3NF vs BCNF Example:</strong> Suppose <code>CourseEnroll(Student, Course, Instructor)</code> where each instructor teaches only one course (<code>Instructor -&gt; Course</code>), and <code>(Student, Course) -&gt; Instructor</code>. All non-prime attributes are trivial or prime, so it passes 3NF, yet <code>Instructor -&gt; Course</code> has a non-superkey determinant, violating BCNF and causing an anomaly when an instructor is assigned before any student enrolls.</p>',
        followUp:
          'When would you intentionally denormalize a BCNF schema back to 2NF/1NF, and how do materialized views or triggers mitigate update anomalies?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'B-Tree Indexes, Views, and Trigger Pitfalls in High-Write Transactional Tables',
        prompt:
          'When you execute CREATE INDEX on a 50-million-row table, what physical data structure is built and why do excessive indexes degrade INSERT/UPDATE throughput? Explain the difference between a standard VIEW and a Materialized View, and when database triggers become an anti-pattern.',
        whyAsked:
          'Checks whether the candidate understands storage-engine costs behind declarative SQL features rather than treating indexes and triggers as free magic.',
        answerHtml:
          '<p><strong>B+Tree Indexes:</strong> RDBMS engines build balanced B+Trees keeping leaf nodes doubly linked for fast range scans (<code>BETWEEN</code>, <code>&gt;</code>, <code>ORDER BY</code>). Every <code>INSERT</code>, <code>DELETE</code>, or indexed-column <code>UPDATE</code> must update not just the heap/clustered table but every secondary index tree, generating extra random I/O, page splits, and write-ahead log (WAL) amplification.</p><ul><li><strong>Standard View vs Materialized View:</strong> A standard <code>CREATE VIEW</code> stores only the SQL query definition (virtual table; expands at runtime; zero extra disk storage; always fresh). A Materialized View persists the computed result set physically on disk and must be refreshed on commit or schedule—ideal for expensive analytical aggregations.</li><li><strong>Trigger Pitfalls:</strong> Triggers execute invisibly inside the caller\'s transaction, hiding side effects from application code, lengthening lock hold times, causing cascading/mutating-table errors, and making unit testing and debugging painful compared to explicit service-layer orchestration or transactional outbox patterns.</li></ul>',
        followUp:
          'Why can a query filtering on a non-leading column of a composite index (a, b, c) fail to use the index, and when can an index skip scan still rescue it?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Capstone Cross-Examination: Stateless JWT AuthN/AuthZ, Token Revocation, and REST vs XML/JSON',
        prompt:
          'In your capstone project, you used JWT for authentication and REST APIs returning JSON. Walk through how signature verification prevents tampering without a DB call, how you handle immediate logout/token revocation in a "stateless" JWT system, and why JSON replaced XML in modern REST microservices.',
        whyAsked:
          'TCS Prime interviewers aggressively cross-examine resume projects on security gaps—especially candidates who paste JWT tutorials without knowing how revocation or XSS/CSRF work.',
        answerHtml:
          '<p>A JWT consists of <code>Base64Url(Header).Base64Url(Payload).Signature</code> signed with HMAC-SHA256 or RS256. The server validates the cryptographic signature and <code>exp</code>/<code>iss</code>/<code>aud</code> claims locally without hitting a session DB, confirming <strong>AuthN</strong> (who you are) while role/scope claims drive <strong>AuthZ</strong> (RBAC/ABAC checks per endpoint).</p><ul><li><strong>Immediate Revocation Strategies:</strong> Because pure JWTs remain valid until <code>exp</code>, production systems pair short-lived Access Tokens (5–15 min) with long-lived Refresh Tokens stored in HttpOnly Secure cookies (backed by a DB/Redis allowlist). For instant forced logout before Access Token expiry, maintain a compact Redis denylist keyed by <code>jti</code> (JWT ID) with TTL equal to remaining token lifetime.</li><li><strong>JSON vs XML:</strong> JSON maps natively to JavaScript/application objects without heavy DOM/SAX parsing or XSD schema overhead, yields ~30–50% smaller payloads over wire, and avoids XML External Entity (XXE) injection vulnerabilities—though XML persists in legacy SOAP/banking (ISO 20022) integrations where strict XSD contracts are mandated.</li></ul>',
        followUp:
          'Where should the frontend store the JWT (localStorage vs HttpOnly cookie), and how does that choice alter your XSS vs CSRF threat model?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Navigating Scope Creep, Tight Production Deadlines, and Rotational Shift / Relocation Constraints',
        prompt:
          'In the unified MR+HR panel, suppose a client requests an unscheduled feature two days before UAT freeze while your team is already facing unresolved integration bugs, and separately asks whether you are comfortable working in night shifts or relocating to any TCS delivery center on short notice.',
        whyAsked:
          'TCS evaluates Managerial Round (MR) ownership—structured trade-off communication rather than blind "yes-man" agreement—alongside genuine adaptability for global delivery models.',
        answerHtml:
          '<p>Handle technical scope conflicts with data and risk transparency, not heroism or abrupt refusal.</p><ul><li><strong>Handling Scope Creep:</strong> Acknowledge the business goal first, then quantify engineering impact (regression test surface, schema changes, risk to UAT stability). Propose two concrete options to the tech lead/PM: (1) ship the tested baseline on time and fast-follow the new feature in Sprint +1, or (2) absorb the feature by explicitly descoping a lower-priority item and extending QA buffer.</li><li><strong>Production Debugging Mindset:</strong> Prioritize fixing existing P1 integration blockers over adding unverified code right before freeze.</li><li><strong>Delivery Flexibility (MR/HR Alignment):</strong> Demonstrate realistic readiness for global client time zones (US/EU overlap shifts), cross-location staffing, and continuous upskilling across domains rather than rigid stack attachment, while framing personal constraints honestly if applicable.</li></ul>',
        followUp:
          'Describe a time a teammate missed a deliverable right before a demo—how did you redistribute work without escalating blame?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus TCS NQT — Prime Track (Java Full-Stack & Concurrency Focus)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Cleared TCS NQT Integrated Test (Foundation + Advanced Quant/LR + 2 Advanced Coding problems solving 1 full and 1 partial with edge cases). Shortlisted directly for the Prime panel (9 LPA band), which ran a unified 50-minute TR+MR+HR interview led by a Principal Architect and Delivery Manager.',
        rounds: [
          {
            name: 'TCS NQT Integrated Online Assessment',
            duration: '190 mins',
            summary:
              'Strict non-revisitable section timers in Foundation (Numerical, Verbal, Reasoning) followed by Advanced Quant/Reasoning and 2 coding questions in 90 minutes.',
            actualQuestions: [
              'Count distinct subarrays whose product is strictly less than K using sliding window with overflow guards.',
              'Compress mixed-case run-length encoded sensor strings and decode nested multiplier brackets.'
            ]
          },
          {
            name: 'Unified TR + MR Technical Deep-Dive',
            duration: '35 mins',
            summary:
              'Two technical panelists bypassed basic syntax and immediately grilled Java memory internals, HashMap concurrency, SQL execution plans, and the candidate\'s Spring Boot capstone.',
            actualQuestions: [
              'Why does ConcurrentHashMap disallow null keys while HashMap permits one null key? Explain Java 8 bucket synchronization.',
              'Write SQL to detect duplicate user emails and delete older duplicate rows keeping only the lowest primary key.',
              'Given an AVL-balanced BST where two nodes were swapped, identify and repair them in O(1) extra space.',
              'Cross-exam on capstone JWT authentication: how do you invalidate a stolen token before expiration?'
            ]
          },
          {
            name: 'Managerial & HR Alignment Segment',
            duration: '15 mins',
            summary:
              'Evaluated decision-making under UAT pressure, willingness to learn mainframe/cloud modernization stacks, and relocation readiness.',
            actualQuestions: [
              'Your microservice latency spikes 4x only in staging under load—walk through your root-cause checklist.',
              'Are you open to UK/US overlap shifts and relocating to Chennai, Pune, or Bengaluru?'
            ]
          }
        ],
        takeaways: [
          'Prime panels expect production reasoning on your resume projects—be ready to defend HikariCP pool sizes, JWT revocation, and DB indexes.',
          'Practice solving both NQT Advanced Coding questions cleanly; clearing all public plus hidden corner cases (empty input, negative numbers, overflow) separates Prime from Digital shortlists.',
          'Prepare Java 8 internals (Integer cache, ConcurrentHashMap, TimSort comparator contracts) rather than textbook OOP definitions.'
        ]
      },
      {
        trackLabel: 'On-Campus TCS NQT — Digital Track (DSA + SQL + Project Cross-Exam)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Solved 1.5 coding problems in NQT Advanced Coding (100% on string/array sliding window, 7/12 test cases on graph traversal) and received a Digital interview call. Panel focused heavily on clean C++/Java coding on paper, SQL joins/normalization, and OOP fundamentals.',
        rounds: [
          {
            name: 'TCS NQT Cognitive + Advanced Coding',
            duration: '190 mins',
            summary:
              'Time management in Advanced Quant proved tight; solved Easy-Medium string array problem cleanly and passed basic cases on BFS grid shortest path.',
            actualQuestions: [
              'Rotate a matrix 90 degrees clockwise in-place and print spiral boundary order.',
              'Shortest path in an unweighted grid with obstacles (BFS).'
            ]
          },
          {
            name: 'Digital Panel — Technical + Managerial',
            duration: '35 mins',
            summary:
              'Friendly yet thorough check on Linked List cycles, Circular Queue design, SQL aggregation differences, and REST API error codes.',
            actualQuestions: [
              'Implement a Circular Queue using arrays and explain how you distinguish full from empty.',
              'Explain Floyd\'s cycle detection proof and remove the loop without extra memory.',
              'Difference between DELETE, TRUNCATE, and DROP with rollback behavior; WHERE vs HAVING execution order.',
              'Explain 401 vs 403 HTTP status codes and how you handled validation errors in your React + Node project.'
            ]
          },
          {
            name: 'HR Verification Segment',
            duration: '10 mins',
            summary:
              'Verified academic gap explanations, service agreement terms, and location flexibility.',
            actualQuestions: [
              'Why is there a dip in your 4th-semester CGPA and how did you recover?',
              'Confirm willingness for background verification, service bond, and pan-India posting.'
            ]
          }
        ],
        takeaways: [
          'Even if you target Digital, write clean modular code with boundary checks—dry-running edge cases on paper earns strong TR scores.',
          'Never guess on SQL DDL vs DML rollback semantics; state engine-specific behavior clearly.',
          'Keep a crisp 90-second architecture pitch for your main capstone project covering frontend, backend API, and DB schema.'
        ]
      },
      {
        trackLabel: 'Off-Campus NQT Priority Drive — Prime Downgrade to Digital Offer',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Waitlisted -> Offer',
        overview:
          'Candidate scored in the top NQT bracket and entered a Prime-tier panel, struggled on multi-threaded concurrency and 3NF vs BCNF normalization probes, and was downgraded from Prime to a Digital offer after strong DSA and HR composure.',
        rounds: [
          {
            name: 'TCS NQT National Qualifier',
            duration: '190 mins',
            summary:
              'Cleared all test cases on string compression and dynamic programming coin change variant.',
            actualQuestions: [
              'Run-length compression preserving case and handling multi-digit frequencies.',
              'Minimum coins to reach target sum with constrained denominations.'
            ]
          },
          {
            name: 'High-Bar Prime Technical Evaluation',
            duration: '45 mins',
            summary:
              'Panelist pushed hard on multi-threading, JVM internals, and database normalization edge cases beyond surface definitions.',
            actualQuestions: [
              'Explain why static methods cannot be overridden in Java and predict output on an inheritance snippet.',
              'Give a concrete table that is in 3NF but fails BCNF and show the insertion anomaly.',
              'How would you prevent two threads from double-spending a wallet balance in JDBC? (Candidate missed SELECT FOR UPDATE / optimistic locking versioning).'
            ]
          },
          {
            name: 'MR / HR Final Calibration',
            duration: '15 mins',
            summary:
              'Assessed willingness to accept a Digital band if Prime bar was narrowly missed and tested adaptability under ambiguous client requirements.',
            actualQuestions: [
              'If assigned to a legacy Java 8 banking migration rather than AI/ML, how will you ramp up in the first 60 days?',
              'Describe a conflict during your hackathon/capstone and how you resolved it.'
            ]
          }
        ],
        takeaways: [
          'TCS Prime panels routinely probe concurrency (pessimistic vs optimistic DB locking, ConcurrentHashMap) and BCNF anomalies.',
          'Admitting knowledge gaps honestly instead of bluffing often preserves a Digital offer instead of an outright rejection.',
          'Every project claim on your resume (especially microservices or Docker) is fair game for deep architectural questioning.'
        ]
      }
    ]
  },

  infosys: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Minimum Cost Subset Whose LCM Equals Target Array LCM via Prime-Factor Bitmask DP',
        prompt:
          'You are given an array A of N positive integers (N <= 10^5, A[i] <= 10^6) with associated selection costs C[i] (or unit cost). Find the minimum total cost (or size) of a non-empty subset of A whose Least Common Multiple (LCM) equals the LCM of the entire array A.',
        whyAsked:
          'Classic Infosys Specialist Programmer (SP) / HackWithInfy Hard problem combining number theory, prime-exponent saturation, and bitmask DP.',
        answerHtml:
          '<p>Do not track the raw LCM value—it overflows 64-bit integers rapidly. Instead, decompose the target into prime-power requirements.</p><ul><li><strong>Prime Factorization Setup:</strong> Precompute Smallest Prime Factor (SPF) up to <code>10^6</code> via Sieve of Eratosthenes in <code>O(M log log M)</code>. Factorize each <code>A[i]</code> to determine the maximum exponent <code>maxExp[p]</code> of every prime <code>p</code> across the entire array.</li><li><strong>Key Reduction:</strong> A subset achieves the global LCM iff for every prime <code>p</code> present in the global LCM, at least one chosen element attains the exact peak power <code>p^maxExp[p]</code>. Note that any number <code>&lt;= 10^6</code> has at most <code>7</code> distinct prime factors (<code>2*3*5*7*11*13*17*19 &gt; 10^6</code>), though across the whole array there may be more distinct primes—compress each element to the bitmask of <em>which</em> global primes it saturates, or group elements by the subset of critical prime powers they achieve!</li><li><strong>Bitmask DP Optimization:</strong> Wait—if global LCM has <code>K</code> distinct primes, <code>K</code> can exceed 20! However, notice only primes where a single element achieves the peak exponent matter, and if distinct elements contribute masks, greedy/set-cover heuristics fail; in HackWithInfy SP constraints either <code>A[i] &lt;= 60/100</code> (at most 17–25 primes, <code>dp[mask]</code>) or <code>N</code> is small so at most <code>7</code> primes per candidate matter if we reduce against a single element, OR compress identical masks keeping only the minimum cost element per mask, plus SOS DP / meet-in-the-middle when primes &lt;= 20.</li><li><strong>State Transition:</strong> For <code>K &lt;= 20</code>, <code>dp[mask | elemMask] = min(dp[mask | elemMask], dp[mask] + cost)</code>. Time: <code>O(uniqueMasks * 2^K)</code>.</li></ul>',
        followUp:
          'How do you compress the mask space when an array has 10^5 elements and 100 distinct primes, yet you must guarantee exact optimality?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Shortest Path on a Directional Weighted Ship Grid with Teleportation / Turn Rules',
        prompt:
          'An R x C maritime grid (R, C <= 1000) contains water cells, island obstacles, and directional currents (U, D, L, R). Moving with a cell\'s arrow costs 0 fuel; overriding the current to move in any of the other 3 cardinal directions costs 1 fuel. Find the minimum fuel needed to navigate a ship from (0,0) to (R-1, C-1).',
        whyAsked:
          'Infosys SP OA and Wingspan coding filters heavily test 0-1 BFS and Dijkstra variants disguised as grid/ship routing problems.',
        answerHtml:
          '<p>Standard BFS fails because edges have weights <code>0</code> and <code>1</code>; standard Dijkstra works in <code>O(RC log(RC))</code>, but <strong>0-1 BFS with a Deque</strong> solves it in strictly linear <code>O(RC)</code> time.</p><ul><li><strong>0-1 BFS Invariant:</strong> Initialize <code>dist[r][c] = INF</code>, <code>dist[0][0] = 0</code>, and push <code>(0, 0)</code> into a double-ended queue (<code>ArrayDeque</code>).</li><li><strong>Transition:</strong> Pop <code>(r, c)</code> from the front. For each of the 4 neighbors <code>(nr, nc)</code>: let <code>w = (dir == grid[r][c]) ? 0 : 1</code>. If <code>dist[r][c] + w &lt; dist[nr][nc]</code>, update <code>dist[nr][nc]</code>. Push to <strong>front</strong> if <code>w == 0</code>, or push to <strong>back</strong> if <code>w == 1</code>.</li><li><strong>Correctness:</strong> Because weights are only 0 and 1, the deque always maintains non-decreasing distance order (at most two distinct distance levels <code>d</code> and <code>d + 1</code> inside the deque at any moment).</li><li><strong>Complexity:</strong> <code>O(R * C)</code> time and space—crucial to avoid TLE on <code>1000 x 1000</code> grids under tight Infosys time limits.</li></ul>',
        followUp:
          'What if turning 90 degrees costs 1 unit and reversing 180 degrees costs 2 units? Does 0-1 BFS still apply, or do you need Dial\'s algorithm / Dijkstra over state `(r, c, facingDir)`?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Next Lexicographical Permutation Strictly Greater Than N Under Digit Multiset Constraints',
        prompt:
          'Given a numeric string N of up to 10^5 digits, find the smallest permutation of its digits that is strictly greater than N (without adding or removing digits). If no such permutation exists, return -1. Then extend the solution to handle the case where you may rearrange digits of X to be strictly greater than a separate target string Y of equal length.',
        whyAsked:
          'Tests greedy suffix-pivot reasoning, handling duplicate digits cleanly, and generalizing from single-string next_permutation to two-string digit matching.',
        answerHtml:
          '<p><strong>Part 1 (Single String Next Permutation):</strong></p><ul><li>Scan right-to-left to find the first pivot index <code>i</code> where <code>digits[i] &lt; digits[i + 1]</code>. If none exists, digits are non-increasing and <code>-1</code> is returned.</li><li>Scan right-to-left from the end to find the smallest digit <code>digits[j] &gt; digits[i]</code> (strictly greater ensures progress even with duplicates). Swap <code>digits[i]</code> and <code>digits[j]</code>.</li><li>Reverse suffix <code>digits[i+1 .. n-1]</code> (which was descending, so reversing makes it ascending) in <code>O(N)</code> time and <code>O(1)</code> space.</li></ul><p><strong>Part 2 (Smallest Permutation of X &gt; Y):</strong></p><ul><li>Maintain a 10-element frequency table <code>freq[0..9]</code> of <code>X</code>. Use prefix matching with backtracking/greedy verification: at position <code>k</code>, try matching <code>Y[k]</code> if <code>freq[Y[k]] &gt; 0</code> <em>and</em> the remaining digits can form a suffix strictly greater than <code>Y[k+1..]</code> (checkable in <code>O(1)</code> by placing remaining digits in descending order and comparing lexicographically!).</li><li>If matching <code>Y[k]</code> fails (or at the divergence point), pick the smallest available digit <code>d &gt; Y[k]</code>, place it, and append all remaining digits in ascending order. Total time: <code>O(10 * N) = O(N)</code>.</li></ul>',
        followUp:
          'What if X and Y can have different lengths, or leading zeros are forbidden in the resulting number?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Multi-Source BFS Propagation and All-Pairs Shortest Paths (Floyd-Warshall vs Johnson)',
        prompt:
          'In a weighted network of N <= 400 servers, compute shortest paths between all pairs of nodes when negative edge weights exist (no negative cycles), and also handle dynamic query batches where some nodes act as simultaneous infection sources spreading at 1 hop/sec.',
        whyAsked:
          'Infosys SP interviews expect crisp selection between Multi-Source BFS, Dijkstra, Bellman-Ford, and Floyd-Warshall based on N, M, and edge weight signs.',
        answerHtml:
          '<p><strong>All-Pairs with Negative Weights (N &lt;= 400):</strong></p><ul><li>Run <strong>Floyd-Warshall</strong> in <code>O(N^3)</code> time (<code>6.4 * 10^7</code> simple operations, well within 1 second in C++/Java) and <code>O(N^2)</code> space: <code>dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])</code>. Check diagonal <code>dist[i][i] &lt; 0</code> afterward to detect negative cycles.</li><li>For sparse graphs with larger <code>N</code> and negative edges, use <strong>Johnson\'s Algorithm</strong>: add virtual source <code>S</code> with 0-weight edges, run Bellman-Ford once to compute potentials <code>h[v]</code>, reweight edges <code>w\'(u,v) = w(u,v) + h[u] - h[v] &gt;= 0</code>, and run Dijkstra from each vertex in <code>O(N * M log N)</code>.</li></ul><p><strong>Multi-Source BFS:</strong> Enqueue all initial sources simultaneously at distance <code>0</code> before starting the BFS loop. Do not run separate BFS per source (<code>O(K * (V + E))</code>) when a single seeded queue solves it in <code>O(V + E)</code>.</p>',
        followUp:
          'In Floyd-Warshall, why must the intermediate pivot loop `k` strictly be the outermost loop rather than innermost?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Sliding Window Maximum & Next Greater Element via Monotonic Deque/Stack',
        prompt:
          'Given an array of N = 10^5 latency readings and window width K, compute both the maximum latency in every sliding window of size K and, for every reading i, the distance to the next strictly higher spike on its right.',
        whyAsked:
          'Tests amortized O(N) monotonic data structures—regularly asked in Infosys SP live coding and Wingspan onsite filters.',
        answerHtml:
          '<p>Both problems drop from <code>O(N log K)</code> or <code>O(N^2)</code> down to <code>O(N)</code> using monotonic structures storing <em>indices</em>.</p><ul><li><strong>Sliding Window Maximum (Monotonic Decreasing Deque):</strong> Maintain indices in the deque such that their values are strictly decreasing from front to back. At index <code>i</code>:<ol><li>Pop from front if <code>dq.peekFirst() &lt;= i - K</code> (expired out of window).</li><li>Pop from back while <code>A[dq.peekLast()] &lt;= A[i]</code> (dominated forever because <code>A[i]</code> is both larger and expires later).</li><li>Push <code>i</code> to back; once <code>i &gt;= K - 1</code>, answer is <code>A[dq.peekFirst()]</code>.</li></ol></li><li><strong>Next Strictly Greater Distance (Monotonic Decreasing Stack):</strong> Maintain stack of unresolved indices. When <code>A[i] &gt; A[stack.peek()]</code>, pop <code>idx</code> and set <code>ans[idx] = i - idx</code>.</li><li><strong>Amortized Proof:</strong> Every index enters and leaves the deque/stack at most once, guaranteeing <code>O(N)</code> total work.</li></ul>',
        followUp:
          'How do you combine monotonic stacks to compute the sum of minimums of all subarrays of A modulo 10^9 + 7 without double-counting duplicate elements?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Hard',
        title: 'Bitmask DP for Travelling Salesperson / Hamiltonian Assignment on Small State Spaces',
        prompt:
          'A field engineer must visit N <= 16 client sites starting from HQ (node 0), where traveling between sites has asymmetric costs cost[u][v] and certain sites have prerequisite sites that must be visited earlier. Find the minimum total travel cost to visit all sites and return to HQ.',
        whyAsked:
          'Directly mirrors Infosys Wingspan 30–40 minute onsite DP/Graph coding checkpoints for SP/DSE conversions.',
        answerHtml:
          '<p>Standard TSP Bitmask DP extends naturally to precedence constraints using bitmask prerequisites <code>prereqMask[v]</code>.</p><ul><li><strong>State Definition:</strong> <code>dp[mask][u]</code> = minimum cost to visit the set of nodes represented by <code>mask</code> (including bit 0 and bit <code>u</code>) ending at node <code>u</code>.</li><li><strong>Initialization:</strong> <code>dp[1][0] = 0</code>, all others <code>INF</code>.</li><li><strong>Transition:</strong> For each reachable state <code>(mask, u)</code> and each unvisited node <code>v</code> where <code>(mask &amp; (1 &lt;&lt; v)) == 0</code>: verify prerequisite satisfaction via <code>(mask &amp; prereqMask[v]) == prereqMask[v]</code>. Only if satisfied, update <code>dp[mask | (1 &lt;&lt; v)][v] = min(..., dp[mask][u] + cost[u][v])</code>.</li><li><strong>Final Answer:</strong> Minimum over all <code>u</code> of <code>dp[(1 &lt;&lt; N) - 1][u] + cost[u][0]</code>.</li><li><strong>Complexity:</strong> <code>O(N^2 * 2^N)</code> time and <code>O(N * 2^N)</code> space (~<code>16^2 * 65536 ≈ 1.67 * 10^7</code> operations).</li></ul>',
        followUp:
          'What if the graph is sparse or not complete, requiring shortest paths between sites before running DP, and how do you reconstruct the exact tour path?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Nth Highest Distinct Salary Handling Ties, Fewer Than N Ranks, and NULL Safety',
        prompt:
          'Write a single SQL query (and a parameterized stored function or query without window functions for older engines) to return the Nth highest distinct salary from an Employee table. Ensure it returns NULL when fewer than N distinct salaries exist, and explain why OFFSET N-1 without DISTINCT breaks on ties.',
        whyAsked:
          'Almost universal in Infosys SP/DSE technical rounds—interviewers specifically check tie handling and empty-result behavior.',
        answerHtml:
          '<p>Using <code>ORDER BY salary DESC LIMIT 1 OFFSET N-1</code> fails whenever duplicate top salaries exist (two top earners would cause the same value to appear at rank 1 and rank 2).</p><ul><li><strong>Window Function Approach (SQL Standard / Postgres / MySQL 8+):</strong><pre><code>SELECT MAX(salary) AS nth_salary\nFROM (\n  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\n  FROM Employee\n) t\nWHERE rnk = :N;</code></pre>Using outer <code>MAX(salary)</code> guarantees a single <code>NULL</code> row instead of 0 rows if <code>N</code> exceeds the number of distinct salaries.</li><li><strong>Correlated Subquery Approach (No Window Functions):</strong><pre><code>SELECT DISTINCT e1.salary\nFROM Employee e1\nWHERE :N - 1 = (\n  SELECT COUNT(DISTINCT e2.salary)\n  FROM Employee e2\n  WHERE e2.salary &gt; e1.salary\n);</code></pre></li><li><strong>ROW_NUMBER vs RANK vs DENSE_RANK:</strong> <code>ROW_NUMBER()</code> assigns <code>1,2,3,4</code> (breaks ties arbitrarily); <code>RANK()</code> assigns <code>1,1,3,4</code> (skips rank 2); <code>DENSE_RANK()</code> assigns <code>1,1,2,3</code> (exact distinct rank).</li></ul>',
        followUp:
          'Compare the execution plan and time complexity of the correlated subquery O(K^2) vs DENSE_RANK() with an index on (salary DESC).'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Hard',
        title: 'Clustered vs Non-Clustered Indexes, Key Lookups, and Isolation Levels Against Dirty Reads & Deadlocks',
        prompt:
          'Explain how Clustered and Non-Clustered B+Tree indexes store physical rows differently, what a Key/RID Lookup is, and why a covering index eliminates it. Then map SQL phenomena (Dirty Read, Non-Repeatable Read, Phantom Read) to ANSI Isolation Levels and explain how database deadlocks are detected and resolved.',
        whyAsked:
          'SP panels probe deep RDBMS internals to evaluate whether candidates can tune slow production queries and reason about concurrent transactions.',
        answerHtml:
          '<p><strong>Clustered vs Non-Clustered Index:</strong></p><ul><li><strong>Clustered Index:</strong> Defines the physical sort order of the table data itself—the leaf pages <em>are</em> the full data rows. Hence a table can have at most one clustered index (typically the Primary Key).</li><li><strong>Non-Clustered Index:</strong> Separate B+Tree storing indexed columns plus a pointer (the clustered key or physical Row ID) at the leaves. Selecting non-indexed columns forces a random-I/O <strong>Key Lookup</strong> back to the clustered table unless all requested columns are included in the index leaf (a <strong>Covering Index</strong> / <code>INCLUDE</code> columns).</li></ul><p><strong>Isolation Levels &amp; Phenomena:</strong></p><ul><li><code>READ UNCOMMITTED</code>: Allows Dirty Reads (reading uncommitted rollbacked writes).</li><li><code>READ COMMITTED</code>: Prevents Dirty Reads (default in Postgres/Oracle/SQL Server), allows Non-Repeatable Reads and Phantoms.</li><li><code>REPEATABLE READ</code>: Prevents Dirty &amp; Non-Repeatable Reads (MySQL InnoDB MVCC + Gap Locks also prevent Phantoms).</li><li><code>SERIALIZABLE</code>: Prevents all three via strict range locks or SSI.</li></ul><p><strong>Deadlock Resolution:</strong> Engines build a Wait-For Graph periodically; when a cycle appears, the engine aborts the transaction with the lowest rollback cost (fewest log bytes written) and raises a deadlock error (e.g., MySQL 1213) for client retry.</p>',
        followUp:
          'Why is choosing a random UUIDv4 as a Clustered Primary Key disastrous for insert throughput and page fragmentation compared to UUIDv7 or auto-incrementing BIGINT?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Hard',
        title: 'Microservices Decomposition, Redis Read-Through Caching, and Kafka Event Ordering',
        prompt:
          'Design an order-processing microservice architecture handling flash-sale traffic spikes (20k RPS). Show where Redis sits to shield the database from hot-SKU reads, how Kafka decouples downstream inventory/notification services, and how you avoid cache stampedes and out-of-order Kafka events.',
        whyAsked:
          'Infosys Specialist Programmer (SP) rounds consistently feature a 15-minute architecture design round probing caching, async messaging, and distributed consistency.',
        answerHtml:
          '<p>Decouple synchronous customer checkout from asynchronous downstream fulfillment using bounded queues and write-safe caching.</p><ul><li><strong>Redis Caching &amp; Stampede Control:</strong> Serve hot catalog/SKU reads via Cache-Aside in Redis. Mitigate <strong>Cache Penetration</strong> (queries for non-existent IDs) with a Bloom Filter or caching null sentinels with short TTL; mitigate <strong>Cache Stampede/Thundering Herd</strong> when a hot key expires using randomized TTL jitter plus a distributed mutex (<code>SETNX</code>) or singleflight coalescing so only one instance queries the DB.</li><li><strong>Event-Driven Kafka Pipeline:</strong> Persist the order + outbox event atomically inside one local DB transaction (<strong>Transactional Outbox Pattern</strong>) so you never have dual-write inconsistency between DB commit and Kafka publish.</li><li><strong>Ordering &amp; Idempotency:</strong> Partition Kafka topics by <code>orderId</code> (or <code>userId</code>) so all lifecycle events for one order hit the same partition and preserve FIFO order. Consumers enforce idempotency via a processed-event table/Redis key because Kafka guarantees at-least-once delivery.</li></ul>',
        followUp:
          'During a flash sale with 100 items in stock and 50,000 concurrent buyers, should inventory decrement happen in PostgreSQL, Redis Lua scripts, or Kafka consumers—and why?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'JVM Garbage Collection Mechanics, Reachability Roots, and Stop-The-World Pause Tuning',
        prompt:
          'Explain how the JVM determines which heap objects are garbage (GC Roots vs Reference Counting), trace Generational GC across Eden, Survivor spaces, and Tenured/Old Gen, and diagnose why an application experiences 4-second Stop-The-World (STW) pauses under G1GC.',
        whyAsked:
          'Separates candidates who have tuned Java/microservice runtimes from those who only memorize "System.gc() suggests garbage collection".',
        answerHtml:
          '<p>The JVM uses <strong>Tracing Reachability Analysis</strong> from <strong>GC Roots</strong> (active thread stack frames, static class fields, JNI references, monitor locks)—unlike naive reference counting, which fails on cyclic object graphs (A &lt;-&gt; B).</p><ul><li><strong>Generational Hypothesis:</strong> Most objects die young. New allocations enter <strong>Eden</strong> (via fast thread-local TLAB bump-pointer). Minor GC copies live survivors between <code>S0</code> and <code>S1</code>, incrementing object age until promotion to <strong>Old Gen</strong>.</li><li><strong>G1GC &amp; STW Causes:</strong> G1 divides the heap into equal regions and collects regions with the highest garbage density concurrently, targeting a pause SLA (<code>-XX:MaxGCPauseMillis</code>). Four-second STW pauses occur on <strong>Humongous Allocations</strong> (objects &gt; 50% region size bypassing Eden directly to Old Gen), <strong>Evacuation Failure (To-Space Exhausted)</strong> forcing a single-threaded Serial Full GC fallback, or massive thread-count root scanning.</li><li><strong>Memory Leaks in GC Languages:</strong> Unbounded static caches, unclosed ThreadLocals in thread pools, or forgotten event listeners remain reachable from GC Roots forever, triggering <code>OutOfMemoryError: Java heap space</code>.</li></ul>',
        followUp:
          'How do ZGC / Shenandoah achieve sub-millisecond GC pauses regardless of heap size (colored pointers and load barriers)?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'API Rate Limiter and Circuit Breaker Resilience Between Microservices',
        prompt:
          'A downstream payment gateway starts timing out intermittently, causing upstream order-service Tomcat threads to pile up and crash the whole platform. Design a Circuit Breaker + Token Bucket Rate Limiter protecting the boundary, and explain the exact state machine transitions.',
        whyAsked:
          'Tests practical distributed-systems resilience patterns expected of Infosys SP hires joining cloud-native client modernization teams.',
        answerHtml:
          '<p>Prevent cascading failures by bounding wait time (timeouts + bulkheads) and failing fast via a Circuit Breaker.</p><ul><li><strong>Circuit Breaker State Machine:</strong><ul><li><code>CLOSED</code>: Traffic flows normally while a sliding-window counter tracks error percentage / slow-call rate. If failures exceed threshold (e.g. 50% over last 20 calls), transition to <code>OPEN</code>.</li><li><code>OPEN</code>: Immediately reject calls with fallback/503 without touching the network, letting the downstream recover during a cooldown timer.</li><li><code>HALF-OPEN</code>: After cooldown expires, allow <code>N</code> probe requests through. If probes succeed, reset to <code>CLOSED</code>; if they fail, trip back to <code>OPEN</code>.</li></ul></li><li><strong>Token Bucket Rate Limiter:</strong> Refills tokens at constant rate <code>R</code> up to burst capacity <code>B</code>. Unlike Fixed Window Counter (which allows 2x burst spikes at minute boundaries), Token Bucket enforces smooth sustained rate while permitting controlled short bursts. Store counters atomically in Redis via Lua script across stateless API pods.</li></ul>',
        followUp:
          'Why must retries always be paired with exponential backoff, jitter, and idempotency keys—and why can blind retries worsen an outage by 10x?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Defending Algorithmic Tradeoffs Under Time Pressure and Cross-Skill Project Adaptation',
        prompt:
          'During an SP interview or fast-track project assignment, suppose an interviewer challenges your O(N log N) solution demanding O(N), or asks how you handle transitioning onto an unfamiliar enterprise stack (e.g., Go/Kubernetes or SAP/Mainframe integration) within 3 weeks.',
        whyAsked:
          'Evaluates composure during live technical pushback and growth mindset for Infosys Wingspan continuous-certification tracks.',
        answerHtml:
          '<p>SP panelists test both technical grit and coachability when they push back on complexity or stack choices.</p><ul><li><strong>Responding to Complexity Pushback:</strong> Never get defensive or guess blindly. Acknowledge the bottleneck explicitly ("My sort costs O(N log N); to hit O(N), we need to eliminate comparison sorting via hashing or monotonic invariants"), then test out loud whether domain bounds allow bucket/counting tricks or single-pass invariants.</li><li><strong>Rapid Stack Onboarding Strategy:</strong> Break a 3-week ramp into three concrete phases: Week 1—architecture mental model, official runtime/idiom docs, and running local tests; Week 2—shadowing PR reviews and shipping a small non-critical bugfix end-to-end; Week 3—owning a scoped feature with observability/tests. Tie this to an actual rapid-learning example from your projects or HackWithInfy prep.</li></ul>',
        followUp:
          'Tell me about a time a production or hackathon design you championed failed during testing—what concrete change did you make afterward?'
      }
    ],
    experiences: [
      {
        trackLabel: 'HackWithInfy / Advantage OA — Specialist Programmer (SP) Offer',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Hackathon / Challenge Fast-Track',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Qualified through the 3-hour HackWithInfy coding round (solved Easy + Medium completely and passed 85% cases on the Hard Bitmask DP problem), followed by an onsite Wingspan proctored coding verification and a 45-minute Specialist Programmer technical interview.',
        rounds: [
          {
            name: 'HackWithInfy Online Coding Round',
            duration: '180 mins',
            summary:
              '3 problems escalating sharply from greedy string manipulation to tree DP and prime-factor bitmask DP.',
            actualQuestions: [
              'Greedy minimum operations to balance alternating binary strings.',
              'Longest path in a tree where adjacent nodes share GCD > 1 (Tree DP + prime factorization).',
              'Minimum subset size whose LCM equals the global array LCM (Prime Sieve + Bitmask DP).'
            ]
          },
          {
            name: 'Surprise Onsite Proctored Coding Check (Wingspan)',
            duration: '40 mins',
            summary:
              'Conducted prior to interviews to confirm OA authenticity; 1 Medium-Hard graph problem solved on live IDE.',
            actualQuestions: [
              'Minimum fuel cost to steer a ship across a grid with directional currents (0-1 BFS).'
            ]
          },
          {
            name: 'SP Technical + Architecture Interview',
            duration: '45 mins',
            summary:
              'Deep dive into graph complexity, SQL rank edge cases, Redis/Kafka system design, and JVM GC internals.',
            actualQuestions: [
              'Write SQL for Nth highest distinct salary returning NULL when fewer than N distinct salaries exist.',
              'Design a scalable notification/order pipeline using Kafka partitions and Redis caching.',
              'Explain G1GC stop-the-world pauses and how you resolved N+1 queries in your backend project.'
            ]
          }
        ],
        takeaways: [
          'Do not relax after clearing HackWithInfy OA—Infosys enforces a surprise 30–40 min proctored coding filter on campus before interviews.',
          'Practice Bitmask DP, 0-1 BFS, and Prime Sieve optimizations; SP OA Hard problems routinely combine number theory with DP.',
          'Prepare at least one solid microservice system design (Redis + Kafka + DB indexing) alongside core DSA.'
        ]
      },
      {
        trackLabel: 'On-Campus Specialist Programmer Upgrade Drive — DSE Offer',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Candidate targeted SP via campus upgrade assessment, solved 2 of 3 coding problems cleanly (missed final optimization on Hard DP), interviewed with a mixed SP/DSE panel, and secured the Digital Specialist Engineer (DSE) offer.',
        rounds: [
          {
            name: 'Campus Advantage Coding Test',
            duration: '180 mins',
            summary:
              '3 coding questions with zero MCQs; strict partial-scoring test suites rewarding fast I/O and O(N) solutions.',
            actualQuestions: [
              'Next lexicographical permutation strictly greater than given number string.',
              'Sliding window maximum across streaming sensor array using monotonic deque.',
              'Traveling salesperson variant with prerequisite node bitmasks (timed out on large N).'
            ]
          },
          {
            name: 'DSE Technical Interview',
            duration: '35 mins',
            summary:
              'Live coding of a medium array/stack problem on screen, DBMS isolation levels, and project REST API review.',
            actualQuestions: [
              'Implement Next Greater Element circularly using a monotonic stack.',
              'Compare Clustered vs Non-Clustered indexes and explain Dirty Read vs Phantom Read.',
              'Explain how your React + Spring Boot project handles pagination and race conditions.'
            ]
          },
          {
            name: 'HR & Career Alignment Check',
            duration: '15 mins',
            summary:
              'Assessed Mysore training readiness, flexible technology allocation, and communication clarity.',
            actualQuestions: [
              'How do you adapt if assigned to Data Engineering instead of Backend Development during Mysore training?',
              'Discuss a critical bug you caught late in your capstone and how you prevented recurrence.'
            ]
          }
        ],
        takeaways: [
          'Even if the third OA question looks daunting, locking 100% test cases on Q1 and Q2 reliably secures a DSE shortlist.',
          'In the technical round, write clean dry-runnable code and explicitly state time/space bounds before coding.',
          'Know SQL window functions (DENSE_RANK vs RANK) and ACID isolation phenomena cold.'
        ]
      },
      {
        trackLabel: 'Off-Campus SP Drive — Rejected in Final Round (Key Lessons)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared the 3-hour coding OA and surprise DP verification, but struggled in the SP final interview when asked to optimize a naive recursive solution into bottom-up DP and defend database concurrency choices on a resume project.',
        rounds: [
          {
            name: 'Off-Campus SP Coding OA',
            duration: '180 mins',
            summary:
              'Solved 2.5/3 problems including multi-source BFS and string DP.',
            actualQuestions: [
              'Multi-source BFS fire spread across a matrix with blocked walls.',
              'Minimum cost to partition string into palindromic substrings.'
            ]
          },
          {
            name: 'Onsite Proctored Verification',
            duration: '35 mins',
            summary:
              'Passed single medium-hard graph question validating OA performance.',
            actualQuestions: [
              'Detect cycle in a directed graph and output topological ordering using Kahn\'s algorithm.'
            ]
          },
          {
            name: 'SP Final Technical Interview',
            duration: '40 mins',
            summary:
              'Fumbled live conversion of memoized recursion to space-optimized DP and gave vague answers on Redis stampede protection and DB deadlocks.',
            actualQuestions: [
              'Optimize 2D DP knapsack/grid path down to 1D rolling array without corrupting transitions.',
              'How does your backend prevent cache stampede when a popular key expires at peak traffic?',
              'Explain how deadlocks occur in SQL transactions and how wait-for graphs resolve them.'
            ]
          }
        ],
        takeaways: [
          'For SP, writing memoized recursion is often not enough—interviewers ask for bottom-up tabulation and rolling-array space compression.',
          'Never drop buzzwords like "Redis caching" or "Microservices" on your resume unless you can trace stampede control, TTL jitter, and failure modes.',
          'Practice explaining SQL execution internals (indexes, locks, deadlocks) with concrete table scenarios.'
        ]
      }
    ]
  },

  wipro: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'In-Place Spiral Matrix Traversal and Boundary Layer Rotation Without Extra Grid Allocation',
        prompt:
          'Given an R x C integer matrix, print its elements in clockwise spiral order using O(1) extra space. Then, for a square N x N matrix, rotate the matrix 90 degrees clockwise strictly in-place.',
        whyAsked:
          'Wipro Elite and Turbo rounds regularly test index-boundary discipline on 2D matrices where off-by-one errors duplicate middle rows or columns on odd dimensions.',
        answerHtml:
          '<p>Track four shrinking boundary pointers (<code>top</code>, <code>bottom</code>, <code>left</code>, <code>right</code>) for spiral traversal, and separate odd-dimension edge checks before reversing upward/leftward sweeps.</p><ul><li><strong>Spiral Traversal Guards:</strong> Traverse <code>left..right</code> along <code>top++</code>, then <code>top..bottom</code> along <code>right--</code>. Before traversing <code>right..left</code> along <code>bottom--</code>, guard with <code>if (top &lt;= bottom)</code>; before traversing <code>bottom..top</code> along <code>left++</code>, guard with <code>if (left &lt;= right)</code>. This prevents double-printing single-row or single-column remnants.</li><li><strong>In-Place 90° Clockwise Rotation:</strong> Two clean linear passes:<ol><li>Transpose along main diagonal: swap <code>mat[i][j]</code> with <code>mat[j][i]</code> for all <code>j &gt; i</code>.</li><li>Reverse each row horizontally using two pointers.</li></ol></li><li><strong>Complexity:</strong> Both run in <code>O(R * C)</code> time and <code>O(1)</code> auxiliary space.</li></ul>',
        followUp:
          'How do you rotate only the Kth concentric ring of an N x N matrix by M steps clockwise in O(N^2) time without flattening into a temporary buffer larger than the ring?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'In-Place Word Reversal and Whitespace Normalization in a Mutable Character Buffer',
        prompt:
          'Given a mutable character array containing words separated by arbitrary leading, trailing, and multiple internal spaces (e.g., "  wipro   turbo  drive "), reverse the word order in-place ("drive turbo wipro") using O(1) auxiliary space without calling split() or regex.',
        whyAsked:
          'Tests two-step in-place array reversal alongside careful whitespace compaction—avoiding O(N) String allocations.',
        answerHtml:
          '<p>Solve in three linear passes using zero extra arrays:</p><ul><li><strong>Pass 1 (Compact Whitespace):</strong> Use <code>read</code> and <code>write</code> pointers. Skip leading spaces; copy characters of each word; insert at most one space before the next word if another word follows. Trim any trailing space by returning logical length <code>write</code>.</li><li><strong>Pass 2 (Reverse Entire Active Slice):</strong> Reverse <code>buf[0 .. write - 1]</code> in-place via two pointers.</li><li><strong>Pass 3 (Reverse Each Word):</strong> Scan <code>0..write-1</code> to identify word boundaries separated by <code>\' \'</code> and reverse each individual word segment in-place.</li><li><strong>Complexity:</strong> <code>O(N)</code> time (each char touched constant times) and <code>O(1)</code> auxiliary space.</li></ul>',
        followUp:
          'How would you solve this if words must stay in the same order, but characters inside every odd-indexed word are reversed and digits are stripped?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Segmented Sieve, GCD/LCM Optimization, and Modular Exponentiation Under Large Bounds',
        prompt:
          'Given L and R (1 <= L <= R <= 10^12, R - L <= 10^6), count all prime numbers in [L, R]. Also prove why Euclid\'s GCD runs in logarithmic time and compute (a^b) % MOD safely when a, b <= 10^18.',
        whyAsked:
          'Wipro Turbo coding assessments frequently push numeric bounds past O(N sqrt(N)) trial division, catching candidates who allocate 10^12 boolean arrays.',
        answerHtml:
          '<p>A standard Sieve up to <code>10^12</code> throws <code>OutOfMemoryError</code>. Use a <strong>Segmented Sieve</strong> of size <code>R - L + 1</code>.</p><ul><li><strong>Segmented Sieve:</strong><ol><li>Generate all base primes <code>&lt;= floor(sqrt(R))</code> (~<code>10^6</code>) via ordinary Sieve of Eratosthenes.</li><li>Create a boolean array <code>isPrime[R - L + 1]</code> initialized to <code>true</code> (explicitly mark <code>1</code> as <code>false</code> if <code>L == 1</code>).</li><li>For each base prime <code>p</code>, compute the first multiple <code>start = max(p * p, ((L + p - 1) / p) * p)</code> and mark multiples <code>start, start + p, ...</code> within <code>[L, R]</code> false.</li></ol></li><li><strong>Euclid\'s GCD Bound:</strong> In two consecutive steps <code>(a, b) -&gt; (b, a % b)</code>, the remainder drops by at least half (<code>a % b &lt; a / 2</code>), guaranteeing <code>O(log(min(a, b)))</code> steps (worst case: consecutive Fibonacci numbers).</li><li><strong>Binary Exponentiation:</strong> Square <code>base = (base * base) % MOD</code> and multiply into <code>res</code> whenever exponent LSB is 1 in <code>O(log b)</code> steps.</li></ul>',
        followUp:
          'If MOD itself is up to 10^18, why does `(a * b) % MOD` overflow 64-bit signed integers, and how do you prevent overflow without BigInteger?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'Diamond Problem Resolution via Java 8+ Default Methods and Interface vs Abstract Class Design',
        prompt:
          'Explain why Java disallows multiple class inheritance yet allows implementing multiple interfaces with concrete default methods. Trace what happens when two interfaces define identical default method signatures and a class implements both, and justify when to pick an Abstract Class over an Interface.',
        whyAsked:
          'Wipro Business Discussions probe beyond "multiple inheritance causes ambiguity"—they test Java 8 default resolution rules and API architecture judgment.',
        answerHtml:
          '<p>Java avoids the C++ state-duplication diamond problem (ambiguous constructor chaining and duplicate inherited fields) by disallowing multiple class inheritance, while interfaces hold only <code>public static final</code> constants (zero mutable instance state).</p><ul><li><strong>Java 8 Default Method Conflict Rules:</strong><ol><li><strong>Class wins:</strong> A concrete method in a superclass always overrides an interface default method.</li><li><strong>Most specific interface wins:</strong> If Interface B extends Interface A and overrides <code>foo()</code>, B\'s version wins.</li><li><strong>Explicit Disambiguation:</strong> If two unrelated interfaces A and B both define <code>default void foo()</code>, the compiler rejects the implementing class until it explicitly overrides <code>foo()</code> and optionally delegates via <code>A.super.foo()</code>.</li></ol></li><li><strong>Abstract Class vs Interface:</strong> Use an <strong>Abstract Class</strong> for an <em>is-a</em> hierarchy sharing mutable instance state, non-public helper methods, or constructor enforcement. Use an <strong>Interface</strong> for cross-cutting capabilities (<code>Comparable</code>, <code>Serializable</code>) or clean dependency-injection contracts.</li></ul>',
        followUp:
          'Why can an interface contain private methods since Java 9, and can an abstract class have zero abstract methods?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'String Immutability Security, String Constant Pool Interning, and StringBuilder vs StringBuffer',
        prompt:
          'Why did Java designers make String immutable—beyond thread safety? Trace heap vs String Pool allocations for new String("abc") vs "abc" vs .intern(), and contrast String, StringBuilder, and StringBuffer under loop concatenation and multi-threading.',
        whyAsked:
          'One of the highest-frequency Wipro technical traps; interviewers check whether candidates know String Pool mechanics and security/hashing rationales.',
        answerHtml:
          '<p><strong>Four Pillars of String Immutability:</strong></p><ul><li><strong>String Pool Sharing:</strong> Safely aliasing identical string literals across the JVM without accidental mutation.</li><li><strong>Cached HashCode:</strong> <code>String</code> caches its <code>hash</code> field lazily once; as the most common <code>HashMap</code> key, immutability guarantees the key\'s bucket never changes post-insertion.</li><li><strong>Security:</strong> File paths, network sockets, DB URLs, and class names passed as Strings cannot be mutated mid-check after security validation (TOCTOU prevention).</li><li><strong>Thread Safety:</strong> Immutable objects require zero synchronization across threads.</li></ul><p><strong>Pool Mechanics &amp; Builders:</strong> <code>String s = new String("abc")</code> creates an object in regular heap (and ensures <code>"abc"</code> exists in the heap-backed String Pool since Java 7+). Calling <code>s.intern()</code> returns the canonical pool reference. In loops, <code>+=</code> on <code>String</code> allocates <code>O(N^2)</code> characters; use <code>StringBuilder</code> (unsynchronized, fast single-thread) instead of <code>StringBuffer</code> (coarse method-level <code>synchronized</code> overhead).</p>',
        followUp:
          'In Java 9+, Compact Strings replaced `char[]` (UTF-16) with `byte[]` plus a coder flag—how much heap does that save for ASCII workloads?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'JDK vs JRE vs JVM Architecture, ClassLoader Delegation, and final / finally / finalize Traps',
        prompt:
          'Trace the JVM ClassLoader parent-delegation model from Bootstrap to Application ClassLoader, distinguish JDK/JRE/JVM responsibilities, and explain edge cases where a finally block either overrides a return value or does NOT execute at all.',
        whyAsked:
          'Tests real execution pipeline knowledge and tricky exception-handling control flow.',
        answerHtml:
          '<p><strong>JVM / JRE / JDK Hierarchy:</strong> JVM executes bytecode (ClassLoader subsystem -> Runtime Data Areas [Method Area/Metaspace, Heap, JVM Stacks, PC Register, Native Stack] -> Execution Engine [Interpreter + JIT + GC]). JRE = JVM + core standard libraries. JDK = JRE + compiler (<code>javac</code>) and dev tools.</p><ul><li><strong>Parent Delegation Model:</strong> Application ClassLoader delegates up to Platform/Extension, then Bootstrap ClassLoader before trying to load a class itself—preventing malicious user code from spoofing <code>java.lang.String</code>.</li><li><strong>final vs finally vs finalize:</strong> <code>final</code> prevents variable reassignment, method overriding, or class inheritance. <code>finally</code> guarantees cleanup unless the JVM exits (<code>System.exit()</code>), the thread is killed, or a fatal native crash/infinite loop occurs inside <code>try</code>. <code>finalize()</code> is deprecated since Java 9 due to unpredictable GC timing, resurrection bugs, and STW delays—use <code>AutoCloseable</code> try-with-resources instead.</li><li><strong>Return Override Trap:</strong> Returning inside <code>finally</code> silently swallows exceptions thrown in <code>try</code> and overwrites any pending return value from <code>try</code>/<code>catch</code>.</li></ul>',
        followUp:
          'What is the difference between `ClassNotFoundException` and `NoClassDefFoundError` during dynamic vs static class loading?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Equals-HashCode Contract Violations, Reference Equality (==), and Checked vs Unchecked Exceptions',
        prompt:
          'What happens inside a HashSet or HashMap if you override equals() on a custom class without overriding hashCode(), or if you mutate a field used inside hashCode() after inserting the object? Also distinguish Checked vs Unchecked exceptions in REST/service boundaries.',
        whyAsked:
          'Wipro Turbo panelists verify that candidates understand collection invariants and clean exception design instead of catching broad Exception everywhere.',
        answerHtml:
          '<p><strong>== vs .equals() &amp; Hash Contract:</strong> <code>==</code> compares primitive values or object memory references, while <code>.equals()</code> compares logical equivalence. By contract: if <code>a.equals(b)</code> is true, <code>a.hashCode() == b.hashCode()</code> MUST hold.</p><ul><li><strong>Missing hashCode() Override:</strong> Two logically equal objects inherit distinct identity-based <code>Object.hashCode()</code> values, landing in different HashMap buckets—breaking deduplication and returning <code>null</code> on lookup.</li><li><strong>Post-Insertion Mutation Bug:</strong> Mutating a key\'s field changes its hashcode while it remains sitting in the old bucket, creating an un-retrievable ghost entry that leaks memory.</li><li><strong>Checked vs Unchecked Exceptions:</strong> Checked exceptions (compile-time enforced, extending <code>Exception</code>) represent recoverable external conditions callers must handle (<code>IOException</code>); Unchecked exceptions (<code>RuntimeException</code>) signal programming bugs or unrecoverable domain errors (<code>NullPointerException</code>, <code>IllegalArgumentException</code>).</li></ul>',
        followUp:
          'In modern Spring/Java architectures, why do frameworks wrap checked SQLExceptions into unchecked DataAccessException hierarchies?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'Compile-Time Overloading Resolution Ambiguities vs Runtime Overriding & Covariant Returns',
        prompt:
          'Explain how Java resolves overloaded methods when passed null or widened primitives (int -> long -> Integer -> int...), and state the exact rules for method overriding including access modifiers, checked exceptions, and covariant return types.',
        whyAsked:
          'Overloading vs overriding is standard, so Wipro interviewers add resolution ambiguity and covariance twists to test depth.',
        answerHtml:
          '<p><strong>Overloading Resolution Precedence (Compile-Time):</strong> Compiler selects the most specific match in order: (1) Exact match, (2) Primitive widening (<code>int -&gt; long -&gt; double</code>), (3) Autoboxing (<code>int -&gt; Integer</code>), (4) Varargs (<code>int...</code>). Passing <code>null</code> when two overloaded methods take unrelated sibling classes (e.g., <code>foo(String)</code> and <code>foo(Integer)</code>) fails compilation due to ambiguity.</p><ul><li><strong>Overriding Rules (Runtime Polymorphism):</strong><ul><li>Method signature must match identically.</li><li>Return type can be identical or a <strong>covariant subtype</strong> (e.g., superclass returns <code>Animal</code>, subclass returns <code>Dog</code>).</li><li>Access modifier cannot be more restrictive (can widen <code>protected</code> -> <code>public</code>, never shrink <code>public</code> -> <code>private</code>).</li><li>Subclass method cannot throw broader checked exceptions than the overridden method (can throw narrower or unchecked exceptions).</li></ul></li></ul>',
        followUp:
          'How does the JVM implement covariant return types in bytecode under the hood (bridge methods)?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Finding Duplicate Rows, 2nd Highest Salary, and Subtle NULL Traps Across SQL JOIN Variants',
        prompt:
          'Given Orders(order_id, customer_id, amount) and Customers(customer_id, name), write queries to: (1) find duplicate customer emails, (2) find the 2nd highest distinct salary without LIMIT/TOP, and (3) explain why placing a filter on the right-hand table inside WHERE turns a LEFT JOIN into an INNER JOIN.',
        whyAsked:
          'Tests practical SQL debugging skills—the LEFT JOIN + WHERE trap causes real reporting bugs in enterprise projects.',
        answerHtml:
          '<p><strong>1. Duplicate Detection:</strong></p><pre><code>SELECT email, COUNT(*) AS cnt\nFROM Customers\nGROUP BY email\nHAVING COUNT(*) &gt; 1;</code></pre><p><strong>2. 2nd Highest Distinct Salary (Engine-Agnostic):</strong></p><pre><code>SELECT MAX(salary) AS second_highest\nFROM Employee\nWHERE salary &lt; (SELECT MAX(salary) FROM Employee);</code></pre><p><strong>3. LEFT JOIN vs WHERE Trap:</strong> In a <code>LEFT JOIN</code>, unmatched right-table columns are padded with <code>NULL</code>. Filtering <code>WHERE o.amount &gt; 100</code> discards those <code>NULL</code>-padded rows because <code>NULL &gt; 100</code> evaluates to <code>UNKNOWN</code>—silently degrading the query into an <code>INNER JOIN</code>! Put right-table predicates inside the <code>ON</code> clause (<code>LEFT JOIN Orders o ON c.id = o.customer_id AND o.amount &gt; 100</code>) to keep customers with zero qualifying orders.</p>',
        followUp:
          'How do `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, and `FULL OUTER JOIN` behave when join keys contain NULLs or duplicates (M rows matching N rows)?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'ACID Properties Through WAL Undo/Redo Logging and DELETE vs TRUNCATE vs DROP Semantics',
        prompt:
          'Explain how an RDBMS guarantees Atomicity and Durability across a sudden power failure mid-transaction using Write-Ahead Logging (WAL). Also contrast DELETE, TRUNCATE, and DROP across locking, logging overhead, and schema metadata.',
        whyAsked:
          'Checks whether the candidate understands the persistence mechanics behind ACID rather than reciting definitions.',
        answerHtml:
          '<p><strong>WAL Undo/Redo Mechanics:</strong> Before any dirty data page is flushed to disk, the engine appends the change record (old value = undo, new value = redo) to a sequential Write-Ahead Log on disk.</p><ul><li><strong>Atomicity (Undo):</strong> If a transaction aborts or crashes before committing, recovery replays undo records backward to revert partial writes.</li><li><strong>Durability (Redo):</strong> Once <code>COMMIT</code> flushes the redo log record to durable storage, even if modified memory pages weren\'t flushed yet, crash recovery replays redo logs forward.</li><li><strong>Consistency &amp; Isolation:</strong> Enforced via constraints/triggers and locking/MVCC respectively.</li><li><strong>DELETE vs TRUNCATE vs DROP:</strong> <code>DELETE</code> logs each deleted row for rollback/triggers (slow on millions of rows, leaves fragmented pages); <code>TRUNCATE</code> logs only page-extent deallocations and resets identity counters; <code>DROP</code> removes catalog entries and storage allocations completely.</li></ul>',
        followUp:
          'Why does sequential append-only WAL writing drastically outperform random data-page disk writes during transaction commit?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'Memory Management: Stack vs Heap Allocation, Recursion Overflow, and Garbage Collection Leaks',
        prompt:
          'Contrast Stack and Heap memory segments in a running Java/C++ process: allocation speed, thread scoping, fragmentation, and failure modes. Show how naive deep recursion triggers StackOverflowError while subtle static references trigger OutOfMemoryError.',
        whyAsked:
          'Bridges OS memory layout with practical coding limits tested in Wipro Turbo and WILP interviews.',
        answerHtml:
          '<p><strong>Stack vs Heap Comparison:</strong></p><ul><li><strong>Stack:</strong> Per-thread LIFO memory storing local primitives, object references, and call frames (return addresses). Allocation is a single pointer decrement/increment (nanoseconds); automatically reclaimed on function return. Exceeding fixed stack size (typically 512KB–1MB per thread in JVM) causes <code>StackOverflowError</code> (e.g., DFS on a 10^5-node path without iterative stack conversion).</li><li><strong>Heap:</strong> Process-wide shared pool storing dynamically allocated objects/arrays. Requires GC or manual <code>free()</code>; subject to fragmentation and lock contention (mitigated via TLABs). Exhausting heap causes <code>OutOfMemoryError</code>.</li><li><strong>C++ vs Java Contrast:</strong> In C++, objects allocated on stack (RAII) destruct deterministically on scope exit, whereas heap objects (<code>new</code>) leak unless managed by smart pointers (<code>unique_ptr</code>/<code>shared_ptr</code>).</li></ul>',
        followUp:
          'When can Java\'s JIT compiler use Escape Analysis to allocate a `new` object directly on the stack instead of the heap?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Ethical Escalation on Unverified Code Shipments and WILP Work-Study Commitment',
        prompt:
          'In the Business Discussion round, suppose a team lead pressures you to sign off on a release module whose edge-case tests haven\'t passed before a client deadline—how do you respond? For WILP tracks, how do you sustain rigorous engineering work alongside a 4-year part-time M.Tech program?',
        whyAsked:
          'Wipro Business Discussions assess professional integrity, client-trust judgment, and realistic attrition risk in work-integrated programs.',
        answerHtml:
          '<p>Demonstrate principled accountability paired with constructive problem-solving rather than passive compliance.</p><ul><li><strong>Handling Premature Sign-Off:</strong> Never falsify test sign-offs—hidden defects in production damage client trust far more than a transparent delay. Communicate the exact failing scenarios, quantify production blast radius, and propose mitigation: either isolate/feature-flag the incomplete path, ship a hotfix patch window, or pull paired debugging help to close the failing tests before cutover.</li><li><strong>WILP Work-Study Discipline:</strong> Acknowledge that balancing live delivery sprints with weekend M.Tech coursework demands structured time-blocking (protecting core office hours for sprint deliverables, dedicated evening/weekend slots for coursework, and applying M.Tech systems/cloud modules directly back to workplace projects).</li></ul>',
        followUp:
          'Tell me about a mistake you made in a team project where early transparency avoided a bigger failure.'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Wipro Turbo — Combined Business Discussion (Technical + HR)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Cleared the Elite/Turbo OA (Quant/Verbal/LR + 20-min essay + both coding problems solved cleanly) and qualified for the 6.5 LPA Turbo Business Discussion. The single 40-minute combined interview tested live matrix coding, Java String/OOP internals, SQL joins, and ethical scenario judgment.',
        rounds: [
          {
            name: 'Wipro Online Assessment + Essay',
            duration: '128 mins',
            summary:
              'Aptitude/Verbal/LR section followed by a 200-word essay (punctuation and coherent structure mattered) and 2 coding problems in 60 minutes.',
            actualQuestions: [
              'Print an R x C matrix in clockwise spiral order without extra matrix allocation.',
              'Count prime numbers in a range using Sieve optimization.'
            ]
          },
          {
            name: 'Business Discussion — Technical Probe',
            duration: '28 mins',
            summary:
              'Interviewer shared screen for live Java logic tracing and deep OOP/SQL questioning.',
            actualQuestions: [
              'Reverse words in a char array in-place removing extra spaces.',
              'Why is String immutable in Java, and what happens inside String Pool on new String("hello")?',
              'How does Java resolve two interfaces having the same default method signature?',
              'Write a query for 2nd highest salary and explain why WHERE filters break LEFT JOINs.'
            ]
          },
          {
            name: 'Business Discussion — HR & Integrity Check',
            duration: '12 mins',
            summary:
              'Seamless transition from technical to situational ethics, relocation, and service agreement confirmation.',
            actualQuestions: [
              'If a lead asks you to mark an untested module as verified to hit a deadline, what do you do?',
              'Are you open to 24/7 rotational support projects if initial onboarding requires it?'
            ]
          }
        ],
        takeaways: [
          'Do not neglect the 20-minute essay—write 3 clean paragraphs (intro, balanced body, conclusion) with zero spelling/grammar errors.',
          'Turbo interviews dig into Java internals (String Pool, equals/hashCode, default methods) rather than just textbook definitions.',
          'Be ready to write bug-free SQL queries handling NULLs and ties without syntax aids.'
        ]
      },
      {
        trackLabel: 'On-Campus Wipro Elite NTH — Standard SDE Track',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium',
        verdict: 'Offer Extended',
        overview:
          'Solved 1.5/2 coding problems in Elite NTH and cleared a 30-minute Business Discussion focused heavily on OOP design, Exception handling, SQL DML/DDL commands, and final-year project walk-through.',
        rounds: [
          {
            name: 'Elite NTH Aptitude & Essay Assessment',
            duration: '68 mins',
            summary:
              'Quant, Logical Reasoning, Verbal English, followed by a 20-minute structured essay on remote work productivity.',
            actualQuestions: [
              'Essay (200 words): Productivity and collaboration tradeoffs in hybrid engineering teams.'
            ]
          },
          {
            name: 'Elite NTH Coding Section',
            duration: '60 mins',
            summary:
              '2 coding problems testing in-place array rotations and single-pass character frequency structures.',
            actualQuestions: [
              'Rotate array elements by K positions in-place using reversal.',
              'Find first non-repeating character in a stream/string.'
            ]
          },
          {
            name: 'Combined Business Discussion (Technical + HR)',
            duration: '30 mins',
            summary:
              'Evaluated clarity across Core Java OOP, exception blocks, SQL normalization, project contribution, and relocation/shift flexibility.',
            actualQuestions: [
              'Explain JDK vs JRE vs JVM and when finally does NOT execute.',
              'Difference between Checked and Unchecked exceptions with examples from your project.',
              'Contrast DELETE, TRUNCATE, and DROP; find duplicate emails in a Users table.',
              'Explain your role in your final-year project and what happens when your backend DB goes down.'
            ]
          }
        ],
        takeaways: [
          'In combined Business Discussions, communication clarity and structured explanations weigh as heavily as raw syntax.',
          'Know exact rules of try-catch-finally return overrides and checked vs unchecked exception tradeoffs.',
          'Keep your project walkthrough concrete—mention exact APIs, database tables, and one bug you resolved.'
        ]
      },
      {
        trackLabel: 'Wipro WILP (Work Integrated Learning Program) — BCA/B.Sc Track',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium',
        verdict: 'Offer Extended',
        overview:
          'Targeted specifically for B.Sc/BCA graduates combining full-time engineering work with a sponsored M.Tech degree. Assessment tested aptitude, communication essay, basic C/Java logic, and long-term commitment to the 4-year bond/study cycle.',
        rounds: [
          {
            name: 'WILP Online Aptitude & Written Communication',
            duration: '80 mins',
            summary:
              'Logical reasoning, quantitative math, verbal grammar, and a 20-minute structured essay without coding round.',
            actualQuestions: [
              'Essay prompt: Impact of automation and cloud tools on entry-level software quality.',
              'Output tracing on C loops, pointers, and basic SQL queries.'
            ]
          },
          {
            name: 'WILP Technical Evaluation',
            duration: '20 mins',
            summary:
              'Tested foundational programming logic, OOP pillars, and DBMS basics.',
            actualQuestions: [
              'Write pseudocode/C code to check prime numbers efficiently up to sqrt(N) and compute GCD.',
              'Contrast Stack vs Heap memory and Overloading vs Overriding.',
              'Explain Primary Key vs Foreign Key and basic INNER vs LEFT JOIN.'
            ]
          },
          {
            name: 'WILP HR & Program Commitment Round',
            duration: '15 mins',
            summary:
              'Strict verification of 60-month / program service agreement understanding and juggling weekend M.Tech study with client deliverables.',
            actualQuestions: [
              'How will you manage weekend M.Tech classes alongside weekday project deadlines?',
              'Are you and your family comfortable with the multi-year service agreement and relocation?'
            ]
          }
        ],
        takeaways: [
          'WILP HR evaluators strictly filter out candidates who sound hesitant about the multi-year work-study commitment.',
          'Even without a heavy coding round in the OA, technical panelists ask you to write clean prime/GCD/string logic live.',
          'Be crisp on C/Java memory basics (stack vs heap) and core SQL joins.'
        ]
      }
    ]
  },

  hcltech: {
    qa: [
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'C Pointers, Pointer Arithmetic, Static/Extern Storage Classes, and Call-by-Reference Traps',
        prompt:
          'Trace what happens when a function returns a pointer to a local automatic variable vs a local static variable in C. Contrast static global linkage vs extern declarations across multiple translation units, and explain why C simulates pass-by-reference using pointer values.',
        whyAsked:
          'HCLTech First Careers & GET technical rounds still heavily test C memory/linkage output tracing in both HackerRank OAs and live interviews.',
        answerHtml:
          '<p>C strictly passes every argument <strong>by value</strong>; passing <code>&amp;x</code> copies the memory address by value into a pointer parameter so dereferencing mutates the caller\'s variable.</p><ul><li><strong>Dangling Pointer vs Static Lifetime:</strong> A local non-static variable resides on the stack frame and becomes invalid once the function returns (Undefined Behavior upon dereference). Declaring <code>static int x</code> places it in the initialized/uninitialized <code>.data/.bss</code> segment for the entire program lifetime, preserving value across calls—though making the function non-reentrant and unsafe across threads.</li><li><strong>static vs extern Linkage:</strong> <code>static</code> at file scope restricts symbol visibility to that single <code>.c</code> translation unit (internal linkage), preventing linker symbol collisions. <code>extern int g;</code> declares a variable defined in another <code>.c</code> file without allocating storage (external linkage).</li><li><strong>Pointer Arithmetic:</strong> Adding <code>1</code> to <code>int *p</code> advances the byte address by <code>sizeof(int)</code>, not 1 byte.</li></ul>',
        followUp:
          'What is the difference between `const int *p`, `int * const p`, and `const int * const p`, and how do you avoid memory leaks on `realloc()` failure?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'JVM Platform Independence, Bytecode Verification, and JIT HotSpot Optimization Mechanics',
        prompt:
          'Explain how Java achieves "Write Once, Run Anywhere" despite native OS differences, why the JVM itself is platform-dependent, and how the JIT compiler eliminates the performance gap against C++ during long-running workloads.',
        whyAsked:
          'Moves past textbook "bytecode runs on JVM" answers to check whether candidates understand JIT profiling, inlining, and native compilation.',
        answerHtml:
          '<p>Java source compiles to architecture-neutral <strong>bytecode</strong> (<code>.class</code>), which is verified at load time for stack/type safety before execution. Because system calls (threads, sockets, file I/O) differ across Windows, Linux, and macOS, the <strong>JVM binary itself is platform-specific</strong>.</p><ul><li><strong>Interpreter + Tiered JIT Compilation:</strong> Starting purely interpreted avoids upfront compile latency. The JVM profiles method invocation counts and loop back-edges; once a method crosses a hotness threshold, the C1/C2 <strong>Just-In-Time (JIT) compiler</strong> compiles hot bytecode straight into native CPU machine code.</li><li><strong>JIT Optimizations:</strong> Method inlining (eliminating call overhead), dead-code elimination, loop unrolling, and speculative devirtualization (with deoptimization guards if a new subclass loads later).</li><li><strong>Warm-up Tradeoff:</strong> Microbenchmarks must warm up the JIT first, or cold-start numbers look misleadingly slow compared to steady-state throughput.</li></ul>',
        followUp:
          'Why does a Java microservice often exhibit higher P99 latency during the first 60 seconds after deployment (cold start), and how do GraalVM Native Image or CDS help?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Private Constructors, Thread-Safe Singleton Variants, and try-catch-finally Precedence',
        prompt:
          'When and why do you intentionally mark a class constructor private? Implement a thread-safe Singleton in Java explaining why naive double-checked locking breaks without volatile, and trace return precedence in a try-catch-finally block where both try and finally throw or return.',
        whyAsked:
          'HCLTech panels love testing private constructors (Singleton, Builder, Utility classes) paired with volatile memory visibility and finally control flow.',
        answerHtml:
          '<p><strong>Use Cases for Private Constructors:</strong> Singleton enforcement, static-only utility classes (preventing meaningless instantiation), Factory Method encapsulation, and Builder patterns.</p><ul><li><strong>Thread-Safe Double-Checked Locking (DCL) &amp; volatile:</strong><pre><code>class Singleton {\n  private static volatile Singleton instance;\n  private Singleton() {}\n  public static Singleton getInstance() {\n    if (instance == null) {\n      synchronized (Singleton.class) {\n        if (instance == null) instance = new Singleton();\n      }\n    }\n    return instance;\n  }\n}</code></pre>Without <code>volatile</code>, CPU/compiler instruction reordering can publish the non-null reference <em>before</em> the constructor finishes initializing fields, exposing a half-constructed object to another thread! Alternatively, use the <strong>Initialization-on-Demand Holder</strong> idiom or a single-element <code>enum</code> (also immune to Reflection and Serialization attacks).</li><li><strong>finally Precedence:</strong> A <code>return</code> or <code>throw</code> inside <code>finally</code> overrides any pending return value or exception from <code>try</code>/<code>catch</code> (causing silent exception suppression).</li></ul>',
        followUp:
          'How can a caller break a standard private-constructor Singleton using Java Reflection or Deserialization, and how does an Enum Singleton block both?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'CPU Scheduling Starvation, Context Switch Overhead, and Process vs Thread Address Spaces',
        prompt:
          'Contrast Process vs Thread memory isolation and context-switch cost (including TLB flushes). Compare FCFS, SJF, and Round Robin scheduling across Convoy Effect, Starvation, and Time Quantum sizing.',
        whyAsked:
          'OS fundamentals carry significant weight in HCLTech GET/First Careers technical interviews and AMCAT/CoCubes OA sections.',
        answerHtml:
          '<p><strong>Process vs Thread:</strong> A process owns an isolated virtual address space, file descriptor table, and page tables; switching processes invalidates/flushes CPU caches and TLB entries (unless tagged with ASID/PCID) and saves full PCB state. Threads within one process share Heap, Code, and Data segments—keeping only private registers and Stack—making thread context switches dramatically cheaper, at the risk of shared-memory data races.</p><ul><li><strong>FCFS:</strong> Non-preemptive; suffers from the <strong>Convoy Effect</strong> where one CPU-bound process blocks dozens of short I/O-bound tasks, hurting average wait time.</li><li><strong>SJF / SRTF:</strong> Provably minimizes average waiting time, yet impossible to know exact future burst lengths without exponential averaging and causes <strong>Starvation</strong> of long jobs (mitigated via <strong>Aging</strong>).</li><li><strong>Round Robin:</strong> Fair preemptive time-slicing via quantum <code>q</code>. Too small <code>q</code> wastes CPU on constant context-switch overhead; too large <code>q</code> degrades into FCFS with sluggish interactive response.</li></ul>',
        followUp:
          'Why do user-level threads (green threads / goroutines) avoid kernel context-switch overhead, and what happens if one user thread issues a blocking OS syscall without runtime async I/O?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Hard',
        title: 'Deadlock Coffman Conditions, Prevention Breaking Strategies, and Semaphore vs Mutex Ownership',
        prompt:
          'State the 4 Coffman conditions required simultaneously for a deadlock, show practical system designs that break each condition individually, and explain why a Binary Semaphore is NOT identical to a Mutex (ownership and priority inversion).',
        whyAsked:
          'Interviewers check whether candidates know ownership semantics of Mutex vs Semaphore and practical deadlock prevention (lock ordering) vs Banker\'s avoidance.',
        answerHtml:
          '<p><strong>4 Necessary Coffman Conditions:</strong> (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, (4) Circular Wait. Break any one to prevent deadlock:</p><ul><li><strong>Break Circular Wait (Most Practical):</strong> Enforce a strict global lock acquisition order (e.g., always lock lower account ID before higher account ID).</li><li><strong>Break Hold &amp; Wait:</strong> Require atomic all-or-nothing lock acquisition upfront, or release held locks before requesting new ones (<code>tryLock</code> with randomized backoff).</li><li><strong>Break Mutual Exclusion:</strong> Use lock-free atomic CAS operations or spooling/immutable snapshots.</li></ul><p><strong>Mutex vs Binary Semaphore:</strong></p><ul><li>A <strong>Mutex</strong> enforces strict <em>ownership</em>: only the thread that locked it can unlock it, enabling <strong>Priority Inheritance</strong> to cure Priority Inversion (where a low-priority thread holding a lock blocks a high-priority thread).</li><li>A <strong>Semaphore</strong> is a signaling mechanism without ownership: Thread A can <code>wait()</code> and Thread B (or an ISR) can <code>signal()</code>—making it ideal for producer-consumer signaling rather than strict mutual exclusion.</li></ul>',
        followUp:
          'Walk through a concrete 3-thread Priority Inversion scenario and explain how Mars Pathfinder hit this exact bug.'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Virtual Memory Paging, Page Fault Handling, TLB Hit Ratio, and Belady\'s Anomaly',
        prompt:
          'Trace the exact hardware and OS sequence when a CPU dereferences a virtual address whose page is swapped out to disk. Calculate Effective Access Time (EAT) given a TLB hit ratio, and explain why FIFO page replacement suffers from Belady\'s Anomaly while LRU does not.',
        whyAsked:
          'Tests core OS memory virtualization mechanics frequently probed in HCLTech infrastructure and systems engineering interviews.',
        answerHtml:
          '<p><strong>Virtual-to-Physical Translation &amp; Page Fault Flow:</strong></p><ol><li>CPU splits virtual address into Virtual Page Number (VPN) + offset and queries the <strong>TLB</strong> (fast associative hardware cache).</li><li>On TLB miss, MMU walks the process Page Table (multi-level radix tree in RAM).</li><li>If the Present/Valid bit is 0, hardware raises a <strong>Page Fault trap</strong> into the OS kernel.</li><li>OS checks permission (segfault if invalid address), locates free physical frame (evicting a victim page via Clock/LRU if full, flushing dirty pages to swap), reads the target page from disk via DMA, updates the Page Table, and restarts the faulting instruction.</li></ol><p><strong>Effective Access Time:</strong> <code>EAT = hitRate * (TLB + Mem) + (1 - hitRate) * (TLB + 2*Mem)</code> (assuming single-level table).</p><p><strong>Belady\'s Anomaly:</strong> Adding more physical frames can counterintuitively <em>increase</em> page faults under FIFO because FIFO lacks the <strong>stack property</strong> (the set of pages in <code>k</code> frames is not always a subset of pages in <code>k+1</code> frames). LRU and Optimal satisfy the stack property and are anomaly-free.</p>',
        followUp:
          'Why do 64-bit systems use 4-level (or 5-level) hierarchical page tables instead of a flat single-level page table?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Binary Search on Rotated Sorted Arrays with Duplicates and Overflow-Safe Midpoints',
        prompt:
          'Search for a target value in a sorted array rotated at an unknown pivot, handling both distinct elements and the worst-case duplicate scenario (e.g., [2,2,2,3,2,2]). Prove why worst-case complexity degrades from O(log N) to O(N) under duplicates.',
        whyAsked:
          'Binary search boundary edge cases are a favorite HCLTech live coding filter—candidates routinely fail the `nums[low] == nums[mid] == nums[high]` trap.',
        answerHtml:
          '<p>Without duplicates, at least one half <code>[low..mid]</code> or <code>[mid..high]</code> is guaranteed sorted, allowing <code>O(log N)</code> elimination.</p><ul><li><strong>Overflow-Safe Midpoint:</strong> Always write <code>mid = low + ((high - low) &gt;&gt; 1)</code> instead of <code>(low + high) / 2</code> to prevent 32-bit signed integer overflow when <code>low + high &gt; 2^31 - 1</code>.</li><li><strong>Duplicate Edge Case:</strong> When <code>A[low] == A[mid] &amp;&amp; A[mid] == A[high]</code>, you cannot tell which half contains the pivot (e.g., <code>[1,0,1,1,1]</code> vs <code>[1,1,1,0,1]</code>). Increment <code>low++</code> and decrement <code>high--</code> safely since neither equals <code>target</code> (we already checked <code>A[mid] == target</code>).</li><li><strong>Complexity:</strong> <code>O(log N)</code> average/distinct, <code>O(N)</code> worst-case when nearly all elements are identical.</li></ul>',
        followUp:
          'How do you locate the exact rotation pivot (minimum element) in O(log N) without duplicates, and what breaks if you compare `A[mid]` against `A[low]` instead of `A[high]`?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Searching a Row-Wise and Column-Wise Sorted 2D Matrix and Island Connectivity DFS/BFS',
        prompt:
          'Given an R x C matrix where every row is sorted left-to-right and every column is sorted top-to-bottom (note: first element of row i+1 is NOT necessarily greater than last element of row i), find target X in O(R + C) time. Also count connected components of 1s in an R x C binary grid without recursion stack overflow.',
        whyAsked:
          'Combines staircase matrix search invariants with iterative grid traversal—two standard HCLTech OA/TR coding checks.',
        answerHtml:
          '<p><strong>Staircase Search (O(R + C)):</strong> Start at the <strong>top-right corner</strong> <code>(r = 0, c = C - 1)</code> (or bottom-left). At <code>(r, c)</code>:</p><ul><li>If <code>mat[r][c] == X</code>, return <code>true</code>.</li><li>If <code>mat[r][c] &gt; X</code>, everything below in column <code>c</code> is strictly larger, so discard column <code>c--</code>.</li><li>If <code>mat[r][c] &lt; X</code>, everything left in row <code>r</code> is strictly smaller, so discard row <code>r++</code>.</li></ul><p><em>Why top-left fails:</em> Moving right or down both increase values, yielding zero pruning direction.</p><p><strong>Overflow-Safe Connected Islands:</strong> On a <code>1000 x 1000</code> snake-shaped grid, recursive DFS reaches depth <code>10^6</code> and crashes with <code>StackOverflowError</code>. Use an explicit queue (BFS) or explicit stack (iterative DFS) and mark cells visited (<code>grid[nr][nc] = \'0\'</code>) <em>at enqueue time</em> rather than dequeue time to avoid duplicate enqueues blowing up memory.</p>',
        followUp:
          'If each row\'s first element IS strictly greater than the previous row\'s last element, how do you improve search time to O(log(R * C))?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'DDL vs DML vs TCL Commands, Savepoints, and Practical 1NF to 3NF Decomposition',
        prompt:
          'Categorize SQL statements into DDL, DML, DCL, and TCL, demonstrating how SAVEPOINT enables partial rollback inside a multi-step transaction. Then normalize an unnormalized StudentCourse(StudentID, StudentName, CoursesCommaSep, DeptID, DeptHead) table cleanly through 1NF, 2NF, and 3NF.',
        whyAsked:
          'Tests systematic database modeling and transaction control rather than memorized one-liners.',
        answerHtml:
          '<p><strong>SQL Command Categories:</strong> DDL (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code> — auto-commit in many engines), DML (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>), DCL (<code>GRANT</code>, <code>REVOKE</code>), TCL (<code>BEGIN</code>, <code>COMMIT</code>, <code>ROLLBACK</code>, <code>SAVEPOINT sp1</code>, <code>ROLLBACK TO sp1</code> to undo failed optional sub-steps without aborting the whole transaction).</p><ul><li><strong>1NF (Atomic Values):</strong> Split <code>CoursesCommaSep</code> into separate rows so every cell holds a single atomic value; composite PK becomes <code>(StudentID, CourseID)</code>.</li><li><strong>2NF (Eliminate Partial Dependencies):</strong> <code>StudentName</code> and <code>DeptID/DeptHead</code> depend only on <code>StudentID</code>, not the full composite key <code>(StudentID, CourseID)</code>. Extract <code>Students(StudentID, StudentName, DeptID)</code> and <code>Enrollments(StudentID, CourseID)</code>.</li><li><strong>3NF (Eliminate Transitive Dependencies):</strong> In <code>Students</code>, <code>StudentID -&gt; DeptID -&gt; DeptHead</code> is a transitive dependency. Extract <code>Departments(DeptID, DeptHead)</code> so non-key attributes depend solely on "the key, the whole key, and nothing but the key."</li></ul>',
        followUp:
          'How do database constraints (`CHECK`, `UNIQUE`, `ON DELETE CASCADE`) behave inside a transaction if a later statement triggers `ROLLBACK TO SAVEPOINT`?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'Correlated vs Non-Correlated Subqueries and Nth Highest Salary Performance Tradeoffs',
        prompt:
          'Compare a correlated subquery, a derived table with JOIN, and a window function (DENSE_RANK) for finding top-N salaries per department. Which scales best on 10 million rows and why?',
        whyAsked:
          'HCLTech frequently asks candidates to optimize naive SQL queries beyond single-table 2nd highest salary.',
        answerHtml:
          '<p>A <strong>non-correlated subquery</strong> executes once independently and feeds a static value/set to the outer query, whereas a <strong>correlated subquery</strong> references outer-row columns and conceptually re-executes once per outer candidate row (<code>O(N^2)</code> unless the query optimizer decorrelates it into a hash join).</p><ul><li><strong>Top-N Per Department (Optimal Window Function):</strong><pre><code>WITH Ranked AS (\n  SELECT dept_id, emp_name, salary,\n         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk\n  FROM Employee\n)\nSELECT dept_id, emp_name, salary FROM Ranked WHERE rnk &lt;= 3;</code></pre></li><li><strong>Performance Analysis:</strong> With a composite index on <code>(dept_id, salary DESC)</code>, the window-function plan scans the index sequentially in a single <code>O(N)</code> pass (or <code>O(N log N)</code> sort without index), far outperforming naive correlated <code>COUNT(DISTINCT)</code> subqueries on 10M rows.</li></ul>',
        followUp:
          'When can `EXISTS` outperform `IN` on large subqueries, and why does `NOT IN` return zero rows whenever the subquery result contains a single `NULL`?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'RESTful Idempotency, Connection Pool Exhaustion, and Diagnosing Slow Queries in Production',
        prompt:
          'Your Java/Node backend experiences intermittent 504 Gateway Timeouts during peak hours while CPU usage on the app server is near 5%. Walk through your systematic triage from HTTP status codes and DB connection pools down to SQL EXPLAIN plans.',
        whyAsked:
          'Evaluates real troubleshooting instincts for candidates claiming backend projects on their resumes.',
        answerHtml:
          '<p>Low app-server CPU combined with 504 timeouts strongly points to <strong>downstream I/O blocking</strong>—threads sitting idle waiting on DB locks, exhausted connection pools, or un-timed external HTTP calls.</p><ul><li><strong>Step 1 (Metrics &amp; Thread Dumps):</strong> Capture a thread dump (<code>jstack</code>) to confirm whether worker threads are blocked in <code>WAITING</code> on pool acquisition (<code>HikariPool.getConnection</code>) or <code>RUNNABLE</code> in socket read waiting on DB response.</li><li><strong>Step 2 (Database Locks &amp; Slow Queries):</strong> Inspect active DB sessions (<code>pg_stat_activity</code> / <code>SHOW PROCESSLIST</code>) for long-running queries or lock waits (e.g., an uncommitted migration or missing foreign-key index).</li><li><strong>Step 3 (EXPLAIN ANALYZE):</strong> Check for full <code>Seq Scan</code> / <code>ALL</code> table scans on large tables caused by missing indexes or non-sargable predicates like <code>WHERE YEAR(created_at) = 2025</code> (rewrite as range <code>created_at &gt;= \'2025-01-01\' AND created_at &lt; \'2026-01-01\'</code>).</li><li><strong>Step 4 (Idempotent Retries):</strong> Ensure <code>PUT</code>/<code>DELETE</code> are naturally idempotent and <code>POST</code> endpoints accept an <code>Idempotency-Key</code> so client retries after 504 never create duplicate charges.</li></ul>',
        followUp:
          'Why does wrapping an indexed column inside a SQL function like `LOWER(email) = ?` disable a standard B-Tree index, and how do functional/expression indexes fix it?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Handling Unfamiliar Enterprise Codebases, Production Outages, and Relocation/Domain Flexibility',
        prompt:
          'Suppose in your first HCLTech client project you inherit a poorly documented 10-year-old Java/C++ monolith with zero unit tests and must fix a P1 memory leak within 48 hours. Describe your step-by-step engineering approach and how you communicate progress to non-technical stakeholders.',
        whyAsked:
          'HCLTech services large enterprise/engineering clients; interviewers look for calm triage habits and clear client communication.',
        answerHtml:
          '<p>Structure your response around containment first, empirical diagnosis second, and long-term hardening third.</p><ul><li><strong>Containment &amp; Observability:</strong> Check monitoring trends (heap growth Sawtooth vs steady climb), enable GC logs / heap dump on OOM (<code>-XX:+HeapDumpOnOutOfMemoryError</code>), and establish safe rolling restarts if needed to protect user SLAs while investigating.</li><li><strong>Empirical Root Cause:</strong> Inspect the heap histogram (MAT / VisualVM) to isolate dominating object classes and GC Root paths rather than guessing through 500k lines of code. Write a minimal reproduction test around the leaking module before patching.</li><li><strong>Stakeholder Updates:</strong> Give crisp time-boxed updates ("Root cause isolated to unclosed stream cache in billing module; patch under regression test; ETA 4 PM") avoiding jargon overload.</li></ul>',
        followUp:
          'How would you decide between building in-house vs integrating an external service if a client insists on an unrealistic delivery timeline?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus HCLTech Graduate Engineer Trainee (GET) — Core CS & Java/C Track',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Cleared the HackerRank/AMCAT-style OA featuring Aptitude, C/Java output tracing, OS/SQL MCQs, and 2 coding problems. Followed by a 40-minute Technical Interview heavily probing OS deadlocks, C pointers, private constructors, and SQL normalization, then a crisp 15-minute HR round.',
        rounds: [
          {
            name: 'HCLTech Online Assessment',
            duration: '95 mins',
            summary:
              'Timed sections covering Quant, Logical, Verbal, CS/C output tracing MCQs, and 2 coding questions.',
            actualQuestions: [
              'Search target in a row-and-column sorted 2D matrix efficiently.',
              'Predict output of C pointer arithmetic + static local variable recursion snippets.'
            ]
          },
          {
            name: 'Technical Interview',
            duration: '40 mins',
            summary:
              'Balanced mix of Core OS, Java internals, live binary search edge-case coding, and database normalization.',
            actualQuestions: [
              'Explain why JVM is platform-dependent while Java bytecode is platform-independent; describe JIT role.',
              'Implement Singleton with a private constructor and explain why volatile is mandatory in DCL.',
              'Contrast Semaphore vs Mutex and list all 4 Coffman deadlock conditions.',
              'Normalize a multi-valued Student-Course table through 1NF, 2NF, and 3NF.'
            ]
          },
          {
            name: 'HR Verification Round',
            duration: '15 mins',
            summary:
              'Checked service bond acceptance, shift/relocation readiness (Noida, Chennai, Bengaluru), and team conflict stories.',
            actualQuestions: [
              'Tell me about a time you disagreed with your project partner on tech stack choice.',
              'Are you flexible across development, testing, or cloud support assignments?'
            ]
          }
        ],
        takeaways: [
          'Brush up C storage classes (static, extern) and pointer output tracing—HCLTech OAs frequently test C quirks even if you code in Java.',
          'For OS questions, always pair definitions with real mechanisms (e.g., Mutex ownership + Priority Inversion, TLB + Page Fault flow).',
          'Practice rotated binary search and 2D matrix staircase search with boundary edge cases.'
        ]
      },
      {
        trackLabel: 'Off-Campus HCLTech First Careers / GET Drive — Full-Stack Java & SQL',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium',
        verdict: 'Offer Extended',
        overview:
          'Off-campus drive on CoCubes platform with 1 coding question (iterative island count / BFS) and strong MCQ weightage on DBMS and OS. Technical panel focused heavily on SQL queries, Java exception precedence, and Spring/REST project debugging.',
        rounds: [
          {
            name: 'CoCubes Online Screening',
            duration: '90 mins',
            summary:
              'Aptitude + Technical MCQs (OS scheduling, SQL joins) + 1 medium grid coding task.',
            actualQuestions: [
              'Count distinct islands in a binary grid without hitting recursion stack overflow.'
            ]
          },
          {
            name: 'Technical Panel Interview',
            duration: '35 mins',
            summary:
              'Live SQL query writing on screen share and Java exception + OOP runtime polymorphism checks.',
            actualQuestions: [
              'Write a SQL query to find top 3 salaries per department handling ties cleanly.',
              'Trace return values when both try and finally contain return statements.',
              'Explain how Convoy Effect occurs in FCFS and how Round Robin quantum sizing affects throughput.',
              'Walk through your project\'s slow-query debugging strategy.'
            ]
          },
          {
            name: 'HR Round',
            duration: '15 mins',
            summary:
              'Document verification check, notice/availability date, and career goal alignment.',
            actualQuestions: [
              'Where do you see yourself in HCLTech over the next 2–3 years?',
              'Confirm willingness to relocate to Noida or Hyderabad.'
            ]
          }
        ],
        takeaways: [
          'Don\'t underestimate MCQs—OS scheduling (Convoy Effect, Belady\'s Anomaly) and SQL execution order carry high elimination weight.',
          'Practice iterative BFS/DFS on grids; 1000x1000 test cases break naive recursion.',
          'Prepare concrete explanations for project architecture rather than reciting framework buzzwords.'
        ]
      },
      {
        trackLabel: 'On-Campus HCLTech Drive — Rejected at Technical Round (Key Lessons)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Passed the OA comfortably via strong Quant and coding, but struggled during the Technical Interview when pushed past surface definitions on OS virtual memory, binary search duplicates, and SQL correlated subqueries.',
        rounds: [
          {
            name: 'Online Assessment — Aptitude & CS MCQs',
            duration: '50 mins',
            summary:
              'Cleared Quant, Verbal, Reasoning, and OS/SQL/C output tracing MCQs comfortably.',
            actualQuestions: [
              'Trace C static local variable recursion and pointer arithmetic output.',
              'CPU scheduling Convoy Effect and SQL join filtering MCQs.'
            ]
          },
          {
            name: 'Online Assessment — Coding Section',
            duration: '45 mins',
            summary:
              'Passed full test cases on both array/string coding questions.',
            actualQuestions: [
              'Find pivot in rotated sorted array (distinct values).',
              'Check balanced parentheses with multiple bracket types.'
            ]
          },
          {
            name: 'Technical Interview (Eliminatory)',
            duration: '35 mins',
            summary:
              'Interviewer escalated from standard questions into edge cases: candidate failed rotated search with duplicates, could not explain Page Fault handling steps, and confused Mutex with Binary Semaphore.',
            actualQuestions: [
              'Modify your OA rotated binary search to handle duplicate elements and state worst-case time complexity.',
              'Trace step-by-step what the OS and MMU do during a Page Fault.',
              'Why does `NOT IN (SELECT ...)` return empty if the subquery contains a NULL?',
              'Difference between Process and Thread context switches regarding TLB and memory.'
            ]
          }
        ],
        takeaways: [
          'HCLTech panelists routinely take your OA coding problem and add an edge-case twist (like duplicates or overflow) in the interview.',
          'Memorizing one-line definitions for Deadlock, Paging, and Semaphore is risky—walk through the mechanism step by step.',
          'Always test SQL edge cases mentally for NULL values in joins and subqueries.'
        ]
      }
    ]
  },

  capgemini: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Bitwise Operator Precedence, Pre/Post-Increment Side Effects, and Euclidean Modulo Recursion Tracing',
        prompt:
          'Trace recursive pseudocode combining Euclidean modulo (fun(a, b) calling fun(b, a % b)) and nested bitwise operations ((x & y) ^ (x >> 1) | (++y)) in strict evaluation order. Explain why expressions mutating the same variable multiple times between sequence points trigger undefined behavior in C/C++ yet deterministic left-to-right evaluation in Java.',
        whyAsked:
          'Capgemini Exceller\'s eliminatory Round 1 starts with 15 tricky pseudocode questions packed with bitwise masks, recursion trees, and increment traps.',
        answerHtml:
          '<p>Pseudocode questions test disciplined state-table tracing rather than intuition.</p><ul><li><strong>Operator Precedence Trap:</strong> Relational operators (<code>==</code>, <code>!=</code>, <code>&lt;</code>) bind <em>tighter</em> than bitwise <code>&amp;</code>, <code>^</code>, <code>|</code> in C/C++/Java! Always parenthesize <code>(x &amp; 1) == 0</code>—writing <code>x &amp; 1 == 0</code> evaluates <code>1 == 0</code> first (<code>0</code>), yielding <code>x &amp; 0 = 0</code>!</li><li><strong>Euclidean Recursion Tracing:</strong> Build a call stack table <code>(a, b) -&gt; returnVal</code>. Remember modulo sign follows dividend in C/Java (<code>-7 % 3 == -1</code>) and <code>0 ^ k = k</code>, <code>k ^ k = 0</code>.</li><li><strong>Sequence Point Rule:</strong> Expressions like <code>i++ + ++i</code> are <strong>Undefined Behavior</strong> in C/C++ (unsequenced side effects on scalar <code>i</code>), whereas Java evaluates operands strictly left-to-right.</li></ul>',
        followUp:
          'Using only bitwise operators, how do you check whether an integer is a power of 2 (handling 0 and negatives safely) and isolate its lowest set bit?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Character Frequency Compression, Anagram Grouping, and O(1) Space Linked List Reversal',
        prompt:
          'Given a list of N strings (total length M), group all anagrams together without sorting each individual string in O(K log K), and separately implement both iterative and recursive reversal of a singly linked list plus K-group reversal.',
        whyAsked:
          'Mirrors Capgemini Exceller Higher-Tier Coding Round problems testing hashing keys and pointer manipulation.',
        answerHtml:
          '<p><strong>Grouping Anagrams in O(M) Total Time:</strong></p><ul><li>Instead of sorting each string (<code>O(K log K)</code>), count character frequencies in a 26-element array and build a canonical delimited key (e.g., <code>#1#0#2...</code>) in <code>O(K)</code> time. Use that key in a <code>HashMap&lt;String, List&lt;String&gt;&gt;</code>. Delimiters prevent collision between counts like <code>"11"</code> and <code>"1" + "1"</code>.</li></ul><p><strong>Linked List Reversal (Iterative vs Recursive):</strong></p><ul><li><strong>Iterative (O(1) space):</strong> Maintain <code>prev = null</code>, <code>curr = head</code>. Each step saves <code>next = curr.next</code>, sets <code>curr.next = prev</code>, advances <code>prev = curr</code>, <code>curr = next</code>.</li><li><strong>Recursive (O(N) stack space):</strong> Base case <code>head == null || head.next == null</code> returns <code>head</code>. Recurse <code>newHead = reverse(head.next)</code>, then point <code>head.next.next = head</code> and <code>head.next = null</code>.</li><li><strong>Gotcha:</strong> Forgetting <code>head.next = null</code> in the recursive version leaves a 2-node cycle at the original head!</li></ul>',
        followUp:
          'How do you reverse nodes of a linked list in groups of size K while leaving the final partial group (< K nodes) unreversed in O(1) extra space?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Three-Way Array Partitioning (Dutch National Flag) and Matrix Sub-Grid Prefix Sums',
        prompt:
          'Partition an array around a pivot range [lowVal, highVal] in a single pass with O(1) extra space so elements < lowVal appear first, [lowVal..highVal] appear middle, and > highVal appear last. Also answer Q submatrix sum queries (r1, c1, r2, c2) in O(1) per query.',
        whyAsked:
          'Tests loop invariants for 3-pointer swaps and 2D inclusion-exclusion prefix sums frequently appearing in Capgemini coding rounds.',
        answerHtml:
          '<p><strong>3-Way Partitioning Invariant:</strong></p><ul><li>Maintain <code>low = 0</code>, <code>mid = 0</code>, <code>high = n - 1</code>. Everything in <code>[0..low-1]</code> is <code>&lt; lowVal</code>, <code>[low..mid-1]</code> is in-range, <code>[mid..high]</code> is unexplored, and <code>[high+1..n-1]</code> is <code>&gt; highVal</code>.</li><li>Loop while <code>mid &lt;= high</code>:<ul><li>If <code>A[mid] &lt; lowVal</code>: swap <code>A[low++]</code> and <code>A[mid++]</code>.</li><li>Else if <code>A[mid] &gt; highVal</code>: swap <code>A[mid]</code> and <code>A[high--]</code> (do NOT increment <code>mid</code> because the swapped element from <code>high</code> is unexamined!).</li><li>Else: <code>mid++</code>.</li></ul></li></ul><p><strong>2D Prefix Sum (O(1) Query):</strong> Precompute 1-indexed <code>pref[r][c] = mat[r-1][c-1] + pref[r-1][c] + pref[r][c-1] - pref[r-1][c-1]</code>. Query <code>(r1,c1)-(r2,c2)</code> via <code>pref[r2][c2] - pref[r1-1][c2] - pref[r2][c1-1] + pref[r1-1][c1-1]</code>.</p>',
        followUp:
          'How do you adapt 2D prefix sums to support O(1) rectangular range increments (difference array) before computing the final grid state?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Exception Propagation Across Call Stacks, Custom Unchecked Exceptions, and Try-With-Resources Suppression',
        prompt:
          'Trace how an exception propagates up the JVM call stack, what happens when both the try block and AutoCloseable.close() throw exceptions inside try-with-resources, and how you design a clean exception hierarchy in Spring Boot.',
        whyAsked:
          'Capgemini Exceller technical rounds verify that candidates understand suppressed exceptions and resource cleanup beyond `try { ... } catch (Exception e) {}`.',
        answerHtml:
          '<p><strong>Propagation &amp; Stack Unwinding:</strong> When a method throws an exception without catching it, the JVM checks the current method\'s exception table. If no matching handler covers the program counter, the frame pops (unwinds) and searches the caller\'s frame repeatedly until handled or the thread terminates via <code>UncaughtExceptionHandler</code>.</p><ul><li><strong>Suppressed Exceptions in Try-With-Resources:</strong> In classic <code>try/finally</code>, an exception thrown in <code>finally</code> masks the original exception from <code>try</code>. In <code>try (Resource r = ...)</code>, if both <code>try</code> and <code>r.close()</code> throw, Java preserves the primary exception from <code>try</code> and attaches the <code>close()</code> exception via <code>addSuppressed()</code> (inspectable via <code>e.getSuppressed()</code>), closing resources in reverse declaration order.</li><li><strong>REST Error Handling:</strong> Never swallow exceptions silently or leak stack traces to clients; map domain exceptions to structured JSON RFC 7807 / ProblemDetail responses with correlation IDs.</li></ul>',
        followUp:
          'Why is catching `Throwable` or `Error` (such as `OutOfMemoryError`) almost always an anti-pattern in application code?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'Polymorphic Dispatch, Constructor Chaining Order, and Abstract Class vs Interface Evolution',
        prompt:
          'Trace exact execution order of static initializers, instance initializer blocks, superclass constructors, and overridden methods if a superclass constructor foolishly calls an overridable method implemented in a subclass.',
        whyAsked:
          'Calling an overridable method inside a constructor is a notorious Java initialization bug tested in Capgemini Java panels.',
        answerHtml:
          '<p><strong>JVM Initialization Sequence:</strong></p><ol><li>Superclass static blocks/fields (once at class load).</li><li>Subclass static blocks/fields.</li><li>Superclass instance fields/initializer blocks -&gt; Superclass constructor body.</li><li>Subclass instance fields/initializer blocks -&gt; Subclass constructor body.</li></ol><p><strong>Constructor Virtual-Call Hazard:</strong> If <code>Parent()</code> calls an overridable method <code>init()</code> overridden in <code>Child</code>, dynamic dispatch invokes <code>Child.init()</code> <em>before</em> <code>Child</code>\'s instance fields and constructor have executed! Any field initialized in <code>Child</code> (e.g., <code>private int limit = 10;</code>) will still read <code>0</code> or <code>null</code> during <code>Parent()</code>, causing subtle bugs or NPEs. Rule: constructors must only invoke <code>private</code>, <code>final</code>, or <code>static</code> methods.</p>',
        followUp:
          'How does `this(...)` vs `super(...)` constructor chaining interact, and why must both appear strictly as the first statement?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Multi-Table SQL Joins, Orphan Detection, and GROUP BY / HAVING Aggregation Semantics',
        prompt:
          'Given Departments(dept_id, name), Employees(emp_id, name, dept_id, salary), and Projects(proj_id, lead_emp_id, budget), write queries to: (1) find departments with zero employees, (2) list employees earning above their own department average, and (3) find departments whose total payroll exceeds 500k excluding interns.',
        whyAsked:
          'Capgemini SQL probes go past basic syntax into anti-joins, correlated/window comparisons, and pre- vs post-aggregation filtering.',
        answerHtml:
          '<p><strong>1. Anti-Join (Departments with Zero Employees):</strong></p><pre><code>SELECT d.dept_id, d.name\nFROM Departments d\nLEFT JOIN Employees e ON d.dept_id = e.dept_id\nWHERE e.emp_id IS NULL;</code></pre><p><strong>2. Above Department Average (Window Function):</strong></p><pre><code>SELECT name, dept_id, salary FROM (\n  SELECT name, dept_id, salary,\n         AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg\n  FROM Employees\n) t WHERE salary &gt; dept_avg;</code></pre><p><strong>3. Pre- vs Post-Aggregation Filter:</strong></p><pre><code>SELECT dept_id, SUM(salary) AS payroll\nFROM Employees\nWHERE role &lt;&gt; \'INTERN\'\nGROUP BY dept_id\nHAVING SUM(salary) &gt; 500000;</code></pre><p>Filtering <code>INTERN</code> in <code>WHERE</code> avoids scanning and aggregating irrelevant rows before grouping, whereas <code>HAVING</code> filters aggregated group totals.</p>',
        followUp:
          'Compare `LEFT JOIN ... WHERE right.id IS NULL` vs `NOT EXISTS` vs `NOT IN` when `right.id` can contain NULLs.'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'DELETE vs TRUNCATE vs DROP, Foreign Key Referential Actions, and Index Selectivity',
        prompt:
          'Explain how ON DELETE CASCADE, ON DELETE SET NULL, and ON DELETE RESTRICT behave when deleting a parent row referenced by 100k child rows, and why an unindexed Foreign Key on the child table causes full table scans or table locks during parent deletion.',
        whyAsked:
          'Connects basic SQL commands (DELETE/TRUNCATE/DROP) to real relational integrity and locking behavior.',
        answerHtml:
          '<p>Many engineers create a Foreign Key on <code>Orders(customer_id)</code> assuming the RDBMS automatically indexes it—PostgreSQL and SQL Server do <strong>not</strong> create child FK indexes automatically (MySQL InnoDB does).</p><ul><li><strong>Unindexed FK Impact:</strong> Deleting one row in <code>Customers</code> forces the engine to verify no child rows reference it (or cascade-delete them). Without an index on <code>Orders(customer_id)</code>, every parent delete triggers a full sequential scan of <code>Orders</code> and acquires broad locks, stalling concurrent inserts.</li><li><strong>Referential Actions:</strong> <code>RESTRICT</code>/<code>NO ACTION</code> rejects parent deletion if children exist; <code>CASCADE</code> deletes children automatically (dangerous on huge hierarchies); <code>SET NULL</code> preserves historical child rows (e.g., audit logs) while detaching the parent link.</li><li><strong>TRUNCATE vs FK:</strong> Most RDBMS engines forbid <code>TRUNCATE</code> on a parent table referenced by active Foreign Keys even if the child table is empty—use <code>DELETE</code> or drop/disable constraints cleanly.</li></ul>',
        followUp:
          'Why is soft-deleting (`deleted_at TIMESTAMP NULL`) often preferred over hard `DELETE` in financial/audit systems, and how does it complicate `UNIQUE` email constraints?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Capstone Defense: Spring Boot Layered Architecture, React State Sync, and N+1 ORM Queries',
        prompt:
          'Your resume lists a Java + Spring Boot + React capstone project. Explain how requests flow through Controller -> Service -> Repository, how you prevent Hibernate N+1 query storms when loading parent-child entities, and how React prevents stale closures or race conditions on rapid search typing.',
        whyAsked:
          'Capgemini Exceller interviewers dissect Spring Boot + React capstones to differentiate genuine builders from template cloners.',
        answerHtml:
          '<p><strong>Backend Flow &amp; N+1 Fix:</strong></p><ul><li>Keep Controllers thin (DTO validation via <code>@Valid</code>, HTTP mapping), Services transactional (<code>@Transactional</code> boundaries, business invariants), and Repositories strictly for persistence—never leak JPA entities directly as JSON responses (breaks encapsulation and triggers lazy-loading <code>LazyInitializationException</code> or infinite JSON recursion).</li><li><strong>Fixing Hibernate N+1:</strong> Fetching 50 Orders and accessing <code>order.getItems()</code> lazily fires 1 query for orders + 50 queries for items. Fix via JPQL <code>JOIN FETCH</code>, <code>@EntityGraph</code>, or Hibernate <code>@BatchSize</code> (plus DTO projections for read-only views).</li></ul><p><strong>Frontend React Search Race Condition:</strong> Rapid typing fires overlapping API calls where an older slow response can overwrite a newer fast response. Fix by debouncing input (300ms) <em>and</em> passing an <code>AbortController</code> signal inside <code>useEffect</code> cleanup so outdated in-flight requests abort immediately.</p>',
        followUp:
          'What happens if a `@Transactional` method in a Spring Service calls another `@Transactional(propagation = REQUIRES_NEW)` method inside the *same* class via `this.helper()`?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'HTTP vs HTTPS TLS Handshake, CORS Preflight Mechanics, and REST Statelessness',
        prompt:
          'Walk through what happens during an HTTPS TLS 1.3 handshake, why browsers send an OPTIONS CORS preflight request for certain API calls while Postman works without CORS, and how REST statelessness enables horizontal scaling.',
        whyAsked:
          'Tests practical web-protocol mechanics behind every full-stack project listed on candidate resumes.',
        answerHtml:
          '<p><strong>TLS 1.3 Handshake (1-RTT):</strong> Client sends supported cipher suites + ECDHE key share; server replies with its X.509 certificate, server key share, and Finished MAC. Client verifies certificate chain against trusted Root CAs and derives symmetric session keys (AES-GCM/ChaCha20). Asymmetric crypto only authenticates identity and exchanges keys; symmetric crypto encrypts bulk traffic efficiently.</p><ul><li><strong>CORS Preflight (OPTIONS):</strong> CORS is a <em>browser-enforced</em> Same-Origin Policy safeguard (Postman ignores it). Requests using custom headers (<code>Authorization</code>), <code>PUT/DELETE</code>, or <code>application/json</code> trigger a preflight <code>OPTIONS</code> check verifying <code>Access-Control-Allow-Origin</code>, <code>Allow-Methods</code>, and <code>Allow-Headers</code> before sending the actual payload.</li><li><strong>Statelessness:</strong> No server holds session affinity in local RAM, so any load-balanced backend pod can handle any request—storing shared state in DB/Redis.</li></ul>',
        followUp:
          'Why must you never set `Access-Control-Allow-Origin: *` alongside `Access-Control-Allow-Credentials: true`?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Evaluating Cognitive Grid & Motion Planning Under Bounded Moves (Gamified Suite Strategy)',
        prompt:
          'In Capgemini\'s Gamified Cognitive Round (Motion Challenge / Grid Challenge), you must clear obstacles in minimum slides to move a red ball into a target hole within strict timers. Model this puzzle formally as a state-space graph search and explain why greedy local moves fail.',
        whyAsked:
          'Connects Capgemini\'s signature gamified screening mechanics back to BFS shortest-path thinking—a sharp differentiator in technical discussions.',
        answerHtml:
          '<p>Capgemini\'s Motion Challenge is mathematically a sliding-block puzzle (akin to Rush Hour / Klotski) over a small 2D grid.</p><ul><li><strong>Why Greedy Fails:</strong> Moving the target ball closer to the exit early often blocks the corridor needed to slide a perpendicular 2x1 obstacle out of the way—requiring temporary backward moves to create clearance.</li><li><strong>State-Space BFS Formulation:</strong> Encode the positions of all movable blocks + target ball as a compact state tuple (e.g., 64-bit packed integer or sorted coordinate string). Each valid 1-tile slide of any block generates an unweighted neighbor edge.</li><li><strong>Optimal Solver:</strong> Run BFS (or A* using Manhattan distance of the ball + blocking-piece lower bound) storing visited packed states in a HashSet. Because the state space is explored breadth-first, the first state placing the ball on the exit is guaranteed minimum-move optimal.</li></ul>',
        followUp:
          'How does the state space size scale with the number of blocks, and how do symmetry/canonical ordering reduce duplicate states?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'TCP 3-Way Handshake, Timeouts vs Retransmissions, and DNS Resolution Pipeline',
        prompt:
          'Trace everything that happens from typing a domain name in a browser until the first HTTP byte arrives: DNS lookup chain, TCP 3-way handshake + SYN flood defense, and why UDP is preferred over TCP for live video/gaming.',
        whyAsked:
          'Computer Networks fundamentals regularly appear in Capgemini CS MCQs and TR infrastructure questions.',
        answerHtml:
          '<p><strong>DNS Chain:</strong> Browser cache -&gt; OS cache/hosts -&gt; Recursive ISP/local resolver -&gt; Root NS (<code>.</code>) -&gt; TLD NS (<code>.com</code>) -&gt; Authoritative NS returning A/AAAA IP record (cached per TTL).</p><ul><li><strong>TCP 3-Way Handshake:</strong> Client sends <code>SYN(seq=x)</code>; Server replies <code>SYN-ACK(seq=y, ack=x+1)</code>; Client sends <code>ACK(ack=y+1)</code>. Protects against delayed duplicate segments and synchronizes initial sequence numbers. Under SYN flood attacks, servers avoid exhausting half-open queues using <strong>SYN Cookies</strong> (encoding connection state cryptographically into the initial sequence number).</li><li><strong>TCP vs UDP:</strong> TCP guarantees ordered, lossless byte streams via ACKs, sequence numbers, and congestion control—causing <strong>Head-of-Line Blocking</strong> where one dropped packet stalls later packets. Live video/VoIP uses UDP (plus RTP/QUIC) so stale dropped frames are skipped instead of freezing real-time playback.</li></ul>',
        followUp:
          'Why does TCP wait in `TIME_WAIT` for 2*MSL after closing a connection, and how does HTTP/3 (QUIC over UDP) eliminate TCP Head-of-Line blocking?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Handling Ambiguous Requirements, Essay/Written Clarity Discipline, and Cross-Functional Teamwork',
        prompt:
          'Capgemini emphasizes structured written communication (even monitoring backspace edits in its essay check) and collaborative client delivery. Walk through how you clarify ambiguous product requirements before coding and handle a peer\'s code review feedback when you strongly disagree.',
        whyAsked:
          'Evaluates communication precision, ego-free engineering collaboration, and client-facing maturity.',
        answerHtml:
          '<p>Structured preparation eliminates rework in both written communication and code delivery.</p><ul><li><strong>Clarifying Ambiguous Specs:</strong> Before writing code, summarize assumptions explicitly as testable input/output examples and edge cases (nulls, concurrency, error behavior), share a brief 3-bullet confirmation with the product owner/lead, and lock acceptance criteria early.</li><li><strong>Constructive Code Review Disagreements:</strong> Separate ego from engineering tradeoffs. Acknowledge the reviewer\'s concern, ground your rationale in measurable criteria (time complexity, readability, failure mode, or benchmark data), and suggest a quick 5-minute sync or small prototype if async comments stall—defaulting to team style conventions when tradeoffs are equal.</li></ul>',
        followUp:
          'Tell me about a mistake in a group deliverable you caught late—how did you communicate it without derailing team morale?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Capgemini Exceller — Higher-Tier Coding Offer (7.5 LPA Band)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Survived every eliminatory filter of the sequential Capgemini Exceller funnel: Pseudocode & CS MCQs, 220-word Essay (with strict backspace discipline), Gamified Cognitive Suite, Higher-Tier 2-question Coding Round, and a 35-minute Java/Spring Boot + SQL Technical/HR interview.',
        rounds: [
          {
            name: 'Sequential OA: Pseudocode, CS MCQs & Essay',
            duration: '65 mins',
            summary:
              'Instant elimination between sub-rounds. 15 bitwise/recursion pseudocode questions, 10 OS/DBMS/CN MCQs, and a 220-word essay where excessive backspacing/rewriting hurts score.',
            actualQuestions: [
              'Trace Euclidean modulo recursion paired with XOR and right-shift operators.',
              'Identify output of nested loop pre/post-increment expressions.',
              'Essay: Balancing rapid AI adoption with ethical data privacy in enterprise software.'
            ]
          },
          {
            name: 'Gamified Cognitive & Psychometric Suite',
            duration: '35 mins',
            summary:
              'Switch Challenge (operator permutation sequences), Digit Challenge, Motion Challenge (sliding block clearances), and Grid Challenge (spatial symmetry memory).',
            actualQuestions: [
              'Motion Challenge: Clear blocked tiles to route target sphere into exit in <= 8 slides.',
              'Grid Challenge: Memorize dot positions across two distracting symmetry verification tasks.'
            ]
          },
          {
            name: 'Exceller Higher-Tier Coding Round',
            duration: '45 mins',
            summary:
              'Unlocked after strong gamified/OA scores; 2 coding questions determining higher-package eligibility.',
            actualQuestions: [
              'Group anagrams from an array of strings efficiently without sorting every string.',
              'Reverse a singly linked list in-place (iterative + edge-case null checks).'
            ]
          },
          {
            name: 'Technical + HR Panel Interview',
            duration: '35 mins',
            summary:
              'Deep cross-exam on Java exception propagation, SQL anti-joins, Spring Boot N+1 queries, and relocation readiness.',
            actualQuestions: [
              'Trace try-with-resources suppressed exceptions when close() fails.',
              'Write SQL to list departments having zero employees and explain LEFT JOIN vs NOT EXISTS.',
              'How did you fix N+1 lazy loading and React search race conditions in your capstone?'
            ]
          }
        ],
        takeaways: [
          'Think out your essay outline for 60 seconds before typing—Capgemini\'s essay evaluator flags erratic backspace bursts and typos.',
          'In Gamified rounds, accuracy beats frantic guessing; learn Switch Challenge input-to-output permutation patterns beforehand.',
          'Solving both Higher-Tier coding questions cleanly unlocks the elevated compensation band before the interview even starts.'
        ]
      },
      {
        trackLabel: 'On-Campus Capgemini Exceller — Standard Analyst Offer',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium',
        verdict: 'Offer Extended',
        overview:
          'Cleared Pseudocode, Essay, and Gamified rounds, solved 1 full coding problem in the coding filter, and converted the standard Exceller offer via solid Core Java, OOP, and SQL fundamentals.',
        rounds: [
          {
            name: 'Eliminatory Aptitude, Pseudocode & Essay',
            duration: '65 mins',
            summary:
              'Heavy emphasis on C-style bitwise operators, recursion outputs, and networking/DBMS MCQs.',
            actualQuestions: [
              'Operator precedence trap comparing `==` against `&` and `^`.',
              'TCP 3-way handshake and DNS resolution order MCQs.'
            ]
          },
          {
            name: 'Gamified Suite + Coding Round',
            duration: '80 mins',
            summary:
              'Cleared 4 cognitive mini-games and solved string character frequency + matrix boundary problem.',
            actualQuestions: [
              'Count and print characters sorted by frequency with lexicographical tie-breaker.',
              '3-way Dutch National Flag array partitioning.'
            ]
          },
          {
            name: 'Combined Technical & HR Interview',
            duration: '25 mins',
            summary:
              'Evaluated OOP constructor chaining, SQL DELETE vs TRUNCATE, and capstone role.',
            actualQuestions: [
              'Why is calling an overridable method inside a Java constructor dangerous?',
              'Contrast DELETE, TRUNCATE, and DROP with Foreign Key cascade behavior.',
              'Willingness to work on cloud/testing/SAP tracks and relocate across India.'
            ]
          }
        ],
        takeaways: [
          'Practice 30–40 bitwise and recursive pseudocode tracing problems; Round 1 eliminates a huge fraction of applicants before coding even begins.',
          'Keep your capstone project explanation crisp—know every database table and API endpoint you built.',
          'Stay calm during the Motion/Grid games; skipping an impossible 12-move puzzle early preserves accuracy on easier levels.'
        ]
      },
      {
        trackLabel: 'Off-Campus Capgemini Exceller — Eliminated at Gamified / Coding Boundary',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared Pseudocode and Essay easily, scraped through the Gamified Suite, solved 1.2/2 coding problems, but stumbled in the Technical Interview on Spring Boot transactional boundaries, SQL window/grouping queries, and linked list pointer edge cases.',
        rounds: [
          {
            name: 'OA + Gamified Screening',
            duration: '100 mins',
            summary:
              'Passed sequential pseudocode and cognitive suite without major issues.',
            actualQuestions: [
              'Bitwise shift & recursion stack tracing.',
              'Switch and Motion cognitive challenges.'
            ]
          },
          {
            name: 'Coding Assessment',
            duration: '45 mins',
            summary:
              'Solved character frequency problem fully; timed out on K-group linked list reversal.',
            actualQuestions: [
              'Reverse linked list in groups of K leaving trailing partial group intact.'
            ]
          },
          {
            name: 'Technical Panel Interview',
            duration: '30 mins',
            summary:
              'Could not trace recursive linked list reversal on paper, confused WHERE vs HAVING on SQL payroll query, and gave vague answers on CORS preflight in their React+Spring project.',
            actualQuestions: [
              'Write recursive linked list reversal and explain what happens if `head.next = null` is omitted.',
              'Filter interns before summing payroll per department > 500k using WHERE and HAVING properly.',
              'Why does browser CORS fire an OPTIONS request before your POST /login call?'
            ]
          }
        ],
        takeaways: [
          'Never skip tracing base cases and pointer nulling when coding linked list problems without an IDE.',
          'If your resume says React + Spring Boot, be prepared to explain CORS preflights, `@Transactional` boundaries, and SQL queries.',
          'Revisit SQL execution order (`WHERE` before `GROUP BY`, `HAVING` after) until it is second nature.'
        ]
      }
    ]
  },

  'tech-mahindra': {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Generating Exponential & Alternating Recurrence Series Without Floating-Point Precision Drift',
        prompt:
          'Given an integer N (1 <= N <= 10^5), generate or return the Nth term of a composite mathematical/exponential series (e.g., interleaved geometric progressions 1, 1, 2, 3, 4, 9, 8, 27... or cumulative power sums) modulo 10^9 + 7 using O(1) auxiliary space and zero floating-point pow() calls.',
        whyAsked:
          'Tech Mahindra SuperCoder coding assessments frequently test simulation/series generation where naive `Math.pow()` loses precision past 2^53 and overflows 64-bit types.',
        answerHtml:
          '<p>Using <code>Math.pow(base, exp)</code> uses IEEE-754 doubles (only 53 bits of significand precision), returning wrong results for large integers and ignoring modular arithmetic.</p><ul><li><strong>Interleaved Recurrence Solution:</strong> Identify even vs odd index streams cleanly. For <code>1, 1, 2, 3, 4, 9, 8, 27...</code>, odd positions (1-indexed) follow <code>2^((N-1)/2)</code> and even positions follow <code>3^((N/2)-1)</code>.</li><li><strong>O(log N) Modular Exponentiation (O(1) Space):</strong> Compute <code>modPow(base, exp, MOD)</code> iteratively via binary squaring so <code>N = 10^5</code> or even <code>N = 10^18</code> computes in microseconds with zero array allocation.</li><li><strong>Iterative Simulation Caution:</strong> If outputting the full array up to <code>N</code>, maintain running multipliers <code>evenVal = (evenVal * 3) % MOD</code> and <code>oddVal = (oddVal * 2) % MOD</code> in <code>O(N)</code> total time and <code>O(1)</code> extra space.</li></ul>',
        followUp:
          'How do you compute the Nth term of a linear recurrence like Tribonacci in O(log N) time when N <= 10^18?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Complex Matrix Pattern Generation and Layer-Wise Symmetry Without Auxiliary 2D Buffers',
        prompt:
          'Generate an (2N-1) x (2N-1) concentric numeric matrix where the outermost border holds N, the next inner ring holds N-1, down to 1 at the center, printing directly via mathematical cell formulas in O(1) auxiliary space.',
        whyAsked:
          'SuperCoder assessments pair nested loop math with space discipline—testing whether candidates derive coordinate distance formulas instead of allocating huge N x N grids.',
        answerHtml:
          '<p>Compute the value of cell <code>(r, c)</code> directly as a function of its minimum distance to the four matrix borders.</p><ul><li><strong>Closed-Form Coordinate Formula:</strong> For a grid of size <code>S = 2*N - 1</code> with 0-indexed coordinates <code>0 &lt;= r, c &lt; S</code>:<ul><li>Distance from top = <code>r</code>, left = <code>c</code>, bottom = <code>S - 1 - r</code>, right = <code>S - 1 - c</code>.</li><li>Ring depth <code>d = min(min(r, c), min(S - 1 - r, S - 1 - c))</code>.</li><li>Cell value = <code>N - d</code>.</li></ul></li><li><strong>Complexity:</strong> Time <code>O(N^2)</code> to print, Auxiliary Space <code>O(1)</code> (no <code>int[][]</code> allocation needed).</li><li><strong>Gotcha:</strong> Using <code>StringBuilder</code> per row instead of <code>System.out.print</code> inside the inner column loop prevents slow I/O timeouts when <code>N = 1000</code>.</li></ul>',
        followUp:
          'How do you extend the coordinate formula to print a hollow diamond or alternating spiral character matrix in O(1) space?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'O(1) Space Palindrome Partition Check, In-Place Swapping Hazards, and Large Factorials',
        prompt:
          'Verify whether a string is a valid palindrome ignoring non-alphanumeric characters and case in O(1) extra space, explain when XOR swapping (`a ^= b; b ^= a; a ^= b`) fails catastrophically, and compute 100! without 64-bit integer overflow.',
        whyAsked:
          'Combines classic SuperCoder numeric/string constraints with hidden C++/Java memory-aliasing and overflow bugs.',
        answerHtml:
          '<p><strong>1. In-Place Two-Pointer Palindrome:</strong> Advance <code>left</code> and <code>right</code> inward, skipping non-alphanumerics, comparing lowercase values in <code>O(N)</code> time and <code>O(1)</code> space without creating a filtered copy string.</p><p><strong>2. XOR Swap Aliasing Bug:</strong> When swapping <code>arr[i]</code> and <code>arr[j]</code> in-place via XOR, if <code>i == j</code> (same memory location!), <code>arr[i] ^= arr[i]</code> immediately zeroes out the element permanently! Guard with <code>if (i != j)</code>—or simply use a temp variable, which modern compilers allocate in a register faster than 3 dependent XORs.</p><p><strong>3. Large Factorials (100!):</strong> <code>20!</code> fits in unsigned 64-bit; <code>21!</code> overflows. Store digits in reverse order inside an integer array (or <code>BigInteger</code> in Java), multiplying each digit by <code>k</code> while propagating carry outward: <code>O(N * digits)</code> time.</p>',
        followUp:
          'If you only need the number of trailing zeros in N! (for N = 10^9) or N! % 10^9 + 7, how fast can you compute both?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'Constructor Chaining, Dynamic vs Static Polymorphism, and Abstract vs Concrete Class Design',
        prompt:
          'Design a payment-processing class hierarchy demonstrating constructor chaining (this/super), compile-time vs run-time polymorphism, and explain why Java prohibits multiple class inheritance even if both parent classes have identical constructors.',
        whyAsked:
          'Tech Mahindra panels test practical OOP modeling—expecting candidates to write clean multi-class code rather than reciting textbook bullet points.',
        answerHtml:
          '<p>Model an abstract base <code>PaymentProcessor</code> holding common immutable fields (<code>transactionId</code>, <code>amount</code>) initialized via constructor, and abstract <code>authorize()</code> overridden by <code>UpiProcessor</code> and <code>CardProcessor</code>.</p><ul><li><strong>Constructor Chaining:</strong> Subclass constructors invoke <code>super(txId, amount)</code> or delegate overloaded constructors via <code>this(txId, amount, "INR")</code>. Chaining guarantees parent invariants initialize before child logic runs.</li><li><strong>Compile-Time vs Run-Time Polymorphism:</strong> Overloaded helpers like <code>pay(double amt)</code> vs <code>pay(double amt, String promo)</code> resolve statically at compile time. Calling <code>processor.authorize()</code> on a <code>PaymentProcessor</code> reference resolves dynamically at runtime via the object\'s vtable/klass pointer to <code>UpiProcessor</code> or <code>CardProcessor</code>.</li><li><strong>Encapsulation:</strong> Validate positive amounts inside constructor/setters rather than exposing public mutable fields.</li></ul>',
        followUp:
          'What happens if a parent class defines only a parameterized constructor and the child class omits an explicit `super(...)` call?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Nth Highest Salary, Referential Integrity Cascades, and Correlated Join Aggregations',
        prompt:
          'Given Customers, Orders, and OrderItems tables with Foreign Keys, explain how referential integrity blocks orphan records, write a query returning the 3rd highest distinct order value per customer, and diagnose why GROUP BY fails when selecting non-aggregated columns.',
        whyAsked:
          'SQL verification in Tech Mahindra interviews consistently mixes Nth-ranking logic with JOIN semantics and GROUP BY strictness.',
        answerHtml:
          '<p><strong>Referential Integrity:</strong> Foreign Keys guarantee every <code>Orders.customer_id</code> matches an existing <code>Customers.customer_id</code> (or is <code>NULL</code> if allowed), blocking invalid inserts and preventing orphaned child records when parents are updated/deleted via <code>RESTRICT</code>, <code>CASCADE</code>, or <code>SET NULL</code>.</p><ul><li><strong>3rd Highest Distinct Order Per Customer:</strong><pre><code>WITH DistinctOrders AS (\n  SELECT DISTINCT customer_id, total_amount FROM Orders\n), Ranked AS (\n  SELECT customer_id, total_amount,\n         DENSE_RANK() OVER (PARTITION BY customer_id ORDER BY total_amount DESC) AS rnk\n  FROM DistinctOrders\n)\nSELECT customer_id, total_amount FROM Ranked WHERE rnk = 3;</code></pre>Note the explicit <code>DISTINCT</code> CTE before <code>DENSE_RANK()</code> if duplicate amounts per customer shouldn\'t occupy duplicate ranks—actually <code>DENSE_RANK()</code> already handles ties identically across distinct values, so the CTE ensures clean clarity.</li><li><strong>ONLY_FULL_GROUP_BY Rule:</strong> Every non-aggregated column in <code>SELECT</code> must appear in <code>GROUP BY</code> (or be functionally dependent on the grouped primary key), otherwise SQL doesn\'t know which arbitrary row value inside the group to emit.</li></ul>',
        followUp:
          'What is the difference between a Composite Primary Key and a Surrogate Key with a separate UNIQUE constraint on those columns?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Inner vs Outer Joins, Self-Joins for Hierarchical Trees, and Composite Index Ordering',
        prompt:
          'Given an Employee(emp_id, name, manager_id, salary) self-referencing table, write a single SQL query listing every employee alongside their manager\'s name (including the CEO who has NULL manager_id) and find employees who earn strictly more than their direct manager.',
        whyAsked:
          'Self-joins test whether candidates truly grasp table aliasing and NULL preservation in LEFT JOINs.',
        answerHtml:
          '<p>Alias the same table twice (<code>e</code> for employee, <code>m</code> for manager) so each row joins against its parent supervisor row.</p><pre><code>SELECT e.name AS employee_name,\n       COALESCE(m.name, \'TOP_EXEC\') AS manager_name,\n       e.salary AS emp_salary,\n       m.salary AS mgr_salary\nFROM Employee e\nLEFT JOIN Employee m ON e.manager_id = m.emp_id;</code></pre><ul><li><strong>Out-Earning Manager Query:</strong> Change to <code>INNER JOIN Employee m ON e.manager_id = m.emp_id WHERE e.salary &gt; m.salary</code> (CEO has no manager to out-earn).</li><li><strong>Indexing Impact:</strong> Adding an index on <code>Employee(manager_id)</code> accelerates recursive organizational hierarchy queries and prevents slow self-join scans.</li></ul>',
        followUp:
          'How do you traverse an arbitrary-depth org chart (find all indirect reports under a VP) using a SQL Recursive CTE (`WITH RECURSIVE`)?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Two-Sum Sorted vs Unsorted Variants, Frequency Counting, and Subarray Zero-Sum Detection',
        prompt:
          'Given an unsorted array of N integers (positives and negatives), determine if a contiguous subarray sums to 0, count all pairs summing to target K handling duplicate values accurately, and explain the space-time tradeoff vs sorting + two pointers.',
        whyAsked:
          'Checks clean HashMap invariant handling—duplicate counts in pair-sum trip up many SuperCoder interviewees.',
        answerHtml:
          '<p><strong>1. Zero-Sum Contiguous Subarray (O(N) Time &amp; Space):</strong> Accumulate <code>prefixSum</code> and store seen values in a <code>HashSet</code> initialized with <code>0</code>. If <code>prefixSum</code> repeats (already in set), the subarray between the previous occurrence and current index sums to <code>0</code>.</p><p><strong>2. Pair Count Summing to K With Duplicates (O(N)):</strong></p><ul><li>Maintain a running frequency map <code>freq</code> as you scan left-to-right (do NOT pre-populate everything first, or you double-count pairs and self-match <code>K/2</code>).</li><li>At element <code>x</code>, add <code>freq.getOrDefault(K - x, 0)</code> to <code>count</code>, <em>then</em> increment <code>freq[x]</code>.</li><li><strong>Tradeoff:</strong> Sorting + two pointers uses <code>O(1)</code> extra space (in-place sort) and <code>O(N log N)</code> time, whereas hashing uses <code>O(N)</code> space for <code>O(N)</code> time.</li></ul>',
        followUp:
          'How do you count all contiguous subarrays (not just existence) whose sum is divisible by K when negative numbers exist?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'OS Thread Synchronization, Deadlock Avoidance, and Virtual Memory Thrashing',
        prompt:
          'Explain what causes Thrashing in an OS paging system, how Working Set monitoring stops it, and compare Busy Waiting (spinlocks) vs Blocking (mutex/condition variables) on single-core vs multi-core CPUs.',
        whyAsked:
          'SuperCoder CS MCQs and TR panels test OS performance pathologies beyond basic definitions.',
        answerHtml:
          '<p><strong>Thrashing:</strong> Occurs when active processes require more physical RAM frames than available—the OS spends more time swapping pages between RAM and disk than executing instructions, causing CPU utilization to plummet while disk I/O saturates. Fix via <strong>Working Set Model</strong> (tracking each process\'s active page window over time <code>Δ</code> and suspending/swapping out entire processes when total working set exceeds RAM frames).</p><ul><li><strong>Spinlocks vs Blocking Mutex:</strong> A spinlock keeps the thread spinning in a tight CPU loop; on a <strong>single-core CPU</strong>, spinning starves the lock-holder until the scheduler preempts the spinner, wasting an entire time quantum! Spinlocks only pay off on <strong>multi-core CPUs</strong> when expected lock-hold duration is shorter than two context switches (microseconds). For longer waits or I/O, always use a blocking mutex + condition variable.</li></ul>',
        followUp:
          'Why does increasing the degree of multiprogramming initially boost CPU utilization and then suddenly collapse it into thrashing?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Diagnosing Project Bottlenecks: Pagination, File Upload Streaming, and Connection Leaks',
        prompt:
          'In your capstone web application, listing 100k records crashes browser memory and uploading large files spikes server RAM to 100%. Explain how you refactor both using keyset pagination and buffered streaming, plus how you catch unclosed DB connections.',
        whyAsked:
          'Tech Mahindra interviewers directly ask "What was the hardest bottleneck in your project and how did you fix it?"',
        answerHtml:
          '<p><strong>1. OFFSET vs Keyset (Cursor) Pagination:</strong> Loading all rows crashes client RAM; traditional <code>OFFSET 90000 LIMIT 20</code> forces the DB to scan and discard 90,000 rows on every page. Refactor to <strong>Keyset Pagination</strong>: <code>WHERE (created_at, id) &lt; (:lastTime, :lastId) ORDER BY created_at DESC, id DESC LIMIT 20</code>, maintaining constant <code>O(log N)</code> index seek performance at any depth.</p><p><strong>2. Streaming Uploads:</strong> Never buffer entire multipart uploads in byte arrays; stream chunks directly from request input stream to S3/object storage or disk using bounded 64KB buffers.</p><p><strong>3. Leak Detection:</strong> Wrap all connections/streams in try-with-resources, enable pool leak-detection thresholds (e.g., Hikari <code>leakDetectionThreshold</code>), and track open connection gauges in metrics.</p>',
        followUp:
          'What is the limitation of Keyset Pagination when users want to jump directly to "Page 42" in an admin dashboard?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'Garbage Collection, Memory Leaks in Java/Python, and Shallow vs Deep Copy Bugs',
        prompt:
          'Distinguish Shallow Copy vs Deep Copy when cloning objects containing nested mutable collections, and explain how memory leaks still happen in garbage-collected languages like Java or Python.',
        whyAsked:
          'Evaluates everyday bug-prevention knowledge in object mutation and memory retention.',
        answerHtml:
          '<p><strong>Shallow vs Deep Copy:</strong> Shallow copying (e.g., default <code>Object.clone()</code> or Python <code>copy.copy()</code>) duplicates primitive fields and copies <em>references</em> to nested objects—mutating a list inside the clone silently corrupts the original! Deep copying recursively duplicates every nested mutable object (via copy constructors, serialization, or defensive copying).</p><ul><li><strong>GC Memory Leaks:</strong> Garbage collectors reclaim <em>unreachable</em> objects, not logically unused ones. Leaks happen via: (1) unbounded static <code>HashMap</code> caches without eviction/WeakReferences, (2) unclosed JDBC/file resources retaining native buffers, (3) inner non-static classes or lambdas capturing outer Activity/Controller references, and (4) <code>ThreadLocal</code> variables not cleared via <code>.remove()</code> on pooled worker threads.</li></ul>',
        followUp:
          'How do `WeakReference` and `WeakHashMap` allow building caches that automatically release entries under memory pressure?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'REST API Design, Idempotent Methods, and Status Codes Under Validation vs Auth Failures',
        prompt:
          'Design clean REST endpoints for an Inventory Order API covering 400 vs 401 vs 403 vs 409 vs 422 status codes, and explain why GET must be safe and idempotent while POST is neither.',
        whyAsked:
          'Verifies backend engineering hygiene across Tech Mahindra full-stack and enterprise integration projects.',
        answerHtml:
          '<p><strong>HTTP Method Semantics:</strong></p><ul><li><code>GET</code>: <strong>Safe</strong> (no server state mutation) and <strong>Idempotent</strong> (caching/retries safe).</li><li><code>PUT</code> &amp; <code>DELETE</code>: Not safe, but <strong>Idempotent</strong> (repeating the exact same PUT payload or DELETE call leaves the server resource in the same final state).</li><li><code>POST</code>: Neither safe nor idempotent (repeating creates duplicate resources unless guarded by an <code>Idempotency-Key</code>).</li></ul><p><strong>Precise Status Codes:</strong> <code>400</code> (malformed JSON/syntax), <code>401</code> (missing/invalid authentication credentials), <code>403</code> (authenticated, but lacks RBAC permission), <code>409</code> (state conflict—e.g., duplicate email or optimistic lock version mismatch), <code>422</code> (syntactically valid JSON failing semantic business validation).</p>',
        followUp:
          'Compare `PUT` (full resource replacement) vs `PATCH` (partial modification)—why is `PATCH` not automatically idempotent?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Consistency Across Psychometric Profiles, Automated Spoken Checks, and Rotational Shift Readiness',
        prompt:
          'Tech Mahindra pairs its SuperCoder test with a consistency psychometric section and an automated spoken English round, followed by HR checks on service agreements and rotational shifts. How do you ensure clear technical articulation and demonstrate authentic readiness for enterprise delivery constraints?',
        whyAsked:
          'Addresses Tech Mahindra\'s specific hiring filters where strong coders get eliminated in communication or inconsistent HR/psychometric responses.',
        answerHtml:
          '<p><strong>Communication &amp; Psychometric Discipline:</strong></p><ul><li><strong>Consistency Assessment:</strong> Psychometric tools repeat equivalent behavioral scenarios with inverted phrasing to detect contradictions. Answer honestly and consistently around steady teamwork, accountability, and adherence to process rather than trying to game extreme "perfect" answers.</li><li><strong>Spoken Communication Precision:</strong> In automated and panel interviews, slow down slightly, avoid filler words, and organize technical explanations using <em>Context -> Mechanism -> Tradeoff</em> (2–3 crisp sentences per point).</li><li><strong>Delivery Alignment:</strong> Research the client-services reality upfront—if you are genuinely willing to support rotational shifts, cross-location relocation, and service agreements during initial ramp-up, state it plainly and connect it to your goal of gaining enterprise-scale production exposure.</li></ul>',
        followUp:
          'Describe a challenging team situation where clear communication resolved a technical misunderstanding before it affected delivery.'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Tech Mahindra — SuperCoder Track (Elevated Package)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Cleared R1 Aptitude/Essay, scored above the SuperCoder threshold in R2 (CS MCQs + 2 coding questions + psychometric), passed the automated spoken English check, and cleared a 40-minute Technical + HR loop focused on series optimization, OOP hierarchy, SQL self-joins, and project bottlenecks.',
        rounds: [
          {
            name: 'R1 Aptitude, Verbal & Essay',
            duration: '60 mins',
            summary:
              'Eliminatory screening covering numerical ability, logical puzzles, English grammar, and a 200-word structured essay.',
            actualQuestions: [
              'Essay: Role of automated testing in speeding up enterprise cloud releases.'
            ]
          },
          {
            name: 'R2 SuperCoder Technical Assessment + Psychometric',
            duration: '90 mins',
            summary:
              'Technical MCQs (OS/DBMS/OOP) + 2 coding problems + behavioral consistency questionnaire.',
            actualQuestions: [
              'Generate Nth term of interleaved exponential series modulo 10^9 + 7 in O(1) space.',
              'Print concentric numeric matrix pattern without 2D array allocation.'
            ]
          },
          {
            name: 'R3 Automated Spoken English + Technical/HR Loop',
            duration: '55 mins',
            summary:
              '15-minute automated listen-and-repeat/extempore voice round followed by a 40-minute combined TR+HR video panel.',
            actualQuestions: [
              'Design a class hierarchy showing constructor chaining and runtime polymorphism.',
              'Write SQL self-join to find employees earning more than their manager.',
              'Explain keyset vs offset pagination bottleneck in your web project.',
              'Confirm readiness for 2-year service agreement and rotational shifts.'
            ]
          }
        ],
        takeaways: [
          'Never use floating-point Math.pow() in SuperCoder series problems—use integer modular arithmetic.',
          'Take R3 Automated Spoken English seriously in a quiet room with a clear mic; voice clarity eliminates good coders.',
          'Know SQL self-joins, DENSE_RANK(), and your own project bottlenecks inside out.'
        ]
      },
      {
        trackLabel: 'On-Campus Tech Mahindra — Regular SDE Offer',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium',
        verdict: 'Offer Extended',
        overview:
          'Solved 1.5/2 coding problems in R2 and converted the standard engineering track through strong OOP fundamentals, basic DSA logic, and confident HR alignment.',
        rounds: [
          {
            name: 'R1 & R2 Online Screening',
            duration: '150 mins',
            summary:
              'Cleared R1 aptitude/essay and R2 CS MCQs + 1 full coding problem (palindrome ignoring punctuation in O(1) space).',
            actualQuestions: [
              'Check alphanumeric palindrome ignoring case in O(1) space.',
              'Compute factorial of N <= 100 avoiding 64-bit overflow.'
            ]
          },
          {
            name: 'R3 Spoken English + Technical Panel',
            duration: '45 mins',
            summary:
              '15m automated English check + 30m TR covering OOP pillars, array pair-sum duplicates, and SQL JOINs.',
            actualQuestions: [
              'Count pairs summing to K with duplicate values in O(N).',
              'Difference between Shallow Copy and Deep Copy with a mutable list example.',
              'Compare INNER, LEFT, and RIGHT JOIN with NULL key behavior.'
            ]
          },
          {
            name: 'HR Interview',
            duration: '15 mins',
            summary:
              'Evaluated location flexibility (Pune, Hyderabad, Noida), team adaptability, and service agreement terms.',
            actualQuestions: [
              'Are you open to support/testing profiles initially before transitioning to core dev?',
              'Describe how you handle tight exam + project deadlines simultaneously.'
            ]
          }
        ],
        takeaways: [
          'For SuperCoder vs Regular, getting 100% on both R2 coding problems is key—practice O(1) space simulation and matrix math.',
          'Do not overthink psychometric questions; stay consistent across repeated scenario prompts.',
          'Be ready to explain Shallow vs Deep Copy and basic GC leaks cleanly.'
        ]
      },
      {
        trackLabel: 'Off-Campus SuperCoder Drive — Eliminated at R3 Voice / TR Calibration',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared R1 and R2 coding cleanly, barely scraped past the spoken English cutoff due to noisy audio/hesitation, and got rejected in TR after failing to explain SQL GROUP BY rules, XOR swap aliasing, and project REST status codes.',
        rounds: [
          {
            name: 'R1 & R2 Assessments',
            duration: '150 mins',
            summary:
              'Solved both coding questions cleanly using Java BigInteger and two-pointer logic.',
            actualQuestions: [
              'Subarray zero-sum detection with negative integers.',
              'Large factorial digit sum calculation.'
            ]
          },
          {
            name: 'R3 Automated Spoken English',
            duration: '15 mins',
            summary:
              'Background noise and rushed repetition lowered automated pronunciation/fluency score.',
            actualQuestions: [
              'Listen & repeat sentences + 60-second extempore topic on remote collaboration.'
            ]
          },
          {
            name: 'Technical Panel Interview',
            duration: '30 mins',
            summary:
              'Struggled when probed on SQL aggregation errors, REST idempotency, and OS thrashing.',
            actualQuestions: [
              'Why does `SELECT name, dept_id, MAX(salary) FROM Emp GROUP BY dept_id` fail in strict SQL?',
              'Explain why `PUT` is idempotent while `POST` is not, and contrast 401 vs 403.',
              'What happens when you XOR-swap `arr[i]` and `arr[j]` when `i == j`?'
            ]
          }
        ],
        takeaways: [
          'Always take automated AI voice tests on a wired headset in a silent room—pausing mid-sentence or background static triggers fails.',
          'Passing coding OAs does not carry you through TR if SQL and Core CS answers are shaky.',
          'Review REST HTTP idempotency and strict `GROUP BY` semantics before any backend-oriented TR.'
        ]
      }
    ]
  },

  ltimindtree: {
    qa: [
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Hard',
        title: 'HashMap Internal Mechanics: Bucketing, Load Factor Resize, Hash Flooding, and Treeification',
        prompt:
          'Trace step-by-step what happens inside Java\'s HashMap when put(K, V) executes: hash spreading (`h ^ (h >>> 16)`), index mapping (`(n - 1) & hash`), collision handling, resizing at load factor 0.75, and Red-Black Tree conversion at threshold 8.',
        whyAsked:
          'HashMap internals is the signature deep-dive question in LTIMindtree Ignite & Edge Java panels; superficial answers fail immediately.',
        answerHtml:
          '<p><code>HashMap</code> backs its key-value entries with an array of <code>Node&lt;K,V&gt;</code> buckets sized strictly to powers of two (default initial capacity 16, load factor 0.75, resize threshold 12).</p><ul><li><strong>Hash Perturbation:</strong> Java computes <code>(key == null) ? 0 : (h = key.hashCode()) ^ (h &gt;&gt;&gt; 16)</code>. XORing upper 16 bits into lower 16 bits prevents collisions when keys vary only in high-order bits while bucket masking <code>(n - 1) &amp; hash</code> inspects only low bits.</li><li><strong>Collision &amp; Treeification:</strong> Colliding entries append to the bucket\'s linked list. If a bucket reaches <code>TREEIFY_THRESHOLD = 8</code> <em>and</em> table capacity &gt;= <code>64</code> (otherwise it resizes first!), the bucket converts into a Red-Black Tree ordered by hash (with tie-breakers via <code>Comparable</code> or <code>identityHashCode</code>), guaranteeing <code>O(log N)</code> worst-case lookup. If deletions shrink a tree bucket to <code>UNTREEIFY_THRESHOLD = 6</code>, it reverts to a linked list.</li><li><strong>Power-of-2 Resize Trick:</strong> When capacity doubles from <code>n</code> to <code>2n</code>, each entry either stays at <code>idx</code> or shifts cleanly to <code>idx + n</code> depending solely on one bit (<code>(e.hash &amp; oldCap) == 0</code>), avoiding full modulo rehashing!</li></ul>',
        followUp:
          'Why is the default load factor 0.75 instead of 0.5 or 1.0 (Poisson distribution collision probabilities), and why do HashMap keys ideally need to be immutable?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Java 8 Functional Interfaces, Lambda Variable Capture Rules, and Stream Lazy Evaluation Pipelines',
        prompt:
          'Explain why lambdas can only capture "effectively final" local variables while mutating instance fields freely. Write a single Java 8 Stream pipeline to group Employees by department, keep only departments with >= 3 people, and return the top earner name per department without intermediate collection passes.',
        whyAsked:
          'LTIMindtree panels routinely pair Java 8 theoretical traps (effectively final, `@FunctionalInterface`) with live Stream coding.',
        answerHtml:
          '<p><strong>Why Effectively Final Captures:</strong> Local variables live on a thread\'s stack frame and disappear once the enclosing method returns, whereas the lambda object may outlive that stack frame (e.g., passed to an executor thread). Java copies local variables into the synthetic lambda instance by value; requiring them to be <em>effectively final</em> avoids confusing race illusions where mutating a copied primitive wouldn\'t update the original stack variable.</p><ul><li><strong>Stream Laziness &amp; Pipeline:</strong> Intermediate operations (<code>filter</code>, <code>map</code>, <code>flatMap</code>) build a pipeline lazily and execute <em>zero</em> work until a terminal operation (<code>collect</code>, <code>findFirst</code>, <code>reduce</code>) triggers fused vertical iteration—short-circuiting early on <code>findFirst()</code>.</li><li><strong>Single-Pass Grouping Query:</strong><pre><code>Map&lt;String, Optional&lt;Employee&gt;&gt; topByDept = employees.stream()\n  .collect(Collectors.groupingBy(\n    Employee::getDept,\n    Collectors.maxBy(Comparator.comparingDouble(Employee::getSalary))\n  ));</code></pre>To filter departments with <code>&gt;= 3</code> employees cleanly, use <code>Collectors.collectingAndThen</code> or chain a second stream over <code>entrySet()</code> after grouping into <code>List&lt;Employee&gt;</code>.</li></ul>',
        followUp:
          'Contrast `map()` vs `flatMap()` on nested collections, and explain when `parallelStream()` actually degrades performance vs sequential streams.'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'ArrayList vs LinkedList Memory Locality, Random Access Cost, and Iterator Fail-Fast Mechanics',
        prompt:
          'Even though LinkedList deletes from the middle in O(1) once positioned, explain why ArrayList outperforms LinkedList in almost every real benchmark—including middle insertions for realistic sizes. Also explain how modCount triggers ConcurrentModificationException.',
        whyAsked:
          'Exposes candidates who recite textbook Big-O ("LinkedList = O(1) insert, ArrayList = O(N)") without understanding CPU cache lines and traversal cost.',
        answerHtml:
          '<p><strong>CPU Cache Locality &amp; Memory Footprint:</strong></p><ul><li><code>ArrayList</code> stores elements contiguously inside a backing <code>Object[]</code> (4–8 bytes per reference), benefiting from hardware spatial prefetching and L1/L2 CPU cache hits. Shifting elements during mid-array insertion uses native <code>System.arraycopy()</code> (SIMD vectorized memory move).</li><li><code>LinkedList</code> allocates a separate heap <code>Node</code> object (~24–40 bytes per element including object header + <code>prev</code>/<code>next</code> pointers), scattering nodes across heap memory, causing constant CPU cache misses and GC pressure. Moreover, locating index <code>i</code> takes <code>O(N)</code> pointer chasing before any <code>O(1)</code> relink!</li><li><strong>Fail-Fast Iterators:</strong> Collections maintain a structural counter <code>modCount</code>. An iterator snapshots <code>expectedModCount</code> upon creation; modifying the list directly inside a <code>for-each</code> loop increments <code>modCount</code> without updating <code>expectedModCount</code>, throwing <code>ConcurrentModificationException</code> on the next step. Use <code>Iterator.remove()</code> or <code>removeIf()</code> safely.</li></ul>',
        followUp:
          'Why is `ArrayDeque` faster and lighter than both `Stack` and `LinkedList` when implementing a LIFO stack or FIFO queue in Java?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Word Frequency Ranking, Single-Pass Second Largest Element, and Tie-Breaking Comparators',
        prompt:
          'Given a paragraph string of up to 10^5 words, print the top K most frequent words sorted by descending frequency and ascending lexicographical order on ties. Separately, find the strictly second largest distinct element in an integer array in a single pass handling negative values and all-equal edge cases.',
        whyAsked:
          'Standard live screen-share coding tasks in LTIMindtree technical rounds—candidates lose points on tie-breaking and all-equal array edge cases.',
        answerHtml:
          '<p><strong>1. Top-K Frequent Words (O(N log K)):</strong> Count normalized words into a <code>HashMap&lt;String, Integer&gt;</code>. Use a size-<code>K</code> min-heap whose comparator puts the <em>least</em> desirable element at the top so it gets evicted first: lowest frequency first, and on equal frequency, <em>lexicographically larger</em> word first (<code>b.compareTo(a)</code>)! Pop and reverse at the end.</p><p><strong>2. Single-Pass 2nd Largest Distinct Element:</strong></p><ul><li>Initialize <code>first = Long.MIN_VALUE</code>, <code>second = Long.MIN_VALUE</code> (using <code>long</code> or boolean flags avoids collision if the array contains <code>Integer.MIN_VALUE</code>!).</li><li>For each <code>x</code>: if <code>x &gt; first</code>, set <code>second = first; first = x;</code> else if <code>x &gt; second &amp;&amp; x != first</code>, set <code>second = x;</code>.</li><li><strong>Edge Case:</strong> Notice <code>x != first</code> guarantees duplicates of the maximum do not falsely overwrite <code>second</code>. If <code>second</code> was never updated (e.g., <code>[5, 5, 5]</code> or length &lt; 2), return "no second largest".</li></ul>',
        followUp:
          'If the word stream is too massive to fit in RAM (billions of words), how do Count-Min Sketch or MapReduce partitioning solve Top-K?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Deduplicating Dirty Tables, Orphaned Row Reconciliation, and DENSE_RANK Nth Salary',
        prompt:
          'Write production-safe SQL queries to: (1) find rows present in Table_A but missing or mismatched in Table_B (full diff reconciliation), (2) delete duplicate rows preserving only the latest record per email, and (3) fetch the Nth highest distinct salary per department.',
        whyAsked:
          'LTIMindtree places unusually heavy emphasis on hands-on SQL debugging—especially table diffs and duplicate cleanup used in enterprise ETL/data projects.',
        answerHtml:
          '<p><strong>1. Table Diff / Mismatch &amp; Orphan Query:</strong></p><pre><code>SELECT COALESCE(a.id, b.id) AS id,\n       CASE WHEN b.id IS NULL THEN \'MISSING_IN_B\'\n            WHEN a.id IS NULL THEN \'EXTRA_IN_B\'\n            ELSE \'VALUE_MISMATCH\' END AS diff_type\nFROM TableA a\nFULL OUTER JOIN TableB b ON a.id = b.id\nWHERE a.id IS NULL OR b.id IS NULL OR a.amount &lt;&gt; b.amount;</code></pre><p><strong>2. Safe Deduplication Keeping Latest Record:</strong></p><pre><code>WITH Ranked AS (\n  SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY updated_at DESC, id DESC) AS rn\n  FROM Users\n)\nDELETE FROM Users WHERE id IN (SELECT id FROM Ranked WHERE rn &gt; 1);</code></pre><p><strong>3. Nth Highest Distinct Salary Per Dept:</strong> Use <code>DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC)</code> filtered by <code>WHERE rnk = :N</code> inside an outer CTE.</p>',
        followUp:
          'In MySQL (which lacks FULL OUTER JOIN syntax natively), how do you emulate a FULL OUTER JOIN cleanly without duplicating matched rows?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Index Write Amplification, Selectivity Thresholds, and DELETE vs TRUNCATE vs DROP',
        prompt:
          'Why does a database optimizer sometimes ignore your index and execute a Full Table Scan anyway? Explain index selectivity, composite column ordering (leftmost prefix rule), and compare DELETE, TRUNCATE, and DROP across storage and logging.',
        whyAsked:
          'Tests whether candidates understand query planner cost models instead of blindly adding indexes to every column.',
        answerHtml:
          '<p><strong>Why Optimizers Skip Indexes:</strong> Accessing rows via a secondary non-clustered index requires random B+Tree leaf lookups followed by random heap/clustered table lookups. If a predicate has <strong>low selectivity</strong> (e.g., <code>WHERE status = \'ACTIVE\'</code> matching 40% of rows, or <code>gender = \'M\'</code>), sequential table scanning with large multi-page read-ahead is far faster than random pointer chasing! Similarly, tiny tables or non-sargable expressions (<code>LIKE \'%abc\'</code>, <code>col + 1 = 5</code>) bypass indexes.</p><ul><li><strong>Leftmost Prefix Rule:</strong> An index on <code>(dept_id, role, salary)</code> accelerates queries on <code>(dept_id)</code>, <code>(dept_id, role)</code>, and <code>(dept_id, role, salary)</code>, but generally cannot range-seek <code>(role, salary)</code> directly without <code>dept_id</code>.</li><li><strong>Write Cost:</strong> Each extra index slows down <code>INSERT</code>/<code>UPDATE</code>/<code>DELETE</code> due to tree rebalancing and WAL bloat.</li><li><strong>DELETE/TRUNCATE/DROP:</strong> <code>DELETE</code> is row-logged DML; <code>TRUNCATE</code> is page-deallocating DDL; <code>DROP</code> destroys schema and data entirely.</li></ul>',
        followUp:
          'When ordering columns inside a composite index for `WHERE dept_id = ? AND created_at > ?`, why must equality columns always precede range columns?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'Runtime Dispatch vs Compile-Time Overloading and Abstract Class vs Interface Contracts',
        prompt:
          'Write a small Java hierarchy proving that method overriding uses runtime object type while field access (shadowing) and static methods use compile-time reference type. Explain when an Abstract Class cannot be replaced by an Interface even in Java 17+.',
        whyAsked:
          'Probes subtle Java binding traps (field hiding vs method overriding) often tested on live screen share.',
        answerHtml:
          '<p>In Java, only non-static, non-private, non-final instance methods participate in polymorphic dynamic dispatch (<code>invokevirtual</code>). Instance fields and static methods bind statically at compile time to the declared reference type.</p><pre><code>class Parent {\n  int val = 10;\n  static void greet() { System.out.println("Parent"); }\n  void run() { System.out.println("Parent run"); }\n}\nclass Child extends Parent {\n  int val = 20;\n  static void greet() { System.out.println("Child"); }\n  @Override void run() { System.out.println("Child run"); }\n}\nParent p = new Child();\n// p.val -&gt; 10 (field hiding!), p.greet() -&gt; "Parent", p.run() -&gt; "Child run"</code></pre><p><strong>Abstract Class Advantage:</strong> Interfaces still cannot hold mutable instance state (non-static fields), constructors, or <code>protected</code> helper methods—making Abstract Classes indispensable for shared template state (<strong>Template Method Pattern</strong>).</p>',
        followUp:
          'How do Java 17 `sealed` classes and interfaces tighten domain modeling compared to open inheritance?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Matrix Boundary Rotation, Spiral Traversal, and Bitwise Pseudocode Optimization',
        prompt:
          'Given an N x N matrix, rotate only the outer boundary elements clockwise by K steps in O(N) time and O(1) auxiliary space. Also trace how bitmasks solve subset/parity checks in O(1) per operation.',
        whyAsked:
          'Combines LTIMindtree OA bitwise pseudocode patterns with live boundary-index coding.',
        answerHtml:
          '<p><strong>Outer Ring K-Step Rotation:</strong></p><ul><li>An <code>N x N</code> outer ring contains <code>P = 4 * (N - 1)</code> elements (for <code>N &gt; 1</code>). Reduce <code>K = K % P</code> first so large <code>K</code> (e.g., <code>10^9</code>) runs in <code>O(N)</code> time.</li><li>Either trace each cycle <code>gcd(P, K)</code> times shifting elements in-place in <code>O(1)</code> space, or apply the 3-reversal trick directly using an index-mapping helper <code>ringGet(idx)</code> / <code>ringSet(idx, val)</code> that translates linear ring index <code>0..P-1</code> across top, right, bottom, and left edges!</li><li><strong>Bitwise Tricks:</strong> Swap without temp (careful of aliasing), check parity via <code>(x &amp; 1) == 0</code>, toggle bit <code>k</code> via <code>x ^ (1 &lt;&lt; k)</code>, and clear lowest set bit via <code>x &amp; (x - 1)</code> (Brian Kernighan\'s popcount).</li></ul>',
        followUp:
          'How do you compute the single non-duplicate number in an array where every other number appears exactly 3 times (not 2 times)?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'OS Deadlocks, Memory Fragmentation, and TCP Congestion vs Flow Control',
        prompt:
          'Distinguish Internal vs External Fragmentation in OS memory allocation, and compare TCP Flow Control (rwnd) against TCP Congestion Control (cwnd).',
        whyAsked:
          'LTIMindtree CS rounds test multi-domain fluency across OS and Computer Networks beyond Java and SQL.',
        answerHtml:
          '<p><strong>Fragmentation:</strong></p><ul><li><strong>Internal Fragmentation:</strong> Wasted unused bytes <em>inside</em> an allocated fixed-size block/page (e.g., allocating a 4KB page for a 4.1KB request leaves 3.9KB idle inside the second page).</li><li><strong>External Fragmentation:</strong> Total free RAM is sufficient, yet scattered in small non-contiguous holes between allocated variable-size segments (cured by paging or memory compaction).</li></ul><p><strong>TCP Flow vs Congestion Control:</strong></p><ul><li><strong>Flow Control (Receiver Protection):</strong> Uses the receiver-advertised window (<code>rwnd</code>) in TCP headers so a fast sender never overflows a slow receiver\'s socket buffer.</li><li><strong>Congestion Control (Network Protection):</strong> Uses sender-maintained <code>cwnd</code> (Slow Start, Congestion Avoidance AIMD, Fast Retransmit/Recovery) so senders don\'t collapse intermediate router queues. Actual bytes in flight are bounded by <code>min(rwnd, cwnd)</code>.</li></ul>',
        followUp:
          'Why does TCP cut `cwnd` sharply on a triple-duplicate ACK vs resetting all the way to 1 MSS on a Retransmission Timeout (RTO)?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Thread-Safe Producer-Consumer Pipeline Using BlockingQueue vs Wait/Notify Spurious Wakeups',
        prompt:
          'Implement a bounded Producer-Consumer queue using intrinsic locks (wait/notifyAll). Explain why wait() must ALWAYS sit inside a `while` loop rather than an `if` check, and why `notifyAll()` is safer than `notify()` when multiple producers and consumers share one lock.',
        whyAsked:
          'Core Java concurrency probe distinguishing real multi-threaded fluency from copy-pasted boilerplate.',
        answerHtml:
          '<p><strong>Two Critical Wait/Notify Invariants:</strong></p><ul><li><strong>Always Use `while` (Never `if`):</strong> (1) OS threads can experience <em>spurious wakeups</em> without any notify call; (2) between receiving notification and reacquiring the monitor lock, another consumer thread may steal the last item, leaving the buffer empty again. Re-checking the predicate in a <code>while</code> loop guarantees safety.</li><li><strong>`notifyAll()` vs `notify()`:</strong> Using a single monitor condition for both full and empty waiters risks waking a producer when the buffer is full; if it calls <code>notify()</code> instead of <code>notifyAll()</code>, all consumers remain asleep and the system deadlocks! Production code uses <code>ReentrantLock</code> with two separate <code>Condition</code> queues (<code>notFull</code>, <code>notEmpty</code>)—which is exactly how <code>ArrayBlockingQueue</code> works internally.</li></ul>',
        followUp:
          'How does `ArrayBlockingQueue` compare to `LinkedBlockingQueue` in lock contention (1 lock vs 2 separate put/take locks)?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Spring Boot Dependency Injection Lifecycles, Bean Scopes, and Thread-Safety of Singleton Beans',
        prompt:
          'Spring Beans default to Singleton scope. If 500 concurrent HTTP threads invoke the same @Service singleton bean simultaneously, why doesn\'t data leak across users—and what catastrophic bug happens if a developer adds a mutable instance field to that Service?',
        whyAsked:
          'Directly probes Spring runtime knowledge for Java/Full-Stack Ignite/Edge candidates.',
        answerHtml:
          '<p>Each Spring ApplicationContext instantiates one shared instance of a <code>singleton</code>-scoped bean. Concurrent HTTP threads execute its methods simultaneously on separate thread stacks.</p><ul><li><strong>Why Stateless Beans Are Safe:</strong> Local method variables and parameters reside on each thread\'s private stack. As long as the bean holds only immutable configuration or references to other stateless/thread-safe beans (like <code>JdbcTemplate</code> or a thread-safe pool), concurrent requests never interfere.</li><li><strong>Mutable Field Bug:</strong> Adding an instance field like <code>private User currentUser;</code> creates a shared-memory race condition—User A\'s request overwrites <code>currentUser</code> while User B\'s request is executing, leaking private data!</li><li><strong>DI Best Practice:</strong> Always use <strong>Constructor Injection</strong> over Field Injection (<code>@Autowired</code> on fields) so dependencies are <code>final</code>, mandatory, impossible to leave uninitialized in unit tests, and immediately expose circular dependencies at startup.</li></ul>',
        followUp:
          'What happens if you inject a `prototype`-scoped bean directly into a `singleton` bean—and how do `ObjectProvider` or `@Lookup` solve it?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Live Screen-Share Debugging Under Uncertainty and Adapting Across Cloud/Data Service Lines',
        prompt:
          'During a live screen-share interview, your first code attempt fails an unexpected boundary test case, or a panelist asks how you stay motivated if allocated to a Data Engineering / Cloud Modernization account rather than pure web development.',
        whyAsked:
          'LTIMindtree evaluates live debugging composure and adaptability across enterprise consulting practices.',
        answerHtml:
          '<p>Live-coding recovery tests debugging hygiene more than initial perfection.</p><ul><li><strong>Handling a Live Failing Test:</strong> Never panic or make random blind edits. State the failing input, trace variable states line by line out loud to pinpoint where your invariant broke (e.g., off-by-one boundary or unguarded duplicate), fix the root condition cleanly, and re-verify both the failing case and original happy path.</li><li><strong>Practice Allocation Flexibility:</strong> Frame software engineering around core transferable foundations—data modeling, clean distributed logic, automated testing, and observability—showing enthusiasm to transfer your Java/SQL strengths directly into Spark/ETL, cloud-native microservices, or enterprise integration accounts.</li></ul>',
        followUp:
          'Share an example where stepping back to trace logs systematically saved hours compared to trial-and-error guessing.'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus LTIMindtree — Edge Track (Java 8, HashMap & SQL Deep-Dive)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Cleared the OA (Quant/LR, Bitwise Pseudocode, CS MCQs, 2 Coding Qs) and excelled in a 40-minute live screen-share Technical Interview dominated by Java HashMap internals, Java 8 Streams, and complex SQL diff queries, followed by a smooth 15-minute HR call.',
        rounds: [
          {
            name: 'LTIMindtree Online Assessment',
            duration: '110 mins',
            summary:
              'Timed sections with tricky bitwise pseudocode, DBMS/OS MCQs, and 2 medium coding tasks.',
            actualQuestions: [
              'Word frequency Top-K ranking with lexicographical tie-breakers.',
              'Trace bitwise shift + mask pseudocode snippets.'
            ]
          },
          {
            name: 'Live Screen-Share Technical Interview',
            duration: '40 mins',
            summary:
              'Coded live on notepad/IDE with continuous deep dives into Collections, Streams, and SQL.',
            actualQuestions: [
              'Walk through Java 8 HashMap put(), hash spreading, resize bit-check, and treeification threshold.',
              'Write a Java 8 Stream grouping employees by department and picking the max earner.',
              'Write SQL to reconcile mismatched/missing rows between TableA and TableB, plus delete duplicate emails.',
              'Find 2nd largest distinct element in one pass handling all-equal and negative cases.'
            ]
          },
          {
            name: 'HR Assessment',
            duration: '15 mins',
            summary:
              'Checked relocation flexibility (Mumbai, Bengaluru, Pune, Chennai), shift openness, and career goals.',
            actualQuestions: [
              'How did you handle a challenging deadline in your final-year project?',
              'Confirm readiness for pan-India location allocation.'
            ]
          }
        ],
        takeaways: [
          'LTIMindtree Java panels go unusually deep on HashMap internals (8 threshold, 0.75 load factor, bit-shift resize)—do not settle for shallow definitions.',
          'Practice live Java 8 Stream pipelines (`groupingBy`, `maxBy`, `flatMap`) without IDE autocomplete.',
          'Prepare SQL reconciliation, deduplication CTEs, and `DENSE_RANK()` thoroughly.'
        ]
      },
      {
        trackLabel: 'On-Campus LTIMindtree — Ignite Track (SDE Entry)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium',
        verdict: 'Offer Extended',
        overview:
          'Cleared the OA with 1.5/2 coding problems and strong CS MCQ scores, then converted the Ignite role through clean OOP explanations, live pattern/array coding, and solid SQL fundamentals.',
        rounds: [
          {
            name: 'Online Assessment',
            duration: '110 mins',
            summary:
              'Aptitude, Bitwise pseudocode, OS/CN/DBMS MCQs, plus 2 coding questions.',
            actualQuestions: [
              'Count second largest element in array in single pass.',
              'Matrix boundary traversal.'
            ]
          },
          {
            name: 'Technical Interview',
            duration: '30 mins',
            summary:
              'Tested Core Java OOP, ArrayList vs LinkedList memory tradeoffs, and standard SQL queries.',
            actualQuestions: [
              'Why does ArrayList beat LinkedList in practice despite O(N) shifts?',
              'Demonstrate field hiding vs method overriding with a Parent/Child snippet.',
              'Explain DELETE vs TRUNCATE vs DROP and write Nth highest salary using DENSE_RANK().',
              'Describe your capstone DB schema and API endpoints.'
            ]
          },
          {
            name: 'HR Interview',
            duration: '15 mins',
            summary:
              'Verified academic consistency, communication clarity, and willingness to relocate.',
            actualQuestions: [
              'Why LTIMindtree, and what technologies are you excited to pick up in training?'
            ]
          }
        ],
        takeaways: [
          'Even for standard Ignite tracks, live screen-share coding requires explaining edge cases out loud before typing.',
          'Review ArrayList vs LinkedList cache locality and Collection fail-fast iterators.',
          'Keep SQL fundamentals sharp—LTIMindtree interviewers almost always ask at least 2 live SQL queries.'
        ]
      },
      {
        trackLabel: 'Off-Campus LTIMindtree Drive — Rejected in Technical Round (Key Lessons)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Passed the OA cleanly, but was eliminated in the 35-minute Technical Round after failing live Stream coding, giving incorrect answers on HashMap collisions, and missing why an SQL index might be skipped.',
        rounds: [
          {
            name: 'Off-Campus OA — Aptitude, Pseudocode & CS MCQs',
            duration: '65 mins',
            summary:
              'Cleared Quant/LR, bitwise pseudocode tracing, and DBMS/OS/CN fundamentals.',
            actualQuestions: [
              'Bitwise shift & operator precedence output tracing.',
              'Internal vs External fragmentation and TCP rwnd vs cwnd MCQs.'
            ]
          },
          {
            name: 'Off-Campus OA — Coding Section',
            duration: '45 mins',
            summary:
              'Solved both array/matrix and string coding questions cleanly.',
            actualQuestions: [
              'Rotate outer ring of a matrix by K positions.',
              'Check anagram pairs across strings.'
            ]
          },
          {
            name: 'Technical Interview (Eliminatory)',
            duration: '35 mins',
            summary:
              'Struggled with Java 8 syntax without IDE assistance, missed HashMap treeification, and couldn\'t write duplicate-row deletion SQL.',
            actualQuestions: [
              'Why can a lambda only capture effectively final local variables?',
              'Explain what happens in HashMap when 10 keys hash to the exact same bucket.',
              'Write SQL to delete duplicate rows keeping the latest timestamp.',
              'Why does `WHERE YEAR(order_date) = 2025` skip your index on `order_date`?'
            ]
          }
        ],
        takeaways: [
          'Do not claim Java 8 Streams or Spring Boot on your resume if you cannot write basic Stream collectors on a blank editor.',
          'Know both how indexes work and why optimizers skip them (selectivity, functions on indexed columns).',
          'Practice Producer-Consumer (`wait`/`notifyAll` inside `while`) and Spring singleton thread-safety.'
        ]
      }
    ]
  },

  hexaware: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'In-Place Sorted Array Deduplication (K-Allowed Variant) and Recursive Fibonacci Memoization vs Matrix Power',
        prompt:
          'Remove duplicates in-place from a sorted array so each element appears at most twice (returning the new logical length) in O(N) time and O(1) space. Separately, contrast naive recursive Fibonacci O(2^N), memoized O(N), iterative O(1)-space DP, and O(log N) matrix exponentiation.',
        whyAsked:
          'Hexaware PGET interviews test whether candidates immediately optimize naive exponential recursion and maintain clean slow/fast write pointers in-place.',
        answerHtml:
          '<p><strong>1. In-Place Deduplication (At Most K=2 Copies):</strong> Maintain a write pointer <code>w = 0</code>. Iterate <code>x</code> across the sorted array: if <code>w &lt; 2 || x != nums[w - 2]</code>, write <code>nums[w++] = x</code>. Because the array is sorted, comparing against <code>nums[w - 2]</code> guarantees at most 2 occurrences! Generalizes cleanly to any <code>K</code> via <code>w &lt; K || x != nums[w - K]</code> in <code>O(N)</code> time and <code>O(1)</code> space.</p><p><strong>2. Fibonacci Optimization Hierarchy:</strong></p><ul><li>Naive recursion: <code>O(2^N)</code> time (recomputes overlapping subproblems exponentially) + <code>O(N)</code> call stack.</li><li>Top-down memoization: <code>O(N)</code> time, <code>O(N)</code> space (risks stack overflow for <code>N &gt; 10^5</code>).</li><li>Bottom-up two-variable loop: <code>O(N)</code> time, <code>O(1)</code> space.</li><li>2x2 Matrix Exponentiation <code>[[1,1],[1,0]]^N</code>: <code>O(log N)</code> time, <code>O(1)</code> space—capable of computing <code>F(10^18) % MOD</code> in ~60 steps.</li></ul>',
        followUp:
          'How do you deduplicate an *unsorted* array preserving original relative order if O(1) extra space is mandated vs O(N) space allowed?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'In-Place String Reversal Without Built-in Helpers and Handling Multi-Byte / Surrogate Pair Boundaries',
        prompt:
          'Reverse a mutable string/char array without calling library reverse helpers, then solve the harder twist: reverse ONLY the alphabetic characters while keeping digits and punctuation pinned at their original indices.',
        whyAsked:
          'Hexaware interviewers frequently follow classic "reverse string without helpers" with selective two-pointer constraints to verify live coding agility.',
        answerHtml:
          '<p>Using two converging pointers <code>left = 0</code> and <code>right = n - 1</code> handles both standard and constrained variants in <code>O(N)</code> time and <code>O(1)</code> space.</p><ul><li><strong>Selective Alphabet Reversal:</strong><pre><code>while (left &lt; right) {\n  if (!Character.isLetter(chars[left])) {\n    left++;\n  } else if (!Character.isLetter(chars[right])) {\n    right--;\n  } else {\n    char tmp = chars[left];\n    chars[left++] = chars[right];\n    chars[right--] = tmp;\n  }\n}</code></pre></li><li><strong>Unicode / Surrogate Pair Gotcha:</strong> In UTF-16 (Java <code>char[]</code>) or UTF-8 bytes, reversing raw code units corrupts emojis or surrogate pairs; reversing codepoints requires checking <code>Character.isSurrogate</code> pairs before swapping.</li></ul>',
        followUp:
          'How do you check if two strings are rotations of each other (e.g., "abcde" and "cdeab") in O(N) time without generating all N shifts?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Live OOP Design: Inheritance, Polymorphism, and Composition vs Inheritance Tradeoffs',
        prompt:
          'Live-code a clean Employee Payroll model supporting SalariedEmployee and HourlyContractEmployee using abstract base classes/interfaces and polymorphism. Then explain why Favoring Composition Over Inheritance avoids fragile base-class bugs.',
        whyAsked:
          'Hexaware PGET R3 panels routinely ask candidates to write a complete multi-class OOP snippet live rather than merely defining the 4 pillars.',
        answerHtml:
          '<p><strong>Live Model:</strong> Define an abstract <code>Employee</code> (or <code>Payable</code> interface) holding common validated attributes (<code>id</code>, <code>name</code>) and <code>abstract double calculateMonthlyPay()</code>. Subclasses override <code>calculateMonthlyPay()</code> cleanly so a payroll service sums <code>List&lt;Employee&gt;</code> polymorphically via a single loop without <code>instanceof</code> chains.</p><ul><li><strong>Why Composition Beats Deep Inheritance:</strong> Inheritance creates tight compile-time coupling (Fragile Base Class problem: changing a helper inside <code>Base</code> can silently break subclass overrides—classic example: <code>InstrumentedHashSet</code> extending <code>HashSet</code> double-counts inside <code>addAll()</code> because <code>HashSet.addAll()</code> calls <code>add()</code> internally).</li><li><strong>Composition Fix:</strong> Wrap the dependency as a private field implementing the same interface and delegate explicitly, allowing runtime strategy swapping (<strong>Strategy Pattern</strong>).</li></ul>',
        followUp:
          'Walk through the exact `InstrumentedHashSet` bug when `addAll()` is overridden to increment a counter and call `super.addAll()`.'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Collections Invariants: List vs Set vs Map, LinkedHashSet Ordering, and ConcurrentModification Fixes',
        prompt:
          'Compare ArrayList, HashSet, LinkedHashSet, TreeSet, and HashMap across ordering guarantees, null handling, and time complexities. Demonstrate how mutating a List during iteration fails and contrast 3 safe removal patterns.',
        whyAsked:
          'Tests core Java Collections selection judgment across practical data-processing scenarios.',
        answerHtml:
          '<p><strong>Collection Selection Matrix:</strong></p><ul><li><code>ArrayList</code>: Indexed order, duplicates allowed, <code>O(1)</code> get, <code>O(1)</code> amortized append.</li><li><code>HashSet</code>: Unordered unique elements (backed internally by a <code>HashMap</code> with dummy <code>PRESENT</code> object), <code>O(1)</code> lookup, allows 1 <code>null</code>.</li><li><code>LinkedHashSet</code>: Preserves insertion order using a doubly-linked chain across buckets, <code>O(1)</code> lookup.</li><li><code>TreeSet</code>: Red-Black Tree sorted order, <code>O(log N)</code> ops, forbids <code>null</code> (throws NPE on comparison).</li></ul><p><strong>Safe Removal During Iteration:</strong> Calling <code>list.remove(x)</code> inside a for-each loop throws <code>ConcurrentModificationException</code>. Safe alternatives: (1) <code>Iterator&lt;T&gt; it = list.iterator(); while (it.hasNext()) { if (cond) it.remove(); }</code>, (2) <code>list.removeIf(cond)</code> (Java 8+ optimal, avoids O(N^2) shifting on ArrayList!), or (3) <code>CopyOnWriteArrayList</code> for read-heavy concurrent traversal.</p>',
        followUp:
          'Why is `list.removeIf(predicate)` on an `ArrayList` O(N) overall whereas calling `it.remove()` repeatedly in a loop is O(N^2)?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'Exception Propagation: throw vs throws, Checked Wrapping, and Resource Leak Prevention',
        prompt:
          'Contrast `throw` and `throws` in method signatures and call stacks, explain why throwing a generic `Exception` everywhere hurts callers, and show how try-with-resources eliminates nested try-finally boilerplate.',
        whyAsked:
          'Verifies clean exception contracts expected in Hexaware enterprise Java/Spring deliveries.',
        answerHtml:
          '<p><code>throw</code> is an imperative statement inside a method body that instantiates/raises an exception object immediately, halting normal flow. <code>throws</code> is a declarative clause on a method signature warning callers that checked exceptions may escape so they must either <code>try-catch</code> or propagate further via <code>throws</code>.</p><ul><li><strong>Avoid `throws Exception`:</strong> Declaring broad <code>throws Exception</code> forces every caller to catch generic <code>Exception</code>, blinding them to specific recoverable errors (e.g., <code>FileNotFoundException</code> vs <code>ParseException</code>) and masking unexpected <code>RuntimeException</code> bugs.</li><li><strong>Try-With-Resources:</strong> Any resource implementing <code>AutoCloseable</code> inside <code>try (BufferedReader br = ...)</code> guarantees deterministic closing in reverse order even if exceptions occur, preserving primary exceptions instead of burying them under <code>close()</code> errors.</li></ul>',
        followUp:
          'If a parent interface method has NO `throws` clause, can an implementing class add `throws IOException` or `throws IllegalStateException`?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'String vs StringBuilder vs StringBuffer & JDK/JRE/JVM Runtime Internals',
        prompt:
          'Trace what happens to heap memory when concatenating 50,000 log lines using `+` inside a loop vs `StringBuilder`, explain how javac optimizes single-line `+` using `invokedynamic` (`makeConcatWithConstants`) in Java 9+, and clarify JDK/JRE/JVM roles.',
        whyAsked:
          'Elevates standard String/JVM questions to modern Java bytecode awareness.',
        answerHtml:
          '<p><strong>Loop Concatenation vs Single-Line `+`:</strong> On a single expression (<code>"User " + id + " failed"</code>), modern <code>javac</code> emits <code>invokedynamic</code> calling <code>StringConcatFactory.makeConcatWithConstants</code> (Java 9+), allocating an exact-sized buffer once without intermediate objects. However, across <strong>loop iterations</strong> (<code>res += line</code>), the compiler cannot hoist the builder outside the loop—re-allocating and copying <code>O(N^2)</code> characters! Always instantiate <code>StringBuilder</code> (unsynchronized, fast) outside the loop, reserving <code>StringBuffer</code> only when multiple threads mutate the same builder reference.</p><p><strong>JDK vs JRE vs JVM:</strong> JVM executes bytecode and manages Heap/GC/JIT; JRE bundles JVM + standard runtime class libraries; JDK wraps JRE + <code>javac</code>, <code>jdb</code>, <code>jstack</code>, and packaging tools (Java 11+ ships unified JDK modularized via <code>jlink</code>).</p>',
        followUp:
          'When you initialize `new StringBuilder()`, what is its default capacity, and how does capacity expand when exceeded?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'SQL Command Taxonomy (DDL/DML/DCL/TCL), WHERE vs HAVING, and Nth Salary with Self-Joins',
        prompt:
          'Given Orders(order_id, cust_id, amount, status) and Customers(cust_id, name, city), write one query to find cities whose completed-order revenue exceeds 100k (having at least 3 distinct customers), and another to find the 3rd highest distinct order amount. Explain DDL/DML/DCL differences.',
        whyAsked:
          'Tests combining WHERE pre-filters, HAVING post-aggregate filters, COUNT(DISTINCT), and Nth-rank queries accurately.',
        answerHtml:
          '<p><strong>Combined City Revenue Query:</strong></p><pre><code>SELECT c.city, SUM(o.amount) AS total_rev, COUNT(DISTINCT c.cust_id) AS cust_cnt\nFROM Customers c\nJOIN Orders o ON c.cust_id = o.cust_id\nWHERE o.status = \'COMPLETED\'\nGROUP BY c.city\nHAVING SUM(o.amount) &gt; 100000 AND COUNT(DISTINCT c.cust_id) &gt;= 3;</code></pre><p>Notice <code>o.status = \'COMPLETED\'</code> sits in <code>WHERE</code> (filtering rows before grouping), while aggregate conditions sit in <code>HAVING</code>.</p><ul><li><strong>3rd Highest Distinct Amount:</strong> Use <code>DENSE_RANK() OVER (ORDER BY amount DESC)</code> in a CTE and filter <code>WHERE rnk = 3</code>.</li><li><strong>Command Taxonomy:</strong> DDL (<code>CREATE/ALTER/DROP/TRUNCATE</code>—schema/extent level), DML (<code>SELECT/INSERT/UPDATE/DELETE</code>—row level), DCL (<code>GRANT/REVOKE</code>—permissions), TCL (<code>COMMIT/ROLLBACK/SAVEPOINT</code>—transaction boundaries).</li></ul>',
        followUp:
          'What is the difference between `COUNT(*)`, `COUNT(1)`, and `COUNT(column_name)` when `column_name` contains NULLs?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'Primary Key vs Unique Key vs Foreign Key Constraints and Composite Key Tradeoffs',
        prompt:
          'Compare Primary Key, Unique Key, and Foreign Key across NULL allowance, count per table, automatic index creation, and clustered storage impact. When is a Composite Primary Key better than a Surrogate auto-increment ID?',
        whyAsked:
          'Checks relational modeling accuracy beyond "PK cannot be null, Unique can".',
        answerHtml:
          '<p><strong>Constraint Comparison:</strong></p><ul><li><strong>Primary Key:</strong> At most 1 per table, strictly <code>NOT NULL</code> + unique, creates a clustered index by default in SQL Server/MySQL InnoDB.</li><li><strong>Unique Key:</strong> Multiple allowed per table, creates non-clustered unique indexes, allows NULLs (SQL standard / Postgres / MySQL treat distinct NULLs as non-conflicting so multiple NULLs are permitted; SQL Server historically allowed only 1 NULL unless filtered!).</li><li><strong>Foreign Key:</strong> References a PK or Unique Key in a parent table to enforce referential integrity.</li></ul><p><strong>Composite vs Surrogate PK:</strong> On pure many-to-many junction tables (<code>StudentCourses(student_id, course_id)</code>), a Composite PK <code>(student_id, course_id)</code> enforces uniqueness naturally and saves an extra index/column. For core entities referenced by many child tables (<code>Users</code>), a narrow 8-byte surrogate <code>BIGINT</code> PK keeps secondary indexes compact and avoids cascading updates if business attributes (like email) change.</p>',
        followUp:
          'Why do PostgreSQL `NULL` values in a `UNIQUE(col)` constraint permit multiple NULL rows, and what does `NULLS NOT DISTINCT` (Postgres 15+) change?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Time-Crunched Bitwise Pseudocode & Two-Pointer Subarray Sliding Window Optimization',
        prompt:
          'Given a positive integer array of length N (up to 10^5), find the smallest contiguous subarray length whose sum is >= S, returning 0 if impossible. Also explain how binary search solves it in O(N log N) if non-positive numbers are introduced? Wait—with negatives, why does binary search on prefix sums ALSO break?',
        whyAsked:
          'Tests fast complexity recognition under Hexaware\'s 60-minute OA pressure plus deeper monotonicity checks in TR.',
        answerHtml:
          '<p><strong>Positive-Only Array (O(N) Sliding Window):</strong> Expand <code>right</code> adding <code>nums[right]</code> to <code>sum</code>. While <code>sum &gt;= S</code>, update <code>minLen = min(minLen, right - left + 1)</code> and subtract <code>nums[left++]</code>. Each element enters and leaves the window once: <code>O(N)</code> time, <code>O(1)</code> space.</p><ul><li><strong>Negative Numbers Twist:</strong> If negative numbers exist, prefix sums are no longer monotonically increasing—so both two-pointer shrinking AND simple binary search on prefix sums fail! Instead, solve with a <strong>Monotonic Increasing Deque</strong> storing prefix sums: pop front while <code>pref[i] - pref[dq.peekFirst()] &gt;= S</code> (valid shrinking candidate), and pop back while <code>pref[dq.peekLast()] &gt;= pref[i]</code> (dominated because <code>i</code> is further right with a smaller/equal prefix sum, always yielding a shorter and larger-diff subarray!). Runs in <code>O(N)</code> time and space.</li></ul>',
        followUp:
          'Trace the monotonic deque on `[2, -1, 2]` with `S = 3` to verify why popping from the back does not discard any valid shortest solution.'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'OS Scheduling, Paging vs Segmentation, and Agile SDLC Ceremonies in Client Delivery',
        prompt:
          'Contrast OS Paging vs Segmentation in memory protection and fragmentation, and explain how Agile Scrum handles mid-sprint priority changes or technical debt without breaking sprint velocity.',
        whyAsked:
          'Combines core CS memory concepts with Agile SDLC process fluency tested in Hexaware Technical & EC rounds.',
        answerHtml:
          '<p><strong>Paging vs Segmentation:</strong> Paging divides physical/virtual memory into fixed-size equal blocks (e.g., 4KB frames/pages), eliminating external fragmentation completely and simplifying swap allocation. Segmentation divides memory into logical variable-sized units (Code, Stack, Data) matching program structure and granting clean per-segment read/write/execute permissions, though suffering external fragmentation. Modern x86-64 OSes run flat segments backed by hardware multi-level paging.</p><p><strong>Agile Sprint Discipline:</strong> A Sprint Backlog is locked once committed so teams deliver predictable increments; urgent mid-sprint scope additions require Product Owner negotiation—either swapping out equivalent story points or aborting/re-planning if critical. Technical debt is budgeted continuously (e.g., 15–20% capacity per sprint) or tracked as explicit backlog items tied to measurable reliability risk.</p>',
        followUp:
          'What is the difference between Story Points (relative complexity/effort) and hours, and why shouldn\'t managers compare velocity numbers across two different Scrum teams?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Stateless REST Pagination, Caching Headers (ETag/Cache-Control), and Session Scaling',
        prompt:
          'How do HTTP ETag and If-None-Match save bandwidth for read-heavy API endpoints? And if an application scales from 1 backend instance to 5 instances behind a load balancer, why do in-memory HTTP sessions break without Redis or sticky sessions?',
        whyAsked:
          'Probes practical backend architecture understanding on web projects presented in Hexaware R3/EC rounds.',
        answerHtml:
          '<p><strong>Conditional Caching with ETags:</strong> Server returns <code>ETag: "v42-hash"</code> alongside the JSON payload. Subsequent client requests send <code>If-None-Match: "v42-hash"</code>. If the resource hasn\'t changed, the server returns <code>304 Not Modified</code> with an empty body—saving serialization and network egress bandwidth.</p><p><strong>Multi-Instance Session Scaling:</strong> Storing login sessions in JVM/Node local RAM breaks as soon as Request 1 hits Pod A and Request 2 hits Pod B (returning 401). Sticky sessions (IP/cookie affinity at the load balancer) create uneven hot-spots and drop users whenever a pod restarts. Clean solutions store session state externally in a shared low-latency <strong>Redis cluster</strong> or use cryptographically signed stateless <strong>JWTs</strong>.</p>',
        followUp:
          'How do ETags also prevent the "Lost Update" concurrency problem on `PUT` requests via `If-Match` optimistic locking?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Crisp 60-Second Extempore Framing ("Smart Work vs Hard Work") and Executive Committee (EC) Poise',
        prompt:
          'Hexaware enforces an AI Communication round (including a 1-minute extempore like "Smart work vs Hard work") plus a final Executive Committee (EC) round. Structure a compelling 60-second response on Smart vs Hard Work using an engineering example, and outline how you handle EC stress-testing.',
        whyAsked:
          'Hexaware\'s Mettl AI Communication and EC rounds reject strong programmers who ramble unstructured thoughts or freeze under executive questioning.',
        answerHtml:
          '<p><strong>60-Second Extempore Framework (Hook -> Nuance -> Concrete Example -> Takeaway):</strong></p><ul><li><em>Hook (10s):</em> Hard work supplies raw effort and persistence; smart work directs that effort via prioritization and automation so effort compounds.</li><li><em>Nuance (15s):</em> Neither replaces the other—smart shortcuts without foundational grit yield brittle solutions, while brute-force effort without leverage burns out teams.</li><li><em>Engineering Example (25s):</em> During a project crunch, instead of manually testing 40 API endpoints after every fix (hard work alone), writing an automated Postman/JUnit regression suite upfront (smart work) freed hours for stabilizing edge cases.</li><li><em>Takeaway (10s):</em> Pair disciplined persistence with systematic tooling.</li></ul><p><strong>EC Round Poise:</strong> Executive Committee panelists probe accountability, adaptability across service lines, and genuine motivation for Hexaware\'s cloud/automation focus—keep answers under 90 seconds, concrete, and calm if challenged.</p>',
        followUp:
          'Why should Hexaware hire you for the PGET role over candidates with higher CGPA, and how do you handle constructive criticism?'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Hexaware — PGET (Premier Graduate Engineer Trainee) Offer',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Cleared all 4 stages cleanly: 60q/60m speed-intensive OA + 2 coding problems, Mettl AI Voice & Extempore, a 35-minute live-coding Technical Interview, and a 20-minute Executive Committee (EC) / HR round.',
        rounds: [
          {
            name: 'R1 Speed Aptitude + Pseudocode + Coding',
            duration: '90 mins',
            summary:
              '60 Aptitude/CS/Pseudocode MCQs in 60 minutes (high time crunch) followed by 2 coding problems in 30 minutes.',
            actualQuestions: [
              'Deduplicate sorted array in-place allowing at most 2 copies.',
              'Reverse string letters while keeping punctuation fixed in place.'
            ]
          },
          {
            name: 'R2 Mettl AI Communication Round',
            duration: '20 mins',
            summary:
              'Automated evaluation of sentence repetition, pronunciation, grammar fill-ins, and a 60-second extempore.',
            actualQuestions: [
              'Extempore (60s): Smart work vs Hard work in modern software engineering.'
            ]
          },
          {
            name: 'R3 Technical Interview',
            duration: '35 mins',
            summary:
              'Live OOP modeling in Java, Collections concurrency traps, Fibonacci optimization, and SQL aggregate filtering.',
            actualQuestions: [
              'Write a polymorphic Employee payroll hierarchy live on screen.',
              'Optimize recursive Fibonacci and compute F(N) in O(1) space.',
              'Explain ConcurrentModificationException and contrast removeIf() vs Iterator.remove().',
              'Write SQL to find cities with > 100k completed-order revenue and >= 3 distinct customers.'
            ]
          },
          {
            name: 'R4 Executive Committee (EC) & HR',
            duration: '20 mins',
            summary:
              'Senior leader probed project ownership, relocation readiness (Chennai, Mumbai, Pune, Noida), and bond acceptance.',
            actualQuestions: [
              'Describe a situation where you automated a repetitive task instead of doing it manually.',
              'Confirm willingness for pan-India posting and PGET training evaluations.'
            ]
          }
        ],
        takeaways: [
          'R1 gives barely 1 minute per question across 60 MCQs—skip sluggish puzzles immediately and sweep quick CS/pseudocode first.',
          'Practice speaking fluently for 60 seconds without "um/uh" pauses for the Mettl AI extempore.',
          'Prepare live OOP coding + Collections internals + SQL WHERE/HAVING filtering for R3.'
        ]
      },
      {
        trackLabel: 'On-Campus Hexaware — GET Standard Offer',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium',
        verdict: 'Offer Extended',
        overview:
          'Cleared R1 OA (solved 1.5/2 coding) and R2 AI Communication, followed by a practical 30-minute Technical Round focused on StringBuilder, exception `throw` vs `throws`, and Primary/Unique/Foreign keys.',
        rounds: [
          {
            name: 'R1 OA & R2 Mettl Communication',
            duration: '110 mins',
            summary:
              'Balanced aptitude + 1 complete coding solution (string reversal) + strong AI pronunciation/grammar pass.',
            actualQuestions: [
              'Reverse a string without library helpers and check palindrome.',
              'Extempore: Importance of teamwork in agile sprints.'
            ]
          },
          {
            name: 'R3 Technical Interview',
            duration: '30 mins',
            summary:
              'Assessed Java runtime concepts, SQL constraints, and capstone walk-through.',
            actualQuestions: [
              'Compare String, StringBuilder, and StringBuffer under loop concatenation.',
              'Difference between throw and throws; why avoid `throws Exception`?',
              'Contrast Primary Key, Unique Key, and Foreign Key with NULL behavior.',
              'How does ETag caching work in REST APIs?'
            ]
          },
          {
            name: 'R4 EC / HR Discussion',
            duration: '15 mins',
            summary:
              'Verified family/relocation readiness and motivation for enterprise cloud/testing/dev stacks.',
            actualQuestions: [
              'How do you adapt if trained on Cloud/Data instead of Frontend?'
            ]
          }
        ],
        takeaways: [
          'Mettl AI Communication is strictly eliminatory—use a noise-canceling mic and speak clearly at steady pace.',
          'Know Collection interfaces (`List`, `Set`, `Map`) and exact SQL key/constraint rules.',
          'Keep EC/HR answers concise, honest, and grounded in real project experiences.'
        ]
      },
      {
        trackLabel: 'Off-Campus Hexaware Drive — Rejected in R3 Technical Round',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared R1 and R2 Mettl Communication comfortably, but failed R3 after writing O(2^N) recursive Fibonacci without optimizing, failing to explain `ArrayList` removal during loops, and confusing `WHERE` vs `HAVING`.',
        rounds: [
          {
            name: 'R1 Speed OA (Aptitude, Pseudocode & Coding)',
            duration: '90 mins',
            summary:
              'Cleared speed MCQs and solved 1 full + 1 partial coding task.',
            actualQuestions: [
              'Minimum subarray sum >= S (positive numbers).',
              'In-place string reversal without built-in helpers.'
            ]
          },
          {
            name: 'R2 Mettl AI Communication Assessment',
            duration: '20 mins',
            summary:
              'Passed automated pronunciation, sentence repetition, and 1-minute extempore evaluation.',
            actualQuestions: [
              'Extempore (60s): Continuous learning and upskilling in cloud-native engineering.'
            ]
          },
          {
            name: 'R3 Technical Interview (Eliminatory)',
            duration: '30 mins',
            summary:
              'Panelist pressed on complexity optimization, Java exceptions, and SQL aggregation; candidate fumbled multiple follow-ups.',
            actualQuestions: [
              'Why is naive recursive Fibonacci O(2^N), and how do you bring it down to O(1) space?',
              'Demonstrate what happens when you call `list.remove()` inside a for-each loop and fix it safely.',
              'Why did you use `HAVING status = \'COMPLETED\'` instead of `WHERE` in your SQL query?',
              'What is the difference between `COUNT(*)` and `COUNT(col)` with NULLs?'
            ]
          }
        ],
        takeaways: [
          'Always state time/space complexity immediately and know how to transition recursive solutions to iterative DP.',
          'Review `ConcurrentModificationException` and safe removal idioms (`removeIf`, `Iterator.remove`).',
          'Never place row-level non-aggregated filters inside `HAVING`—always filter rows early in `WHERE`.'
        ]
      }
    ]
  },

  mphasis: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Kadane\'s Maximum Subarray With All-Negative Edge Cases, Bounds Reconstruction, and Circular Wrap Variant',
        prompt:
          'Implement Kadane\'s algorithm returning both the maximum contiguous subarray sum and its exact `[start, end]` indices when all elements may be negative. Then extend it to a circular array where the subarray may wrap around from index N-1 back to 0.',
        whyAsked:
          'Mphasis technical interviews frequently test Kadane\'s algorithm and catch candidates who initialize `maxSum = 0` (failing all-negative inputs) or miss the circular wrap empty-subarray trap.',
        answerHtml:
          '<p><strong>1. Standard Kadane With Indices (All-Negative Safe):</strong></p><ul><li>Initialize <code>currSum = nums[0]</code>, <code>maxSum = nums[0]</code>, <code>currStart = 0</code>, <code>bestL = 0</code>, <code>bestR = 0</code>.</li><li>For <code>i = 1..n-1</code>: if <code>currSum + nums[i] &lt; nums[i]</code> (i.e. <code>currSum &lt; 0</code>), reset <code>currSum = nums[i]; currStart = i;</code> else <code>currSum += nums[i]</code>. Whenever <code>currSum &gt; maxSum</code>, update <code>maxSum = currSum; bestL = currStart; bestR = i;</code>.</li></ul><p><strong>2. Circular Array Variant (O(N) Time, O(1) Space):</strong> A wrapping subarray equals <code>totalSum - minNonWrappingSubarraySum</code>! Compute both <code>maxKadane</code> and <code>minKadane</code> in a single pass. <strong>Critical Edge Case:</strong> If all elements are negative, <code>minKadane == totalSum</code>, making <code>totalSum - minKadane = 0</code> (illegally selecting an empty subarray!). Guard with: <code>return (maxKadane &lt; 0) ? maxKadane : Math.max(maxKadane, totalSum - minKadane);</code>.</p>',
        followUp:
          'How do you adapt Kadane\'s idea to find the maximum sum rectangle in a 2D R x C matrix in O(R^2 * C) time?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Detecting and Unlinking Cycles in Singly Linked Lists Without Memory Leaks or Length-1 Traps',
        prompt:
          'Given a singly linked list whose tail may loop back to any node (including the head itself on a single-node cycle), detect the cycle in O(1) extra space, locate the exact cycle entry, and remove the cycle cleanly.',
        whyAsked:
          'High-frequency Mphasis DSA probe; candidates often break when the cycle connects back to `head` (creating an infinite loop during removal) or when the list has 0 or 1 nodes.',
        answerHtml:
          '<p>Run Floyd\'s fast/slow pointers (<code>slow</code> by 1, <code>fast</code> by 2). If <code>fast == null || fast.next == null</code>, no cycle exists.</p><ul><li><strong>Finding Cycle Start:</strong> Once <code>slow == fast</code>, reset <code>slow = head</code> and advance both <code>slow</code> and <code>fast</code> by 1 step until <code>slow == fast</code>. That node is the cycle entry.</li><li><strong>Unlinking Without Head-Cycle Bugs:</strong> Many buggy implementations advance <code>while (slow.next != fast.next)</code>—which crashes/misses the tail if <code>slow == fast == head</code> right after resetting! Instead, keep <code>entry = slow</code> fixed, set <code>ptr = entry</code>, walk <code>while (ptr.next != entry) ptr = ptr.next;</code>, and set <code>ptr.next = null</code>. This handles 1-node self-loops (<code>head.next = head</code>) and full-list cycles cleanly in <code>O(N)</code> time and <code>O(1)</code> space.</li></ul>',
        followUp:
          'How do you find the length of the cycle in one extra pass once collision occurs, and can you solve cycle removal using hashing if O(N) memory is allowed?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Binary Tree Level-Order Zigzag Traversal, Depth Bounds, and Iterative Pre/In/Post DFS',
        prompt:
          'Implement Level-Order Traversal returning nodes grouped level-by-level in alternating left-to-right / right-to-left (zigzag) order, and also implement iterative Postorder Traversal using a single stack.',
        whyAsked:
          'Mphasis panels test BFS queue level-size snapshotting alongside non-recursive tree traversal mechanics.',
        answerHtml:
          '<p><strong>Zigzag Level-Order BFS:</strong> Use a standard FIFO queue storing tree nodes. At the start of each level, snapshot <code>int sz = q.size()</code>. Pre-allocate a fixed-size array/list of length <code>sz</code> for the current level: fill at index <code>i</code> when <code>leftToRight</code> is true, or at index <code>sz - 1 - i</code> when false—avoiding costly list reversals! Toggle <code>leftToRight = !leftToRight</code> after each level. Runs in <code>O(N)</code> time and <code>O(W)</code> queue space (<code>W</code> = max tree width).</p><ul><li><strong>Single-Stack Iterative Postorder:</strong> Maintain <code>curr</code> and <code>lastVisited</code>. Push left spines down; peek top node <code>peek</code>: if <code>peek.right != null &amp;&amp; lastVisited != peek.right</code>, move <code>curr = peek.right</code>; otherwise visit/pop <code>peek</code> and set <code>lastVisited = peek</code>.</li></ul>',
        followUp:
          'Compute the Right Side View and Vertical Order Traversal of a binary tree without losing top-to-bottom ordering inside identical vertical columns.'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Single-Loop Bidirectional Counting, Two-Pointer Array Rearrangement, and Sliding Window Parity',
        prompt:
          'Given an array of integers, partition even numbers before odd numbers (or count symmetric pair properties) using a single bidirectional loop in O(1) extra space, and analyze stability vs in-place tradeoffs.',
        whyAsked:
          'Mphasis assessments include single-loop bidirectional counting/partitioning twists checking clean pointer invariants.',
        answerHtml:
          '<p><strong>Bidirectional Two-Pointer Partitioning (Unstable, O(1) Space):</strong></p><ul><li>Initialize <code>left = 0</code>, <code>right = n - 1</code>. While <code>left &lt; right</code>: advance <code>left++</code> while <code>A[left]</code> is even; decrement <code>right--</code> while <code>A[right]</code> is odd; if <code>left &lt; right</code>, swap <code>A[left++]</code> and <code>A[right--]</code>.</li><li><strong>Single-Loop Bidirectional Counting:</strong> When counting pairs/palindromic matches from both ends simultaneously, check the middle element once when <code>left == right</code> on odd-length arrays so it isn\'t counted twice or skipped!</li><li><strong>Stability Tradeoff:</strong> Two-pointer swapping is <code>O(N)</code> time and <code>O(1)</code> space, yet <em>unstable</em> (scrambles relative order of evens/odds). Preserving relative order in <code>O(1)</code> space requires block-rotation merge (<code>O(N log N)</code>) or <code>O(N)</code> auxiliary partition buffers.</li></ul>',
        followUp:
          'How do you rearrange an array of equal positives and negatives into alternating `+ , - , + , -` positions while preserving relative order?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'HashMap vs Hashtable Synchronization Costs, Fail-Fast Iterators, and Legacy Enumeration Traps',
        prompt:
          'Contrast HashMap, Hashtable, and ConcurrentHashMap across null handling, lock granularity, iterator semantics, and why Hashtable is considered obsolete even in multi-threaded Java codebases.',
        whyAsked:
          'Classic Mphasis Java question—interviewers expect concrete concurrency bottlenecks rather than just "Hashtable is synchronized and slower".',
        answerHtml:
          '<p><strong>Why Hashtable Is Obsolete:</strong></p><ul><li><strong>Coarse Whole-Map Locking:</strong> Every <code>get()</code>, <code>put()</code>, and <code>size()</code> in <code>Hashtable</code> acquires a single <code>synchronized</code> monitor on the entire object—blocking even pure concurrent readers behind a single thread!</li><li><strong>Broken Compound Operations:</strong> Individual method synchronization does NOT make check-then-act sequences (<code>if (!ht.containsKey(k)) ht.put(k, v)</code>) thread-safe!</li><li><strong>Nulls &amp; Iterators:</strong> <code>Hashtable</code> rejects null keys/values (<code>NullPointerException</code>) and exposes legacy fail-safe-ish <code>Enumeration</code> alongside fail-fast iterators; <code>HashMap</code> permits 1 null key + multiple null values (unsynchronized); <code>ConcurrentHashMap</code> replaces coarse locking with CAS + per-bucket synchronization and <strong>weakly consistent</strong> iterators that never throw <code>ConcurrentModificationException</code>.</li></ul>',
        followUp:
          'What does a "weakly consistent" iterator in `ConcurrentHashMap` guarantee compared to a fail-fast iterator or a snapshot iterator?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Garbage Collection Reachability, Memory Leaks, and Error vs Exception Hierarchy',
        prompt:
          'Explain how the JVM traces live objects from GC Roots, why GC pauses occur, and contrast `java.lang.Error` vs `java.lang.Exception` (Checked vs Unchecked) with real examples of when an application must NOT catch Throwable.',
        whyAsked:
          'Tests foundational JVM stability awareness required for Mphasis enterprise Java projects.',
        answerHtml:
          '<p><strong>GC Reachability &amp; Pauses:</strong> An object becomes eligible for collection when no path exists from any active <strong>GC Root</strong> (live thread local variables/parameters, static class fields, active JNI handles). Young-gen Minor GCs pause application threads briefly (Stop-The-World) to copy live survivors safely without mutator pointer races; Old-gen Major/Full GCs scan much larger regions, spiking latency if humongous objects or memory leaks fill Old Gen.</p><ul><li><strong>Error vs Exception:</strong> Both extend <code>Throwable</code>. <code>Error</code> represents catastrophic JVM/environment failures (<code>OutOfMemoryError</code>, <code>StackOverflowError</code>, <code>NoClassDefFoundError</code>) from which application logic cannot reliably recover. <code>Exception</code> splits into Checked (compile-time enforced external I/O faults) and Unchecked <code>RuntimeException</code> (logic/contract bugs). Catching broad <code>Throwable</code> swallows fatal <code>Error</code>s and leaves JVM threads in corrupted states.</li></ul>',
        followUp:
          'If you override `finalize()` (legacy), how could a bug accidentally "resurrect" an object during GC?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'String Immutability, StringBuffer vs StringBuilder, and ArrayList vs LinkedList Tradeoffs',
        prompt:
          'Demonstrate when StringBuffer\'s method synchronization still fails thread safety on multi-step operations, and compare ArrayList vs LinkedList memory overhead and CPU cache behavior.',
        whyAsked:
          'Checks whether candidates spot subtle compound-race myths around synchronized classes like StringBuffer and Vector.',
        answerHtml:
          '<p><strong>StringBuffer Thread-Safety Myth:</strong> While individual methods like <code>append()</code> on <code>StringBuffer</code> are <code>synchronized</code>, compound operations across two calls (e.g., <code>if (sb.length() &gt; 0) sb.charAt(0)</code>) are NOT atomic without external locking—and sharing a mutable text buffer across threads is usually an architectural smell anyway. Use <code>StringBuilder</code> locally per thread.</p><p><strong>ArrayList vs LinkedList:</strong> <code>ArrayList</code> grows by <code>1.5x</code> (<code>oldCap + (oldCap &gt;&gt; 1)</code>), providing contiguous cache-friendly <code>O(1)</code> random access. <code>LinkedList</code> implements both <code>List</code> and <code>Deque</code>, allocating doubly-linked heap nodes (~32+ bytes overhead each) that fragment cache lines; reserve it rarely, preferring <code>ArrayDeque</code> for queues/stacks and <code>ArrayList</code> for almost everything else.</p>',
        followUp:
          'How does `ArrayList` resize amortized complexity remain O(1) per append despite occasional O(N) array copies?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'try-catch-finally Execution Traps, throw vs throws, and Custom Exception Design',
        prompt:
          'Predict the exact output when a `try` block throws `ArithmeticException`, `catch` throws `NullPointerException`, and `finally` either executes a `return` statement or throws `IllegalStateException`. Also explain exception chaining (`initCause` / constructor wrapping).',
        whyAsked:
          'Mphasis panels regularly test nested exception precedence and exception chaining used in multi-tier enterprise services.',
        answerHtml:
          '<p><strong>Control-Flow Precedence:</strong></p><ul><li>If <code>try</code> throws A, <code>catch</code> throws B, and <code>finally</code> completes normally: exception <strong>B</strong> propagates outward (A is lost unless chained via <code>new NullPointerException(...).initCause(e)</code>).</li><li>If <code>finally</code> ALSO throws C: exception <strong>C</strong> propagates and B is completely lost!</li><li>If <code>finally</code> executes <code>return val</code>: <em>all pending exceptions (A and B) are silently discarded</em> and <code>val</code> returns normally—making <code>return</code> inside <code>finally</code> a severe anti-pattern.</li></ul><p><strong>Exception Chaining:</strong> Always pass the caught lower-level exception as the <code>cause</code> parameter when throwing a higher-level domain exception (<code>throw new PaymentGatewayException("Timeout", sqlEx)</code>) so root stack traces survive in logs.</p>',
        followUp:
          'What happens if a `finally` block modifies a primitive local variable `x = 10` after `try` already executed `return x` (where `x` was 5)?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Multi-Table SQL Joins, 2nd Highest Salary Edge Cases, and PK vs FK vs Unique Key',
        prompt:
          'Given Customers, Orders, and Payments tables, write a query listing all customers whose total successful payments are below $500 (including customers who placed ZERO orders!). Also write 2nd highest salary handling single-row tables, and contrast PK, FK, and Unique constraints.',
        whyAsked:
          'Catches the classic `COALESCE(SUM(...), 0)` mistake on LEFT JOINs where customers with zero orders return NULL instead of 0.',
        answerHtml:
          '<p><strong>Customers Below $500 Including Zero-Order Customers:</strong></p><pre><code>SELECT c.cust_id, c.name,\n       COALESCE(SUM(CASE WHEN p.status = \'SUCCESS\' THEN p.amount ELSE 0 END), 0) AS total_paid\nFROM Customers c\nLEFT JOIN Orders o ON c.cust_id = o.cust_id\nLEFT JOIN Payments p ON o.order_id = p.order_id\nGROUP BY c.cust_id, c.name\nHAVING COALESCE(SUM(CASE WHEN p.status = \'SUCCESS\' THEN p.amount ELSE 0 END), 0) &lt; 500;</code></pre><p>Putting <code>p.status = \'SUCCESS\'</code> inside <code>WHERE</code> would drop zero-order customers! Wrapping in <code>CASE</code> + <code>COALESCE(..., 0)</code> preserves them accurately.</p><ul><li><strong>2nd Highest Salary on 1-Row Table:</strong> <code>SELECT MAX(salary) FROM Emp WHERE salary &lt; (SELECT MAX(salary) FROM Emp)</code> cleanly returns <code>NULL</code>.</li><li><strong>PK vs Unique vs FK:</strong> PK uniquely identifies rows (non-null, 1 per table); Unique prevents duplicate non-null values (multiple per table); FK enforces parent existence across tables.</li></ul>',
        followUp:
          'Why is `SUM(col)` ignoring NULLs useful in SQL aggregations, and when does `AVG(col)` differ from `SUM(col) / COUNT(*)`?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: '1NF to 3NF Normalization, DELETE vs TRUNCATE vs DROP, and Heap vs Stack Memory in OS',
        prompt:
          'Explain why denormalization causes Update, Insertion, and Deletion anomalies, normalize a flat OrderLine table to 3NF, contrast DELETE/TRUNCATE/DROP, and compare OS Stack vs Heap memory.',
        whyAsked:
          'Consolidates Mphasis core DBMS and OS interview checkpoints cleanly.',
        answerHtml:
          '<p><strong>Three Update Anomalies:</strong> Storing <code>(OrderID, ProdID, ProdName, ProdPrice, CustID, CustCity)</code> in one table causes: (1) <em>Update Anomaly</em>—changing a customer\'s city requires updating hundreds of past order rows inconsistently; (2) <em>Insertion Anomaly</em>—cannot register a new product until someone orders it; (3) <em>Deletion Anomaly</em>—deleting the last order for a product erases the product\'s price and name forever.</p><ul><li><strong>3NF Decomposition:</strong> Split into <code>Customers(CustID, CustCity)</code>, <code>Products(ProdID, ProdName, ProdPrice)</code>, <code>Orders(OrderID, CustID)</code>, and <code>OrderItems(OrderID, ProdID, Qty, UnitPriceAtPurchase)</code>.</li><li><strong>OS Stack vs Heap:</strong> Stack holds fast LIFO per-thread call frames/locals (bounded size, auto-reclaimed); Heap holds process-shared dynamic objects (larger, requires GC/free, higher allocation/fragmentation cost).</li></ul>',
        followUp:
          'Notice `UnitPriceAtPurchase` inside `OrderItems` alongside `Products.ProdPrice`—is duplicating price there a normalization violation or intentional historical snapshotting?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium',
        title: 'Agile SDLC Ceremonies, CI/CD Quality Gates, and Handling Production Regression Hotfixes',
        prompt:
          'Walk through how Agile Scrum teams break down user stories, run Sprint Planning vs Retrospectives, enforce automated CI/CD gates before deployment, and handle an urgent P1 bug discovered in production mid-sprint.',
        whyAsked:
          'Mphasis frequently tests Agile SDLC literacy alongside technical coding because freshers join live client Scrum pods immediately after training.',
        answerHtml:
          '<p><strong>Agile Scrum Lifecycle:</strong></p><ul><li><strong>Backlog Refinement &amp; Sprint Planning:</strong> Product Owner prioritizes business value; devs clarify acceptance criteria, estimate relative complexity (Story Points), and commit a realistic Sprint Backlog.</li><li><strong>Daily Standup (15m) &amp; Review/Retro:</strong> Standups unblock dependencies (not status reports to managers); Sprint Review demos working increments to stakeholders; Retrospective converts team pain points into concrete next-sprint process fixes.</li><li><strong>CI/CD &amp; P1 Hotfix Flow:</strong> Every PR passes unit tests, static linting, and integration smoke tests automatically. For a mid-sprint P1 production bug: branch a clean hotfix from the release tag, write a failing regression test proving the bug, patch minimally, fast-track peer review + CI verification, deploy, and merge back into main so the fix isn\'t overwritten next sprint.</li></ul>',
        followUp:
          'What is the difference between Definition of Ready (DoR) and Definition of Done (DoD) in an enterprise Agile team?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Clearing Strict SVAR/Versant Voice Assessments and Assessing Bond / 24x7 Shift Readiness',
        prompt:
          'Mphasis places a strict eliminatory SVAR/Versant spoken-English assessment right after the OA, followed by HR checks on service agreements and rotational shifts. How do you perform strongly under automated voice scoring and evaluate service/shift commitments candidly?',
        whyAsked:
          'Prepares candidates for Mphasis\'s exact non-coding elimination bottleneck (SVAR) and HR alignment probes.',
        answerHtml:
          '<p><strong>SVAR / Versant Execution Discipline:</strong></p><ul><li>Automated voice engines score <em>fluency, sentence-mastery pacing, pronunciation clarity, and zero-filler repetition</em> rather than fancy vocabulary. Speak at a natural conversational cadence, avoid trailing off on word endings, and never pause longer than 2 seconds mid-prompt.</li><li>In open-ended story/summary prompts, use a clean 3-sentence structure (Main idea -> Supporting detail -> Concise wrap-up) so you finish cleanly before the timer cuts off.</li><li><strong>Bond &amp; Shift Alignment:</strong> Understand the exact training investment / service-agreement terms and rotational client-overlap shift expectations before sitting for HR—give an unambiguous, honest answer grounded in your willingness to support global delivery teams.</li></ul>',
        followUp:
          'Tell me about a time you collaborated across diverse teammates under tight deadlines to ship a project.'
      }
    ],
    experiences: [
      {
        trackLabel: 'On-Campus Mphasis — Software Engineer (Java/DSA + SQL Track)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Cleared R1 AMCAT/CoCubes OA (Aptitude + Pseudocode + 2 coding problems), passed the strict eliminatory R2 SVAR voice test, cleared a 35-minute video Technical Interview probing Kadane, Linked List cycle removal, Java concurrency, and SQL edge cases, and converted the offer in HR.',
        rounds: [
          {
            name: 'R1 AMCAT / CoCubes Online Assessment',
            duration: '105 mins',
            summary:
              'Timed sections covering Quant, Logical, Verbal, pseudocode tracing, and 2 coding tasks.',
            actualQuestions: [
              'Kadane\'s maximum subarray sum handling all-negative arrays.',
              'Single-loop bidirectional array partitioning of evens and odds.'
            ]
          },
          {
            name: 'R2 SVAR / Versant Voice Assessment',
            duration: '20 mins',
            summary:
              'Automated AI phone/browser assessment reading sentences, repeating audio prompts, sentence builds, and short spoken topics.',
            actualQuestions: [
              'Repeat spoken sentences verbatim and deliver 45-second response on favorite project.'
            ]
          },
          {
            name: 'R3 Video Technical Interview',
            duration: '35 mins',
            summary:
              'Focused on DSA edge cases, Core Java collections/GC, SQL joins with zero-order handling, and Agile workflow.',
            actualQuestions: [
              'Detect and remove a cycle in a singly linked list even if tail loops back to head.',
              'Contrast HashMap, Hashtable, and ConcurrentHashMap on locking and null safety.',
              'Write SQL returning customers with total successful payments < $500 including zero-order customers.',
              'Explain Error vs Exception and try-catch-finally return override traps.'
            ]
          },
          {
            name: 'R4 HR Round',
            duration: '15 mins',
            summary:
              'Confirmed 24-month service bond acceptance, Bengaluru/Pune/Chennai relocation, and shift adaptability.',
            actualQuestions: [
              'Are you comfortable with the 2-year service agreement and flexible shifts?'
            ]
          }
        ],
        takeaways: [
          'R2 SVAR eliminates a surprising number of strong coders—find a quiet room, use a clear wired mic, and speak steadily without long silences.',
          'Always verify all-negative and single-node edge cases on Kadane and Linked List cycle problems.',
          'Know SQL `COALESCE(SUM(...), 0)` with `LEFT JOIN` + `CASE` inside `SUM` rather than filtering right tables in `WHERE`.'
        ]
      },
      {
        trackLabel: 'Off-Campus Mphasis Drive — Associate Software Engineer Offer',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Medium',
        verdict: 'Offer Extended',
        overview:
          'Cleared AMCAT coding + SVAR voice check and converted the offer in a 30-minute video Technical Interview emphasizing Binary Tree BFS, Java Strings/ArrayList, 3NF normalization, and Agile Scrum concepts.',
        rounds: [
          {
            name: 'R1 OA & R2 SVAR Screening',
            duration: '120 mins',
            summary:
              'Solved 1.5 coding tasks cleanly and achieved high SVAR fluency score.',
            actualQuestions: [
              'Level order traversal of binary tree.',
              'Array frequency counting.'
            ]
          },
          {
            name: 'R3 Technical Interview',
            duration: '30 mins',
            summary:
              'Evaluated tree BFS coding, Core Java collections/strings, 1NF–3NF normalization, and Agile Scrum basics.',
            actualQuestions: [
              'Implement zigzag level-order traversal using a queue.',
              'Why does StringBuffer still fail compound thread-safety checks, and when to use ArrayList vs LinkedList?',
              'Normalize an OrderLine table to 3NF explaining all 3 update anomalies.',
              'Walk through Agile Scrum ceremonies and how you fix a P1 regression bug.'
            ]
          },
          {
            name: 'R4 HR Discussion',
            duration: '10 mins',
            summary:
              'Document verification, joining timeline, and relocation confirmation.',
            actualQuestions: [
              'Why do you want to start your career with Mphasis?'
            ]
          }
        ],
        takeaways: [
          'Mphasis TR interviewers like practical Agile SDLC questions alongside Java and SQL.',
          'Be crisp on 1NF–3NF update/insert/delete anomalies using concrete tables.',
          'Keep explanations of `ArrayList` vs `LinkedList` grounded in memory and cache locality.'
        ]
      },
      {
        trackLabel: 'On-Campus Mphasis Drive — Rejected at SVAR / Final Calibration (Key Lessons)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared R1 coding cleanly, scraped past R2 SVAR, but lost out in R3 Technical Interview after missing Kadane\'s all-negative initialization, failing to explain GC reachability, and confusing `DELETE` vs `TRUNCATE` vs `DROP` rollback behavior.',
        rounds: [
          {
            name: 'R1 Online Assessment',
            duration: '105 mins',
            summary:
              'Passed aptitude and solved basic array/string problems.',
            actualQuestions: [
              'Find duplicate element in array.',
              'Check balanced brackets.'
            ]
          },
          {
            name: 'R2 SVAR Voice Check',
            duration: '20 mins',
            summary:
              'Borderline score due to rapid mumbled repetition on long listen-and-repeat prompts.',
            actualQuestions: [
              'Sentence repetition, vocabulary matching, and 45s spoken prompt.'
            ]
          },
          {
            name: 'R3 Video Technical Interview',
            duration: '30 mins',
            summary:
              'Struggled on circular Kadane, finally return traps, and OS Stack vs Heap differences.',
            actualQuestions: [
              'Fix your Kadane code for `[-5, -2, -8]` and extend to circular array.',
              'What happens when both `catch` and `finally` throw exceptions?',
              'How does JVM know an unreachable cyclic pair of objects is garbage?',
              'Compare Stack vs Heap memory allocation and failure modes.'
            ]
          }
        ],
        takeaways: [
          'Never initialize `maxSum = 0` in Kadane—always initialize from `nums[0]`.',
          'Prepare JVM GC Reachability (GC Roots vs Reference Counting) cleanly.',
          'Practice `try-catch-finally` exception masking and `initCause()` chaining before Java interviews.'
        ]
      }
    ]
  },

  'persistent-systems': {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Custom Sorting Integers by Count and Sum of Distinct Prime Factors with Tie-Breakers',
        prompt:
          'Given an array of N positive integers (N <= 10^4, A[i] <= 10^6), sort the array primarily by the count of distinct prime factors ascending, secondarily by the sum of those distinct prime factors ascending, and finally by original numerical value descending (or preserving relative order).',
        whyAsked:
          'Signature Persistent Systems Martian L1/L2 live coding question combining Sieve/SPF number theory with custom multi-key Java/C++ comparators.',
        answerHtml:
          '<p>Do not re-factorize inside the comparator during <code>O(N log N)</code> sorting—that turns sorting into <code>O(N log N * sqrt(M))</code> and triggers timeouts! Precompute prime signatures once.</p><ul><li><strong>Precomputation via SPF Sieve:</strong> Build Smallest Prime Factor <code>spf[1..10^6]</code> in <code>O(M log log M)</code>. For each array element <code>x</code>, factorize via repeated division by <code>p = spf[x]</code>, advancing past all powers of <code>p</code> (<code>while (tmp % p == 0) tmp /= p;</code>) while counting distinct primes and accumulating their sum in <code>O(log x)</code>.</li><li><strong>Comparator Design:</strong> Store tuples <code>(val, primeCount, primeSum)</code> and sort with <code>Integer.compare</code> (never subtraction!) across the three keys.</li><li><strong>Complexity:</strong> Precomputation <code>O(M log log M + N log M)</code>; sorting <code>O(N log N)</code>; auxiliary space <code>O(M + N)</code> (or <code>O(N sqrt(M))</code> without sieve if memory-tight).</li></ul>',
        followUp:
          'How do you adapt the algorithm if prime factors must be counted *with multiplicity* (e.g., 12 = 2^2 * 3 -> count 3, sum 2+2+3=7) and numbers can go up to 10^12?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'In-Place Zero Packing Preserving Relative Order and Stable Partitioning Without Extra Buffers',
        prompt:
          'Move all zeros in an integer array to the end while strictly preserving the relative order of all non-zero elements in O(N) time, O(1) extra space, and minimizing the total number of array writes.',
        whyAsked:
          'Persistent interviews specifically ask candidates to minimize swaps/writes on sparse arrays (mostly zeros or mostly non-zeros).',
        answerHtml:
          '<p>Compare two standard <code>O(N)</code> approaches under write-minimization:</p><ul><li><strong>Approach A (Overwrite + Zero-Fill):</strong> Maintain <code>write = 0</code>; copy every non-zero element to <code>A[write++]</code>, then zero-fill <code>A[write..n-1]</code>. Simple, though it overwrites every non-zero even when zero haven\'t appeared yet (bad if array has 1 zero at the end!).</li><li><strong>Approach B (Swap Only When `read != write` — Optimal Writes):</strong><pre><code>int write = 0;\nfor (int read = 0; read &lt; A.length; read++) {\n  if (A[read] != 0) {\n    if (read != write) {\n      int tmp = A[write];\n      A[write] = A[read];\n      A[read] = tmp;\n    }\n    write++;\n  }\n}</code></pre>Guarding with <code>read != write</code> executes <strong>zero writes</strong> on arrays with no zeros and touches each non-zero after the first zero at most once!</li></ul>',
        followUp:
          'What if instead of zeros at the end, you must move all negative numbers before positives while preserving relative order in O(1) space—why can\'t a single two-pointer pass do that?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Reconstructing Binary Trees from Traversals, Boundary Traversal, and Linked List K-Reverse',
        prompt:
          'Reconstruct a unique Binary Tree from its Preorder and Inorder arrays (assuming distinct node values) in O(N) time, and print the tree\'s anti-clockwise boundary traversal handling missing left/right subtrees accurately.',
        whyAsked:
          'Persistent Martian L1/L2 technical interviews dig into tree construction and edge-case-heavy traversal logic.',
        answerHtml:
          '<p><strong>O(N) Tree Reconstruction:</strong></p><ul><li>Searching <code>inorder</code> linearly for each preorder root takes <code>O(N^2)</code> on skewed trees. Pre-populate <code>Map&lt;Integer, Integer&gt; inIndex</code> mapping value -> inorder index in <code>O(N)</code>.</li><li>Advance a global/shared <code>preIdx</code> pointer sequentially; split inorder range <code>[inL, inR]</code> at <code>mid = inIndex.get(rootVal)</code>, recursing left <code>[inL, mid - 1]</code> before right <code>[mid + 1, inR]</code>.</li></ul><p><strong>Anti-Clockwise Boundary Traversal (3 Clean Steps):</strong></p><ol><li>Print root (if non-leaf).</li><li>Walk <strong>Left Boundary</strong> top-down (prefer <code>curr.left</code>, else <code>curr.right</code>), stopping before any leaf.</li><li>Collect all <strong>Leaves</strong> left-to-right via DFS (guarantees root-only tree isn\'t printed twice!).</li><li>Walk <strong>Right Boundary</strong> top-down (prefer <code>curr.right</code>, else <code>curr.left</code>), stopping before leaves, and push onto a stack to emit bottom-up.</li></ol>',
        followUp:
          'Why can\'t Preorder + Postorder uniquely reconstruct a general Binary Tree (when is it unique—Full Binary Trees)?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Hard',
        title: 'Java Reflection API Internals, Breaking Encapsulation Safely, and Real-World Framework Usage',
        prompt:
          'Explain how the Java Reflection API inspects classes and invokes private methods or mutates private fields at runtime (`setAccessible(true)`). How do Spring/Jackson/JUnit rely on Reflection, what are its performance and JPMS module-boundary penalties, and why did `finalize()` get deprecated?',
        whyAsked:
          'Persistent Systems panelists famously probe Java Reflection API alongside `final`/`finally`/`finalize` and String immutability.',
        answerHtml:
          '<p><strong>Reflection API Mechanics:</strong> <code>Class&lt;?&gt;</code> objects hold runtime metadata (constructors, fields, methods, annotations). Calling <code>Field f = Cls.class.getDeclaredField("secret"); f.setAccessible(true); f.set(obj, val);</code> bypasses compile-time <code>private</code> access checks—allowing serialization (Jackson), Dependency Injection (Spring), and ORM hydration (Hibernate) without requiring public setters for every internal field.</p><ul><li><strong>Tradeoffs &amp; Java 9+ Restrictions:</strong> Reflection defeats JIT inlining, incurs dynamic type/security checks, and throws <code>InaccessibleObjectException</code> under Java 9+ Strong Encapsulation (JPMS modules) when accessing JDK internals unless explicitly opened via <code>--add-opens</code>. Modern frameworks replace runtime reflection with compile-time annotation processing (Micronaut/Dagger) or <code>MethodHandles</code>/<code>VarHandles</code>.</li><li><strong>final / finally / finalize:</strong> <code>finalize()</code> ran unpredictably on a single low-priority Finalizer thread, risking deadlocks, resurrection leaks, and severe GC bottlenecks—replaced by <code>java.lang.ref.Cleaner</code> and <code>AutoCloseable</code>.</li></ul>',
        followUp:
          'How does Spring generate dynamic proxies at runtime (JDK Dynamic Proxy via interfaces vs CGLIB/ByteBuddy subclassing), and why does `final` prevent CGLIB proxying?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Modeling Real-World Systems with Collections (WhatsApp Chat List / LRU Recency) and Aggregation vs Composition',
        prompt:
          'Model a WhatsApp recent-chats list where opening or receiving a message moves that chat instantly to the top without duplicates in O(1) time. Separately, contrast Aggregation vs Composition with real lifecycle ownership and Java code examples.',
        whyAsked:
          'Persistent interviewers specifically test mapping real-world products (like WhatsApp chats) onto `HashMap + Doubly Linked List` / `LinkedHashMap` alongside OOP relationship semantics.',
        answerHtml:
          '<p><strong>WhatsApp Recent Chats Model (O(1) Move-to-Top):</strong></p><ul><li>A plain <code>ArrayList</code> takes <code>O(N)</code> to find and shift an updated chat to index 0; a plain <code>LinkedList</code> takes <code>O(N)</code> to locate an arbitrary chat before moving it.</li><li>Combine a <strong>HashMap&lt;ChatId, Node&gt;</strong> with a <strong>Doubly Linked List</strong> (head = most recent chat, tail = oldest; or Java <code>LinkedHashMap(cap, 0.75f, true)</code> in access-order mode!). On new message: lookup <code>Node</code> in <code>O(1)</code>, unlink from current spot in <code>O(1)</code>, and attach at head in <code>O(1)</code>—plus optionally pin starred chats in a separate header list.</li></ul><p><strong>Aggregation vs Composition:</strong> Both represent <em>Has-A</em> associations. <strong>Aggregation</strong> (weak ownership, e.g., <code>Department</code> holds <code>List&lt;Professor&gt;</code> passed in from outside—if Department closes, Professors survive). <strong>Composition</strong> (strong ownership, e.g., <code>Order</code> owns private <code>List&lt;OrderItem&gt;</code> instantiated internally—destroying Order destroys its OrderItems).</p>',
        followUp:
          'How do you adapt the WhatsApp chat list to support pinned chats that stay fixed above unpinned recent chats while still sorting pinned chats among themselves by recency?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'Live ER & Relational Schema Design (Library / Employee Management) With Joins, LIKE, and BCNF',
        prompt:
          'Design a normalized ER schema live for a Multi-Branch Library System supporting books, multiple physical copies, members, borrowing loans, and late fines. Then write SQL queries using JOINs, GROUP BY/HAVING, and prefix-indexable LIKE patterns to list overdue borrowers and top-borrowed genres.',
        whyAsked:
          'Persistent Martian L1/L2 panels routinely run live whiteboard schema-design exercises followed by writing and querying SQL on that exact schema.',
        answerHtml:
          '<p><strong>Clean 3NF/BCNF Schema (Separating Title vs Physical Copy):</strong></p><ul><li><code>Books(book_id PK, isbn UNIQUE, title, genre)</code> — logical title metadata.</li><li><code>BookCopies(copy_id PK, book_id FK, branch_id FK, status)</code> — tracks individual borrowable physical units! (Common mistake: putting <code>member_id</code> directly on <code>Books</code> fails when 5 copies exist).</li><li><code>Members(member_id PK, name, email UNIQUE)</code></li><li><code>Loans(loan_id PK, copy_id FK, member_id FK, borrowed_at, due_at, returned_at, fine_cents)</code></li></ul><p><strong>Sample Overdue High-Fine Members Query:</strong></p><pre><code>SELECT m.member_id, m.name, COUNT(*) AS overdue_cnt, SUM(l.fine_cents) AS total_fine\nFROM Members m\nJOIN Loans l ON m.member_id = l.member_id\nWHERE l.returned_at IS NULL AND l.due_at &lt; CURRENT_DATE AND m.name LIKE \'A%\'\nGROUP BY m.member_id, m.name\nHAVING COUNT(*) &gt;= 2;</code></pre><p><strong>LIKE Index Tip:</strong> Prefix pattern <code>LIKE \'A%\'</code> uses a standard B+Tree index, whereas leading wildcard <code>LIKE \'%son\'</code> forces a full scan (requiring trigram/GIN or full-text indexes).</p>',
        followUp:
          'How do you prevent two concurrent librarians/kiosks from loaning out the exact same `copy_id` simultaneously in SQL?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'ACID Isolation Anomalies, Optimistic vs Pessimistic Locking, and 1NF–BCNF Verification',
        prompt:
          'Compare Optimistic Locking (version column CAS) vs Pessimistic Locking (`SELECT ... FOR UPDATE`) for concurrent seat/inventory booking, and explain how ACID Atomicity and Isolation interact under high contention.',
        whyAsked:
          'Connects textbook ACID definitions tested in Martian training to real multi-user database contention.',
        answerHtml:
          '<p><strong>Pessimistic Locking (`SELECT ... FOR UPDATE`):</strong> Acquires an exclusive row lock on read, blocking concurrent writers until <code>COMMIT</code>. Best when conflict probability is very high (flash-sale hot SKU) so retries would waste work, at the cost of lower concurrency and potential deadlocks.</p><ul><li><strong>Optimistic Locking:</strong> Adds a <code>version</code> integer column. Read row (<code>version = 5</code>), compute update, and execute <code>UPDATE Inventory SET qty = qty - 1, version = 6 WHERE id = :id AND version = 5</code>. If <code>rowsAffected == 0</code>, another writer won—retry or return <code>409 Conflict</code>. Ideal when reads vastly outnumber conflicting writes (avoids holding DB locks across app/network pauses).</li><li><strong>Isolation vs Throughput:</strong> Stronger isolation (<code>SERIALIZABLE</code>) eliminates write skew anomalies at higher lock/abort overhead; <code>READ COMMITTED</code> + explicit optimistic/pessimistic locks is standard for high-throughput OLTP.</li></ul>',
        followUp:
          'Give an example of a "Write Skew" anomaly that can happen under Snapshot Isolation (`REPEATABLE READ` in Postgres) yet is prevented under `SERIALIZABLE`.'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'OS Processes vs Threads, Deadlock Handling, and Computer Networks: OSI Layers, MAC vs IP, ARP',
        prompt:
          'Trace a packet moving from a browser on LAN A to a web server on LAN B through the OSI/TCP-IP stack: explain why BOTH MAC addresses and IP addresses are needed, how ARP resolves MACs, and how MAC addresses change at every router hop while IP addresses remain end-to-end (ignoring NAT).',
        whyAsked:
          'Persistent Systems interviews explicitly probe OSI layers and MAC-vs-IP addressing in L1/L2 infrastructure checks.',
        answerHtml:
          '<p><strong>IP vs MAC Complementary Roles:</strong></p><ul><li><strong>IP Address (Layer 3 — Network):</strong> Logical, hierarchical topological address enabling global routing across networks (stays source-to-destination across hops, barring NAT).</li><li><strong>MAC Address (Layer 2 — Data Link):</strong> Physical hardware NIC identifier scoped strictly to a single local link/broadcast domain.</li><li><strong>Packet Journey &amp; ARP:</strong> Host A checks subnet mask—Server B is remote, so Host A needs its <em>Default Gateway router\'s MAC</em> (not Server B\'s MAC!). Host A broadcasts an <strong>ARP Request</strong> ("Who has Gateway IP?") on Layer 2, caches Gateway\'s MAC, encapsulates IP packet inside Ethernet frame addressed to Gateway MAC. Each router strips the Layer 2 frame, reads Layer 3 destination IP, consults routing table, and re-encapsulates with the <em>next-hop</em> MAC address until final delivery.</li></ul>',
        followUp:
          'What changes in that packet journey when Host A sits behind a home NAT router (SNAT/PAT) talking to a public cloud load balancer?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Hard',
        title: 'Cloud Concurrency Scaling: Stateless Pods, Horizontal Auto-Scaling, Read Replicas, and Async Queues',
        prompt:
          'Suppose your Martian capstone web service handles 50 users comfortably on 1 VM, and must scale to 50,000 concurrent users on the cloud. Identify the first 3 bottlenecks that collapse under concurrency and architect the cloud scaling layers to eliminate them.',
        whyAsked:
          'Persistent L2 rounds often include a cloud-concurrency scaling probe testing whether candidates move from single-VM assumptions to distributed bottlenecks.',
        answerHtml:
          '<p>Adding more app containers behind a load balancer fails immediately if stateful bottlenecks remain shared improperly.</p><ul><li><strong>Bottleneck 1 — Single-Node Memory Sessions &amp; Local Uploads:</strong> Externalize sessions into Redis and static uploads into Object Storage (S3/Blob) + CDN so app pods become 100% stateless and auto-scalable on CPU/request latency.</li><li><strong>Bottleneck 2 — Database Connection &amp; Read Saturation:</strong> 100 pods x 50 connections = 5,000 DB connections crashing Postgres. Introduce connection pooling (PgBouncer/Hikari tuning), Redis Cache-Aside for hot reads, and Read Replicas for read-heavy analytics/catalog endpoints (handling replication lag gracefully!).</li><li><strong>Bottleneck 3 — Synchronous Slow Work (PDFs/Emails/Webhooks):</strong> Offload slow I/O from HTTP worker threads onto an async message queue (SQS/RabbitMQ/Kafka) with worker auto-scaling and dead-letter queues (DLQs).</li></ul>',
        followUp:
          'If a user updates their profile and immediately refreshes the page, hitting a Read Replica with 200ms replication lag, how do you guarantee Read-Your-Own-Writes consistency?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'String Immutability Security, String Pool Interning, and Thread-Local Memory Safety',
        prompt:
          'Explain why Persistent interviewers ask about String immutability in security-sensitive APIs (passwords vs URLs/tokens): why `char[]` or `byte[]` is preferred over `String` for storing raw passwords in Java, alongside String Constant Pool mechanics.',
        whyAsked:
          'Nuanced security + JVM runtime follow-up elevating standard String immutability questions.',
        answerHtml:
          '<p>While String immutability protects file paths, class names, and HashMap keys from silent mutation and enables String Pool sharing, it introduces a security downside for raw secrets: an immutable <code>String</code> password stays resident in heap/pool memory until GC runs (and may show up in heap dumps!). Storing passwords temporarily in a mutable <code>char[]</code> or <code>byte[]</code> allows explicitly zeroing out the array (<code>Arrays.fill(pwd, \'\\0\')</code>) immediately after hashing with BCrypt/Argon2.</p><ul><li><strong>Pool Semantics:</strong> Compile-time constant concatenation (<code>"per" + "sist"</code>) folds into a single pooled literal, whereas runtime concatenation creates a fresh heap <code>String</code> unless explicitly <code>.intern()</code>ed (which uses a fixed-size string table—never intern arbitrary untrusted user strings or you risk table contention/GC bloat).</li></ul>',
        followUp:
          'Why did Java 7 move the String Pool out of PermGen into the main Heap, and how did Java 8 replace PermGen with Metaspace?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'In-Place String Compression, Balanced Expression Variants, and Sliding Window Substring Anagrams',
        prompt:
          'Given strings S (length up to 10^5) and P (pattern), find all start indices in S that are anagrams of P in O(|S|) time and O(1) alphabet space. Explain how a single `matchedChars` counter avoids comparing 26-element frequency arrays on every slide step.',
        whyAsked:
          'Clean sliding-window invariant optimization frequently tested in Persistent L1 live coding.',
        answerHtml:
          '<p>Instead of scanning all 26 buckets every step (<code>O(26 * N)</code>), maintain an incremental match counter or deficit count across the window.</p><ul><li><strong>O(1)-Per-Step Window Invariant:</strong> Initialize <code>need[26]</code> with character counts of <code>P</code> and track <code>remaining = P.length()</code>.</li><li>Expand <code>right</code>: if <code>need[S[right]] &gt; 0</code>, decrement <code>remaining--</code>; always decrement <code>need[S[right]]--</code>.</li><li>Once <code>right - left + 1 &gt; P.length()</code>, shrink <code>left</code>: increment <code>need[S[left]]++</code>; if <code>need[S[left]] &gt; 0</code> (meaning we just expelled a character actually needed by <code>P</code>!), increment <code>remaining++</code>.</li><li>Whenever <code>remaining == 0</code> and window length equals <code>P.length()</code>, record index <code>left</code>. Runs in strict <code>O(|S|)</code> time and <code>O(1)</code> space.</li></ul>',
        followUp:
          'How does this exact template generalize to "Minimum Window Substring" containing all characters of P (including duplicates) in O(|S|) time?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Martian Project-Based Training Collaboration, Ownership Under Ambiguity, and Code Review Discipline',
        prompt:
          'Persistent\'s Martian program puts candidates through 4–6 weeks of intensive mentor-led project training before L1/L2 interviews. Suppose a mentor gives broad architecture feedback ("your API layer is tightly coupled") right before the L1 evaluation—how do you act on it constructively and showcase ownership?',
        whyAsked:
          'Evaluates coachability, engineering humility, and rapid iteration during Persistent\'s Martian evaluation pipeline.',
        answerHtml:
          '<p>Martian mentors evaluate how fast you convert high-level critique into clean architectural improvements.</p><ul><li><strong>Actionable Clarification:</strong> Ask the mentor for one concrete coupling example if unclear, then audit your codebase systematically (e.g., separating business rules out of HTTP controllers into stateless service classes, introducing repository interfaces, and decoupling DTOs from DB entities).</li><li><strong>Verification &amp; Communication:</strong> Refactor incrementally while adding unit/integration tests so behavior doesn\'t regress, document the before/after boundary cleanly in your PR/demo, and explicitly credit mentor feedback while articulating why the refactored separation improves testability and maintainability.</li></ul>',
        followUp:
          'Describe a time during a team project when two valid technical designs clashed—how did you evaluate the tradeoff objectively?'
      }
    ],
    experiences: [
      {
        trackLabel: 'Persistent Systems — Martian Internship to PPO Conversion (L1 + L2 SmartMeet)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'PPO Converted',
        overview:
          'Cleared SHL/AMCAT OA (Aptitude + Core CS MCQs + 2 coding Qs), completed the 5-week Martian project mentorship track building a full-stack REST + SQL service, and cleared back-to-back L1 and L2 SmartMeet live technical interviews.',
        rounds: [
          {
            name: 'SHL / AMCAT Online Screening',
            duration: '95 mins',
            summary:
              'Aptitude, OS/CN/DBMS/OOP MCQs, and 2 coding problems (array zero-packing + sliding window string).',
            actualQuestions: [
              'Move all zeros to end preserving relative order with minimal writes.',
              'Find all anagram start indices of pattern P inside text S.'
            ]
          },
          {
            name: '4–6 Week Martian Mentored Project Training',
            duration: '5 weeks',
            summary:
              'Evaluated weekly on Git commits, REST API cleanliness, SQL schema design, and mentor sprint reviews.',
            actualQuestions: [
              'Sprint Checkpoint: Decouple monolithic controller logic into service/repository layers with DTO validation.'
            ]
          },
          {
            name: 'L1 SmartMeet Live Coding & Core Java Interview',
            duration: '45 mins',
            summary:
              'Heavy live coding on SmartMeet IDE plus deep probing on Java Reflection, String immutability, and WhatsApp chat data structure modeling.',
            actualQuestions: [
              'Sort integers by count of distinct prime factors ascending, then sum of prime factors ascending.',
              'Model WhatsApp recent chats supporting O(1) move-to-top using HashMap + Doubly Linked List.',
              'Explain Java Reflection API internals, `final`/`finally`/`finalize`, and Aggregation vs Composition.'
            ]
          },
          {
            name: 'L2 SmartMeet Schema Design, CS & Cloud Scaling Interview',
            duration: '45 mins',
            summary:
              'Live ER modeling + SQL querying, OSI MAC vs IP packet trace, and scaling a single-VM app to 50k concurrent users.',
            actualQuestions: [
              'Design a Library ER schema separating logical Books from physical BookCopies and write overdue SQL queries.',
              'Trace ARP + MAC + IP addressing across a router hop from LAN A to LAN B.',
              'How do you scale your Martian capstone from 50 to 50,000 concurrent users?'
            ]
          }
        ],
        takeaways: [
          'Take Martian weekly sprint checkpoints seriously—L1/L2 interviewers pull directly from your Martian project repository.',
          'Practice custom multi-key comparators with prime factorization (`spf` sieve) and HashMap+DLL designs (WhatsApp/LRU).',
          'Expect live ER schema drawing + SQL query writing in L2 alongside CN (MAC/IP/OSI) and cloud scaling.'
        ]
      },
      {
        trackLabel: 'On-Campus Persistent Systems — Direct L1/L2 Software Engineer Offer',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Strong OA score fast-tracked into direct L1 and L2 interviews. Panelists emphasized clean tree/linked list coding, ACID locking tradeoffs, and OS thread/deadlock fundamentals.',
        rounds: [
          {
            name: 'Online Assessment',
            duration: '95 mins',
            summary:
              'Cleared all CS MCQs and both coding questions (in-place array partition + tree traversal).',
            actualQuestions: [
              'Reconstruct binary tree from Preorder and Inorder arrays.',
              'Move zeros to end in O(1) extra space.'
            ]
          },
          {
            name: 'L1 Technical Interview',
            duration: '40 mins',
            summary:
              'Live coding of tree boundary traversal, Core Java Strings/Exceptions, and Linked List reversal.',
            actualQuestions: [
              'Print anti-clockwise boundary traversal of a binary tree.',
              'Why is char[] safer than String for raw passwords before hashing?',
              'Contrast `final`, `finally`, and `finalize` (and `Cleaner` replacement).'
            ]
          },
          {
            name: 'L2 Technical + HR Interview',
            duration: '40 mins',
            summary:
              'Database locking, normalization through BCNF, OS processes vs threads, and behavioral alignment.',
            actualQuestions: [
              'Compare Optimistic vs Pessimistic locking for concurrent library book checkout.',
              'Design an Employee-Department-Project schema and query top earners using GROUP BY/HAVING.',
              'Confirm Pune/Nagpur/Goa/Hyderabad relocation flexibility.'
            ]
          }
        ],
        takeaways: [
          'Persistent values engineering depth over buzzwords—be ready to justify every SQL table and Java collection you choose.',
          'Know both `Books` vs `BookCopies` style entity normalization and concurrency-safe checkout locking.',
          'Review OS deadlocks, processes vs threads, and OSI MAC vs IP thoroughly.'
        ]
      },
      {
        trackLabel: 'Off-Campus Persistent Drive — Rejected at L2 Interview (Key Lessons)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Off-Campus',
        difficulty: 'Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared OA and L1 (solved custom prime-factor sort with minor hints), but failed L2 due to sloppy ER schema modeling (merged physical copy state onto logical book table), missing index implications of `LIKE \'%abc\'`, and shallow answers on cloud connection pooling.',
        rounds: [
          {
            name: 'SHL / AMCAT Online Assessment',
            duration: '95 mins',
            summary:
              'Passed aptitude, CS MCQs, and both coding questions cleanly.',
            actualQuestions: [
              'Move zeros to the end preserving non-zero order.',
              'Sliding window substring anagram indices.'
            ]
          },
          {
            name: 'L1 SmartMeet Live Coding & Core Java',
            duration: '40 mins',
            summary:
              'Solved prime-factor sorting in L1 after optimizing trial division inside comparator, and answered Reflection basics.',
            actualQuestions: [
              'Sort numbers by prime factor count/sum.',
              'Explain Java Reflection and `setAccessible(true)`.'
            ]
          },
          {
            name: 'L2 Architecture, DB & CS Round (Eliminatory)',
            duration: '40 mins',
            summary:
              'Struggled with live Library schema normalization, SQL `LIKE` indexing, and scaling DB connections across 100 pods.',
            actualQuestions: [
              'Your Library schema stores `borrowed_by_member_id` on the `Books` table—what breaks when you own 4 copies of "Clean Code"?',
              'Why does `LIKE \'%clean%\'` disable a standard B-Tree index while `LIKE \'clean%\'` uses it?',
              'What happens to PostgreSQL when 100 auto-scaled containers each open a 50-connection Hikari pool?'
            ]
          }
        ],
        takeaways: [
          'Never recompute prime factorization inside a comparator callback—precompute tuples before `Arrays.sort`/`Collections.sort`.',
          'In live ER modeling, always distinguish abstract catalog items (`Books`, `Products`) from physical/transactional instances (`BookCopies`, `OrderItems`).',
          'Understand cloud database bottlenecks (connection pools, read replicas, async queues) before L2.'
        ]
      }
    ]
  },

  virtusa: {
    qa: [
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium-Hard',
        title: 'Minimum Bracket Reversals to Balance an Expression in O(1) Auxiliary Space',
        prompt:
          'Given a string S consisting solely of `{` and `}`, compute the minimum number of bracket reversals (`{` <-> `}`) required to make S balanced, or return -1 if impossible. Solve in O(N) time and O(1) extra space without allocating a stack.',
        whyAsked:
          'Signature Virtusa NeuralHack OA / Power Coder problem—candidates using a stack waste O(N) memory or botch the `ceil(open/2) + ceil(close/2)` formula when both unmatched `{` and `}` remain.',
        answerHtml:
          '<p>First check parity: if <code>S.length()</code> is odd, balancing is impossible—return <code>-1</code> immediately.</p><ul><li><strong>O(1) Space Counting Reduction:</strong> Track <code>open = 0</code> (unmatched <code>{</code>) and <code>close = 0</code> (unmatched <code>}</code>):<ul><li>On <code>\'{\'</code>: increment <code>open++</code>.</li><li>On <code>\'}\'</code>: if <code>open &gt; 0</code>, it cancels a prior open brace (<code>open--</code>); otherwise increment unmatched <code>close++</code>.</li></ul></li><li><strong>Formula Derivation:</strong> After scanning, unmatched characters form <code>}}}{{{</code> (<code>close</code> closing braces followed by <code>open</code> opening braces). Pairwise reversals fix pairs inside each group (<code>close/2 + open/2</code>), and if both remainders are odd (<code>1</code> closing + <code>1</code> opening = <code>}{</code>), fixing <code>}{</code> into <code>{}</code> requires <strong>2</strong> reversals! Combined formula: <code>(open + 1) / 2 + (close + 1) / 2</code>.</li><li><strong>Complexity:</strong> <code>O(N)</code> time, <code>O(1)</code> space.</li></ul>',
        followUp:
          'How does the problem change if swapping two adjacent brackets is allowed instead of reversing, or if parentheses can contain 3 bracket types `()[]{}`?'
      },
      {
        topic: 'DSA & Algorithms',
        difficulty: 'Medium',
        title: 'Pushing Zeros to End, Kadane\'s Max Subarray, Pair Sum Counting, and Anagram Frequency Maps',
        prompt:
          'Solve four NeuralHack Coder-tier challenges cleanly in single passes: (1) push zeros to the end preserving order in O(1) space, (2) count pairs with difference K handling K == 0 cleanly, (3) Kadane\'s max subarray, and (4) check Unicode/ASCII anagrams.',
        whyAsked:
          'Virtusa NeuralHack R1 gives 4–6 coding questions testing fast implementation hygiene and corner-case accuracy (especially `K == 0` in pair difference).',
        answerHtml:
          '<p><strong>Highlight Trap — Counting Pairs With Difference K (`|a - b| == K`):</strong></p><ul><li>Build a frequency map <code>freq</code> first.</li><li>If <code>K &lt; 0</code>, return <code>0</code> (absolute difference cannot be negative).</li><li>If <code>K == 0</code>, count elements where <code>freq.get(x) &gt;= 2</code> (distinct values appearing multiple times, or <code>c*(c-1)/2</code> depending on unique vs index pairs—clarify spec!).</li><li>If <code>K &gt; 0</code>, iterate over unique keys <code>x</code> in <code>freq</code> and check <code>freq.containsKey(x + K)</code> (checking only <code>+ K</code> avoids double-counting!).</li></ul><p><strong>Zero Packing &amp; Anagrams:</strong> Swap non-zeros with write pointer only when <code>read != write</code>; for ASCII anagrams use a single <code>int[26]</code> (or <code>int[128]</code>) increment/decrement balance array checking all zeros in <code>O(N)</code> time and <code>O(1)</code> space.</p>',
        followUp:
          'How do you count 3-sum triplets `(i < j < k)` summing to zero without duplicate triplets in O(N^2) time and O(1) extra space (excluding output)?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'Java 8 Streams: List-to-Map Duplicate Key Merge, Exception Wrapping in Lambdas, and Optional Anti-Patterns',
        prompt:
          'Convert a `List<Order>` into a `Map<String, Order>` keyed by `customerId` keeping the highest-amount order when duplicate customerIds exist. Explain why checked exceptions fail to compile inside standard `Stream.map()`, how you wrap them cleanly, and list 3 `Optional` anti-patterns.',
        whyAsked:
          'Virtusa Java Full Stack interviews test real Java 8 fluency—`Collectors.toMap()` throws `IllegalStateException` on duplicate keys unless a merge function is supplied!',
        answerHtml:
          '<p><strong>1. List-to-Map With Merge Function:</strong> Calling 2-arg <code>Collectors.toMap(Order::getCustId, Function.identity())</code> crashes with <code>IllegalStateException: Duplicate key</code> on duplicate IDs! Supply the 3-arg merge binary operator:</p><pre><code>Map&lt;String, Order&gt; bestByCust = orders.stream()\n  .collect(Collectors.toMap(\n    Order::getCustId,\n    Function.identity(),\n    (o1, o2) -&gt; o1.getAmount() &gt;= o2.getAmount() ? o1 : o2,\n    LinkedHashMap::new\n  ));</code></pre><p><strong>2. Checked Exceptions in Lambdas:</strong> Functional interfaces like <code>Function&lt;T,R&gt;</code> declare no checked exceptions. Either extract a helper method wrapping checked exceptions into an unchecked domain exception (or <code>UncheckedIOException</code>), or define a <code>ThrowingFunction&lt;T,R,E&gt;</code> adapter.</p><p><strong>3. Optional Anti-Patterns:</strong> Never use <code>Optional</code> as method parameters, class fields (not <code>Serializable</code>), or call <code>.get()</code> without <code>isPresent()</code>—prefer <code>orElseThrow()</code> / <code>orElseGet(supplier)</code> (note <code>orElse(eagerCall())</code> evaluates the fallback eagerly even when Optional is present!).</p>',
        followUp:
          'Explain the critical runtime bug between `opt.orElse(createDefaultOrder())` vs `opt.orElseGet(() -> createDefaultOrder())` when `createDefaultOrder()` performs a database write or network call.'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium-Hard',
        title: 'HashMap vs TreeMap Ordering, Red-Black Tree Complexity, and ConcurrentSkipListMap',
        prompt:
          'Contrast HashMap, LinkedHashMap, and TreeMap across time complexity, null-key rules, and comparator consistency. Explain why a TreeMap using a Comparator that is inconsistent with `equals()` silently loses or overwrites keys.',
        whyAsked:
          'Virtusa Java panels probe subtle TreeMap comparator bugs beyond "O(1) vs O(log N)".',
        answerHtml:
          '<p><code>HashMap</code> offers <code>O(1)</code> expected lookup (unordered, 1 null key); <code>LinkedHashMap</code> adds doubly-linked insertion/access ordering; <code>TreeMap</code> uses a Red-Black Tree giving <code>O(log N)</code> lookup, sorted navigation (<code>floorKey</code>, <code>ceilingKey</code>, <code>subMap</code>), and forbids <code>null</code> keys under natural ordering (throws NPE when calling <code>compareTo</code>).</p><ul><li><strong>Comparator-Equals Inconsistency Bug:</strong> <code>TreeMap</code> uses <code>compare(k1, k2) == 0</code>—NOT <code>equals()</code>—to decide key equality! If you sort <code>Employee</code> keys by <code>salary</code> alone in a <code>TreeMap</code>, inserting two distinct employees with identical salary overwrites the first employee\'s value! Always include a unique tie-breaker like <code>.thenComparing(Employee::getId)</code>.</li><li><strong>Concurrent Alternative:</strong> For thread-safe sorted maps, use <code>ConcurrentSkipListMap</code> (lock-free CAS skip-list in <code>O(log N)</code>).</li></ul>',
        followUp:
          'When implementing an LRU Cache in Java using `LinkedHashMap`, which constructor flag and hook method do you override?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Hard',
        title: 'Spring Boot IoC Container, Constructor vs Field Injection, and @RestControllerAdvice Global Exception Handling',
        prompt:
          'Explain how Spring IoC builds and wires beans at startup, why Field Injection (`@Autowired` on private fields) is discouraged in favor of Constructor Injection, and implement a centralized `@RestControllerAdvice` + `@ExceptionHandler` converting Bean Validation and Domain errors into uniform API responses.',
        whyAsked:
          'Core Virtusa NeuralHack Java Full Stack requirement—candidates must show clean Spring Boot production conventions.',
        answerHtml:
          '<p><strong>Why Constructor Injection Wins:</strong></p><ul><li>Dependencies can be <code>final</code> (immutable, thread-safe initialization).</li><li>Impossible to instantiate the bean with missing required dependencies during plain JUnit tests (no Spring reflection needed!).</li><li>Circular dependencies (<code>A -&gt; B -&gt; A</code>) fail loudly at startup instead of hiding behind fragile setter/field wiring.</li></ul><p><strong>Centralized `@RestControllerAdvice`:</strong> Intercepts exceptions thrown across all <code>@RestController</code> endpoints via AOP proxies without cluttering controllers with <code>try-catch</code> blocks:</p><pre><code>@RestControllerAdvice\npublic class GlobalErrorHandler {\n  @ExceptionHandler(ResourceNotFoundException.class)\n  public ResponseEntity&lt;ApiError&gt; handleNotFound(ResourceNotFoundException ex) {\n    return ResponseEntity.status(HttpStatus.NOT_FOUND)\n      .body(new ApiError("NOT_FOUND", ex.getMessage(), Instant.now()));\n  }\n  @ExceptionHandler(MethodArgumentNotValidException.class)\n  public ResponseEntity&lt;ApiError&gt; handleValidation(MethodArgumentNotValidException ex) { /* collect field errors -&gt; 400 */ }\n}</code></pre>',
        followUp:
          'If two beans implement the same interface `PaymentGateway`, how do `@Primary`, `@Qualifier`, and constructor parameter naming resolve ambiguity?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Hard',
        title: 'Spring Security JWT Filter Chain: OncePerRequestFilter, Stateless SessionManagement, and RBAC Enforcement',
        prompt:
          'Trace an authenticated HTTP request entering a Spring Security 6 stateless REST API using JWT: walk through SecurityFilterChain, OncePerRequestFilter, SecurityContextHolder population, BCrypt password hashing, and @PreAuthorize method-level RBAC.',
        whyAsked:
          'Virtusa NeuralHack R2/R3 Hackathon tracks heavily build Spring Boot + JWT backends; interviewers test whether candidates truly understand the Servlet Filter Chain.',
        answerHtml:
          '<p>Spring Security executes a chain of Servlet Filters <em>before</em> requests ever reach <code>DispatcherServlet</code> or your Controllers.</p><ol><li><strong>Stateless Config:</strong> Disable CSRF (safe only when tokens are sent in <code>Authorization: Bearer</code> headers, NOT cookies!) and set <code>SessionCreationPolicy.STATELESS</code> so Spring never creates <code>JSESSIONID</code> HTTP sessions.</li><li><strong>Custom `JwtAuthFilter extends OncePerRequestFilter`:</strong> Runs once per request, extracts the <code>Bearer</code> token, validates signature + expiration, loads/parses claims (<code>username</code>, <code>roles</code>), constructs an authenticated <code>UsernamePasswordAuthenticationToken</code>, and stores it in <code>SecurityContextHolder.getContext().setAuthentication(auth)</code>.</li><li><strong>Downstream Authorization:</strong> <code>AuthorizationFilter</code> checks URL matchers (<code>requestMatchers("/admin/**").hasRole("ADMIN")</code>) and <code>@EnableMethodSecurity</code> enforces <code>@PreAuthorize("hasAuthority(\'ORDER_WRITE\')")</code>.</li><li><strong>Password Storage:</strong> Always hash passwords with adaptive salted <code>BCryptPasswordEncoder</code> (never SHA-256).</li></ol>',
        followUp:
          'Why should `SecurityContextHolder` never leak across requests in a Tomcat thread pool, and which filter clears it at the end of every request?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'JPA/Hibernate Composite Keys (@Embedded/@Embeddable vs @IdClass), Cascade Hazards, and Fetch Types',
        prompt:
          'Model a many-to-many join entity with extra attributes (e.g., `CourseEnrollment` having `enrolledAt` and `grade`) in JPA using `@Embeddable` + `@EmbeddedId` vs `@IdClass`. State the mandatory equals/hashCode/Serializable rules and explain why `@ManyToMany` with `CascadeType.REMOVE` can wipe shared rows catastrophically.',
        whyAsked:
          'Directly matches Virtusa NeuralHack JPA/Hibernate interview probes (`@Embedded`/`@Embeddable` composite keys).',
        answerHtml:
          '<p><strong>Composite Key Modeling (`@Embeddable` + `@EmbeddedId`):</strong></p><ul><li>Create <code>@Embeddable public class EnrollmentId implements Serializable</code> containing <code>studentId</code> and <code>courseId</code>, overriding <code>equals()</code> and <code>hashCode()</code> strictly (Hibernate relies on them for first-level Session cache identity checks!).</li><li>In <code>CourseEnrollment</code>, annotate <code>@EmbeddedId private EnrollmentId id;</code> alongside <code>@MapsId("studentId") @ManyToOne(fetch = FetchType.LAZY)</code> so Hibernate binds the FK directly to the composite key without duplicate columns.</li><li><strong>@IdClass Alternative:</strong> Places key fields directly on the entity with <code>@Id</code> annotations, giving cleaner JPQL queries (<code>e.studentId</code> instead of <code>e.id.studentId</code>) at the cost of duplicating field declarations.</li><li><strong>Fetch &amp; Cascade Hazards:</strong> Default <code>@ManyToOne</code>/<code>@OneToOne</code> fetch is <code>EAGER</code>—always override to <code>FetchType.LAZY</code> to avoid loading huge object graphs. Never put <code>CascadeType.REMOVE</code> on <code>@ManyToMany</code>, or deleting one Student deletes Courses shared by other students!</li></ul>',
        followUp:
          'What is the Hibernate "Open Session in View" (OSIV) anti-pattern, and why do production teams disable `spring.jpa.open-in-view`?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium-Hard',
        title: 'SQL 2nd Highest Salary, Multi-Table Joins, Stored Procedures vs Functions, and Triggers',
        prompt:
          'Contrast SQL Stored Procedures vs User-Defined Functions across transaction control (`COMMIT`/`ROLLBACK`), return types, and usage inside `SELECT` clauses. Also explain when database Triggers help auditing vs hurt debugging, and write 2nd highest salary.',
        whyAsked:
          'Virtusa NeuralHack SQL sections routinely pair query writing with Stored Procedures and Triggers.',
        answerHtml:
          '<p><strong>Stored Procedures vs Functions:</strong></p><ul><li><strong>Function (UDF):</strong> Must return a scalar or table value, callable inline inside <code>SELECT</code> / <code>WHERE</code> queries, generally forbidden from executing DDL or committing/rolling back transactions (minimal side effects).</li><li><strong>Stored Procedure:</strong> Invoked via <code>CALL</code> / <code>EXEC</code>, may return 0, 1, or multiple result sets + <code>OUT</code> parameters, can manage transactions and execute DML/DDL batch orchestration, reducing client-DB network round-trips.</li><li><strong>Triggers:</strong> Automatic event hooks (<code>BEFORE/AFTER INSERT/UPDATE/DELETE</code>). Useful for immutable compliance audit trails or enforcing cross-row invariants; dangerous when triggering hidden cascading writes across tables or calling external HTTP extensions mid-transaction.</li><li><strong>2nd Highest Salary:</strong> <code>SELECT MAX(salary) FROM Employee WHERE salary &lt; (SELECT MAX(salary) FROM Employee);</code> (cleanly returns <code>NULL</code> on 0 or 1 distinct salary).</li></ul>',
        followUp:
          'In PostgreSQL/MySQL triggers, what is the difference between a `BEFORE` trigger and an `AFTER` trigger when modifying `NEW.column` values or validating FK constraints?'
      },
      {
        topic: 'System Design / Concurrency',
        difficulty: 'Medium-Hard',
        title: 'Virtual Hackathon Rapid Architecture: Idempotent REST APIs, Pagination, and Dockerized Deployment',
        prompt:
          'In Virtusa\'s 4–8 hour Virtual Hackathon finale, your team must ship a working Spring Boot + React + SQL prototype under heavy time pressure. How do you structure DB migrations, CORS, DTO validation, and error contracts cleanly so judges see production-grade engineering rather than fragile demo code?',
        whyAsked:
          'Captures the exact engineering differentiators evaluated in Virtusa NeuralHack\'s Virtual Hackathon round.',
        answerHtml:
          '<p>Winning hackathon evaluations come from vertical slice reliability rather than 20 half-broken screens.</p><ul><li><strong>Schema &amp; Seed Automation:</strong> Use Flyway/Liquibase (or deterministic <code>data.sql</code>) + clean entity relationships so any reviewer booting Docker Compose gets working sample data immediately.</li><li><strong>Contract-First Boundaries:</strong> Define clean Request/Response DTOs with Jakarta Bean Validation (<code>@NotBlank</code>, <code>@Positive</code>) + <code>@RestControllerAdvice</code> returning readable JSON errors, and configure explicit <code>CorsConfigurationSource</code> inside Spring Security so React never hits blocked OPTIONS preflights.</li><li><strong>Security &amp; Pagination Hygiene:</strong> Enforce JWT auth + role guards on admin endpoints, use Spring Data <code>Pageable</code> on list views, and write 3–5 focused integration/MockMvc tests proving critical happy + failure paths live during the demo.</li></ul>',
        followUp:
          'If your frontend and backend run on different origins during a live demo and JWT is stored in an HttpOnly cookie vs Authorization header, how do CORS and CSRF configurations differ?'
      },
      {
        topic: 'Language / Runtime Internals',
        difficulty: 'Medium',
        title: 'CompletableFuture Asynchronous Composition vs Sequential Blocking in Microservice Aggregators',
        prompt:
          'Suppose a dashboard API needs UserProfile (120ms), RecentOrders (150ms), and LoyaltyPoints (100ms) from 3 independent microservices. Show how `CompletableFuture.allOf()` cuts latency from 370ms to ~150ms, and explain why using the default `ForkJoinPool.commonPool()` for blocking HTTP calls is dangerous.',
        whyAsked:
          'Virtusa Power Coder / Java Full Stack panels test modern async Java patterns beyond basic `Thread` / `Runnable`.',
        answerHtml:
          '<p>Sequential calls sum latencies (<code>120 + 150 + 100 = 370ms</code>). Firing all three concurrently with <code>CompletableFuture.supplyAsync(..., ioExecutor)</code> overlaps network waits, bounding total latency by <code>max(120, 150, 100) ≈ 150ms</code>.</p><ul><li><strong>CommonPool Starvation Trap:</strong> By default, <code>supplyAsync(fn)</code> uses <code>ForkJoinPool.commonPool()</code> sized to <code>CPU_CORES - 1</code>! Running blocking network/JDBC I/O on the common pool starves every parallel stream and async task across the whole JVM. Always pass a dedicated bounded <code>ExecutorService</code> (or Java 21 Virtual Threads <code>Executors.newVirtualThreadPerTaskExecutor()</code>) and attach <code>.orTimeout(500, TimeUnit.MILLISECONDS).exceptionally(...)</code> per call for graceful partial degradation!</li></ul>',
        followUp:
          'How do `thenApply()` vs `thenCompose()` differ in `CompletableFuture` (analogous to `map` vs `flatMap` in Streams)?'
      },
      {
        topic: 'Core CS & Database Internals',
        difficulty: 'Medium',
        title: 'Spring Transactions (@Transactional) Rollback Rules, Proxy Self-Invocation, and Isolation Propagation',
        prompt:
          'Why does Spring `@Transactional` NOT roll back by default when a method throws a checked `IOException`, and why does calling `this.saveAuditLog()` with `@Transactional(propagation = REQUIRES_NEW)` from another method in the same bean silently ignore `REQUIRES_NEW`?',
        whyAsked:
          'Two classic Spring Boot transactional traps tested in senior/Power Coder Java interviews.',
        answerHtml:
          '<p><strong>1. Checked Exception Rollback Default:</strong> Spring\'s default proxy interceptor only rolls back on unchecked <code>RuntimeException</code> and <code>Error</code>, committing on checked exceptions unless explicitly configured with <code>@Transactional(rollbackFor = Exception.class)</code>.</p><p><strong>2. AOP Proxy Self-Invocation Trap:</strong> Spring implements <code>@Transactional</code> by wrapping your bean in a dynamic proxy. External callers invoke the proxy -> interceptor starts/joins transaction -> invokes target method. Calling <code>this.helper()</code> internally bypasses the proxy completely—executing raw Java method invocation with zero transaction interception! Fix by moving the <code>REQUIRES_NEW</code> method to a separate Spring bean (e.g., <code>AuditService</code>) or using <code>TransactionTemplate</code> explicitly.</p>',
        followUp:
          'When is `Propagation.REQUIRES_NEW` dangerous under limited HikariCP connection pool sizes (pool deadlock)?'
      },
      {
        topic: 'Behavioral & Engineering Judgment',
        difficulty: 'Medium',
        title: 'Hackathon Prioritization Under Deadlines and Defending Technical Decisions to Panel Judges',
        prompt:
          'During Virtusa NeuralHack\'s Virtual Hackathon, two hours before final evaluation your payment integration fails due to an external sandbox outage while another teammate wants to add dark mode UI polish. How do you triage, recover, and present tradeoffs honestly to judges?',
        whyAsked:
          'Evaluates engineering leadership, scope triage under pressure, and technical honesty.',
        answerHtml:
          '<p>Prioritize end-to-end core flow stability over cosmetic polish or broken external dependencies.</p><ul><li><strong>Immediate Triage:</strong> Freeze non-essential UI tweaks immediately; put one teammate on stabilizing the demo flow while isolating the failing external sandbox behind a clean <code>PaymentGateway</code> interface with a deterministic mock/simulator adapter toggled by profile (<code>@Profile("demo")</code>) so the checkout state machine, DB persistence, and JWT flows remain 100% demonstrable.</li><li><strong>Transparent Demo Framing:</strong> Never hide simulated adapters as live integrations—tell judges candidly ("External sandbox went down 2 hours ago, so we swapped our <code>PaymentGateway</code> adapter to deterministic simulator mode while keeping full idempotency and SQL transaction persistence intact"). Judges reward clean interface decoupling and honest composure far more than fragile hacks.</li></ul>',
        followUp:
          'Describe a time you had to simplify an overly ambitious technical design to deliver a reliable product on time.'
      }
    ],
    experiences: [
      {
        trackLabel: 'Virtusa NeuralHack — Power Coder Track + Virtual Hackathon Offer',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'Hackathon / Challenge Fast-Track',
        difficulty: 'Hard',
        verdict: 'Offer Extended',
        overview:
          'Qualified into the Power Coder bracket in R1 OA (solved 5/6 coding problems + CS/Java/SQL MCQs), cleared two deep Java/Spring Boot/JPA technical interviews, and built a working Spring Boot + JWT + React prototype in the Virtual Hackathon finale.',
        rounds: [
          {
            name: 'R1 NeuralHack Online Assessment (Power Coder)',
            duration: '120 mins',
            summary:
              'Java/SQL/Spring MCQs followed by 6 coding questions spanning easy arrays up to bracket balancing and sliding windows.',
            actualQuestions: [
              'Minimum bracket reversals to balance `{}` expression in O(1) space.',
              'Push zeros to end preserving relative order; Kadane max subarray.',
              'Count pairs with exact difference K handling duplicates and K=0.'
            ]
          },
          {
            name: 'R2 Technical Interview 1 (Core Java 8 + SQL + DSA)',
            duration: '40 mins',
            summary:
              'Live coding of Java 8 Streams duplicate-key Map merge, HashMap vs TreeMap comparator bugs, and SQL procedures/2nd salary.',
            actualQuestions: [
              'Convert List<Order> to Map<CustId, Order> keeping highest amount via Streams.',
              'Why does TreeMap keyed by salary overwrite distinct employees, and how do you handle checked exceptions in lambdas?',
              'Contrast Stored Procedures vs Functions and write 2nd highest salary.'
            ]
          },
          {
            name: 'R2 Technical Interview 2 (Spring Boot, JWT & JPA)',
            duration: '40 mins',
            summary:
              'Deep dive into Spring Security FilterChain, Constructor Injection, `@RestControllerAdvice`, and `@EmbeddedId` composite keys.',
            actualQuestions: [
              'Trace a Bearer JWT request through `OncePerRequestFilter` and `SecurityContextHolder`.',
              'Implement `@Embeddable` / `@EmbeddedId` composite key on a CourseEnrollment entity.',
              'Why does `@Transactional(REQUIRES_NEW)` fail on `this.method()` self-invocation?'
            ]
          },
          {
            name: 'R3 Virtual Hackathon Finale + HR',
            duration: '6 hours',
            summary:
              'Built a full-stack RBAC ticketing backend with React frontend, global validation error handling, and clean ER schema; presented live architecture demo to panel.',
            actualQuestions: [
              'Live Demo Q&A: How did you prevent SQL N+1 queries and secure admin endpoints with Spring Security?'
            ]
          }
        ],
        takeaways: [
          'NeuralHack Power Coder interviews test real Spring Boot + JPA + JWT engineering—know `OncePerRequestFilter`, `@RestControllerAdvice`, and `@EmbeddedId` cold.',
          'Practice Java 8 `Collectors.toMap` 3-argument merge functions and `Optional.orElse` vs `orElseGet` differences.',
          'In the Virtual Hackathon, ship a rock-solid end-to-end vertical slice with clean DTO validation and Seed data rather than buggy half-built features.'
        ]
      },
      {
        trackLabel: 'Virtusa NeuralHack — Coder Track (Java Full-Stack Offer)',
        cycle: '2024–2025 Hiring Cycle',
        driveType: 'Hackathon / Challenge Fast-Track',
        difficulty: 'Medium-Hard',
        verdict: 'Offer Extended',
        overview:
          'Cleared R1 OA in the Coder tier (solved 4/6 coding problems cleanly), passed a single 45-minute combined Java/Spring/SQL Technical Interview, and finalized offer in HR.',
        rounds: [
          {
            name: 'R1 NeuralHack OA',
            duration: '120 mins',
            summary:
              'Solved 4/6 coding problems (anagrams, push zeros, pair sum, Kadane) plus strong Core Java & SQL MCQ score.',
            actualQuestions: [
              'Check anagrams in O(N) time and O(1) space.',
              'Push all zeros to end of array preserving order.'
            ]
          },
          {
            name: 'R2 Technical Interview (Java, Spring & SQL)',
            duration: '45 mins',
            summary:
              'Evaluated OOP, Streams, Spring Boot DI, SQL joins/triggers, and live coding.',
            actualQuestions: [
              'Explain IoC Container and why Constructor Injection is preferred over Field Injection.',
              'Write Java 8 Stream to filter and group objects, explaining `Optional` best practices.',
              'Contrast `HashMap` vs `TreeMap` and explain `BEFORE` vs `AFTER` SQL triggers.',
              'Live code minimum bracket reversals or balanced parentheses check.'
            ]
          },
          {
            name: 'HR Discussion',
            duration: '15 mins',
            summary:
              'Assessed location readiness (Chennai, Hyderabad, Pune, Bengaluru) and training commitment.',
            actualQuestions: [
              'Tell me about a tough deadline in your Java project and how you coordinated with teammates.'
            ]
          }
        ],
        takeaways: [
          'Solving 4+ OA problems cleanly puts you comfortably into Coder interviews; hitting 5–6 unlocks Power Coder.',
          'Even in Coder tier, Spring Boot DI (`@Service`, `@RestControllerAdvice`) and JPA entity relationships are heavily tested.',
          'Review SQL Stored Procedures, Triggers, and 2nd highest salary edge cases.'
        ]
      },
      {
        trackLabel: 'On-Campus Virtusa Drive — Rejected at R2 Spring/JPA Round (Key Lessons)',
        cycle: '2025–2026 Hiring Cycle',
        driveType: 'On-Campus',
        difficulty: 'Medium-Hard',
        verdict: 'Rejected in Final Loop',
        overview:
          'Cleared R1 OA easily via strong DSA scores, but stumbled in R2 when asked to build Spring Boot global exception handling, trace JWT filter execution, and explain JPA `@EmbeddedId` vs `@IdClass` composite keys.',
        rounds: [
          {
            name: 'R1 NeuralHack MCQs (Java, Spring & SQL)',
            duration: '45 mins',
            summary:
              'Cleared Core Java, OOP, and SQL objective screening questions.',
            actualQuestions: [
              'Spring Bean scopes, SQL triggers vs stored procedures, and Java 8 Optional MCQs.'
            ]
          },
          {
            name: 'R1 NeuralHack Coding Assessment',
            duration: '75 mins',
            summary:
              'Solved 4.5/6 coding problems including bracket reversals and sliding windows.',
            actualQuestions: [
              'Minimum bracket reversals without stack.',
              'Two-sum / pair-sum variants.'
            ]
          },
          {
            name: 'R2 Java Full Stack Technical Interview (Eliminatory)',
            duration: '40 mins',
            summary:
              'Strong on pure DSA, yet failed Java 8 `Collectors.toMap` duplicate key handling, Spring Security JWT filter chain order, and JPA composite keys.',
            actualQuestions: [
              'Your `Collectors.toMap()` threw IllegalStateException on duplicate keys—fix it live.',
              'Where does `OncePerRequestFilter` run relative to `DispatcherServlet`, and why do we disable CSRF with Bearer JWTs?',
              'How do you map a composite primary key in JPA using `@EmbeddedId` and why are `equals`/`hashCode` mandatory?',
              'Explain why `CompletableFuture.supplyAsync()` without an executor can starve `parallelStream()`.'
            ]
          }
        ],
        takeaways: [
          'Virtusa NeuralHack specifically targets Java Full Stack readiness—DSA alone will not carry R2 if Spring Boot, Security, and JPA knowledge is missing.',
          'Practice writing `@RestControllerAdvice` and `@Embedded`/`@Embeddable` code snippets from memory.',
          'Master Java 8 Stream collectors (`toMap` with merge function, `groupingBy`) and `Optional` idioms before interviewing.'
        ]
      }
    ]
  }
};
