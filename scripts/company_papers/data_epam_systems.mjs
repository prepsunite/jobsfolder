export const EPAM_SYSTEMS_QUESTIONS = [
  {
    number: 1,
    title: 'Telemetry Event Counter Delta',
    fnName: 'computeThroughputGain',
    difficulty: 'Easy',
    description: 'In an EPAM microservices telemetry stream, <code>rps</code> records requests-per-second at consecutive intervals. Return the maximum positive throughput gain <code>rps[j] - rps[i]</code> with <code>i &lt; j</code>, or <code>0</code> if throughput never increases.',
    constraints: ['1 <= rps.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'rps = [7, 1, 5, 3, 6, 4]', output: '5' },
      { title: 'Test Case 2', input: 'rps = [7, 6, 4, 3, 1]', output: '0' },
      { title: 'Test Case 3', input: 'rps = [2, 10]', output: '8' },
      { title: 'Test Case 4', input: 'rps = [5]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int computeThroughputGain(int[] rps) {
        int minSoFar = rps[0], best = 0;
        for (int i = 1; i < rps.length; i++) {
            best = Math.max(best, rps[i] - minSoFar);
            minSoFar = Math.min(minSoFar, rps[i]);
        }
        return best;
    }
}`,
    pythonSolution: `def computeThroughputGain(rps):
    min_so_far = rps[0]
    best = 0
    for x in rps[1:]:
        if x - min_so_far > best:
            best = x - min_so_far
        if x < min_so_far:
            min_so_far = x
    return best`
  },
  {
    number: 2,
    title: 'Trace ID Hex Bitmask Check',
    fnName: 'hasAllRequiredFlags',
    difficulty: 'Easy',
    description: 'Given a feature-flag bitmask <code>mask</code> and a required capability bitmask <code>requiredMask</code>, return <code>true</code> if every bit set in <code>requiredMask</code> is also set in <code>mask</code>, else <code>false</code>.',
    constraints: ['0 <= mask, requiredMask <= 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'mask = 13, requiredMask = 5', output: 'true' },
      { title: 'Test Case 2', input: 'mask = 10, requiredMask = 6', output: 'false' },
      { title: 'Test Case 3', input: 'mask = 0, requiredMask = 0', output: 'true' },
      { title: 'Test Case 4', input: 'mask = 7, requiredMask = 8', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean hasAllRequiredFlags(int mask, int requiredMask) {
        return (mask & requiredMask) == requiredMask;
    }
}`,
    pythonSolution: `def hasAllRequiredFlags(mask, requiredMask):
    return (mask & requiredMask) == requiredMask`
  },
  {
    number: 3,
    title: 'Kafka Partition Offset Gap',
    fnName: 'findMissingOffsets',
    difficulty: 'Easy',
    description: 'Given a strictly increasing array of received Kafka offsets <code>offsets</code> within inclusive bounds <code>[low, high]</code>, return a list of missing inclusive ranges <code>[start, end]</code>.',
    constraints: ['0 <= offsets.length <= 10^4', 'low <= high'],
    testCases: [
      { title: 'Test Case 1', input: 'offsets = [0, 1, 3, 50, 75], low = 0, high = 99', output: '[[2, 2], [4, 49], [51, 74], [76, 99]]' },
      { title: 'Test Case 2', input: 'offsets = [], low = 1, high = 5', output: '[[1, 5]]' },
      { title: 'Test Case 3', input: 'offsets = [1, 2, 3], low = 1, high = 3', output: '[]' },
      { title: 'Test Case 4', input: 'offsets = [5], low = 1, high = 10', output: '[[1, 4], [6, 10]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<int[]> findMissingOffsets(int[] offsets, int low, int high) {
        List<int[]> res = new ArrayList<>();
        int next = low;
        for (int x : offsets) {
            if (x > next) res.add(new int[]{next, x - 1});
            next = x + 1;
        }
        if (next <= high) res.add(new int[]{next, high});
        return res;
    }
}`,
    pythonSolution: `def findMissingOffsets(offsets, low, high):
    res = []
    nxt = low
    for x in offsets:
        if x > nxt:
            res.append([nxt, x - 1])
        nxt = x + 1
    if nxt <= high:
        res.append([nxt, high])
    return res`
  },
  {
    number: 4,
    title: 'Microservice Endpoint Slugify',
    fnName: 'formatServiceSlug',
    difficulty: 'Easy',
    description: 'Normalize a raw microservice name <code>name</code> containing letters, digits, spaces, and underscores into a lowercase URL slug: replace spaces/underscores with single hyphens, collapse consecutive hyphens, and trim leading/trailing hyphens.',
    constraints: ['1 <= name.length <= 10^4', 'Contains at least 1 alphanumeric character'],
    testCases: [
      { title: 'Test Case 1', input: 'name = "  Auth_Service  API "', output: 'auth-service-api' },
      { title: 'Test Case 2', input: 'name = "Order__Ingest_v2"', output: 'order-ingest-v2' },
      { title: 'Test Case 3', input: 'name = "Gateway"', output: 'gateway' },
      { title: 'Test Case 4', input: 'name = "___billing _ worker___"', output: 'billing-worker' }
    ],
    javaSolution: `public class Solution {
    public static String formatServiceSlug(String name) {
        StringBuilder sb = new StringBuilder();
        boolean prevDash = true;
        for (int i = 0; i < name.length(); i++) {
            char c = name.charAt(i);
            if (c == ' ' || c == '_' || c == '-') {
                if (!prevDash) {
                    sb.append('-');
                    prevDash = true;
                }
            } else {
                sb.append(Character.toLowerCase(c));
                prevDash = false;
            }
        }
        int len = sb.length();
        if (len > 0 && sb.charAt(len - 1) == '-') sb.setLength(len - 1);
        return sb.toString();
    }
}`,
    pythonSolution: `def formatServiceSlug(name):
    tokens = name.replace('_', ' ').replace('-', ' ').split()
    return '-'.join(t.lower() for t in tokens)`
  },
  {
    number: 5,
    title: 'Health Check Majority Quorum',
    fnName: 'reachedHealthQuorum',
    difficulty: 'Easy',
    description: 'Given an array of cluster node status codes <code>statuses</code> and an expected code <code>expected</code>, return <code>true</code> if <code>expected</code> appears strictly more than <code>floor(n / 2)</code> times, else <code>false</code>.',
    constraints: ['1 <= statuses.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'statuses = [200, 200, 503, 200], expected = 200', output: 'true' },
      { title: 'Test Case 2', input: 'statuses = [200, 500, 200, 500], expected = 200', output: 'false' },
      { title: 'Test Case 3', input: 'statuses = [200], expected = 200', output: 'true' },
      { title: 'Test Case 4', input: 'statuses = [404, 500, 503], expected = 200', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean reachedHealthQuorum(int[] statuses, int expected) {
        int cnt = 0;
        for (int s : statuses) if (s == expected) cnt++;
        return cnt > statuses.length / 2;
    }
}`,
    pythonSolution: `def reachedHealthQuorum(statuses, expected):
    return statuses.count(expected) > len(statuses) // 2`
  },
  {
    number: 6,
    title: 'Event Schema Field Overlap',
    fnName: 'extraSchemaFields',
    difficulty: 'Easy',
    description: 'Given two lists of event schema field names <code>oldFields</code> and <code>newFields</code>, return a sorted list of distinct field names present in <code>newFields</code> that were not in <code>oldFields</code>.',
    constraints: ['0 <= oldFields.length, newFields.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'oldFields = ["id", "ts"], newFields = ["ts", "user", "id", "region"]', output: '["region", "user"]' },
      { title: 'Test Case 2', input: 'oldFields = ["a", "b"], newFields = ["a", "b"]', output: '[]' },
      { title: 'Test Case 3', input: 'oldFields = [], newFields = ["trace", "span", "trace"]', output: '["span", "trace"]' },
      { title: 'Test Case 4', input: 'oldFields = ["x"], newFields = ["y", "z"]', output: '["y", "z"]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<String> extraSchemaFields(String[] oldFields, String[] newFields) {
        Set<String> oldSet = new HashSet<>(Arrays.asList(oldFields));
        Set<String> added = new TreeSet<>();
        for (String f : newFields) {
            if (!oldSet.contains(f)) added.add(f);
        }
        return new ArrayList<>(added);
    }
}`,
    pythonSolution: `def extraSchemaFields(oldFields, newFields):
    return sorted(set(newFields) - set(oldFields))`
  },
  {
    number: 7,
    title: 'Log Line Token Frequency',
    fnName: 'mostFrequentEndpoint',
    difficulty: 'Easy',
    description: 'Given a non-empty list of API endpoint strings <code>endpoints</code>, return the endpoint called most frequently. Break ties by choosing the lexicographically smallest endpoint.',
    constraints: ['1 <= endpoints.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'endpoints = ["/auth", "/orders", "/auth", "/pay", "/orders"]', output: '/auth' },
      { title: 'Test Case 2', input: 'endpoints = ["/v1/ping", "/v1/ping", "/v1/health"]', output: '/v1/ping' },
      { title: 'Test Case 3', input: 'endpoints = ["/z", "/a", "/m"]', output: '/a' },
      { title: 'Test Case 4', input: 'endpoints = ["/metrics"]', output: '/metrics' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String mostFrequentEndpoint(String[] endpoints) {
        Map<String, Integer> freq = new HashMap<>();
        for (String ep : endpoints) freq.put(ep, freq.getOrDefault(ep, 0) + 1);
        String best = "";
        int bestCnt = -1;
        for (Map.Entry<String, Integer> e : freq.entrySet()) {
            int c = e.getValue();
            if (c > bestCnt || (c == bestCnt && e.getKey().compareTo(best) < 0)) {
                bestCnt = c;
                best = e.getKey();
            }
        }
        return best;
    }
}`,
    pythonSolution: `from collections import Counter
def mostFrequentEndpoint(endpoints):
    freq = Counter(endpoints)
    return min(freq.keys(), key=lambda k: (-freq[k], k))`
  },
  {
    number: 8,
    title: 'Consistent Hashing Ring Step',
    fnName: 'nextRingNode',
    difficulty: 'Easy',
    description: 'Given a strictly increasing sorted array of hash-ring node positions <code>nodes</code> and a request hash position <code>keyPos</code>, return the smallest node position greater than or equal to <code>keyPos</code>, wrapping around to <code>nodes[0]</code> if <code>keyPos &gt; nodes[n - 1]</code>.',
    constraints: ['1 <= nodes.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'nodes = [10, 80, 200, 310], keyPos = 150', output: '200' },
      { title: 'Test Case 2', input: 'nodes = [10, 80, 200, 310], keyPos = 350', output: '10' },
      { title: 'Test Case 3', input: 'nodes = [10, 80, 200, 310], keyPos = 80', output: '80' },
      { title: 'Test Case 4', input: 'nodes = [45], keyPos = 100', output: '45' }
    ],
    javaSolution: `public class Solution {
    public static int nextRingNode(int[] nodes, int keyPos) {
        int l = 0, r = nodes.length;
        while (l < r) {
            int m = l + (r - l) / 2;
            if (nodes[m] >= keyPos) r = m;
            else l = m + 1;
        }
        return l < nodes.length ? nodes[l] : nodes[0];
    }
}`,
    pythonSolution: `import bisect
def nextRingNode(nodes, keyPos):
    idx = bisect.bisect_left(nodes, keyPos)
    return nodes[idx] if idx < len(nodes) else nodes[0]`
  },
  {
    number: 9,
    title: 'Circuit Breaker Failure Streak',
    fnName: 'tripCircuitIndex',
    difficulty: 'Easy',
    description: 'Given a binary array <code>results</code> (<code>1</code> = failed call, <code>0</code> = success) and threshold <code>k</code>, return the 0-based index at which <code>k</code> consecutive failures first occur, or <code>-1</code> if the circuit breaker never trips.',
    constraints: ['1 <= results.length <= 10^5', '1 <= k <= results.length'],
    testCases: [
      { title: 'Test Case 1', input: 'results = [1, 0, 1, 1, 1, 0], k = 3', output: '4' },
      { title: 'Test Case 2', input: 'results = [1, 1, 0, 1, 1], k = 3', output: '-1' },
      { title: 'Test Case 3', input: 'results = [0, 0, 1], k = 1', output: '2' },
      { title: 'Test Case 4', input: 'results = [1, 1, 1, 1], k = 2', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int tripCircuitIndex(int[] results, int k) {
        int streak = 0;
        for (int i = 0; i < results.length; i++) {
            streak = (results[i] == 1) ? streak + 1 : 0;
            if (streak >= k) return i;
        }
        return -1;
    }
}`,
    pythonSolution: `def tripCircuitIndex(results, k):
    streak = 0
    for i, r in enumerate(results):
        streak = streak + 1 if r == 1 else 0
        if streak >= k:
            return i
    return -1`
  },
  {
    number: 10,
    title: 'Payload Compression ZigZag',
    fnName: 'zigzagEncode',
    difficulty: 'Easy',
    description: 'In protobuf event serialization, ZigZag encoding maps signed integers to unsigned non-negative integers: <code>0 -&gt; 0, -1 -&gt; 1, 1 -&gt; 2, -2 -&gt; 3, 2 -&gt; 4, ...</code> (<code>2 * n</code> if <code>n &gt;= 0</code>, else <code>-2 * n - 1</code>). Given signed integer <code>n</code>, return its ZigZag encoded value.',
    constraints: ['-10^9 <= n <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 0', output: '0' },
      { title: 'Test Case 2', input: 'n = -1', output: '1' },
      { title: 'Test Case 3', input: 'n = 5', output: '10' },
      { title: 'Test Case 4', input: 'n = -100', output: '199' }
    ],
    javaSolution: `public class Solution {
    public static long zigzagEncode(long n) {
        return n >= 0 ? 2L * n : -2L * n - 1L;
    }
}`,
    pythonSolution: `def zigzagEncode(n):
    return 2 * n if n >= 0 else -2 * n - 1`
  },
  {
    number: 11,
    title: 'Microservice Latency Product Except Self',
    fnName: 'productExceptSelfLatency',
    difficulty: 'Medium',
    description: 'Given an integer array <code>nums</code>, return an array <code>res</code> where <code>res[i]</code> equals the product of all elements of <code>nums</code> except <code>nums[i]</code>, computed in <code>O(n)</code> time without using division.',
    constraints: ['2 <= nums.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [1, 2, 3, 4]', output: '[24, 12, 8, 6]' },
      { title: 'Test Case 2', input: 'nums = [-1, 1, 0, -3, 3]', output: '[0, 0, 9, 0, 0]' },
      { title: 'Test Case 3', input: 'nums = [2, 5]', output: '[5, 2]' },
      { title: 'Test Case 4', input: 'nums = [0, 0, 4]', output: '[0, 0, 0]' }
    ],
    javaSolution: `public class Solution {
    public static long[] productExceptSelfLatency(int[] nums) {
        int n = nums.length;
        long[] res = new long[n];
        long pref = 1;
        for (int i = 0; i < n; i++) {
            res[i] = pref;
            pref *= nums[i];
        }
        long suf = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= suf;
            suf *= nums[i];
        }
        return res;
    }
}`,
    pythonSolution: `def productExceptSelfLatency(nums):
    n = len(nums)
    res = [1] * n
    pref = 1
    for i in range(n):
        res[i] = pref
        pref *= nums[i]
    suf = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suf
        suf *= nums[i]
    return res`
  },
  {
    number: 12,
    title: 'Log Timestamp Group By Bucket',
    fnName: 'countEventsPerWindow',
    difficulty: 'Medium',
    description: 'Given a list of integer event timestamps <code>ts</code> (in seconds) and a positive bucket duration <code>bucketSec</code>, group each timestamp into bucket <code>(t // bucketSec) * bucketSec</code> and return a sorted list of <code>[bucketStart, count]</code> for non-empty buckets.',
    constraints: ['1 <= ts.length <= 10^5', '1 <= bucketSec <= 10^5', '0 <= ts[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'ts = [5, 12, 59, 60, 61, 125], bucketSec = 60', output: '[[0, 3], [60, 2], [120, 1]]' },
      { title: 'Test Case 2', input: 'ts = [10, 10, 20], bucketSec = 10', output: '[[10, 2], [20, 1]]' },
      { title: 'Test Case 3', input: 'ts = [0, 1, 2], bucketSec = 5', output: '[[0, 3]]' },
      { title: 'Test Case 4', input: 'ts = [100, 50, 0], bucketSec = 50', output: '[[0, 1], [50, 1], [100, 1]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<int[]> countEventsPerWindow(int[] ts, int bucketSec) {
        TreeMap<Integer, Integer> map = new TreeMap<>();
        for (int t : ts) {
            int b = (t / bucketSec) * bucketSec;
            map.put(b, map.getOrDefault(b, 0) + 1);
        }
        List<int[]> res = new ArrayList<>();
        for (Map.Entry<Integer, Integer> e : map.entrySet()) {
            res.add(new int[]{e.getKey(), e.getValue()});
        }
        return res;
    }
}`,
    pythonSolution: `from collections import Counter
def countEventsPerWindow(ts, bucketSec):
    counts = Counter((t // bucketSec) * bucketSec for t in ts)
    return [[b, counts[b]] for b in sorted(counts)]`
  },
  {
    number: 13,
    title: 'Distributed Trace Pair Difference',
    fnName: 'countPairsWithDiffK',
    difficulty: 'Medium',
    description: 'Given an integer array of trace latencies <code>latencies</code> and a non-negative integer <code>k</code>, return the number of unique value pairs <code>(a, b)</code> (<code>a &lt;= b</code>) present at distinct indices in <code>latencies</code> such that <code>b - a == k</code>.',
    constraints: ['1 <= latencies.length <= 10^5', '0 <= k <= 10^7'],
    testCases: [
      { title: 'Test Case 1', input: 'latencies = [3, 1, 4, 1, 5], k = 2', output: '2' },
      { title: 'Test Case 2', input: 'latencies = [1, 2, 3, 4, 5], k = 1', output: '4' },
      { title: 'Test Case 3', input: 'latencies = [1, 3, 1, 5, 4], k = 0', output: '1' },
      { title: 'Test Case 4', input: 'latencies = [10, 20], k = 5', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countPairsWithDiffK(int[] latencies, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : latencies) freq.put(x, freq.getOrDefault(x, 0) + 1);
        int ans = 0;
        for (int x : freq.keySet()) {
            if (k == 0) {
                if (freq.get(x) >= 2) ans++;
            } else if (freq.containsKey(x + k)) {
                ans++;
            }
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import Counter
def countPairsWithDiffK(latencies, k):
    freq = Counter(latencies)
    if k == 0:
        return sum(1 for c in freq.values() if c >= 2)
    return sum(1 for x in freq if x + k in freq)`
  },
  {
    number: 14,
    title: 'Subarray Event Rate Average',
    fnName: 'countSubarraysAboveAvg',
    difficulty: 'Medium',
    description: 'Given an integer array of event rates <code>rates</code>, window size <code>k</code>, and integer <code>threshold</code>, return the number of contiguous subarrays of length <code>k</code> whose average is greater than or equal to <code>threshold</code>.',
    constraints: ['1 <= k <= rates.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'rates = [2, 2, 2, 2, 5, 5, 5, 8], k = 3, threshold = 4', output: '3' },
      { title: 'Test Case 2', input: 'rates = [11, 13, 17, 23, 29, 31, 7, 5, 2, 3], k = 3, threshold = 5', output: '6' },
      { title: 'Test Case 3', input: 'rates = [1, 1, 1], k = 3, threshold = 2', output: '0' },
      { title: 'Test Case 4', input: 'rates = [10, 20, 30], k = 1, threshold = 20', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int countSubarraysAboveAvg(int[] rates, int k, int threshold) {
        long target = (long) k * threshold;
        long sum = 0;
        int cnt = 0;
        for (int i = 0; i < rates.length; i++) {
            sum += rates[i];
            if (i >= k) sum -= rates[i - k];
            if (i >= k - 1 && sum >= target) cnt++;
        }
        return cnt;
    }
}`,
    pythonSolution: `def countSubarraysAboveAvg(rates, k, threshold):
    target = k * threshold
    cur = cnt = 0
    for i, x in enumerate(rates):
        cur += x
        if i >= k:
            cur -= rates[i - k]
        if i >= k - 1 and cur >= target:
            cnt += 1
    return cnt`
  },
  {
    number: 15,
    title: 'Event Bus Bitwise Single Trio',
    fnName: 'findSingleNonTriplet',
    difficulty: 'Medium',
    description: 'In an event bus trace <code>ids</code>, every integer ID appears exactly three times except one unique ID that appears once. Find and return that single ID in <code>O(n)</code> time and <code>O(1)</code> extra space.',
    constraints: ['1 <= ids.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ids = [2, 2, 3, 2]', output: '3' },
      { title: 'Test Case 2', input: 'ids = [0, 1, 0, 1, 0, 1, 99]', output: '99' },
      { title: 'Test Case 3', input: 'ids = [-5, 4, 4, 4]', output: '-5' },
      { title: 'Test Case 4', input: 'ids = [100]', output: '100' }
    ],
    javaSolution: `public class Solution {
    public static int findSingleNonTriplet(int[] ids) {
        int ones = 0, twos = 0;
        for (int x : ids) {
            ones = (ones ^ x) & ~twos;
            twos = (twos ^ x) & ~ones;
        }
        return ones;
    }
}`,
    pythonSolution: `def findSingleNonTriplet(ids):
    ones = twos = 0
    for x in ids:
        ones = (ones ^ x) & ~twos
        twos = (twos ^ x) & ~ones
    return ones`
  },
  {
    number: 16,
    title: 'Kafka Lag Sliding Window',
    fnName: 'minSubarrayLenForDrop',
    difficulty: 'Medium',
    description: 'Given an array of positive partition lag counts <code>lags</code> and a threshold <code>target</code>, return the minimum length of a contiguous subarray whose sum is at least <code>target</code>, or <code>0</code> if none exists.',
    constraints: ['1 <= lags.length <= 10^5', '1 <= lags[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'lags = [2, 3, 1, 2, 4, 3], target = 7', output: '2' },
      { title: 'Test Case 2', input: 'lags = [1, 4, 4], target = 4', output: '1' },
      { title: 'Test Case 3', input: 'lags = [1, 1, 1, 1], target = 10', output: '0' },
      { title: 'Test Case 4', input: 'lags = [3, 5, 2, 8, 1], target = 10', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int minSubarrayLenForDrop(int[] lags, int target) {
        int l = 0, best = Integer.MAX_VALUE;
        long sum = 0;
        for (int r = 0; r < lags.length; r++) {
            sum += lags[r];
            while (sum >= target) {
                best = Math.min(best, r - l + 1);
                sum -= lags[l++];
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }
}`,
    pythonSolution: `def minSubarrayLenForDrop(lags, target):
    l = cur = 0
    best = float('inf')
    for r, x in enumerate(lags):
        cur += x
        while cur >= target:
            best = min(best, r - l + 1)
            cur -= lags[l]
            l += 1
    return 0 if best == float('inf') else best`
  },
  {
    number: 17,
    title: 'Telemetry Rate Limiter Window',
    fnName: 'maxRequestsInWindow',
    difficulty: 'Medium',
    description: 'Given a non-decreasing array of request timestamps <code>timestamps</code> and a window span <code>win</code>, return the maximum number of requests falling in any closed interval <code>[t, t + win]</code>.',
    constraints: ['1 <= timestamps.length <= 10^5', '0 <= win <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'timestamps = [1, 2, 4, 6, 7, 10], win = 3', output: '3' },
      { title: 'Test Case 2', input: 'timestamps = [1, 10, 20], win = 5', output: '1' },
      { title: 'Test Case 3', input: 'timestamps = [5, 5, 5, 5], win = 0', output: '4' },
      { title: 'Test Case 4', input: 'timestamps = [0, 2, 3, 5, 6, 8], win = 4', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int maxRequestsInWindow(int[] timestamps, int win) {
        int l = 0, best = 0;
        for (int r = 0; r < timestamps.length; r++) {
            while ((long) timestamps[r] - timestamps[l] > win) l++;
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def maxRequestsInWindow(timestamps, win):
    l = best = 0
    for r, t in enumerate(timestamps):
        while t - timestamps[l] > win:
            l += 1
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 18,
    title: 'Pod Autoscaler Two-Pointer Fit',
    fnName: 'countCompatiblePods',
    difficulty: 'Medium',
    description: 'Given an array of worker pod capacities <code>podCaps</code> and an array of microservice task loads <code>taskLoads</code>, each pod can host at most one task with <code>podCap &gt;= taskLoad</code>. Return the maximum number of tasks that can be scheduled.',
    constraints: ['1 <= podCaps.length, taskLoads.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'podCaps = [1, 2, 3], taskLoads = [1, 2]', output: '2' },
      { title: 'Test Case 2', input: 'podCaps = [1, 1], taskLoads = [1, 2, 3]', output: '1' },
      { title: 'Test Case 3', input: 'podCaps = [5, 10], taskLoads = [20, 30]', output: '0' },
      { title: 'Test Case 4', input: 'podCaps = [4, 8, 2], taskLoads = [3, 7, 1]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countCompatiblePods(int[] podCaps, int[] taskLoads) {
        Arrays.sort(podCaps);
        Arrays.sort(taskLoads);
        int i = 0, j = 0, count = 0;
        while (i < podCaps.length && j < taskLoads.length) {
            if (podCaps[i] >= taskLoads[j]) {
                count++;
                i++;
                j++;
            } else {
                i++;
            }
        }
        return count;
    }
}`,
    pythonSolution: `def countCompatiblePods(podCaps, taskLoads):
    pods = sorted(podCaps)
    tasks = sorted(taskLoads)
    i = j = count = 0
    while i < len(pods) and j < len(tasks):
        if pods[i] >= tasks[j]:
            count += 1
            i += 1
            j += 1
        else:
            i += 1
    return count`
  },
  {
    number: 19,
    title: 'Worker Partition Batch Rate',
    fnName: 'minWorkerThroughput',
    difficulty: 'Medium',
    description: 'An ingestion worker processes event batches of sizes <code>batches</code> sequentially, spending <code>ceil(b / speed)</code> hours on batch <code>b</code>. Given deadline <code>hours</code> (at least <code>batches.length</code>), return the minimum positive integer processing rate <code>speed</code> so all batches finish within <code>hours</code>.',
    constraints: ['1 <= batches.length <= 10^4', 'batches.length <= hours <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'batches = [3, 6, 7, 11], hours = 8', output: '4' },
      { title: 'Test Case 2', input: 'batches = [30, 11, 23, 4, 20], hours = 5', output: '30' },
      { title: 'Test Case 3', input: 'batches = [30, 11, 23, 4, 20], hours = 6', output: '23' },
      { title: 'Test Case 4', input: 'batches = [10], hours = 5', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int minWorkerThroughput(int[] batches, int hours) {
        int lo = 1, hi = 0;
        for (int b : batches) hi = Math.max(hi, b);
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            long spent = 0;
            for (int b : batches) spent += (b + mid - 1L) / mid;
            if (spent <= hours) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minWorkerThroughput(batches, hours):
    lo, hi = 1, max(batches)
    while lo < hi:
        mid = (lo + hi) // 2
        spent = sum((b + mid - 1) // mid for b in batches)
        if spent <= hours:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 20,
    title: 'Distributed Cache Minimum in Rotated',
    fnName: 'findMinInRotatedShard',
    difficulty: 'Medium',
    description: 'A sorted array of distinct cache shard IDs <code>shards</code> was rotated at some unknown pivot. Return the minimum shard ID in <code>O(log n)</code> time.',
    constraints: ['1 <= shards.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'shards = [3, 4, 5, 1, 2]', output: '1' },
      { title: 'Test Case 2', input: 'shards = [4, 5, 6, 7, 0, 1, 2]', output: '0' },
      { title: 'Test Case 3', input: 'shards = [11, 13, 15, 17]', output: '11' },
      { title: 'Test Case 4', input: 'shards = [2, 1]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int findMinInRotatedShard(int[] shards) {
        int l = 0, r = shards.length - 1;
        while (l < r) {
            int m = l + (r - l) / 2;
            if (shards[m] > shards[r]) l = m + 1;
            else r = m;
        }
        return shards[l];
    }
}`,
    pythonSolution: `def findMinInRotatedShard(shards):
    l, r = 0, len(shards) - 1
    while l < r:
        m = (l + r) // 2
        if shards[m] > shards[r]:
            l = m + 1
        else:
            r = m
    return shards[l]`
  },
  {
    number: 21,
    title: 'Pipeline Payload Pattern Decode',
    fnName: 'decodeCompressedPayload',
    difficulty: 'Medium',
    description: 'Given a compressed event payload template <code>s</code> where <code>k[sub]</code> repeats <code>sub</code> exactly <code>k</code> times (supporting nested brackets), return the fully expanded string.',
    constraints: ['1 <= s.length <= 100', 'k is a positive integer'],
    testCases: [
      { title: 'Test Case 1', input: 's = "3[a]2[bc]"', output: 'aaabcbc' },
      { title: 'Test Case 2', input: 's = "3[a2[c]]"', output: 'accaccacc' },
      { title: 'Test Case 3', input: 's = "2[abc]3[cd]ef"', output: 'abcabccdcdcdef' },
      { title: 'Test Case 4', input: 's = "epam"', output: 'epam' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String decodeCompressedPayload(String s) {
        Deque<Integer> countSt = new ArrayDeque<>();
        Deque<StringBuilder> strSt = new ArrayDeque<>();
        StringBuilder cur = new StringBuilder();
        int k = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isDigit(c)) {
                k = k * 10 + (c - '0');
            } else if (c == '[') {
                countSt.push(k);
                strSt.push(cur);
                cur = new StringBuilder();
                k = 0;
            } else if (c == ']') {
                int rep = countSt.pop();
                StringBuilder prev = strSt.pop();
                for (int j = 0; j < rep; j++) prev.append(cur);
                cur = prev;
            } else {
                cur.append(c);
            }
        }
        return cur.toString();
    }
}`,
    pythonSolution: `def decodeCompressedPayload(s):
    st = []
    cur = ''
    k = 0
    for c in s:
        if c.isdigit():
            k = k * 10 + int(c)
        elif c == '[':
            st.append((cur, k))
            cur, k = '', 0
        elif c == ']':
            prev, rep = st.pop()
            cur = prev + cur * rep
        else:
            cur += c
    return cur`
  },
  {
    number: 22,
    title: 'Service Call Stack Depth',
    fnName: 'computeExclusiveServiceTime',
    difficulty: 'Medium',
    description: 'Given <code>n</code> microservices <code>0..n-1</code> running on a single-threaded worker and chronologically ordered trace logs <code>logs</code> of form <code>"id:start:ts"</code> or <code>"id:end:ts"</code> (inclusive timestamps), return an array of exclusive execution time per service.',
    constraints: ['1 <= n <= 100', '2 <= logs.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 2, logs = ["0:start:0", "1:start:2", "1:end:5", "0:end:6"]', output: '[3, 4]' },
      { title: 'Test Case 2', input: 'n = 1, logs = ["0:start:0", "0:start:2", "0:end:5", "0:start:6", "0:end:6", "0:end:7"]', output: '[8]' },
      { title: 'Test Case 3', input: 'n = 2, logs = ["0:start:0", "0:start:2", "0:end:5", "1:start:6", "1:end:6", "0:end:7"]', output: '[7, 1]' },
      { title: 'Test Case 4', input: 'n = 3, logs = ["0:start:0", "1:start:1", "2:start:2", "2:end:3", "1:end:4", "0:end:5"]', output: '[2, 2, 2]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] computeExclusiveServiceTime(int n, String[] logs) {
        int[] res = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        int prev = 0;
        for (String log : logs) {
            String[] p = log.split(":");
            int id = Integer.parseInt(p[0]);
            String type = p[1];
            int ts = Integer.parseInt(p[2]);
            if (type.equals("start")) {
                if (!st.isEmpty()) res[st.peek()] += ts - prev;
                st.push(id);
                prev = ts;
            } else {
                res[st.pop()] += ts - prev + 1;
                prev = ts + 1;
            }
        }
        return res;
    }
}`,
    pythonSolution: `def computeExclusiveServiceTime(n, logs):
    res = [0] * n
    st = []
    prev = 0
    for log in logs:
        fid_s, typ, ts_s = log.split(':')
        fid, ts = int(fid_s), int(ts_s)
        if typ == 'start':
            if st:
                res[st[-1]] += ts - prev
            st.append(fid)
            prev = ts
        else:
            res[st.pop()] += ts - prev + 1
            prev = ts + 1
    return res`
  },
  {
    number: 23,
    title: 'Monotonic Queue Latency Cooldown',
    fnName: 'nextSmallerLatencyWait',
    difficulty: 'Medium',
    description: 'Given an array of periodic service latencies <code>latencies</code>, return an array where element <code>i</code> is the number of intervals to wait after <code>i</code> until a strictly smaller latency is observed, or <code>0</code> if none occurs.',
    constraints: ['1 <= latencies.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'latencies = [50, 40, 45, 30, 60]', output: '[1, 2, 1, 0, 0]' },
      { title: 'Test Case 2', input: 'latencies = [10, 20, 30]', output: '[0, 0, 0]' },
      { title: 'Test Case 3', input: 'latencies = [100, 90, 80, 70]', output: '[1, 1, 1, 0]' },
      { title: 'Test Case 4', input: 'latencies = [25]', output: '[0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] nextSmallerLatencyWait(int[] latencies) {
        int n = latencies.length;
        int[] ans = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && latencies[st.peek()] > latencies[i]) {
                int idx = st.pop();
                ans[idx] = i - idx;
            }
            st.push(i);
        }
        return ans;
    }
}`,
    pythonSolution: `def nextSmallerLatencyWait(latencies):
    ans = [0] * len(latencies)
    st = []
    for i, x in enumerate(latencies):
        while st and latencies[st[-1]] > x:
            idx = st.pop()
            ans[idx] = i - idx
        st.append(i)
    return ans`
  },
  {
    number: 24,
    title: 'Kubernetes Pod Scheduling Intervals',
    fnName: 'insertMaintenanceWindow',
    difficulty: 'Medium',
    description: 'Given a sorted list of non-overlapping closed intervals <code>windows</code> and a new interval <code>newWindow</code> <code>[start, end]</code>, insert <code>newWindow</code> and merge any overlapping intervals, returning the resulting sorted interval list.',
    constraints: ['0 <= windows.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'windows = [[1, 3], [6, 9]], newWindow = [2, 5]', output: '[[1, 5], [6, 9]]' },
      { title: 'Test Case 2', input: 'windows = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], newWindow = [4, 8]', output: '[[1, 2], [3, 10], [12, 16]]' },
      { title: 'Test Case 3', input: 'windows = [], newWindow = [5, 7]', output: '[[5, 7]]' },
      { title: 'Test Case 4', input: 'windows = [[1, 5]], newWindow = [6, 8]', output: '[[1, 5], [6, 8]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] insertMaintenanceWindow(int[][] windows, int[] newWindow) {
        List<int[]> res = new ArrayList<>();
        int i = 0, n = windows.length;
        int ns = newWindow[0], ne = newWindow[1];
        while (i < n && windows[i][1] < ns) res.add(windows[i++]);
        while (i < n && windows[i][0] <= ne) {
            ns = Math.min(ns, windows[i][0]);
            ne = Math.max(ne, windows[i][1]);
            i++;
        }
        res.add(new int[]{ns, ne});
        while (i < n) res.add(windows[i++]);
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def insertMaintenanceWindow(windows, newWindow):
    res = []
    i, n = 0, len(windows)
    ns, ne = newWindow
    while i < n and windows[i][1] < ns:
        res.append(windows[i])
        i += 1
    while i < n and windows[i][0] <= ne:
        ns = min(ns, windows[i][0])
        ne = max(ne, windows[i][1])
        i += 1
    res.append([ns, ne])
    while i < n:
        res.append(windows[i])
        i += 1
    return res`
  },
  {
    number: 25,
    title: 'Cluster Node Task Assignment',
    fnName: 'minClusterNodesNeeded',
    difficulty: 'Medium',
    description: 'Given a list of half-open compute task intervals <code>tasks</code> <code>[start, end)</code>, return the minimum number of worker nodes required so no two overlapping tasks share the same node.',
    constraints: ['1 <= tasks.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tasks = [[0, 30], [5, 10], [15, 20]]', output: '2' },
      { title: 'Test Case 2', input: 'tasks = [[1, 4], [4, 8], [8, 12]]', output: '1' },
      { title: 'Test Case 3', input: 'tasks = [[1, 5], [2, 6], [3, 7], [4, 8]]', output: '4' },
      { title: 'Test Case 4', input: 'tasks = [[10, 20]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minClusterNodesNeeded(int[][] tasks) {
        int n = tasks.length;
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) { s[i] = tasks[i][0]; e[i] = tasks[i][1]; }
        Arrays.sort(s);
        Arrays.sort(e);
        int cur = 0, best = 0, j = 0;
        for (int x : s) {
            while (j < n && e[j] <= x) { cur--; j++; }
            cur++;
            best = Math.max(best, cur);
        }
        return best;
    }
}`,
    pythonSolution: `def minClusterNodesNeeded(tasks):
    s = sorted(t[0] for t in tasks)
    e = sorted(t[1] for t in tasks)
    cur = best = j = 0
    for x in s:
        while j < len(e) and e[j] <= x:
            cur -= 1
            j += 1
        cur += 1
        if cur > best:
            best = cur
    return best`
  },
  {
    number: 26,
    title: 'Container Placement Jump Reach',
    fnName: 'minContainerHops',
    difficulty: 'Medium',
    description: 'Given a non-negative integer array <code>jumps</code> where <code>jumps[i]</code> is the maximum forward step size from node <code>i</code>, return the minimum number of hops required to reach index <code>n - 1</code> from index <code>0</code> (guaranteed reachable).',
    constraints: ['1 <= jumps.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'jumps = [2, 3, 1, 1, 4]', output: '2' },
      { title: 'Test Case 2', input: 'jumps = [2, 3, 0, 1, 4]', output: '2' },
      { title: 'Test Case 3', input: 'jumps = [0]', output: '0' },
      { title: 'Test Case 4', input: 'jumps = [1, 1, 1, 1]', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int minContainerHops(int[] jumps) {
        int hops = 0, curEnd = 0, farthest = 0;
        for (int i = 0; i < jumps.length - 1; i++) {
            farthest = Math.max(farthest, i + jumps[i]);
            if (i == curEnd) {
                hops++;
                curEnd = farthest;
            }
        }
        return hops;
    }
}`,
    pythonSolution: `def minContainerHops(jumps):
    hops = cur_end = farthest = 0
    for i in range(len(jumps) - 1):
        farthest = max(farthest, i + jumps[i])
        if i == cur_end:
            hops += 1
            cur_end = farthest
    return hops`
  },
  {
    number: 27,
    title: 'Service Mesh Diagonal Traversal',
    fnName: 'diagonalMatrixTrace',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> matrix <code>grid</code> of telemetry metrics, return all elements in diagonal zig-zag order starting from <code>(0, 0)</code> (alternating up-right and down-left along each diagonal).',
    constraints: ['1 <= m, n <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[1, 2, 4, 7, 5, 3, 6, 8, 9]' },
      { title: 'Test Case 2', input: 'grid = [[1, 2], [3, 4]]', output: '[1, 2, 3, 4]' },
      { title: 'Test Case 3', input: 'grid = [[10]]', output: '[10]' },
      { title: 'Test Case 4', input: 'grid = [[1, 2, 3]]', output: '[1, 2, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] diagonalMatrixTrace(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int[] res = new int[m * n];
        int idx = 0;
        for (int d = 0; d < m + n - 1; d++) {
            if (d % 2 == 0) {
                int r = Math.min(d, m - 1);
                int c = d - r;
                while (r >= 0 && c < n) res[idx++] = grid[r--][c++];
            } else {
                int c = Math.min(d, n - 1);
                int r = d - c;
                while (c >= 0 && r < m) res[idx++] = grid[r++][c--];
            }
        }
        return res;
    }
}`,
    pythonSolution: `def diagonalMatrixTrace(grid):
    m, n = len(grid), len(grid[0])
    res = []
    for d in range(m + n - 1):
        if d % 2 == 0:
            r = min(d, m - 1)
            c = d - r
            while r >= 0 and c < n:
                res.append(grid[r][c])
                r -= 1
                c += 1
        else:
            c = min(d, n - 1)
            r = d - c
            while c >= 0 and r < m:
                res.append(grid[r][c])
                r += 1
                c -= 1
    return res`
  },
  {
    number: 28,
    title: 'Data Center Region Connectivity',
    fnName: 'countServerClusters',
    difficulty: 'Medium',
    description: 'Given an <code>n x n</code> symmetric binary adjacency matrix <code>isConnected</code> where <code>isConnected[i][j] == 1</code> indicates a direct link between servers <code>i</code> and <code>j</code>, return the total number of isolated server clusters.',
    constraints: ['1 <= n <= 200'],
    testCases: [
      { title: 'Test Case 1', input: 'isConnected = [[1, 1, 0], [1, 1, 0], [0, 0, 1]]', output: '2' },
      { title: 'Test Case 2', input: 'isConnected = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]', output: '3' },
      { title: 'Test Case 3', input: 'isConnected = [[1, 1, 1], [1, 1, 1], [1, 1, 1]]', output: '1' },
      { title: 'Test Case 4', input: 'isConnected = [[1]]', output: '1' }
    ],
    javaSolution: `public class Solution {
    private static void dfs(int[][] g, boolean[] vis, int u) {
        vis[u] = true;
        for (int v = 0; v < g.length; v++) {
            if (g[u][v] == 1 && !vis[v]) dfs(g, vis, v);
        }
    }
    public static int countServerClusters(int[][] isConnected) {
        int n = isConnected.length, clusters = 0;
        boolean[] vis = new boolean[n];
        for (int i = 0; i < n; i++) {
            if (!vis[i]) {
                clusters++;
                dfs(isConnected, vis, i);
            }
        }
        return clusters;
    }
}`,
    pythonSolution: `def countServerClusters(isConnected):
    n = len(isConnected)
    vis = [False] * n
    def dfs(u):
        vis[u] = True
        for v in range(n):
            if isConnected[u][v] == 1 and not vis[v]:
                dfs(v)
    clusters = 0
    for i in range(n):
        if not vis[i]:
            clusters += 1
            dfs(i)
    return clusters`
  },
  {
    number: 29,
    title: 'K-Closest Edge Nodes',
    fnName: 'kClosestEdgeNodes',
    difficulty: 'Medium',
    description: 'Given a list of 2D edge server coordinates <code>points</code> <code>[[x, y], ...]</code> and an integer <code>k</code>, return the <code>k</code> points closest to the origin <code>(0, 0)</code> sorted by Euclidean distance ascending (break ties by smaller <code>x</code>, then smaller <code>y</code>).',
    constraints: ['1 <= k <= points.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'points = [[1, 3], [-2, 2]], k = 1', output: '[[-2, 2]]' },
      { title: 'Test Case 2', input: 'points = [[3, 3], [5, -1], [-2, 4]], k = 2', output: '[[3, 3], [-2, 4]]' },
      { title: 'Test Case 3', input: 'points = [[1, 2], [-1, 2], [2, 1]], k = 2', output: '[[-1, 2], [1, 2]]' },
      { title: 'Test Case 4', input: 'points = [[0, 5]], k = 1', output: '[[0, 5]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] kClosestEdgeNodes(int[][] points, int k) {
        Arrays.sort(points, (a, b) -> {
            long da = (long) a[0] * a[0] + (long) a[1] * a[1];
            long db = (long) b[0] * b[0] + (long) b[1] * b[1];
            if (da != db) return Long.compare(da, db);
            if (a[0] != b[0]) return Integer.compare(a[0], b[0]);
            return Integer.compare(a[1], b[1]);
        });
        return Arrays.copyOfRange(points, 0, k);
    }
}`,
    pythonSolution: `def kClosestEdgeNodes(points, k):
    return sorted(points, key=lambda p: (p[0] * p[0] + p[1] * p[1], p[0], p[1]))[:k]`
  },
  {
    number: 30,
    title: 'Event Stream Partition Labels',
    fnName: 'partitionEventLabels',
    difficulty: 'Medium',
    description: 'Given a lowercase event tag string <code>events</code>, split it into as many contiguous partitions as possible so that each letter appears in at most one partition. Return a list of the partition lengths.',
    constraints: ['1 <= events.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'events = "ababcbacadefegdehijhklij"', output: '[9, 7, 8]' },
      { title: 'Test Case 2', input: 'events = "eccbbbbdec"', output: '[10]' },
      { title: 'Test Case 3', input: 'events = "abcd"', output: '[1, 1, 1, 1]' },
      { title: 'Test Case 4', input: 'events = "abacdc"', output: '[3, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> partitionEventLabels(String events) {
        int[] last = new int[26];
        for (int i = 0; i < events.length(); i++) last[events.charAt(i) - 'a'] = i;
        List<Integer> res = new ArrayList<>();
        int start = 0, end = 0;
        for (int i = 0; i < events.length(); i++) {
            end = Math.max(end, last[events.charAt(i) - 'a']);
            if (i == end) {
                res.add(end - start + 1);
                start = i + 1;
            }
        }
        return res;
    }
}`,
    pythonSolution: `def partitionEventLabels(events):
    last = {c: i for i, c in enumerate(events)}
    res = []
    start = end = 0
    for i, c in enumerate(events):
        if last[c] > end:
            end = last[c]
        if i == end:
            res.append(end - start + 1)
            start = i + 1
    return res`
  },
  {
    number: 31,
    title: 'Orchestrator Token Ring Circuit',
    fnName: 'canCompleteClusterCircuit',
    difficulty: 'Medium',
    description: 'Around a circular cluster of <code>n</code> nodes, node <code>i</code> provides <code>supply[i]</code> compute credits and moving to <code>(i + 1) % n</code> costs <code>cost[i]</code> credits. Starting with <code>0</code> credits, return the smallest starting node index from which a full circuit can be completed, or <code>-1</code> if impossible.',
    constraints: ['1 <= supply.length == cost.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'supply = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]', output: '3' },
      { title: 'Test Case 2', input: 'supply = [2, 3, 4], cost = [3, 4, 3]', output: '-1' },
      { title: 'Test Case 3', input: 'supply = [5, 1, 2, 3, 4], cost = [4, 4, 1, 5, 1]', output: '4' },
      { title: 'Test Case 4', input: 'supply = [3], cost = [2]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int canCompleteClusterCircuit(int[] supply, int[] cost) {
        long total = 0, tank = 0;
        int start = 0;
        for (int i = 0; i < supply.length; i++) {
            long diff = supply[i] - cost[i];
            total += diff;
            tank += diff;
            if (tank < 0) {
                start = i + 1;
                tank = 0;
            }
        }
        return total >= 0 ? start : -1;
    }
}`,
    pythonSolution: `def canCompleteClusterCircuit(supply, cost):
    total = tank = start = 0
    for i, (s, c) in enumerate(zip(supply, cost)):
        diff = s - c
        total += diff
        tank += diff
        if tank < 0:
            start = i + 1
            tank = 0
    return start if total >= 0 else -1`
  },
  {
    number: 32,
    title: 'Sort Pipeline Stages by Version',
    fnName: 'sortSemanticVersions',
    difficulty: 'Medium',
    description: 'Given a list of semantic version strings <code>versions</code> in <code>"major.minor.patch"</code> format (non-negative integers), return the list sorted in ascending numerical version order.',
    constraints: ['1 <= versions.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'versions = ["1.10.0", "1.2.0", "1.2.1", "0.9.9"]', output: '["0.9.9", "1.2.0", "1.2.1", "1.10.0"]' },
      { title: 'Test Case 2', input: 'versions = ["2.0.0", "10.0.0", "1.0.0"]', output: '["1.0.0", "2.0.0", "10.0.0"]' },
      { title: 'Test Case 3', input: 'versions = ["3.1.4"]', output: '["3.1.4"]' },
      { title: 'Test Case 4', input: 'versions = ["1.0.10", "1.0.2", "1.0.1"]', output: '["1.0.1", "1.0.2", "1.0.10"]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String[] sortSemanticVersions(String[] versions) {
        Arrays.sort(versions, (a, b) -> {
            String[] pa = a.split("\\\\."), pb = b.split("\\\\.");
            for (int i = 0; i < 3; i++) {
                int va = Integer.parseInt(pa[i]), vb = Integer.parseInt(pb[i]);
                if (va != vb) return Integer.compare(va, vb);
            }
            return 0;
        });
        return versions;
    }
}`,
    pythonSolution: `def sortSemanticVersions(versions):
    return sorted(versions, key=lambda v: tuple(int(x) for x in v.split('.')))`
  },
  {
    number: 33,
    title: 'Longest Repeating Event Replacement',
    fnName: 'longestUniformEventWindow',
    difficulty: 'Medium',
    description: 'Given an uppercase string of event symbols <code>events</code> and an integer budget <code>k</code>, return the length of the longest contiguous substring that can be made to contain all identical symbols by changing at most <code>k</code> characters.',
    constraints: ['1 <= events.length <= 10^5', '0 <= k <= events.length'],
    testCases: [
      { title: 'Test Case 1', input: 'events = "ABAB", k = 2', output: '4' },
      { title: 'Test Case 2', input: 'events = "AABABBA", k = 1', output: '4' },
      { title: 'Test Case 3', input: 'events = "ABCD", k = 0', output: '1' },
      { title: 'Test Case 4', input: 'events = "AAAA", k = 2', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int longestUniformEventWindow(String events, int k) {
        int[] cnt = new int[26];
        int l = 0, maxFreq = 0, best = 0;
        for (int r = 0; r < events.length(); r++) {
            int c = events.charAt(r) - 'A';
            cnt[c]++;
            maxFreq = Math.max(maxFreq, cnt[c]);
            while (r - l + 1 - maxFreq > k) {
                cnt[events.charAt(l) - 'A']--;
                l++;
            }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def longestUniformEventWindow(events, k):
    cnt = [0] * 26
    l = max_f = best = 0
    for r, ch in enumerate(events):
        idx = ord(ch) - 65
        cnt[idx] += 1
        if cnt[idx] > max_f:
            max_f = cnt[idx]
        while r - l + 1 - max_f > k:
            cnt[ord(events[l]) - 65] -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 34,
    title: 'Packet Priority Collision Drop',
    fnName: 'resolvePacketCollisions',
    difficulty: 'Medium',
    description: 'Given an array of non-zero integer packets <code>packets</code> where positive values move right and negative values move left at equal speed with priority <code>|val|</code>: when two opposite-moving packets collide, the lower-priority one is dropped (if equal, both drop). Return the surviving packets in order.',
    constraints: ['1 <= packets.length <= 10^5', 'packets[i] != 0'],
    testCases: [
      { title: 'Test Case 1', input: 'packets = [5, 10, -5]', output: '[5, 10]' },
      { title: 'Test Case 2', input: 'packets = [8, -8]', output: '[]' },
      { title: 'Test Case 3', input: 'packets = [10, 2, -5]', output: '[10]' },
      { title: 'Test Case 4', input: 'packets = [-2, -1, 1, 2]', output: '[-2, -1, 1, 2]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] resolvePacketCollisions(int[] packets) {
        Deque<Integer> st = new ArrayDeque<>();
        for (int p : packets) {
            boolean alive = true;
            while (alive && p < 0 && !st.isEmpty() && st.peekLast() > 0) {
                int top = st.peekLast();
                if (top < -p) st.pollLast();
                else if (top == -p) { st.pollLast(); alive = false; }
                else alive = false;
            }
            if (alive) st.addLast(p);
        }
        int[] res = new int[st.size()];
        int i = 0;
        for (int x : st) res[i++] = x;
        return res;
    }
}`,
    pythonSolution: `def resolvePacketCollisions(packets):
    st = []
    for p in packets:
        alive = True
        while alive and p < 0 and st and st[-1] > 0:
            if st[-1] < -p:
                st.pop()
            elif st[-1] == -p:
                st.pop()
                alive = False
            else:
                alive = False
        if alive:
            st.append(p)
    return st`
  },
  {
    number: 35,
    title: 'Zero-Out Faulty Grid Cross',
    fnName: 'zeroFaultyMatrixCross',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> integer matrix <code>grid</code>, if any cell contains <code>0</code>, set its entire row and column to <code>0</code>, and return the modified matrix.',
    constraints: ['1 <= m, n <= 200'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]', output: '[[1, 0, 1], [0, 0, 0], [1, 0, 1]]' },
      { title: 'Test Case 2', input: 'grid = [[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]', output: '[[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]]' },
      { title: 'Test Case 3', input: 'grid = [[1, 2], [3, 4]]', output: '[[1, 2], [3, 4]]' },
      { title: 'Test Case 4', input: 'grid = [[0]]', output: '[[0]]' }
    ],
    javaSolution: `public class Solution {
    public static int[][] zeroFaultyMatrixCross(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        boolean[] zr = new boolean[m], zc = new boolean[n];
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 0) { zr[r] = true; zc[c] = true; }
            }
        }
        int[][] out = new int[m][n];
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                out[r][c] = (zr[r] || zc[c]) ? 0 : grid[r][c];
            }
        }
        return out;
    }
}`,
    pythonSolution: `def zeroFaultyMatrixCross(grid):
    m, n = len(grid), len(grid[0])
    zr = {r for r in range(m) for c in range(n) if grid[r][c] == 0}
    zc = {c for r in range(m) for c in range(n) if grid[r][c] == 0}
    return [[0 if (r in zr or c in zc) else grid[r][c] for c in range(n)] for r in range(m)]`
  },
  {
    number: 36,
    title: 'Microservice Call Tree Right View',
    fnName: 'rightSideServiceView',
    difficulty: 'Medium',
    description: 'Given a binary call tree encoded in level-order array <code>tree</code> (with <code>null</code> for missing nodes), return the list of node values visible from the right side (the rightmost node at each depth level from top to bottom).',
    constraints: ['1 <= tree.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tree = [1, 2, 3, null, 5, null, 4]', output: '[1, 3, 4]' },
      { title: 'Test Case 2', input: 'tree = [1, 2, 3, 4]', output: '[1, 3, 4]' },
      { title: 'Test Case 3', input: 'tree = [1, null, 3]', output: '[1, 3]' },
      { title: 'Test Case 4', input: 'tree = [9]', output: '[9]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> rightSideServiceView(Integer[] tree) {
        List<Integer> res = new ArrayList<>();
        if (tree == null || tree.length == 0 || tree[0] == null) return res;
        Queue<Integer> q = new ArrayDeque<>();
        q.add(0);
        while (!q.isEmpty()) {
            int sz = q.size();
            int lastVal = 0;
            for (int i = 0; i < sz; i++) {
                int idx = q.poll();
                lastVal = tree[idx];
                int l = 2 * idx + 1, r = 2 * idx + 2;
                if (l < tree.length && tree[l] != null) q.add(l);
                if (r < tree.length && tree[r] != null) q.add(r);
            }
            res.add(lastVal);
        }
        return res;
    }
}`,
    pythonSolution: `from collections import deque
def rightSideServiceView(tree):
    if not tree or tree[0] is None:
        return []
    res = []
    q = deque([0])
    while q:
        last_val = None
        for _ in range(len(q)):
            idx = q.popleft()
            last_val = tree[idx]
            l, r = 2 * idx + 1, 2 * idx + 2
            if l < len(tree) and tree[l] is not None: q.append(l)
            if r < len(tree) and tree[r] is not None: q.append(r)
        res.append(last_val)
    return res`
  },
  {
    number: 37,
    title: 'Lowest Common Service Ancestor',
    fnName: 'lowestCommonService',
    difficulty: 'Medium',
    description: 'Given a binary tree of unique service IDs encoded in level-order array <code>tree</code> (with <code>null</code> for missing nodes) and two existing service IDs <code>p</code> and <code>q</code>, return the ID of their lowest common ancestor.',
    constraints: ['2 <= tree.length <= 10^4', 'All non-null IDs are unique'],
    testCases: [
      { title: 'Test Case 1', input: 'tree = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 1', output: '3' },
      { title: 'Test Case 2', input: 'tree = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 4', output: '5' },
      { title: 'Test Case 3', input: 'tree = [1, 2], p = 1, q = 2', output: '1' },
      { title: 'Test Case 4', input: 'tree = [10, 20, 30, 40, 50], p = 40, q = 50', output: '20' }
    ],
    javaSolution: `public class Solution {
    private static Integer lca(Integer[] tree, int idx, int p, int q) {
        if (idx >= tree.length || tree[idx] == null) return null;
        int val = tree[idx];
        if (val == p || val == q) return val;
        Integer l = lca(tree, 2 * idx + 1, p, q);
        Integer r = lca(tree, 2 * idx + 2, p, q);
        if (l != null && r != null) return val;
        return l != null ? l : r;
    }
    public static int lowestCommonService(Integer[] tree, int p, int q) {
        return lca(tree, 0, p, q);
    }
}`,
    pythonSolution: `def lowestCommonService(tree, p, q):
    def dfs(idx):
        if idx >= len(tree) or tree[idx] is None:
            return None
        val = tree[idx]
        if val == p or val == q:
            return val
        l = dfs(2 * idx + 1)
        r = dfs(2 * idx + 2)
        if l is not None and r is not None:
            return val
        return l if l is not None else r
    return dfs(0)`
  },
  {
    number: 38,
    title: 'Event Pipeline Cycle Check',
    fnName: 'hasPipelineCycle',
    difficulty: 'Medium',
    description: 'Given <code>n</code> pipeline stages <code>0..n-1</code> and directed dependency edges <code>deps</code> where <code>[u, v]</code> means stage <code>u</code> feeds stage <code>v</code>, return <code>true</code> if the dependency graph contains any directed cycle, else <code>false</code>.',
    constraints: ['1 <= n <= 10^4', '0 <= deps.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 3, deps = [[0, 1], [1, 2], [2, 0]]', output: 'true' },
      { title: 'Test Case 2', input: 'n = 4, deps = [[0, 1], [1, 2], [2, 3]]', output: 'false' },
      { title: 'Test Case 3', input: 'n = 2, deps = [[0, 0]]', output: 'true' },
      { title: 'Test Case 4', input: 'n = 5, deps = []', output: 'false' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean hasPipelineCycle(int n, int[][] deps) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] d : deps) {
            adj.get(d[0]).add(d[1]);
            indeg[d[1]]++;
        }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
        int seen = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            seen++;
            for (int v : adj.get(u)) {
                if (--indeg[v] == 0) q.add(v);
            }
        }
        return seen != n;
    }
}`,
    pythonSolution: `from collections import deque
def hasPipelineCycle(n, deps):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in deps:
        adj[u].append(v)
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    seen = 0
    while q:
        u = q.popleft()
        seen += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return seen != n`
  },
  {
    number: 39,
    title: 'Kafka Multi-Source Propagation',
    fnName: 'minutesToPropagateAll',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> cluster grid where <code>0</code> is an empty slot, <code>1</code> is an unseeded node, and <code>2</code> is a seeded node, every minute each seeded node replicates to 4-directionally adjacent unseeded nodes. Return the minimum minutes until all unseeded nodes are seeded, or <code>-1</code> if impossible.',
    constraints: ['1 <= m, n <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[2, 1, 1], [1, 1, 0], [0, 1, 1]]', output: '4' },
      { title: 'Test Case 2', input: 'grid = [[2, 1, 1], [0, 1, 1], [1, 0, 1]]', output: '-1' },
      { title: 'Test Case 3', input: 'grid = [[0, 2]]', output: '0' },
      { title: 'Test Case 4', input: 'grid = [[1]]', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minutesToPropagateAll(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int[][] copy = new int[m][n];
        Queue<int[]> q = new ArrayDeque<>();
        int waiting = 0;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                copy[r][c] = grid[r][c];
                if (copy[r][c] == 2) q.add(new int[]{r, c});
                else if (copy[r][c] == 1) waiting++;
            }
        }
        if (waiting == 0) return 0;
        int mins = 0;
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.isEmpty() && waiting > 0) {
            int sz = q.size();
            mins++;
            for (int i = 0; i < sz; i++) {
                int[] cur = q.poll();
                for (int[] d : dirs) {
                    int nr = cur[0] + d[0], nc = cur[1] + d[1];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && copy[nr][nc] == 1) {
                        copy[nr][nc] = 2;
                        waiting--;
                        q.add(new int[]{nr, nc});
                    }
                }
            }
        }
        return waiting == 0 ? mins : -1;
    }
}`,
    pythonSolution: `from collections import deque
def minutesToPropagateAll(grid):
    m, n = len(grid), len(grid[0])
    g = [row[:] for row in grid]
    q = deque()
    waiting = 0
    for r in range(m):
        for c in range(n):
            if g[r][c] == 2:
                q.append((r, c))
            elif g[r][c] == 1:
                waiting += 1
    if waiting == 0:
        return 0
    mins = 0
    while q and waiting > 0:
        mins += 1
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and g[nr][nc] == 1:
                    g[nr][nc] = 2
                    waiting -= 1
                    q.append((nr, nc))
    return mins if waiting == 0 else -1`
  },
  {
    number: 40,
    title: 'Merge K Sorted Event Logs',
    fnName: 'mergeKEventStreams',
    difficulty: 'Medium',
    description: 'Given a list of <code>k</code> non-decreasingly sorted integer event-timestamp streams <code>streams</code>, merge them into a single sorted list using a min-heap.',
    constraints: ['0 <= streams.length <= 10^4', 'Total elements <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'streams = [[1, 4, 5], [1, 3, 4], [2, 6]]', output: '[1, 1, 2, 3, 4, 4, 5, 6]' },
      { title: 'Test Case 2', input: 'streams = []', output: '[]' },
      { title: 'Test Case 3', input: 'streams = [[], [5, 10], []]', output: '[5, 10]' },
      { title: 'Test Case 4', input: 'streams = [[-3, 0], [-1, 2, 7]]', output: '[-3, -1, 0, 2, 7]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> mergeKEventStreams(int[][] streams) {
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        for (int i = 0; i < streams.length; i++) {
            if (streams[i].length > 0) pq.add(new int[]{streams[i][0], i, 0});
        }
        List<Integer> res = new ArrayList<>();
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            res.add(cur[0]);
            int si = cur[1], ei = cur[2] + 1;
            if (ei < streams[si].length) pq.add(new int[]{streams[si][ei], si, ei});
        }
        return res;
    }
}`,
    pythonSolution: `import heapq
def mergeKEventStreams(streams):
    pq = []
    for i, s in enumerate(streams):
        if s:
            heapq.heappush(pq, (s[0], i, 0))
    res = []
    while pq:
        val, si, ei = heapq.heappop(pq)
        res.append(val)
        if ei + 1 < len(streams[si]):
            heapq.heappush(pq, (streams[si][ei + 1], si, ei + 1))
    return res`
  },
  {
    number: 41,
    title: 'Prefix Router Trie Lookup',
    fnName: 'replaceWithRootPrefixes',
    difficulty: 'Medium',
    description: 'Given a list of root service prefixes <code>roots</code> and a space-separated string of route tokens <code>sentence</code>, replace every token in <code>sentence</code> with its shortest matching prefix in <code>roots</code> (if one exists) and return the resulting space-separated string.',
    constraints: ['1 <= roots.length <= 1000', '1 <= sentence.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'roots = ["cat", "bat", "rat"], sentence = "the cattle was rattled by the battery"', output: 'the cat was rat by the bat' },
      { title: 'Test Case 2', input: 'roots = ["a", "aa", "aaa"], sentence = "aaab aab bbb"', output: 'a a bbb' },
      { title: 'Test Case 3', input: 'roots = ["auth", "ord"], sentence = "authz orders billing"', output: 'auth ord billing' },
      { title: 'Test Case 4', input: 'roots = ["xyz"], sentence = "hello world"', output: 'hello world' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static class Node {
        Node[] next = new Node[26];
        String word = null;
    }
    public static String replaceWithRootPrefixes(String[] roots, String sentence) {
        Node root = new Node();
        for (String r : roots) {
            Node cur = root;
            for (int i = 0; i < r.length(); i++) {
                int idx = r.charAt(i) - 'a';
                if (cur.next[idx] == null) cur.next[idx] = new Node();
                cur = cur.next[idx];
            }
            cur.word = r;
        }
        String[] words = sentence.split(" ");
        for (int i = 0; i < words.length; i++) {
            Node cur = root;
            for (int j = 0; j < words[i].length(); j++) {
                int idx = words[i].charAt(j) - 'a';
                if (cur.next[idx] == null) break;
                cur = cur.next[idx];
                if (cur.word != null) {
                    words[i] = cur.word;
                    break;
                }
            }
        }
        return String.join(" ", words);
    }
}`,
    pythonSolution: `def replaceWithRootPrefixes(roots, sentence):
    trie = {}
    for r in roots:
        cur = trie
        for c in r:
            cur = cur.setdefault(c, {})
        cur['$'] = r
    out = []
    for w in sentence.split(' '):
        cur = trie
        rep = w
        for c in w:
            if c not in cur:
                break
            cur = cur[c]
            if '$' in cur:
                rep = cur['$']
                break
        out.append(rep)
    return ' '.join(out)`
  },
  {
    number: 42,
    title: 'Cloud Deployment Coin Change Min',
    fnName: 'minContainersForLoad',
    difficulty: 'Medium',
    description: 'Given positive integer container capacity sizes <code>sizes</code> (unlimited copies of each) and a required total capacity <code>targetLoad</code>, return the minimum number of containers whose capacities sum exactly to <code>targetLoad</code>, or <code>-1</code> if impossible.',
    constraints: ['1 <= sizes.length <= 20', '0 <= targetLoad <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'sizes = [1, 2, 5], targetLoad = 11', output: '3' },
      { title: 'Test Case 2', input: 'sizes = [2], targetLoad = 3', output: '-1' },
      { title: 'Test Case 3', input: 'sizes = [1], targetLoad = 0', output: '0' },
      { title: 'Test Case 4', input: 'sizes = [3, 4, 7], targetLoad = 14', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minContainersForLoad(int[] sizes, int targetLoad) {
        int INF = targetLoad + 1;
        int[] dp = new int[targetLoad + 1];
        Arrays.fill(dp, INF);
        dp[0] = 0;
        for (int s : sizes) {
            for (int x = s; x <= targetLoad; x++) {
                dp[x] = Math.min(dp[x], dp[x - s] + 1);
            }
        }
        return dp[targetLoad] >= INF ? -1 : dp[targetLoad];
    }
}`,
    pythonSolution: `def minContainersForLoad(sizes, targetLoad):
    INF = targetLoad + 1
    dp = [INF] * (targetLoad + 1)
    dp[0] = 0
    for s in sizes:
        for x in range(s, targetLoad + 1):
            if dp[x - s] + 1 < dp[x]:
                dp[x] = dp[x - s] + 1
    return -1 if dp[targetLoad] >= INF else dp[targetLoad]`
  },
  {
    number: 43,
    title: 'Microservice Longest Common Trace',
    fnName: 'longestCommonTraceLen',
    difficulty: 'Medium',
    description: 'Given two microservice trace strings <code>traceA</code> and <code>traceB</code>, return the length of their longest common subsequence.',
    constraints: ['1 <= traceA.length, traceB.length <= 1000'],
    testCases: [
      { title: 'Test Case 1', input: 'traceA = "abcde", traceB = "ace"', output: '3' },
      { title: 'Test Case 2', input: 'traceA = "abc", traceB = "abc"', output: '3' },
      { title: 'Test Case 3', input: 'traceA = "abc", traceB = "def"', output: '0' },
      { title: 'Test Case 4', input: 'traceA = "epamcloud", traceB = "pcld"', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int longestCommonTraceLen(String traceA, String traceB) {
        int m = traceA.length(), n = traceB.length();
        int[] dp = new int[n + 1];
        for (int i = 1; i <= m; i++) {
            int prev = 0;
            for (int j = 1; j <= n; j++) {
                int tmp = dp[j];
                if (traceA.charAt(i - 1) == traceB.charAt(j - 1)) dp[j] = prev + 1;
                else dp[j] = Math.max(dp[j], dp[j - 1]);
                prev = tmp;
            }
        }
        return dp[n];
    }
}`,
    pythonSolution: `def longestCommonTraceLen(traceA, traceB):
    m, n = len(traceA), len(traceB)
    dp = [0] * (n + 1)
    for i in range(1, m + 1):
        prev = 0
        for j in range(1, n + 1):
            tmp = dp[j]
            if traceA[i - 1] == traceB[j - 1]:
                dp[j] = prev + 1
            else:
                if dp[j - 1] > dp[j]:
                    dp[j] = dp[j - 1]
            prev = tmp
    return dp[n]`
  },
  {
    number: 44,
    title: 'DAG All Paths Source to Target',
    fnName: 'countDagPathsToSink',
    difficulty: 'Medium',
    description: 'Given a directed acyclic graph (DAG) of <code>n</code> nodes <code>0..n-1</code> as an adjacency list <code>graph</code> where <code>graph[u]</code> lists directed neighbors from <code>u</code>, return the total number of distinct paths from node <code>0</code> to node <code>n - 1</code>.',
    constraints: ['2 <= graph.length <= 10^3'],
    testCases: [
      { title: 'Test Case 1', input: 'graph = [[1, 2], [3], [3], []]', output: '2' },
      { title: 'Test Case 2', input: 'graph = [[4, 3, 1], [3, 2, 4], [3], [4], []]', output: '5' },
      { title: 'Test Case 3', input: 'graph = [[1], []]', output: '1' },
      { title: 'Test Case 4', input: 'graph = [[1], [0], []]', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countDagPathsToSink(int[][] graph) {
        int n = graph.length;
        long[] memo = new long[n];
        Arrays.fill(memo, -1);
        boolean[] visiting = new boolean[n];
        return dfs(0, n - 1, graph, memo, visiting);
    }
    private static long dfs(int u, int target, int[][] g, long[] memo, boolean[] vis) {
        if (u == target) return 1;
        if (memo[u] != -1) return memo[u];
        if (vis[u]) return 0;
        vis[u] = true;
        long sum = 0;
        for (int v : g[u]) sum += dfs(v, target, g, memo, vis);
        vis[u] = false;
        return memo[u] = sum;
    }
}`,
    pythonSolution: `def countDagPathsToSink(graph):
    n = len(graph)
    memo = {}
    vis = set()
    def dfs(u):
        if u == n - 1:
            return 1
        if u in memo:
            return memo[u]
        if u in vis:
            return 0
        vis.add(u)
        total = sum(dfs(v) for v in graph[u])
        vis.remove(u)
        memo[u] = total
        return total
    return dfs(0)`
  },
  {
    number: 45,
    title: 'Dynamic Network Connectivity DSU',
    fnName: 'countConnectedAfterOps',
    difficulty: 'Hard',
    description: 'Given <code>n</code> cluster nodes <code>0..n-1</code> and sequential operations <code>ops</code> of form <code>[type, u, v]</code>: if <code>type == 1</code>, add an undirected link between <code>u</code> and <code>v</code>; if <code>type == 2</code>, record whether <code>u</code> and <code>v</code> belong to the same connected component (<code>true</code>/<code>false</code>). Return the list of boolean query answers.',
    constraints: ['1 <= n <= 10^5', '1 <= ops.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, ops = [[2, 0, 1], [1, 0, 1], [1, 1, 2], [2, 0, 2], [2, 0, 3]]', output: '[false, true, false]' },
      { title: 'Test Case 2', input: 'n = 3, ops = [[1, 0, 2], [2, 0, 2], [2, 1, 2]]', output: '[true, false]' },
      { title: 'Test Case 3', input: 'n = 2, ops = [[2, 0, 0]]', output: '[true]' },
      { title: 'Test Case 4', input: 'n = 5, ops = [[1, 0, 1], [1, 2, 3], [1, 1, 3], [2, 0, 2]]', output: '[true]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static List<Boolean> countConnectedAfterOps(int n, int[][] ops) {
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        List<Boolean> res = new ArrayList<>();
        for (int[] op : ops) {
            int a = find(p, op[1]), b = find(p, op[2]);
            if (op[0] == 1) {
                if (a != b) p[a] = b;
            } else {
                res.add(a == b);
            }
        }
        return res;
    }
}`,
    pythonSolution: `def countConnectedAfterOps(n, ops):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    res = []
    for typ, u, v in ops:
        a, b = find(u), find(v)
        if typ == 1:
            if a != b:
                p[a] = b
        else:
            res.append(a == b)
    return res`
  },
  {
    number: 46,
    title: 'Cluster Latency Network Delay',
    fnName: 'networkBroadcastTime',
    difficulty: 'Hard',
    description: 'Given <code>n</code> nodes labeled <code>1</code> to <code>n</code>, directed latency edges <code>times</code> <code>[u, v, w]</code>, and a broadcast origin <code>k</code>, return the minimum time for all <code>n</code> nodes to receive the broadcast signal, or <code>-1</code> if any node is unreachable.',
    constraints: ['1 <= n <= 10^4', '0 <= w <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, times = [[2, 1, 1], [2, 3, 1], [3, 4, 1]], k = 2', output: '2' },
      { title: 'Test Case 2', input: 'n = 2, times = [[1, 2, 1]], k = 1', output: '1' },
      { title: 'Test Case 3', input: 'n = 2, times = [[1, 2, 1]], k = 2', output: '-1' },
      { title: 'Test Case 4', input: 'n = 3, times = [[1, 2, 4], [1, 3, 1], [3, 2, 2]], k = 1', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int networkBroadcastTime(int n, int[][] times, int k) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});
        int[] dist = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[k] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.add(new int[]{0, k});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;
            for (int[] nxt : adj.get(u)) {
                if (d + nxt[1] < dist[nxt[0]]) {
                    dist[nxt[0]] = d + nxt[1];
                    pq.add(new int[]{dist[nxt[0]], nxt[0]});
                }
            }
        }
        int maxT = 0;
        for (int i = 1; i <= n; i++) {
            if (dist[i] == Integer.MAX_VALUE) return -1;
            maxT = Math.max(maxT, dist[i]);
        }
        return maxT;
    }
}`,
    pythonSolution: `import heapq
def networkBroadcastTime(n, times, k):
    adj = [[] for _ in range(n + 1)]
    for u, v, w in times:
        adj[u].append((v, w))
    dist = [float('inf')] * (n + 1)
    dist[k] = 0
    pq = [(0, k)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    mx = max(dist[1:])
    return -1 if mx == float('inf') else mx`
  },
  {
    number: 47,
    title: 'Minimum Window Trace Substring',
    fnName: 'minWindowEventTrace',
    difficulty: 'Hard',
    description: 'Given two strings <code>stream</code> and <code>required</code>, return the shortest contiguous substring of <code>stream</code> that contains every character of <code>required</code> (including duplicates). If no such window exists, return <code>"NONE"</code>.',
    constraints: ['1 <= stream.length, required.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'stream = "ADOBECODEBANC", required = "ABC"', output: 'BANC' },
      { title: 'Test Case 2', input: 'stream = "a", required = "a"', output: 'a' },
      { title: 'Test Case 3', input: 'stream = "a", required = "aa"', output: 'NONE' },
      { title: 'Test Case 4', input: 'stream = "EPAMSYSTEMS", required = "MSY"', output: 'MSY' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String minWindowEventTrace(String stream, String required) {
        if (required.length() > stream.length()) return "NONE";
        Map<Character, Integer> need = new HashMap<>();
        for (int i = 0; i < required.length(); i++) {
            char c = required.charAt(i);
            need.put(c, need.getOrDefault(c, 0) + 1);
        }
        int missing = required.length();
        int l = 0, bestLen = Integer.MAX_VALUE, bestL = 0;
        for (int r = 0; r < stream.length(); r++) {
            char rc = stream.charAt(r);
            if (need.containsKey(rc)) {
                if (need.get(rc) > 0) missing--;
                need.put(rc, need.get(rc) - 1);
            }
            while (missing == 0) {
                if (r - l + 1 < bestLen) {
                    bestLen = r - l + 1;
                    bestL = l;
                }
                char lc = stream.charAt(l++);
                if (need.containsKey(lc)) {
                    need.put(lc, need.get(lc) + 1);
                    if (need.get(lc) > 0) missing++;
                }
            }
        }
        return bestLen == Integer.MAX_VALUE ? "NONE" : stream.substring(bestL, bestL + bestLen);
    }
}`,
    pythonSolution: `from collections import Counter
def minWindowEventTrace(stream, required):
    need = Counter(required)
    missing = len(required)
    l = best_l = 0
    best_len = float('inf')
    for r, ch in enumerate(stream):
        if ch in need:
            if need[ch] > 0:
                missing -= 1
            need[ch] -= 1
        while missing == 0:
            if r - l + 1 < best_len:
                best_len = r - l + 1
                best_l = l
            lc = stream[l]
            l += 1
            if lc in need:
                need[lc] += 1
                if need[lc] > 0:
                    missing += 1
    return 'NONE' if best_len == float('inf') else stream[best_l:best_l + best_len]`
  },
  {
    number: 48,
    title: 'Alien Service Priority Order',
    fnName: 'deriveServiceAlphabetOrder',
    difficulty: 'Hard',
    description: 'Given a list of service codes <code>words</code> sorted lexicographically under an unknown character ordering, derive the character ordering containing all distinct characters in <code>words</code>. If multiple valid orderings exist, return the lexicographically smallest one; if the ordering is inconsistent (cycle or prefix conflict), return <code>"INVALID"</code>.',
    constraints: ['1 <= words.length <= 200', '1 <= words[i].length <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'words = ["wrt", "wrf", "er", "ett", "rftt"]', output: 'wertf' },
      { title: 'Test Case 2', input: 'words = ["z", "x", "z"]', output: 'INVALID' },
      { title: 'Test Case 3', input: 'words = ["abc", "ab"]', output: 'INVALID' },
      { title: 'Test Case 4', input: 'words = ["z", "x"]', output: 'zx' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String deriveServiceAlphabetOrder(String[] words) {
        Map<Character, Set<Character>> adj = new HashMap<>();
        Map<Character, Integer> indeg = new HashMap<>();
        for (String w : words) {
            for (int i = 0; i < w.length(); i++) {
                char c = w.charAt(i);
                adj.putIfAbsent(c, new HashSet<>());
                indeg.putIfAbsent(c, 0);
            }
        }
        for (int i = 0; i < words.length - 1; i++) {
            String a = words[i], b = words[i + 1];
            if (a.length() > b.length() && a.startsWith(b)) return "INVALID";
            int len = Math.min(a.length(), b.length());
            for (int j = 0; j < len; j++) {
                char ca = a.charAt(j), cb = b.charAt(j);
                if (ca != cb) {
                    if (adj.get(ca).add(cb)) indeg.put(cb, indeg.get(cb) + 1);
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
            for (char v : adj.get(u)) {
                indeg.put(v, indeg.get(v) - 1);
                if (indeg.get(v) == 0) pq.add(v);
            }
        }
        return sb.length() == indeg.size() ? sb.toString() : "INVALID";
    }
}`,
    pythonSolution: `import heapq
def deriveServiceAlphabetOrder(words):
    adj = {c: set() for w in words for c in w}
    indeg = {c: 0 for c in adj}
    for a, b in zip(words, words[1:]):
        if len(a) > len(b) and a.startswith(b):
            return 'INVALID'
        for ca, cb in zip(a, b):
            if ca != cb:
                if cb not in adj[ca]:
                    adj[ca].add(cb)
                    indeg[cb] += 1
                break
    pq = [c for c, d in indeg.items() if d == 0]
    heapq.heapify(pq)
    res = []
    while pq:
        u = heapq.heappop(pq)
        res.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                heapq.heappush(pq, v)
    return ''.join(res) if len(res) == len(indeg) else 'INVALID'`
  },
  {
    number: 49,
    title: 'Orchestration Wildcard Matcher',
    fnName: 'matchesWildcardPattern',
    difficulty: 'Hard',
    description: 'Given a route string <code>s</code> and a wildcard pattern <code>p</code> supporting <code>\'?\'</code> (matches any single character) and <code>\'*\'</code> (matches any sequence of 0 or more characters), return <code>true</code> if <code>p</code> matches the entire string <code>s</code>, else <code>false</code>.',
    constraints: ['0 <= s.length, p.length <= 2000'],
    testCases: [
      { title: 'Test Case 1', input: 's = "aa", p = "*"', output: 'true' },
      { title: 'Test Case 2', input: 's = "cb", p = "?a"', output: 'false' },
      { title: 'Test Case 3', input: 's = "adceb", p = "*a*b"', output: 'true' },
      { title: 'Test Case 4', input: 's = "acdcb", p = "a*c?b"', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean matchesWildcardPattern(String s, String p) {
        int i = 0, j = 0, starIdx = -1, match = 0;
        while (i < s.length()) {
            if (j < p.length() && (p.charAt(j) == '?' || p.charAt(j) == s.charAt(i))) {
                i++; j++;
            } else if (j < p.length() && p.charAt(j) == '*') {
                starIdx = j++;
                match = i;
            } else if (starIdx != -1) {
                j = starIdx + 1;
                i = ++match;
            } else {
                return false;
            }
        }
        while (j < p.length() && p.charAt(j) == '*') j++;
        return j == p.length();
    }
}`,
    pythonSolution: `def matchesWildcardPattern(s, p):
    i = j = match = 0
    star = -1
    while i < len(s):
        if j < len(p) and (p[j] == '?' or p[j] == s[i]):
            i += 1
            j += 1
        elif j < len(p) and p[j] == '*':
            star = j
            match = i
            j += 1
        elif star != -1:
            j = star + 1
            match += 1
            i = match
        else:
            return False
    while j < len(p) and p[j] == '*':
        j += 1
    return j == len(p)`
  },
  {
    number: 50,
    title: 'Minimum Cost to Connect All Pods',
    fnName: 'minCostConnectPods',
    difficulty: 'Hard',
    description: 'Given a list of 2D cluster pod coordinates <code>pods</code> <code>[[x, y], ...]</code>, the cost to connect two pods is their Manhattan distance <code>|x1 - x2| + |y1 - y2|</code>. Return the minimum total cost to connect all pods into a single network.',
    constraints: ['1 <= pods.length <= 1000'],
    testCases: [
      { title: 'Test Case 1', input: 'pods = [[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]', output: '20' },
      { title: 'Test Case 2', input: 'pods = [[3, 12], [-2, 5], [-4, 1]]', output: '18' },
      { title: 'Test Case 3', input: 'pods = [[0, 0]]', output: '0' },
      { title: 'Test Case 4', input: 'pods = [[0, 0], [1, 1], [1, 0], [-1, 1]]', output: '4' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minCostConnectPods(int[][] pods) {
        int n = pods.length;
        int[] minDist = new int[n];
        Arrays.fill(minDist, Integer.MAX_VALUE);
        boolean[] vis = new boolean[n];
        minDist[0] = 0;
        int total = 0;
        for (int iter = 0; iter < n; iter++) {
            int u = -1;
            for (int i = 0; i < n; i++) {
                if (!vis[i] && (u == -1 || minDist[i] < minDist[u])) u = i;
            }
            vis[u] = true;
            total += minDist[u];
            for (int v = 0; v < n; v++) {
                if (!vis[v]) {
                    int d = Math.abs(pods[u][0] - pods[v][0]) + Math.abs(pods[u][1] - pods[v][1]);
                    if (d < minDist[v]) minDist[v] = d;
                }
            }
        }
        return total;
    }
}`,
    pythonSolution: `def minCostConnectPods(pods):
    n = len(pods)
    min_dist = [float('inf')] * n
    vis = [False] * n
    min_dist[0] = 0
    total = 0
    for _ in range(n):
        u = min((i for i in range(n) if not vis[i]), key=lambda i: min_dist[i])
        vis[u] = True
        total += min_dist[u]
        ux, uy = pods[u]
        for v in range(n):
            if not vis[v]:
                d = abs(ux - pods[v][0]) + abs(uy - pods[v][1])
                if d < min_dist[v]:
                    min_dist[v] = d
    return total`
  }
];
