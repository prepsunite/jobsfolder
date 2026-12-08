// 20 New Medium/Hard Graph & Tree Coding Problems for Mock Exams (CAMPUS_DSA)
// Stdin/Stdout format verified against Judge0 & Python runner.
export const CODING_GRAPHS_TREES_20 = [
  {
    id: 'mock-dsa-graph-01',
    topic_id: 'NETWORK_GRAPH_ALGORITHMS',
    track: 'CAMPUS_DSA',
    title: 'Shortest Path in Weighted DAG (Topological Relaxation)',
    slug: 'shortest-path-weighted-dag',
    level: 'HARD',
    category: 'NETWORK_GRAPH_ALGORITHMS',
    category_label: 'Network & Graph Algorithms',
    description: 'Given a Directed Acyclic Graph (DAG) with n vertices (0 to n-1), m weighted directed edges (weights may be negative), and a source vertex s, compute the shortest path distance from s to every vertex. Print n space-separated integers (print INF for unreachable vertices).',
    constraints: ['1 <= n <= 10^4', '0 <= m <= 5 * 10^4', '-10^5 <= w <= 10^5'],
    time_complexity: 'O(V + E)',
    space_complexity: 'O(V + E)',
    explanation: 'Compute topological order via Kahn\'s algorithm, then relax outgoing edges in topological order.',
    sample_cases: [
      { input: '6 7 1\n0 1 5\n0 2 3\n1 3 6\n1 2 2\n2 4 4\n2 5 2\n2 3 7', output: 'INF 0 2 6 6 4', is_hidden: false },
      { input: '4 3 0\n0 1 -2\n1 2 -3\n2 3 4', output: '0 -2 -5 -1', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '3 1 0\n1 2 5', output: '0 INF INF', is_hidden: true },
      { input: '1 0 0', output: '0', is_hidden: true },
      { input: '4 4 0\n0 1 10\n0 2 3\n2 1 2\n1 3 1', output: '0 5 3 6', is_hidden: true },
    ],
    python: `import sys
from collections import deque

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, m, s = int(next(it)), int(next(it)), int(next(it))
    g = [[] for _ in range(n)]
    indeg = [0] * n
    for _ in range(m):
        u, v, w = int(next(it)), int(next(it)), int(next(it))
        g[u].append((v, w))
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    topo = []
    while q:
        u = q.popleft()
        topo.append(u)
        for v, _ in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    INF = 10**18
    dist = [INF] * n
    dist[s] = 0
    for u in topo:
        if dist[u] != INF:
            for v, w in g[u]:
                if dist[u] + w < dist[v]:
                    dist[v] = dist[u] + w
    print(' '.join('INF' if d == INF else str(d) for d in dist))

solve()`,
  },
  {
    id: 'mock-dsa-graph-02',
    topic_id: 'NETWORK_GRAPH_ALGORITHMS',
    track: 'CAMPUS_DSA',
    title: '0-1 BFS Minimum Edge Flips to Reach Target',
    slug: 'zero-one-bfs-min-edge-flips',
    level: 'HARD',
    category: 'NETWORK_GRAPH_ALGORITHMS',
    category_label: 'Network & Graph Algorithms',
    description: 'Given a directed graph of n vertices (1 to n) and m edges, find the minimum number of edges that must be reversed so that vertex n is reachable from vertex 1. Print -1 if impossible.',
    constraints: ['1 <= n <= 10^5', '0 <= m <= 10^5'],
    time_complexity: 'O(V + E)',
    space_complexity: 'O(V + E)',
    explanation: 'Add forward edges with weight 0 and reverse edges with weight 1, then run 0-1 BFS using a deque.',
    sample_cases: [
      { input: '7 7\n1 2\n3 2\n3 4\n7 4\n6 2\n5 6\n7 5', output: '2', is_hidden: false },
      { input: '3 2\n1 2\n2 3', output: '0', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '3 2\n2 1\n3 2', output: '2', is_hidden: true },
      { input: '4 1\n1 2', output: '-1', is_hidden: true },
      { input: '1 0', output: '0', is_hidden: true },
    ],
    python: `import sys
from collections import deque

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, m = int(next(it)), int(next(it))
    g = [[] for _ in range(n + 1)]
    for _ in range(m):
        u, v = int(next(it)), int(next(it))
        g[u].append((v, 0))
        g[v].append((u, 1))
    INF = 10**9
    dist = [INF] * (n + 1)
    dist[1] = 0
    dq = deque([1])
    while dq:
        u = dq.popleft()
        for v, w in g[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                if w == 0: dq.appendleft(v)
                else: dq.append(v)
    print(-1 if dist[n] == INF else dist[n])

solve()`,
  },
  {
    id: 'mock-dsa-graph-03',
    topic_id: 'NETWORK_GRAPH_ALGORITHMS',
    track: 'CAMPUS_DSA',
    title: 'Strongly Connected Components Count (Kosaraju)',
    slug: 'kosaraju-scc-count',
    level: 'HARD',
    category: 'NETWORK_GRAPH_ALGORITHMS',
    category_label: 'Network & Graph Algorithms',
    description: 'Given a directed graph with n vertices (0 to n-1) and m edges, compute the number of Strongly Connected Components (SCCs) using Kosaraju\'s or Tarjan\'s algorithm.',
    constraints: ['1 <= n <= 10^5', '0 <= m <= 2 * 10^5'],
    time_complexity: 'O(V + E)',
    space_complexity: 'O(V + E)',
    explanation: 'Run DFS to record finish order, then run DFS on the transposed graph in reverse finish order.',
    sample_cases: [
      { input: '5 5\n1 0\n0 2\n2 1\n0 3\n3 4', output: '3', is_hidden: false },
      { input: '3 3\n0 1\n1 2\n2 0', output: '1', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '4 3\n0 1\n1 2\n2 3', output: '4', is_hidden: true },
      { input: '4 0', output: '4', is_hidden: true },
      { input: '4 4\n0 1\n1 0\n2 3\n3 2', output: '2', is_hidden: true },
    ],
    python: `import sys
sys.setrecursionlimit(200000)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, m = int(next(it)), int(next(it))
    g = [[] for _ in range(n)]
    rg = [[] for _ in range(n)]
    for _ in range(m):
        u, v = int(next(it)), int(next(it))
        g[u].append(v)
        rg[v].append(u)
    vis = [False] * n
    order = []
    def dfs1(u):
        vis[u] = True
        for v in g[u]:
            if not vis[v]: dfs1(v)
        order.append(u)
    for i in range(n):
        if not vis[i]: dfs1(i)
    vis = [False] * n
    scc = 0
    def dfs2(u):
        vis[u] = True
        for v in rg[u]:
            if not vis[v]: dfs2(v)
    for u in reversed(order):
        if not vis[u]:
            scc += 1
            dfs2(u)
    print(scc)

solve()`,
  },
  {
    id: 'mock-dsa-graph-04',
    topic_id: 'NETWORK_GRAPH_ALGORITHMS',
    track: 'CAMPUS_DSA',
    title: 'Dijkstra Number of Shortest Paths Modulo 10^9+7',
    slug: 'dijkstra-count-shortest-paths',
    level: 'HARD',
    category: 'NETWORK_GRAPH_ALGORITHMS',
    category_label: 'Network & Graph Algorithms',
    description: 'Given an undirected weighted graph with n vertices (0 to n-1) and m positive-weight edges, find the number of distinct shortest paths from vertex 0 to vertex n-1 modulo 10^9 + 7.',
    constraints: ['1 <= n <= 2 * 10^4', '0 <= m <= 10^5', '1 <= w <= 10^9'],
    time_complexity: 'O((V + E) log V)',
    space_complexity: 'O(V + E)',
    explanation: 'Maintain dist[v] and ways[v] during Dijkstra. Update ways[v] when a shorter or equal path is found.',
    sample_cases: [
      { input: '4 4\n0 1 1\n0 2 1\n1 3 1\n2 3 1', output: '2', is_hidden: false },
      { input: '3 3\n0 1 2\n1 2 3\n0 2 5', output: '2', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '3 1\n0 1 5', output: '0', is_hidden: true },
      { input: '1 0', output: '1', is_hidden: true },
      { input: '4 5\n0 1 2\n0 2 2\n1 3 2\n2 3 2\n1 2 1', output: '2', is_hidden: true },
    ],
    python: `import sys, heapq

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, m = int(next(it)), int(next(it))
    g = [[] for _ in range(n)]
    for _ in range(m):
        u, v, w = int(next(it)), int(next(it)), int(next(it))
        g[u].append((v, w))
        g[v].append((u, w))
    MOD = 10**9 + 7
    INF = 10**18
    dist = [INF] * n
    ways = [0] * n
    dist[0] = 0
    ways[0] = 1
    pq = [(0, 0)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in g[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                ways[v] = ways[u]
                heapq.heappush(pq, (nd, v))
            elif nd == dist[v]:
                ways[v] = (ways[v] + ways[u]) % MOD
    print(ways[n - 1] % MOD)

solve()`,
  },
  {
    id: 'mock-dsa-graph-05',
    topic_id: 'NETWORK_GRAPH_ALGORITHMS',
    track: 'CAMPUS_DSA',
    title: 'Kruskal MST With Mandatory Edge Check',
    slug: 'kruskal-mst-mandatory-edge',
    level: 'MEDIUM',
    category: 'NETWORK_GRAPH_ALGORITHMS',
    category_label: 'Network & Graph Algorithms',
    description: 'Given a connected undirected weighted graph with n vertices (0 to n-1) and m edges, find the minimum spanning tree weight, or -1 if the graph is disconnected.',
    constraints: ['1 <= n <= 10^5', '0 <= m <= 2 * 10^5', '1 <= w <= 10^9'],
    time_complexity: 'O(E log E)',
    space_complexity: 'O(V + E)',
    explanation: 'Sort edges by weight and unite components with Disjoint Set Union (path compression + union by rank).',
    sample_cases: [
      { input: '4 5\n0 1 10\n0 2 6\n0 3 5\n1 3 15\n2 3 4', output: '19', is_hidden: false },
      { input: '3 1\n0 1 5', output: '-1', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1 0', output: '0', is_hidden: true },
      { input: '3 3\n0 1 1\n1 2 2\n0 2 3', output: '3', is_hidden: true },
      { input: '4 3\n0 1 5\n1 2 5\n2 3 5', output: '15', is_hidden: true },
    ],
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, m = int(next(it)), int(next(it))
    edges = []
    for _ in range(m):
        u, v, w = int(next(it)), int(next(it)), int(next(it))
        edges.append((w, u, v))
    if n <= 1:
        print(0); return
    edges.sort()
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    total = cnt = 0
    for w, u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            p[ru] = rv
            total += w
            cnt += 1
            if cnt == n - 1: break
    print(total if cnt == n - 1 else -1)

solve()`,
  },
  {
    id: 'mock-dsa-graph-06',
    topic_id: 'NETWORK_GRAPH_ALGORITHMS',
    track: 'CAMPUS_DSA',
    title: 'Bridges in Undirected Graph Count (Tarjan)',
    slug: 'tarjan-bridges-count',
    level: 'HARD',
    category: 'NETWORK_GRAPH_ALGORITHMS',
    category_label: 'Network & Graph Algorithms',
    description: 'Given an undirected graph with n vertices (0 to n-1) and m edges, count the number of critical edges (bridges) whose removal increases the number of connected components.',
    constraints: ['1 <= n <= 10^5', '0 <= m <= 2 * 10^5'],
    time_complexity: 'O(V + E)',
    space_complexity: 'O(V + E)',
    explanation: 'Run Tarjan\'s bridge-finding DFS tracking discovery time tin[u] and lowest reachable ancestor low[u].',
    sample_cases: [
      { input: '4 4\n0 1\n1 2\n2 0\n1 3', output: '1', is_hidden: false },
      { input: '4 3\n0 1\n1 2\n2 3', output: '3', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '3 3\n0 1\n1 2\n2 0', output: '0', is_hidden: true },
      { input: '5 3\n0 1\n2 3\n3 4', output: '3', is_hidden: true },
      { input: '2 0', output: '0', is_hidden: true },
    ],
    python: `import sys
sys.setrecursionlimit(200000)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, m = int(next(it)), int(next(it))
    g = [[] for _ in range(n)]
    for _ in range(m):
        u, v = int(next(it)), int(next(it))
        g[u].append(v)
        g[v].append(u)
    tin = [-1] * n
    low = [0] * n
    timer = [0]
    bridges = [0]
    def dfs(u, p):
        tin[u] = low[u] = timer[0]
        timer[0] += 1
        for v in g[u]:
            if v == p: continue
            if tin[v] != -1:
                if tin[v] < low[u]: low[u] = tin[v]
            else:
                dfs(v, u)
                if low[v] < low[u]: low[u] = low[v]
                if low[v] > tin[u]: bridges[0] += 1
    for i in range(n):
        if tin[i] == -1: dfs(i, -1)
    print(bridges[0])

solve()`,
  },
  {
    id: 'mock-dsa-graph-07',
    topic_id: 'NETWORK_GRAPH_ALGORITHMS',
    track: 'CAMPUS_DSA',
    title: 'Bipartite Graph Maximum Matching (Kuhn)',
    slug: 'bipartite-max-matching-kuhn',
    level: 'HARD',
    category: 'NETWORK_GRAPH_ALGORITHMS',
    category_label: 'Network & Graph Algorithms',
    description: 'Given a bipartite graph with n left vertices (0 to n-1), m right vertices (0 to m-1), and e directed edges from left to right, print the size of the maximum bipartite matching.',
    constraints: ['1 <= n, m <= 500', '0 <= e <= n * m'],
    time_complexity: 'O(V * E)',
    space_complexity: 'O(V + E)',
    explanation: 'Use Kuhn\'s augmenting-path DFS algorithm for each left vertex.',
    sample_cases: [
      { input: '3 3 5\n0 0\n0 1\n1 0\n2 1\n2 2', output: '3', is_hidden: false },
      { input: '3 2 3\n0 0\n1 0\n2 0', output: '1', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '2 2 0', output: '0', is_hidden: true },
      { input: '4 4 6\n0 1\n1 0\n1 2\n2 1\n3 2\n3 3', output: '3', is_hidden: true },
      { input: '2 2 4\n0 0\n0 1\n1 0\n1 1', output: '2', is_hidden: true },
    ],
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, m, e = int(next(it)), int(next(it)), int(next(it))
    g = [[] for _ in range(n)]
    for _ in range(e):
        u, v = int(next(it)), int(next(it))
        g[u].append(v)
    match = [-1] * m
    def dfs(u, vis):
        for v in g[u]:
            if not vis[v]:
                vis[v] = True
                if match[v] == -1 or dfs(match[v], vis):
                    match[v] = u
                    return True
        return False
    res = 0
    for u in range(n):
        if dfs(u, [False] * m): res += 1
    print(res)

solve()`,
  },
  {
    id: 'mock-dsa-graph-08',
    topic_id: 'NETWORK_GRAPH_ALGORITHMS',
    track: 'CAMPUS_DSA',
    title: 'Multi-Source BFS Nearest Safe Exit Distance',
    slug: 'multi-source-bfs-nearest-exit',
    level: 'MEDIUM',
    category: 'NETWORK_GRAPH_ALGORITHMS',
    category_label: 'Network & Graph Algorithms',
    description: 'Given an r x c grid containing 0 (exit), -1 (wall), and 1 (room), compute for every room the shortest 4-directional distance to any exit (-1 if unreachable). Print the resulting grid.',
    constraints: ['1 <= r, c <= 500'],
    time_complexity: 'O(r * c)',
    space_complexity: 'O(r * c)',
    explanation: 'Enqueue all 0 cells initially and run a single multi-source BFS.',
    sample_cases: [
      { input: '3 3\n0 -1 1\n1 1 1\n1 -1 0', output: '0 -1 2\n1 2 1\n2 -1 0', is_hidden: false },
      { input: '2 2\n1 -1\n-1 0', output: '-1 -1\n-1 0', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1 1\n0', output: '0', is_hidden: true },
      { input: '1 3\n0 1 1', output: '0 1 2', is_hidden: true },
      { input: '2 2\n1 1\n1 1', output: '-1 -1\n-1 -1', is_hidden: true },
    ],
    python: `import sys
from collections import deque

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    r, c = int(next(it)), int(next(it))
    g = [[int(next(it)) for _ in range(c)] for _ in range(r)]
    dist = [[-1] * c for _ in range(r)]
    q = deque()
    for i in range(r):
        for j in range(c):
            if g[i][j] == 0:
                dist[i][j] = 0
                q.append((i, j))
    while q:
        x, y = q.popleft()
        for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < r and 0 <= ny < c and g[nx][ny] != -1 and dist[nx][ny] == -1:
                dist[nx][ny] = dist[x][y] + 1
                q.append((nx, ny))
    for row in dist:
        print(' '.join(map(str, row)))

solve()`,
  },
  {
    id: 'mock-dsa-graph-09',
    topic_id: 'NETWORK_GRAPH_ALGORITHMS',
    track: 'CAMPUS_DSA',
    title: 'Lexicographically Smallest Topological Order',
    slug: 'lexicographically-smallest-topo-order',
    level: 'MEDIUM',
    category: 'NETWORK_GRAPH_ALGORITHMS',
    category_label: 'Network & Graph Algorithms',
    description: 'Given a directed graph of n vertices (1 to n) and m edges, print the lexicographically smallest topological ordering, or -1 if the graph contains a cycle.',
    constraints: ['1 <= n <= 10^5', '0 <= m <= 2 * 10^5'],
    time_complexity: 'O((V + E) log V)',
    space_complexity: 'O(V + E)',
    explanation: 'Use Kahn\'s algorithm with a min-heap (priority queue) instead of a standard FIFO queue.',
    sample_cases: [
      { input: '4 4\n1 2\n1 3\n3 4\n2 4', output: '1 2 3 4', is_hidden: false },
      { input: '2 2\n1 2\n2 1', output: '-1', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '4 2\n4 1\n3 2', output: '3 2 4 1', is_hidden: true },
      { input: '3 0', output: '1 2 3', is_hidden: true },
      { input: '3 3\n3 1\n1 2\n2 3', output: '-1', is_hidden: true },
    ],
    python: `import sys, heapq

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, m = int(next(it)), int(next(it))
    g = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)
    for _ in range(m):
        u, v = int(next(it)), int(next(it))
        g[u].append(v)
        indeg[v] += 1
    pq = [i for i in range(1, n + 1) if indeg[i] == 0]
    heapq.heapify(pq)
    res = []
    while pq:
        u = heapq.heappop(pq)
        res.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0: heapq.heappush(pq, v)
    print(' '.join(map(str, res)) if len(res) == n else -1)

solve()`,
  },
  {
    id: 'mock-dsa-graph-10',
    topic_id: 'NETWORK_GRAPH_ALGORITHMS',
    track: 'CAMPUS_DSA',
    title: 'Bellman-Ford Negative Cycle Existence Check',
    slug: 'bellman-ford-neg-cycle-check',
    level: 'HARD',
    category: 'NETWORK_GRAPH_ALGORITHMS',
    category_label: 'Network & Graph Algorithms',
    description: 'Given a directed weighted graph with n vertices (0 to n-1) and m edges (weights may be negative), print YES if any negative-weight cycle exists, otherwise NO.',
    constraints: ['1 <= n <= 500', '0 <= m <= 5000', '-10^5 <= w <= 10^5'],
    time_complexity: 'O(V * E)',
    space_complexity: 'O(V + E)',
    explanation: 'Initialize all distances to 0 (virtual super-source) and run n iterations of Bellman-Ford.',
    sample_cases: [
      { input: '3 3\n0 1 1\n1 2 -3\n2 0 1', output: 'YES', is_hidden: false },
      { input: '3 3\n0 1 1\n1 2 -2\n2 0 1', output: 'NO', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '4 3\n0 1 -5\n1 2 -5\n2 3 -5', output: 'NO', is_hidden: true },
      { input: '4 2\n2 3 -1\n3 2 -1', output: 'YES', is_hidden: true },
      { input: '1 0', output: 'NO', is_hidden: true },
    ],
    python: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, m = int(next(it)), int(next(it))
    edges = [(int(next(it)), int(next(it)), int(next(it))) for _ in range(m)]
    dist = [0] * n
    for i in range(n):
        updated = False
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
                if i == n - 1:
                    print('YES'); return
        if not updated: break
    print('NO')

solve()`,
  },
  {
    id: 'mock-dsa-tree-01',
    topic_id: 'HIERARCHICAL_STRUCTURES',
    track: 'CAMPUS_DSA',
    title: 'Binary Lifting LCA Queries on Tree',
    slug: 'binary-lifting-lca-stdin',
    level: 'HARD',
    category: 'HIERARCHICAL_STRUCTURES',
    category_label: 'Trees & Hierarchical Structures',
    description: 'Given a tree of n vertices (1 to n, rooted at 1) and q queries (u v), print the Lowest Common Ancestor of u and v for each query.',
    constraints: ['1 <= n <= 5 * 10^4', '1 <= q <= 5 * 10^4'],
    time_complexity: 'O((n + q) log n)',
    space_complexity: 'O(n log n)',
    explanation: 'Precompute 2^k-th ancestors via BFS/DFS and lift nodes to equal depth before lifting together.',
    sample_cases: [
      { input: '7 3\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7\n4 5\n4 6\n5 2', output: '2\n1\n2', is_hidden: false },
      { input: '4 2\n1 2\n2 3\n3 4\n1 4\n3 4', output: '1\n3', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1 1\n1 1', output: '1', is_hidden: true },
      { input: '3 2\n1 2\n1 3\n2 3\n2 2', output: '1\n2', is_hidden: true },
      { input: '5 2\n1 2\n1 3\n2 4\n4 5\n5 3\n4 5', output: '1\n4', is_hidden: true },
    ],
    python: `import sys
from collections import deque

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, q = int(next(it)), int(next(it))
    g = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        u, v = int(next(it)), int(next(it))
        g[u].append(v); g[v].append(u)
    LOG = 17
    up = [[0] * LOG for _ in range(n + 1)]
    depth = [0] * (n + 1)
    vis = [False] * (n + 1)
    vis[1] = True; up[1][0] = 1
    dq = deque([1])
    while dq:
        u = dq.popleft()
        for v in g[u]:
            if not vis[v]:
                vis[v] = True; depth[v] = depth[u] + 1; up[v][0] = u
                for k in range(1, LOG): up[v][k] = up[up[v][k - 1]][k - 1]
                dq.append(v)
    out = []
    for _ in range(q):
        u, v = int(next(it)), int(next(it))
        if depth[u] < depth[v]: u, v = v, u
        diff = depth[u] - depth[v]
        for k in range(LOG):
            if (diff >> k) & 1: u = up[u][k]
        if u == v:
            out.append(str(u)); continue
        for k in range(LOG - 1, -1, -1):
            if up[u][k] != up[v][k]:
                u = up[u][k]; v = up[v][k]
        out.append(str(up[u][0]))
    print('\\n'.join(out))

solve()`,
  },
  {
    id: 'mock-dsa-tree-02',
    topic_id: 'HIERARCHICAL_STRUCTURES',
    track: 'CAMPUS_DSA',
    title: 'Tree Rerooting DP: Sum of Distances From Every Node',
    slug: 'tree-rerooting-sum-distances',
    level: 'HARD',
    category: 'HIERARCHICAL_STRUCTURES',
    category_label: 'Trees & Hierarchical Structures',
    description: 'Given an unweighted tree of n nodes (0 to n-1), print n space-separated integers where the i-th integer is the sum of distances from node i to all other nodes.',
    constraints: ['1 <= n <= 10^5'],
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    explanation: 'First DFS computes subtree sizes and root sum; second DFS reroots using ans[v] = ans[u] - sz[v] + (n - sz[v]).',
    sample_cases: [
      { input: '6\n0 1\n0 2\n2 3\n2 4\n2 5', output: '8 12 6 10 10 10', is_hidden: false },
      { input: '3\n0 1\n1 2', output: '3 2 3', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1', output: '0', is_hidden: true },
      { input: '2\n0 1', output: '1 1', is_hidden: true },
      { input: '4\n0 1\n0 2\n0 3', output: '3 5 5 5', is_hidden: true },
    ],
    python: `import sys
sys.setrecursionlimit(200000)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n = int(next(it))
    g = [[] for _ in range(n)]
    for _ in range(n - 1):
        u, v = int(next(it)), int(next(it))
        g[u].append(v); g[v].append(u)
    sz = [1] * n
    ans = [0] * n
    def dfs1(u, p):
        for v in g[u]:
            if v != p:
                dfs1(v, u)
                sz[u] += sz[v]
                ans[u] += ans[v] + sz[v]
    def dfs2(u, p):
        for v in g[u]:
            if v != p:
                ans[v] = ans[u] - sz[v] + (n - sz[v])
                dfs2(v, u)
    dfs1(0, -1)
    dfs2(0, -1)
    print(' '.join(map(str, ans)))

solve()`,
  },
  {
    id: 'mock-dsa-tree-03',
    topic_id: 'HIERARCHICAL_STRUCTURES',
    track: 'CAMPUS_DSA',
    title: 'Euler Tour Subtree Sum With Point Updates',
    slug: 'euler-tour-subtree-sum-stdin',
    level: 'HARD',
    category: 'HIERARCHICAL_STRUCTURES',
    category_label: 'Trees & Hierarchical Structures',
    description: 'Given a rooted tree of n nodes (1 to n, root 1) with initial values, process q queries: "1 u x" sets value[u] = x; "2 u" prints the subtree sum of u.',
    constraints: ['1 <= n, q <= 10^5'],
    time_complexity: 'O((n + q) log n)',
    space_complexity: 'O(n)',
    explanation: 'Flatten the tree using Euler tour entry/exit timestamps [tin[u], tout[u]] and maintain a Fenwick Tree.',
    sample_cases: [
      { input: '5 5\n1 2 3 4 5\n1 2\n1 3\n2 4\n2 5\n2 1\n2 2\n1 4 10\n2 2\n2 1', output: '15\n11\n17\n21', is_hidden: false },
      { input: '3 3\n5 10 15\n1 2\n1 3\n2 3\n1 3 0\n2 1', output: '15\n15', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1 3\n7\n2 1\n1 1 3\n2 1', output: '7\n3', is_hidden: true },
      { input: '4 3\n1 1 1 1\n1 2\n2 3\n3 4\n2 2\n1 3 5\n2 2', output: '3\n7', is_hidden: true },
      { input: '2 2\n10 20\n1 2\n2 2\n2 1', output: '20\n30', is_hidden: true },
    ],
    python: `import sys
sys.setrecursionlimit(200000)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, q = int(next(it)), int(next(it))
    vals = [0] + [int(next(it)) for _ in range(n)]
    g = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        u, v = int(next(it)), int(next(it))
        g[u].append(v); g[v].append(u)
    tin = [0] * (n + 1)
    tout = [0] * (n + 1)
    timer = [0]
    def dfs(u, p):
        timer[0] += 1; tin[u] = timer[0]
        for v in g[u]:
            if v != p: dfs(v, u)
        tout[u] = timer[0]
    dfs(1, 0)
    bit = [0] * (n + 1)
    def add(i, d):
        while i <= n: bit[i] += d; i += i & -i
    def pref(i):
        s = 0
        while i > 0: s += bit[i]; i -= i & -i
        return s
    for i in range(1, n + 1): add(tin[i], vals[i])
    out = []
    for _ in range(q):
        t = int(next(it))
        if t == 1:
            u, x = int(next(it)), int(next(it))
            add(tin[u], x - vals[u]); vals[u] = x
        else:
            u = int(next(it))
            out.append(str(pref(tout[u]) - pref(tin[u] - 1)))
    print('\\n'.join(out))

solve()`,
  },
  {
    id: 'mock-dsa-tree-04',
    topic_id: 'HIERARCHICAL_STRUCTURES',
    track: 'CAMPUS_DSA',
    title: 'Maximum Independent Set Weight on Tree',
    slug: 'tree-max-independent-set-weight',
    level: 'MEDIUM',
    category: 'HIERARCHICAL_STRUCTURES',
    category_label: 'Trees & Hierarchical Structures',
    description: 'Given a tree of n vertices (0 to n-1) with node weights w[i], select a subset of vertices with no two adjacent vertices selected so as to maximize total weight.',
    constraints: ['1 <= n <= 10^5', '0 <= w[i] <= 10^9'],
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    explanation: 'Tree DP with two states per node: take[u] and skip[u].',
    sample_cases: [
      { input: '5\n3 4 5 1 2\n0 1\n0 2\n1 3\n1 4', output: '9', is_hidden: false },
      { input: '4\n10 3 3 3\n0 1\n0 2\n0 3', output: '10', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1\n42', output: '42', is_hidden: true },
      { input: '4\n5 1 1 5\n0 1\n1 2\n2 3', output: '10', is_hidden: true },
      { input: '3\n1 100 1\n0 1\n1 2', output: '100', is_hidden: true },
    ],
    python: `import sys
sys.setrecursionlimit(200000)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n = int(next(it))
    w = [int(next(it)) for _ in range(n)]
    g = [[] for _ in range(n)]
    for _ in range(n - 1):
        u, v = int(next(it)), int(next(it))
        g[u].append(v); g[v].append(u)
    def dfs(u, p):
        skip, take = 0, w[u]
        for v in g[u]:
            if v != p:
                cs, ct = dfs(v, u)
                skip += max(cs, ct)
                take += cs
        return skip, take
    print(max(dfs(0, -1)))

solve()`,
  },
  {
    id: 'mock-dsa-tree-05',
    topic_id: 'HIERARCHICAL_STRUCTURES',
    track: 'CAMPUS_DSA',
    title: 'Minimum Vertex Cover on Tree',
    slug: 'tree-min-vertex-cover-stdin',
    level: 'MEDIUM',
    category: 'HIERARCHICAL_STRUCTURES',
    category_label: 'Trees & Hierarchical Structures',
    description: 'Given an unweighted tree of n vertices (0 to n-1), find the minimum number of vertices to select so that every edge has at least one selected endpoint.',
    constraints: ['1 <= n <= 10^5'],
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    explanation: 'Tree DP: if a node is not picked, all its children must be picked.',
    sample_cases: [
      { input: '5\n0 1\n0 2\n1 3\n1 4', output: '2', is_hidden: false },
      { input: '4\n0 1\n0 2\n0 3', output: '1', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1', output: '0', is_hidden: true },
      { input: '4\n0 1\n1 2\n2 3', output: '2', is_hidden: true },
      { input: '2\n0 1', output: '1', is_hidden: true },
    ],
    python: `import sys
sys.setrecursionlimit(200000)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n = int(next(it))
    g = [[] for _ in range(n)]
    for _ in range(n - 1):
        u, v = int(next(it)), int(next(it))
        g[u].append(v); g[v].append(u)
    def dfs(u, p):
        off, on = 0, 1
        for v in g[u]:
            if v != p:
                co, c1 = dfs(v, u)
                off += c1
                on += min(co, c1)
        return off, on
    print(min(dfs(0, -1)))

solve()`,
  },
  {
    id: 'mock-dsa-tree-06',
    topic_id: 'HIERARCHICAL_STRUCTURES',
    track: 'CAMPUS_DSA',
    title: 'Weighted Tree Diameter',
    slug: 'weighted-tree-diameter-stdin',
    level: 'MEDIUM',
    category: 'HIERARCHICAL_STRUCTURES',
    category_label: 'Trees & Hierarchical Structures',
    description: 'Given a weighted tree of n nodes (0 to n-1) and n-1 edges (u v w), print the maximum path distance between any two nodes.',
    constraints: ['1 <= n <= 10^5', '1 <= w <= 10^9'],
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    explanation: 'Compute top two downward path lengths at each node in a single DFS.',
    sample_cases: [
      { input: '4\n0 1 3\n1 2 4\n1 3 2', output: '7', is_hidden: false },
      { input: '4\n0 1 10\n1 2 20\n2 3 30', output: '60', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1', output: '0', is_hidden: true },
      { input: '5\n0 1 5\n0 2 8\n0 3 2\n0 4 9', output: '17', is_hidden: true },
      { input: '2\n0 1 100', output: '100', is_hidden: true },
    ],
    python: `import sys
sys.setrecursionlimit(200000)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n = int(next(it))
    g = [[] for _ in range(n)]
    for _ in range(n - 1):
        u, v, w = int(next(it)), int(next(it)), int(next(it))
        g[u].append((v, w)); g[v].append((u, w))
    best = [0]
    def dfs(u, p):
        t1 = t2 = 0
        for v, w in g[u]:
            if v != p:
                d = dfs(v, u) + w
                if d > t1: t2, t1 = t1, d
                elif d > t2: t2 = d
        if t1 + t2 > best[0]: best[0] = t1 + t2
        return t1
    dfs(0, -1)
    print(best[0])

solve()`,
  },
  {
    id: 'mock-dsa-tree-07',
    topic_id: 'HIERARCHICAL_STRUCTURES',
    track: 'CAMPUS_DSA',
    title: 'Tree Centroid Finder',
    slug: 'tree-centroid-finder-stdin',
    level: 'HARD',
    category: 'HIERARCHICAL_STRUCTURES',
    category_label: 'Trees & Hierarchical Structures',
    description: 'Given an unweighted tree of n nodes (0 to n-1), find and print the smallest node index that is a centroid (removing it leaves all components of size <= floor(n/2)).',
    constraints: ['1 <= n <= 10^5'],
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    explanation: 'Compute subtree sizes via DFS and check max(max_child_size, n - sz[u]) <= n // 2.',
    sample_cases: [
      { input: '5\n0 1\n1 2\n2 3\n3 4', output: '2', is_hidden: false },
      { input: '4\n0 1\n1 2\n2 3', output: '1', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1', output: '0', is_hidden: true },
      { input: '5\n0 1\n0 2\n0 3\n0 4', output: '0', is_hidden: true },
      { input: '2\n0 1', output: '0', is_hidden: true },
    ],
    python: `import sys
sys.setrecursionlimit(200000)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n = int(next(it))
    if n <= 2: print(0); return
    g = [[] for _ in range(n)]
    for _ in range(n - 1):
        u, v = int(next(it)), int(next(it))
        g[u].append(v); g[v].append(u)
    sz = [0] * n
    best = [n]
    def dfs(u, p):
        sz[u] = 1
        mx = 0
        for v in g[u]:
            if v != p:
                dfs(v, u)
                sz[u] += sz[v]
                if sz[v] > mx: mx = sz[v]
        if max(mx, n - sz[u]) <= n // 2 and u < best[0]:
            best[0] = u
    dfs(0, -1)
    print(best[0])

solve()`,
  },
  {
    id: 'mock-dsa-tree-08',
    topic_id: 'HIERARCHICAL_STRUCTURES',
    track: 'CAMPUS_DSA',
    title: 'Minimum Edge Reversals From Every Tree Root',
    slug: 'tree-min-edge-reversals-reroot',
    level: 'HARD',
    category: 'HIERARCHICAL_STRUCTURES',
    category_label: 'Trees & Hierarchical Structures',
    description: 'Given a directed tree of n nodes (0 to n-1) and n-1 directed edges (u -> v), print n space-separated integers where ans[i] is the minimum edge reversals needed so node i can reach every other node.',
    constraints: ['2 <= n <= 10^5'],
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    explanation: 'Compute reversals for root 0, then reroot in O(n) by adjusting +1/-1 along each edge.',
    sample_cases: [
      { input: '4\n2 0\n2 1\n1 3', output: '1 1 0 2', is_hidden: false },
      { input: '3\n1 2\n2 0', output: '2 0 1', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '2\n0 1', output: '0 1', is_hidden: true },
      { input: '4\n0 1\n0 2\n0 3', output: '0 1 1 1', is_hidden: true },
      { input: '3\n0 1\n0 2', output: '0 1 1', is_hidden: true },
    ],
    python: `import sys
sys.setrecursionlimit(200000)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n = int(next(it))
    g = [[] for _ in range(n)]
    for _ in range(n - 1):
        u, v = int(next(it)), int(next(it))
        g[u].append((v, 0)); g[v].append((u, 1))
    ans = [0] * n
    def dfs1(u, p):
        s = 0
        for v, c in g[u]:
            if v != p: s += c + dfs1(v, u)
        return s
    def dfs2(u, p):
        for v, c in g[u]:
            if v != p:
                ans[v] = ans[u] + (1 if c == 0 else -1)
                dfs2(v, u)
    ans[0] = dfs1(0, -1)
    dfs2(0, -1)
    print(' '.join(map(str, ans)))

solve()`,
  },
  {
    id: 'mock-dsa-tree-09',
    topic_id: 'HIERARCHICAL_STRUCTURES',
    track: 'CAMPUS_DSA',
    title: 'Distance Between Two Nodes in Weighted Tree (LCA)',
    slug: 'weighted-tree-distance-lca',
    level: 'HARD',
    category: 'HIERARCHICAL_STRUCTURES',
    category_label: 'Trees & Hierarchical Structures',
    description: 'Given a weighted tree of n nodes (1 to n) and q queries (u v), print the sum of edge weights along the unique path between u and v.',
    constraints: ['1 <= n, q <= 5 * 10^4', '1 <= w <= 10^9'],
    time_complexity: 'O((n + q) log n)',
    space_complexity: 'O(n log n)',
    explanation: 'Compute distFromRoot[u] and LCA(u, v) using Binary Lifting; answer is dist[u] + dist[v] - 2*dist[lca].',
    sample_cases: [
      { input: '4 2\n1 2 5\n1 3 10\n2 4 3\n4 3\n2 4', output: '18\n3', is_hidden: false },
      { input: '3 2\n1 2 100\n2 3 200\n1 3\n2 2', output: '300\n0', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1 1\n1 1', output: '0', is_hidden: true },
      { input: '5 2\n1 2 1\n1 3 2\n3 4 4\n3 5 8\n4 5\n2 5', output: '12\n11', is_hidden: true },
      { input: '2 1\n1 2 7\n1 2', output: '7', is_hidden: true },
    ],
    python: `import sys
from collections import deque

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n, q = int(next(it)), int(next(it))
    g = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        u, v, w = int(next(it)), int(next(it)), int(next(it))
        g[u].append((v, w)); g[v].append((u, w))
    LOG = 17
    up = [[0] * LOG for _ in range(n + 1)]
    depth = [0] * (n + 1)
    rdist = [0] * (n + 1)
    vis = [False] * (n + 1)
    vis[1] = True; up[1][0] = 1
    dq = deque([1])
    while dq:
        u = dq.popleft()
        for v, w in g[u]:
            if not vis[v]:
                vis[v] = True; depth[v] = depth[u] + 1; rdist[v] = rdist[u] + w; up[v][0] = u
                for k in range(1, LOG): up[v][k] = up[up[v][k - 1]][k - 1]
                dq.append(v)
    def lca(u, v):
        if depth[u] < depth[v]: u, v = v, u
        diff = depth[u] - depth[v]
        for k in range(LOG):
            if (diff >> k) & 1: u = up[u][k]
        if u == v: return u
        for k in range(LOG - 1, -1, -1):
            if up[u][k] != up[v][k]: u = up[u][k]; v = up[v][k]
        return up[u][0]
    out = []
    for _ in range(q):
        u, v = int(next(it)), int(next(it))
        l = lca(u, v)
        out.append(str(rdist[u] + rdist[v] - 2 * rdist[l]))
    print('\\n'.join(out))

solve()`,
  },
  {
    id: 'mock-dsa-tree-10',
    topic_id: 'HIERARCHICAL_STRUCTURES',
    track: 'CAMPUS_DSA',
    title: 'Longest Path Sum in Binary / General Tree (Any to Any)',
    slug: 'tree-max-path-sum-negative-weights',
    level: 'HARD',
    category: 'HIERARCHICAL_STRUCTURES',
    category_label: 'Trees & Hierarchical Structures',
    description: 'Given a tree of n nodes (0 to n-1) with signed integer weights (possibly negative), find the maximum sum of node weights along any non-empty simple path.',
    constraints: ['1 <= n <= 10^5', '-10^4 <= w[i] <= 10^4'],
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    explanation: 'Track the best two non-negative downward branch sums at each node.',
    sample_cases: [
      { input: '5\n-10 9 20 15 7\n0 1\n0 2\n2 3\n2 4', output: '42', is_hidden: false },
      { input: '2\n-3 -1\n0 1', output: '-1', is_hidden: false },
    ],
    hidden_test_cases: [
      { input: '1\n5', output: '5', is_hidden: true },
      { input: '3\n2 -1 3\n0 1\n1 2', output: '4', is_hidden: true },
      { input: '1\n-100', output: '-100', is_hidden: true },
    ],
    python: `import sys
sys.setrecursionlimit(200000)

def solve():
    data = sys.stdin.read().split()
    if not data: return
    it = iter(data)
    n = int(next(it))
    vals = [int(next(it)) for _ in range(n)]
    g = [[] for _ in range(n)]
    for _ in range(n - 1):
        u, v = int(next(it)), int(next(it))
        g[u].append(v); g[v].append(u)
    best = [-10**18]
    def dfs(u, p):
        t1 = t2 = 0
        for v in g[u]:
            if v != p:
                d = max(0, dfs(v, u))
                if d > t1: t2, t1 = t1, d
                elif d > t2: t2 = d
        best[0] = max(best[0], vals[u] + t1 + t2)
        return vals[u] + t1
    dfs(0, -1)
    print(best[0])

solve()`,
  },
];
