export const MU_SIGMA_QUESTIONS = [
  {
    number: 1,
    title: 'A/B Variant Allocation Balance',
    fnName: 'variantAllocationDelta',
    difficulty: 'Easy',
    description: 'In a Mu Sigma experimentation platform, users are assigned to Control (even bucket ID) or Treatment (odd bucket ID). Given integer array <code>buckets</code>, return the absolute difference between the number of Control and Treatment users.',
    constraints: ['1 <= buckets.length <= 10^5', '0 <= buckets[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'buckets = [2, 4, 1, 3, 6]', output: '1' },
      { title: 'Test Case 2', input: 'buckets = [10, 20, 30]', output: '3' },
      { title: 'Test Case 3', input: 'buckets = [1, 2, 3, 4]', output: '0' },
      { title: 'Test Case 4', input: 'buckets = [7]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int variantAllocationDelta(int[] buckets) {
        int even = 0, odd = 0;
        for (int b : buckets) {
            if ((b & 1) == 0) even++;
            else odd++;
        }
        return Math.abs(even - odd);
    }
}`,
    pythonSolution: `def variantAllocationDelta(buckets):
    even = sum(1 for b in buckets if b % 2 == 0)
    odd = len(buckets) - even
    return abs(even - odd)`
  },
  {
    number: 2,
    title: 'Cohort Retention Active Streak',
    fnName: 'longestActiveStreak',
    difficulty: 'Easy',
    description: 'Given a daily cohort activity log <code>active</code> containing only <code>0</code> (inactive) and <code>1</code> (active), return the length of the longest contiguous streak of active days.',
    constraints: ['1 <= active.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'active = [1, 1, 0, 1, 1, 1]', output: '3' },
      { title: 'Test Case 2', input: 'active = [0, 0, 0]', output: '0' },
      { title: 'Test Case 3', input: 'active = [1, 1, 1, 1]', output: '4' },
      { title: 'Test Case 4', input: 'active = [0, 1, 0, 1, 1, 0]', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int longestActiveStreak(int[] active) {
        int cur = 0, best = 0;
        for (int v : active) {
            if (v == 1) {
                cur++;
                best = Math.max(best, cur);
            } else {
                cur = 0;
            }
        }
        return best;
    }
}`,
    pythonSolution: `def longestActiveStreak(active):
    cur = best = 0
    for v in active:
        if v == 1:
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 0
    return best`
  },
  {
    number: 3,
    title: 'Experiment Flag Bitmask Audit',
    fnName: 'countEnabledExperiments',
    difficulty: 'Easy',
    description: 'A telemetry header encodes active A/B feature flags as bits in a non-negative integer <code>mask</code>. Return the number of enabled experiments (set bits in <code>mask</code>).',
    constraints: ['0 <= mask <= 2^31 - 1'],
    testCases: [
      { title: 'Test Case 1', input: 'mask = 29', output: '4' },
      { title: 'Test Case 2', input: 'mask = 0', output: '0' },
      { title: 'Test Case 3', input: 'mask = 64', output: '1' },
      { title: 'Test Case 4', input: 'mask = 255', output: '8' }
    ],
    javaSolution: `public class Solution {
    public static int countEnabledExperiments(int mask) {
        return Integer.bitCount(mask);
    }
}`,
    pythonSolution: `def countEnabledExperiments(mask):
    return mask.bit_count()`
  },
  {
    number: 4,
    title: 'Telemetry Session Deduplicator',
    fnName: 'countUniqueSessions',
    difficulty: 'Easy',
    description: 'Given a list of raw clickstream session identifiers <code>sessions</code>, return the count of distinct session IDs.',
    constraints: ['1 <= sessions.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'sessions = ["s1", "s2", "s1", "s3", "s2"]', output: '3' },
      { title: 'Test Case 2', input: 'sessions = ["alpha"]', output: '1' },
      { title: 'Test Case 3', input: 'sessions = ["a", "b", "c", "d"]', output: '4' },
      { title: 'Test Case 4', input: 'sessions = ["x", "x", "x"]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countUniqueSessions(String[] sessions) {
        Set<String> set = new HashSet<>(Arrays.asList(sessions));
        return set.size();
    }
}`,
    pythonSolution: `def countUniqueSessions(sessions):
    return len(set(sessions))`
  },
  {
    number: 5,
    title: 'Cumulative Revenue Prefix Target',
    fnName: 'firstTargetDay',
    difficulty: 'Easy',
    description: 'Given daily revenue values <code>rev</code> and a milestone <code>target</code>, return the 0-based index of the earliest day on which cumulative revenue reaches at least <code>target</code>, or <code>-1</code> if never reached.',
    constraints: ['1 <= rev.length <= 10^5', '0 <= rev[i] <= 10^6', '1 <= target <= 10^11'],
    testCases: [
      { title: 'Test Case 1', input: 'rev = [100, 250, 150, 300], target = 400', output: '2' },
      { title: 'Test Case 2', input: 'rev = [50, 50, 50], target = 200', output: '-1' },
      { title: 'Test Case 3', input: 'rev = [500, 100], target = 400', output: '0' },
      { title: 'Test Case 4', input: 'rev = [10, 20, 30, 40], target = 100', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int firstTargetDay(int[] rev, long target) {
        long sum = 0;
        for (int i = 0; i < rev.length; i++) {
            sum += rev[i];
            if (sum >= target) return i;
        }
        return -1;
    }
}`,
    pythonSolution: `def firstTargetDay(rev, target):
    total = 0
    for i, r in enumerate(rev):
        total += r
        if total >= target:
            return i
    return -1`
  },
  {
    number: 6,
    title: 'Churn Risk Equilibrium Pivot',
    fnName: 'hasRiskPivot',
    difficulty: 'Easy',
    description: 'Given daily churn risk adjustments <code>deltas</code>, return <code>true</code> if there exists an index <code>i</code> such that the sum strictly to the left of <code>i</code> equals the sum strictly to the right of <code>i</code>, otherwise <code>false</code>.',
    constraints: ['1 <= deltas.length <= 10^5', '-10^4 <= deltas[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'deltas = [1, 7, 3, 6, 5, 6]', output: 'true' },
      { title: 'Test Case 2', input: 'deltas = [1, 2, 3]', output: 'false' },
      { title: 'Test Case 3', input: 'deltas = [2, 1, -1]', output: 'true' },
      { title: 'Test Case 4', input: 'deltas = [0]', output: 'true' }
    ],
    javaSolution: `public class Solution {
    public static boolean hasRiskPivot(int[] deltas) {
        long total = 0;
        for (int x : deltas) total += x;
        long left = 0;
        for (int x : deltas) {
            if (left == total - left - x) return true;
            left += x;
        }
        return false;
    }
}`,
    pythonSolution: `def hasRiskPivot(deltas):
    total = sum(deltas)
    left = 0
    for x in deltas:
        if left == total - left - x:
            return True
        left += x
    return False`
  },
  {
    number: 7,
    title: 'Survey Response Mode Finder',
    fnName: 'mostFrequentResponse',
    difficulty: 'Easy',
    description: 'Given integer customer satisfaction scores <code>ratings</code>, return the most frequently occurring rating. If multiple ratings tie for highest frequency, return the smallest rating among them.',
    constraints: ['1 <= ratings.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ratings = [5, 3, 5, 2, 3, 5]', output: '5' },
      { title: 'Test Case 2', input: 'ratings = [4, 2, 4, 2]', output: '2' },
      { title: 'Test Case 3', input: 'ratings = [1]', output: '1' },
      { title: 'Test Case 4', input: 'ratings = [7, 8, 9, 8, 7, 9]', output: '7' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int mostFrequentResponse(int[] ratings) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int r : ratings) freq.put(r, freq.getOrDefault(r, 0) + 1);
        int bestVal = ratings[0], bestCnt = 0;
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            int k = e.getKey(), v = e.getValue();
            if (v > bestCnt || (v == bestCnt && k < bestVal)) {
                bestCnt = v;
                bestVal = k;
            }
        }
        return bestVal;
    }
}`,
    pythonSolution: `from collections import Counter
def mostFrequentResponse(ratings):
    freq = Counter(ratings)
    return min(freq.keys(), key=lambda x: (-freq[x], x))`
  },
  {
    number: 8,
    title: 'Session Tag Permutation Check',
    fnName: 'areEventSignaturesPermuted',
    difficulty: 'Easy',
    description: 'Given two lowercase telemetry event traces <code>traceA</code> and <code>traceB</code>, return <code>true</code> if they contain the exact same event characters with identical frequencies, otherwise <code>false</code>.',
    constraints: ['1 <= traceA.length, traceB.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'traceA = "clickviewbuy", traceB = "buyviewclick"', output: 'true' },
      { title: 'Test Case 2', input: 'traceA = "login", traceB = "logout"', output: 'false' },
      { title: 'Test Case 3', input: 'traceA = "aab", traceB = "abb"', output: 'false' },
      { title: 'Test Case 4', input: 'traceA = "z", traceB = "z"', output: 'true' }
    ],
    javaSolution: `public class Solution {
    public static boolean areEventSignaturesPermuted(String traceA, String traceB) {
        if (traceA.length() != traceB.length()) return false;
        int[] cnt = new int[26];
        for (int i = 0; i < traceA.length(); i++) {
            cnt[traceA.charAt(i) - 'a']++;
            cnt[traceB.charAt(i) - 'a']--;
        }
        for (int c : cnt) if (c != 0) return false;
        return true;
    }
}`,
    pythonSolution: `from collections import Counter
def areEventSignaturesPermuted(traceA, traceB):
    return len(traceA) == len(traceB) and Counter(traceA) == Counter(traceB)`
  },
  {
    number: 9,
    title: 'KPI Metric Winsorization Sum',
    fnName: 'sumWinsorizedMetrics',
    difficulty: 'Easy',
    description: 'To reduce outlier distortion in decision modeling, every observation in <code>vals</code> is clamped into <code>[low, high]</code>. Return the sum of all clamped values.',
    constraints: ['1 <= vals.length <= 10^5', 'low <= high'],
    testCases: [
      { title: 'Test Case 1', input: 'vals = [2, 15, -5, 8], low = 0, high = 10', output: '20' },
      { title: 'Test Case 2', input: 'vals = [5, 6, 7], low = 1, high = 10', output: '18' },
      { title: 'Test Case 3', input: 'vals = [-10, -20], low = -5, high = 5', output: '-10' },
      { title: 'Test Case 4', input: 'vals = [100], low = 50, high = 50', output: '50' }
    ],
    javaSolution: `public class Solution {
    public static long sumWinsorizedMetrics(int[] vals, int low, int high) {
        long sum = 0;
        for (int v : vals) {
            if (v < low) sum += low;
            else if (v > high) sum += high;
            else sum += v;
        }
        return sum;
    }
}`,
    pythonSolution: `def sumWinsorizedMetrics(vals, low, high):
    return sum(max(low, min(high, v)) for v in vals)`
  },
  {
    number: 10,
    title: 'Missing Cohort ID Recovery',
    fnName: 'findMissingCohortId',
    difficulty: 'Easy',
    description: 'A cohort export of <code>n</code> distinct integers contains values from <code>0</code> through <code>n</code> with exactly one ID dropped. Return the missing cohort ID.',
    constraints: ['1 <= ids.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ids = [3, 0, 1]', output: '2' },
      { title: 'Test Case 2', input: 'ids = [0, 1]', output: '2' },
      { title: 'Test Case 3', input: 'ids = [9, 6, 4, 2, 3, 5, 7, 0, 1]', output: '8' },
      { title: 'Test Case 4', input: 'ids = [1]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int findMissingCohortId(int[] ids) {
        int xor = ids.length;
        for (int i = 0; i < ids.length; i++) {
            xor ^= i ^ ids[i];
        }
        return xor;
    }
}`,
    pythonSolution: `def findMissingCohortId(ids):
    xor = len(ids)
    for i, v in enumerate(ids):
        xor ^= i ^ v
    return xor`
  },
  {
    number: 11,
    title: 'Clickstream Run-Length Encoding',
    fnName: 'encodeClickStream',
    difficulty: 'Easy',
    description: 'Compress a non-empty clickstream sequence <code>clicks</code> by replacing every maximal run of identical characters with the character followed by its run length.',
    constraints: ['1 <= clicks.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'clicks = "ccbbba"', output: 'c2b3a1' },
      { title: 'Test Case 2', input: 'clicks = "abcd"', output: 'a1b1c1d1' },
      { title: 'Test Case 3', input: 'clicks = "zzzzz"', output: 'z5' },
      { title: 'Test Case 4', input: 'clicks = "aabaa"', output: 'a2b1a2' }
    ],
    javaSolution: `public class Solution {
    public static String encodeClickStream(String clicks) {
        StringBuilder sb = new StringBuilder();
        int i = 0, n = clicks.length();
        while (i < n) {
            int j = i;
            while (j < n && clicks.charAt(j) == clicks.charAt(i)) j++;
            sb.append(clicks.charAt(i)).append(j - i);
            i = j;
        }
        return sb.toString();
    }
}`,
    pythonSolution: `def encodeClickStream(clicks):
    out = []
    i, n = 0, len(clicks)
    while i < n:
        j = i
        while j < n and clicks[j] == clicks[i]:
            j += 1
        out.append(f"{clicks[i]}{j - i}")
        i = j
    return "".join(out)`
  },
  {
    number: 12,
    title: 'Attribution Channel Co-Occurrence Pairs',
    fnName: 'countSameChannelPairs',
    difficulty: 'Easy',
    description: 'Given integer channel IDs <code>channels</code> from ad touchpoints, count the number of index pairs <code>(i, j)</code> with <code>i &lt; j</code> and <code>channels[i] == channels[j]</code>.',
    constraints: ['1 <= channels.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'channels = [1, 2, 3, 1, 1, 3]', output: '4' },
      { title: 'Test Case 2', input: 'channels = [1, 1, 1, 1]', output: '6' },
      { title: 'Test Case 3', input: 'channels = [1, 2, 3]', output: '0' },
      { title: 'Test Case 4', input: 'channels = [5]', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countSameChannelPairs(int[] channels) {
        Map<Integer, Integer> cnt = new HashMap<>();
        long ans = 0;
        for (int c : channels) {
            int prev = cnt.getOrDefault(c, 0);
            ans += prev;
            cnt.put(c, prev + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import defaultdict
def countSameChannelPairs(channels):
    cnt = defaultdict(int)
    ans = 0
    for c in channels:
        ans += cnt[c]
        cnt[c] += 1
    return ans`
  },
  {
    number: 13,
    title: 'Time-Series Bucket Aggregation',
    fnName: 'aggregateTimeBuckets',
    difficulty: 'Easy',
    description: 'Given event timestamps <code>timestamps</code>, corresponding telemetry payloads <code>values</code>, bucket width <code>bucketSize</code>, and <code>numBuckets</code>, accumulate each <code>values[i]</code> into bucket <code>timestamps[i] / bucketSize</code> (ignoring out-of-range buckets &gt;= <code>numBuckets</code>). Return the resulting bucket sums.',
    constraints: ['1 <= timestamps.length == values.length <= 10^5', '1 <= bucketSize <= 10^4', '1 <= numBuckets <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'timestamps = [2, 12, 18, 25], values = [10, 5, 7, 20], bucketSize = 10, numBuckets = 3', output: '[10, 12, 20]' },
      { title: 'Test Case 2', input: 'timestamps = [0, 5, 100], values = [3, 4, 50], bucketSize = 10, numBuckets = 2', output: '[7, 0]' },
      { title: 'Test Case 3', input: 'timestamps = [1, 2, 3], values = [1, 2, 3], bucketSize = 5, numBuckets = 1', output: '[6]' },
      { title: 'Test Case 4', input: 'timestamps = [9, 10, 19], values = [4, 6, 8], bucketSize = 10, numBuckets = 2', output: '[4, 14]' }
    ],
    javaSolution: `public class Solution {
    public static long[] aggregateTimeBuckets(int[] timestamps, int[] values, int bucketSize, int numBuckets) {
        long[] res = new long[numBuckets];
        for (int i = 0; i < timestamps.length; i++) {
            int b = timestamps[i] / bucketSize;
            if (b >= 0 && b < numBuckets) res[b] += values[i];
        }
        return res;
    }
}`,
    pythonSolution: `def aggregateTimeBuckets(timestamps, values, bucketSize, numBuckets):
    res = [0] * numBuckets
    for t, v in zip(timestamps, values):
        b = t // bucketSize
        if 0 <= b < numBuckets:
            res[b] += v
    return res`
  },
  {
    number: 14,
    title: 'Feature Vector Dot Similarity',
    fnName: 'computeFeatureDot',
    difficulty: 'Easy',
    description: 'Given two equal-length numeric feature vectors <code>vecA</code> and <code>vecB</code> representing standardized user attributes, return their dot product.',
    constraints: ['1 <= vecA.length == vecB.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'vecA = [1, 2, 3], vecB = [4, -5, 6]', output: '12' },
      { title: 'Test Case 2', input: 'vecA = [0, 0, 0], vecB = [7, 8, 9]', output: '0' },
      { title: 'Test Case 3', input: 'vecA = [10], vecB = [10]', output: '100' },
      { title: 'Test Case 4', input: 'vecA = [-2, 3], vecB = [-4, -1]', output: '5' }
    ],
    javaSolution: `public class Solution {
    public static long computeFeatureDot(int[] vecA, int[] vecB) {
        long sum = 0;
        for (int i = 0; i < vecA.length; i++) {
            sum += (long) vecA[i] * vecB[i];
        }
        return sum;
    }
}`,
    pythonSolution: `def computeFeatureDot(vecA, vecB):
    return sum(a * b for a, b in zip(vecA, vecB))`
  },
  {
    number: 15,
    title: 'Subarray KPI Net-Zero Span',
    fnName: 'hasZeroNetVariance',
    difficulty: 'Medium',
    description: 'Given daily net KPI variance values <code>deltas</code>, return <code>true</code> if there is at least one non-empty contiguous subarray whose sum is exactly <code>0</code>, otherwise <code>false</code>.',
    constraints: ['1 <= deltas.length <= 10^5', '-10^5 <= deltas[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'deltas = [4, 2, -3, 1, 6]', output: 'true' },
      { title: 'Test Case 2', input: 'deltas = [1, 2, 3]', output: 'false' },
      { title: 'Test Case 3', input: 'deltas = [-3, 2, 3, 1, 6]', output: 'false' },
      { title: 'Test Case 4', input: 'deltas = [5, 0, 2]', output: 'true' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean hasZeroNetVariance(int[] deltas) {
        Set<Long> seen = new HashSet<>();
        seen.add(0L);
        long prefix = 0;
        for (int d : deltas) {
            prefix += d;
            if (!seen.add(prefix)) return true;
        }
        return false;
    }
}`,
    pythonSolution: `def hasZeroNetVariance(deltas):
    seen = {0}
    prefix = 0
    for d in deltas:
        prefix += d
        if prefix in seen:
            return True
        seen.add(prefix)
    return False`
  },
  {
    number: 16,
    title: 'Sliding Window Conversion Peak',
    fnName: 'maxWindowConversions',
    difficulty: 'Medium',
    description: 'Given daily conversion counts <code>conv</code> and an experiment window length <code>k</code>, return the maximum total conversions observed in any contiguous <code>k</code>-day window.',
    constraints: ['1 <= k <= conv.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'conv = [12, 5, 18, 20, 4, 15], k = 3', output: '43' },
      { title: 'Test Case 2', input: 'conv = [5, 5, 5], k = 1', output: '5' },
      { title: 'Test Case 3', input: 'conv = [2, 3, 4], k = 3', output: '9' },
      { title: 'Test Case 4', input: 'conv = [10, 1, 1, 10, 10], k = 2', output: '20' }
    ],
    javaSolution: `public class Solution {
    public static long maxWindowConversions(int[] conv, int k) {
        long win = 0;
        for (int i = 0; i < k; i++) win += conv[i];
        long best = win;
        for (int i = k; i < conv.length; i++) {
            win += conv[i] - conv[i - k];
            best = Math.max(best, win);
        }
        return best;
    }
}`,
    pythonSolution: `def maxWindowConversions(conv, k):
    win = sum(conv[:k])
    best = win
    for i in range(k, len(conv)):
        win += conv[i] - conv[i - k]
        if win > best:
            best = win
    return best`
  },
  {
    number: 17,
    title: 'Unique Funnel Event Window',
    fnName: 'longestUniqueEventWindow',
    difficulty: 'Medium',
    description: 'In a user funnel trace string <code>events</code> where each character denotes an event type, return the length of the longest contiguous substring with all distinct event types.',
    constraints: ['0 <= events.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'events = "abcbdacb"', output: '4' },
      { title: 'Test Case 2', input: 'events = "aaaa"', output: '1' },
      { title: 'Test Case 3', input: 'events = "abcdef"', output: '6' },
      { title: 'Test Case 4', input: 'events = "pwwkew"', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestUniqueEventWindow(String events) {
        Map<Character, Integer> last = new HashMap<>();
        int left = 0, best = 0;
        for (int right = 0; right < events.length(); right++) {
            char c = events.charAt(right);
            if (last.containsKey(c) && last.get(c) >= left) {
                left = last.get(c) + 1;
            }
            last.put(c, right);
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def longestUniqueEventWindow(events):
    last = {}
    left = best = 0
    for right, c in enumerate(events):
        if c in last and last[c] >= left:
            left = last[c] + 1
        last[c] = right
        if right - left + 1 > best:
            best = right - left + 1
    return best`
  },
  {
    number: 18,
    title: 'Telemetry Batch Throughput Capacity',
    fnName: 'minBatchCapacity',
    difficulty: 'Medium',
    description: 'Telemetry shards <code>loads</code> must be ingested in order over at most <code>maxDays</code> days. Each day can process a contiguous prefix of remaining shards whose sum does not exceed capacity <code>C</code>. Return the minimum daily capacity <code>C</code>.',
    constraints: ['1 <= maxDays <= loads.length <= 5 * 10^4', '1 <= loads[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'loads = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], maxDays = 5', output: '15' },
      { title: 'Test Case 2', input: 'loads = [3, 2, 2, 4, 1, 4], maxDays = 3', output: '6' },
      { title: 'Test Case 3', input: 'loads = [10, 10, 10], maxDays = 3', output: '10' },
      { title: 'Test Case 4', input: 'loads = [5, 8, 3], maxDays = 1', output: '16' }
    ],
    javaSolution: `public class Solution {
    public static int minBatchCapacity(int[] loads, int maxDays) {
        int lo = 0, hi = 0;
        for (int x : loads) {
            lo = Math.max(lo, x);
            hi += x;
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int days = 1, cur = 0;
            for (int x : loads) {
                if (cur + x > mid) {
                    days++;
                    cur = x;
                } else {
                    cur += x;
                }
            }
            if (days <= maxDays) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minBatchCapacity(loads, maxDays):
    lo, hi = max(loads), sum(loads)
    while lo < hi:
        mid = (lo + hi) // 2
        days, cur = 1, 0
        for x in loads:
            if cur + x > mid:
                days += 1
                cur = x
            else:
                cur += x
        if days <= maxDays:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 19,
    title: 'Experiment Window Consolidation',
    fnName: 'mergeExperimentWindows',
    difficulty: 'Medium',
    description: 'Given active A/B experiment intervals <code>intervals</code> where each entry is <code>[start, end]</code>, merge all overlapping intervals and return the merged list sorted by start time.',
    constraints: ['1 <= intervals.length <= 10^4', 'intervals[i].length == 2'],
    testCases: [
      { title: 'Test Case 1', input: 'intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]', output: '[[1, 6], [8, 10], [15, 18]]' },
      { title: 'Test Case 2', input: 'intervals = [[1, 4], [4, 5]]', output: '[[1, 5]]' },
      { title: 'Test Case 3', input: 'intervals = [[5, 10], [1, 3]]', output: '[[1, 3], [5, 10]]' },
      { title: 'Test Case 4', input: 'intervals = [[1, 10], [2, 3], [4, 8]]', output: '[[1, 10]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] mergeExperimentWindows(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> res = new ArrayList<>();
        for (int[] iv : intervals) {
            if (res.isEmpty() || res.get(res.size() - 1)[1] < iv[0]) {
                res.add(new int[]{iv[0], iv[1]});
            } else {
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], iv[1]);
            }
        }
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def mergeExperimentWindows(intervals):
    intervals = sorted(intervals)
    res = []
    for s, e in intervals:
        if not res or res[-1][1] < s:
            res.append([s, e])
        else:
            res[-1][1] = max(res[-1][1], e)
    return res`
  },
  {
    number: 20,
    title: 'Concurrent A/B Test Peak',
    fnName: 'maxConcurrentTests',
    difficulty: 'Medium',
    description: 'Given experiment runtime windows <code>tests</code> as half-open intervals <code>[start, end)</code>, return the maximum number of tests running simultaneously at any instant.',
    constraints: ['1 <= tests.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'tests = [[0, 30], [5, 10], [15, 20]]', output: '2' },
      { title: 'Test Case 2', input: 'tests = [[1, 5], [5, 10], [10, 15]]', output: '1' },
      { title: 'Test Case 3', input: 'tests = [[2, 8], [3, 9], [4, 7]]', output: '3' },
      { title: 'Test Case 4', input: 'tests = [[10, 20]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxConcurrentTests(int[][] tests) {
        int n = tests.length;
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = tests[i][0];
            e[i] = tests[i][1];
        }
        Arrays.sort(s);
        Arrays.sort(e);
        int i = 0, j = 0, cur = 0, best = 0;
        while (i < n) {
            if (s[i] < e[j]) {
                cur++;
                best = Math.max(best, cur);
                i++;
            } else {
                cur--;
                j++;
            }
        }
        return best;
    }
}`,
    pythonSolution: `def maxConcurrentTests(tests):
    s = sorted(t[0] for t in tests)
    e = sorted(t[1] for t in tests)
    i = j = cur = best = 0
    while i < len(s):
        if s[i] < e[j]:
            cur += 1
            if cur > best:
                best = cur
            i += 1
        else:
            cur -= 1
            j += 1
    return best`
  },
  {
    number: 21,
    title: 'High-Value Cohort Pair Threshold',
    fnName: 'countHighValuePairs',
    difficulty: 'Medium',
    description: 'Given sorted engagement scores <code>scores</code> (non-decreasing) and threshold <code>minSum</code>, count how many index pairs <code>(i, j)</code> with <code>i &lt; j</code> satisfy <code>scores[i] + scores[j] &gt;= minSum</code>.',
    constraints: ['2 <= scores.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'scores = [1, 3, 5, 7, 9], minSum = 10', output: '6' },
      { title: 'Test Case 2', input: 'scores = [1, 2, 3], minSum = 10', output: '0' },
      { title: 'Test Case 3', input: 'scores = [5, 5, 5, 5], minSum = 10', output: '6' },
      { title: 'Test Case 4', input: 'scores = [-2, 0, 4, 8], minSum = 6', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static long countHighValuePairs(int[] scores, int minSum) {
        int l = 0, r = scores.length - 1;
        long ans = 0;
        while (l < r) {
            if ((long) scores[l] + scores[r] >= minSum) {
                ans += (r - l);
                r--;
            } else {
                l++;
            }
        }
        return ans;
    }
}`,
    pythonSolution: `def countHighValuePairs(scores, minSum):
    l, r = 0, len(scores) - 1
    ans = 0
    while l < r:
        if scores[l] + scores[r] >= minSum:
            ans += r - l
            r -= 1
        else:
            l += 1
    return ans`
  },
  {
    number: 22,
    title: 'Streaming Telemetry Max Latency',
    fnName: 'slidingWindowMaxLatency',
    difficulty: 'Medium',
    description: 'Given API latency readings <code>latencies</code> and sliding window size <code>k</code>, return an array containing the maximum latency inside every contiguous window of length <code>k</code>.',
    constraints: ['1 <= k <= latencies.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'latencies = [1, 3, -1, -3, 5, 3, 6, 7], k = 3', output: '[3, 3, 5, 5, 6, 7]' },
      { title: 'Test Case 2', input: 'latencies = [9, 7, 5, 3], k = 2', output: '[9, 7, 5]' },
      { title: 'Test Case 3', input: 'latencies = [4], k = 1', output: '[4]' },
      { title: 'Test Case 4', input: 'latencies = [2, 8, 4, 1], k = 4', output: '[8]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] slidingWindowMaxLatency(int[] latencies, int k) {
        int n = latencies.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && latencies[dq.peekLast()] <= latencies[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) res[i - k + 1] = latencies[dq.peekFirst()];
        }
        return res;
    }
}`,
    pythonSolution: `from collections import deque
def slidingWindowMaxLatency(latencies, k):
    dq = deque()
    res = []
    for i, val in enumerate(latencies):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and latencies[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(latencies[dq[0]])
    return res`
  },
  {
    number: 23,
    title: 'Decision Score RPN Evaluator',
    fnName: 'evalRpnMetric',
    difficulty: 'Medium',
    description: 'Evaluate an arithmetic scoring formula given in Reverse Polish Notation as string array <code>tokens</code>. Valid operators are <code>+</code>, <code>-</code>, <code>*</code>, and <code>/</code> (integer division truncating toward zero).',
    constraints: ['1 <= tokens.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tokens = ["2", "1", "+", "3", "*"]', output: '9' },
      { title: 'Test Case 2', input: 'tokens = ["4", "13", "5", "/", "+"]', output: '6' },
      { title: 'Test Case 3', input: 'tokens = ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]', output: '22' },
      { title: 'Test Case 4', input: 'tokens = ["7", "-3", "/"]', output: '-2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int evalRpnMetric(String[] tokens) {
        Deque<Integer> st = new ArrayDeque<>();
        for (String t : tokens) {
            if (t.equals("+")) st.push(st.pop() + st.pop());
            else if (t.equals("-")) { int b = st.pop(), a = st.pop(); st.push(a - b); }
            else if (t.equals("*")) st.push(st.pop() * st.pop());
            else if (t.equals("/")) { int b = st.pop(), a = st.pop(); st.push(a / b); }
            else st.push(Integer.parseInt(t));
        }
        return st.pop();
    }
}`,
    pythonSolution: `def evalRpnMetric(tokens):
    st = []
    for t in tokens:
        if t == "+":
            st.append(st.pop() + st.pop())
        elif t == "-":
            b, a = st.pop(), st.pop()
            st.append(a - b)
        elif t == "*":
            st.append(st.pop() * st.pop())
        elif t == "/":
            b, a = st.pop(), st.pop()
            st.append(int(a / b))
        else:
            st.append(int(t))
    return st[0]`
  },
  {
    number: 24,
    title: 'SQL Predicate Parenthesis Repair',
    fnName: 'minAddValidQuery',
    difficulty: 'Medium',
    description: 'Given a query grouping string <code>expr</code> consisting solely of <code>(</code> and <code>)</code>, return the minimum number of parentheses that must be inserted anywhere to make <code>expr</code> balanced.',
    constraints: ['1 <= expr.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'expr = "())"', output: '1' },
      { title: 'Test Case 2', input: 'expr = "((("', output: '3' },
      { title: 'Test Case 3', input: 'expr = "()()"', output: '0' },
      { title: 'Test Case 4', input: 'expr = "()))(("', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int minAddValidQuery(String expr) {
        int open = 0, add = 0;
        for (int i = 0; i < expr.length(); i++) {
            if (expr.charAt(i) == '(') open++;
            else if (open > 0) open--;
            else add++;
        }
        return open + add;
    }
}`,
    pythonSolution: `def minAddValidQuery(expr):
    open_cnt = add = 0
    for c in expr:
        if c == '(':
            open_cnt += 1
        elif open_cnt > 0:
            open_cnt -= 1
        else:
            add += 1
    return open_cnt + add`
  },
  {
    number: 25,
    title: 'KPI Target Subarray Count',
    fnName: 'countTargetSumWindows',
    difficulty: 'Medium',
    description: 'Given daily net KPI shifts <code>metrics</code> (which may include negatives) and an exact goal <code>target</code>, return the total number of contiguous subarrays whose sum equals <code>target</code>.',
    constraints: ['1 <= metrics.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'metrics = [1, 1, 1], target = 2', output: '2' },
      { title: 'Test Case 2', input: 'metrics = [1, 2, 3], target = 3', output: '2' },
      { title: 'Test Case 3', input: 'metrics = [3, 4, -7, 1, 3, 3, 1, -4], target = 7', output: '4' },
      { title: 'Test Case 4', input: 'metrics = [0, 0, 0], target = 0', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countTargetSumWindows(int[] metrics, int target) {
        Map<Long, Integer> freq = new HashMap<>();
        freq.put(0L, 1);
        long prefix = 0, ans = 0;
        for (int m : metrics) {
            prefix += m;
            ans += freq.getOrDefault(prefix - target, 0);
            freq.put(prefix, freq.getOrDefault(prefix, 0) + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import defaultdict
def countTargetSumWindows(metrics, target):
    freq = defaultdict(int)
    freq[0] = 1
    prefix = ans = 0
    for m in metrics:
        prefix += m
        ans += freq[prefix - target]
        freq[prefix] += 1
    return ans`
  },
  {
    number: 26,
    title: 'Correlation Matrix Dual Diagonals',
    fnName: 'sumCorrelationDiagonals',
    difficulty: 'Medium',
    description: 'Given an <code>n x n</code> feature correlation matrix <code>mat</code>, return the sum of all elements on both the primary and secondary diagonals without double-counting the center element when <code>n</code> is odd.',
    constraints: ['1 <= mat.length <= 500', 'mat[i].length == mat.length'],
    testCases: [
      { title: 'Test Case 1', input: 'mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '25' },
      { title: 'Test Case 2', input: 'mat = [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]]', output: '8' },
      { title: 'Test Case 3', input: 'mat = [[5]]', output: '5' },
      { title: 'Test Case 4', input: 'mat = [[2, 4], [6, 8]]', output: '20' }
    ],
    javaSolution: `public class Solution {
    public static long sumCorrelationDiagonals(int[][] mat) {
        int n = mat.length;
        long sum = 0;
        for (int i = 0; i < n; i++) {
            sum += mat[i][i];
            if (i != n - 1 - i) sum += mat[i][n - 1 - i];
        }
        return sum;
    }
}`,
    pythonSolution: `def sumCorrelationDiagonals(mat):
    n = len(mat)
    total = 0
    for i in range(n):
        total += mat[i][i]
        if i != n - 1 - i:
            total += mat[i][n - 1 - i]
    return total`
  },
  {
    number: 27,
    title: 'Analyst Skill-Project Matching',
    fnName: 'maxAssignedProjects',
    difficulty: 'Medium',
    description: 'Given decision-scientist capability levels <code>skills</code> and client project complexity requirements <code>demands</code>, each analyst can lead at most one project with <code>skill &gt;= demand</code>. Return the maximum number of staffed projects.',
    constraints: ['1 <= skills.length, demands.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'skills = [1, 2, 3], demands = [1, 1]', output: '2' },
      { title: 'Test Case 2', input: 'skills = [1, 2], demands = [1, 2, 3]', output: '2' },
      { title: 'Test Case 3', input: 'skills = [2, 2], demands = [3, 4]', output: '0' },
      { title: 'Test Case 4', input: 'skills = [10, 9, 8, 7], demands = [5, 6, 7, 8]', output: '4' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxAssignedProjects(int[] skills, int[] demands) {
        Arrays.sort(skills);
        Arrays.sort(demands);
        int i = 0, j = 0;
        while (i < skills.length && j < demands.length) {
            if (skills[i] >= demands[j]) j++;
            i++;
        }
        return j;
    }
}`,
    pythonSolution: `def maxAssignedProjects(skills, demands):
    s = sorted(skills)
    d = sorted(demands)
    i = j = 0
    while i < len(s) and j < len(d):
        if s[i] >= d[j]:
            j += 1
        i += 1
    return j`
  },
  {
    number: 28,
    title: 'Sessionization Gap Partitioning',
    fnName: 'countUserSessions',
    difficulty: 'Medium',
    description: 'Given unsorted click event timestamps <code>ts</code> and an inactivity timeout <code>gap</code>, events belong to the same session when consecutive sorted timestamps differ by at most <code>gap</code>. Return the total number of sessions.',
    constraints: ['1 <= ts.length <= 10^5', '0 <= gap <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'ts = [100, 10, 15, 50, 55, 12], gap = 10', output: '3' },
      { title: 'Test Case 2', input: 'ts = [1, 2, 3, 4], gap = 1', output: '1' },
      { title: 'Test Case 3', input: 'ts = [5, 20, 40], gap = 5', output: '3' },
      { title: 'Test Case 4', input: 'ts = [42], gap = 0', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countUserSessions(int[] ts, int gap) {
        Arrays.sort(ts);
        int sessions = 1;
        for (int i = 1; i < ts.length; i++) {
            if ((long) ts[i] - ts[i - 1] > gap) sessions++;
        }
        return sessions;
    }
}`,
    pythonSolution: `def countUserSessions(ts, gap):
    s = sorted(ts)
    sessions = 1
    for i in range(1, len(s)):
        if s[i] - s[i - 1] > gap:
            sessions += 1
    return sessions`
  },
  {
    number: 29,
    title: 'Churn Cohort Top-K Segments',
    fnName: 'topKFrequentSegments',
    difficulty: 'Medium',
    description: 'Given customer segment IDs <code>segments</code> and integer <code>k</code>, return the <code>k</code> most frequent segment IDs ordered by descending frequency (break ties by smaller segment ID first).',
    constraints: ['1 <= segments.length <= 10^5', '1 <= k <= distinct segments'],
    testCases: [
      { title: 'Test Case 1', input: 'segments = [1, 1, 1, 2, 2, 3], k = 2', output: '[1, 2]' },
      { title: 'Test Case 2', input: 'segments = [4, 2, 4, 2, 5], k = 2', output: '[2, 4]' },
      { title: 'Test Case 3', input: 'segments = [9], k = 1', output: '[9]' },
      { title: 'Test Case 4', input: 'segments = [7, 8, 7, 8, 9, 9, 9], k = 3', output: '[9, 7, 8]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] topKFrequentSegments(int[] segments, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int s : segments) freq.put(s, freq.getOrDefault(s, 0) + 1);
        List<Integer> keys = new ArrayList<>(freq.keySet());
        keys.sort((a, b) -> {
            int fa = freq.get(a), fb = freq.get(b);
            return fa != fb ? Integer.compare(fb, fa) : Integer.compare(a, b);
        });
        int[] res = new int[k];
        for (int i = 0; i < k; i++) res[i] = keys.get(i);
        return res;
    }
}`,
    pythonSolution: `from collections import Counter
def topKFrequentSegments(segments, k):
    freq = Counter(segments)
    ordered = sorted(freq.keys(), key=lambda x: (-freq[x], x))
    return ordered[:k]`
  },
  {
    number: 30,
    title: 'Funnel Throughput Bottleneck Span',
    fnName: 'maxFunnelSpanCapacity',
    difficulty: 'Medium',
    description: 'Given funnel stage throughput heights <code>heights</code>, choose two stages <code>i &lt; j</code> to maximize retained capacity <code>min(heights[i], heights[j]) * (j - i)</code>. Return the maximum capacity.',
    constraints: ['2 <= heights.length <= 10^5', '0 <= heights[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]', output: '49' },
      { title: 'Test Case 2', input: 'heights = [1, 1]', output: '1' },
      { title: 'Test Case 3', input: 'heights = [4, 3, 2, 1, 4]', output: '16' },
      { title: 'Test Case 4', input: 'heights = [1, 2, 1]', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static long maxFunnelSpanCapacity(int[] heights) {
        int l = 0, r = heights.length - 1;
        long best = 0;
        while (l < r) {
            long h = Math.min(heights[l], heights[r]);
            best = Math.max(best, h * (r - l));
            if (heights[l] < heights[r]) l++;
            else r--;
        }
        return best;
    }
}`,
    pythonSolution: `def maxFunnelSpanCapacity(heights):
    l, r = 0, len(heights) - 1
    best = 0
    while l < r:
        area = min(heights[l], heights[r]) * (r - l)
        if area > best:
            best = area
        if heights[l] < heights[r]:
            l += 1
        else:
            r -= 1
    return best`
  },
  {
    number: 31,
    title: 'Rotated Time-Series Lookup',
    fnName: 'searchRotatedTimestamp',
    difficulty: 'Medium',
    description: 'A strictly ascending ring-buffer of timestamps <code>timestamps</code> has been rotated at an unknown pivot. Return the index of <code>target</code> in <code>O(log n)</code> time, or <code>-1</code> if absent.',
    constraints: ['1 <= timestamps.length <= 10^5', 'All timestamps are distinct'],
    testCases: [
      { title: 'Test Case 1', input: 'timestamps = [40, 50, 60, 70, 10, 20, 30], target = 10', output: '4' },
      { title: 'Test Case 2', input: 'timestamps = [40, 50, 60, 10, 20, 30], target = 25', output: '-1' },
      { title: 'Test Case 3', input: 'timestamps = [10], target = 10', output: '0' },
      { title: 'Test Case 4', input: 'timestamps = [5, 1, 3], target = 5', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int searchRotatedTimestamp(int[] timestamps, int target) {
        int lo = 0, hi = timestamps.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (timestamps[mid] == target) return mid;
            if (timestamps[lo] <= timestamps[mid]) {
                if (timestamps[lo] <= target && target < timestamps[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {
                if (timestamps[mid] < target && target <= timestamps[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }
}`,
    pythonSolution: `def searchRotatedTimestamp(timestamps, target):
    lo, hi = 0, len(timestamps) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if timestamps[mid] == target:
            return mid
        if timestamps[lo] <= timestamps[mid]:
            if timestamps[lo] <= target < timestamps[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if timestamps[mid] < target <= timestamps[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`
  },
  {
    number: 32,
    title: 'Bounded Variance Telemetry Windows',
    fnName: 'countBoundedSubarrays',
    difficulty: 'Medium',
    description: 'Given a time-series <code>nums</code> and tolerance <code>limit</code>, count how many non-empty contiguous subarrays satisfy <code>max(subarray) - min(subarray) &lt;= limit</code>.',
    constraints: ['1 <= nums.length <= 5 * 10^4', '0 <= limit <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [8, 2, 4, 7], limit = 4', output: '6' },
      { title: 'Test Case 2', input: 'nums = [5, 4, 2, 4], limit = 2', output: '8' },
      { title: 'Test Case 3', input: 'nums = [1, 10, 20], limit = 0', output: '3' },
      { title: 'Test Case 4', input: 'nums = [3, 3, 3], limit = 0', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countBoundedSubarrays(int[] nums, int limit) {
        Deque<Integer> maxD = new ArrayDeque<>(), minD = new ArrayDeque<>();
        int l = 0;
        long ans = 0;
        for (int r = 0; r < nums.length; r++) {
            while (!maxD.isEmpty() && nums[maxD.peekLast()] <= nums[r]) maxD.pollLast();
            while (!minD.isEmpty() && nums[minD.peekLast()] >= nums[r]) minD.pollLast();
            maxD.offerLast(r);
            minD.offerLast(r);
            while (nums[maxD.peekFirst()] - nums[minD.peekFirst()] > limit) {
                if (maxD.peekFirst() == l) maxD.pollFirst();
                if (minD.peekFirst() == l) minD.pollFirst();
                l++;
            }
            ans += (r - l + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import deque
def countBoundedSubarrays(nums, limit):
    max_d, min_d = deque(), deque()
    l = ans = 0
    for r, x in enumerate(nums):
        while max_d and nums[max_d[-1]] <= x:
            max_d.pop()
        while min_d and nums[min_d[-1]] >= x:
            min_d.pop()
        max_d.append(r)
        min_d.append(r)
        while nums[max_d[0]] - nums[min_d[0]] > limit:
            if max_d[0] == l:
                max_d.popleft()
            if min_d[0] == l:
                min_d.popleft()
            l += 1
        ans += r - l + 1
    return ans`
  },
  {
    number: 33,
    title: 'Analyst Shift Conflict Pruning',
    fnName: 'eraseOverlapShifts',
    difficulty: 'Medium',
    description: 'Given review shift intervals <code>shifts</code> <code>[start, end]</code>, return the minimum number of shifts to remove so that the remaining shifts do not overlap (touching endpoints like <code>[1, 2]</code> and <code>[2, 3]</code> are allowed).',
    constraints: ['1 <= shifts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'shifts = [[1, 2], [2, 3], [3, 4], [1, 3]]', output: '1' },
      { title: 'Test Case 2', input: 'shifts = [[1, 2], [1, 2], [1, 2]]', output: '2' },
      { title: 'Test Case 3', input: 'shifts = [[1, 2], [2, 3]]', output: '0' },
      { title: 'Test Case 4', input: 'shifts = [[0, 10], [1, 3], [3, 6], [6, 9]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int eraseOverlapShifts(int[][] shifts) {
        Arrays.sort(shifts, Comparator.comparingInt(a -> a[1]));
        int kept = 0, lastEnd = Integer.MIN_VALUE;
        for (int[] s : shifts) {
            if (s[0] >= lastEnd) {
                kept++;
                lastEnd = s[1];
            }
        }
        return shifts.length - kept;
    }
}`,
    pythonSolution: `def eraseOverlapShifts(shifts):
    shifts = sorted(shifts, key=lambda x: x[1])
    kept = 0
    last_end = float('-inf')
    for s, e in shifts:
        if s >= last_end:
            kept += 1
            last_end = e
    return len(shifts) - kept`
  },
  {
    number: 34,
    title: 'Cohort Heatmap KxK Peak',
    fnName: 'maxSubmatrixSumK',
    difficulty: 'Medium',
    description: 'Given a 2D telemetry matrix <code>grid</code> of dimensions <code>R x C</code> and integer <code>k</code>, return the maximum sum over all contiguous <code>k x k</code> submatrices.',
    constraints: ['1 <= k <= min(R, C) <= 300'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], k = 2', output: '28' },
      { title: 'Test Case 2', input: 'grid = [[-5, 2], [3, 4]], k = 1', output: '4' },
      { title: 'Test Case 3', input: 'grid = [[1, 1, 1], [1, 9, 1], [1, 1, 1]], k = 2', output: '12' },
      { title: 'Test Case 4', input: 'grid = [[2, -1, 3, 4], [1, 5, -2, 6], [0, 3, 4, 1]], k = 2', output: '11' }
    ],
    javaSolution: `public class Solution {
    public static long maxSubmatrixSumK(int[][] grid, int k) {
        int r = grid.length, c = grid[0].length;
        long[][] pref = new long[r + 1][c + 1];
        for (int i = 1; i <= r; i++) {
            for (int j = 1; j <= c; j++) {
                pref[i][j] = grid[i - 1][j - 1] + pref[i - 1][j] + pref[i][j - 1] - pref[i - 1][j - 1];
            }
        }
        long best = Long.MIN_VALUE;
        for (int i = k; i <= r; i++) {
            for (int j = k; j <= c; j++) {
                long s = pref[i][j] - pref[i - k][j] - pref[i][j - k] + pref[i - k][j - k];
                best = Math.max(best, s);
            }
        }
        return best;
    }
}`,
    pythonSolution: `def maxSubmatrixSumK(grid, k):
    r, c = len(grid), len(grid[0])
    pref = [[0] * (c + 1) for _ in range(r + 1)]
    for i in range(1, r + 1):
        for j in range(1, c + 1):
            pref[i][j] = grid[i - 1][j - 1] + pref[i - 1][j] + pref[i][j - 1] - pref[i - 1][j - 1]
    best = float('-inf')
    for i in range(k, r + 1):
        for j in range(k, c + 1):
            s = pref[i][j] - pref[i - k][j] - pref[i][j - k] + pref[i - k][j - k]
            if s > best:
                best = s
    return best`
  },
  {
    number: 35,
    title: 'Days Until Higher KPI Benchmark',
    fnName: 'daysUntilHigherKpi',
    difficulty: 'Medium',
    description: 'Given daily KPI readings <code>kpi</code>, return an array <code>ans</code> where <code>ans[i]</code> is the number of days after day <code>i</code> until a strictly higher KPI is recorded (or <code>0</code> if no future day exceeds <code>kpi[i]</code>).',
    constraints: ['1 <= kpi.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'kpi = [73, 74, 75, 71, 69, 72, 76, 73]', output: '[1, 1, 4, 2, 1, 1, 0, 0]' },
      { title: 'Test Case 2', input: 'kpi = [30, 40, 50, 60]', output: '[1, 1, 1, 0]' },
      { title: 'Test Case 3', input: 'kpi = [60, 50, 40]', output: '[0, 0, 0]' },
      { title: 'Test Case 4', input: 'kpi = [50, 50, 51]', output: '[2, 1, 0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] daysUntilHigherKpi(int[] kpi) {
        int n = kpi.length;
        int[] ans = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && kpi[i] > kpi[st.peek()]) {
                int idx = st.pop();
                ans[idx] = i - idx;
            }
            st.push(i);
        }
        return ans;
    }
}`,
    pythonSolution: `def daysUntilHigherKpi(kpi):
    ans = [0] * len(kpi)
    st = []
    for i, v in enumerate(kpi):
        while st and v > kpi[st[-1]]:
            idx = st.pop()
            ans[idx] = i - idx
        st.append(i)
    return ans`
  },
  {
    number: 36,
    title: 'Decision Tree Max Depth',
    fnName: 'maxDecisionDepth',
    difficulty: 'Medium',
    description: 'A binary decision tree is serialized in complete-heap index order inside <code>nodes</code> where <code>-1</code> represents an absent node (index <code>i</code> has children <code>2*i + 1</code> and <code>2*i + 2</code>). Return the maximum depth (number of nodes on the longest root-to-leaf path).',
    constraints: ['0 <= nodes.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nodes = [3, 9, 20, -1, -1, 15, 7]', output: '3' },
      { title: 'Test Case 2', input: 'nodes = [1, -1, 2]', output: '2' },
      { title: 'Test Case 3', input: 'nodes = []', output: '0' },
      { title: 'Test Case 4', input: 'nodes = [10, 5, -1, 2, -1, -1, -1, 1]', output: '4' }
    ],
    javaSolution: `public class Solution {
    private static int dfs(int[] nodes, int i) {
        if (i >= nodes.length || nodes[i] == -1) return 0;
        return 1 + Math.max(dfs(nodes, 2 * i + 1), dfs(nodes, 2 * i + 2));
    }
    public static int maxDecisionDepth(int[] nodes) {
        return dfs(nodes, 0);
    }
}`,
    pythonSolution: `def maxDecisionDepth(nodes):
    def dfs(i):
        if i >= len(nodes) or nodes[i] == -1:
            return 0
        return 1 + max(dfs(2 * i + 1), dfs(2 * i + 2))
    return dfs(0)`
  },
  {
    number: 37,
    title: 'Analytics DAG Execution Order',
    fnName: 'findPipelineOrder',
    difficulty: 'Medium',
    description: 'Given <code>numTasks</code> ETL jobs (<code>0..numTasks-1</code>) and prerequisite pairs <code>deps</code> where <code>[u, v]</code> means job <code>u</code> must complete before job <code>v</code>, return the lexicographically smallest valid execution order, or <code>[]</code> if a dependency cycle exists.',
    constraints: ['1 <= numTasks <= 10^4', '0 <= deps.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'numTasks = 4, deps = [[0, 1], [0, 2], [1, 3], [2, 3]]', output: '[0, 1, 2, 3]' },
      { title: 'Test Case 2', input: 'numTasks = 2, deps = [[0, 1], [1, 0]]', output: '[]' },
      { title: 'Test Case 3', input: 'numTasks = 3, deps = [[2, 0]]', output: '[1, 2, 0]' },
      { title: 'Test Case 4', input: 'numTasks = 1, deps = []', output: '[0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] findPipelineOrder(int numTasks, int[][] deps) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numTasks; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[numTasks];
        for (int[] d : deps) {
            adj.get(d[0]).add(d[1]);
            indeg[d[1]]++;
        }
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int i = 0; i < numTasks; i++) if (indeg[i] == 0) pq.offer(i);
        int[] order = new int[numTasks];
        int idx = 0;
        while (!pq.isEmpty()) {
            int u = pq.poll();
            order[idx++] = u;
            for (int v : adj.get(u)) {
                if (--indeg[v] == 0) pq.offer(v);
            }
        }
        return idx == numTasks ? order : new int[0];
    }
}`,
    pythonSolution: `import heapq
def findPipelineOrder(numTasks, deps):
    adj = [[] for _ in range(numTasks)]
    indeg = [0] * numTasks
    for u, v in deps:
        adj[u].append(v)
        indeg[v] += 1
    pq = [i for i in range(numTasks) if indeg[i] == 0]
    heapq.heapify(pq)
    order = []
    while pq:
        u = heapq.heappop(pq)
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                heapq.heappush(pq, v)
    return order if len(order) == numTasks else []`
  },
  {
    number: 38,
    title: 'Identity Graph Connected Cohorts',
    fnName: 'countUserClusters',
    difficulty: 'Medium',
    description: 'Given <code>n</code> user profiles labeled <code>0..n-1</code> and undirected device-linkage edges <code>links</code> <code>[u, v]</code>, return the number of disjoint user identity clusters.',
    constraints: ['1 <= n <= 10^4', '0 <= links.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, links = [[0, 1], [1, 2], [3, 4]]', output: '2' },
      { title: 'Test Case 2', input: 'n = 4, links = []', output: '4' },
      { title: 'Test Case 3', input: 'n = 4, links = [[0, 1], [1, 2], [2, 3], [0, 3]]', output: '1' },
      { title: 'Test Case 4', input: 'n = 1, links = []', output: '1' }
    ],
    javaSolution: `public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static int countUserClusters(int n, int[][] links) {
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        int comps = n;
        for (int[] e : links) {
            int ra = find(p, e[0]), rb = find(p, e[1]);
            if (ra != rb) {
                p[ra] = rb;
                comps--;
            }
        }
        return comps;
    }
}`,
    pythonSolution: `def countUserClusters(n, links):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    comps = n
    for u, v in links:
        ru, rv = find(u), find(v)
        if ru != rv:
            p[ru] = rv
            comps -= 1
    return comps`
  },
  {
    number: 39,
    title: 'K-Way Telemetry Stream Merge',
    fnName: 'mergeKSortedStreams',
    difficulty: 'Medium',
    description: 'Given <code>streams</code>, an array of <code>k</code> individually sorted integer telemetry timestamp lists, merge all streams into a single ascending sorted array.',
    constraints: ['0 <= streams.length <= 500', 'Total elements <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'streams = [[1, 4, 5], [1, 3, 4], [2, 6]]', output: '[1, 1, 2, 3, 4, 4, 5, 6]' },
      { title: 'Test Case 2', input: 'streams = [[], [2, 5], []]', output: '[2, 5]' },
      { title: 'Test Case 3', input: 'streams = []', output: '[]' },
      { title: 'Test Case 4', input: 'streams = [[10], [5], [8]]', output: '[5, 8, 10]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] mergeKSortedStreams(int[][] streams) {
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        int total = 0;
        for (int i = 0; i < streams.length; i++) {
            total += streams[i].length;
            if (streams[i].length > 0) pq.offer(new int[]{streams[i][0], i, 0});
        }
        int[] res = new int[total];
        int k = 0;
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            res[k++] = cur[0];
            int si = cur[1], idx = cur[2] + 1;
            if (idx < streams[si].length) pq.offer(new int[]{streams[si][idx], si, idx});
        }
        return res;
    }
}`,
    pythonSolution: `import heapq
def mergeKSortedStreams(streams):
    pq = []
    for i, s in enumerate(streams):
        if s:
            heapq.heappush(pq, (s[0], i, 0))
    res = []
    while pq:
        val, si, idx = heapq.heappop(pq)
        res.append(val)
        if idx + 1 < len(streams[si]):
            heapq.heappush(pq, (streams[si][idx + 1], si, idx + 1))
    return res`
  },
  {
    number: 40,
    title: 'Metric Prefix Trie Counter',
    fnName: 'countMatchingPrefixes',
    difficulty: 'Medium',
    description: 'Given registered metric identifiers <code>metricNames</code> and prefix queries <code>queries</code>, return an integer array where each element is the number of metric names starting with the corresponding query prefix.',
    constraints: ['1 <= metricNames.length, queries.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'metricNames = ["rev_us", "rev_eu", "rev_apac", "ret_us"], queries = ["rev_", "ret", "churn"]', output: '[3, 1, 0]' },
      { title: 'Test Case 2', input: 'metricNames = ["kpi", "kpi_a", "kpi_b"], queries = ["kpi"]', output: '[3]' },
      { title: 'Test Case 3', input: 'metricNames = ["abc"], queries = ["abcd", "a"]', output: '[0, 1]' },
      { title: 'Test Case 4', input: 'metricNames = ["x", "xy", "xyz"], queries = ["x", "xy", "xyz"]', output: '[3, 2, 1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static class Node {
        Map<Character, Node> ch = new HashMap<>();
        int count = 0;
    }
    public static int[] countMatchingPrefixes(String[] metricNames, String[] queries) {
        Node root = new Node();
        for (String name : metricNames) {
            Node cur = root;
            for (int i = 0; i < name.length(); i++) {
                cur = cur.ch.computeIfAbsent(name.charAt(i), k -> new Node());
                cur.count++;
            }
        }
        int[] res = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            Node cur = root;
            for (int j = 0; j < queries[i].length() && cur != null; j++) {
                cur = cur.ch.get(queries[i].charAt(j));
            }
            res[i] = cur == null ? 0 : cur.count;
        }
        return res;
    }
}`,
    pythonSolution: `def countMatchingPrefixes(metricNames, queries):
    root = {}
    for name in metricNames:
        cur = root
        for c in name:
            if c not in cur:
                cur[c] = [0, {}]
            cur[c][0] += 1
            cur = cur[c][1]
    res = []
    for q in queries:
        cur = root
        cnt = 0
        for c in q:
            if c not in cur:
                cnt = 0
                break
            cnt = cur[c][0]
            cur = cur[c][1]
        res.append(cnt)
    return res`
  },
  {
    number: 41,
    title: 'Non-Adjacent Churn Intervention Gain',
    fnName: 'maxRetentionGain',
    difficulty: 'Medium',
    description: 'Ordered customer cohorts yield retention value <code>gains[i]</code> when targeted, but policy forbids intervening on two adjacent cohorts. Return the maximum total retention gain.',
    constraints: ['1 <= gains.length <= 10^5', '0 <= gains[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'gains = [2, 7, 9, 3, 1]', output: '12' },
      { title: 'Test Case 2', input: 'gains = [1, 2, 3, 1]', output: '4' },
      { title: 'Test Case 3', input: 'gains = [10]', output: '10' },
      { title: 'Test Case 4', input: 'gains = [5, 1, 1, 5]', output: '10' }
    ],
    javaSolution: `public class Solution {
    public static long maxRetentionGain(int[] gains) {
        long prev2 = 0, prev1 = 0;
        for (int g : gains) {
            long cur = Math.max(prev1, prev2 + g);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}`,
    pythonSolution: `def maxRetentionGain(gains):
    prev2 = prev1 = 0
    for g in gains:
        prev2, prev1 = prev1, max(prev1, prev2 + g)
    return prev1`
  },
  {
    number: 42,
    title: 'Cheapest Telemetry Data Route',
    fnName: 'cheapestDataRoute',
    difficulty: 'Medium',
    description: 'Given <code>n</code> analytics nodes (<code>0..n-1</code>), directed weighted links <code>edges</code> <code>[u, v, cost]</code> (non-negative weights), source <code>src</code>, and destination <code>dst</code>, return the minimum transfer cost from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 10^4', '0 <= edges.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1]], src = 0, dst = 3', output: '4' },
      { title: 'Test Case 2', input: 'n = 3, edges = [[0, 1, 5]], src = 0, dst = 2', output: '-1' },
      { title: 'Test Case 3', input: 'n = 3, edges = [[0, 1, 2], [1, 2, 3]], src = 0, dst = 0', output: '0' },
      { title: 'Test Case 4', input: 'n = 4, edges = [[0, 1, 10], [0, 2, 3], [2, 3, 2], [3, 1, 1]], src = 0, dst = 1', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long cheapestDataRoute(int n, int[][] edges, int src, int dst) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});
        long[] dist = new long[n];
        Arrays.fill(dist, Long.MAX_VALUE);
        dist[src] = 0;
        PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        pq.offer(new long[]{0, src});
        while (!pq.isEmpty()) {
            long[] cur = pq.poll();
            long d = cur[0];
            int u = (int) cur[1];
            if (d > dist[u]) continue;
            if (u == dst) return d;
            for (int[] nx : adj.get(u)) {
                if (d + nx[1] < dist[nx[0]]) {
                    dist[nx[0]] = d + nx[1];
                    pq.offer(new long[]{dist[nx[0]], nx[0]});
                }
            }
        }
        return -1;
    }
}`,
    pythonSolution: `import heapq
def cheapestDataRoute(n, edges, src, dst):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
    dist = [float('inf')] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        if u == dst:
            return d
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return -1`
  },
  {
    number: 43,
    title: 'Budgeted Experiment Portfolio Selection',
    fnName: 'maxExperimentImpact',
    difficulty: 'Medium',
    description: 'Each candidate experiment <code>i</code> costs <code>costs[i]</code> compute credits and yields expected business impact <code>impacts[i]</code>. Given total compute <code>budget</code>, return the maximum total impact achievable by selecting a subset of experiments.',
    constraints: ['1 <= costs.length == impacts.length <= 200', '0 <= budget <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'costs = [2, 3, 4, 5], impacts = [3, 4, 5, 8], budget = 5', output: '8' },
      { title: 'Test Case 2', input: 'costs = [1, 2, 3], impacts = [6, 10, 12], budget = 5', output: '22' },
      { title: 'Test Case 3', input: 'costs = [10], impacts = [50], budget = 5', output: '0' },
      { title: 'Test Case 4', input: 'costs = [3, 4, 2], impacts = [7, 8, 5], budget = 6', output: '13' }
    ],
    javaSolution: `public class Solution {
    public static int maxExperimentImpact(int[] costs, int[] impacts, int budget) {
        int[] dp = new int[budget + 1];
        for (int i = 0; i < costs.length; i++) {
            for (int b = budget; b >= costs[i]; b--) {
                dp[b] = Math.max(dp[b], dp[b - costs[i]] + impacts[i]);
            }
        }
        return dp[budget];
    }
}`,
    pythonSolution: `def maxExperimentImpact(costs, impacts, budget):
    dp = [0] * (budget + 1)
    for c, val in zip(costs, impacts):
        for b in range(budget, c - 1, -1):
            if dp[b - c] + val > dp[b]:
                dp[b] = dp[b - c] + val
    return dp[budget]`
  },
  {
    number: 44,
    title: 'User Journey Edit Distance',
    fnName: 'minFunnelEditDistance',
    difficulty: 'Hard',
    description: 'Given two encoded user journey strings <code>journeyA</code> and <code>journeyB</code>, return the minimum number of single-event insertions, deletions, or substitutions required to transform <code>journeyA</code> into <code>journeyB</code>.',
    constraints: ['0 <= journeyA.length, journeyB.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'journeyA = "horse", journeyB = "ros"', output: '3' },
      { title: 'Test Case 2', input: 'journeyA = "intention", journeyB = "execution"', output: '5' },
      { title: 'Test Case 3', input: 'journeyA = "abc", journeyB = "abc"', output: '0' },
      { title: 'Test Case 4', input: 'journeyA = "", journeyB = "click"', output: '5' }
    ],
    javaSolution: `public class Solution {
    public static int minFunnelEditDistance(String journeyA, String journeyB) {
        int m = journeyA.length(), n = journeyB.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (journeyA.charAt(i - 1) == journeyB.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
                }
            }
        }
        return dp[m][n];
    }
}`,
    pythonSolution: `def minFunnelEditDistance(journeyA, journeyB):
    m, n = len(journeyA), len(journeyB)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        new_dp = [i] + [0] * n
        for j in range(1, n + 1):
            if journeyA[i - 1] == journeyB[j - 1]:
                new_dp[j] = dp[j - 1]
            else:
                new_dp[j] = 1 + min(dp[j - 1], dp[j], new_dp[j - 1])
        dp = new_dp
    return dp[n]`
  },
  {
    number: 45,
    title: 'Streaming Telemetry Floor Median',
    fnName: 'runningMedianFloor',
    difficulty: 'Hard',
    description: 'Given a stream of integers <code>stream</code>, after reading each element return the current median rounded down via integer division (for an even prefix length, take <code>(lowerMid + upperMid) // 2</code> using floor division).',
    constraints: ['1 <= stream.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'stream = [5, 15, 1, 3]', output: '[5, 10, 5, 4]' },
      { title: 'Test Case 2', input: 'stream = [2, 2, 2]', output: '[2, 2, 2]' },
      { title: 'Test Case 3', input: 'stream = [10, 20, 30, 40]', output: '[10, 15, 20, 25]' },
      { title: 'Test Case 4', input: 'stream = [1, 4]', output: '[1, 2]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] runningMedianFloor(int[] stream) {
        PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> hi = new PriorityQueue<>();
        int[] res = new int[stream.length];
        for (int i = 0; i < stream.length; i++) {
            lo.offer(stream[i]);
            hi.offer(lo.poll());
            if (hi.size() > lo.size()) lo.offer(hi.poll());
            if (lo.size() > hi.size()) res[i] = lo.peek();
            else res[i] = Math.floorDiv(lo.peek() + hi.peek(), 2);
        }
        return res;
    }
}`,
    pythonSolution: `import heapq
def runningMedianFloor(stream):
    lo, hi = [], []
    res = []
    for x in stream:
        heapq.heappush(lo, -x)
        heapq.heappush(hi, -heapq.heappop(lo))
        if len(hi) > len(lo):
            heapq.heappush(lo, -heapq.heappop(hi))
        if len(lo) > len(hi):
            res.append(-lo[0])
        else:
            res.append((-lo[0] + hi[0]) // 2)
    return res`
  },
  {
    number: 46,
    title: 'Longest Increasing KPI Trend',
    fnName: 'lengthOfLongestKpiTrend',
    difficulty: 'Medium',
    description: 'Given a daily KPI sequence <code>kpis</code>, return the length of the longest strictly increasing subsequence (not necessarily contiguous).',
    constraints: ['1 <= kpis.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'kpis = [10, 9, 2, 5, 3, 7, 101, 18]', output: '4' },
      { title: 'Test Case 2', input: 'kpis = [0, 1, 0, 3, 2, 3]', output: '4' },
      { title: 'Test Case 3', input: 'kpis = [7, 7, 7, 7]', output: '1' },
      { title: 'Test Case 4', input: 'kpis = [1, 2, 3, 4, 5]', output: '5' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int lengthOfLongestKpiTrend(int[] kpis) {
        int[] tails = new int[kpis.length];
        int size = 0;
        for (int x : kpis) {
            int l = 0, r = size;
            while (l < r) {
                int m = (l + r) >>> 1;
                if (tails[m] < x) l = m + 1;
                else r = m;
            }
            tails[l] = x;
            if (l == size) size++;
        }
        return size;
    }
}`,
    pythonSolution: `from bisect import bisect_left
def lengthOfLongestKpiTrend(kpis):
    tails = []
    for x in kpis:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`
  },
  {
    number: 47,
    title: 'Causal Influence Longest DAG Chain',
    fnName: 'longestCausalChain',
    difficulty: 'Hard',
    description: 'In a causal factor DAG of <code>n</code> factors (<code>0..n-1</code>) with directed edges <code>edges</code> <code>[u, v]</code>, return the maximum number of edges along any directed path.',
    constraints: ['1 <= n <= 5 * 10^4', '0 <= edges.length <= 10^5', 'Graph is a DAG'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1], [1, 2], [0, 3], [3, 2]]', output: '2' },
      { title: 'Test Case 2', input: 'n = 5, edges = [[0, 1], [1, 2], [2, 3], [3, 4]]', output: '4' },
      { title: 'Test Case 3', input: 'n = 3, edges = []', output: '0' },
      { title: 'Test Case 4', input: 'n = 6, edges = [[0, 2], [2, 4], [1, 2], [4, 5], [0, 5]]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestCausalChain(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            indeg[e[1]]++;
        }
        Deque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.offer(i);
        int[] dp = new int[n];
        int best = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                dp[v] = Math.max(dp[v], dp[u] + 1);
                best = Math.max(best, dp[v]);
                if (--indeg[v] == 0) q.offer(v);
            }
        }
        return best;
    }
}`,
    pythonSolution: `from collections import deque
def longestCausalChain(n, edges):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    dp = [0] * n
    best = 0
    while q:
        u = q.popleft()
        for v in adj[u]:
            if dp[u] + 1 > dp[v]:
                dp[v] = dp[u] + 1
                if dp[v] > best:
                    best = dp[v]
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return best`
  },
  {
    number: 48,
    title: 'Minimum Spanning Telemetry Network',
    fnName: 'minPipelineCost',
    difficulty: 'Hard',
    description: 'Given <code>n</code> data warehouse hubs (<code>0..n-1</code>) and undirected weighted fiber links <code>links</code> <code>[u, v, cost]</code>, return the minimum total cost to connect all hubs, or <code>-1</code> if they cannot all be connected.',
    constraints: ['1 <= n <= 10^4', '0 <= links.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, links = [[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]]', output: '19' },
      { title: 'Test Case 2', input: 'n = 3, links = [[0, 1, 5]]', output: '-1' },
      { title: 'Test Case 3', input: 'n = 1, links = []', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, links = [[0, 1, 2], [1, 2, 3], [0, 2, 4]]', output: '5' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static long minPipelineCost(int n, int[][] links) {
        Arrays.sort(links, Comparator.comparingInt(a -> a[2]));
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        long total = 0;
        int used = 0;
        for (int[] e : links) {
            int ru = find(p, e[0]), rv = find(p, e[1]);
            if (ru != rv) {
                p[ru] = rv;
                total += e[2];
                used++;
            }
        }
        return used == n - 1 ? total : -1;
    }
}`,
    pythonSolution: `def minPipelineCost(n, links):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    total = used = 0
    for u, v, w in sorted(links, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru != rv:
            p[ru] = rv
            total += w
            used += 1
    return total if used == n - 1 else -1`
  },
  {
    number: 49,
    title: 'Telemetry Tag Dictionary Segmentation',
    fnName: 'canSegmentTelemetryTag',
    difficulty: 'Medium',
    description: 'Given a concatenated analytics event tag <code>tag</code> and a dictionary of valid tokens <code>vocab</code>, return <code>true</code> if <code>tag</code> can be partitioned into a sequence of one or more dictionary tokens (tokens may be reused).',
    constraints: ['1 <= tag.length <= 500', '1 <= vocab.length <= 1000'],
    testCases: [
      { title: 'Test Case 1', input: 'tag = "cohortretention", vocab = ["cohort", "retention"]', output: 'true' },
      { title: 'Test Case 2', input: 'tag = "abtestab", vocab = ["ab", "test"]', output: 'true' },
      { title: 'Test Case 3', input: 'tag = "churnalert", vocab = ["churn", "al"]', output: 'false' },
      { title: 'Test Case 4', input: 'tag = "kpi", vocab = ["kpi"]', output: 'true' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean canSegmentTelemetryTag(String tag, String[] vocab) {
        Set<String> set = new HashSet<>(Arrays.asList(vocab));
        int n = tag.length();
        boolean[] dp = new boolean[n + 1];
        dp[0] = true;
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) {
                if (dp[j] && set.contains(tag.substring(j, i))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[n];
    }
}`,
    pythonSolution: `def canSegmentTelemetryTag(tag, vocab):
    words = set(vocab)
    n = len(tag)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and tag[j:i] in words:
                dp[i] = True
                break
    return dp[n]`
  },
  {
    number: 50,
    title: 'Critical Telemetry Bridge Detection',
    fnName: 'countCriticalLinks',
    difficulty: 'Hard',
    description: 'Given <code>n</code> analytics microservices (<code>0..n-1</code>) connected by undirected links <code>connections</code> <code>[u, v]</code>, count how many links are critical bridges whose single failure increases the number of disconnected components.',
    constraints: ['2 <= n <= 5 * 10^4', '1 <= connections.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, connections = [[0, 1], [1, 2], [2, 0], [1, 3]]', output: '1' },
      { title: 'Test Case 2', input: 'n = 4, connections = [[0, 1], [1, 2], [2, 3]]', output: '3' },
      { title: 'Test Case 3', input: 'n = 3, connections = [[0, 1], [1, 2], [0, 2]]', output: '0' },
      { title: 'Test Case 4', input: 'n = 5, connections = [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4]]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int timer;
    private static int bridges;
    private static void dfs(int u, int p, List<List<Integer>> adj, int[] tin, int[] low) {
        tin[u] = low[u] = ++timer;
        for (int v : adj.get(u)) {
            if (v == p) continue;
            if (tin[v] != 0) {
                low[u] = Math.min(low[u], tin[v]);
            } else {
                dfs(v, u, adj, tin, low);
                low[u] = Math.min(low[u], low[v]);
                if (low[v] > tin[u]) bridges++;
            }
        }
    }
    public static int countCriticalLinks(int n, int[][] connections) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : connections) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        int[] tin = new int[n], low = new int[n];
        timer = 0;
        bridges = 0;
        for (int i = 0; i < n; i++) {
            if (tin[i] == 0) dfs(i, -1, adj, tin, low);
        }
        return bridges;
    }
}`,
    pythonSolution: `import sys
def countCriticalLinks(n, connections):
    sys.setrecursionlimit(max(sys.getrecursionlimit(), n + 500))
    adj = [[] for _ in range(n)]
    for u, v in connections:
        adj[u].append(v)
        adj[v].append(u)
    tin = [0] * n
    low = [0] * n
    timer = [0]
    bridges = [0]
    def dfs(u, p):
        timer[0] += 1
        tin[u] = low[u] = timer[0]
        for v in adj[u]:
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
  }
];
