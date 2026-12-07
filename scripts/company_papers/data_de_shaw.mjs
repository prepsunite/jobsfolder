export const DE_SHAW_QUESTIONS = [
  {
    number: 1,
    title: 'Quant Signal Odd Popcount Filter',
    fnName: 'countOddPopcountSignals',
    difficulty: 'Easy',
    description: 'In a D. E. Shaw quantitative telemetry stream, each integer flag mask in <code>signals</code> is considered parity-odd if the number of <code>1</code> bits in its binary representation is odd. Return how many signals are parity-odd.',
    constraints: ['1 <= signals.length <= 10^5', '0 <= signals[i] <= 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'signals = [1, 2, 3, 7, 8]', output: '4' },
      { title: 'Test Case 2', input: 'signals = [0, 3, 5, 15]', output: '0' },
      { title: 'Test Case 3', input: 'signals = [7, 11, 13]', output: '3' },
      { title: 'Test Case 4', input: 'signals = [16]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int countOddPopcountSignals(int[] signals) {
        int cnt = 0;
        for (int x : signals) {
            if ((Integer.bitCount(x) & 1) == 1) cnt++;
        }
        return cnt;
    }
}`,
    pythonSolution: `def countOddPopcountSignals(signals):
    return sum(1 for x in signals if x.bit_count() % 2 == 1)`
  },
  {
    number: 2,
    title: 'Cumulative Alpha Peak Level',
    fnName: 'runningPeakLevel',
    difficulty: 'Easy',
    description: 'A trading strategy starts at cumulative alpha <code>0</code> and experiences sequential integer changes <code>deltas</code>. Return the highest cumulative alpha level achieved at any point (including the starting level <code>0</code>).',
    constraints: ['1 <= deltas.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'deltas = [-5, 1, 5, 0, -7]', output: '1' },
      { title: 'Test Case 2', input: 'deltas = [-4, -3, -2, -1]', output: '0' },
      { title: 'Test Case 3', input: 'deltas = [10, -3, 8, -2]', output: '15' },
      { title: 'Test Case 4', input: 'deltas = [0, 0]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static long runningPeakLevel(int[] deltas) {
        long cur = 0, best = 0;
        for (int d : deltas) {
            cur += d;
            if (cur > best) best = cur;
        }
        return best;
    }
}`,
    pythonSolution: `def runningPeakLevel(deltas):
    cur = best = 0
    for d in deltas:
        cur += d
        if cur > best:
            best = cur
    return best`
  },
  {
    number: 3,
    title: 'Consecutive Duplicate Packet Compactor',
    fnName: 'deduplicatePacketSeq',
    difficulty: 'Easy',
    description: 'Given a multicast market-feed sequence of integer frame IDs <code>seq</code>, collapse any run of identical consecutive IDs into a single occurrence and return the compacted list.',
    constraints: ['0 <= seq.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'seq = [10, 10, 20, 20, 20, 10, 30, 30]', output: '[10, 20, 10, 30]' },
      { title: 'Test Case 2', input: 'seq = [5, 5, 5]', output: '[5]' },
      { title: 'Test Case 3', input: 'seq = [1, 2, 3]', output: '[1, 2, 3]' },
      { title: 'Test Case 4', input: 'seq = []', output: '[]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> deduplicatePacketSeq(int[] seq) {
        List<Integer> res = new ArrayList<>();
        for (int x : seq) {
            if (res.isEmpty() || res.get(res.size() - 1) != x) res.add(x);
        }
        return res;
    }
}`,
    pythonSolution: `def deduplicatePacketSeq(seq):
    res = []
    for x in seq:
        if not res or res[-1] != x:
            res.append(x)
    return res`
  },
  {
    number: 4,
    title: 'XOR Target Signal Pair Counter',
    fnName: 'countXorPairs',
    difficulty: 'Easy',
    description: 'Given integer signal keys <code>keys</code> and a target XOR signature <code>k</code>, count the number of index pairs <code>(i, j)</code> with <code>i &lt; j</code> such that <code>keys[i] ^ keys[j] == k</code>.',
    constraints: ['1 <= keys.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'keys = [1, 2, 2, 1], k = 3', output: '4' },
      { title: 'Test Case 2', input: 'keys = [5, 5, 5], k = 0', output: '3' },
      { title: 'Test Case 3', input: 'keys = [4, 8, 15], k = 1', output: '0' },
      { title: 'Test Case 4', input: 'keys = [3, 6, 5, 0], k = 5', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countXorPairs(int[] keys, int k) {
        Map<Integer, Integer> cnt = new HashMap<>();
        long ans = 0;
        for (int x : keys) {
            ans += cnt.getOrDefault(x ^ k, 0);
            cnt.put(x, cnt.getOrDefault(x, 0) + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `def countXorPairs(keys, k):
    cnt = {}
    ans = 0
    for x in keys:
        ans += cnt.get(x ^ k, 0)
        cnt[x] = cnt.get(x, 0) + 1
    return ans`
  },
  {
    number: 5,
    title: 'Two Missing Sequence Numbers via XOR',
    fnName: 'findTwoMissingSeq',
    difficulty: 'Medium',
    description: 'An ordered packet stream originally contained every integer from <code>1</code> to <code>n</code> (where <code>n = seq.length + 2</code>). Two distinct integers were dropped and the remaining sequence is given in <code>seq</code>. Return the two missing integers sorted ascending in <code>O(n)</code> time and <code>O(1)</code> extra space.',
    constraints: ['1 <= seq.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'seq = [1, 4, 3]', output: '[2, 5]' },
      { title: 'Test Case 2', input: 'seq = [2, 3, 4]', output: '[1, 5]' },
      { title: 'Test Case 3', input: 'seq = [1]', output: '[2, 3]' },
      { title: 'Test Case 4', input: 'seq = [6, 2, 1, 4]', output: '[3, 5]' }
    ],
    javaSolution: `public class Solution {
    public static int[] findTwoMissingSeq(int[] seq) {
        int n = seq.length + 2;
        int xorAll = 0;
        for (int i = 1; i <= n; i++) xorAll ^= i;
        for (int x : seq) xorAll ^= x;
        int lsb = xorAll & -xorAll;
        int a = 0, b = 0;
        for (int i = 1; i <= n; i++) {
            if ((i & lsb) != 0) a ^= i;
            else b ^= i;
        }
        for (int x : seq) {
            if ((x & lsb) != 0) a ^= x;
            else b ^= x;
        }
        return a < b ? new int[]{a, b} : new int[]{b, a};
    }
}`,
    pythonSolution: `def findTwoMissingSeq(seq):
    n = len(seq) + 2
    xor_all = 0
    for i in range(1, n + 1):
        xor_all ^= i
    for x in seq:
        xor_all ^= x
    lsb = xor_all & -xor_all
    a = b = 0
    for i in range(1, n + 1):
        if i & lsb:
            a ^= i
        else:
            b ^= i
    for x in seq:
        if x & lsb:
            a ^= x
        else:
            b ^= x
    return [min(a, b), max(a, b)]`
  },
  {
    number: 6,
    title: 'Subarray Sums Divisible by Bucket K',
    fnName: 'countDivisibleWindows',
    difficulty: 'Medium',
    description: 'Given signed integer tick quantities <code>nums</code> and positive integer <code>k</code>, return the number of non-empty contiguous subarrays whose sum is divisible by <code>k</code>.',
    constraints: ['1 <= nums.length <= 10^5', '1 <= k <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [4, 5, 0, -2, -3, 1], k = 5', output: '7' },
      { title: 'Test Case 2', input: 'nums = [5], k = 9', output: '0' },
      { title: 'Test Case 3', input: 'nums = [3, 3, 3], k = 3', output: '6' },
      { title: 'Test Case 4', input: 'nums = [-1, 2, 9], k = 2', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countDivisibleWindows(int[] nums, int k) {
        int[] modCnt = new int[k];
        modCnt[0] = 1;
        int pref = 0;
        long ans = 0;
        for (int x : nums) {
            pref = ((pref + x) % k + k) % k;
            ans += modCnt[pref];
            modCnt[pref]++;
        }
        return ans;
    }
}`,
    pythonSolution: `def countDivisibleWindows(nums, k):
    mod_cnt = [0] * k
    mod_cnt[0] = 1
    pref = ans = 0
    for x in nums:
        pref = (pref + x) % k
        ans += mod_cnt[pref]
        mod_cnt[pref] += 1
    return ans`
  },
  {
    number: 7,
    title: 'Longest Alternating Signal Sign Run',
    fnName: 'maxAlternatingSignLength',
    difficulty: 'Easy',
    description: 'Given non-zero quantitative alpha readings <code>signals</code>, return the maximum length of a contiguous subarray in which every adjacent pair of readings has opposite signs.',
    constraints: ['1 <= signals.length <= 10^5', 'signals[i] != 0'],
    testCases: [
      { title: 'Test Case 1', input: 'signals = [1, -2, 3, -4, -5, 6, -7]', output: '4' },
      { title: 'Test Case 2', input: 'signals = [1, 2, 3, 4]', output: '1' },
      { title: 'Test Case 3', input: 'signals = [-1, 1, -1, 1]', output: '4' },
      { title: 'Test Case 4', input: 'signals = [-9]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int maxAlternatingSignLength(int[] signals) {
        int cur = 1, best = 1;
        for (int i = 1; i < signals.length; i++) {
            if ((signals[i] > 0) != (signals[i - 1] > 0)) {
                cur++;
                if (cur > best) best = cur;
            } else {
                cur = 1;
            }
        }
        return best;
    }
}`,
    pythonSolution: `def maxAlternatingSignLength(signals):
    cur = best = 1
    for i in range(1, len(signals)):
        if (signals[i] > 0) != (signals[i - 1] > 0):
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 1
    return best`
  },
  {
    number: 8,
    title: 'Power-of-Two Memory Slab Counter',
    fnName: 'countPowerOfTwoBuffers',
    difficulty: 'Easy',
    description: 'Given slab byte sizes <code>sizes</code> requested by a low-latency ring allocator, count how many requests are exact powers of <code>2</code>.',
    constraints: ['1 <= sizes.length <= 10^5', '0 <= sizes[i] <= 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'sizes = [0, 1, 2, 3, 4, 6, 8, 16]', output: '5' },
      { title: 'Test Case 2', input: 'sizes = [3, 5, 6, 7]', output: '0' },
      { title: 'Test Case 3', input: 'sizes = [1024, 2048]', output: '2' },
      { title: 'Test Case 4', input: 'sizes = [1]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int countPowerOfTwoBuffers(int[] sizes) {
        int cnt = 0;
        for (int x : sizes) {
            if (x > 0 && (x & (x - 1)) == 0) cnt++;
        }
        return cnt;
    }
}`,
    pythonSolution: `def countPowerOfTwoBuffers(sizes):
    return sum(1 for x in sizes if x > 0 and (x & (x - 1)) == 0)`
  },
  {
    number: 9,
    title: 'Integer Floor VWAP Calculator',
    fnName: 'computeIntegerVwap',
    difficulty: 'Easy',
    description: 'Given positive execution <code>prices</code> and trade <code>volumes</code>, compute the volume-weighted average price rounded down to an integer: <code>sum(prices[i] * volumes[i]) // sum(volumes[i])</code>.',
    constraints: ['1 <= prices.length == volumes.length <= 10^5', '1 <= prices[i], volumes[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [100, 102, 105], volumes = [10, 20, 10]', output: '102' },
      { title: 'Test Case 2', input: 'prices = [50, 60], volumes = [1, 1]', output: '55' },
      { title: 'Test Case 3', input: 'prices = [10, 11], volumes = [2, 1]', output: '10' },
      { title: 'Test Case 4', input: 'prices = [250], volumes = [100]', output: '250' }
    ],
    javaSolution: `public class Solution {
    public static long computeIntegerVwap(int[] prices, int[] volumes) {
        long num = 0, den = 0;
        for (int i = 0; i < prices.length; i++) {
            num += (long) prices[i] * volumes[i];
            den += volumes[i];
        }
        return num / den;
    }
}`,
    pythonSolution: `def computeIntegerVwap(prices, volumes):
    return sum(p * v for p, v in zip(prices, volumes)) // sum(volumes)`
  },
  {
    number: 10,
    title: 'Unique Telemetry Frequency Check',
    fnName: 'areAllFrequenciesUnique',
    difficulty: 'Easy',
    description: 'Given integer event type codes <code>events</code>, return <code>true</code> if the frequency of every distinct event code is unique, or <code>false</code> if any two distinct codes occur the same number of times.',
    constraints: ['1 <= events.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'events = [1, 2, 2, 1, 1, 3]', output: 'true' },
      { title: 'Test Case 2', input: 'events = [1, 2]', output: 'false' },
      { title: 'Test Case 3', input: 'events = [-3, 0, 1, -3, 1, 1, 1, -3, 10, 0]', output: 'true' },
      { title: 'Test Case 4', input: 'events = [7, 7, 8, 8]', output: 'false' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean areAllFrequenciesUnique(int[] events) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int e : events) freq.put(e, freq.getOrDefault(e, 0) + 1);
        Set<Integer> seen = new HashSet<>();
        for (int v : freq.values()) {
            if (!seen.add(v)) return false;
        }
        return true;
    }
}`,
    pythonSolution: `from collections import Counter
def areAllFrequenciesUnique(events):
    freqs = list(Counter(events).values())
    return len(freqs) == len(set(freqs))`
  },
  {
    number: 11,
    title: 'Dominant Market Regime Detector',
    fnName: 'findDominantRegime',
    difficulty: 'Easy',
    description: 'Given market regime identifiers <code>regimes</code> where one dominant regime is guaranteed to occur strictly more than <code>n / 2</code> times, identify and return the dominant regime ID in <code>O(n)</code> time and <code>O(1)</code> space.',
    constraints: ['1 <= regimes.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'regimes = [3, 2, 3]', output: '3' },
      { title: 'Test Case 2', input: 'regimes = [2, 2, 1, 1, 1, 2, 2]', output: '2' },
      { title: 'Test Case 3', input: 'regimes = [9]', output: '9' },
      { title: 'Test Case 4', input: 'regimes = [4, 4, 5, 4, 6]', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int findDominantRegime(int[] regimes) {
        int cand = 0, cnt = 0;
        for (int r : regimes) {
            if (cnt == 0) cand = r;
            cnt += (r == cand) ? 1 : -1;
        }
        return cand;
    }
}`,
    pythonSolution: `def findDominantRegime(regimes):
    cand = cnt = 0
    for r in regimes:
        if cnt == 0:
            cand = r
        cnt += 1 if r == cand else -1
    return cand`
  },
  {
    number: 12,
    title: 'Maximum Sorted Packet Sequence Gap',
    fnName: 'maxSortedPacketGap',
    difficulty: 'Easy',
    description: 'Given an unsorted list of packet timestamps <code>nums</code>, return the maximum difference between two successive elements when the array is sorted in ascending order (<code>0</code> if fewer than 2 elements).',
    constraints: ['0 <= nums.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [3, 6, 9, 1]', output: '3' },
      { title: 'Test Case 2', input: 'nums = [10]', output: '0' },
      { title: 'Test Case 3', input: 'nums = [100, 1, 50, 51]', output: '49' },
      { title: 'Test Case 4', input: 'nums = [5, 5, 5]', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxSortedPacketGap(int[] nums) {
        if (nums.length < 2) return 0;
        int[] a = nums.clone();
        Arrays.sort(a);
        int best = 0;
        for (int i = 1; i < a.length; i++) best = Math.max(best, a[i] - a[i - 1]);
        return best;
    }
}`,
    pythonSolution: `def maxSortedPacketGap(nums):
    if len(nums) < 2:
        return 0
    a = sorted(nums)
    return max(a[i] - a[i - 1] for i in range(1, len(a)))`
  },
  {
    number: 13,
    title: 'Prefix XOR Range Query Engine',
    fnName: 'rangeXorQueries',
    difficulty: 'Easy',
    description: 'Given integer signal values <code>arr</code> and inclusive 0-indexed queries <code>queries</code> <code>[l, r]</code>, return the bitwise XOR of elements from index <code>l</code> through <code>r</code> for each query.',
    constraints: ['1 <= arr.length, queries.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'arr = [1, 3, 4, 8], queries = [[0, 1], [1, 2], [0, 3], [3, 3]]', output: '[2, 7, 14, 8]' },
      { title: 'Test Case 2', input: 'arr = [4, 8, 2, 10], queries = [[2, 3], [1, 3], [0, 0]]', output: '[8, 0, 4]' },
      { title: 'Test Case 3', input: 'arr = [7], queries = [[0, 0]]', output: '[7]' },
      { title: 'Test Case 4', input: 'arr = [5, 5, 5], queries = [[0, 2], [0, 1]]', output: '[5, 0]' }
    ],
    javaSolution: `public class Solution {
    public static int[] rangeXorQueries(int[] arr, int[][] queries) {
        int n = arr.length;
        int[] pref = new int[n + 1];
        for (int i = 0; i < n; i++) pref[i + 1] = pref[i] ^ arr[i];
        int[] ans = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            ans[i] = pref[queries[i][1] + 1] ^ pref[queries[i][0]];
        }
        return ans;
    }
}`,
    pythonSolution: `def rangeXorQueries(arr, queries):
    pref = [0]
    for x in arr:
        pref.append(pref[-1] ^ x)
    return [pref[r + 1] ^ pref[l] for l, r in queries]`
  },
  {
    number: 14,
    title: 'Bitwise State Transition Flip Count',
    fnName: 'totalBitFlips',
    difficulty: 'Easy',
    description: 'Given state pairs <code>pairs</code> <code>[startMask, targetMask]</code>, return the total number of single-bit flips required across all pairs to transform each <code>startMask</code> into <code>targetMask</code>.',
    constraints: ['1 <= pairs.length <= 10^5', '0 <= startMask, targetMask < 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'pairs = [[10, 7], [3, 4]]', output: '6' },
      { title: 'Test Case 2', input: 'pairs = [[5, 5], [0, 0]]', output: '0' },
      { title: 'Test Case 3', input: 'pairs = [[0, 15]]', output: '4' },
      { title: 'Test Case 4', input: 'pairs = [[1, 2], [4, 8]]', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int totalBitFlips(int[][] pairs) {
        int ans = 0;
        for (int[] p : pairs) ans += Integer.bitCount(p[0] ^ p[1]);
        return ans;
    }
}`,
    pythonSolution: `def totalBitFlips(pairs):
    return sum((a ^ b).bit_count() for a, b in pairs)`
  },
  {
    number: 15,
    title: 'Monotonic Price Drift Validator',
    fnName: 'isMonotonicStream',
    difficulty: 'Easy',
    description: 'Given tick observations <code>ticks</code>, return <code>true</code> if the sequence is monotonically non-decreasing or monotonically non-increasing, otherwise <code>false</code>.',
    constraints: ['1 <= ticks.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ticks = [1, 2, 2, 3]', output: 'true' },
      { title: 'Test Case 2', input: 'ticks = [6, 5, 4, 4]', output: 'true' },
      { title: 'Test Case 3', input: 'ticks = [1, 3, 2]', output: 'false' },
      { title: 'Test Case 4', input: 'ticks = [42]', output: 'true' }
    ],
    javaSolution: `public class Solution {
    public static boolean isMonotonicStream(int[] ticks) {
        boolean inc = true, dec = true;
        for (int i = 1; i < ticks.length; i++) {
            if (ticks[i] < ticks[i - 1]) inc = false;
            if (ticks[i] > ticks[i - 1]) dec = false;
        }
        return inc || dec;
    }
}`,
    pythonSolution: `def isMonotonicStream(ticks):
    inc = all(ticks[i] >= ticks[i - 1] for i in range(1, len(ticks)))
    dec = all(ticks[i] <= ticks[i - 1] for i in range(1, len(ticks)))
    return inc or dec`
  },
  {
    number: 16,
    title: 'High-Frequency Limit Order Book Matcher',
    fnName: 'matchLimitOrderStream',
    difficulty: 'Medium',
    description: 'Incoming limit orders arrive sequentially in <code>orders</code> as <code>[side, price, qty]</code> (<code>side = 1</code> for buy, <code>0</code> for sell). A buy order aggressively matches against resting sell orders with <code>sellPrice &lt;= buyPrice</code> (lowest sell price first), and any remaining quantity rests in the buy book. Symmetrically, a sell order matches resting buy orders with <code>buyPrice &gt;= sellPrice</code> (highest buy price first). Return total shares matched.',
    constraints: ['1 <= orders.length <= 5 * 10^4', '1 <= price, qty <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'orders = [[0, 100, 10], [0, 102, 5], [1, 101, 12]]', output: '10' },
      { title: 'Test Case 2', input: 'orders = [[1, 50, 20], [0, 45, 8], [0, 50, 15]]', output: '20' },
      { title: 'Test Case 3', input: 'orders = [[1, 90, 10], [0, 95, 10]]', output: '0' },
      { title: 'Test Case 4', input: 'orders = [[0, 10, 5], [1, 12, 3], [1, 10, 2]]', output: '5' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long matchLimitOrderStream(int[][] orders) {
        PriorityQueue<int[]> buys = new PriorityQueue<>((a, b) -> Integer.compare(b[0], a[0]));
        PriorityQueue<int[]> sells = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        long matched = 0;
        for (int[] o : orders) {
            int side = o[0], price = o[1], qty = o[2];
            if (side == 1) {
                while (qty > 0 && !sells.isEmpty() && sells.peek()[0] <= price) {
                    int[] top = sells.peek();
                    int fill = Math.min(qty, top[1]);
                    matched += fill;
                    qty -= fill;
                    top[1] -= fill;
                    if (top[1] == 0) sells.poll();
                }
                if (qty > 0) buys.add(new int[]{price, qty});
            } else {
                while (qty > 0 && !buys.isEmpty() && buys.peek()[0] >= price) {
                    int[] top = buys.peek();
                    int fill = Math.min(qty, top[1]);
                    matched += fill;
                    qty -= fill;
                    top[1] -= fill;
                    if (top[1] == 0) buys.poll();
                }
                if (qty > 0) sells.add(new int[]{price, qty});
            }
        }
        return matched;
    }
}`,
    pythonSolution: `import heapq
def matchLimitOrderStream(orders):
    buys = []   # (-price, qty)
    sells = []  # (price, qty)
    matched = 0
    for side, price, qty in orders:
        if side == 1:
            while qty > 0 and sells and sells[0][0] <= price:
                sp, sq = heapq.heappop(sells)
                fill = min(qty, sq)
                matched += fill
                qty -= fill
                if sq > fill:
                    heapq.heappush(sells, (sp, sq - fill))
            if qty > 0:
                heapq.heappush(buys, [-price, qty])
        else:
            while qty > 0 and buys and -buys[0][0] >= price:
                bp_neg, bq = heapq.heappop(buys)
                fill = min(qty, bq)
                matched += fill
                qty -= fill
                if bq > fill:
                    heapq.heappush(buys, [bp_neg, bq - fill])
            if qty > 0:
                heapq.heappush(sells, [price, qty])
    return matched`
  },
  {
    number: 17,
    title: 'Longest Bounded-Volatility Subarray',
    fnName: 'longestBoundedSpread',
    difficulty: 'Medium',
    description: 'Given tick prices <code>nums</code> and volatility threshold <code>limit</code>, return the length of the longest contiguous subarray where the absolute difference between its maximum and minimum values is at most <code>limit</code>.',
    constraints: ['1 <= nums.length <= 10^5', '0 <= limit <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [8, 2, 4, 7], limit = 4', output: '2' },
      { title: 'Test Case 2', input: 'nums = [10, 1, 2, 4, 7, 2], limit = 5', output: '4' },
      { title: 'Test Case 3', input: 'nums = [4, 2, 2, 2, 4, 4, 2, 2], limit = 0', output: '3' },
      { title: 'Test Case 4', input: 'nums = [1, 5], limit = 3', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestBoundedSpread(int[] nums, int limit) {
        Deque<Integer> maxD = new ArrayDeque<>(), minD = new ArrayDeque<>();
        int l = 0, best = 0;
        for (int r = 0; r < nums.length; r++) {
            while (!maxD.isEmpty() && nums[maxD.peekLast()] < nums[r]) maxD.pollLast();
            while (!minD.isEmpty() && nums[minD.peekLast()] > nums[r]) minD.pollLast();
            maxD.addLast(r);
            minD.addLast(r);
            while (nums[maxD.peekFirst()] - nums[minD.peekFirst()] > limit) {
                if (maxD.peekFirst() == l) maxD.pollFirst();
                if (minD.peekFirst() == l) minD.pollFirst();
                l++;
            }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `from collections import deque
def longestBoundedSpread(nums, limit):
    max_d, min_d = deque(), deque()
    l = best = 0
    for r, x in enumerate(nums):
        while max_d and nums[max_d[-1]] < x:
            max_d.pop()
        while min_d and nums[min_d[-1]] > x:
            min_d.pop()
        max_d.append(r)
        min_d.append(r)
        while nums[max_d[0]] - nums[min_d[0]] > limit:
            if max_d[0] == l:
                max_d.popleft()
            if min_d[0] == l:
                min_d.popleft()
            l += 1
        if r - l + 1 > best:
            best = r - l + 1
    return best`
  },
  {
    number: 18,
    title: 'Minimum Signal Coverage Window',
    fnName: 'minSignalCoverageWindow',
    difficulty: 'Hard',
    description: 'Given signal stream string <code>stream</code> and target tag multiset string <code>target</code>, return the shortest contiguous substring of <code>stream</code> containing every character of <code>target</code> with at least its multiplicity (or <code>"NONE"</code> if impossible). Test cases guarantee a unique shortest window when non-empty.',
    constraints: ['1 <= stream.length, target.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'stream = "ADOBECODEBANC", target = "ABC"', output: 'BANC' },
      { title: 'Test Case 2', input: 'stream = "AA", target = "AA"', output: 'AA' },
      { title: 'Test Case 3', input: 'stream = "A", target = "AA"', output: 'NONE' },
      { title: 'Test Case 4', input: 'stream = "XYZABBC", target = "ABC"', output: 'ABBC' }
    ],
    javaSolution: `public class Solution {
    public static String minSignalCoverageWindow(String stream, String target) {
        int[] need = new int[128];
        for (int i = 0; i < target.length(); i++) need[target.charAt(i)]++;
        int rem = target.length(), l = 0, bestLen = Integer.MAX_VALUE, bestStart = 0;
        for (int r = 0; r < stream.length(); r++) {
            char c = stream.charAt(r);
            if (need[c] > 0) rem--;
            need[c]--;
            while (rem == 0) {
                if (r - l + 1 < bestLen) {
                    bestLen = r - l + 1;
                    bestStart = l;
                }
                char lc = stream.charAt(l++);
                need[lc]++;
                if (need[lc] > 0) rem++;
            }
        }
        return bestLen == Integer.MAX_VALUE ? "NONE" : stream.substring(bestStart, bestStart + bestLen);
    }
}`,
    pythonSolution: `from collections import Counter
def minSignalCoverageWindow(stream, target):
    need = Counter(target)
    rem = len(target)
    l = 0
    best = (float('inf'), 0)
    for r, ch in enumerate(stream):
        if need[ch] > 0:
            rem -= 1
        need[ch] -= 1
        while rem == 0:
            if r - l + 1 < best[0]:
                best = (r - l + 1, l)
            lc = stream[l]
            need[lc] += 1
            if need[lc] > 0:
                rem += 1
            l += 1
    return "NONE" if best[0] == float('inf') else stream[best[1]:best[1] + best[0]]`
  },
  {
    number: 19,
    title: 'Trapped Order-Book Depth Capacity',
    fnName: 'trappedLiquidityVolume',
    difficulty: 'Hard',
    description: 'Given non-negative bar heights <code>heights</code> representing resting limit-order walls across price buckets, compute how much trapped liquidity volume can accumulate between walls.',
    constraints: ['1 <= heights.length <= 10^5', '0 <= heights[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'heights = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]', output: '6' },
      { title: 'Test Case 2', input: 'heights = [4, 2, 0, 3, 2, 5]', output: '9' },
      { title: 'Test Case 3', input: 'heights = [1, 2, 3, 4]', output: '0' },
      { title: 'Test Case 4', input: 'heights = [5, 0, 5]', output: '5' }
    ],
    javaSolution: `public class Solution {
    public static long trappedLiquidityVolume(int[] heights) {
        int l = 0, r = heights.length - 1;
        int lMax = 0, rMax = 0;
        long ans = 0;
        while (l < r) {
            if (heights[l] < heights[r]) {
                lMax = Math.max(lMax, heights[l]);
                ans += lMax - heights[l++];
            } else {
                rMax = Math.max(rMax, heights[r]);
                ans += rMax - heights[r--];
            }
        }
        return ans;
    }
}`,
    pythonSolution: `def trappedLiquidityVolume(heights):
    l, r = 0, len(heights) - 1
    l_max = r_max = ans = 0
    while l < r:
        if heights[l] < heights[r]:
            l_max = max(l_max, heights[l])
            ans += l_max - heights[l]
            l += 1
        else:
            r_max = max(r_max, heights[r])
            ans += r_max - heights[r]
            r -= 1
    return ans`
  },
  {
    number: 20,
    title: 'Minimum Feed Ingestion Throughput',
    fnName: 'minIngestionSpeed',
    difficulty: 'Medium',
    description: 'Given market-feed batch packet counts <code>batches</code> and total available processing hours <code>hours</code> (<code>hours &gt;= batches.length</code>), an engine processes one batch per hour at constant integer speed <code>s</code> packets/hour (taking <code>ceil(b / s)</code> hours per batch). Return the minimum integer speed <code>s</code> to finish all batches within <code>hours</code>.',
    constraints: ['1 <= batches.length <= 10^4', 'batches.length <= hours <= 10^9', '1 <= batches[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'batches = [3, 6, 7, 11], hours = 8', output: '4' },
      { title: 'Test Case 2', input: 'batches = [30, 11, 23, 4, 20], hours = 5', output: '30' },
      { title: 'Test Case 3', input: 'batches = [30, 11, 23, 4, 20], hours = 6', output: '23' },
      { title: 'Test Case 4', input: 'batches = [100], hours = 10', output: '10' }
    ],
    javaSolution: `public class Solution {
    public static int minIngestionSpeed(int[] batches, long hours) {
        int lo = 1, hi = 0;
        for (int b : batches) hi = Math.max(hi, b);
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            long need = 0;
            for (int b : batches) need += (b + mid - 1L) / mid;
            if (need <= hours) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minIngestionSpeed(batches, hours):
    lo, hi = 1, max(batches)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((b + mid - 1) // mid for b in batches) <= hours:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 21,
    title: 'Next Greater Circular Signal',
    fnName: 'nextGreaterCircular',
    difficulty: 'Medium',
    description: 'Given a circular ring buffer of integers <code>nums</code>, return an array where each index holds the first strictly greater number found by scanning forward circularly, or <code>-1</code> if none exists.',
    constraints: ['1 <= nums.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [1, 2, 1]', output: '[2, -1, 2]' },
      { title: 'Test Case 2', input: 'nums = [1, 2, 3, 4, 3]', output: '[2, 3, 4, -1, 4]' },
      { title: 'Test Case 3', input: 'nums = [5, 5, 5]', output: '[-1, -1, -1]' },
      { title: 'Test Case 4', input: 'nums = [8]', output: '[-1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] nextGreaterCircular(int[] nums) {
        int n = nums.length;
        int[] ans = new int[n];
        Arrays.fill(ans, -1);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < 2 * n; i++) {
            int val = nums[i % n];
            while (!st.isEmpty() && nums[st.peek()] < val) {
                ans[st.pop()] = val;
            }
            if (i < n) st.push(i);
        }
        return ans;
    }
}`,
    pythonSolution: `def nextGreaterCircular(nums):
    n = len(nums)
    ans = [-1] * n
    st = []
    for i in range(2 * n):
        val = nums[i % n]
        while st and nums[st[-1]] < val:
            ans[st.pop()] = val
        if i < n:
            st.append(i)
    return ans`
  },
  {
    number: 22,
    title: 'Subarrays with Exactly K Distinct Tickers',
    fnName: 'countExactlyKDistinct',
    difficulty: 'Hard',
    description: 'Given an execution sequence of ticker IDs <code>tickers</code> and integer <code>k</code>, return the number of contiguous subarrays containing exactly <code>k</code> distinct ticker IDs.',
    constraints: ['1 <= tickers.length <= 5 * 10^4', '1 <= k <= tickers.length'],
    testCases: [
      { title: 'Test Case 1', input: 'tickers = [1, 2, 1, 2, 3], k = 2', output: '7' },
      { title: 'Test Case 2', input: 'tickers = [1, 2, 1, 3, 4], k = 3', output: '3' },
      { title: 'Test Case 3', input: 'tickers = [1, 1, 1], k = 1', output: '6' },
      { title: 'Test Case 4', input: 'tickers = [1, 2, 3], k = 4', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static long atMost(int[] nums, int k) {
        if (k <= 0) return 0;
        Map<Integer, Integer> cnt = new HashMap<>();
        int l = 0;
        long ans = 0;
        for (int r = 0; r < nums.length; r++) {
            cnt.put(nums[r], cnt.getOrDefault(nums[r], 0) + 1);
            while (cnt.size() > k) {
                int lv = nums[l++];
                int c = cnt.get(lv) - 1;
                if (c == 0) cnt.remove(lv);
                else cnt.put(lv, c);
            }
            ans += r - l + 1;
        }
        return ans;
    }
    public static long countExactlyKDistinct(int[] tickers, int k) {
        return atMost(tickers, k) - atMost(tickers, k - 1);
    }
}`,
    pythonSolution: `from collections import defaultdict
def countExactlyKDistinct(tickers, k):
    def at_most(limit):
        if limit <= 0:
            return 0
        cnt = defaultdict(int)
        l = ans = 0
        for r, x in enumerate(tickers):
            cnt[x] += 1
            while len(cnt) > limit:
                lv = tickers[l]
                cnt[lv] -= 1
                if cnt[lv] == 0:
                    del cnt[lv]
                l += 1
            ans += r - l + 1
        return ans
    return at_most(k) - at_most(k - 1)`
  },
  {
    number: 23,
    title: 'Insert and Merge Trading Session',
    fnName: 'insertTradingSession',
    difficulty: 'Medium',
    description: 'Given sorted non-overlapping trading session intervals <code>sessions</code> <code>[start, end]</code> and a new interval <code>newSession</code>, insert <code>newSession</code> and merge any overlapping or touching intervals, returning the sorted result.',
    constraints: ['0 <= sessions.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'sessions = [[1, 3], [6, 9]], newSession = [2, 5]', output: '[[1, 5], [6, 9]]' },
      { title: 'Test Case 2', input: 'sessions = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], newSession = [4, 8]', output: '[[1, 2], [3, 10], [12, 16]]' },
      { title: 'Test Case 3', input: 'sessions = [], newSession = [5, 7]', output: '[[5, 7]]' },
      { title: 'Test Case 4', input: 'sessions = [[1, 5]], newSession = [5, 8]', output: '[[1, 8]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] insertTradingSession(int[][] sessions, int[] newSession) {
        List<int[]> res = new ArrayList<>();
        int i = 0, n = sessions.length;
        int ns = newSession[0], ne = newSession[1];
        while (i < n && sessions[i][1] < ns) res.add(sessions[i++]);
        while (i < n && sessions[i][0] <= ne) {
            ns = Math.min(ns, sessions[i][0]);
            ne = Math.max(ne, sessions[i][1]);
            i++;
        }
        res.add(new int[]{ns, ne});
        while (i < n) res.add(sessions[i++]);
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def insertTradingSession(sessions, newSession):
    res = []
    i, n = 0, len(sessions)
    ns, ne = newSession
    while i < n and sessions[i][1] < ns:
        res.append(sessions[i])
        i += 1
    while i < n and sessions[i][0] <= ne:
        ns = min(ns, sessions[i][0])
        ne = max(ne, sessions[i][1])
        i += 1
    res.append([ns, ne])
    while i < n:
        res.append(sessions[i])
        i += 1
    return res`
  },
  {
    number: 24,
    title: 'Maximum Circular Alpha Subarray',
    fnName: 'maxCircularAlphaSum',
    difficulty: 'Medium',
    description: 'Given a circular array of daily alpha signals <code>nums</code>, return the maximum possible sum of a non-empty contiguous subarray (wrapping around the end at most once).',
    constraints: ['1 <= nums.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [5, -3, 5]', output: '10' },
      { title: 'Test Case 2', input: 'nums = [1, -2, 3, -2]', output: '3' },
      { title: 'Test Case 3', input: 'nums = [-3, -2, -3]', output: '-2' },
      { title: 'Test Case 4', input: 'nums = [8, -1, -2, 7]', output: '15' }
    ],
    javaSolution: `public class Solution {
    public static long maxCircularAlphaSum(int[] nums) {
        long total = 0, curMax = 0, maxSum = Long.MIN_VALUE, curMin = 0, minSum = Long.MAX_VALUE;
        for (int x : nums) {
            total += x;
            curMax = Math.max(x, curMax + x);
            maxSum = Math.max(maxSum, curMax);
            curMin = Math.min(x, curMin + x);
            minSum = Math.min(minSum, curMin);
        }
        return maxSum > 0 ? Math.max(maxSum, total - minSum) : maxSum;
    }
}`,
    pythonSolution: `def maxCircularAlphaSum(nums):
    total = 0
    cur_max = cur_min = 0
    max_sum, min_sum = float('-inf'), float('inf')
    for x in nums:
        total += x
        cur_max = max(x, cur_max + x)
        max_sum = max(max_sum, cur_max)
        cur_min = min(x, cur_min + x)
        min_sum = min(min_sum, cur_min)
    return max(max_sum, total - min_sum) if max_sum > 0 else max_sum`
  },
  {
    number: 25,
    title: 'K-th Smallest Across Two Sorted Tick Streams',
    fnName: 'kthInTwoSortedStreams',
    difficulty: 'Hard',
    description: 'Given two sorted non-decreasing integer arrays <code>a</code> and <code>b</code> and a 1-indexed integer <code>k</code>, find the <code>k</code>-th smallest element in their combined sorted union in <code>O(log(min(m, n)))</code> time.',
    constraints: ['0 <= a.length, b.length <= 10^5', '1 <= k <= a.length + b.length'],
    testCases: [
      { title: 'Test Case 1', input: 'a = [2, 3, 6, 7, 9], b = [1, 4, 8, 10], k = 5', output: '6' },
      { title: 'Test Case 2', input: 'a = [100, 112, 256], b = [72, 86, 113], k = 4', output: '112' },
      { title: 'Test Case 3', input: 'a = [], b = [5, 10, 15], k = 2', output: '10' },
      { title: 'Test Case 4', input: 'a = [1, 2], b = [1, 2], k = 3', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int kthInTwoSortedStreams(int[] a, int[] b, int k) {
        if (a.length > b.length) return kthInTwoSortedStreams(b, a, k);
        int m = a.length, n = b.length;
        int lo = Math.max(0, k - n), hi = Math.min(k, m);
        while (lo <= hi) {
            int i = (lo + hi) / 2;
            int j = k - i;
            int aL = (i == 0) ? Integer.MIN_VALUE : a[i - 1];
            int aR = (i == m) ? Integer.MAX_VALUE : a[i];
            int bL = (j == 0) ? Integer.MIN_VALUE : b[j - 1];
            int bR = (j == n) ? Integer.MAX_VALUE : b[j];
            if (aL <= bR && bL <= aR) return Math.max(aL, bL);
            if (aL > bR) hi = i - 1;
            else lo = i + 1;
        }
        return -1;
    }
}`,
    pythonSolution: `def kthInTwoSortedStreams(a, b, k):
    if len(a) > len(b):
        a, b = b, a
    m, n = len(a), len(b)
    lo, hi = max(0, k - n), min(k, m)
    while lo <= hi:
        i = (lo + hi) // 2
        j = k - i
        aL = float('-inf') if i == 0 else a[i - 1]
        aR = float('inf') if i == m else a[i]
        bL = float('-inf') if j == 0 else b[j - 1]
        bR = float('inf') if j == n else b[j]
        if aL <= bR and bL <= aR:
            return max(aL, bL)
        if aL > bR:
            hi = i - 1
        else:
            lo = i + 1
    return -1`
  },
  {
    number: 26,
    title: 'Directional Order Cancellation Stack',
    fnName: 'survivingOrderSignals',
    difficulty: 'Medium',
    description: 'Given non-zero directional order signals <code>orders</code> (positive = rightward buy, negative = leftward sell, absolute value = size), whenever a rightward buy immediately precedes a leftward sell they collide: the smaller magnitude disappears, and if equal both disappear. Return surviving orders.',
    constraints: ['1 <= orders.length <= 10^5', 'orders[i] != 0'],
    testCases: [
      { title: 'Test Case 1', input: 'orders = [5, 10, -5]', output: '[5, 10]' },
      { title: 'Test Case 2', input: 'orders = [8, -8]', output: '[]' },
      { title: 'Test Case 3', input: 'orders = [10, 2, -5]', output: '[10]' },
      { title: 'Test Case 4', input: 'orders = [-2, -1, 1, 2]', output: '[-2, -1, 1, 2]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> survivingOrderSignals(int[] orders) {
        Deque<Integer> st = new ArrayDeque<>();
        for (int o : orders) {
            boolean alive = true;
            while (alive && o < 0 && !st.isEmpty() && st.peekLast() > 0) {
                if (st.peekLast() < -o) st.pollLast();
                else if (st.peekLast() == -o) { st.pollLast(); alive = false; }
                else alive = false;
            }
            if (alive) st.addLast(o);
        }
        return new ArrayList<>(st);
    }
}`,
    pythonSolution: `def survivingOrderSignals(orders):
    st = []
    for o in orders:
        alive = True
        while alive and o < 0 and st and st[-1] > 0:
            if st[-1] < -o:
                st.pop()
            elif st[-1] == -o:
                st.pop()
                alive = False
            else:
                alive = False
        if alive:
            st.append(o)
    return st`
  },
  {
    number: 27,
    title: 'Minimum Parallel Matching Engines',
    fnName: 'minMatchingEngines',
    difficulty: 'Medium',
    description: 'Given trading session intervals <code>sessions</code> <code>[start, end]</code> where an engine finishing at <code>end</code> can immediately accept a session starting at <code>end</code>, return the minimum number of engines required.',
    constraints: ['1 <= sessions.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'sessions = [[0, 30], [5, 10], [15, 20]]', output: '2' },
      { title: 'Test Case 2', input: 'sessions = [[1, 5], [5, 8], [8, 12]]', output: '1' },
      { title: 'Test Case 3', input: 'sessions = [[1, 10], [2, 9], [3, 8], [4, 7]]', output: '4' },
      { title: 'Test Case 4', input: 'sessions = [[2, 4]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minMatchingEngines(int[][] sessions) {
        int n = sessions.length;
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = sessions[i][0];
            e[i] = sessions[i][1];
        }
        Arrays.sort(s);
        Arrays.sort(e);
        int cur = 0, best = 0, j = 0;
        for (int st : s) {
            while (e[j] <= st) { cur--; j++; }
            cur++;
            best = Math.max(best, cur);
        }
        return best;
    }
}`,
    pythonSolution: `def minMatchingEngines(sessions):
    starts = sorted(x[0] for x in sessions)
    ends = sorted(x[1] for x in sessions)
    cur = best = j = 0
    for s in starts:
        while ends[j] <= s:
            cur -= 1
            j += 1
        cur += 1
        if cur > best:
            best = cur
    return best`
  },
  {
    number: 28,
    title: 'Diagonal Factor Matrix Traverse',
    fnName: 'diagonalOrderMatrix',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> factor exposure matrix <code>mat</code>, return all elements in alternating diagonal order starting at <code>(0, 0)</code> going up-right, then down-left, etc.',
    constraints: ['1 <= m, n <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[1, 2, 4, 7, 5, 3, 6, 8, 9]' },
      { title: 'Test Case 2', input: 'mat = [[1, 2], [3, 4]]', output: '[1, 2, 3, 4]' },
      { title: 'Test Case 3', input: 'mat = [[5]]', output: '[5]' },
      { title: 'Test Case 4', input: 'mat = [[1, 2, 3]]', output: '[1, 2, 3]' }
    ],
    javaSolution: `public class Solution {
    public static int[] diagonalOrderMatrix(int[][] mat) {
        int m = mat.length, n = mat[0].length;
        int[] res = new int[m * n];
        int r = 0, c = 0, idx = 0;
        boolean up = true;
        while (idx < m * n) {
            res[idx++] = mat[r][c];
            if (up) {
                if (c == n - 1) { r++; up = false; }
                else if (r == 0) { c++; up = false; }
                else { r--; c++; }
            } else {
                if (r == m - 1) { c++; up = true; }
                else if (c == 0) { r++; up = true; }
                else { r++; c--; }
            }
        }
        return res;
    }
}`,
    pythonSolution: `def diagonalOrderMatrix(mat):
    m, n = len(mat), len(mat[0])
    res = []
    r = c = 0
    up = True
    while len(res) < m * n:
        res.append(mat[r][c])
        if up:
            if c == n - 1: r += 1; up = False
            elif r == 0: c += 1; up = False
            else: r -= 1; c += 1
        else:
            if r == m - 1: c += 1; up = True
            elif c == 0: r += 1; up = True
            else: r += 1; c -= 1
    return res`
  },
  {
    number: 29,
    title: 'Maximum Leverage Factor Product',
    fnName: 'maxSubarrayProduct',
    difficulty: 'Medium',
    description: 'Given integer daily leverage multipliers <code>nums</code>, return the largest product of any non-empty contiguous subarray.',
    constraints: ['1 <= nums.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [2, 3, -2, 4]', output: '6' },
      { title: 'Test Case 2', input: 'nums = [-2, 0, -1]', output: '0' },
      { title: 'Test Case 3', input: 'nums = [-2, 3, -4]', output: '24' },
      { title: 'Test Case 4', input: 'nums = [-5]', output: '-5' }
    ],
    javaSolution: `public class Solution {
    public static long maxSubarrayProduct(int[] nums) {
        long mx = nums[0], mn = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            long x = nums[i];
            long a = mx * x, b = mn * x;
            mx = Math.max(x, Math.max(a, b));
            mn = Math.min(x, Math.min(a, b));
            best = Math.max(best, mx);
        }
        return best;
    }
}`,
    pythonSolution: `def maxSubarrayProduct(nums):
    mx = mn = best = nums[0]
    for x in nums[1:]:
        cand = (x, mx * x, mn * x)
        mx = max(cand)
        mn = min(cand)
        if mx > best:
            best = mx
    return best`
  },
  {
    number: 30,
    title: 'Row-Column Sorted Factor Lookup',
    fnName: 'searchFactorMatrix',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> matrix <code>mat</code> where every row is sorted ascending left-to-right and every column is sorted ascending top-to-bottom, return <code>true</code> if <code>target</code> is present in <code>O(m + n)</code> time, else <code>false</code>.',
    constraints: ['1 <= m, n <= 300'],
    testCases: [
      { title: 'Test Case 1', input: 'mat = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], target = 5', output: 'true' },
      { title: 'Test Case 2', input: 'mat = [[1, 4, 7], [2, 5, 8]], target = 6', output: 'false' },
      { title: 'Test Case 3', input: 'mat = [[10]], target = 10', output: 'true' },
      { title: 'Test Case 4', input: 'mat = [[1, 3], [2, 4]], target = 4', output: 'true' }
    ],
    javaSolution: `public class Solution {
    public static boolean searchFactorMatrix(int[][] mat, int target) {
        int r = 0, c = mat[0].length - 1;
        while (r < mat.length && c >= 0) {
            if (mat[r][c] == target) return true;
            if (mat[r][c] > target) c--;
            else r++;
        }
        return false;
    }
}`,
    pythonSolution: `def searchFactorMatrix(mat, target):
    r, c = 0, len(mat[0]) - 1
    while r < len(mat) and c >= 0:
        if mat[r][c] == target:
            return True
        if mat[r][c] > target:
            c -= 1
        else:
            r += 1
    return False`
  },
  {
    number: 31,
    title: 'Unique Zero-Beta Factor Triplets',
    fnName: 'countZeroBetaTriplets',
    difficulty: 'Medium',
    description: 'Given integer factor exposures <code>nums</code>, count the number of distinct value triplets <code>(a, b, c)</code> with <code>a &lt;= b &lt;= c</code> that can be formed from three distinct indices such that <code>a + b + c == 0</code>.',
    constraints: ['3 <= nums.length <= 3000'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [-1, 0, 1, 2, -1, -4]', output: '2' },
      { title: 'Test Case 2', input: 'nums = [0, 1, 1]', output: '0' },
      { title: 'Test Case 3', input: 'nums = [0, 0, 0, 0]', output: '1' },
      { title: 'Test Case 4', input: 'nums = [-2, 0, 1, 1, 2]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countZeroBetaTriplets(int[] nums) {
        int[] a = nums.clone();
        Arrays.sort(a);
        int cnt = 0, n = a.length;
        for (int i = 0; i < n - 2; i++) {
            if (i > 0 && a[i] == a[i - 1]) continue;
            int l = i + 1, r = n - 1;
            while (l < r) {
                int s = a[i] + a[l] + a[r];
                if (s == 0) {
                    cnt++;
                    l++;
                    r--;
                    while (l < r && a[l] == a[l - 1]) l++;
                    while (l < r && a[r] == a[r + 1]) r--;
                } else if (s < 0) l++;
                else r--;
            }
        }
        return cnt;
    }
}`,
    pythonSolution: `def countZeroBetaTriplets(nums):
    a = sorted(nums)
    n = len(a)
    cnt = 0
    for i in range(n - 2):
        if i > 0 and a[i] == a[i - 1]:
            continue
        l, r = i + 1, n - 1
        while l < r:
            s = a[i] + a[l] + a[r]
            if s == 0:
                cnt += 1
                l += 1
                r -= 1
                while l < r and a[l] == a[l - 1]: l += 1
                while l < r and a[r] == a[r + 1]: r -= 1
            elif s < 0:
                l += 1
            else:
                r -= 1
    return cnt`
  },
  {
    number: 32,
    title: 'Sort Flags by Binary Popcount',
    fnName: 'sortByPopcount',
    difficulty: 'Medium',
    description: 'Given non-negative integer flag masks <code>nums</code>, sort them ascending by the count of <code>1</code> bits in their binary representation, breaking ties by numerical value ascending.',
    constraints: ['1 <= nums.length <= 10^4', '0 <= nums[i] <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [0, 1, 2, 3, 4, 5, 6, 7, 8]', output: '[0, 1, 2, 4, 8, 3, 5, 6, 7]' },
      { title: 'Test Case 2', input: 'nums = [1024, 512, 256, 128, 64]', output: '[64, 128, 256, 512, 1024]' },
      { title: 'Test Case 3', input: 'nums = [7, 3, 1]', output: '[1, 3, 7]' },
      { title: 'Test Case 4', input: 'nums = [15]', output: '[15]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] sortByPopcount(int[] nums) {
        Integer[] box = new Integer[nums.length];
        for (int i = 0; i < nums.length; i++) box[i] = nums[i];
        Arrays.sort(box, (a, b) -> {
            int ca = Integer.bitCount(a), cb = Integer.bitCount(b);
            return ca != cb ? Integer.compare(ca, cb) : Integer.compare(a, b);
        });
        int[] res = new int[nums.length];
        for (int i = 0; i < nums.length; i++) res[i] = box[i];
        return res;
    }
}`,
    pythonSolution: `def sortByPopcount(nums):
    return sorted(nums, key=lambda x: (x.bit_count(), x))`
  },
  {
    number: 33,
    title: 'Decode Nested Strategy Macro',
    fnName: 'decodeStrategyString',
    difficulty: 'Medium',
    description: 'A quantitative rule macro is compressed using <code>k[encoded]</code> notation where <code>encoded</code> inside brackets is repeated <code>k</code> times (nesting allowed). Given compressed string <code>s</code>, return the fully expanded string.',
    constraints: ['1 <= s.length <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 's = "3[a]2[bc]"', output: 'aaabcbc' },
      { title: 'Test Case 2', input: 's = "3[a2[c]]"', output: 'accaccacc' },
      { title: 'Test Case 3', input: 's = "2[abc]3[cd]ef"', output: 'abcabccdcdcdef' },
      { title: 'Test Case 4', input: 's = "xyz"', output: 'xyz' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String decodeStrategyString(String s) {
        Deque<Integer> counts = new ArrayDeque<>();
        Deque<StringBuilder> strs = new ArrayDeque<>();
        StringBuilder cur = new StringBuilder();
        int k = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isDigit(c)) {
                k = k * 10 + (c - '0');
            } else if (c == '[') {
                counts.push(k);
                strs.push(cur);
                cur = new StringBuilder();
                k = 0;
            } else if (c == ']') {
                int rep = counts.pop();
                StringBuilder prev = strs.pop();
                for (int r = 0; r < rep; r++) prev.append(cur);
                cur = prev;
            } else {
                cur.append(c);
            }
        }
        return cur.toString();
    }
}`,
    pythonSolution: `def decodeStrategyString(s):
    counts, strs = [], []
    cur = []
    k = 0
    for ch in s:
        if ch.isdigit():
            k = k * 10 + int(ch)
        elif ch == '[':
            counts.append(k)
            strs.append(cur)
            cur = []
            k = 0
        elif ch == ']':
            rep = counts.pop()
            prev = strs.pop()
            cur = prev + cur * rep
        else:
            cur.append(ch)
    return "".join(cur)`
  },
  {
    number: 34,
    title: 'Minimum Swaps to Order Tick IDs',
    fnName: 'minSwapsToSort',
    difficulty: 'Medium',
    description: 'Given an array of distinct integer tick IDs <code>nums</code>, return the minimum number of swaps between any two elements required to sort <code>nums</code> in ascending order.',
    constraints: ['1 <= nums.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [4, 3, 2, 1]', output: '2' },
      { title: 'Test Case 2', input: 'nums = [1, 5, 4, 3, 2]', output: '2' },
      { title: 'Test Case 3', input: 'nums = [10, 20, 30]', output: '0' },
      { title: 'Test Case 4', input: 'nums = [2, 3, 1]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minSwapsToSort(int[] nums) {
        int n = nums.length;
        int[][] pairs = new int[n][2];
        for (int i = 0; i < n; i++) pairs[i] = new int[]{nums[i], i};
        Arrays.sort(pairs, Comparator.comparingInt(a -> a[0]));
        boolean[] vis = new boolean[n];
        int swaps = 0;
        for (int i = 0; i < n; i++) {
            if (vis[i] || pairs[i][1] == i) continue;
            int cycle = 0, j = i;
            while (!vis[j]) {
                vis[j] = true;
                j = pairs[j][1];
                cycle++;
            }
            swaps += cycle - 1;
        }
        return swaps;
    }
}`,
    pythonSolution: `def minSwapsToSort(nums):
    n = len(nums)
    order = sorted(range(n), key=lambda i: nums[i])
    vis = [False] * n
    swaps = 0
    for i in range(n):
        if vis[i] or order[i] == i:
            continue
        cycle = 0
        j = i
        while not vis[j]:
            vis[j] = True
            j = order[j]
            cycle += 1
        swaps += cycle - 1
    return swaps`
  },
  {
    number: 35,
    title: 'Maximum Bitwise XOR Pair via Trie',
    fnName: 'maxPairXor',
    difficulty: 'Medium',
    description: 'Given non-negative integers <code>nums</code>, return the maximum bitwise XOR <code>nums[i] ^ nums[j]</code> across any pair of indices <code>(i, j)</code> (with <code>i == j</code> allowed, yielding 0 if length is 1).',
    constraints: ['1 <= nums.length <= 5 * 10^4', '0 <= nums[i] < 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [3, 10, 5, 25, 2, 8]', output: '28' },
      { title: 'Test Case 2', input: 'nums = [14, 70, 53, 83, 49, 91, 36, 80, 92, 51]', output: '127' },
      { title: 'Test Case 3', input: 'nums = [0]', output: '0' },
      { title: 'Test Case 4', input: 'nums = [8, 10, 2]', output: '10' }
    ],
    javaSolution: `public class Solution {
    static class Node {
        Node[] c = new Node[2];
    }
    public static int maxPairXor(int[] nums) {
        Node root = new Node();
        for (int x : nums) {
            Node cur = root;
            for (int b = 29; b >= 0; b--) {
                int bit = (x >> b) & 1;
                if (cur.c[bit] == null) cur.c[bit] = new Node();
                cur = cur.c[bit];
            }
        }
        int best = 0;
        for (int x : nums) {
            Node cur = root;
            int val = 0;
            for (int b = 29; b >= 0; b--) {
                int bit = (x >> b) & 1;
                int opp = bit ^ 1;
                if (cur.c[opp] != null) {
                    val |= (1 << b);
                    cur = cur.c[opp];
                } else {
                    cur = cur.c[bit];
                }
            }
            if (val > best) best = val;
        }
        return best;
    }
}`,
    pythonSolution: `def maxPairXor(nums):
    best = 0
    mask = 0
    for b in range(29, -1, -1):
        mask |= (1 << b)
        prefixes = {x & mask for x in nums}
        cand = best | (1 << b)
        if any((cand ^ p) in prefixes for p in prefixes):
            best = cand
    return best`
  },
  {
    number: 36,
    title: 'Shortest 8-Directional Grid Signal Path',
    fnName: 'shortestGridSignalPath',
    difficulty: 'Medium',
    description: 'Given an <code>n x n</code> binary latency grid <code>grid</code> (<code>0</code> = clear, <code>1</code> = congested), return the minimum number of cells in an 8-directionally connected clear path from <code>(0, 0)</code> to <code>(n - 1, n - 1)</code>, or <code>-1</code> if blocked.',
    constraints: ['1 <= n <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[0, 1], [1, 0]]', output: '2' },
      { title: 'Test Case 2', input: 'grid = [[0, 0, 0], [1, 1, 0], [1, 1, 0]]', output: '4' },
      { title: 'Test Case 3', input: 'grid = [[1, 0], [0, 0]]', output: '-1' },
      { title: 'Test Case 4', input: 'grid = [[0]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int shortestGridSignalPath(int[][] grid) {
        int n = grid.length;
        if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return -1;
        if (n == 1) return 1;
        Deque<int[]> q = new ArrayDeque<>();
        q.add(new int[]{0, 0, 1});
        boolean[][] vis = new boolean[n][n];
        vis[0][0] = true;
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int r = cur[0], c = cur[1], d = cur[2];
            for (int dr = -1; dr <= 1; dr++) {
                for (int dc = -1; dc <= 1; dc++) {
                    if (dr == 0 && dc == 0) continue;
                    int nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0 && !vis[nr][nc]) {
                        if (nr == n - 1 && nc == n - 1) return d + 1;
                        vis[nr][nc] = true;
                        q.add(new int[]{nr, nc, d + 1});
                    }
                }
            }
        }
        return -1;
    }
}`,
    pythonSolution: `from collections import deque
def shortestGridSignalPath(grid):
    n = len(grid)
    if grid[0][0] == 1 or grid[n - 1][n - 1] == 1:
        return -1
    if n == 1:
        return 1
    q = deque([(0, 0, 1)])
    vis = {(0, 0)}
    dirs = [(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]
    while q:
        r, c, d = q.popleft()
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0 and (nr, nc) not in vis:
                if nr == n - 1 and nc == n - 1:
                    return d + 1
                vis.add((nr, nc))
                q.append((nr, nc, d + 1))
    return -1`
  },
  {
    number: 37,
    title: 'Bounded-Hop Liquidity Route',
    fnName: 'minCostWithinKHops',
    difficulty: 'Medium',
    description: 'Given <code>n</code> execution venues <code>0..n-1</code>, directed cost edges <code>routes</code> <code>[u, v, cost]</code>, source <code>src</code>, destination <code>dst</code>, and maximum intermediate stops <code>k</code> (meaning at most <code>k + 1</code> edges), return the cheapest route cost or <code>-1</code> if none exists.',
    constraints: ['1 <= n <= 200', '0 <= k < n'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, routes = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], src = 0, dst = 3, k = 1', output: '700' },
      { title: 'Test Case 2', input: 'n = 3, routes = [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src = 0, dst = 2, k = 1', output: '200' },
      { title: 'Test Case 3', input: 'n = 3, routes = [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src = 0, dst = 2, k = 0', output: '500' },
      { title: 'Test Case 4', input: 'n = 3, routes = [[0, 1, 50]], src = 0, dst = 2, k = 2', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minCostWithinKHops(int n, int[][] routes, int src, int dst, int k) {
        int inf = 1_000_000_000;
        int[] dist = new int[n];
        Arrays.fill(dist, inf);
        dist[src] = 0;
        for (int step = 0; step <= k; step++) {
            int[] nxt = dist.clone();
            for (int[] r : routes) {
                if (dist[r[0]] < inf && dist[r[0]] + r[2] < nxt[r[1]]) {
                    nxt[r[1]] = dist[r[0]] + r[2];
                }
            }
            dist = nxt;
        }
        return dist[dst] >= inf ? -1 : dist[dst];
    }
}`,
    pythonSolution: `def minCostWithinKHops(n, routes, src, dst, k):
    inf = 10**9
    dist = [inf] * n
    dist[src] = 0
    for _ in range(k + 1):
        nxt = dist[:]
        for u, v, w in routes:
            if dist[u] + w < nxt[v]:
                nxt[v] = dist[u] + w
        dist = nxt
    return -1 if dist[dst] >= inf else dist[dst]`
  },
  {
    number: 38,
    title: 'Quant Lexicon Symbol Precedence',
    fnName: 'alienSymbolOrder',
    difficulty: 'Hard',
    description: 'Given a sorted list of lowercase symbol strings <code>words</code> ordered according to an unknown alphabet, reconstruct a valid topological ordering of all unique letters present in <code>words</code> (breaking ties lexicographically by ASCII when multiple characters are eligible), or return <code>"INVALID"</code> if the ordering is inconsistent.',
    constraints: ['1 <= words.length <= 200', '1 <= words[i].length <= 50'],
    testCases: [
      { title: 'Test Case 1', input: 'words = ["wrt", "wrf", "er", "ett", "rftt"]', output: 'wertf' },
      { title: 'Test Case 2', input: 'words = ["z", "x", "z"]', output: 'INVALID' },
      { title: 'Test Case 3', input: 'words = ["abc", "ab"]', output: 'INVALID' },
      { title: 'Test Case 4', input: 'words = ["z", "x"]', output: 'zx' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String alienSymbolOrder(String[] words) {
        Map<Character, Set<Character>> g = new HashMap<>();
        Map<Character, Integer> indeg = new HashMap<>();
        for (String w : words) {
            for (char c : w.toCharArray()) {
                g.putIfAbsent(c, new HashSet<>());
                indeg.putIfAbsent(c, 0);
            }
        }
        for (int i = 0; i < words.length - 1; i++) {
            String w1 = words[i], w2 = words[i + 1];
            if (w1.length() > w2.length() && w1.startsWith(w2)) return "INVALID";
            int len = Math.min(w1.length(), w2.length());
            for (int j = 0; j < len; j++) {
                char a = w1.charAt(j), b = w2.charAt(j);
                if (a != b) {
                    if (g.get(a).add(b)) indeg.put(b, indeg.get(b) + 1);
                    break;
                }
            }
        }
        PriorityQueue<Character> pq = new PriorityQueue<>();
        for (Map.Entry<Character, Integer> e : indeg.entrySet()) {
            if (e.getValue() == 0) pq.add(e.getKey());
        }
        StringBuilder sb = new StringBuilder();
        while (!pq.isEmpty()) {
            char u = pq.poll();
            sb.append(u);
            for (char v : g.get(u)) {
                indeg.put(v, indeg.get(v) - 1);
                if (indeg.get(v) == 0) pq.add(v);
            }
        }
        return sb.length() == indeg.size() ? sb.toString() : "INVALID";
    }
}`,
    pythonSolution: `import heapq
def alienSymbolOrder(words):
    g = {c: set() for w in words for c in w}
    indeg = {c: 0 for c in g}
    for i in range(len(words) - 1):
        w1, w2 = words[i], words[i + 1]
        if len(w1) > len(w2) and w1.startswith(w2):
            return "INVALID"
        for a, b in zip(w1, w2):
            if a != b:
                if b not in g[a]:
                    g[a].add(b)
                    indeg[b] += 1
                break
    pq = [c for c, d in indeg.items() if d == 0]
    heapq.heapify(pq)
    out = []
    while pq:
        u = heapq.heappop(pq)
        out.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                heapq.heappush(pq, v)
    return "".join(out) if len(out) == len(indeg) else "INVALID"`
  },
  {
    number: 39,
    title: 'Critical Network Bridge Links (Tarjan)',
    fnName: 'countCriticalLinks',
    difficulty: 'Hard',
    description: 'Given <code>n</code> trading infrastructure nodes <code>0..n-1</code> and bidirectional fiber edges <code>edges</code> <code>[u, v]</code>, count how many edges are bridges (critical single points of failure whose removal increases connected components).',
    constraints: ['1 <= n <= 5 * 10^4', '0 <= edges.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1], [1, 2], [2, 0], [1, 3]]', output: '1' },
      { title: 'Test Case 2', input: 'n = 4, edges = [[0, 1], [1, 2], [2, 3]]', output: '3' },
      { title: 'Test Case 3', input: 'n = 3, edges = [[0, 1], [1, 2], [2, 0]]', output: '0' },
      { title: 'Test Case 4', input: 'n = 2, edges = [[0, 1]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int timer, bridges;
    private static void dfs(int u, int p, List<List<Integer>> g, int[] tin, int[] low) {
        tin[u] = low[u] = ++timer;
        for (int v : g.get(u)) {
            if (v == p) continue;
            if (tin[v] != 0) {
                low[u] = Math.min(low[u], tin[v]);
            } else {
                dfs(v, u, g, tin, low);
                low[u] = Math.min(low[u], low[v]);
                if (low[v] > tin[u]) bridges++;
            }
        }
    }
    public static int countCriticalLinks(int n, int[][] edges) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        int[] tin = new int[n], low = new int[n];
        timer = 0;
        bridges = 0;
        for (int i = 0; i < n; i++) {
            if (tin[i] == 0) dfs(i, -1, g, tin, low);
        }
        return bridges;
    }
}`,
    pythonSolution: `import sys
def countCriticalLinks(n, edges):
    sys.setrecursionlimit(max(2000, n + 500))
    g = [[] for _ in range(n)]
    for u, v in edges:
        g[u].append(v)
        g[v].append(u)
    tin = [0] * n
    low = [0] * n
    timer = [0]
    bridges = [0]
    def dfs(u, p):
        timer[0] += 1
        tin[u] = low[u] = timer[0]
        for v in g[u]:
            if v == p:
                continue
            if tin[v]:
                low[u] = min(low[u], tin[v])
            else:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > tin[u]:
                    bridges[0] += 1
    for i in range(n):
        if tin[i] == 0:
            dfs(i, -1)
    return bridges[0]`
  },
  {
    number: 40,
    title: 'Trader Alias Identity Merge (DSU)',
    fnName: 'mergeTraderAccounts',
    difficulty: 'Medium',
    description: 'Given account records <code>accounts</code> where each record is <code>[traderName, email1, email2, ...]</code>, merge any two accounts sharing at least one email. Return merged accounts as <code>[traderName, sortedEmails...]</code> sorted by <code>(traderName, firstEmail)</code> ascending.',
    constraints: ['1 <= accounts.length <= 1000'],
    testCases: [
      { title: 'Test Case 1', input: 'accounts = [["Alice", "a1@x.com", "a2@x.com"], ["Alice", "a2@x.com", "a3@x.com"], ["Bob", "b1@x.com"]]', output: '[["Alice", "a1@x.com", "a2@x.com", "a3@x.com"], ["Bob", "b1@x.com"]]' },
      { title: 'Test Case 2', input: 'accounts = [["Dan", "d2@x.com"], ["Dan", "d1@x.com"]]', output: '[["Dan", "d1@x.com"], ["Dan", "d2@x.com"]]' },
      { title: 'Test Case 3', input: 'accounts = [["Eva", "e@x.com", "e@x.com"]]', output: '[["Eva", "e@x.com"]]' },
      { title: 'Test Case 4', input: 'accounts = [["Zoe", "z1@x.com"], ["Amy", "a1@x.com"]]', output: '[["Amy", "a1@x.com"], ["Zoe", "z1@x.com"]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static String find(Map<String, String> p, String x) {
        while (!p.get(x).equals(x)) {
            p.put(x, p.get(p.get(x)));
            x = p.get(x);
        }
        return x;
    }
    public static List<List<String>> mergeTraderAccounts(List<List<String>> accounts) {
        Map<String, String> p = new HashMap<>(), owner = new HashMap<>();
        for (List<String> acc : accounts) {
            String name = acc.get(0);
            String first = acc.get(1);
            for (int i = 1; i < acc.size(); i++) {
                String em = acc.get(i);
                p.putIfAbsent(em, em);
                owner.put(em, name);
                String ra = find(p, first), rb = find(p, em);
                if (!ra.equals(rb)) p.put(rb, ra);
            }
        }
        Map<String, TreeSet<String>> groups = new HashMap<>();
        for (String em : p.keySet()) {
            groups.computeIfAbsent(find(p, em), k -> new TreeSet<>()).add(em);
        }
        List<List<String>> res = new ArrayList<>();
        for (Map.Entry<String, TreeSet<String>> e : groups.entrySet()) {
            List<String> row = new ArrayList<>();
            row.add(owner.get(e.getKey()));
            row.addAll(e.getValue());
            res.add(row);
        }
        res.sort((a, b) -> !a.get(0).equals(b.get(0)) ? a.get(0).compareTo(b.get(0)) : a.get(1).compareTo(b.get(1)));
        return res;
    }
}`,
    pythonSolution: `from collections import defaultdict
def mergeTraderAccounts(accounts):
    p = {}
    owner = {}
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    for acc in accounts:
        name, first = acc[0], acc[1]
        for em in acc[1:]:
            if em not in p:
                p[em] = em
            owner[em] = name
            ra, rb = find(first), find(em)
            if ra != rb:
                p[rb] = ra
    groups = defaultdict(set)
    for em in p:
        groups[find(em)].add(em)
    res = [[owner[root]] + sorted(ems) for root, ems in groups.items()]
    res.sort(key=lambda r: (r[0], r[1]))
    return res`
  },
  {
    number: 41,
    title: 'Bitmask DP Market Feed Subscription',
    fnName: 'minTeamFeedCost',
    difficulty: 'Hard',
    description: 'There are <code>m</code> required market feeds (bits <code>0..m-1</code>). Each vendor <code>i</code> supplies bitmask <code>vendorMasks[i]</code> of feeds at cost <code>vendorCosts[i]</code>. Return the minimum total cost to cover all <code>m</code> feeds, or <code>-1</code> if impossible.',
    constraints: ['1 <= m <= 14', '1 <= vendorMasks.length == vendorCosts.length <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'm = 3, vendorMasks = [3, 6, 5, 7], vendorCosts = [10, 12, 11, 25]', output: '21' },
      { title: 'Test Case 2', input: 'm = 3, vendorMasks = [1, 2, 4], vendorCosts = [5, 6, 7]', output: '18' },
      { title: 'Test Case 3', input: 'm = 3, vendorMasks = [1, 2], vendorCosts = [5, 5]', output: '-1' },
      { title: 'Test Case 4', input: 'm = 2, vendorMasks = [3, 1, 2], vendorCosts = [8, 5, 5]', output: '8' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minTeamFeedCost(int m, int[] vendorMasks, int[] vendorCosts) {
        int full = (1 << m) - 1;
        int inf = 1_000_000_000;
        int[] dp = new int[full + 1];
        Arrays.fill(dp, inf);
        dp[0] = 0;
        for (int i = 0; i < vendorMasks.length; i++) {
            int mask = vendorMasks[i], cost = vendorCosts[i];
            for (int cur = full; cur >= 0; cur--) {
                if (dp[cur] < inf) {
                    int nxt = cur | mask;
                    dp[nxt] = Math.min(dp[nxt], dp[cur] + cost);
                }
            }
        }
        return dp[full] >= inf ? -1 : dp[full];
    }
}`,
    pythonSolution: `def minTeamFeedCost(m, vendorMasks, vendorCosts):
    full = (1 << m) - 1
    inf = 10**9
    dp = [inf] * (full + 1)
    dp[0] = 0
    for mask, cost in zip(vendorMasks, vendorCosts):
        for cur in range(full, -1, -1):
            if dp[cur] < inf:
                nxt = cur | mask
                if dp[cur] + cost < dp[nxt]:
                    dp[nxt] = dp[cur] + cost
    return -1 if dp[full] >= inf else dp[full]`
  },
  {
    number: 42,
    title: 'Minimum Venue Tour Cost (TSP Bitmask DP)',
    fnName: 'minArbitrageTourCost',
    difficulty: 'Hard',
    description: 'Given an <code>n x n</code> directed latency matrix <code>dist</code> between venues <code>0..n-1</code>, compute the minimum total latency of a tour starting at venue <code>0</code>, visiting every venue exactly once, and returning to <code>0</code>.',
    constraints: ['1 <= n <= 14', '0 <= dist[i][j] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'dist = [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]', output: '80' },
      { title: 'Test Case 2', input: 'dist = [[0, 5, 1], [2, 0, 6], [4, 3, 0]]', output: '6' },
      { title: 'Test Case 3', input: 'dist = [[0, 7], [9, 0]]', output: '16' },
      { title: 'Test Case 4', input: 'dist = [[0]]', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minArbitrageTourCost(int[][] dist) {
        int n = dist.length;
        if (n == 1) return 0;
        int full = 1 << n;
        int inf = 1_000_000_000;
        int[][] dp = new int[full][n];
        for (int[] row : dp) Arrays.fill(row, inf);
        dp[1][0] = 0;
        for (int mask = 1; mask < full; mask++) {
            if ((mask & 1) == 0) continue;
            for (int u = 0; u < n; u++) {
                if (dp[mask][u] >= inf) continue;
                for (int v = 0; v < n; v++) {
                    if ((mask & (1 << v)) == 0) {
                        int nm = mask | (1 << v);
                        dp[nm][v] = Math.min(dp[nm][v], dp[mask][u] + dist[u][v]);
                    }
                }
            }
        }
        int ans = inf;
        for (int u = 1; u < n; u++) ans = Math.min(ans, dp[full - 1][u] + dist[u][0]);
        return ans;
    }
}`,
    pythonSolution: `def minArbitrageTourCost(dist):
    n = len(dist)
    if n == 1:
        return 0
    full = 1 << n
    inf = 10**9
    dp = [[inf] * n for _ in range(full)]
    dp[1][0] = 0
    for mask in range(1, full):
        if not (mask & 1):
            continue
        for u in range(n):
            cur = dp[mask][u]
            if cur >= inf:
                continue
            for v in range(n):
                if not (mask & (1 << v)):
                    nm = mask | (1 << v)
                    if cur + dist[u][v] < dp[nm][v]:
                        dp[nm][v] = cur + dist[u][v]
    return min(dp[full - 1][u] + dist[u][0] for u in range(1, n))`
  },
  {
    number: 43,
    title: 'Quant Alpha Trading with 1-Day Cooldown',
    fnName: 'maxProfitWithCooldown',
    difficulty: 'Medium',
    description: 'Given daily asset prices <code>prices</code>, you may complete as many buy-sell cycles as desired (holding at most 1 share at a time), except after selling on day <code>i</code> you must wait 1 day before buying again (cannot buy on day <code>i + 1</code>). Return maximum achievable profit.',
    constraints: ['1 <= prices.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [1, 2, 3, 0, 2]', output: '3' },
      { title: 'Test Case 2', input: 'prices = [1]', output: '0' },
      { title: 'Test Case 3', input: 'prices = [2, 1, 4]', output: '3' },
      { title: 'Test Case 4', input: 'prices = [6, 1, 3, 2, 4, 7]', output: '6' }
    ],
    javaSolution: `public class Solution {
    public static int maxProfitWithCooldown(int[] prices) {
        int hold = Integer.MIN_VALUE, sold = 0, rest = 0;
        for (int p : prices) {
            int prevSold = sold;
            sold = hold + p;
            hold = Math.max(hold, rest - p);
            rest = Math.max(rest, prevSold);
        }
        return Math.max(sold, rest);
    }
}`,
    pythonSolution: `def maxProfitWithCooldown(prices):
    hold = float('-inf')
    sold = rest = 0
    for p in prices:
        prev_sold = sold
        sold = hold + p
        hold = max(hold, rest - p)
        rest = max(rest, prev_sold)
    return max(sold, rest)`
  },
  {
    number: 44,
    title: 'Interval DP: Burst Risk Buffers',
    fnName: 'maxBurstBufferValue',
    difficulty: 'Hard',
    description: 'Given integer risk buffer weights <code>nums</code> (padded implicitly with <code>1</code> on both ends), clearing buffer <code>i</code> yields <code>nums[left] * nums[i] * nums[right]</code> where <code>left</code> and <code>right</code> are its currently remaining immediate neighbors. Return the maximum total score obtainable by clearing all buffers.',
    constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [3, 1, 5, 8]', output: '167' },
      { title: 'Test Case 2', input: 'nums = [1, 5]', output: '10' },
      { title: 'Test Case 3', input: 'nums = [7]', output: '7' },
      { title: 'Test Case 4', input: 'nums = [2, 3, 4]', output: '36' }
    ],
    javaSolution: `public class Solution {
    public static int maxBurstBufferValue(int[] nums) {
        int n = nums.length;
        int[] a = new int[n + 2];
        a[0] = a[n + 1] = 1;
        for (int i = 0; i < n; i++) a[i + 1] = nums[i];
        int[][] dp = new int[n + 2][n + 2];
        for (int len = 1; len <= n; len++) {
            for (int l = 1; l + len - 1 <= n; l++) {
                int r = l + len - 1;
                for (int k = l; k <= r; k++) {
                    dp[l][r] = Math.max(dp[l][r], dp[l][k - 1] + a[l - 1] * a[k] * a[r + 1] + dp[k + 1][r]);
                }
            }
        }
        return dp[1][n];
    }
}`,
    pythonSolution: `def maxBurstBufferValue(nums):
    a = [1] + nums + [1]
    m = len(a)
    dp = [[0] * m for _ in range(m)]
    for length in range(1, len(nums) + 1):
        for l in range(1, len(nums) - length + 2):
            r = l + length - 1
            best = 0
            for k in range(l, r + 1):
                val = dp[l][k - 1] + a[l - 1] * a[k] * a[r + 1] + dp[k + 1][r]
                if val > best:
                    best = val
            dp[l][r] = best
    return dp[1][len(nums)]`
  },
  {
    number: 45,
    title: 'Bitwise Signal Codes Without Adjacent Ones',
    fnName: 'countSafeBitSignals',
    difficulty: 'Hard',
    description: 'Given a non-negative integer <code>n</code>, return how many integers <code>x</code> in <code>0 &lt;= x &lt;= n</code> have no two consecutive <code>1</code> bits in their binary representation.',
    constraints: ['0 <= n <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5', output: '5' },
      { title: 'Test Case 2', input: 'n = 1', output: '2' },
      { title: 'Test Case 3', input: 'n = 2', output: '3' },
      { title: 'Test Case 4', input: 'n = 10', output: '8' }
    ],
    javaSolution: `public class Solution {
    public static int countSafeBitSignals(int n) {
        int[] fib = new int[32];
        fib[0] = 1;
        fib[1] = 2;
        for (int i = 2; i < 32; i++) fib[i] = fib[i - 1] + fib[i - 2];
        int ans = 0, prevBit = 0;
        for (int i = 30; i >= 0; i--) {
            if (((n >> i) & 1) == 1) {
                ans += fib[i];
                if (prevBit == 1) return ans;
                prevBit = 1;
            } else {
                prevBit = 0;
            }
        }
        return ans + 1;
    }
}`,
    pythonSolution: `def countSafeBitSignals(n):
    fib = [1, 2]
    for _ in range(30):
        fib.append(fib[-1] + fib[-2])
    ans = prev_bit = 0
    for i in range(30, -1, -1):
        if (n >> i) & 1:
            ans += fib[i]
            if prev_bit == 1:
                return ans
            prev_bit = 1
        else:
            prev_bit = 0
    return ans + 1`
  },
  {
    number: 46,
    title: 'Execution Tree Latency Diameter',
    fnName: 'maxTreeLatencyDiameter',
    difficulty: 'Medium',
    description: 'Given a routing tree serialized in level-order array <code>nodes</code> (<code>null</code> for absent slots), return the length (measured in number of edges) of the longest path between any two nodes in the tree.',
    constraints: ['1 <= nodes.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nodes = [1, 2, 3, 4, 5]', output: '3' },
      { title: 'Test Case 2', input: 'nodes = [1, 2]', output: '1' },
      { title: 'Test Case 3', input: 'nodes = [1]', output: '0' },
      { title: 'Test Case 4', input: 'nodes = [1, 2, null, 3, 4]', output: '2' }
    ],
    javaSolution: `public class Solution {
    private static int best;
    private static int height(Integer[] nodes, int idx) {
        if (idx >= nodes.length || nodes[idx] == null) return 0;
        int l = height(nodes, 2 * idx + 1);
        int r = height(nodes, 2 * idx + 2);
        best = Math.max(best, l + r);
        return 1 + Math.max(l, r);
    }
    public static int maxTreeLatencyDiameter(Integer[] nodes) {
        best = 0;
        height(nodes, 0);
        return best;
    }
}`,
    pythonSolution: `def maxTreeLatencyDiameter(nodes):
    best = [0]
    def height(idx):
        if idx >= len(nodes) or nodes[idx] is None:
            return 0
        l = height(2 * idx + 1)
        r = height(2 * idx + 2)
        if l + r > best[0]:
            best[0] = l + r
        return 1 + max(l, r)
    height(0)
    return best[0]`
  },
  {
    number: 47,
    title: 'Downward Strategy Tree Path Target Count',
    fnName: 'treeTargetPathCount',
    difficulty: 'Medium',
    description: 'Given a binary strategy tree in level-order array <code>nodes</code> (<code>null</code> for missing slots) and integer <code>targetSum</code>, count all downward paths (starting at any node and ending at any descendant, including single-node paths) whose node values sum to <code>targetSum</code>.',
    constraints: ['1 <= nodes.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nodes = [10, 5, -3, 3, 2, null, 11, 3, -2, null, 1], targetSum = 8', output: '3' },
      { title: 'Test Case 2', input: 'nodes = [1, 2, 3], targetSum = 3', output: '2' },
      { title: 'Test Case 3', input: 'nodes = [5], targetSum = 5', output: '1' },
      { title: 'Test Case 4', input: 'nodes = [1, -1, 1], targetSum = 0', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int dfs(Integer[] nodes, int idx, long cur, int target, Map<Long, Integer> pref) {
        if (idx >= nodes.length || nodes[idx] == null) return 0;
        cur += nodes[idx];
        int res = pref.getOrDefault(cur - target, 0);
        pref.put(cur, pref.getOrDefault(cur, 0) + 1);
        res += dfs(nodes, 2 * idx + 1, cur, target, pref);
        res += dfs(nodes, 2 * idx + 2, cur, target, pref);
        pref.put(cur, pref.get(cur) - 1);
        return res;
    }
    public static int treeTargetPathCount(Integer[] nodes, int targetSum) {
        Map<Long, Integer> pref = new HashMap<>();
        pref.put(0L, 1);
        return dfs(nodes, 0, 0L, targetSum, pref);
    }
}`,
    pythonSolution: `def treeTargetPathCount(nodes, targetSum):
    pref = {0: 1}
    def dfs(idx, cur):
        if idx >= len(nodes) or nodes[idx] is None:
            return 0
        cur += nodes[idx]
        res = pref.get(cur - targetSum, 0)
        pref[cur] = pref.get(cur, 0) + 1
        res += dfs(2 * idx + 1, cur) + dfs(2 * idx + 2, cur)
        pref[cur] -= 1
        return res
    return dfs(0, 0)`
  },
  {
    number: 48,
    title: 'Smallest Range Across K Trading Streams',
    fnName: 'smallestCoveringRange',
    difficulty: 'Hard',
    description: 'Given <code>k</code> non-empty sorted integer lists <code>streams</code>, return the smallest closed interval <code>[a, b]</code> (minimizing <code>b - a</code>, tie-breaking by smallest <code>a</code>) that contains at least one element from each of the <code>k</code> streams.',
    constraints: ['1 <= streams.length <= 3500'],
    testCases: [
      { title: 'Test Case 1', input: 'streams = [[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]', output: '[20, 24]' },
      { title: 'Test Case 2', input: 'streams = [[1, 2, 3], [1, 2, 3], [1, 2, 3]]', output: '[1, 1]' },
      { title: 'Test Case 3', input: 'streams = [[10, 100], [1, 11]]', output: '[10, 11]' },
      { title: 'Test Case 4', input: 'streams = [[5, 8]]', output: '[5, 5]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] smallestCoveringRange(int[][] streams) {
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        int curMax = Integer.MIN_VALUE;
        for (int i = 0; i < streams.length; i++) {
            pq.add(new int[]{streams[i][0], i, 0});
            curMax = Math.max(curMax, streams[i][0]);
        }
        int bestL = pq.peek()[0], bestR = curMax;
        while (true) {
            int[] top = pq.poll();
            int mn = top[0], r = top[1], c = top[2];
            if (curMax - mn < bestR - bestL || (curMax - mn == bestR - bestL && mn < bestL)) {
                bestL = mn;
                bestR = curMax;
            }
            if (c + 1 == streams[r].length) break;
            int nv = streams[r][c + 1];
            curMax = Math.max(curMax, nv);
            pq.add(new int[]{nv, r, c + 1});
        }
        return new int[]{bestL, bestR};
    }
}`,
    pythonSolution: `import heapq
def smallestCoveringRange(streams):
    pq = []
    cur_max = float('-inf')
    for i, s in enumerate(streams):
        heapq.heappush(pq, (s[0], i, 0))
        if s[0] > cur_max:
            cur_max = s[0]
    best_l, best_r = pq[0][0], cur_max
    while True:
        mn, r, c = heapq.heappop(pq)
        if cur_max - mn < best_r - best_l or (cur_max - mn == best_r - best_l and mn < best_l):
            best_l, best_r = mn, cur_max
        if c + 1 == len(streams[r]):
            break
        nv = streams[r][c + 1]
        if nv > cur_max:
            cur_max = nv
        heapq.heappush(pq, (nv, r, c + 1))
    return [best_l, best_r]`
  },
  {
    number: 49,
    title: 'Multi-Pattern Signal Grid Matcher (Trie)',
    fnName: 'findMatchedPatterns',
    difficulty: 'Hard',
    description: 'Given an <code>m x n</code> character matrix <code>board</code> and a list of pattern strings <code>words</code>, return a sorted list of all distinct words from <code>words</code> that can be constructed from sequentially 4-directionally adjacent cells without reusing a cell within the same word.',
    constraints: ['1 <= m, n <= 12', '1 <= words.length <= 200'],
    testCases: [
      { title: 'Test Case 1', input: 'board = [["o", "a", "a", "n"], ["e", "t", "a", "e"], ["i", "h", "k", "r"], ["i", "f", "l", "v"]], words = ["oath", "pea", "eat", "rain"]', output: '["eat", "oath"]' },
      { title: 'Test Case 2', input: 'board = [["a", "b"], ["c", "d"]], words = ["abcb"]', output: '[]' },
      { title: 'Test Case 3', input: 'board = [["a", "a"]], words = ["aaa", "aa"]', output: '["aa"]' },
      { title: 'Test Case 4', input: 'board = [["q", "u"], ["n", "a"]], words = ["quan", "qu", "ant"]', output: '["qu", "quan"]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static class Node {
        Node[] ch = new Node[26];
        String word;
    }
    private static void dfs(char[][] board, int r, int c, Node node, List<String> res) {
        char ch = board[r][c];
        if (ch == '#' || node.ch[ch - 'a'] == null) return;
        node = node.ch[ch - 'a'];
        if (node.word != null) {
            res.add(node.word);
            node.word = null;
        }
        board[r][c] = '#';
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        for (int[] d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < board.length && nc >= 0 && nc < board[0].length) {
                dfs(board, nr, nc, node, res);
            }
        }
        board[r][c] = ch;
    }
    public static List<String> findMatchedPatterns(String[][] board, String[] words) {
        int m = board.length, n = board[0].length;
        char[][] grid = new char[m][n];
        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) grid[i][j] = board[i][j].charAt(0);
        Node root = new Node();
        for (String w : words) {
            Node cur = root;
            for (char c : w.toCharArray()) {
                int idx = c - 'a';
                if (cur.ch[idx] == null) cur.ch[idx] = new Node();
                cur = cur.ch[idx];
            }
            cur.word = w;
        }
        List<String> res = new ArrayList<>();
        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) dfs(grid, i, j, root, res);
        Collections.sort(res);
        return res;
    }
}`,
    pythonSolution: `def findMatchedPatterns(board, words):
    root = {}
    for w in words:
        cur = root
        for ch in w:
            cur = cur.setdefault(ch, {})
        cur['$'] = w
    m, n = len(board), len(board[0])
    res = []
    def dfs(r, c, node):
        ch = board[r][c]
        if ch == '#' or ch not in node:
            return
        nxt = node[ch]
        if '$' in nxt:
            res.append(nxt.pop('$'))
        board[r][c] = '#'
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n:
                dfs(nr, nc, nxt)
        board[r][c] = ch
    for i in range(m):
        for j in range(n):
            dfs(i, j, root)
    res.sort()
    return res`
  },
  {
    number: 50,
    title: 'Sliding Window Tick Median Stream',
    fnName: 'slidingWindowMedianFloor',
    difficulty: 'Hard',
    description: 'Given non-negative tick values <code>nums</code> and window size <code>k</code>, return the integer median for every contiguous window of size <code>k</code> (when <code>k</code> is odd, the middle element; when <code>k</code> is even, the floor average <code>(mid1 + mid2) // 2</code>).',
    constraints: ['1 <= k <= nums.length <= 2 * 10^4', '0 <= nums[i] <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [1, 3, 2, 5, 4, 6], k = 3', output: '[2, 3, 4, 5]' },
      { title: 'Test Case 2', input: 'nums = [10, 20, 30, 40], k = 2', output: '[15, 25, 35]' },
      { title: 'Test Case 3', input: 'nums = [5, 2, 8], k = 1', output: '[5, 2, 8]' },
      { title: 'Test Case 4', input: 'nums = [4, 8, 2, 6], k = 4', output: '[5]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] slidingWindowMedianFloor(int[] nums, int k) {
        TreeMap<Integer, Integer> lo = new TreeMap<>(Collections.reverseOrder());
        TreeMap<Integer, Integer> hi = new TreeMap<>();
        int[] loSz = {0}, hiSz = {0};
        int[] res = new int[nums.length - k + 1];
        Runnable balance = () -> {
            while (loSz[0] > hiSz[0] + 1) {
                int x = lo.firstKey();
                if (lo.get(x) == 1) lo.remove(x); else lo.put(x, lo.get(x) - 1);
                loSz[0]--;
                hi.put(x, hi.getOrDefault(x, 0) + 1);
                hiSz[0]++;
            }
            while (hiSz[0] > loSz[0]) {
                int x = hi.firstKey();
                if (hi.get(x) == 1) hi.remove(x); else hi.put(x, hi.get(x) - 1);
                hiSz[0]--;
                lo.put(x, lo.getOrDefault(x, 0) + 1);
                loSz[0]++;
            }
        };
        for (int i = 0; i < nums.length; i++) {
            int x = nums[i];
            if (loSz[0] == 0 || x <= lo.firstKey()) {
                lo.put(x, lo.getOrDefault(x, 0) + 1);
                loSz[0]++;
            } else {
                hi.put(x, hi.getOrDefault(x, 0) + 1);
                hiSz[0]++;
            }
            balance.run();
            if (i >= k) {
                int out = nums[i - k];
                if (lo.containsKey(out)) {
                    if (lo.get(out) == 1) lo.remove(out); else lo.put(out, lo.get(out) - 1);
                    loSz[0]--;
                } else {
                    if (hi.get(out) == 1) hi.remove(out); else hi.put(out, hi.get(out) - 1);
                    hiSz[0]--;
                }
                balance.run();
            }
            if (i >= k - 1) {
                if (k % 2 == 1) res[i - k + 1] = lo.firstKey();
                else res[i - k + 1] = (lo.firstKey() + hi.firstKey()) / 2;
            }
        }
        return res;
    }
}`,
    pythonSolution: `from bisect import insort
def slidingWindowMedianFloor(nums, k):
    win = sorted(nums[:k])
    res = []
    def med():
        if k % 2 == 1:
            return win[k // 2]
        return (win[k // 2 - 1] + win[k // 2]) // 2
    res.append(med())
    for i in range(k, len(nums)):
        out = nums[i - k]
        # binary search remove
        lo, hi = 0, k - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            if win[mid] == out:
                win.pop(mid)
                break
            elif win[mid] < out:
                lo = mid + 1
            else:
                hi = mid - 1
        insort(win, nums[i])
        res.append(med())
    return res`
  }
];
