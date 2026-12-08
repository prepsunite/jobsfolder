// 20 Medium & Hard stdin/stdout coding problems:
// 10 EXHAUSTIVE_SEARCH_DP, 5 SEARCH_INTERVALS, 5 LINEAR_STRUCTURES

const mkCase = (input, output, is_hidden, explanation) => ({
  input,
  output,
  expected_output: output,
  is_hidden,
  ...(explanation ? { explanation } : {}),
});

export const CODING_DP_DS_20 = [
  // ===================== EXHAUSTIVE_SEARCH_DP (10) =====================
  {
    id: 'mock-dsa-dp-01',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Minimum Cost to Merge Stones in K-Batches',
    slug: 'minimum-cost-to-merge-stones-in-k-batches',
    level: 'HARD',
    category: 'EXHAUSTIVE_SEARCH_DP',
    category_label: 'Dynamic Programming & Exhaustive Search',
    description:
      'You are given n piles of stones arranged in a row, where the i-th pile has stones[i] stones, and an integer k. In one move, you can merge exactly k consecutive piles into one pile, and the cost of this move is equal to the total number of stones in these k piles. Return the minimum cost to merge all piles of stones into one pile. If it is impossible, print -1.',
    constraints: [
      '1 <= n <= 30',
      '2 <= k <= 30',
      '1 <= stones[i] <= 100',
    ],
    sample_input: '4 2\n3 2 4 1',
    sample_output: '20',
    explanation:
      'Merge [3, 2] -> [5, 4, 1] (cost 5), merge [4, 1] -> [5, 5] (cost 5), merge [5, 5] -> [10] (cost 10). Total = 20.',
    sample_cases: [
      mkCase('4 2\n3 2 4 1', '20', false, 'Optimal interval merges yield total cost 20.'),
      mkCase('4 3\n3 2 4 1', '-1', false, 'Cannot reduce 4 piles to 1 pile with k=3.'),
    ],
    hidden_test_cases: [
      mkCase('5 3\n3 5 1 2 6', '25', true),
      mkCase('1 2\n7', '0', true),
      mkCase('6 2\n1 2 3 4 5 6', '51', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    k = int(data[1])
    stones = list(map(int, data[2:2 + n]))
    if (n - 1) % (k - 1) != 0:
        print(-1)
        return
    pref = [0] * (n + 1)
    for i in range(n):
        pref[i + 1] = pref[i] + stones[i]
    INF = 10**12
    dp = [[0] * n for _ in range(n)]
    for length in range(k, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = INF
            for mid in range(i, j, k - 1):
                dp[i][j] = min(dp[i][j], dp[i][mid] + dp[mid + 1][j])
            if (j - i) % (k - 1) == 0:
                dp[i][j] += pref[j + 1] - pref[i]
    print(dp[0][n - 1])

if __name__ == "__main__":
    solve()
`,
      pattern: 'Interval DP with step (k - 1)',
      keyIntuition: 'Only intervals whose length - 1 is divisible by (k - 1) can collapse to a single pile; split at mid with step k - 1 and add range sum when (j - i) % (k - 1) == 0.',
    },
    time_complexity: 'O(n^3 / k)',
    space_complexity: 'O(n^2)',
    hints: ['Check (n - 1) % (k - 1) == 0 first.', 'Use interval DP dp[i][j] representing min cost to merge [i..j] as much as possible.'],
    company_tags: ['Google', 'Amazon', 'Uber'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1001,
  },
  {
    id: 'mock-dsa-dp-02',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Burst Balloons for Maximum Coins',
    slug: 'burst-balloons-for-maximum-coins',
    level: 'HARD',
    category: 'EXHAUSTIVE_SEARCH_DP',
    category_label: 'Dynamic Programming & Exhaustive Search',
    description:
      'You are given n balloons indexed from 0 to n - 1, each painted with a number nums[i]. If you burst balloon i, you gain nums[i - 1] * nums[i] * nums[i + 1] coins (out-of-bounds indices are treated as 1). Find the maximum coins you can collect by bursting the balloons wisely.',
    constraints: [
      '1 <= n <= 300',
      '0 <= nums[i] <= 100',
    ],
    sample_input: '4\n3 1 5 8',
    sample_output: '167',
    explanation:
      'Burst 1 -> 5 -> 3 -> 8: 3*1*5 + 3*5*8 + 1*3*8 + 1*8*1 = 15 + 120 + 24 + 8 = 167.',
    sample_cases: [
      mkCase('4\n3 1 5 8', '167', false, 'Burst in order 1, 5, 3, 8.'),
      mkCase('2\n1 5', '10', false, 'Burst 1 then 5: 1*1*5 + 1*5*1 = 10.'),
    ],
    hidden_test_cases: [
      mkCase('1\n9', '9', true),
      mkCase('5\n2 4 1 3 5', '127', true),
      mkCase('4\n0 0 0 0', '0', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    nums = [1] + list(map(int, data[1:1 + n])) + [1]
    m = len(nums)
    dp = [[0] * m for _ in range(m)]
    for length in range(2, m):
        for left in range(m - length):
            right = left + length
            best = 0
            lr = nums[left] * nums[right]
            for k in range(left + 1, right):
                val = dp[left][k] + dp[k][right] + lr * nums[k]
                if val > best:
                    best = val
            dp[left][right] = best
    print(dp[0][m - 1])

if __name__ == "__main__":
    solve()
`,
      pattern: 'Interval DP (Last Balloon to Burst)',
      keyIntuition: 'Think in reverse: choose which balloon k is burst LAST in open interval (left, right), so its neighbors are fixed as nums[left] and nums[right].',
    },
    time_complexity: 'O(n^3)',
    space_complexity: 'O(n^2)',
    hints: ['Pad nums with 1 on both ends.', 'Define dp[l][r] as max coins from bursting balloons strictly between l and r.'],
    company_tags: ['Google', 'Microsoft', 'Flipkart'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1002,
  },
  {
    id: 'mock-dsa-dp-03',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Minimum Number of Refueling Stops',
    slug: 'minimum-number-of-refueling-stops',
    level: 'HARD',
    category: 'EXHAUSTIVE_SEARCH_DP',
    category_label: 'Dynamic Programming & Exhaustive Search',
    description:
      'A car travels from position 0 to a destination at target miles east, starting with startFuel liters of fuel (1 liter per mile). Along the way, there are n gas stations where station i is at position[i] miles and has fuel[i] liters. Return the minimum number of refueling stops needed to reach target, or -1 if impossible.',
    constraints: [
      '1 <= target, startFuel <= 10^9',
      '0 <= n <= 500',
      '0 < position[0] < position[1] < ... < position[n-1] < target',
    ],
    sample_input: '100 10 4\n10 60\n20 30\n30 30\n60 40',
    sample_output: '2',
    explanation:
      'Reach 10, refuel +60 (fuel=60). Reach 60 (fuel=10), refuel +40 (fuel=50), reach 100.',
    sample_cases: [
      mkCase('100 10 4\n10 60\n20 30\n30 30\n60 40', '2', false, 'Stop at 10 and 60.'),
      mkCase('100 1 1\n10 100', '-1', false, 'Cannot even reach the first station at mile 10.'),
    ],
    hidden_test_cases: [
      mkCase('100 100 0', '0', true),
      mkCase('200 50 3\n50 50\n100 50\n150 50', '3', true),
      mkCase('120 30 3\n25 30\n50 40\n80 20', '3', true),
    ],
    solutions: {
      python: `import sys
import heapq

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    target = int(data[0])
    fuel = int(data[1])
    n = int(data[2])
    stations = []
    idx = 3
    for _ in range(n):
        stations.append((int(data[idx]), int(data[idx + 1])))
        idx += 2
    stations.append((target, 0))
    pq = []
    stops = 0
    prev = 0
    for pos, cap in stations:
        fuel -= (pos - prev)
        while fuel < 0 and pq:
            fuel += -heapq.heappop(pq)
            stops += 1
        if fuel < 0:
            print(-1)
            return
        heapq.heappush(pq, -cap)
        prev = pos
    print(stops)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Greedy + Max-Heap (Retroactive Refueling)',
      keyIntuition: 'Drive until fuel drops below 0, then retroactively refuel from the largest passed station stored in a max-heap.',
    },
    time_complexity: 'O(n log n)',
    space_complexity: 'O(n)',
    hints: ['Store capacities of passed stations in a max-heap.', 'Only pop from the heap when current fuel becomes negative.'],
    company_tags: ['Uber', 'Amazon', 'DE Shaw'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1003,
  },
  {
    id: 'mock-dsa-dp-04',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Wildcard Pattern Matching',
    slug: 'wildcard-pattern-matching',
    level: 'HARD',
    category: 'EXHAUSTIVE_SEARCH_DP',
    category_label: 'Dynamic Programming & Exhaustive Search',
    description:
      'Given a string s and a wildcard pattern p (both lowercase English letters, ? and *), implement wildcard matching where ? matches any single character and * matches any sequence of characters (including the empty sequence). Print YES if the entire string s matches p, otherwise NO. Note: s or p may be "-" to represent an empty string.',
    constraints: [
      '0 <= |s|, |p| <= 2000',
      's contains lowercase letters (or "-" for empty)',
      'p contains lowercase letters, ?, * (or "-" for empty)',
    ],
    sample_input: 'adceb\n*a*b',
    sample_output: 'YES',
    explanation:
      'First * matches "", a matches a, second * matches dce, b matches b.',
    sample_cases: [
      mkCase('adceb\n*a*b', 'YES', false, 'Pattern matches full string.'),
      mkCase('acdcb\na*c?b', 'NO', false, 'd cannot match both c and ? simultaneously as needed.'),
    ],
    hidden_test_cases: [
      mkCase('-\n***', 'YES', true),
      mkCase('aa\n*', 'YES', true),
      mkCase('cb\n?a', 'NO', true),
    ],
    solutions: {
      python: `import sys

def solve():
    lines = sys.stdin.read().splitlines()
    if len(lines) < 2:
        return
    s = "" if lines[0].strip() == "-" else lines[0].strip()
    p = "" if lines[1].strip() == "-" else lines[1].strip()
    n, m = len(s), len(p)
    i = j = 0
    star = -1
    match = 0
    while i < n:
        if j < m and (p[j] == '?' or p[j] == s[i]):
            i += 1
            j += 1
        elif j < m and p[j] == '*':
            star = j
            match = i
            j += 1
        elif star != -1:
            j = star + 1
            match += 1
            i = match
        else:
            print("NO")
            return
    while j < m and p[j] == '*':
        j += 1
    print("YES" if j == m else "NO")

if __name__ == "__main__":
    solve()
`,
      pattern: 'Two Pointers with Backtracking on Last Star',
      keyIntuition: 'Track the most recent * position in p and matched index in s; on mismatch, advance match by 1 and reset j to star + 1.',
    },
    time_complexity: 'O(n + m) average, O(nm) worst',
    space_complexity: 'O(1)',
    hints: ['You only ever need to backtrack to the most recent *.', 'Consume trailing * at the end of p.'],
    company_tags: ['Microsoft', 'Adobe', 'Google'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1004,
  },
  {
    id: 'mock-dsa-dp-05',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Minimum Insertion Steps to Make a String Palindrome',
    slug: 'minimum-insertion-steps-to-make-a-string-palindrome',
    level: 'HARD',
    category: 'EXHAUSTIVE_SEARCH_DP',
    category_label: 'Dynamic Programming & Exhaustive Search',
    description:
      'Given a string s, in one step you can insert any character at any index of the string. Return the minimum number of steps to make s a palindrome.',
    constraints: [
      '1 <= |s| <= 1000',
      's consists of lowercase English letters',
    ],
    sample_input: 'mbadm',
    sample_output: '2',
    explanation:
      'String can become "mbdadbm" or "mdbabdm" with 2 insertions.',
    sample_cases: [
      mkCase('mbadm', '2', false, 'LPS is "mam" of length 3; 5 - 3 = 2 insertions.'),
      mkCase('zzazz', '0', false, 'Already a palindrome.'),
    ],
    hidden_test_cases: [
      mkCase('leetcode', '5', true),
      mkCase('a', '0', true),
      mkCase('abcde', '4', true),
    ],
    solutions: {
      python: `import sys

def solve():
    s = sys.stdin.read().strip()
    if not s:
        return
    n = len(s)
    dp = [0] * n
    for i in range(n - 1, -1, -1):
        new_dp = [0] * n
        new_dp[i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                new_dp[j] = dp[j - 1] + 2
            else:
                new_dp[j] = dp[j] if dp[j] >= new_dp[j - 1] else new_dp[j - 1]
        dp = new_dp
    print(n - dp[n - 1])

if __name__ == "__main__":
    solve()
`,
      pattern: 'Longest Palindromic Subsequence (1D Rolling DP)',
      keyIntuition: 'Minimum insertions equals len(s) minus the length of the longest palindromic subsequence.',
    },
    time_complexity: 'O(n^2)',
    space_complexity: 'O(n)',
    hints: ['Find Longest Palindromic Subsequence (LPS).', 'Answer is n - LPS(s).'],
    company_tags: ['Amazon', 'Goldman Sachs', 'Atlassian'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1005,
  },
  {
    id: 'mock-dsa-dp-06',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Maximum Profit in Job Scheduling',
    slug: 'maximum-profit-in-job-scheduling',
    level: 'HARD',
    category: 'EXHAUSTIVE_SEARCH_DP',
    category_label: 'Dynamic Programming & Exhaustive Search',
    description:
      'You are given n jobs where the i-th job starts at start[i], ends at end[i], and yields profit[i]. You cannot take two overlapping jobs (if a job ends at time X, you may start another at time X). Return the maximum profit you can achieve.',
    constraints: [
      '1 <= n <= 50000',
      '1 <= start[i] < end[i] <= 10^9',
      '1 <= profit[i] <= 10^4',
    ],
    sample_input: '4\n1 3 50\n2 4 10\n3 5 40\n3 6 70',
    sample_output: '120',
    explanation:
      'Choose jobs [1,3] (50) and [3,6] (70) for total profit 120.',
    sample_cases: [
      mkCase('4\n1 3 50\n2 4 10\n3 5 40\n3 6 70', '120', false, 'Pick job 1 and job 4.'),
      mkCase('3\n1 2 20\n2 5 20\n3 6 100', '120', false, 'Pick job 1 and job 3.'),
    ],
    hidden_test_cases: [
      mkCase('5\n1 2 5\n2 3 5\n3 4 5\n4 5 5\n1 5 18', '20', true),
      mkCase('1\n5 10 42', '42', true),
      mkCase('4\n1 4 30\n2 5 40\n4 7 50\n6 8 60', '100', true),
    ],
    solutions: {
      python: `import sys
from bisect import bisect_right

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    jobs = []
    idx = 1
    for _ in range(n):
        s = int(data[idx]); e = int(data[idx + 1]); p = int(data[idx + 2])
        jobs.append((e, s, p))
        idx += 3
    jobs.sort()
    ends = [0]
    dp = [0]
    for e, s, p in jobs:
        k = bisect_right(ends, s) - 1
        cand = dp[k] + p
        if cand > dp[-1]:
            ends.append(e)
            dp.append(cand)
    print(dp[-1])

if __name__ == "__main__":
    solve()
`,
      pattern: 'Weighted Interval Scheduling (DP + Binary Search)',
      keyIntuition: 'Sort jobs by end time; binary search the latest non-overlapping end time <= start[i] and maintain monotonic max-profit DP.',
    },
    time_complexity: 'O(n log n)',
    space_complexity: 'O(n)',
    hints: ['Sort jobs by end time.', 'Use bisect_right on recorded end times to find the best compatible prefix.'],
    company_tags: ['Airbnb', 'Uber', 'Google'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1006,
  },
  {
    id: 'mock-dsa-dp-07',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Distinct Subsequences Count',
    slug: 'distinct-subsequences-count',
    level: 'HARD',
    category: 'EXHAUSTIVE_SEARCH_DP',
    category_label: 'Dynamic Programming & Exhaustive Search',
    description:
      'Given two strings s and t, return the number of distinct subsequences of s which equal t, modulo 10^9 + 7.',
    constraints: [
      '1 <= |s|, |t| <= 1000',
      's and t consist of English letters',
    ],
    sample_input: 'rabbbit\nrabbit',
    sample_output: '3',
    explanation:
      'There are 3 ways to choose 2 of the 3 "b" characters in "rabbbit" to form "rabbit".',
    sample_cases: [
      mkCase('rabbbit\nrabbit', '3', false, '3 ways to match "rabbit".'),
      mkCase('babgbag\nbag', '5', false, '5 distinct subsequences form "bag".'),
    ],
    hidden_test_cases: [
      mkCase('abc\nd', '0', true),
      mkCase('aaaa\naa', '6', true),
      mkCase('abacaba\naba', '6', true),
    ],
    solutions: {
      python: `import sys

def solve():
    lines = sys.stdin.read().splitlines()
    if len(lines) < 2:
        return
    s = lines[0].strip()
    t = lines[1].strip()
    MOD = 10**9 + 7
    m = len(t)
    dp = [0] * (m + 1)
    dp[0] = 1
    for ch in s:
        for j in range(m, 0, -1):
            if ch == t[j - 1]:
                dp[j] = (dp[j] + dp[j - 1]) % MOD
    print(dp[m])

if __name__ == "__main__":
    solve()
`,
      pattern: '2D-to-1D Subsequence DP',
      keyIntuition: 'Iterate j backwards from len(t) down to 1 so each character of s is used at most once per step.',
    },
    time_complexity: 'O(|s| * |t|)',
    space_complexity: 'O(|t|)',
    hints: ['dp[j] = number of ways to form t[:j] from current prefix of s.', 'Update j in reverse order.'],
    company_tags: ['Flipkart', 'Amazon', 'Directi'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1007,
  },
  {
    id: 'mock-dsa-dp-08',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Optimal Partition Equal Subset Sum with K-Difference',
    slug: 'minimum-subset-sum-difference',
    level: 'MEDIUM',
    category: 'EXHAUSTIVE_SEARCH_DP',
    category_label: 'Dynamic Programming & Exhaustive Search',
    description:
      'Given an array of n positive integers, partition the elements into two subsets S1 and S2 such that the absolute difference |sum(S1) - sum(S2)| is minimized. Print this minimum absolute difference.',
    constraints: [
      '1 <= n <= 100',
      '1 <= arr[i] <= 1000',
    ],
    sample_input: '4\n1 6 11 5',
    sample_output: '1',
    explanation:
      'Subset {1, 5, 6} has sum 12 and {11} has sum 11; |12 - 11| = 1.',
    sample_cases: [
      mkCase('4\n1 6 11 5', '1', false, '|12 - 11| = 1.'),
      mkCase('3\n1 2 3', '0', false, '{1, 2} and {3} both sum to 3.'),
    ],
    hidden_test_cases: [
      mkCase('1\n42', '42', true),
      mkCase('5\n3 1 4 2 2', '0', true),
      mkCase('4\n10 20 35 15', '10', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    arr = list(map(int, data[1:1 + n]))
    total = sum(arr)
    half = total // 2
    bits = 1
    mask = (1 << (half + 1)) - 1
    for x in arr:
        bits = (bits | (bits << x)) & mask
    best = 0
    for s in range(half, -1, -1):
        if (bits >> s) & 1:
            best = s
            break
    print(total - 2 * best)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Subset Sum Bitset DP',
      keyIntuition: 'Use a Python big-int bitset to find the largest achievable subset sum <= total // 2; answer is total - 2 * best.',
    },
    time_complexity: 'O(n * sum / word_size)',
    space_complexity: 'O(sum / word_size)',
    hints: ['You only need to check sums up to total // 2.', 'Bitshift OR (bits |= bits << x) computes reachable sums very fast.'],
    company_tags: ['Samsung', 'Amazon', 'Paytm'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1008,
  },
  {
    id: 'mock-dsa-dp-09',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Longest Increasing Subsequence with Reconstruction Count',
    slug: 'number-of-longest-increasing-subsequences',
    level: 'MEDIUM',
    category: 'EXHAUSTIVE_SEARCH_DP',
    category_label: 'Dynamic Programming & Exhaustive Search',
    description:
      'Given an integer array nums of length n, return the number of strictly longest increasing subsequences.',
    constraints: [
      '1 <= n <= 2000',
      '-10^6 <= nums[i] <= 10^6',
    ],
    sample_input: '5\n1 3 5 4 7',
    sample_output: '2',
    explanation:
      'The two LIS of length 4 are [1, 3, 5, 7] and [1, 3, 4, 7].',
    sample_cases: [
      mkCase('5\n1 3 5 4 7', '2', false, 'Two LIS of length 4.'),
      mkCase('5\n2 2 2 2 2', '5', false, 'Five LIS of length 1.'),
    ],
    hidden_test_cases: [
      mkCase('1\n10', '1', true),
      mkCase('6\n1 2 4 3 5 4', '3', true),
      mkCase('5\n5 4 3 2 1', '5', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    nums = list(map(int, data[1:1 + n]))
    length = [1] * n
    count = [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                if length[j] + 1 > length[i]:
                    length[i] = length[j] + 1
                    count[i] = count[j]
                elif length[j] + 1 == length[i]:
                    count[i] += count[j]
    max_len = max(length)
    print(sum(c for l, c in zip(length, count) if l == max_len))

if __name__ == "__main__":
    solve()
`,
      pattern: 'Dual-State LIS DP (length + count)',
      keyIntuition: 'Track both the longest increasing subsequence ending at i and how many ways achieve that exact length.',
    },
    time_complexity: 'O(n^2)',
    space_complexity: 'O(n)',
    hints: ['Maintain length[i] and count[i] simultaneously.', 'Sum count[i] for all indices where length[i] == max(length).'],
    company_tags: ['Facebook', 'Amazon', 'Oracle'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1009,
  },
  {
    id: 'mock-dsa-dp-10',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Travelling Salesperson Minimum Tour Cost',
    slug: 'travelling-salesperson-minimum-tour-cost',
    level: 'HARD',
    category: 'EXHAUSTIVE_SEARCH_DP',
    category_label: 'Dynamic Programming & Exhaustive Search',
    description:
      'Given n cities and an n x n cost matrix where cost[i][j] is the cost to travel from city i to city j, find the minimum cost of a Hamiltonian cycle starting at city 0, visiting every other city exactly once, and returning to city 0.',
    constraints: [
      '2 <= n <= 16',
      '0 <= cost[i][j] <= 10^5',
    ],
    sample_input: '4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0',
    sample_output: '80',
    explanation:
      'Tour 0 -> 1 -> 3 -> 2 -> 0 has cost 10 + 25 + 30 + 15 = 80.',
    sample_cases: [
      mkCase('4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0', '80', false, 'Optimal TSP tour = 80.'),
      mkCase('3\n0 5 10\n5 0 2\n10 2 0', '17', false, '0 -> 1 -> 2 -> 0 = 5 + 2 + 10 = 17.'),
    ],
    hidden_test_cases: [
      mkCase('2\n0 7\n9 0', '16', true),
      mkCase('4\n0 20 42 25\n20 0 30 34\n42 30 0 10\n25 34 10 0', '85', true),
      mkCase('5\n0 2 9 10 7\n1 0 6 4 3\n15 7 0 8 3\n6 3 12 0 11\n9 7 5 6 0', '22', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    cost = []
    idx = 1
    for _ in range(n):
        cost.append(list(map(int, data[idx:idx + n])))
        idx += n
    INF = 10**12
    full = (1 << n) - 1
    dp = [[INF] * n for _ in range(1 << n)]
    dp[1][0] = 0
    for mask in range(1, 1 << n):
        if not (mask & 1):
            continue
        for u in range(n):
            cur = dp[mask][u]
            if cur >= INF:
                continue
            rem = full ^ mask
            while rem:
                lsb = rem & -rem
                v = lsb.bit_length() - 1
                nmask = mask | lsb
                cand = cur + cost[u][v]
                if cand < dp[nmask][v]:
                    dp[nmask][v] = cand
                rem ^= lsb
    ans = min(dp[full][u] + cost[u][0] for u in range(1, n))
    print(ans)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Bitmask DP (Held-Karp)',
      keyIntuition: 'dp[mask][u] holds minimum cost to visit subset mask starting at 0 and ending at u; iterate unset bits via lsb.',
    },
    time_complexity: 'O(n^2 * 2^n)',
    space_complexity: 'O(n * 2^n)',
    hints: ['Fix start city as 0 to avoid rotational duplicates.', 'Use bitmask DP dp[mask][last_city].'],
    company_tags: ['Google', 'Uber', 'Sprinklr'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1010,
  },

  // ===================== SEARCH_INTERVALS (5) =====================
  {
    id: 'mock-dsa-int-01',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Split Array Largest Sum',
    slug: 'split-array-largest-sum',
    level: 'HARD',
    category: 'SEARCH_INTERVALS',
    category_label: 'Binary Search & Intervals',
    description:
      'Given an integer array nums of length n and an integer k, split nums into k non-empty contiguous subarrays such that the largest sum among these k subarrays is minimized. Print the minimized largest sum.',
    constraints: [
      '1 <= n <= 10^5',
      '1 <= k <= min(50, n)',
      '0 <= nums[i] <= 10^6',
    ],
    sample_input: '5 2\n7 2 5 10 8',
    sample_output: '18',
    explanation:
      'Split into [7, 2, 5] (sum 14) and [10, 8] (sum 18). Largest sum = 18.',
    sample_cases: [
      mkCase('5 2\n7 2 5 10 8', '18', false, 'Optimal split yields max subarray sum 18.'),
      mkCase('5 2\n1 2 3 4 5', '9', false, 'Split [1,2,3] and [4,5].'),
    ],
    hidden_test_cases: [
      mkCase('3 3\n1 4 4', '4', true),
      mkCase('4 1\n10 20 30 40', '100', true),
      mkCase('6 3\n5 5 5 5 5 5', '10', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    k = int(data[1])
    nums = list(map(int, data[2:2 + n]))
    lo, hi = max(nums), sum(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        pieces = 1
        cur = 0
        for x in nums:
            if cur + x > mid:
                pieces += 1
                cur = x
            else:
                cur += x
        if pieces <= k:
            hi = mid
        else:
            lo = mid + 1
    print(lo)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Binary Search on Answer',
      keyIntuition: 'Monotonic feasibility: if max subarray sum <= cap is achievable with <= k splits, any larger cap is also achievable.',
    },
    time_complexity: 'O(n log(sum))',
    space_complexity: 'O(1)',
    hints: ['Search range is [max(nums), sum(nums)].', 'Greedily pack elements into the current subarray until adding the next exceeds mid.'],
    company_tags: ['Google', 'Amazon', 'Meta'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1011,
  },
  {
    id: 'mock-dsa-int-02',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Median of Two Sorted Arrays',
    slug: 'median-of-two-sorted-arrays',
    level: 'HARD',
    category: 'SEARCH_INTERVALS',
    category_label: 'Binary Search & Intervals',
    description:
      'Given two sorted integer arrays A (size n) and B (size m), find the median of the combined sorted array in O(log(min(n, m))) time. Print the median formatted to exactly 1 decimal place (e.g., 2.5 or 3.0).',
    constraints: [
      '0 <= n, m <= 10^5',
      'n + m >= 1',
      '-10^6 <= A[i], B[j] <= 10^6',
    ],
    sample_input: '2 1\n1 3\n2',
    sample_output: '2.0',
    explanation:
      'Merged array is [1, 2, 3], median is 2.0.',
    sample_cases: [
      mkCase('2 1\n1 3\n2', '2.0', false, 'Median of [1, 2, 3] is 2.0.'),
      mkCase('2 2\n1 2\n3 4', '2.5', false, 'Median of [1, 2, 3, 4] is 2.5.'),
    ],
    hidden_test_cases: [
      mkCase('0 3\n10 20 30', '20.0', true),
      mkCase('3 3\n1 1 1\n1 1 1', '1.0', true),
      mkCase('4 5\n1 4 7 10\n2 3 6 8 9', '6.0', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    m = int(data[1])
    A = list(map(int, data[2:2 + n]))
    B = list(map(int, data[2 + n:2 + n + m]))
    if n > m:
        A, B, n, m = B, A, m, n
    INF = 10**18
    lo, hi = 0, n
    half = (n + m + 1) // 2
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        a_left = A[i - 1] if i > 0 else -INF
        a_right = A[i] if i < n else INF
        b_left = B[j - 1] if j > 0 else -INF
        b_right = B[j] if j < m else INF
        if a_left <= b_right and b_left <= a_right:
            if (n + m) % 2 == 1:
                ans = float(max(a_left, b_left))
            else:
                ans = (max(a_left, b_left) + min(a_right, b_right)) / 2.0
            print(f"{ans:.1f}")
            return
        elif a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1

if __name__ == "__main__":
    solve()
`,
      pattern: 'Binary Search on Partition Cut',
      keyIntuition: 'Binary search partition index i in the smaller array so left half has (n+m+1)//2 elements and max(left) <= min(right).',
    },
    time_complexity: 'O(log(min(n, m)))',
    space_complexity: 'O(1)',
    hints: ['Always binary search on the shorter array.', 'Use -INF and +INF sentinels for empty partitions.'],
    company_tags: ['Google', 'Microsoft', 'Apple'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1012,
  },
  {
    id: 'mock-dsa-int-03',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Minimum Number of Arrows to Burst Balloons',
    slug: 'minimum-arrows-to-burst-balloons',
    level: 'MEDIUM',
    category: 'SEARCH_INTERVALS',
    category_label: 'Binary Search & Intervals',
    description:
      'There are n spherical balloons taped onto a flat wall, represented by horizontal diameter intervals [x_start, x_end]. An arrow shot vertically at x bursts all balloons with x_start <= x <= x_end. Return the minimum number of arrows required to burst all balloons.',
    constraints: [
      '1 <= n <= 10^5',
      '-2^31 <= x_start <= x_end <= 2^31 - 1',
    ],
    sample_input: '4\n10 16\n2 8\n1 6\n7 12',
    sample_output: '2',
    explanation:
      'Shoot at x = 6 (bursts [2,8] and [1,6]) and x = 11 (bursts [10,16] and [7,12]).',
    sample_cases: [
      mkCase('4\n10 16\n2 8\n1 6\n7 12', '2', false, 'Two arrows suffice.'),
      mkCase('4\n1 2\n3 4\n5 6\n7 8', '4', false, 'Disjoint intervals require 4 arrows.'),
    ],
    hidden_test_cases: [
      mkCase('4\n1 2\n2 3\n3 4\n4 5', '2', true),
      mkCase('1\n-10 10', '1', true),
      mkCase('5\n1 10\n2 9\n3 8\n4 7\n5 6', '1', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    pts = []
    idx = 1
    for _ in range(n):
        pts.append((int(data[idx]), int(data[idx + 1])))
        idx += 2
    pts.sort(key=lambda x: x[1])
    arrows = 1
    end = pts[0][1]
    for s, e in pts[1:]:
        if s > end:
            arrows += 1
            end = e
    print(arrows)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Greedy Interval Stabbing (Sort by End)',
      keyIntuition: 'Sort intervals by right endpoint; shoot at the earliest right endpoint to cover as many overlapping intervals as possible.',
    },
    time_complexity: 'O(n log n)',
    space_complexity: 'O(1)',
    hints: ['Sort by x_end ascending.', 'Only shoot a new arrow when next.x_start > current_arrow_x.'],
    company_tags: ['Salesforce', 'Adobe', 'Atlassian'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1013,
  },
  {
    id: 'mock-dsa-int-04',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Meeting Rooms III (Minimum Delay Scheduler)',
    slug: 'meeting-rooms-iii-most-booked',
    level: 'HARD',
    category: 'SEARCH_INTERVALS',
    category_label: 'Binary Search & Intervals',
    description:
      'You are given r rooms numbered 0 to r - 1 and n meetings [start, end) with unique start times. Each meeting takes the lowest-numbered available room. If no room is available, the meeting is delayed until a room becomes free (keeping its original duration) and takes the room that frees earliest (tie-breaking by lowest room number). Print the room number that hosted the most meetings (tie-break by lowest room number).',
    constraints: [
      '1 <= r <= 100',
      '1 <= n <= 10^5',
      '0 <= start < end <= 5 * 10^5',
    ],
    sample_input: '2 4\n0 10\n1 5\n2 7\n3 4',
    sample_output: '0',
    explanation:
      'Room 0 hosts [0,10) and [10,11); Room 1 hosts [1,5) and [5,10). Tie at 2 -> lowest index 0.',
    sample_cases: [
      mkCase('2 4\n0 10\n1 5\n2 7\n3 4', '0', false, 'Both rooms host 2 meetings; return 0.'),
      mkCase('3 5\n1 20\n2 10\n3 5\n4 9\n6 8', '1', false, 'Room 1 hosts 2 meetings ([2,10) and [10,12)).'),
    ],
    hidden_test_cases: [
      mkCase('1 3\n0 5\n1 3\n2 4', '0', true),
      mkCase('2 3\n0 10\n1 2\n2 3', '1', true),
      mkCase('3 6\n0 5\n1 5\n2 5\n3 4\n4 5\n5 6', '0', true),
    ],
    solutions: {
      python: `import sys
import heapq

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    r = int(data[0])
    n = int(data[1])
    meetings = []
    idx = 2
    for _ in range(n):
        meetings.append((int(data[idx]), int(data[idx + 1])))
        idx += 2
    meetings.sort()
    free = list(range(r))
    heapq.heapify(free)
    busy = []
    cnt = [0] * r
    for s, e in meetings:
        while busy and busy[0][0] <= s:
            _, room = heapq.heappop(busy)
            heapq.heappush(free, room)
        if free:
            room = heapq.heappop(free)
            heapq.heappush(busy, (e, room))
        else:
            avail, room = heapq.heappop(busy)
            heapq.heappush(busy, (avail + (e - s), room))
        cnt[room] += 1
    best_room = max(range(r), key=lambda i: (cnt[i], -i))
    print(best_room)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Dual Min-Heaps (Free Rooms + Busy Rooms)',
      keyIntuition: 'Maintain one min-heap for free room IDs and another for (end_time, room_id); pop all rooms finishing <= s before scheduling.',
    },
    time_complexity: 'O(n log n + n log r)',
    space_complexity: 'O(r)',
    hints: ['Sort meetings by start time.', 'Use two heaps: free (by room index) and busy (by end time, then room index).'],
    company_tags: ['Google', 'Uber', 'Booking.com'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1014,
  },
  {
    id: 'mock-dsa-int-05',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'K-th Smallest Pair Distance',
    slug: 'kth-smallest-pair-distance',
    level: 'HARD',
    category: 'SEARCH_INTERVALS',
    category_label: 'Binary Search & Intervals',
    description:
      'Given an integer array nums of length n and an integer k, return the k-th smallest absolute distance |nums[i] - nums[j]| among all pairs (i, j) with 0 <= i < j < n (1-indexed k).',
    constraints: [
      '2 <= n <= 10^4',
      '0 <= nums[i] <= 10^6',
      '1 <= k <= n * (n - 1) / 2',
    ],
    sample_input: '3 1\n1 3 1',
    sample_output: '0',
    explanation:
      'Pairs: (1,3)->2, (1,1)->0, (3,1)->2. Sorted distances: [0, 2, 2]. 1st is 0.',
    sample_cases: [
      mkCase('3 1\n1 3 1', '0', false, 'Smallest distance is |1 - 1| = 0.'),
      mkCase('3 3\n1 6 1', '5', false, 'Sorted distances: [0, 5, 5]; 3rd is 5.'),
    ],
    hidden_test_cases: [
      mkCase('4 4\n1 2 4 8', '4', true),
      mkCase('5 10\n5 1 9 3 7', '8', true),
      mkCase('2 1\n10 100', '90', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    k = int(data[1])
    nums = sorted(map(int, data[2:2 + n]))
    lo, hi = 0, nums[-1] - nums[0]
    while lo < hi:
        mid = (lo + hi) // 2
        count = 0
        left = 0
        for right in range(n):
            while nums[right] - nums[left] > mid:
                left += 1
            count += right - left
        if count >= k:
            hi = mid
        else:
            lo = mid + 1
    print(lo)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Binary Search on Distance + Sliding Window Count',
      keyIntuition: 'Sort nums; for a candidate distance d, count pairs with diff <= d in O(n) using two pointers.',
    },
    time_complexity: 'O(n log n + n log(max - min))',
    space_complexity: 'O(1)',
    hints: ['Sort the array first.', 'Binary search distance d in [0, max - min] and count pairs <= d with two pointers.'],
    company_tags: ['Google', 'Amazon', 'Microsoft'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1015,
  },

  // ===================== LINEAR_STRUCTURES (5) =====================
  {
    id: 'mock-dsa-lin-01',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Largest Rectangle in Histogram',
    slug: 'largest-rectangle-in-histogram',
    level: 'HARD',
    category: 'LINEAR_STRUCTURES',
    category_label: 'Arrays, Stacks & Sliding Windows',
    description:
      'Given an array of n non-negative integers representing the histogram bar heights where the width of each bar is 1, find the area of the largest rectangle in the histogram.',
    constraints: [
      '1 <= n <= 10^5',
      '0 <= heights[i] <= 10^4',
    ],
    sample_input: '6\n2 1 5 6 2 3',
    sample_output: '10',
    explanation:
      'Bars of height 5 and 6 form a rectangle of height 5 and width 2 -> area 10.',
    sample_cases: [
      mkCase('6\n2 1 5 6 2 3', '10', false, 'Max area is 5 * 2 = 10.'),
      mkCase('2\n2 4', '4', false, 'Max area is 4 * 1 = 4.'),
    ],
    hidden_test_cases: [
      mkCase('5\n6 2 5 4 5', '12', true),
      mkCase('1\n100', '100', true),
      mkCase('4\n0 0 0 0', '0', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    h = list(map(int, data[1:1 + n])) + [0]
    stack = []
    best = 0
    for i, cur in enumerate(h):
        while stack and h[stack[-1]] > cur:
            height = h[stack.pop()]
            width = i if not stack else i - stack[-1] - 1
            area = height * width
            if area > best:
                best = area
        stack.append(i)
    print(best)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Monotonic Increasing Stack',
      keyIntuition: 'Append a sentinel 0 height; whenever a shorter bar pops a taller bar, compute its maximal rectangle bounded by the new stack top and i.',
    },
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    hints: ['Maintain indices of strictly increasing heights on a stack.', 'Append a 0 at the end to flush the stack.'],
    company_tags: ['Amazon', 'Google', 'Uber'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1016,
  },
  {
    id: 'mock-dsa-lin-02',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Shortest Subarray with Sum at Least K',
    slug: 'shortest-subarray-with-sum-at-least-k',
    level: 'HARD',
    category: 'LINEAR_STRUCTURES',
    category_label: 'Arrays, Stacks & Sliding Windows',
    description:
      'Given an integer array nums (which may contain negative integers) of length n and an integer k, return the length of the shortest non-empty contiguous subarray of nums with sum at least k. If there is no such subarray, print -1.',
    constraints: [
      '1 <= n <= 10^5',
      '-10^5 <= nums[i] <= 10^5',
      '1 <= k <= 10^9',
    ],
    sample_input: '3 3\n2 -1 2',
    sample_output: '3',
    explanation:
      'Only the entire array [2, -1, 2] has sum 3 >= 3.',
    sample_cases: [
      mkCase('3 3\n2 -1 2', '3', false, 'Length 3 subarray sums to 3.'),
      mkCase('2 4\n1 2', '-1', false, 'Total sum is 3 < 4.'),
    ],
    hidden_test_cases: [
      mkCase('5 5\n84 -37 32 40 95', '1', true),
      mkCase('6 167\n84 -37 32 40 95 10', '3', true),
      mkCase('4 1\n-1 -2 -3 -4', '-1', true),
    ],
    solutions: {
      python: `import sys
from collections import deque

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    k = int(data[1])
    nums = list(map(int, data[2:2 + n]))
    pref = [0] * (n + 1)
    for i in range(n):
        pref[i + 1] = pref[i] + nums[i]
    dq = deque()
    ans = n + 1
    for i, p in enumerate(pref):
        while dq and p - pref[dq[0]] >= k:
            idx = dq.popleft()
            if i - idx < ans:
                ans = i - idx
        while dq and pref[dq[-1]] >= p:
            dq.pop()
        dq.append(i)
    print(ans if ans <= n else -1)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Monotonic Deque on Prefix Sums',
      keyIntuition: 'Because negatives break plain sliding window, keep prefix indices in increasing prefix-sum order in a deque.',
    },
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    hints: ['Compute prefix sums P[0..n].', 'Pop from front while P[i] - P[dq[0]] >= k, pop from back while P[dq[-1]] >= P[i].'],
    company_tags: ['Goldman Sachs', 'Google', 'DE Shaw'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1017,
  },
  {
    id: 'mock-dsa-lin-03',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Subarrays with K Different Integers',
    slug: 'subarrays-with-k-different-integers',
    level: 'HARD',
    category: 'LINEAR_STRUCTURES',
    category_label: 'Arrays, Stacks & Sliding Windows',
    description:
      'Given an integer array nums of length n and an integer k, return the number of contiguous subarrays that contain exactly k distinct integers.',
    constraints: [
      '1 <= n <= 20000',
      '1 <= nums[i] <= n',
      '1 <= k <= n',
    ],
    sample_input: '5 2\n1 2 1 2 3',
    sample_output: '7',
    explanation:
      'Subarrays with 2 distinct: [1,2], [2,1], [1,2], [2,3], [1,2,1], [2,1,2], [1,2,1,2]. Total = 7.',
    sample_cases: [
      mkCase('5 2\n1 2 1 2 3', '7', false, '7 subarrays have exactly 2 distinct values.'),
      mkCase('5 3\n1 2 1 3 4', '3', false, '[1,2,1,3], [2,1,3], [1,3,4].'),
    ],
    hidden_test_cases: [
      mkCase('4 1\n1 1 1 1', '10', true),
      mkCase('4 4\n1 2 3 4', '1', true),
      mkCase('6 2\n2 1 1 1 2 3', '8', true),
    ],
    solutions: {
      python: `import sys
from collections import defaultdict

def at_most(nums, k):
    if k == 0:
        return 0
    cnt = defaultdict(int)
    left = 0
    distinct = 0
    res = 0
    for right, x in enumerate(nums):
        if cnt[x] == 0:
            distinct += 1
        cnt[x] += 1
        while distinct > k:
            y = nums[left]
            cnt[y] -= 1
            if cnt[y] == 0:
                distinct -= 1
            left += 1
        res += right - left + 1
    return res

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    k = int(data[1])
    nums = list(map(int, data[2:2 + n]))
    print(at_most(nums, k) - at_most(nums, k - 1))

if __name__ == "__main__":
    solve()
`,
      pattern: 'Sliding Window (atMost(k) - atMost(k - 1))',
      keyIntuition: 'Exact-K distinct subarrays equals subarrays with at most K distinct minus subarrays with at most K-1 distinct.',
    },
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    hints: ['Write a helper atMost(k).', 'Return atMost(k) - atMost(k - 1).'],
    company_tags: ['Amazon', 'Flipkart', 'Microsoft'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1018,
  },
  {
    id: 'mock-dsa-lin-04',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Sum of Subarray Minimums',
    slug: 'sum-of-subarray-minimums',
    level: 'MEDIUM',
    category: 'LINEAR_STRUCTURES',
    category_label: 'Arrays, Stacks & Sliding Windows',
    description:
      'Given an integer array arr of length n, find the sum of min(b) over every contiguous subarray b of arr. Since the answer may be large, return it modulo 10^9 + 7.',
    constraints: [
      '1 <= n <= 10^5',
      '1 <= arr[i] <= 10^5',
    ],
    sample_input: '4\n3 1 2 4',
    sample_output: '17',
    explanation:
      'Subarrays: [3], [1], [2], [4], [3,1], [1,2], [2,4], [3,1,2], [1,2,4], [3,1,2,4]. Mins sum to 17.',
    sample_cases: [
      mkCase('4\n3 1 2 4', '17', false, 'Sum of subarray minimums is 17.'),
      mkCase('5\n11 81 94 43 3', '444', false, 'Contribution counting gives 444.'),
    ],
    hidden_test_cases: [
      mkCase('4\n2 2 2 2', '20', true),
      mkCase('1\n99', '99', true),
      mkCase('5\n5 4 3 2 1', '35', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    arr = list(map(int, data[1:1 + n]))
    MOD = 10**9 + 7
    left = [0] * n
    right = [0] * n
    st = []
    for i in range(n):
        while st and arr[st[-1]] > arr[i]:
            st.pop()
        left[i] = i - st[-1] if st else i + 1
        st.append(i)
    st.clear()
    for i in range(n - 1, -1, -1):
        while st and arr[st[-1]] >= arr[i]:
            st.pop()
        right[i] = st[-1] - i if st else n - i
        st.append(i)
    ans = 0
    for i in range(n):
        ans = (ans + arr[i] * left[i] * right[i]) % MOD
    print(ans)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Contribution Technique + Monotonic Stack',
      keyIntuition: 'Use strict < on one side and <= on the other to avoid double-counting equal elements.',
    },
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    hints: ['Find previous less element and next less-or-equal element for each index.', 'Each element contributes arr[i] * left_dist * right_dist.'],
    company_tags: ['Atlassian', 'Amazon', 'Razorpay'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1019,
  },
  {
    id: 'mock-dsa-lin-05',
    topic_id: null,
    track: 'CAMPUS_DSA',
    title: 'Trapping Rain Water in O(1) Space',
    slug: 'trapping-rain-water-constant-space',
    level: 'HARD',
    category: 'LINEAR_STRUCTURES',
    category_label: 'Arrays, Stacks & Sliding Windows',
    description:
      'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
    constraints: [
      '1 <= n <= 10^5',
      '0 <= height[i] <= 10^5',
    ],
    sample_input: '12\n0 1 0 2 1 0 1 3 2 1 2 1',
    sample_output: '6',
    explanation:
      'Total trapped water units = 6.',
    sample_cases: [
      mkCase('12\n0 1 0 2 1 0 1 3 2 1 2 1', '6', false, 'Standard elevation map traps 6 units.'),
      mkCase('6\n4 2 0 3 2 5', '9', false, 'Traps 9 units.'),
    ],
    hidden_test_cases: [
      mkCase('3\n1 2 3', '0', true),
      mkCase('5\n5 0 0 0 5', '15', true),
      mkCase('4\n3 0 2 0', '2', true),
    ],
    solutions: {
      python: `import sys

def solve():
    data = sys.stdin.read().strip().split()
    if not data:
        return
    n = int(data[0])
    h = list(map(int, data[1:1 + n]))
    l, r = 0, n - 1
    lmax = rmax = 0
    water = 0
    while l < r:
        if h[l] <= h[r]:
            if h[l] >= lmax:
                lmax = h[l]
            else:
                water += lmax - h[l]
            l += 1
        else:
            if h[r] >= rmax:
                rmax = h[r]
            else:
                water += rmax - h[r]
            r -= 1
    print(water)

if __name__ == "__main__":
    solve()
`,
      pattern: 'Two Pointers with Running Left/Right Max',
      keyIntuition: 'Whichever side has the smaller boundary height determines the water level at that pointer.',
    },
    time_complexity: 'O(n)',
    space_complexity: 'O(1)',
    hints: ['Advance the pointer with smaller height[ptr].', 'Track left_max and right_max as you go.'],
    company_tags: ['Goldman Sachs', 'Google', 'Amazon'],
    is_hidden: false,
    is_deleted: false,
    sort_order: 1020,
  },
];
