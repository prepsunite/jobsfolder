export const KPMG_QUESTIONS = [
  {
    number: 1,
    title: 'Tax Bracket Marginal Calculator',
    fnName: 'computeMarginalTax',
    difficulty: 'Easy',
    description: 'In a KPMG Tax Compliance Engine, progressive brackets are given as a sorted list <code>brackets</code> of <code>[threshold, ratePercent]</code> pairs (with <code>brackets[0][0] == 0</code>). Income between <code>brackets[i][0]</code> and <code>brackets[i + 1][0]</code> is taxed at <code>brackets[i][1]%</code>, and income above the last threshold is taxed at the last rate. Return <code>floor(totalTax)</code> using integer division <code>totalWeighted // 100</code>.',
    constraints: ['0 <= income <= 10^8', '1 <= brackets.length <= 10'],
    testCases: [
      { title: 'Test Case 1', input: 'income = 60000, brackets = [[0, 10], [10000, 20], [50000, 30]]', output: '12000' },
      { title: 'Test Case 2', input: 'income = 5000, brackets = [[0, 10], [10000, 20]]', output: '500' },
      { title: 'Test Case 3', input: 'income = 0, brackets = [[0, 15]]', output: '0' },
      { title: 'Test Case 4', input: 'income = 25005, brackets = [[0, 5], [20000, 15]]', output: '1750' }
    ],
    javaSolution: `public class Solution {
    public static long computeMarginalTax(long income, int[][] brackets) {
        long weighted = 0;
        for (int i = 0; i < brackets.length; i++) {
            long lo = brackets[i][0];
            long hi = (i + 1 < brackets.length) ? brackets[i + 1][0] : income;
            if (income <= lo) break;
            long slice = Math.min(income, hi) - lo;
            weighted += slice * brackets[i][1];
        }
        return weighted / 100;
    }
}`,
    pythonSolution: `def computeMarginalTax(income, brackets):
    weighted = 0
    for i, (lo, rate) in enumerate(brackets):
        if income <= lo:
            break
        hi = brackets[i + 1][0] if i + 1 < len(brackets) else income
        weighted += (min(income, hi) - lo) * rate
    return weighted // 100`
  },
  {
    number: 2,
    title: 'Cyber Packet Checksum XOR',
    fnName: 'verifyPacketParity',
    difficulty: 'Easy',
    description: 'Given an integer array of packet bytes <code>bytes</code> and an expected parity byte <code>expectedXor</code>, return <code>true</code> if the bitwise XOR of all elements in <code>bytes</code> equals <code>expectedXor</code>, else <code>false</code>.',
    constraints: ['1 <= bytes.length <= 10^5', '0 <= bytes[i] <= 255'],
    testCases: [
      { title: 'Test Case 1', input: 'bytes = [12, 25, 9], expectedXor = 28', output: 'true' },
      { title: 'Test Case 2', input: 'bytes = [1, 2, 3], expectedXor = 1', output: 'false' },
      { title: 'Test Case 3', input: 'bytes = [42], expectedXor = 42', output: 'true' },
      { title: 'Test Case 4', input: 'bytes = [255, 255], expectedXor = 0', output: 'true' }
    ],
    javaSolution: `public class Solution {
    public static boolean verifyPacketParity(int[] bytes, int expectedXor) {
        int xor = 0;
        for (int b : bytes) xor ^= b;
        return xor == expectedXor;
    }
}`,
    pythonSolution: `def verifyPacketParity(bytes, expectedXor):
    xor = 0
    for b in bytes:
        xor ^= b
    return xor == expectedXor`
  },
  {
    number: 3,
    title: 'Ledger Entry Sign Alternation',
    fnName: 'isAlternatingLedger',
    difficulty: 'Easy',
    description: 'Given a non-zero integer array <code>flows</code> representing ledger debits and credits, return <code>true</code> if every adjacent pair of entries has opposite signs, else <code>false</code>.',
    constraints: ['1 <= flows.length <= 10^5', 'flows[i] != 0'],
    testCases: [
      { title: 'Test Case 1', input: 'flows = [10, -5, 8, -2]', output: 'true' },
      { title: 'Test Case 2', input: 'flows = [10, 20, -5]', output: 'false' },
      { title: 'Test Case 3', input: 'flows = [-99]', output: 'true' },
      { title: 'Test Case 4', input: 'flows = [-1, 2, -3, -4]', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean isAlternatingLedger(int[] flows) {
        for (int i = 1; i < flows.length; i++) {
            if ((flows[i - 1] > 0) == (flows[i] > 0)) return false;
        }
        return true;
    }
}`,
    pythonSolution: `def isAlternatingLedger(flows):
    for i in range(1, len(flows)):
        if (flows[i - 1] > 0) == (flows[i] > 0):
            return False
    return True`
  },
  {
    number: 4,
    title: 'Duplicate Tax ID Scanner',
    fnName: 'countDuplicateTaxIds',
    difficulty: 'Easy',
    description: 'Given a list of taxpayer identifier strings <code>taxIds</code>, return the count of distinct tax IDs that appear two or more times.',
    constraints: ['1 <= taxIds.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'taxIds = ["TX1", "TX2", "TX1", "TX3", "TX2", "TX2"]', output: '2' },
      { title: 'Test Case 2', input: 'taxIds = ["A", "B", "C"]', output: '0' },
      { title: 'Test Case 3', input: 'taxIds = ["K9", "K9", "K9"]', output: '1' },
      { title: 'Test Case 4', input: 'taxIds = ["ID1", "ID2", "ID1", "ID4", "ID4", "ID5"]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countDuplicateTaxIds(String[] taxIds) {
        Map<String, Integer> freq = new HashMap<>();
        for (String id : taxIds) freq.put(id, freq.getOrDefault(id, 0) + 1);
        int dupes = 0;
        for (int c : freq.values()) if (c >= 2) dupes++;
        return dupes;
    }
}`,
    pythonSolution: `from collections import Counter
def countDuplicateTaxIds(taxIds):
    return sum(1 for c in Counter(taxIds).values() if c >= 2)`
  },
  {
    number: 5,
    title: 'Firewall IPv4 Segment Validator',
    fnName: 'isValidIpv4Segment',
    difficulty: 'Easy',
    description: 'Given a string <code>ip</code> from a cyber telemetry log, return <code>true</code> if it is a valid IPv4 address (4 dot-separated decimal integers from <code>0</code> to <code>255</code> with no leading zeros on multi-digit numbers and no signs/whitespace), else <code>false</code>.',
    constraints: ['1 <= ip.length <= 50'],
    testCases: [
      { title: 'Test Case 1', input: 'ip = "192.168.1.1"', output: 'true' },
      { title: 'Test Case 2', input: 'ip = "255.0.0.1"', output: 'true' },
      { title: 'Test Case 3', input: 'ip = "192.168.01.1"', output: 'false' },
      { title: 'Test Case 4', input: 'ip = "256.10.10.1"', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean isValidIpv4Segment(String ip) {
        String[] parts = ip.split("\\\\.", -1);
        if (parts.length != 4) return false;
        for (String p : parts) {
            if (p.isEmpty() || p.length() > 3) return false;
            if (p.length() > 1 && p.charAt(0) == '0') return false;
            int val = 0;
            for (int i = 0; i < p.length(); i++) {
                char c = p.charAt(i);
                if (c < '0' || c > '9') return false;
                val = val * 10 + (c - '0');
            }
            if (val > 255) return false;
        }
        return true;
    }
}`,
    pythonSolution: `def isValidIpv4Segment(ip):
    parts = ip.split('.')
    if len(parts) != 4:
        return False
    for p in parts:
        if not p or len(p) > 3 or not p.isdigit():
            return False
        if len(p) > 1 and p[0] == '0':
            return False
        if int(p) > 255:
            return False
    return True`
  },
  {
    number: 6,
    title: 'Compliance Hash Character Balance',
    fnName: 'areAuditStringsIsomorphic',
    difficulty: 'Easy',
    description: 'Given two strings <code>s</code> and <code>t</code> of equal length, return <code>true</code> if there exists a one-to-one (bijective) character mapping that transforms <code>s</code> into <code>t</code>, else <code>false</code>.',
    constraints: ['1 <= s.length == t.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 's = "egg", t = "add"', output: 'true' },
      { title: 'Test Case 2', input: 's = "foo", t = "bar"', output: 'false' },
      { title: 'Test Case 3', input: 's = "paper", t = "title"', output: 'true' },
      { title: 'Test Case 4', input: 's = "ab", t = "aa"', output: 'false' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean areAuditStringsIsomorphic(String s, String t) {
        Map<Character, Character> s2t = new HashMap<>();
        Map<Character, Character> t2s = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char a = s.charAt(i), b = t.charAt(i);
            if (s2t.containsKey(a) && s2t.get(a) != b) return false;
            if (t2s.containsKey(b) && t2s.get(b) != a) return false;
            s2t.put(a, b);
            t2s.put(b, a);
        }
        return true;
    }
}`,
    pythonSolution: `def areAuditStringsIsomorphic(s, t):
    s2t, t2s = {}, {}
    for a, b in zip(s, t):
        if s2t.get(a, b) != b or t2s.get(b, a) != a:
            return False
        s2t[a] = b
        t2s[b] = a
    return True`
  },
  {
    number: 7,
    title: 'SOC Alert Severity Majority',
    fnName: 'findMajorAlertType',
    difficulty: 'Easy',
    description: 'Given an integer array of SOC alert codes <code>alerts</code> where a single alert code is guaranteed to appear strictly more than <code>floor(n / 2)</code> times, return that majority alert code.',
    constraints: ['1 <= alerts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'alerts = [3, 2, 3]', output: '3' },
      { title: 'Test Case 2', input: 'alerts = [2, 2, 1, 1, 1, 2, 2]', output: '2' },
      { title: 'Test Case 3', input: 'alerts = [99]', output: '99' },
      { title: 'Test Case 4', input: 'alerts = [5, 5, 4, 5, 6]', output: '5' }
    ],
    javaSolution: `public class Solution {
    public static int findMajorAlertType(int[] alerts) {
        int cand = 0, cnt = 0;
        for (int a : alerts) {
            if (cnt == 0) cand = a;
            cnt += (a == cand) ? 1 : -1;
        }
        return cand;
    }
}`,
    pythonSolution: `def findMajorAlertType(alerts):
    cand = cnt = 0
    for a in alerts:
        if cnt == 0:
            cand = a
        cnt += 1 if a == cand else -1
    return cand`
  },
  {
    number: 8,
    title: 'Tax Invoice Prefix Total',
    fnName: 'rangeTaxSum',
    difficulty: 'Easy',
    description: 'Given an integer array of daily tax liabilities <code>taxes</code> and a list of inclusive index range queries <code>queries</code> <code>[l, r]</code>, return a list containing the sum of <code>taxes[l..r]</code> for each query.',
    constraints: ['1 <= taxes.length <= 10^5', '1 <= queries.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'taxes = [10, 20, 30, 40], queries = [[0, 2], [1, 3], [2, 2]]', output: '[60, 90, 30]' },
      { title: 'Test Case 2', input: 'taxes = [-2, 0, 3, -5, 2, -1], queries = [[0, 2], [2, 5], [0, 5]]', output: '[1, -1, -3]' },
      { title: 'Test Case 3', input: 'taxes = [5], queries = [[0, 0]]', output: '[5]' },
      { title: 'Test Case 4', input: 'taxes = [1, 2, 3], queries = [[0, 1], [1, 2]]', output: '[3, 5]' }
    ],
    javaSolution: `public class Solution {
    public static long[] rangeTaxSum(int[] taxes, int[][] queries) {
        long[] pref = new long[taxes.length + 1];
        for (int i = 0; i < taxes.length; i++) pref[i + 1] = pref[i] + taxes[i];
        long[] res = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            res[i] = pref[queries[i][1] + 1] - pref[queries[i][0]];
        }
        return res;
    }
}`,
    pythonSolution: `def rangeTaxSum(taxes, queries):
    pref = [0]
    for t in taxes:
        pref.append(pref[-1] + t)
    return [pref[r + 1] - pref[l] for l, r in queries]`
  },
  {
    number: 9,
    title: 'Cyber Key Bit Rotation Match',
    fnName: 'isPowerOfTwoMask',
    difficulty: 'Easy',
    description: 'Given an integer permission mask <code>mask</code>, return <code>true</code> if it is strictly positive and has exactly one bit set (i.e., is a power of two), else <code>false</code>.',
    constraints: ['-10^9 <= mask <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'mask = 16', output: 'true' },
      { title: 'Test Case 2', input: 'mask = 18', output: 'false' },
      { title: 'Test Case 3', input: 'mask = 1', output: 'true' },
      { title: 'Test Case 4', input: 'mask = 0', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean isPowerOfTwoMask(int mask) {
        return mask > 0 && (mask & (mask - 1)) == 0;
    }
}`,
    pythonSolution: `def isPowerOfTwoMask(mask):
    return mask > 0 and (mask & (mask - 1)) == 0`
  },
  {
    number: 10,
    title: 'Ledger Rounding Discrepancy',
    fnName: 'netRoundingDrift',
    difficulty: 'Easy',
    description: 'In a ledger integrity check, each non-negative cent amount <code>x</code> in <code>amounts</code> is rounded to the nearest multiple of <code>100</code> (half-up: <code>((x + 50) // 100) * 100</code>). Return the net drift <code>sum(rounded - x)</code> across all entries.',
    constraints: ['1 <= amounts.length <= 10^5', '0 <= amounts[i] <= 10^7'],
    testCases: [
      { title: 'Test Case 1', input: 'amounts = [149, 150, 225]', output: '-24' },
      { title: 'Test Case 2', input: 'amounts = [100, 200, 300]', output: '0' },
      { title: 'Test Case 3', input: 'amounts = [49, 49]', output: '-98' },
      { title: 'Test Case 4', input: 'amounts = [50, 150, 250]', output: '150' }
    ],
    javaSolution: `public class Solution {
    public static long netRoundingDrift(int[] amounts) {
        long drift = 0;
        for (int x : amounts) {
            long rounded = ((x + 50L) / 100L) * 100L;
            drift += rounded - x;
        }
        return drift;
    }
}`,
    pythonSolution: `def netRoundingDrift(amounts):
    return sum((((x + 50) // 100) * 100) - x for x in amounts)`
  },
  {
    number: 11,
    title: 'Subarray Tax Threshold Counter',
    fnName: 'countSubarraysWithSumK',
    difficulty: 'Medium',
    description: 'Given an integer array <code>entries</code> (which may contain negative adjustments) and an integer target <code>k</code>, return the total number of contiguous subarrays whose elements sum to <code>k</code>.',
    constraints: ['1 <= entries.length <= 10^5', '-10^9 <= k <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'entries = [1, 1, 1], k = 2', output: '2' },
      { title: 'Test Case 2', input: 'entries = [1, 2, 3], k = 3', output: '2' },
      { title: 'Test Case 3', input: 'entries = [3, 4, 7, 2, -3, 1, 4, 2], k = 7', output: '4' },
      { title: 'Test Case 4', input: 'entries = [1, -1, 0], k = 0', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countSubarraysWithSumK(int[] entries, int k) {
        Map<Long, Long> cnt = new HashMap<>();
        cnt.put(0L, 1L);
        long pref = 0, ans = 0;
        for (int x : entries) {
            pref += x;
            ans += cnt.getOrDefault(pref - k, 0L);
            cnt.put(pref, cnt.getOrDefault(pref, 0L) + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import defaultdict
def countSubarraysWithSumK(entries, k):
    cnt = defaultdict(int)
    cnt[0] = 1
    pref = ans = 0
    for x in entries:
        pref += x
        ans += cnt[pref - k]
        cnt[pref] += 1
    return ans`
  },
  {
    number: 12,
    title: 'Cyber Intrusion Log Deduplicator',
    fnName: 'dedupeWithinCooldown',
    difficulty: 'Medium',
    description: 'Given a chronologically sorted list of cyber alerts <code>events</code> where each item is <code>[timestamp, ip]</code> and an integer <code>cooldown</code>, an alert is accepted only if that <code>ip</code> has not been accepted within the last <code>cooldown</code> seconds (i.e. <code>timestamp - lastAccepted &gt;= cooldown</code>). Return the list of accepted <code>[timestamp, ip]</code> entries.',
    constraints: ['1 <= events.length <= 10^4', '1 <= cooldown <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'events = [[1, "10.0.0.1"], [2, "10.0.0.2"], [5, "10.0.0.1"], [11, "10.0.0.1"]], cooldown = 10', output: '[[1, "10.0.0.1"], [2, "10.0.0.2"], [11, "10.0.0.1"]]' },
      { title: 'Test Case 2', input: 'events = [[0, "1.1.1.1"], [4, "1.1.1.1"], [5, "1.1.1.1"]], cooldown = 5', output: '[[0, "1.1.1.1"], [5, "1.1.1.1"]]' },
      { title: 'Test Case 3', input: 'events = [[3, "8.8.8.8"]], cooldown = 100', output: '[[3, "8.8.8.8"]]' },
      { title: 'Test Case 4', input: 'events = [[1, "a"], [2, "a"], [3, "a"]], cooldown = 1', output: '[[1, "a"], [2, "a"], [3, "a"]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<List<Object>> dedupeWithinCooldown(List<List<Object>> events, int cooldown) {
        Map<String, Integer> last = new HashMap<>();
        List<List<Object>> res = new ArrayList<>();
        for (List<Object> ev : events) {
            int ts = ((Number) ev.get(0)).intValue();
            String ip = (String) ev.get(1);
            if (!last.containsKey(ip) || ts - last.get(ip) >= cooldown) {
                last.put(ip, ts);
                res.add(ev);
            }
        }
        return res;
    }
}`,
    pythonSolution: `def dedupeWithinCooldown(events, cooldown):
    last = {}
    res = []
    for ts, ip in events:
        if ip not in last or ts - last[ip] >= cooldown:
            last[ip] = ts
            res.append([ts, ip])
    return res`
  },
  {
    number: 13,
    title: 'Missing Ledger Pair Finder',
    fnName: 'findTwoMissingLedgers',
    difficulty: 'Medium',
    description: 'An audit sequence originally numbered <code>1</code> through <code>n</code> has <code>2</code> entries missing, leaving an array <code>nums</code> of length <code>n - 2</code> with distinct elements. Return the two missing integers sorted in ascending order.',
    constraints: ['1 <= nums.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [1, 3, 5]', output: '[2, 4]' },
      { title: 'Test Case 2', input: 'nums = [2, 3]', output: '[1, 4]' },
      { title: 'Test Case 3', input: 'nums = [1]', output: '[2, 3]' },
      { title: 'Test Case 4', input: 'nums = [4, 2, 1, 6]', output: '[3, 5]' }
    ],
    javaSolution: `public class Solution {
    public static int[] findTwoMissingLedgers(int[] nums) {
        int n = nums.length + 2;
        int xor = 0;
        for (int i = 1; i <= n; i++) xor ^= i;
        for (int x : nums) xor ^= x;
        int diff = xor & (-xor);
        int a = 0, b = 0;
        for (int i = 1; i <= n; i++) {
            if ((i & diff) != 0) a ^= i;
            else b ^= i;
        }
        for (int x : nums) {
            if ((x & diff) != 0) a ^= x;
            else b ^= x;
        }
        return a < b ? new int[]{a, b} : new int[]{b, a};
    }
}`,
    pythonSolution: `def findTwoMissingLedgers(nums):
    n = len(nums) + 2
    xor = 0
    for i in range(1, n + 1):
        xor ^= i
    for x in nums:
        xor ^= x
    diff = xor & -xor
    a = b = 0
    for i in range(1, n + 1):
        if i & diff: a ^= i
        else: b ^= i
    for x in nums:
        if x & diff: a ^= x
        else: b ^= x
    return [min(a, b), max(a, b)]`
  },
  {
    number: 14,
    title: 'Tax Code Frequency Ranker',
    fnName: 'sortCharsByLogFreq',
    difficulty: 'Medium',
    description: 'Given a string <code>s</code> of audit event symbols, sort its characters in decreasing order of frequency. Characters with the same frequency must be ordered lexicographically ascending.',
    constraints: ['1 <= s.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 's = "tree"', output: 'eert' },
      { title: 'Test Case 2', input: 's = "cccaaa"', output: 'aaaccc' },
      { title: 'Test Case 3', input: 's = "Aabb"', output: 'bbAa' },
      { title: 'Test Case 4', input: 's = "kpmg"', output: 'gkmp' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String sortCharsByLogFreq(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }
        List<Character> chars = new ArrayList<>(freq.keySet());
        chars.sort((a, b) -> {
            int fa = freq.get(a), fb = freq.get(b);
            return fa != fb ? Integer.compare(fb, fa) : Character.compare(a, b);
        });
        StringBuilder sb = new StringBuilder();
        for (char c : chars) {
            int count = freq.get(c);
            for (int i = 0; i < count; i++) sb.append(c);
        }
        return sb.toString();
    }
}`,
    pythonSolution: `from collections import Counter
def sortCharsByLogFreq(s):
    freq = Counter(s)
    return ''.join(ch * cnt for ch, cnt in sorted(freq.items(), key=lambda x: (-x[1], x[0])))`
  },
  {
    number: 15,
    title: 'Zero-Trust Bitwise AND Range',
    fnName: 'rangeBitwiseAnd',
    difficulty: 'Medium',
    description: 'Given two integers <code>left</code> and <code>right</code> representing a range of security token masks <code>[left, right]</code>, return the bitwise AND of all integers in this inclusive range.',
    constraints: ['0 <= left <= right <= 2^31 - 1'],
    testCases: [
      { title: 'Test Case 1', input: 'left = 5, right = 7', output: '4' },
      { title: 'Test Case 2', input: 'left = 0, right = 0', output: '0' },
      { title: 'Test Case 3', input: 'left = 1, right = 2147483647', output: '0' },
      { title: 'Test Case 4', input: 'left = 12, right = 15', output: '12' }
    ],
    javaSolution: `public class Solution {
    public static int rangeBitwiseAnd(int left, int right) {
        int shift = 0;
        while (left < right) {
            left >>= 1;
            right >>= 1;
            shift++;
        }
        return left << shift;
    }
}`,
    pythonSolution: `def rangeBitwiseAnd(left, right):
    shift = 0
    while left < right:
        left >>= 1
        right >>= 1
        shift += 1
    return left << shift`
  },
  {
    number: 16,
    title: 'Cyber Burst Sliding Window',
    fnName: 'longestUniqueAlertWindow',
    difficulty: 'Medium',
    description: 'Given an integer array of alert codes <code>alerts</code>, return the length of the longest contiguous subarray in which all alert codes are distinct.',
    constraints: ['0 <= alerts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'alerts = [1, 2, 3, 1, 2, 4, 5]', output: '5' },
      { title: 'Test Case 2', input: 'alerts = [7, 7, 7, 7]', output: '1' },
      { title: 'Test Case 3', input: 'alerts = [10, 20, 30, 40]', output: '4' },
      { title: 'Test Case 4', input: 'alerts = []', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestUniqueAlertWindow(int[] alerts) {
        Map<Integer, Integer> last = new HashMap<>();
        int l = 0, best = 0;
        for (int r = 0; r < alerts.length; r++) {
            if (last.containsKey(alerts[r])) {
                l = Math.max(l, last.get(alerts[r]) + 1);
            }
            last.put(alerts[r], r);
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def longestUniqueAlertWindow(alerts):
    last = {}
    l = best = 0
    for r, x in enumerate(alerts):
        if x in last and last[x] >= l:
            l = last[x] + 1
        last[x] = r
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 17,
    title: 'Anomalous Traffic Ratio Window',
    fnName: 'maxOnesAfterKFlips',
    difficulty: 'Medium',
    description: 'Given a binary array <code>traffic</code> (<code>1</code> for flagged packet, <code>0</code> for normal) and an integer <code>k</code>, return the maximum length of a contiguous subarray containing at most <code>k</code> zeros.',
    constraints: ['1 <= traffic.length <= 10^5', '0 <= k <= traffic.length'],
    testCases: [
      { title: 'Test Case 1', input: 'traffic = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2', output: '6' },
      { title: 'Test Case 2', input: 'traffic = [0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1], k = 3', output: '10' },
      { title: 'Test Case 3', input: 'traffic = [0, 0, 0], k = 0', output: '0' },
      { title: 'Test Case 4', input: 'traffic = [1, 0, 1, 0, 1], k = 2', output: '5' }
    ],
    javaSolution: `public class Solution {
    public static int maxOnesAfterKFlips(int[] traffic, int k) {
        int l = 0, zeros = 0, best = 0;
        for (int r = 0; r < traffic.length; r++) {
            if (traffic[r] == 0) zeros++;
            while (zeros > k) {
                if (traffic[l++] == 0) zeros--;
            }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def maxOnesAfterKFlips(traffic, k):
    l = zeros = best = 0
    for r, x in enumerate(traffic):
        if x == 0:
            zeros += 1
        while zeros > k:
            if traffic[l] == 0:
                zeros -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 18,
    title: 'Ledger Triplet Zero Balance',
    fnName: 'countZeroTriplets',
    difficulty: 'Medium',
    description: 'Given an integer array <code>vals</code>, count how many unique value triplets <code>[a, b, c]</code> (with <code>a &lt;= b &lt;= c</code>) from three distinct indices satisfy <code>a + b + c == 0</code>.',
    constraints: ['3 <= vals.length <= 3000'],
    testCases: [
      { title: 'Test Case 1', input: 'vals = [-1, 0, 1, 2, -1, -4]', output: '2' },
      { title: 'Test Case 2', input: 'vals = [0, 1, 1]', output: '0' },
      { title: 'Test Case 3', input: 'vals = [0, 0, 0, 0]', output: '1' },
      { title: 'Test Case 4', input: 'vals = [-2, 0, 1, 1, 2]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countZeroTriplets(int[] vals) {
        Arrays.sort(vals);
        int count = 0, n = vals.length;
        for (int i = 0; i < n - 2; i++) {
            if (i > 0 && vals[i] == vals[i - 1]) continue;
            int l = i + 1, r = n - 1;
            while (l < r) {
                long s = (long) vals[i] + vals[l] + vals[r];
                if (s == 0) {
                    count++;
                    l++; r--;
                    while (l < r && vals[l] == vals[l - 1]) l++;
                    while (l < r && vals[r] == vals[r + 1]) r--;
                } else if (s < 0) l++;
                else r--;
            }
        }
        return count;
    }
}`,
    pythonSolution: `def countZeroTriplets(vals):
    a = sorted(vals)
    n = len(a)
    count = 0
    for i in range(n - 2):
        if i > 0 and a[i] == a[i - 1]:
            continue
        l, r = i + 1, n - 1
        while l < r:
            s = a[i] + a[l] + a[r]
            if s == 0:
                count += 1
                l += 1
                r -= 1
                while l < r and a[l] == a[l - 1]: l += 1
                while l < r and a[r] == a[r + 1]: r -= 1
            elif s < 0:
                l += 1
            else:
                r -= 1
    return count`
  },
  {
    number: 19,
    title: 'Tax Audit Pair Closest Target',
    fnName: 'closestTaxPairSum',
    difficulty: 'Medium',
    description: 'Given an integer array <code>amounts</code> (length at least 2) and an integer <code>target</code>, find two distinct indices whose element sum is closest to <code>target</code> and return that sum. If two sums are equally close to <code>target</code>, return the smaller sum.',
    constraints: ['2 <= amounts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'amounts = [-1, 2, 1, -4], target = 1', output: '1' },
      { title: 'Test Case 2', input: 'amounts = [10, 22, 28, 29, 30, 40], target = 54', output: '52' },
      { title: 'Test Case 3', input: 'amounts = [1, 5, 9], target = 8', output: '6' },
      { title: 'Test Case 4', input: 'amounts = [-5, -2, 3, 7], target = 0', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int closestTaxPairSum(int[] amounts, int target) {
        Arrays.sort(amounts);
        int l = 0, r = amounts.length - 1;
        int bestSum = amounts[l] + amounts[r];
        while (l < r) {
            int s = amounts[l] + amounts[r];
            int diff = Math.abs(s - target);
            int bestDiff = Math.abs(bestSum - target);
            if (diff < bestDiff || (diff == bestDiff && s < bestSum)) {
                bestSum = s;
            }
            if (s < target) l++;
            else if (s > target) r--;
            else return target;
        }
        return bestSum;
    }
}`,
    pythonSolution: `def closestTaxPairSum(amounts, target):
    a = sorted(amounts)
    l, r = 0, len(a) - 1
    best = a[l] + a[r]
    while l < r:
        s = a[l] + a[r]
        if abs(s - target) < abs(best - target) or (abs(s - target) == abs(best - target) and s < best):
            best = s
        if s < target:
            l += 1
        elif s > target:
            r -= 1
        else:
            return target
    return best`
  },
  {
    number: 20,
    title: 'Binary Search Risk Cutoff',
    fnName: 'findFirstExceedingThreshold',
    difficulty: 'Medium',
    description: 'Given a non-decreasing sorted array of risk values <code>risks</code> and a threshold <code>limit</code>, return the smallest index <code>i</code> such that <code>risks[i] &gt; limit</code>, or <code>-1</code> if no element exceeds <code>limit</code>.',
    constraints: ['1 <= risks.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'risks = [1, 3, 5, 5, 8, 12], limit = 5', output: '4' },
      { title: 'Test Case 2', input: 'risks = [2, 4, 6], limit = 6', output: '-1' },
      { title: 'Test Case 3', input: 'risks = [10, 20, 30], limit = 0', output: '0' },
      { title: 'Test Case 4', input: 'risks = [5, 5, 5], limit = 4', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int findFirstExceedingThreshold(int[] risks, int limit) {
        int l = 0, r = risks.length;
        while (l < r) {
            int m = l + (r - l) / 2;
            if (risks[m] > limit) r = m;
            else l = m + 1;
        }
        return l < risks.length ? l : -1;
    }
}`,
    pythonSolution: `import bisect
def findFirstExceedingThreshold(risks, limit):
    idx = bisect.bisect_right(risks, limit)
    return idx if idx < len(risks) else -1`
  },
  {
    number: 21,
    title: 'K-th Smallest Ledger Entry',
    fnName: 'kthSmallestInMatrix',
    difficulty: 'Medium',
    description: 'Given an <code>n x n</code> matrix <code>mat</code> where every row and every column is sorted in non-decreasing order, return the <code>k</code>-th smallest element (<code>1</code>-indexed) in the matrix.',
    constraints: ['1 <= n <= 300', '1 <= k <= n^2'],
    testCases: [
      { title: 'Test Case 1', input: 'mat = [[1, 5, 9], [10, 11, 13], [12, 13, 15]], k = 8', output: '13' },
      { title: 'Test Case 2', input: 'mat = [[-5]], k = 1', output: '-5' },
      { title: 'Test Case 3', input: 'mat = [[1, 2], [1, 3]], k = 2', output: '1' },
      { title: 'Test Case 4', input: 'mat = [[1, 4, 7], [2, 5, 8], [3, 6, 9]], k = 5', output: '5' }
    ],
    javaSolution: `public class Solution {
    public static int kthSmallestInMatrix(int[][] mat, int k) {
        int n = mat.length;
        int lo = mat[0][0], hi = mat[n - 1][n - 1];
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int cnt = 0, r = n - 1, c = 0;
            while (r >= 0 && c < n) {
                if (mat[r][c] <= mid) { cnt += r + 1; c++; }
                else r--;
            }
            if (cnt >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def kthSmallestInMatrix(mat, k):
    n = len(mat)
    lo, hi = mat[0][0], mat[-1][-1]
    while lo < hi:
        mid = (lo + hi) // 2
        cnt, r, c = 0, n - 1, 0
        while r >= 0 and c < n:
            if mat[r][c] <= mid:
                cnt += r + 1
                c += 1
            else:
                r -= 1
        if cnt >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 22,
    title: 'Bracketed SQL Audit Query Check',
    fnName: 'isBalancedAuditExpr',
    difficulty: 'Medium',
    description: 'Given an audit expression string <code>expr</code> containing letters, digits, spaces, and brackets <code>()[]{}</code>, return <code>true</code> if all brackets are properly matched and nested, else <code>false</code>.',
    constraints: ['1 <= expr.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'expr = "(a + [b * {c}])"', output: 'true' },
      { title: 'Test Case 2', input: 'expr = "([)]"', output: 'false' },
      { title: 'Test Case 3', input: 'expr = "{[()]}"', output: 'true' },
      { title: 'Test Case 4', input: 'expr = "((x)"', output: 'false' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean isBalancedAuditExpr(String expr) {
        Deque<Character> st = new ArrayDeque<>();
        for (int i = 0; i < expr.length(); i++) {
            char c = expr.charAt(i);
            if (c == '(' || c == '[' || c == '{') st.push(c);
            else if (c == ')' || c == ']' || c == '}') {
                if (st.isEmpty()) return false;
                char top = st.pop();
                if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{')) return false;
            }
        }
        return st.isEmpty();
    }
}`,
    pythonSolution: `def isBalancedAuditExpr(expr):
    match = {')': '(', ']': '[', '}': '{'}
    st = []
    for c in expr:
        if c in '([{':
            st.append(c)
        elif c in match:
            if not st or st[-1] != match[c]:
                return False
            st.pop()
    return not st`
  },
  {
    number: 23,
    title: 'Cyber Log Path Canonicalizer',
    fnName: 'canonicalizeLogPath',
    difficulty: 'Medium',
    description: 'Given a Unix-style audit log file path <code>path</code>, simplify it to its canonical form by resolving <code>"."</code>, <code>".."</code>, collapsing consecutive slashes, and omitting any trailing slash (except root <code>"/"</code>).',
    constraints: ['1 <= path.length <= 3000'],
    testCases: [
      { title: 'Test Case 1', input: 'path = "/var//log/../audit/./2025/"', output: '/var/audit/2025' },
      { title: 'Test Case 2', input: 'path = "/../"', output: '/' },
      { title: 'Test Case 3', input: 'path = "/home//foo/"', output: '/home/foo' },
      { title: 'Test Case 4', input: 'path = "/a/./b/../../c/"', output: '/c' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String canonicalizeLogPath(String path) {
        Deque<String> st = new ArrayDeque<>();
        for (String part : path.split("/")) {
            if (part.isEmpty() || part.equals(".")) continue;
            if (part.equals("..")) {
                if (!st.isEmpty()) st.removeLast();
            } else {
                st.addLast(part);
            }
        }
        return "/" + String.join("/", st);
    }
}`,
    pythonSolution: `def canonicalizeLogPath(path):
    st = []
    for part in path.split('/'):
        if not part or part == '.':
            continue
        if part == '..':
            if st:
                st.pop()
        else:
            st.append(part)
    return '/' + '/'.join(st)`
  },
  {
    number: 24,
    title: 'Stock Ledger Span Analyzer',
    fnName: 'calculateRiskSpans',
    difficulty: 'Medium',
    description: 'Given daily asset risk prices <code>prices</code>, the span on day <code>i</code> is the maximum number of consecutive days ending at day <code>i</code> (including day <code>i</code>) where the price was less than or equal to <code>prices[i]</code>. Return the array of spans.',
    constraints: ['1 <= prices.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [100, 80, 60, 70, 60, 75, 85]', output: '[1, 1, 1, 2, 1, 4, 6]' },
      { title: 'Test Case 2', input: 'prices = [10, 20, 30, 40]', output: '[1, 2, 3, 4]' },
      { title: 'Test Case 3', input: 'prices = [50, 40, 30]', output: '[1, 1, 1]' },
      { title: 'Test Case 4', input: 'prices = [30, 30, 30]', output: '[1, 2, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] calculateRiskSpans(int[] prices) {
        int n = prices.length;
        int[] span = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && prices[st.peek()] <= prices[i]) st.pop();
            span[i] = st.isEmpty() ? i + 1 : i - st.peek();
            st.push(i);
        }
        return span;
    }
}`,
    pythonSolution: `def calculateRiskSpans(prices):
    st = []
    span = [0] * len(prices)
    for i, p in enumerate(prices):
        while st and prices[st[-1]] <= p:
            st.pop()
        span[i] = i + 1 if not st else i - st[-1]
        st.append(i)
    return span`
  },
  {
    number: 25,
    title: 'Tax Filing Window Intersection',
    fnName: 'intersectFilingWindows',
    difficulty: 'Medium',
    description: 'Given two sorted lists of pairwise disjoint closed time intervals <code>slotsA</code> and <code>slotsB</code>, return the sorted list of their closed intersections <code>[start, end]</code>.',
    constraints: ['0 <= slotsA.length, slotsB.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'slotsA = [[0, 2], [5, 10], [13, 23], [24, 25]], slotsB = [[1, 5], [8, 12], [15, 24], [25, 26]]', output: '[[1, 2], [5, 5], [8, 10], [15, 23], [24, 24], [25, 25]]' },
      { title: 'Test Case 2', input: 'slotsA = [[1, 3], [5, 9]], slotsB = []', output: '[]' },
      { title: 'Test Case 3', input: 'slotsA = [[1, 7]], slotsB = [[3, 10]]', output: '[[3, 7]]' },
      { title: 'Test Case 4', input: 'slotsA = [[1, 2], [5, 6]], slotsB = [[3, 4]]', output: '[]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] intersectFilingWindows(int[][] slotsA, int[][] slotsB) {
        List<int[]> res = new ArrayList<>();
        int i = 0, j = 0;
        while (i < slotsA.length && j < slotsB.length) {
            int lo = Math.max(slotsA[i][0], slotsB[j][0]);
            int hi = Math.min(slotsA[i][1], slotsB[j][1]);
            if (lo <= hi) res.add(new int[]{lo, hi});
            if (slotsA[i][1] < slotsB[j][1]) i++;
            else j++;
        }
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def intersectFilingWindows(slotsA, slotsB):
    res = []
    i = j = 0
    while i < len(slotsA) and j < len(slotsB):
        lo = max(slotsA[i][0], slotsB[j][0])
        hi = min(slotsA[i][1], slotsB[j][1])
        if lo <= hi:
            res.append([lo, hi])
        if slotsA[i][1] < slotsB[j][1]:
            i += 1
        else:
            j += 1
    return res`
  },
  {
    number: 26,
    title: 'Incident Response Greedy Dispatch',
    fnName: 'minResponseVehicles',
    difficulty: 'Medium',
    description: 'Cyber incidents have severity weights <code>weights</code>. Each response unit has max weight capacity <code>cap</code> and can handle at most <code>2</code> incidents simultaneously. Return the minimum number of response units required to assign all incidents.',
    constraints: ['1 <= weights.length <= 5 * 10^4', '1 <= weights[i] <= cap <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'weights = [3, 2, 2, 1], cap = 3', output: '3' },
      { title: 'Test Case 2', input: 'weights = [1, 2], cap = 3', output: '1' },
      { title: 'Test Case 3', input: 'weights = [3, 5, 3, 4], cap = 5', output: '4' },
      { title: 'Test Case 4', input: 'weights = [2, 4, 1, 3], cap = 5', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minResponseVehicles(int[] weights, int cap) {
        Arrays.sort(weights);
        int l = 0, r = weights.length - 1, units = 0;
        while (l <= r) {
            if (weights[l] + weights[r] <= cap) l++;
            r--;
            units++;
        }
        return units;
    }
}`,
    pythonSolution: `def minResponseVehicles(weights, cap):
    w = sorted(weights)
    l, r = 0, len(w) - 1
    units = 0
    while l <= r:
        if w[l] + w[r] <= cap:
            l += 1
        r -= 1
        units += 1
    return units`
  },
  {
    number: 27,
    title: 'Cyber Patch Bandwidth Scheduler',
    fnName: 'minCpuSlotsForAlerts',
    difficulty: 'Medium',
    description: 'Given a list of single-character uppercase alert task IDs <code>tasks</code> and a non-negative cooldown <code>n</code>, identical tasks must be separated by at least <code>n</code> time slots (1 task or idle per slot). Return the minimum total slots needed to finish all tasks.',
    constraints: ['1 <= tasks.length <= 10^4', '0 <= n <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'tasks = ["A", "A", "A", "B", "B", "B"], n = 2', output: '8' },
      { title: 'Test Case 2', input: 'tasks = ["A", "A", "A", "B", "B", "B"], n = 0', output: '6' },
      { title: 'Test Case 3', input: 'tasks = ["A", "A", "A", "A", "A", "A", "B", "C", "D", "E", "F", "G"], n = 2', output: '16' },
      { title: 'Test Case 4', input: 'tasks = ["X", "Y", "Z"], n = 3', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int minCpuSlotsForAlerts(String[] tasks, int n) {
        int[] freq = new int[26];
        int maxF = 0;
        for (String t : tasks) {
            int f = ++freq[t.charAt(0) - 'A'];
            if (f > maxF) maxF = f;
        }
        int maxCount = 0;
        for (int f : freq) if (f == maxF) maxCount++;
        return Math.max(tasks.length, (maxF - 1) * (n + 1) + maxCount);
    }
}`,
    pythonSolution: `from collections import Counter
def minCpuSlotsForAlerts(tasks, n):
    counts = Counter(tasks).values()
    max_f = max(counts)
    max_cnt = sum(1 for c in counts if c == max_f)
    return max(len(tasks), (max_f - 1) * (n + 1) + max_cnt)`
  },
  {
    number: 28,
    title: 'Rotate Compliance Matrix 90',
    fnName: 'rotateComplianceGrid',
    difficulty: 'Medium',
    description: 'Given an <code>n x n</code> 2D matrix <code>grid</code> representing compliance telemetry quadrants, return the matrix rotated <code>90</code> degrees clockwise.',
    constraints: ['1 <= n <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[[7, 4, 1], [8, 5, 2], [9, 6, 3]]' },
      { title: 'Test Case 2', input: 'grid = [[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]', output: '[[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]' },
      { title: 'Test Case 3', input: 'grid = [[1]]', output: '[[1]]' },
      { title: 'Test Case 4', input: 'grid = [[1, 2], [3, 4]]', output: '[[3, 1], [4, 2]]' }
    ],
    javaSolution: `public class Solution {
    public static int[][] rotateComplianceGrid(int[][] grid) {
        int n = grid.length;
        int[][] out = new int[n][n];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                out[c][n - 1 - r] = grid[r][c];
            }
        }
        return out;
    }
}`,
    pythonSolution: `def rotateComplianceGrid(grid):
    n = len(grid)
    return [[grid[n - 1 - r][c] for r in range(n)] for c in range(n)]`
  },
  {
    number: 29,
    title: 'Audit Heatmap Island Counter',
    fnName: 'countRiskZones',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> binary matrix <code>grid</code> where <code>1</code> marks a high-risk cell and <code>0</code> marks a safe cell, return the number of 4-directionally connected high-risk zones.',
    constraints: ['1 <= m, n <= 300'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 1, 0, 0], [1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]', output: '3' },
      { title: 'Test Case 2', input: 'grid = [[1, 1, 1], [0, 1, 0], [1, 1, 1]]', output: '1' },
      { title: 'Test Case 3', input: 'grid = [[0, 0], [0, 0]]', output: '0' },
      { title: 'Test Case 4', input: 'grid = [[1, 0, 1], [0, 1, 0], [1, 0, 1]]', output: '5' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countRiskZones(int[][] grid) {
        int m = grid.length, n = grid[0].length, zones = 0;
        boolean[][] vis = new boolean[m][n];
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 1 && !vis[r][c]) {
                    zones++;
                    Deque<int[]> q = new ArrayDeque<>();
                    q.add(new int[]{r, c});
                    vis[r][c] = true;
                    while (!q.isEmpty()) {
                        int[] cur = q.poll();
                        for (int[] d : dirs) {
                            int nr = cur[0] + d[0], nc = cur[1] + d[1];
                            if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1 && !vis[nr][nc]) {
                                vis[nr][nc] = true;
                                q.add(new int[]{nr, nc});
                            }
                        }
                    }
                }
            }
        }
        return zones;
    }
}`,
    pythonSolution: `from collections import deque
def countRiskZones(grid):
    m, n = len(grid), len(grid[0])
    vis = [[False] * n for _ in range(m)]
    zones = 0
    for r in range(m):
        for c in range(n):
            if grid[r][c] == 1 and not vis[r][c]:
                zones += 1
                q = deque([(r, c)])
                vis[r][c] = True
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1 and not vis[nr][nc]:
                            vis[nr][nc] = True
                            q.append((nr, nc))
    return zones`
  },
  {
    number: 30,
    title: 'Peak Anomaly Index Finder',
    fnName: 'findPeakRiskIndex',
    difficulty: 'Medium',
    description: 'Given an integer array of telemetry readings <code>readings</code> (with virtual <code>-infinity</code> outside both ends), return the smallest index <code>i</code> that is a strict local peak (<code>readings[i] &gt; leftNeighbor</code> and <code>readings[i] &gt; rightNeighbor</code>), or <code>-1</code> if none exists.',
    constraints: ['1 <= readings.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'readings = [1, 2, 3, 1]', output: '2' },
      { title: 'Test Case 2', input: 'readings = [1, 2, 1, 3, 5, 6, 4]', output: '1' },
      { title: 'Test Case 3', input: 'readings = [42]', output: '0' },
      { title: 'Test Case 4', input: 'readings = [5, 5, 5]', output: '-1' }
    ],
    javaSolution: `public class Solution {
    public static int findPeakRiskIndex(int[] readings) {
        int n = readings.length;
        for (int i = 0; i < n; i++) {
            boolean leftOk = (i == 0) || (readings[i] > readings[i - 1]);
            boolean rightOk = (i == n - 1) || (readings[i] > readings[i + 1]);
            if (leftOk && rightOk) return i;
        }
        return -1;
    }
}`,
    pythonSolution: `def findPeakRiskIndex(readings):
    n = len(readings)
    for i, v in enumerate(readings):
        if (i == 0 or v > readings[i - 1]) and (i == n - 1 or v > readings[i + 1]):
            return i
    return -1`
  },
  {
    number: 31,
    title: 'Greedy Audit Window Coverage',
    fnName: 'minIntervalCover',
    difficulty: 'Medium',
    description: 'Given a target audit time span <code>[0, target]</code> and monitoring intervals <code>cameras</code> <code>[start, end]</code>, return the minimum number of intervals needed to cover the entire range <code>[0, target]</code>, or <code>-1</code> if impossible.',
    constraints: ['1 <= cameras.length <= 10^4', '1 <= target <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'cameras = [[0, 2], [4, 6], [8, 10], [1, 9], [1, 5], [5, 9]], target = 10', output: '3' },
      { title: 'Test Case 2', input: 'cameras = [[0, 1], [1, 2]], target = 5', output: '-1' },
      { title: 'Test Case 3', input: 'cameras = [[0, 4], [2, 8]], target = 5', output: '2' },
      { title: 'Test Case 4', input: 'cameras = [[0, 5]], target = 5', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minIntervalCover(int[][] cameras, int target) {
        Arrays.sort(cameras, (a, b) -> Integer.compare(a[0], b[0]));
        int count = 0, curEnd = 0, i = 0;
        while (curEnd < target) {
            int farthest = curEnd;
            while (i < cameras.length && cameras[i][0] <= curEnd) {
                farthest = Math.max(farthest, cameras[i][1]);
                i++;
            }
            if (farthest == curEnd) return -1;
            curEnd = farthest;
            count++;
        }
        return count;
    }
}`,
    pythonSolution: `def minIntervalCover(cameras, target):
    cs = sorted(cameras)
    count = cur_end = i = 0
    while cur_end < target:
        farthest = cur_end
        while i < len(cs) and cs[i][0] <= cur_end:
            if cs[i][1] > farthest:
                farthest = cs[i][1]
            i += 1
        if farthest == cur_end:
            return -1
        cur_end = farthest
        count += 1
    return count`
  },
  {
    number: 32,
    title: 'Custom Tax Code Lex Sort',
    fnName: 'largestConcatenatedCode',
    difficulty: 'Medium',
    description: 'Given a list of non-negative integers <code>nums</code>, arrange them so that their concatenation forms the largest possible decimal number string. Return the result as a string (without leading zeros unless the result is <code>"0"</code>).',
    constraints: ['1 <= nums.length <= 10^4', '0 <= nums[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [10, 2]', output: '210' },
      { title: 'Test Case 2', input: 'nums = [3, 30, 34, 5, 9]', output: '9534330' },
      { title: 'Test Case 3', input: 'nums = [0, 0]', output: '0' },
      { title: 'Test Case 4', input: 'nums = [121, 12]', output: '12121' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String largestConcatenatedCode(int[] nums) {
        String[] arr = new String[nums.length];
        for (int i = 0; i < nums.length; i++) arr[i] = String.valueOf(nums[i]);
        Arrays.sort(arr, (a, b) -> (b + a).compareTo(a + b));
        if (arr[0].equals("0")) return "0";
        return String.join("", arr);
    }
}`,
    pythonSolution: `from functools import cmp_to_key
def largestConcatenatedCode(nums):
    strs = [str(x) for x in nums]
    strs.sort(key=cmp_to_key(lambda a, b: -1 if a + b > b + a else (1 if a + b < b + a else 0)))
    return '0' if strs[0] == '0' else ''.join(strs)`
  },
  {
    number: 33,
    title: 'Two-Pointer Container Risk Area',
    fnName: 'maxRiskEnvelope',
    difficulty: 'Medium',
    description: 'Given an array of non-negative boundary heights <code>heights</code>, pick two indices <code>i &lt; j</code> that maximize <code>min(heights[i], heights[j]) * (j - i)</code>. Return that maximum area.',
    constraints: ['2 <= heights.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]', output: '49' },
      { title: 'Test Case 2', input: 'heights = [1, 1]', output: '1' },
      { title: 'Test Case 3', input: 'heights = [4, 3, 2, 1, 4]', output: '16' },
      { title: 'Test Case 4', input: 'heights = [1, 2, 1]', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static long maxRiskEnvelope(int[] heights) {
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
    pythonSolution: `def maxRiskEnvelope(heights):
    l, r = 0, len(heights) - 1
    best = 0
    while l < r:
        best = max(best, min(heights[l], heights[r]) * (r - l))
        if heights[l] < heights[r]:
            l += 1
        else:
            r -= 1
    return best`
  },
  {
    number: 34,
    title: 'Sliding Window Anagram Alerts',
    fnName: 'findAlertAnagramIndices',
    difficulty: 'Medium',
    description: 'Given lowercase strings <code>stream</code> and <code>pattern</code>, return a sorted list of all 0-based starting indices in <code>stream</code> where an anagram of <code>pattern</code> appears.',
    constraints: ['1 <= stream.length, pattern.length <= 3 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'stream = "cbaebabacd", pattern = "abc"', output: '[0, 6]' },
      { title: 'Test Case 2', input: 'stream = "abab", pattern = "ab"', output: '[0, 1, 2]' },
      { title: 'Test Case 3', input: 'stream = "hello", pattern = "xyz"', output: '[]' },
      { title: 'Test Case 4', input: 'stream = "aa", pattern = "aaaa"', output: '[]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> findAlertAnagramIndices(String stream, String pattern) {
        List<Integer> res = new ArrayList<>();
        int n = stream.length(), m = pattern.length();
        if (m > n) return res;
        int[] pCnt = new int[26], wCnt = new int[26];
        for (int i = 0; i < m; i++) {
            pCnt[pattern.charAt(i) - 'a']++;
            wCnt[stream.charAt(i) - 'a']++;
        }
        if (Arrays.equals(pCnt, wCnt)) res.add(0);
        for (int i = m; i < n; i++) {
            wCnt[stream.charAt(i) - 'a']++;
            wCnt[stream.charAt(i - m) - 'a']--;
            if (Arrays.equals(pCnt, wCnt)) res.add(i - m + 1);
        }
        return res;
    }
}`,
    pythonSolution: `def findAlertAnagramIndices(stream, pattern):
    n, m = len(stream), len(pattern)
    if m > n:
        return []
    p_cnt = [0] * 26
    w_cnt = [0] * 26
    for i in range(m):
        p_cnt[ord(pattern[i]) - 97] += 1
        w_cnt[ord(stream[i]) - 97] += 1
    res = [0] if p_cnt == w_cnt else []
    for i in range(m, n):
        w_cnt[ord(stream[i]) - 97] += 1
        w_cnt[ord(stream[i - m]) - 97] -= 1
        if p_cnt == w_cnt:
            res.append(i - m + 1)
    return res`
  },
  {
    number: 35,
    title: 'Next Lexicographical Audit Batch',
    fnName: 'nextAuditPermutation',
    difficulty: 'Medium',
    description: 'Given an integer array <code>perm</code> representing a batch ordering, return the next lexicographically greater permutation of its elements. If <code>perm</code> is already the largest possible permutation, return the elements sorted in ascending order.',
    constraints: ['1 <= perm.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'perm = [1, 2, 3]', output: '[1, 3, 2]' },
      { title: 'Test Case 2', input: 'perm = [3, 2, 1]', output: '[1, 2, 3]' },
      { title: 'Test Case 3', input: 'perm = [1, 1, 5]', output: '[1, 5, 1]' },
      { title: 'Test Case 4', input: 'perm = [1, 3, 2]', output: '[2, 1, 3]' }
    ],
    javaSolution: `public class Solution {
    public static int[] nextAuditPermutation(int[] perm) {
        int[] a = perm.clone();
        int i = a.length - 2;
        while (i >= 0 && a[i] >= a[i + 1]) i--;
        if (i >= 0) {
            int j = a.length - 1;
            while (a[j] <= a[i]) j--;
            int t = a[i]; a[i] = a[j]; a[j] = t;
        }
        int l = i + 1, r = a.length - 1;
        while (l < r) {
            int t = a[l]; a[l++] = a[r]; a[r--] = t;
        }
        return a;
    }
}`,
    pythonSolution: `def nextAuditPermutation(perm):
    a = perm[:]
    i = len(a) - 2
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1
    if i >= 0:
        j = len(a) - 1
        while a[j] <= a[i]:
            j -= 1
        a[i], a[j] = a[j], a[i]
    a[i + 1:] = reversed(a[i + 1:])
    return a`
  },
  {
    number: 36,
    title: 'Risk Tree Diameter Measure',
    fnName: 'auditTreeDiameter',
    difficulty: 'Medium',
    description: 'Given a binary tree encoded as level-order array <code>tree</code> (with <code>null</code> for absent nodes), return the diameter of the tree (the number of edges on the longest path between any two nodes).',
    constraints: ['1 <= tree.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tree = [1, 2, 3, 4, 5]', output: '3' },
      { title: 'Test Case 2', input: 'tree = [1, 2]', output: '1' },
      { title: 'Test Case 3', input: 'tree = [10]', output: '0' },
      { title: 'Test Case 4', input: 'tree = [1, 2, null, 3, 4, null, null, 5]', output: '3' }
    ],
    javaSolution: `public class Solution {
    private static int diam;
    private static int depth(Integer[] tree, int idx) {
        if (idx >= tree.length || tree[idx] == null) return 0;
        int l = depth(tree, 2 * idx + 1);
        int r = depth(tree, 2 * idx + 2);
        diam = Math.max(diam, l + r);
        return 1 + Math.max(l, r);
    }
    public static int auditTreeDiameter(Integer[] tree) {
        diam = 0;
        depth(tree, 0);
        return diam;
    }
}`,
    pythonSolution: `def auditTreeDiameter(tree):
    diam = [0]
    def depth(idx):
        if idx >= len(tree) or tree[idx] is None:
            return 0
        l = depth(2 * idx + 1)
        r = depth(2 * idx + 2)
        if l + r > diam[0]:
            diam[0] = l + r
        return 1 + max(l, r)
    depth(0)
    return diam[0]`
  },
  {
    number: 37,
    title: 'Validate BST Risk Hierarchy',
    fnName: 'isValidRiskBst',
    difficulty: 'Medium',
    description: 'Given a binary tree encoded as level-order array <code>tree</code> (with <code>null</code> for missing nodes), return <code>true</code> if it is a valid strict Binary Search Tree (every node in the left subtree is strictly less than the node, and every node in the right subtree is strictly greater), else <code>false</code>.',
    constraints: ['1 <= tree.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tree = [2, 1, 3]', output: 'true' },
      { title: 'Test Case 2', input: 'tree = [5, 1, 4, null, null, 3, 6]', output: 'false' },
      { title: 'Test Case 3', input: 'tree = [10, 5, 15, null, null, 6, 20]', output: 'false' },
      { title: 'Test Case 4', input: 'tree = [8, 4, 12, 2, 6, 10, 14]', output: 'true' }
    ],
    javaSolution: `public class Solution {
    private static boolean valid(Integer[] tree, int idx, long lo, long hi) {
        if (idx >= tree.length || tree[idx] == null) return true;
        long val = tree[idx];
        if (val <= lo || val >= hi) return false;
        return valid(tree, 2 * idx + 1, lo, val) && valid(tree, 2 * idx + 2, val, hi);
    }
    public static boolean isValidRiskBst(Integer[] tree) {
        return valid(tree, 0, Long.MIN_VALUE, Long.MAX_VALUE);
    }
}`,
    pythonSolution: `def isValidRiskBst(tree):
    def valid(idx, lo, hi):
        if idx >= len(tree) or tree[idx] is None:
            return True
        v = tree[idx]
        if v <= lo or v >= hi:
            return False
        return valid(2 * idx + 1, lo, v) and valid(2 * idx + 2, v, hi)
    return valid(0, float('-inf'), float('inf'))`
  },
  {
    number: 38,
    title: 'Cyber Network Bipartite Check',
    fnName: 'isBipartiteNetwork',
    difficulty: 'Medium',
    description: 'Given an undirected network of <code>n</code> hosts <code>0..n-1</code> and links <code>edges</code>, return <code>true</code> if the hosts can be partitioned into two security zones such that every edge connects hosts from different zones (bipartite graph), else <code>false</code>.',
    constraints: ['1 <= n <= 10^4', '0 <= edges.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1], [1, 2], [2, 3], [3, 0]]', output: 'true' },
      { title: 'Test Case 2', input: 'n = 3, edges = [[0, 1], [1, 2], [2, 0]]', output: 'false' },
      { title: 'Test Case 3', input: 'n = 5, edges = [[0, 1], [3, 4]]', output: 'true' },
      { title: 'Test Case 4', input: 'n = 4, edges = [[0, 1], [0, 2], [1, 2], [2, 3]]', output: 'false' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean isBipartiteNetwork(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        int[] color = new int[n];
        for (int i = 0; i < n; i++) {
            if (color[i] != 0) continue;
            Queue<Integer> q = new ArrayDeque<>();
            q.add(i);
            color[i] = 1;
            while (!q.isEmpty()) {
                int u = q.poll();
                for (int v : adj.get(u)) {
                    if (color[v] == 0) {
                        color[v] = -color[u];
                        q.add(v);
                    } else if (color[v] == color[u]) return false;
                }
            }
        }
        return true;
    }
}`,
    pythonSolution: `from collections import deque
def isBipartiteNetwork(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    color = [0] * n
    for i in range(n):
        if color[i] != 0:
            continue
        q = deque([i])
        color[i] = 1
        while q:
            u = q.popleft()
            for v in adj[u]:
                if color[v] == 0:
                    color[v] = -color[u]
                    q.append(v)
                elif color[v] == color[u]:
                    return False
    return True`
  },
  {
    number: 39,
    title: 'Shortest Cyber Breach Hop',
    fnName: 'shortestBreachHops',
    difficulty: 'Medium',
    description: 'Given <code>n</code> network nodes <code>0..n-1</code>, undirected links <code>edges</code>, source host <code>src</code>, and target host <code>dst</code>, return the minimum number of hops from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 10^4', '0 <= edges.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, edges = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 3]], src = 0, dst = 3', output: '2' },
      { title: 'Test Case 2', input: 'n = 4, edges = [[0, 1], [2, 3]], src = 0, dst = 3', output: '-1' },
      { title: 'Test Case 3', input: 'n = 3, edges = [[0, 1]], src = 2, dst = 2', output: '0' },
      { title: 'Test Case 4', input: 'n = 6, edges = [[0, 1], [1, 2], [2, 5]], src = 0, dst = 5', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int shortestBreachHops(int n, int[][] edges, int src, int dst) {
        if (src == dst) return 0;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        dist[src] = 0;
        Queue<Integer> q = new ArrayDeque<>();
        q.add(src);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    if (v == dst) return dist[v];
                    q.add(v);
                }
            }
        }
        return -1;
    }
}`,
    pythonSolution: `from collections import deque
def shortestBreachHops(n, edges, src, dst):
    if src == dst:
        return 0
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    dist = [-1] * n
    dist[src] = 0
    q = deque([src])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                if v == dst:
                    return dist[v]
                q.append(v)
    return -1`
  },
  {
    number: 40,
    title: 'Top K Frequent Cyber Threats',
    fnName: 'topKFrequentThreats',
    difficulty: 'Medium',
    description: 'Given an integer array of threat IDs <code>threats</code> and an integer <code>k</code>, return the <code>k</code> most frequent threat IDs ordered by descending frequency (tie-break by smaller threat ID).',
    constraints: ['1 <= k <= unique threats <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'threats = [1, 1, 1, 2, 2, 3], k = 2', output: '[1, 2]' },
      { title: 'Test Case 2', input: 'threats = [5, 3, 5, 3, 1], k = 2', output: '[3, 5]' },
      { title: 'Test Case 3', input: 'threats = [42], k = 1', output: '[42]' },
      { title: 'Test Case 4', input: 'threats = [9, 8, 7, 9, 8, 9, 6], k = 3', output: '[9, 8, 6]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] topKFrequentThreats(int[] threats, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int t : threats) freq.put(t, freq.getOrDefault(t, 0) + 1);
        List<Map.Entry<Integer, Integer>> entries = new ArrayList<>(freq.entrySet());
        entries.sort((a, b) -> !a.getValue().equals(b.getValue())
            ? Integer.compare(b.getValue(), a.getValue())
            : Integer.compare(a.getKey(), b.getKey()));
        int[] res = new int[k];
        for (int i = 0; i < k; i++) res[i] = entries.get(i).getKey();
        return res;
    }
}`,
    pythonSolution: `from collections import Counter
def topKFrequentThreats(threats, k):
    freq = Counter(threats)
    return [tid for tid, _ in sorted(freq.items(), key=lambda x: (-x[1], x[0]))[:k]]`
  },
  {
    number: 41,
    title: 'Autocomplete Risk Keyword Trie',
    fnName: 'suggestTopThreeKeywords',
    difficulty: 'Medium',
    description: 'Given a list of unique compliance keywords <code>words</code> and a prefix string <code>prefix</code>, return up to <code>3</code> lexicographically smallest words in <code>words</code> that start with <code>prefix</code>.',
    constraints: ['1 <= words.length <= 10^4', '1 <= prefix.length <= 50'],
    testCases: [
      { title: 'Test Case 1', input: 'words = ["mobile", "mouse", "moneypot", "monitor", "mousepad"], prefix = "mo"', output: '["mobile", "moneypot", "monitor"]' },
      { title: 'Test Case 2', input: 'words = ["tax", "taxable", "tariff", "audit"], prefix = "ta"', output: '["tariff", "tax", "taxable"]' },
      { title: 'Test Case 3', input: 'words = ["cyber", "cloud"], prefix = "fin"', output: '[]' },
      { title: 'Test Case 4', input: 'words = ["risk", "risky"], prefix = "risk"', output: '["risk", "risky"]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<String> suggestTopThreeKeywords(String[] words, String prefix) {
        Arrays.sort(words);
        List<String> res = new ArrayList<>();
        for (String w : words) {
            if (w.startsWith(prefix)) {
                res.add(w);
                if (res.size() == 3) break;
            }
        }
        return res;
    }
}`,
    pythonSolution: `def suggestTopThreeKeywords(words, prefix):
    return [w for w in sorted(words) if w.startswith(prefix)][:3]`
  },
  {
    number: 42,
    title: 'Dynamic Tax Bracket DP Ways',
    fnName: 'countAuditWayCombinations',
    difficulty: 'Medium',
    description: 'Given distinct positive integer deduction units <code>deductions</code> and an integer <code>target</code>, return the number of combinations (order-independent, unlimited reuse of each deduction) that sum up to <code>target</code>.',
    constraints: ['1 <= deductions.length <= 50', '0 <= target <= 5000'],
    testCases: [
      { title: 'Test Case 1', input: 'deductions = [1, 2, 5], target = 5', output: '4' },
      { title: 'Test Case 2', input: 'deductions = [2], target = 3', output: '0' },
      { title: 'Test Case 3', input: 'deductions = [10], target = 10', output: '1' },
      { title: 'Test Case 4', input: 'deductions = [2, 3, 5], target = 8', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static long countAuditWayCombinations(int[] deductions, int target) {
        long[] dp = new long[target + 1];
        dp[0] = 1;
        for (int d : deductions) {
            for (int s = d; s <= target; s++) {
                dp[s] += dp[s - d];
            }
        }
        return dp[target];
    }
}`,
    pythonSolution: `def countAuditWayCombinations(deductions, target):
    dp = [0] * (target + 1)
    dp[0] = 1
    for d in deductions:
        for s in range(d, target + 1):
            dp[s] += dp[s - d]
    return dp[target]`
  },
  {
    number: 43,
    title: 'Cyber Ring Non-Adjacent Scan',
    fnName: 'maxNonAdjacentScan',
    difficulty: 'Medium',
    description: 'Security sensors with non-negative telemetry values <code>nodes</code> are arranged in a circular ring so the first and last sensors are adjacent. Return the maximum total telemetry value you can collect without sampling two adjacent sensors.',
    constraints: ['1 <= nodes.length <= 10^4', '0 <= nodes[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nodes = [2, 3, 2]', output: '3' },
      { title: 'Test Case 2', input: 'nodes = [1, 2, 3, 1]', output: '4' },
      { title: 'Test Case 3', input: 'nodes = [10]', output: '10' },
      { title: 'Test Case 4', input: 'nodes = [5, 1, 1, 5]', output: '6' }
    ],
    javaSolution: `public class Solution {
    private static int robLinear(int[] a, int l, int r) {
        int prev2 = 0, prev1 = 0;
        for (int i = l; i <= r; i++) {
            int cur = Math.max(prev1, prev2 + a[i]);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
    public static int maxNonAdjacentScan(int[] nodes) {
        if (nodes.length == 1) return nodes[0];
        return Math.max(robLinear(nodes, 0, nodes.length - 2), robLinear(nodes, 1, nodes.length - 1));
    }
}`,
    pythonSolution: `def maxNonAdjacentScan(nodes):
    if len(nodes) == 1:
        return nodes[0]
    def rob(arr):
        p2 = p1 = 0
        for x in arr:
            p2, p1 = p1, max(p1, p2 + x)
        return p1
    return max(rob(nodes[:-1]), rob(nodes[1:]))`
  },
  {
    number: 44,
    title: 'Longest Increasing Risk Trend',
    fnName: 'lengthOfLongestRiskTrend',
    difficulty: 'Medium',
    description: 'Given an integer array of quarterly risk scores <code>scores</code>, return the length of the longest strictly increasing subsequence.',
    constraints: ['1 <= scores.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'scores = [10, 9, 2, 5, 3, 7, 101, 18]', output: '4' },
      { title: 'Test Case 2', input: 'scores = [0, 1, 0, 3, 2, 3]', output: '4' },
      { title: 'Test Case 3', input: 'scores = [7, 7, 7, 7]', output: '1' },
      { title: 'Test Case 4', input: 'scores = [1, 3, 6, 7, 9, 4, 10, 5, 6]', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int lengthOfLongestRiskTrend(int[] scores) {
        List<Integer> tails = new ArrayList<>();
        for (int x : scores) {
            int pos = Collections.binarySearch(tails, x);
            if (pos < 0) pos = -(pos + 1);
            if (pos == tails.size()) tails.add(x);
            else tails.set(pos, x);
        }
        return tails.size();
    }
}`,
    pythonSolution: `import bisect
def lengthOfLongestRiskTrend(scores):
    tails = []
    for x in scores:
        idx = bisect.bisect_left(tails, x)
        if idx == len(tails):
            tails.append(x)
        else:
            tails[idx] = x
    return len(tails)`
  },
  {
    number: 45,
    title: 'Account Merging via Union-Find',
    fnName: 'mergeDuplicateAccounts',
    difficulty: 'Hard',
    description: 'Given a list of ledger owner records <code>accounts</code> where each entry is <code>[ownerName, email1, email2, ...]</code>, merge two accounts whenever they share at least one common email. Return the merged accounts where each entry is <code>[ownerName, sortedUniqueEmails...]</code>, sorted by <code>[ownerName, firstEmail]</code>.',
    constraints: ['1 <= accounts.length <= 1000', '2 <= accounts[i].length <= 10'],
    testCases: [
      { title: 'Test Case 1', input: 'accounts = [["John", "a@k.com", "b@k.com"], ["John", "b@k.com", "c@k.com"], ["Mary", "m@k.com"]]', output: '[["John", "a@k.com", "b@k.com", "c@k.com"], ["Mary", "m@k.com"]]' },
      { title: 'Test Case 2', input: 'accounts = [["Alice", "x@k.com"], ["Alice", "y@k.com"]]', output: '[["Alice", "x@k.com"], ["Alice", "y@k.com"]]' },
      { title: 'Test Case 3', input: 'accounts = [["Bob", "b1@k.com", "b2@k.com"], ["Bob", "b3@k.com"], ["Bob", "b2@k.com", "b3@k.com"]]', output: '[["Bob", "b1@k.com", "b2@k.com", "b3@k.com"]]' },
      { title: 'Test Case 4', input: 'accounts = [["Zoe", "z@k.com"]]', output: '[["Zoe", "z@k.com"]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static String find(Map<String, String> p, String x) {
        if (!p.get(x).equals(x)) p.put(x, find(p, p.get(x)));
        return p.get(x);
    }
    public static List<List<String>> mergeDuplicateAccounts(List<List<String>> accounts) {
        Map<String, String> parent = new HashMap<>();
        Map<String, String> owner = new HashMap<>();
        for (List<String> acc : accounts) {
            String name = acc.get(0);
            String first = acc.get(1);
            for (int i = 1; i < acc.size(); i++) {
                String em = acc.get(i);
                parent.putIfAbsent(em, em);
                owner.put(em, name);
                String r1 = find(parent, first), r2 = find(parent, em);
                if (!r1.equals(r2)) parent.put(r2, r1);
            }
        }
        Map<String, TreeSet<String>> groups = new HashMap<>();
        for (String em : parent.keySet()) {
            String root = find(parent, em);
            groups.computeIfAbsent(root, k -> new TreeSet<>()).add(em);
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
def mergeDuplicateAccounts(accounts):
    parent = {}
    owner = {}
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for acc in accounts:
        name, first = acc[0], acc[1]
        for em in acc[1:]:
            if em not in parent:
                parent[em] = em
            owner[em] = name
            r1, r2 = find(first), find(em)
            if r1 != r2:
                parent[r2] = r1
    groups = defaultdict(list)
    for em in parent:
        groups[find(em)].append(em)
    res = [[owner[r]] + sorted(ems) for r, ems in groups.items()]
    res.sort(key=lambda x: (x[0], x[1]))
    return res`
  },
  {
    number: 46,
    title: 'Minimum Spanning Audit Network',
    fnName: 'minAuditNetworkCost',
    difficulty: 'Hard',
    description: 'Given <code>n</code> audit nodes <code>0..n-1</code> and weighted undirected links <code>edges</code> <code>[u, v, cost]</code>, return the minimum total cost to connect all <code>n</code> nodes into a single spanning tree, or <code>-1</code> if the network cannot be fully connected.',
    constraints: ['1 <= n <= 10^4', '0 <= edges.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1, 1], [0, 2, 4], [1, 2, 2], [2, 3, 3], [1, 3, 5]]', output: '6' },
      { title: 'Test Case 2', input: 'n = 3, edges = [[0, 1, 10]]', output: '-1' },
      { title: 'Test Case 3', input: 'n = 1, edges = []', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, edges = [[0, 1, 5], [1, 2, 6], [0, 2, 7]]', output: '11' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static long minAuditNetworkCost(int n, int[][] edges) {
        if (n == 1) return 0;
        Arrays.sort(edges, (a, b) -> Integer.compare(a[2], b[2]));
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        long total = 0;
        int used = 0;
        for (int[] e : edges) {
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a != b) {
                p[a] = b;
                total += e[2];
                if (++used == n - 1) return total;
            }
        }
        return -1;
    }
}`,
    pythonSolution: `def minAuditNetworkCost(n, edges):
    if n == 1:
        return 0
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    total = used = 0
    for u, v, w in sorted(edges, key=lambda x: x[2]):
        a, b = find(u), find(v)
        if a != b:
            p[a] = b
            total += w
            used += 1
            if used == n - 1:
                return total
    return -1`
  },
  {
    number: 47,
    title: 'Sliding Window Maximum Threat',
    fnName: 'slidingWindowMaxThreat',
    difficulty: 'Hard',
    description: 'Given an integer array of threat scores <code>threats</code> and a sliding window size <code>k</code>, return a list containing the maximum score in each contiguous window of size <code>k</code>.',
    constraints: ['1 <= k <= threats.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'threats = [1, 3, -1, -3, 5, 3, 6, 7], k = 3', output: '[3, 3, 5, 5, 6, 7]' },
      { title: 'Test Case 2', input: 'threats = [9], k = 1', output: '[9]' },
      { title: 'Test Case 3', input: 'threats = [7, 5, 3, 1], k = 2', output: '[7, 5, 3]' },
      { title: 'Test Case 4', input: 'threats = [2, 1, 2, 1], k = 2', output: '[2, 2, 2]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] slidingWindowMaxThreat(int[] threats, int k) {
        int n = threats.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && threats[dq.peekLast()] <= threats[i]) dq.pollLast();
            dq.addLast(i);
            if (i >= k - 1) res[i - k + 1] = threats[dq.peekFirst()];
        }
        return res;
    }
}`,
    pythonSolution: `from collections import deque
def slidingWindowMaxThreat(threats, k):
    dq = deque()
    res = []
    for i, x in enumerate(threats):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and threats[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(threats[dq[0]])
    return res`
  },
  {
    number: 48,
    title: 'Word Break Policy Segmentation',
    fnName: 'canSegmentAuditLog',
    difficulty: 'Hard',
    description: 'Given a non-empty audit token string <code>log</code> and a dictionary of valid policy words <code>vocab</code>, return <code>true</code> if <code>log</code> can be segmented into a sequence of one or more dictionary words (words in <code>vocab</code> may be reused), else <code>false</code>.',
    constraints: ['1 <= log.length <= 500', '1 <= vocab.length <= 1000'],
    testCases: [
      { title: 'Test Case 1', input: 'log = "kpmgaudit", vocab = ["kpmg", "audit"]', output: 'true' },
      { title: 'Test Case 2', input: 'log = "taxledger", vocab = ["tax", "led", "ger"]', output: 'true' },
      { title: 'Test Case 3', input: 'log = "catsandog", vocab = ["cats", "dog", "sand", "and", "cat"]', output: 'false' },
      { title: 'Test Case 4', input: 'log = "riskrisk", vocab = ["risk"]', output: 'true' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean canSegmentAuditLog(String log, String[] vocab) {
        Set<String> dict = new HashSet<>(Arrays.asList(vocab));
        int n = log.length();
        boolean[] dp = new boolean[n + 1];
        dp[0] = true;
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) {
                if (dp[j] && dict.contains(log.substring(j, i))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[n];
    }
}`,
    pythonSolution: `def canSegmentAuditLog(log, vocab):
    dict_set = set(vocab)
    n = len(log)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and log[j:i] in dict_set:
                dp[i] = True
                break
    return dp[n]`
  },
  {
    number: 49,
    title: 'Minimum Risk Grid With Obstacles',
    fnName: 'shortestPathWithBypass',
    difficulty: 'Hard',
    description: 'Given an <code>m x n</code> binary grid <code>grid</code> (<code>0</code> = open node, <code>1</code> = firewall) and integer <code>k</code>, return the minimum number of 4-directional steps to travel from <code>(0, 0)</code> to <code>(m - 1, n - 1)</code> while bypassing at most <code>k</code> firewalls, or <code>-1</code> if impossible.',
    constraints: ['1 <= m, n <= 40', '0 <= k <= m * n'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[0, 0, 0], [1, 1, 0], [0, 0, 0], [0, 1, 1], [0, 0, 0]], k = 1', output: '6' },
      { title: 'Test Case 2', input: 'grid = [[0, 1, 1], [1, 1, 1], [1, 0, 0]], k = 1', output: '-1' },
      { title: 'Test Case 3', input: 'grid = [[0]], k = 0', output: '0' },
      { title: 'Test Case 4', input: 'grid = [[0, 1], [1, 0]], k = 1', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int shortestPathWithBypass(int[][] grid, int k) {
        int m = grid.length, n = grid[0].length;
        if (m == 1 && n == 1) return 0;
        int[][] bestRem = new int[m][n];
        for (int[] row : bestRem) Arrays.fill(row, -1);
        Deque<int[]> q = new ArrayDeque<>();
        q.add(new int[]{0, 0, k, 0});
        bestRem[0][0] = k;
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int r = cur[0], c = cur[1], rem = cur[2], steps = cur[3];
            for (int[] d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                int nrem = rem - grid[nr][nc];
                if (nrem < 0 || nrem <= bestRem[nr][nc]) continue;
                if (nr == m - 1 && nc == n - 1) return steps + 1;
                bestRem[nr][nc] = nrem;
                q.add(new int[]{nr, nc, nrem, steps + 1});
            }
        }
        return -1;
    }
}`,
    pythonSolution: `from collections import deque
def shortestPathWithBypass(grid, k):
    m, n = len(grid), len(grid[0])
    if m == 1 and n == 1:
        return 0
    best_rem = [[-1] * n for _ in range(m)]
    best_rem[0][0] = k
    q = deque([(0, 0, k, 0)])
    while q:
        r, c, rem, steps = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n:
                nrem = rem - grid[nr][nc]
                if nrem >= 0 and nrem > best_rem[nr][nc]:
                    if nr == m - 1 and nc == n - 1:
                        return steps + 1
                    best_rem[nr][nc] = nrem
                    q.append((nr, nc, nrem, steps + 1))
    return -1`
  },
  {
    number: 50,
    title: 'Burst Audit Checkpoints DP',
    fnName: 'maxCheckpointScore',
    difficulty: 'Hard',
    description: 'Given an array of audit checkpoint weights <code>nums</code>, closing checkpoint <code>i</code> yields <code>nums[left] * nums[i] * nums[right]</code> points where <code>left</code> and <code>right</code> are its adjacent remaining checkpoints (with virtual weight <code>1</code> outside boundaries). Return the maximum total points obtainable by closing all checkpoints.',
    constraints: ['1 <= nums.length <= 200', '0 <= nums[i] <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [3, 1, 5, 8]', output: '167' },
      { title: 'Test Case 2', input: 'nums = [1, 5]', output: '10' },
      { title: 'Test Case 3', input: 'nums = [7]', output: '7' },
      { title: 'Test Case 4', input: 'nums = [2, 3, 4]', output: '36' }
    ],
    javaSolution: `public class Solution {
    public static int maxCheckpointScore(int[] nums) {
        int n = nums.length;
        int[] a = new int[n + 2];
        a[0] = 1; a[n + 1] = 1;
        for (int i = 0; i < n; i++) a[i + 1] = nums[i];
        int[][] dp = new int[n + 2][n + 2];
        for (int len = 2; len <= n + 1; len++) {
            for (int l = 0; l + len <= n + 1; l++) {
                int r = l + len;
                for (int k = l + 1; k < r; k++) {
                    dp[l][r] = Math.max(dp[l][r], dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);
                }
            }
        }
        return dp[0][n + 1];
    }
}`,
    pythonSolution: `def maxCheckpointScore(nums):
    a = [1] + nums + [1]
    n = len(a)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n):
        for l in range(0, n - length):
            r = l + length
            best = 0
            for k in range(l + 1, r):
                val = dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]
                if val > best:
                    best = val
            dp[l][r] = best
    return dp[0][n - 1]`
  }
];
