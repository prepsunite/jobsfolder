export const PHONEPE_QUESTIONS = [
  {
    number: 1,
    title: 'UPI VPA Handle Validator',
    fnName: 'isValidVpa',
    difficulty: 'Easy',
    description: 'In PhonePe UPI routing, a Virtual Payment Address (VPA) <code>vpa</code> is valid if it contains exactly one <code>@</code> separating a non-empty local prefix and a non-empty bank handle. The prefix may contain alphanumeric characters, dots (<code>.</code>), or hyphens (<code>-</code>), cannot start or end with a dot, and cannot have consecutive dots (<code>..</code>). The bank handle must consist solely of ASCII letters. Return <code>true</code> if valid, else <code>false</code>.',
    constraints: ['1 <= vpa.length <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'vpa = "arjun.k99@ybl"', output: 'true' },
      { title: 'Test Case 2', input: 'vpa = "merchant..pay@ibl"', output: 'false' },
      { title: 'Test Case 3', input: 'vpa = "@ybl"', output: 'false' },
      { title: 'Test Case 4', input: 'vpa = "ravi-01@axl2"', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean isValidVpa(String vpa) {
        int at = vpa.indexOf('@');
        if (at <= 0 || at != vpa.lastIndexOf('@') || at == vpa.length() - 1) return false;
        String prefix = vpa.substring(0, at);
        String handle = vpa.substring(at + 1);
        if (prefix.startsWith(".") || prefix.endsWith(".") || prefix.contains("..")) return false;
        for (int i = 0; i < prefix.length(); i++) {
            char c = prefix.charAt(i);
            if (!Character.isLetterOrDigit(c) && c != '.' && c != '-') return false;
        }
        for (int i = 0; i < handle.length(); i++) {
            char c = handle.charAt(i);
            if (!((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z'))) return false;
        }
        return true;
    }
}`,
    pythonSolution: `def isValidVpa(vpa):
    if vpa.count('@') != 1:
        return False
    prefix, handle = vpa.split('@')
    if not prefix or not handle:
        return False
    if prefix[0] == '.' or prefix[-1] == '.' or '..' in prefix:
        return False
    if not all(c.isalnum() or c in '.-' for c in prefix):
        return False
    return all(c.isascii() and c.isalpha() for c in handle)`
  },
  {
    number: 2,
    title: 'Idempotency Key Deduplication Sum',
    fnName: 'sumUniqueTxnPaise',
    difficulty: 'Easy',
    description: 'PhonePe retries failed network calls with the same idempotency key. Given parallel lists <code>keys</code> (request keys) and <code>amounts</code> (paise), record only the first occurrence of each key in the ledger and return the total settled paise.',
    constraints: ['1 <= keys.length == amounts.length <= 10^5', '0 <= amounts[i] <= 10^7'],
    testCases: [
      { title: 'Test Case 1', input: 'keys = ["k1", "k2", "k1", "k3"], amounts = [500, 1200, 500, 300]', output: '2000' },
      { title: 'Test Case 2', input: 'keys = ["tx1", "tx1"], amounts = [100, 999]', output: '100' },
      { title: 'Test Case 3', input: 'keys = ["a"], amounts = [0]', output: '0' },
      { title: 'Test Case 4', input: 'keys = ["p", "q", "r"], amounts = [10, 20, 30]', output: '60' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long sumUniqueTxnPaise(String[] keys, int[] amounts) {
        Set<String> seen = new HashSet<>();
        long total = 0;
        for (int i = 0; i < keys.length; i++) {
            if (seen.add(keys[i])) total += amounts[i];
        }
        return total;
    }
}`,
    pythonSolution: `def sumUniqueTxnPaise(keys, amounts):
    seen = set()
    total = 0
    for k, a in zip(keys, amounts):
        if k not in seen:
            seen.add(k)
            total += a
    return total`
  },
  {
    number: 3,
    title: 'Merchant MDR Tier Net Settlement',
    fnName: 'computeNetSettlement',
    difficulty: 'Easy',
    description: 'In merchant settlement, payments in <code>txns</code> (in paise) of at most <code>200000</code> paise incur zero MDR fee; payments strictly above <code>200000</code> incur a <code>1%</code> floor fee (<code>amt / 100</code>). Return the total net settlement across all transactions.',
    constraints: ['1 <= txns.length <= 10^5', '0 <= txns[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'txns = [150000, 200000, 300000]', output: '647000' },
      { title: 'Test Case 2', input: 'txns = [500]', output: '500' },
      { title: 'Test Case 3', input: 'txns = [200001]', output: '198001' },
      { title: 'Test Case 4', input: 'txns = [1000000, 500000]', output: '1485000' }
    ],
    javaSolution: `public class Solution {
    public static long computeNetSettlement(int[] txns) {
        long net = 0;
        for (int amt : txns) {
            long fee = amt <= 200000 ? 0 : amt / 100;
            net += amt - fee;
        }
        return net;
    }
}`,
    pythonSolution: `def computeNetSettlement(txns):
    return sum(a - (0 if a <= 200000 else a // 100) for a in txns)`
  },
  {
    number: 4,
    title: 'NPCI Switch Bitmask Health Check',
    fnName: 'countHealthyGateways',
    difficulty: 'Easy',
    description: 'Each switch cluster snapshot in <code>masks</code> is an integer bitmask of online bank links. A snapshot is healthy if all mandatory links in <code>requiredMask</code> are online (<code>(m &amp; requiredMask) == requiredMask</code>) AND at least <code>minUp</code> total links are online. Return the count of healthy snapshots.',
    constraints: ['1 <= masks.length <= 10^5', '0 <= masks[i], requiredMask < 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'masks = [7, 5, 3, 15], requiredMask = 5, minUp = 3', output: '2' },
      { title: 'Test Case 2', input: 'masks = [1, 2, 4], requiredMask = 1, minUp = 2', output: '0' },
      { title: 'Test Case 3', input: 'masks = [0], requiredMask = 0, minUp = 0', output: '1' },
      { title: 'Test Case 4', input: 'masks = [11, 13, 15], requiredMask = 9, minUp = 3', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int countHealthyGateways(int[] masks, int requiredMask, int minUp) {
        int count = 0;
        for (int m : masks) {
            if ((m & requiredMask) == requiredMask && Integer.bitCount(m) >= minUp) {
                count++;
            }
        }
        return count;
    }
}`,
    pythonSolution: `def countHealthyGateways(masks, requiredMask, minUp):
    return sum(1 for m in masks if (m & requiredMask) == requiredMask and m.bit_count() >= minUp)`
  },
  {
    number: 5,
    title: 'UPI Prefix Balance Delta Queries',
    fnName: 'rangeNetFlow',
    difficulty: 'Easy',
    description: 'Given signed wallet flows <code>flows</code> (positive for credit, negative for debit) and index queries <code>queries</code> <code>[l, r]</code> (0-indexed inclusive), return an array containing the net balance delta for each query.',
    constraints: ['1 <= flows.length <= 10^5', '1 <= queries.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'flows = [100, -40, 60, -20], queries = [[0, 2], [1, 3]]', output: '[120, 0]' },
      { title: 'Test Case 2', input: 'flows = [-10, 10], queries = [[0, 0], [0, 1]]', output: '[-10, 0]' },
      { title: 'Test Case 3', input: 'flows = [50], queries = [[0, 0]]', output: '[50]' },
      { title: 'Test Case 4', input: 'flows = [5, 5, -5, 5], queries = [[2, 3], [0, 3]]', output: '[0, 10]' }
    ],
    javaSolution: `public class Solution {
    public static long[] rangeNetFlow(int[] flows, int[][] queries) {
        long[] pref = new long[flows.length + 1];
        for (int i = 0; i < flows.length; i++) pref[i + 1] = pref[i] + flows[i];
        long[] ans = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            ans[i] = pref[queries[i][1] + 1] - pref[queries[i][0]];
        }
        return ans;
    }
}`,
    pythonSolution: `def rangeNetFlow(flows, queries):
    pref = [0]
    for f in flows:
        pref.append(pref[-1] + f)
    return [pref[r + 1] - pref[l] for l, r in queries]`
  },
  {
    number: 6,
    title: 'Duplicate UTR Reference Detector',
    fnName: 'findDuplicateUtrs',
    difficulty: 'Easy',
    description: 'During end-of-day NPCI reconciliation, given integer UTR numbers <code>utrs</code>, return a sorted list of unique UTRs that appear more than once.',
    constraints: ['1 <= utrs.length <= 10^5', '0 <= utrs[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'utrs = [42, 17, 42, 99, 17, 42]', output: '[17, 42]' },
      { title: 'Test Case 2', input: 'utrs = [1, 2, 3]', output: '[]' },
      { title: 'Test Case 3', input: 'utrs = [5, 5, 5, 5]', output: '[5]' },
      { title: 'Test Case 4', input: 'utrs = [100, 20, 100, 10, 20]', output: '[20, 100]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] findDuplicateUtrs(int[] utrs) {
        Map<Integer, Integer> cnt = new HashMap<>();
        for (int u : utrs) cnt.put(u, cnt.getOrDefault(u, 0) + 1);
        List<Integer> res = new ArrayList<>();
        for (Map.Entry<Integer, Integer> e : cnt.entrySet()) {
            if (e.getValue() > 1) res.add(e.getKey());
        }
        Collections.sort(res);
        int[] out = new int[res.size()];
        for (int i = 0; i < res.size(); i++) out[i] = res.get(i);
        return out;
    }
}`,
    pythonSolution: `from collections import Counter
def findDuplicateUtrs(utrs):
    cnt = Counter(utrs)
    return sorted(u for u, c in cnt.items() if c > 1)`
  },
  {
    number: 7,
    title: 'Wallet Cashback Streak Bonus',
    fnName: 'totalStreakCashback',
    difficulty: 'Easy',
    description: 'For consecutive eligible Scan-and-Pay transactions in binary array <code>eligible</code> (<code>1</code> = eligible, <code>0</code> = ineligible), the <code>k</code>-th consecutive eligible transaction earns <code>k</code> rupees cashback, resetting to <code>0</code> on any ineligible transaction. Return total cashback earned.',
    constraints: ['1 <= eligible.length <= 10^5', 'eligible[i] in {0, 1}'],
    testCases: [
      { title: 'Test Case 1', input: 'eligible = [1, 1, 1, 0, 1, 1]', output: '9' },
      { title: 'Test Case 2', input: 'eligible = [0, 0, 0]', output: '0' },
      { title: 'Test Case 3', input: 'eligible = [1, 1, 1, 1]', output: '10' },
      { title: 'Test Case 4', input: 'eligible = [1, 0, 1, 0, 1]', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static long totalStreakCashback(int[] eligible) {
        long total = 0, streak = 0;
        for (int x : eligible) {
            if (x == 1) {
                streak++;
                total += streak;
            } else {
                streak = 0;
            }
        }
        return total;
    }
}`,
    pythonSolution: `def totalStreakCashback(eligible):
    total = streak = 0
    for x in eligible:
        if x == 1:
            streak += 1
            total += streak
        else:
            streak = 0
    return total`
  },
  {
    number: 8,
    title: 'NPCI ISO-8583 Tag Run-Length Encoder',
    fnName: 'encodeIsoTags',
    difficulty: 'Easy',
    description: 'Compress a non-empty uppercase ISO tag sequence <code>s</code> by replacing consecutive runs of the same character of length <code>c &gt; 1</code> with <code>char + count</code>, keeping singletons as just <code>char</code>.',
    constraints: ['1 <= s.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 's = "AAABCCDDDD"', output: 'A3BC2D4' },
      { title: 'Test Case 2', input: 's = "XYZ"', output: 'XYZ' },
      { title: 'Test Case 3', input: 's = "ZZZZZZ"', output: 'Z6' },
      { title: 'Test Case 4', input: 's = "AABAA"', output: 'A2BA2' }
    ],
    javaSolution: `public class Solution {
    public static String encodeIsoTags(String s) {
        StringBuilder sb = new StringBuilder();
        int i = 0;
        while (i < s.length()) {
            int j = i;
            while (j < s.length() && s.charAt(j) == s.charAt(i)) j++;
            sb.append(s.charAt(i));
            if (j - i > 1) sb.append(j - i);
            i = j;
        }
        return sb.toString();
    }
}`,
    pythonSolution: `def encodeIsoTags(s):
    out = []
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        out.append(s[i] + (str(j - i) if j - i > 1 else ''))
        i = j
    return ''.join(out)`
  },
  {
    number: 9,
    title: 'Paired Credit-Reversal Matcher',
    fnName: 'countUnmatchedReversals',
    difficulty: 'Easy',
    description: 'Given multiset lists of integer transaction IDs <code>credits</code> and <code>reversals</code>, each reversal must match one available credit with the same ID. Return how many reversals have no matching credit.',
    constraints: ['0 <= credits.length, reversals.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'credits = [10, 20, 10], reversals = [10, 10, 10, 30]', output: '2' },
      { title: 'Test Case 2', input: 'credits = [1, 2], reversals = [2, 1]', output: '0' },
      { title: 'Test Case 3', input: 'credits = [], reversals = [5, 6]', output: '2' },
      { title: 'Test Case 4', input: 'credits = [7, 7], reversals = [7]', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countUnmatchedReversals(int[] credits, int[] reversals) {
        Map<Integer, Integer> avail = new HashMap<>();
        for (int c : credits) avail.put(c, avail.getOrDefault(c, 0) + 1);
        int unmatched = 0;
        for (int r : reversals) {
            int cnt = avail.getOrDefault(r, 0);
            if (cnt > 0) avail.put(r, cnt - 1);
            else unmatched++;
        }
        return unmatched;
    }
}`,
    pythonSolution: `from collections import Counter
def countUnmatchedReversals(credits, reversals):
    avail = Counter(credits)
    unmatched = 0
    for r in reversals:
        if avail[r] > 0:
            avail[r] -= 1
        else:
            unmatched += 1
    return unmatched`
  },
  {
    number: 10,
    title: 'Split-Bill Equal Paise Remainder',
    fnName: 'splitBillShares',
    difficulty: 'Easy',
    description: 'Split <code>totalPaise</code> among <code>n</code> PhonePe group-split participants as evenly as possible, returning an array of <code>n</code> shares where the first <code>totalPaise % n</code> participants pay <code>1</code> paise more than the rest.',
    constraints: ['0 <= totalPaise <= 10^9', '1 <= n <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'totalPaise = 100, n = 3', output: '[34, 33, 33]' },
      { title: 'Test Case 2', input: 'totalPaise = 10, n = 5', output: '[2, 2, 2, 2, 2]' },
      { title: 'Test Case 3', input: 'totalPaise = 2, n = 4', output: '[1, 1, 0, 0]' },
      { title: 'Test Case 4', input: 'totalPaise = 0, n = 2', output: '[0, 0]' }
    ],
    javaSolution: `public class Solution {
    public static int[] splitBillShares(int totalPaise, int n) {
        int base = totalPaise / n, rem = totalPaise % n;
        int[] shares = new int[n];
        for (int i = 0; i < n; i++) {
            shares[i] = base + (i < rem ? 1 : 0);
        }
        return shares;
    }
}`,
    pythonSolution: `def splitBillShares(totalPaise, n):
    base, rem = divmod(totalPaise, n)
    return [base + (1 if i < rem else 0) for i in range(n)]`
  },
  {
    number: 11,
    title: 'First Stable Bank Route Window',
    fnName: 'firstStableBank',
    difficulty: 'Easy',
    description: 'Given a chronological array of bank switch response codes <code>codes</code> (<code>0</code> = success, non-zero = error), find the smallest starting index where <code>k</code> consecutive responses are all <code>0</code>, or return <code>-1</code>.',
    constraints: ['1 <= codes.length <= 10^5', '1 <= k <= codes.length'],
    testCases: [
      { title: 'Test Case 1', input: 'codes = [500, 0, 0, 502, 0, 0, 0], k = 3', output: '4' },
      { title: 'Test Case 2', input: 'codes = [0, 0, 0], k = 2', output: '0' },
      { title: 'Test Case 3', input: 'codes = [1, 0, 1, 0], k = 2', output: '-1' },
      { title: 'Test Case 4', input: 'codes = [0], k = 1', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int firstStableBank(int[] codes, int k) {
        int streak = 0;
        for (int i = 0; i < codes.length; i++) {
            if (codes[i] == 0) {
                streak++;
                if (streak >= k) return i - k + 1;
            } else {
                streak = 0;
            }
        }
        return -1;
    }
}`,
    pythonSolution: `def firstStableBank(codes, k):
    streak = 0
    for i, c in enumerate(codes):
        if c == 0:
            streak += 1
            if streak >= k:
                return i - k + 1
        else:
            streak = 0
    return -1`
  },
  {
    number: 12,
    title: 'Fraud Velocity Payload Anagrams',
    fnName: 'largestPayloadSignatureGroup',
    difficulty: 'Medium',
    description: 'Fraudsters permute device-signal tokens in <code>payloads</code> (lowercase ASCII strings). Two payloads belong to the same signature family if one is an anagram of the other. Return the size of the largest family.',
    constraints: ['1 <= payloads.length <= 10^4', '1 <= payloads[i].length <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'payloads = ["abbc", "cbab", "xyz", "bbca", "zyx"]', output: '3' },
      { title: 'Test Case 2', input: 'payloads = ["aaa", "aa", "a"]', output: '1' },
      { title: 'Test Case 3', input: 'payloads = ["abc", "bca", "cab", "acb"]', output: '4' },
      { title: 'Test Case 4', input: 'payloads = ["ping"]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int largestPayloadSignatureGroup(String[] payloads) {
        Map<String, Integer> map = new HashMap<>();
        int best = 0;
        for (String p : payloads) {
            char[] arr = p.toCharArray();
            Arrays.sort(arr);
            String key = new String(arr);
            int c = map.getOrDefault(key, 0) + 1;
            map.put(key, c);
            if (c > best) best = c;
        }
        return best;
    }
}`,
    pythonSolution: `from collections import Counter
def largestPayloadSignatureGroup(payloads):
    cnt = Counter(''.join(sorted(p)) for p in payloads)
    return max(cnt.values())`
  },
  {
    number: 13,
    title: 'UPI QR TLV Field Extractor',
    fnName: 'extractQrTagValue',
    difficulty: 'Easy',
    description: 'EMVCo BharatQR payloads encode fields consecutively as 2-digit <code>tag</code> + 2-digit zero-padded <code>length</code> + <code>value</code>. Parse <code>qr</code> sequentially and return the value for <code>targetTag</code>, or <code>"MISSING"</code> if absent.',
    constraints: ['4 <= qr.length <= 500', 'targetTag.length == 2'],
    testCases: [
      { title: 'Test Case 1', input: 'qr = "000201010212540510000", targetTag = "54"', output: '10000' },
      { title: 'Test Case 2', input: 'qr = "000201010212", targetTag = "58"', output: 'MISSING' },
      { title: 'Test Case 3', input: 'qr = "5802IN5907PhonePe", targetTag = "59"', output: 'PhonePe' },
      { title: 'Test Case 4', input: 'qr = "000201", targetTag = "00"', output: '01' }
    ],
    javaSolution: `public class Solution {
    public static String extractQrTagValue(String qr, String targetTag) {
        int i = 0;
        while (i + 4 <= qr.length()) {
            String tag = qr.substring(i, i + 2);
            int len = Integer.parseInt(qr.substring(i + 2, i + 4));
            String val = qr.substring(i + 4, i + 4 + len);
            if (tag.equals(targetTag)) return val;
            i += 4 + len;
        }
        return "MISSING";
    }
}`,
    pythonSolution: `def extractQrTagValue(qr, targetTag):
    i = 0
    while i + 4 <= len(qr):
        tag = qr[i:i+2]
        ln = int(qr[i+2:i+4])
        val = qr[i+4:i+4+ln]
        if tag == targetTag:
            return val
        i += 4 + ln
    return "MISSING"`
  },
  {
    number: 14,
    title: 'Zero-Sum Ledger Balance Pivot',
    fnName: 'findLedgerEquilibrium',
    difficulty: 'Medium',
    description: 'Return the smallest 0-based pivot index <code>i</code> in signed ledger <code>flows</code> such that the sum of elements strictly to the left of <code>i</code> equals the sum of elements strictly to the right of <code>i</code>, or <code>-1</code> if none exists.',
    constraints: ['1 <= flows.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'flows = [10, 7, 3, 6, 5, 6]', output: '2' },
      { title: 'Test Case 2', input: 'flows = [1, 2, 3]', output: '-1' },
      { title: 'Test Case 3', input: 'flows = [2, 1, -1]', output: '0' },
      { title: 'Test Case 4', input: 'flows = [0, 0, 0]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int findLedgerEquilibrium(int[] flows) {
        long total = 0;
        for (int f : flows) total += f;
        long left = 0;
        for (int i = 0; i < flows.length; i++) {
            if (left == total - left - flows[i]) return i;
            left += flows[i];
        }
        return -1;
    }
}`,
    pythonSolution: `def findLedgerEquilibrium(flows):
    total = sum(flows)
    left = 0
    for i, f in enumerate(flows):
        if left == total - left - f:
            return i
        left += f
    return -1`
  },
  {
    number: 15,
    title: 'Priority Merchant Payout Partition',
    fnName: 'partitionPriorityPayouts',
    difficulty: 'Easy',
    description: 'Given payout amounts <code>amounts</code> and <code>threshold</code>, stably partition the array so all priority payouts (<code>&gt;= threshold</code>) appear before standard payouts (<code>&lt; threshold</code>), preserving relative order within each group.',
    constraints: ['1 <= amounts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'amounts = [200, 5000, 150, 8000, 4999], threshold = 5000', output: '[5000, 8000, 200, 150, 4999]' },
      { title: 'Test Case 2', input: 'amounts = [10, 20, 30], threshold = 100', output: '[10, 20, 30]' },
      { title: 'Test Case 3', input: 'amounts = [100, 200], threshold = 50', output: '[100, 200]' },
      { title: 'Test Case 4', input: 'amounts = [50, 100], threshold = 100', output: '[100, 50]' }
    ],
    javaSolution: `public class Solution {
    public static int[] partitionPriorityPayouts(int[] amounts, int threshold) {
        int[] res = new int[amounts.length];
        int idx = 0;
        for (int a : amounts) if (a >= threshold) res[idx++] = a;
        for (int a : amounts) if (a < threshold) res[idx++] = a;
        return res;
    }
}`,
    pythonSolution: `def partitionPriorityPayouts(amounts, threshold):
    return [a for a in amounts if a >= threshold] + [a for a in amounts if a < threshold]`
  },
  {
    number: 16,
    title: 'Sliding Window Fraud Burst Detector',
    fnName: 'countFraudWindows',
    difficulty: 'Medium',
    description: 'Given non-decreasing transaction timestamps <code>times</code> and corresponding amounts <code>amts</code>, count how many transactions <code>i</code> cause the cumulative spend in the closed interval <code>[times[i] - window, times[i]]</code> (over indices <code>&lt;= i</code>) to strictly exceed <code>limit</code>.',
    constraints: ['1 <= times.length == amts.length <= 10^5', '0 <= window <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'times = [1, 2, 4, 10, 11], amts = [500, 600, 300, 900, 200], window = 3, limit = 1000', output: '3' },
      { title: 'Test Case 2', input: 'times = [0, 5, 10], amts = [400, 400, 400], window = 4, limit = 500', output: '0' },
      { title: 'Test Case 3', input: 'times = [1, 1, 1], amts = [500, 500, 500], window = 0, limit = 1000', output: '1' },
      { title: 'Test Case 4', input: 'times = [2], amts = [1001], window = 5, limit = 1000', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int countFraudWindows(int[] times, int[] amts, int window, long limit) {
        int l = 0, flagged = 0;
        long winSum = 0;
        for (int r = 0; r < times.length; r++) {
            winSum += amts[r];
            while (times[r] - times[l] > window) {
                winSum -= amts[l++];
            }
            if (winSum > limit) flagged++;
        }
        return flagged;
    }
}`,
    pythonSolution: `def countFraudWindows(times, amts, window, limit):
    l = flagged = win_sum = 0
    for r, t in enumerate(times):
        win_sum += amts[r]
        while t - times[l] > window:
            win_sum -= amts[l]
            l += 1
        if win_sum > limit:
            flagged += 1
    return flagged`
  },
  {
    number: 17,
    title: 'Token Bucket Rate Limiter Simulator',
    fnName: 'countAllowedRequests',
    difficulty: 'Medium',
    description: 'A PhonePe API gateway uses a token bucket starting full at <code>capacity</code> tokens at time <code>0</code>, refilling <code>rate</code> tokens per second (capped at <code>capacity</code>). Given non-decreasing timestamps <code>times</code> and token weights <code>costs</code>, a request succeeds (consuming <code>costs[i]</code> tokens) only if current tokens <code>&gt;= costs[i]</code>. Return total allowed requests.',
    constraints: ['1 <= times.length == costs.length <= 10^5', '1 <= capacity, rate <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'times = [0, 0, 1, 2], costs = [4, 3, 2, 4], capacity = 5, rate = 2', output: '2' },
      { title: 'Test Case 2', input: 'times = [0, 1, 2], costs = [5, 5, 5], capacity = 5, rate = 1', output: '1' },
      { title: 'Test Case 3', input: 'times = [10, 20], costs = [6, 5], capacity = 5, rate = 1', output: '1' },
      { title: 'Test Case 4', input: 'times = [0, 5], costs = [3, 4], capacity = 5, rate = 1', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int countAllowedRequests(int[] times, int[] costs, long capacity, long rate) {
        long tokens = capacity;
        int prevT = 0, allowed = 0;
        for (int i = 0; i < times.length; i++) {
            tokens = Math.min(capacity, tokens + (long)(times[i] - prevT) * rate);
            prevT = times[i];
            if (tokens >= costs[i]) {
                tokens -= costs[i];
                allowed++;
            }
        }
        return allowed;
    }
}`,
    pythonSolution: `def countAllowedRequests(times, costs, capacity, rate):
    tokens = capacity
    prev_t = allowed = 0
    for t, c in zip(times, costs):
        tokens = min(capacity, tokens + (t - prev_t) * rate)
        prev_t = t
        if tokens >= c:
            tokens -= c
            allowed += 1
    return allowed`
  },
  {
    number: 18,
    title: 'NPCI Switch Throughput Binary Search',
    fnName: 'minSwitchCapacity',
    difficulty: 'Medium',
    description: 'Given pending settlement batch sizes <code>batches</code> and an SLA deadline of <code>hours</code>, each batch is processed independently at integer throughput <code>cap</code> per hour (taking <code>ceil(b / cap)</code> hours). Return the minimum integer <code>cap</code> so total processing hours <code>&lt;= hours</code>.',
    constraints: ['1 <= batches.length <= 10^5', 'batches.length <= hours <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'batches = [3, 6, 7, 11], hours = 8', output: '4' },
      { title: 'Test Case 2', input: 'batches = [30, 11, 23, 4, 20], hours = 5', output: '30' },
      { title: 'Test Case 3', input: 'batches = [30, 11, 23, 4, 20], hours = 6', output: '23' },
      { title: 'Test Case 4', input: 'batches = [100], hours = 10', output: '10' }
    ],
    javaSolution: `public class Solution {
    public static int minSwitchCapacity(int[] batches, int hours) {
        int lo = 1, hi = 1;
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
    pythonSolution: `def minSwitchCapacity(batches, hours):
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
    number: 19,
    title: 'Merchant Settlement Hold Merge',
    fnName: 'mergeSettlementWindows',
    difficulty: 'Medium',
    description: 'Given merchant settlement hold intervals <code>windows</code> <code>[start, end]</code>, merge all overlapping or touching intervals and return the sorted non-overlapping list.',
    constraints: ['1 <= windows.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'windows = [[1, 3], [2, 6], [8, 10], [15, 18]]', output: '[[1, 6], [8, 10], [15, 18]]' },
      { title: 'Test Case 2', input: 'windows = [[1, 4], [4, 5]]', output: '[[1, 5]]' },
      { title: 'Test Case 3', input: 'windows = [[5, 9], [1, 3]]', output: '[[1, 3], [5, 9]]' },
      { title: 'Test Case 4', input: 'windows = [[2, 7]]', output: '[[2, 7]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] mergeSettlementWindows(int[][] windows) {
        Arrays.sort(windows, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> res = new ArrayList<>();
        for (int[] w : windows) {
            if (res.isEmpty() || res.get(res.size() - 1)[1] < w[0]) {
                res.add(new int[]{w[0], w[1]});
            } else {
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], w[1]);
            }
        }
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def mergeSettlementWindows(windows):
    windows = sorted(windows)
    res = []
    for s, e in windows:
        if not res or res[-1][1] < s:
            res.append([s, e])
        else:
            res[-1][1] = max(res[-1][1], e)
    return res`
  },
  {
    number: 20,
    title: 'Next Higher Bank Latency Wait',
    fnName: 'nextLatencySpikeWait',
    difficulty: 'Medium',
    description: 'Given bank gateway latencies <code>latencies</code> per tick, return an array where index <code>i</code> holds how many ticks you must wait after <code>i</code> for a strictly higher latency, or <code>0</code> if none exists.',
    constraints: ['1 <= latencies.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'latencies = [73, 74, 75, 71, 69, 72, 76, 73]', output: '[1, 1, 4, 2, 1, 1, 0, 0]' },
      { title: 'Test Case 2', input: 'latencies = [30, 40, 50, 60]', output: '[1, 1, 1, 0]' },
      { title: 'Test Case 3', input: 'latencies = [90, 80, 70]', output: '[0, 0, 0]' },
      { title: 'Test Case 4', input: 'latencies = [50, 50, 60]', output: '[2, 1, 0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] nextLatencySpikeWait(int[] latencies) {
        int n = latencies.length;
        int[] ans = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && latencies[st.peek()] < latencies[i]) {
                int j = st.pop();
                ans[j] = i - j;
            }
            st.push(i);
        }
        return ans;
    }
}`,
    pythonSolution: `def nextLatencySpikeWait(latencies):
    ans = [0] * len(latencies)
    st = []
    for i, x in enumerate(latencies):
        while st and latencies[st[-1]] < x:
            j = st.pop()
            ans[j] = i - j
        st.append(i)
    return ans`
  },
  {
    number: 21,
    title: 'Two-Factor Wallet Split Pair Match',
    fnName: 'hasExactSplitPair',
    difficulty: 'Medium',
    description: 'Given a sorted array of eligible split-instrument balances <code>balances</code> and an order <code>target</code>, return <code>true</code> if two distinct indices sum to exactly <code>target</code>, else <code>false</code>.',
    constraints: ['1 <= balances.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'balances = [100, 250, 400, 750, 1200], target = 1000', output: 'true' },
      { title: 'Test Case 2', input: 'balances = [50, 100, 200], target = 100', output: 'false' },
      { title: 'Test Case 3', input: 'balances = [300, 300], target = 600', output: 'true' },
      { title: 'Test Case 4', input: 'balances = [500], target = 500', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean hasExactSplitPair(int[] balances, long target) {
        int l = 0, r = balances.length - 1;
        while (l < r) {
            long s = (long) balances[l] + balances[r];
            if (s == target) return true;
            if (s < target) l++;
            else r--;
        }
        return false;
    }
}`,
    pythonSolution: `def hasExactSplitPair(balances, target):
    l, r = 0, len(balances) - 1
    while l < r:
        s = balances[l] + balances[r]
        if s == target:
            return True
        if s < target:
            l += 1
        else:
            r -= 1
    return False`
  },
  {
    number: 22,
    title: 'Subarray Sum Equals Exact Chargeback',
    fnName: 'countChargebackSubarrays',
    difficulty: 'Medium',
    description: 'Given signed ledger entries <code>entries</code> and target dispute value <code>target</code>, return the total number of contiguous subarrays whose sum equals <code>target</code>.',
    constraints: ['1 <= entries.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'entries = [1, 1, 1], target = 2', output: '2' },
      { title: 'Test Case 2', input: 'entries = [1, 2, 3, -3, 3], target = 3', output: '5' },
      { title: 'Test Case 3', input: 'entries = [0, 0, 0], target = 0', output: '6' },
      { title: 'Test Case 4', input: 'entries = [5], target = 10', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countChargebackSubarrays(int[] entries, long target) {
        Map<Long, Integer> pref = new HashMap<>();
        pref.put(0L, 1);
        long s = 0, ans = 0;
        for (int x : entries) {
            s += x;
            ans += pref.getOrDefault(s - target, 0);
            pref.put(s, pref.getOrDefault(s, 0) + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import defaultdict
def countChargebackSubarrays(entries, target):
    pref = defaultdict(int)
    pref[0] = 1
    s = ans = 0
    for x in entries:
        s += x
        ans += pref[s - target]
        pref[s] += 1
    return ans`
  },
  {
    number: 23,
    title: 'Longest Valid Fraud Rule Parentheses',
    fnName: 'longestValidRuleExpr',
    difficulty: 'Medium',
    description: 'PhonePe fraud rule expressions use nested parentheses. Given a string <code>s</code> containing only <code>(</code> and <code>)</code>, return the length of the longest valid (well-formed) parentheses substring.',
    constraints: ['0 <= s.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 's = "(()()"', output: '4' },
      { title: 'Test Case 2', input: 's = ")()())"', output: '4' },
      { title: 'Test Case 3', input: 's = "((("', output: '0' },
      { title: 'Test Case 4', input: 's = "(())()"', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestValidRuleExpr(String s) {
        Deque<Integer> st = new ArrayDeque<>();
        st.push(-1);
        int best = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') st.push(i);
            else {
                st.pop();
                if (st.isEmpty()) st.push(i);
                else best = Math.max(best, i - st.peek());
            }
        }
        return best;
    }
}`,
    pythonSolution: `def longestValidRuleExpr(s):
    st = [-1]
    best = 0
    for i, ch in enumerate(s):
        if ch == '(':
            st.append(i)
        else:
            st.pop()
            if not st:
                st.append(i)
            else:
                best = max(best, i - st[-1])
    return best`
  },
  {
    number: 24,
    title: 'Minimum Swaps To Group Failed Txns',
    fnName: 'minSwapsGroupFailures',
    difficulty: 'Medium',
    description: 'Given a binary array <code>status</code> where <code>1</code> marks a failed UPI transaction and <code>0</code> marks success, return the minimum number of swaps (of any two positions) required to group all <code>1</code>s into a contiguous block.',
    constraints: ['1 <= status.length <= 10^5', 'status[i] in {0, 1}'],
    testCases: [
      { title: 'Test Case 1', input: 'status = [1, 0, 1, 0, 1]', output: '1' },
      { title: 'Test Case 2', input: 'status = [0, 0, 0, 1, 0]', output: '0' },
      { title: 'Test Case 3', input: 'status = [1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1]', output: '3' },
      { title: 'Test Case 4', input: 'status = [0, 0, 0]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int minSwapsGroupFailures(int[] status) {
        int ones = 0;
        for (int x : status) ones += x;
        if (ones <= 1) return 0;
        int cur = 0, maxOnes = 0;
        for (int i = 0; i < status.length; i++) {
            cur += status[i];
            if (i >= ones) cur -= status[i - ones];
            if (i >= ones - 1) maxOnes = Math.max(maxOnes, cur);
        }
        return ones - maxOnes;
    }
}`,
    pythonSolution: `def minSwapsGroupFailures(status):
    ones = sum(status)
    if ones <= 1:
        return 0
    cur = sum(status[:ones])
    best = cur
    for i in range(ones, len(status)):
        cur += status[i] - status[i - ones]
        if cur > best:
            best = cur
    return ones - best`
  },
  {
    number: 25,
    title: 'Peak Concurrent UPI Sessions',
    fnName: 'maxConcurrentSessions',
    difficulty: 'Medium',
    description: 'Given active checkout session intervals <code>sessions</code> <code>[start, end)</code> (half-open, so a session ending at <code>t</code> does not overlap one starting at <code>t</code>), return the maximum number of concurrent sessions.',
    constraints: ['1 <= sessions.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'sessions = [[0, 30], [5, 10], [15, 20]]', output: '2' },
      { title: 'Test Case 2', input: 'sessions = [[1, 5], [5, 10], [10, 15]]', output: '1' },
      { title: 'Test Case 3', input: 'sessions = [[1, 10], [2, 10], [3, 10]]', output: '3' },
      { title: 'Test Case 4', input: 'sessions = [[4, 9]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxConcurrentSessions(int[][] sessions) {
        int n = sessions.length;
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) { s[i] = sessions[i][0]; e[i] = sessions[i][1]; }
        Arrays.sort(s); Arrays.sort(e);
        int i = 0, j = 0, cur = 0, best = 0;
        while (i < n) {
            if (s[i] < e[j]) { cur++; best = Math.max(best, cur); i++; }
            else { cur--; j++; }
        }
        return best;
    }
}`,
    pythonSolution: `def maxConcurrentSessions(sessions):
    s = sorted(x[0] for x in sessions)
    e = sorted(x[1] for x in sessions)
    i = j = cur = best = 0
    while i < len(s):
        if s[i] < e[j]:
            cur += 1
            best = max(best, cur)
            i += 1
        else:
            cur -= 1
            j += 1
    return best`
  },
  {
    number: 26,
    title: 'Subarray At Most K Distinct Merchants',
    fnName: 'longestKMerchantStreak',
    difficulty: 'Medium',
    description: 'Given a stream of merchant IDs <code>merchants</code> and integer <code>k</code>, return the maximum length of a contiguous subarray containing at most <code>k</code> distinct merchants.',
    constraints: ['1 <= merchants.length <= 10^5', '0 <= k <= merchants.length'],
    testCases: [
      { title: 'Test Case 1', input: 'merchants = [1, 2, 1, 2, 3], k = 2', output: '4' },
      { title: 'Test Case 2', input: 'merchants = [1, 2, 3, 4], k = 1', output: '1' },
      { title: 'Test Case 3', input: 'merchants = [5, 5, 5], k = 0', output: '0' },
      { title: 'Test Case 4', input: 'merchants = [1, 2, 1, 3, 4, 3, 4], k = 2', output: '4' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestKMerchantStreak(int[] merchants, int k) {
        if (k == 0) return 0;
        Map<Integer, Integer> cnt = new HashMap<>();
        int l = 0, best = 0;
        for (int r = 0; r < merchants.length; r++) {
            cnt.put(merchants[r], cnt.getOrDefault(merchants[r], 0) + 1);
            while (cnt.size() > k) {
                int lv = merchants[l++];
                int c = cnt.get(lv) - 1;
                if (c == 0) cnt.remove(lv);
                else cnt.put(lv, c);
            }
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `from collections import defaultdict
def longestKMerchantStreak(merchants, k):
    if k == 0:
        return 0
    cnt = defaultdict(int)
    l = best = 0
    for r, m in enumerate(merchants):
        cnt[m] += 1
        while len(cnt) > k:
            lv = merchants[l]
            cnt[lv] -= 1
            if cnt[lv] == 0:
                del cnt[lv]
            l += 1
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 27,
    title: 'Daily Settlement Matrix Spiral Audit',
    fnName: 'spiralAuditMatrix',
    difficulty: 'Medium',
    description: 'Given an <code>R x C</code> reconciliation matrix <code>mat</code>, return all elements in clockwise spiral order starting from <code>(0, 0)</code>.',
    constraints: ['1 <= R, C <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[1, 2, 3, 6, 9, 8, 7, 4, 5]' },
      { title: 'Test Case 2', input: 'mat = [[1, 2, 3, 4], [5, 6, 7, 8]]', output: '[1, 2, 3, 4, 8, 7, 6, 5]' },
      { title: 'Test Case 3', input: 'mat = [[9]]', output: '[9]' },
      { title: 'Test Case 4', input: 'mat = [[1], [2], [3]]', output: '[1, 2, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] spiralAuditMatrix(int[][] mat) {
        int R = mat.length, C = mat[0].length;
        int[] res = new int[R * C];
        int top = 0, bot = R - 1, left = 0, right = C - 1, idx = 0;
        while (top <= bot && left <= right) {
            for (int c = left; c <= right; c++) res[idx++] = mat[top][c];
            top++;
            for (int r = top; r <= bot; r++) res[idx++] = mat[r][right];
            right--;
            if (top <= bot) {
                for (int c = right; c >= left; c--) res[idx++] = mat[bot][c];
                bot--;
            }
            if (left <= right) {
                for (int r = bot; r >= top; r--) res[idx++] = mat[r][left];
                left++;
            }
        }
        return res;
    }
}`,
    pythonSolution: `def spiralAuditMatrix(mat):
    res = []
    top, bot, left, right = 0, len(mat) - 1, 0, len(mat[0]) - 1
    while top <= bot and left <= right:
        for c in range(left, right + 1):
            res.append(mat[top][c])
        top += 1
        for r in range(top, bot + 1):
            res.append(mat[r][right])
        right -= 1
        if top <= bot:
            for c in range(right, left - 1, -1):
                res.append(mat[bot][c])
            bot -= 1
        if left <= right:
            for r in range(bot, top - 1, -1):
                res.append(mat[r][left])
            left += 1
    return res`
  },
  {
    number: 28,
    title: 'Minimum Bank Failover Hotfix Windows',
    fnName: 'minGatewayPatches',
    difficulty: 'Medium',
    description: 'Given unsorted timestamps <code>fails</code> of bank gateway incidents and a patch window length <code>dur</code>, applying a patch at time <code>t</code> covers all incidents in <code>[t, t + dur - 1]</code>. Return the minimum number of patches needed to cover every incident.',
    constraints: ['1 <= fails.length <= 10^5', '1 <= dur <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'fails = [1, 5, 2, 8, 3, 12], dur = 3', output: '4' },
      { title: 'Test Case 2', input: 'fails = [10, 11, 12], dur = 3', output: '1' },
      { title: 'Test Case 3', input: 'fails = [1, 10, 20], dur = 5', output: '3' },
      { title: 'Test Case 4', input: 'fails = [4, 4, 4], dur = 1', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minGatewayPatches(int[] fails, int dur) {
        Arrays.sort(fails);
        int patches = 0;
        long coveredUntil = Long.MIN_VALUE;
        for (int t : fails) {
            if (t > coveredUntil) {
                patches++;
                coveredUntil = (long) t + dur - 1;
            }
        }
        return patches;
    }
}`,
    pythonSolution: `def minGatewayPatches(fails, dur):
    fails = sorted(fails)
    patches = 0
    covered = -10**18
    for t in fails:
        if t > covered:
            patches += 1
            covered = t + dur - 1
    return patches`
  },
  {
    number: 29,
    title: 'Wallet Switch Bandwidth Capacity',
    fnName: 'canHandleLoad',
    difficulty: 'Medium',
    description: 'Each scheduled batch settlement job <code>[tps, start, end]</code> consumes <code>tps</code> throughput over half-open interval <code>[start, end)</code>. Given <code>jobs</code> and cluster <code>capacity</code>, return <code>true</code> if concurrent load never exceeds <code>capacity</code>.',
    constraints: ['1 <= jobs.length <= 10^5', '0 <= start < end <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'jobs = [[2, 1, 5], [3, 3, 7]], capacity = 4', output: 'false' },
      { title: 'Test Case 2', input: 'jobs = [[2, 1, 5], [3, 3, 7]], capacity = 5', output: 'true' },
      { title: 'Test Case 3', input: 'jobs = [[4, 0, 3], [4, 3, 6]], capacity = 4', output: 'true' },
      { title: 'Test Case 4', input: 'jobs = [[10, 2, 4]], capacity = 9', output: 'false' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean canHandleLoad(int[][] jobs, long capacity) {
        TreeMap<Integer, Long> diff = new TreeMap<>();
        for (int[] j : jobs) {
            diff.put(j[1], diff.getOrDefault(j[1], 0L) + j[0]);
            diff.put(j[2], diff.getOrDefault(j[2], 0L) - j[0]);
        }
        long cur = 0;
        for (long d : diff.values()) {
            cur += d;
            if (cur > capacity) return false;
        }
        return true;
    }
}`,
    pythonSolution: `from collections import defaultdict
def canHandleLoad(jobs, capacity):
    diff = defaultdict(int)
    for tps, s, e in jobs:
        diff[s] += tps
        diff[e] -= tps
    cur = 0
    for t in sorted(diff):
        cur += diff[t]
        if cur > capacity:
            return False
    return True`
  },
  {
    number: 30,
    title: 'K-th Largest Merchant Volume',
    fnName: 'kthLargestVolume',
    difficulty: 'Medium',
    description: 'Given an unsorted array of daily merchant volumes <code>volumes</code> and 1-indexed integer <code>k</code>, return the <code>k</code>-th largest volume (counting duplicates).',
    constraints: ['1 <= k <= volumes.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'volumes = [3, 2, 1, 5, 6, 4], k = 2', output: '5' },
      { title: 'Test Case 2', input: 'volumes = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4', output: '4' },
      { title: 'Test Case 3', input: 'volumes = [100], k = 1', output: '100' },
      { title: 'Test Case 4', input: 'volumes = [7, 7, 7], k = 2', output: '7' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int kthLargestVolume(int[] volumes, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int v : volumes) {
            pq.offer(v);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }
}`,
    pythonSolution: `import heapq
def kthLargestVolume(volumes, k):
    pq = []
    for v in volumes:
        heapq.heappush(pq, v)
        if len(pq) > k:
            heapq.heappop(pq)
    return pq[0]`
  },
  {
    number: 31,
    title: 'Rotate Settlement Matrix 90 Degrees',
    fnName: 'rotateAuditGrid',
    difficulty: 'Medium',
    description: 'Given an <code>N x N</code> settlement grid <code>grid</code>, return a new matrix rotated 90 degrees clockwise.',
    constraints: ['1 <= N <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[[7, 4, 1], [8, 5, 2], [9, 6, 3]]' },
      { title: 'Test Case 2', input: 'grid = [[1, 2], [3, 4]]', output: '[[3, 1], [4, 2]]' },
      { title: 'Test Case 3', input: 'grid = [[42]]', output: '[[42]]' },
      { title: 'Test Case 4', input: 'grid = [[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]', output: '[[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]' }
    ],
    javaSolution: `public class Solution {
    public static int[][] rotateAuditGrid(int[][] grid) {
        int n = grid.length;
        int[][] res = new int[n][n];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                res[c][n - 1 - r] = grid[r][c];
            }
        }
        return res;
    }
}`,
    pythonSolution: `def rotateAuditGrid(grid):
    n = len(grid)
    return [[grid[n - 1 - r][c] for r in range(n)] for c in range(n)]`
  },
  {
    number: 32,
    title: 'Evaluate Reverse Polish Fraud Formula',
    fnName: 'evalFraudRpn',
    difficulty: 'Medium',
    description: 'Evaluate a fraud scoring formula given as Reverse Polish Notation tokens <code>tokens</code> containing integers and operators <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (integer division truncating toward zero).',
    constraints: ['1 <= tokens.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tokens = ["2", "1", "+", "3", "*"]', output: '9' },
      { title: 'Test Case 2', input: 'tokens = ["4", "13", "5", "/", "+"]', output: '6' },
      { title: 'Test Case 3', input: 'tokens = ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]', output: '22' },
      { title: 'Test Case 4', input: 'tokens = ["-7", "2", "/"]', output: '-3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int evalFraudRpn(String[] tokens) {
        Deque<Integer> st = new ArrayDeque<>();
        for (String t : tokens) {
            if (t.equals("+") || t.equals("-") || t.equals("*") || t.equals("/")) {
                int b = st.pop(), a = st.pop();
                if (t.equals("+")) st.push(a + b);
                else if (t.equals("-")) st.push(a - b);
                else if (t.equals("*")) st.push(a * b);
                else st.push(a / b);
            } else {
                st.push(Integer.parseInt(t));
            }
        }
        return st.pop();
    }
}`,
    pythonSolution: `def evalFraudRpn(tokens):
    st = []
    for t in tokens:
        if t in ('+', '-', '*', '/'):
            b, a = st.pop(), st.pop()
            if t == '+': st.append(a + b)
            elif t == '-': st.append(a - b)
            elif t == '*': st.append(a * b)
            else: st.append(int(a / b))
        else:
            st.append(int(t))
    return st[0]`
  },
  {
    number: 33,
    title: 'Longest Unique Txn Code Substring',
    fnName: 'longestUniqueCodeWindow',
    difficulty: 'Medium',
    description: 'Given a stream string of transaction channel codes <code>s</code>, return the length of the longest substring with all distinct characters.',
    constraints: ['0 <= s.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 's = "abcabcbb"', output: '3' },
      { title: 'Test Case 2', input: 's = "bbbbb"', output: '1' },
      { title: 'Test Case 3', input: 's = "pwwkew"', output: '3' },
      { title: 'Test Case 4', input: 's = "upi"', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestUniqueCodeWindow(String s) {
        Map<Character, Integer> last = new HashMap<>();
        int l = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (last.containsKey(c) && last.get(c) >= l) {
                l = last.get(c) + 1;
            }
            last.put(c, r);
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def longestUniqueCodeWindow(s):
    last = {}
    l = best = 0
    for r, c in enumerate(s):
        if c in last and last[c] >= l:
            l = last[c] + 1
        last[c] = r
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 34,
    title: 'Search Rotated Sorted Settlement Log',
    fnName: 'searchRotatedLedger',
    difficulty: 'Medium',
    description: 'An archived strictly increasing array of ledger sequence IDs was rotated at an unknown pivot to form <code>nums</code>. Return the 0-based index of <code>target</code> in <code>O(log n)</code> time, or <code>-1</code> if absent.',
    constraints: ['1 <= nums.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0', output: '4' },
      { title: 'Test Case 2', input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 3', output: '-1' },
      { title: 'Test Case 3', input: 'nums = [1], target = 1', output: '0' },
      { title: 'Test Case 4', input: 'nums = [10, 20, 30, 5, 8], target = 20', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int searchRotatedLedger(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[lo] <= nums[mid]) {
                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }
}`,
    pythonSolution: `def searchRotatedLedger(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`
  },
  {
    number: 35,
    title: 'Minimum Subarray Exceeding Risk Limit',
    fnName: 'minSubarrayAboveRisk',
    difficulty: 'Medium',
    description: 'Given positive integer risk scores <code>scores</code> and threshold <code>limit</code>, return the minimal length of a contiguous subarray whose sum is <code>&gt;= limit</code>, or <code>0</code> if no such subarray exists.',
    constraints: ['1 <= scores.length <= 10^5', '1 <= scores[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'scores = [2, 3, 1, 2, 4, 3], limit = 7', output: '2' },
      { title: 'Test Case 2', input: 'scores = [1, 4, 4], limit = 4', output: '1' },
      { title: 'Test Case 3', input: 'scores = [1, 1, 1, 1], limit = 10', output: '0' },
      { title: 'Test Case 4', input: 'scores = [5, 1, 3, 5, 10, 7], limit = 15', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int minSubarrayAboveRisk(int[] scores, long limit) {
        int l = 0, best = Integer.MAX_VALUE;
        long sum = 0;
        for (int r = 0; r < scores.length; r++) {
            sum += scores[r];
            while (sum >= limit) {
                best = Math.min(best, r - l + 1);
                sum -= scores[l++];
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }
}`,
    pythonSolution: `def minSubarrayAboveRisk(scores, limit):
    l = s = 0
    best = float('inf')
    for r, x in enumerate(scores):
        s += x
        while s >= limit:
            best = min(best, r - l + 1)
            s -= scores[l]
            l += 1
    return 0 if best == float('inf') else best`
  },
  {
    number: 36,
    title: 'Bank Switch Dijkstra Lowest Fee Path',
    fnName: 'cheapestSwitchRoute',
    difficulty: 'Medium',
    description: 'Given <code>n</code> clearing bank nodes (<code>0..n-1</code>) and directed routing links <code>edges</code> <code>[u, v, fee]</code> with non-negative fees, return the minimum total fee from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 1000', '0 <= edges.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5]], src = 0, dst = 3', output: '4' },
      { title: 'Test Case 2', input: 'n = 3, edges = [[0, 1, 5]], src = 0, dst = 2', output: '-1' },
      { title: 'Test Case 3', input: 'n = 2, edges = [], src = 1, dst = 1', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, edges = [[0, 1, 10], [0, 2, 3], [2, 1, 2]], src = 0, dst = 1', output: '5' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long cheapestSwitchRoute(int n, int[][] edges, int src, int dst) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] e : edges) g.get(e[0]).add(new int[]{e[1], e[2]});
        long[] dist = new long[n];
        Arrays.fill(dist, Long.MAX_VALUE);
        dist[src] = 0;
        PriorityQueue<long[]> pq = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        pq.add(new long[]{0, src});
        while (!pq.isEmpty()) {
            long[] cur = pq.poll();
            long d = cur[0]; int u = (int) cur[1];
            if (d > dist[u]) continue;
            if (u == dst) return d;
            for (int[] e : g.get(u)) {
                if (d + e[1] < dist[e[0]]) {
                    dist[e[0]] = d + e[1];
                    pq.add(new long[]{dist[e[0]], e[0]});
                }
            }
        }
        return -1;
    }
}`,
    pythonSolution: `import heapq
def cheapestSwitchRoute(n, edges, src, dst):
    g = [[] for _ in range(n)]
    for u, v, w in edges:
        g[u].append((v, w))
    dist = [float('inf')] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        if u == dst:
            return d
        for v, w in g[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return -1`
  },
  {
    number: 37,
    title: 'Merchant Payout Topological Order',
    fnName: 'resolveSettlementOrder',
    difficulty: 'Medium',
    description: 'Given <code>n</code> settlement steps (<code>0..n-1</code>) and prerequisite pairs <code>deps</code> <code>[before, after]</code>, return the lexicographically smallest valid execution order, or an empty array <code>[]</code> if a dependency cycle exists.',
    constraints: ['1 <= n <= 1000', '0 <= deps.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, deps = [[1, 0], [2, 0], [3, 1], [3, 2]]', output: '[3, 1, 2, 0]' },
      { title: 'Test Case 2', input: 'n = 2, deps = [[0, 1], [1, 0]]', output: '[]' },
      { title: 'Test Case 3', input: 'n = 3, deps = []', output: '[0, 1, 2]' },
      { title: 'Test Case 4', input: 'n = 3, deps = [[2, 0]]', output: '[1, 2, 0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] resolveSettlementOrder(int n, int[][] deps) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[] ind = new int[n];
        for (int[] d : deps) {
            g.get(d[0]).add(d[1]);
            ind[d[1]]++;
        }
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int i = 0; i < n; i++) if (ind[i] == 0) pq.add(i);
        int[] order = new int[n];
        int idx = 0;
        while (!pq.isEmpty()) {
            int u = pq.poll();
            order[idx++] = u;
            for (int v : g.get(u)) {
                if (--ind[v] == 0) pq.add(v);
            }
        }
        return idx == n ? order : new int[0];
    }
}`,
    pythonSolution: `import heapq
def resolveSettlementOrder(n, deps):
    g = [[] for _ in range(n)]
    ind = [0] * n
    for u, v in deps:
        g[u].append(v)
        ind[v] += 1
    pq = [i for i in range(n) if ind[i] == 0]
    heapq.heapify(pq)
    order = []
    while pq:
        u = heapq.heappop(pq)
        order.append(u)
        for v in g[u]:
            ind[v] -= 1
            if ind[v] == 0:
                heapq.heappush(pq, v)
    return order if len(order) == n else []`
  },
  {
    number: 38,
    title: 'Fraud Ring Connected Components DSU',
    fnName: 'countFraudClusters',
    difficulty: 'Medium',
    description: 'Given <code>n</code> user accounts (<code>0..n-1</code>) and undirected shared-device edges <code>links</code> <code>[u, v]</code>, return the number of connected fraud clusters using Union-Find.',
    constraints: ['1 <= n <= 10^5', '0 <= links.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, links = [[0, 1], [1, 2], [3, 4]]', output: '2' },
      { title: 'Test Case 2', input: 'n = 4, links = []', output: '4' },
      { title: 'Test Case 3', input: 'n = 3, links = [[0, 1], [1, 2], [0, 2]]', output: '1' },
      { title: 'Test Case 4', input: 'n = 1, links = []', output: '1' }
    ],
    javaSolution: `public class Solution {
    static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static int countFraudClusters(int n, int[][] links) {
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        int comps = n;
        for (int[] e : links) {
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a != b) { p[a] = b; comps--; }
        }
        return comps;
    }
}`,
    pythonSolution: `def countFraudClusters(n, links):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    comps = n
    for u, v in links:
        a, b = find(u), find(v)
        if a != b:
            p[a] = b
            comps -= 1
    return comps`
  },
  {
    number: 39,
    title: 'Top K Frequent Error Codes',
    fnName: 'topKErrorCodes',
    difficulty: 'Medium',
    description: 'Given integer NPCI error codes <code>codes</code> and integer <code>k</code>, return the <code>k</code> most frequent error codes ordered by frequency descending, breaking ties by smaller error code ascending.',
    constraints: ['1 <= codes.length <= 10^5', '1 <= k <= distinct(codes)'],
    testCases: [
      { title: 'Test Case 1', input: 'codes = [91, 91, 91, 50, 50, 10], k = 2', output: '[91, 50]' },
      { title: 'Test Case 2', input: 'codes = [4, 1, 2, 2, 1, 4], k = 2', output: '[1, 2]' },
      { title: 'Test Case 3', input: 'codes = [99], k = 1', output: '[99]' },
      { title: 'Test Case 4', input: 'codes = [5, 3, 5, 3, 1], k = 3', output: '[3, 5, 1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] topKErrorCodes(int[] codes, int k) {
        Map<Integer, Integer> cnt = new HashMap<>();
        for (int c : codes) cnt.put(c, cnt.getOrDefault(c, 0) + 1);
        List<Integer> keys = new ArrayList<>(cnt.keySet());
        keys.sort((a, b) -> {
            int ca = cnt.get(a), cb = cnt.get(b);
            return ca != cb ? Integer.compare(cb, ca) : Integer.compare(a, b);
        });
        int[] res = new int[k];
        for (int i = 0; i < k; i++) res[i] = keys.get(i);
        return res;
    }
}`,
    pythonSolution: `from collections import Counter
import heapq
def topKErrorCodes(codes, k):
    cnt = Counter(codes)
    return [c for c, _ in heapq.nsmallest(k, cnt.items(), key=lambda x: (-x[1], x[0]))]`
  },
  {
    number: 40,
    title: 'Longest Increasing Transaction Sequence',
    fnName: 'longestIncreasingTxn',
    difficulty: 'Medium',
    description: 'Given a chronological list of transaction amounts <code>amounts</code>, return the length of the longest strictly increasing subsequence.',
    constraints: ['1 <= amounts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'amounts = [10, 9, 2, 5, 3, 7, 101, 18]', output: '4' },
      { title: 'Test Case 2', input: 'amounts = [0, 1, 0, 3, 2, 3]', output: '4' },
      { title: 'Test Case 3', input: 'amounts = [7, 7, 7, 7]', output: '1' },
      { title: 'Test Case 4', input: 'amounts = [50]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestIncreasingTxn(int[] amounts) {
        int[] tails = new int[amounts.length];
        int len = 0;
        for (int x : amounts) {
            int i = Arrays.binarySearch(tails, 0, len, x);
            if (i < 0) i = -(i + 1);
            tails[i] = x;
            if (i == len) len++;
        }
        return len;
    }
}`,
    pythonSolution: `from bisect import bisect_left
def longestIncreasingTxn(amounts):
    tails = []
    for x in amounts:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`
  },
  {
    number: 41,
    title: 'Cashback Campaign 0/1 Knapsack',
    fnName: 'maxCashbackWithinBudget',
    difficulty: 'Medium',
    description: 'Given campaign <code>costs</code>, expected user retention <code>rewards</code>, and total marketing <code>budget</code>, each campaign can be selected at most once. Return the maximum total reward achievable within <code>budget</code>.',
    constraints: ['1 <= costs.length == rewards.length <= 200', '0 <= budget <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'costs = [2, 3, 4, 5], rewards = [3, 4, 5, 6], budget = 5', output: '7' },
      { title: 'Test Case 2', input: 'costs = [10, 20], rewards = [5, 10], budget = 5', output: '0' },
      { title: 'Test Case 3', input: 'costs = [1, 2, 3], rewards = [10, 15, 40], budget = 6', output: '65' },
      { title: 'Test Case 4', input: 'costs = [4], rewards = [9], budget = 4', output: '9' }
    ],
    javaSolution: `public class Solution {
    public static int maxCashbackWithinBudget(int[] costs, int[] rewards, int budget) {
        int[] dp = new int[budget + 1];
        for (int i = 0; i < costs.length; i++) {
            for (int b = budget; b >= costs[i]; b--) {
                dp[b] = Math.max(dp[b], dp[b - costs[i]] + rewards[i]);
            }
        }
        return dp[budget];
    }
}`,
    pythonSolution: `def maxCashbackWithinBudget(costs, rewards, budget):
    dp = [0] * (budget + 1)
    for c, r in zip(costs, rewards):
        for b in range(budget, c - 1, -1):
            if dp[b - c] + r > dp[b]:
                dp[b] = dp[b - c] + r
    return dp[budget]`
  },
  {
    number: 42,
    title: 'Trie VPA Handle Prefix Counter',
    fnName: 'countVpaPrefixMatches',
    difficulty: 'Medium',
    description: 'Given a list of VPA handles <code>vpas</code> and prefix queries <code>prefixes</code>, build a Trie and return an array with the count of VPAs in <code>vpas</code> that start with each query prefix.',
    constraints: ['1 <= vpas.length <= 10^4', '1 <= prefixes.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'vpas = ["pay", "paytm", "phonepe", "ph"], prefixes = ["p", "ph", "pa", "z"]', output: '[4, 2, 2, 0]' },
      { title: 'Test Case 2', input: 'vpas = ["ybl", "ybl", "ibl"], prefixes = ["ybl", "ib"]', output: '[2, 1]' },
      { title: 'Test Case 3', input: 'vpas = ["upi"], prefixes = ["upix"]', output: '[0]' },
      { title: 'Test Case 4', input: 'vpas = ["axl"], prefixes = ["a"]', output: '[1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static class Node {
        Map<Character, Node> ch = new HashMap<>();
        int count = 0;
    }
    public static int[] countVpaPrefixMatches(String[] vpas, String[] prefixes) {
        Node root = new Node();
        for (String v : vpas) {
            Node cur = root;
            for (int i = 0; i < v.length(); i++) {
                cur = cur.ch.computeIfAbsent(v.charAt(i), k -> new Node());
                cur.count++;
            }
        }
        int[] res = new int[prefixes.length];
        for (int i = 0; i < prefixes.length; i++) {
            Node cur = root;
            for (int j = 0; j < prefixes[i].length() && cur != null; j++) {
                cur = cur.ch.get(prefixes[i].charAt(j));
            }
            res[i] = cur == null ? 0 : cur.count;
        }
        return res;
    }
}`,
    pythonSolution: `def countVpaPrefixMatches(vpas, prefixes):
    root = {}
    for v in vpas:
        cur = root
        for c in v:
            nxt = cur.setdefault(c, [0, {}])
            nxt[0] += 1
            cur = nxt[1]
    ans = []
    for p in prefixes:
        cur = root
        cnt = 0
        for c in p:
            if c not in cur:
                cnt = 0
                break
            cnt, cur = cur[c]
        ans.append(cnt)
    return ans`
  },
  {
    number: 43,
    title: 'Minimum Spanning Bank Interconnect',
    fnName: 'minInterbankCost',
    difficulty: 'Medium',
    description: 'Given <code>n</code> regional clearing hubs (<code>0..n-1</code>) and undirected weighted fiber links <code>links</code> <code>[u, v, cost]</code>, return the minimum total cost of a spanning tree connecting all hubs, or <code>-1</code> if impossible.',
    constraints: ['1 <= n <= 1000', '0 <= links.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, links = [[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]]', output: '19' },
      { title: 'Test Case 2', input: 'n = 3, links = [[0, 1, 5]]', output: '-1' },
      { title: 'Test Case 3', input: 'n = 1, links = []', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, links = [[0, 1, 3], [1, 2, 4], [0, 2, 10]]', output: '7' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static long minInterbankCost(int n, int[][] links) {
        Arrays.sort(links, (a, b) -> Integer.compare(a[2], b[2]));
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        long total = 0;
        int used = 0;
        for (int[] e : links) {
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a != b) {
                p[a] = b;
                total += e[2];
                used++;
            }
        }
        return used == n - 1 ? total : -1;
    }
}`,
    pythonSolution: `def minInterbankCost(n, links):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    total = used = 0
    for u, v, w in sorted(links, key=lambda x: x[2]):
        a, b = find(u), find(v)
        if a != b:
            p[a] = b
            total += w
            used += 1
    return total if used == n - 1 else -1`
  },
  {
    number: 44,
    title: 'Cheapest Switch Path Within K Hops',
    fnName: 'cheapestWithinKHops',
    difficulty: 'Hard',
    description: 'Given <code>n</code> switch nodes (<code>0..n-1</code>) and directed weighted routes <code>flights</code> <code>[u, v, cost]</code>, return the minimum cost from <code>src</code> to <code>dst</code> using at most <code>k</code> intermediate stops (at most <code>k + 1</code> edges), or <code>-1</code>.',
    constraints: ['1 <= n <= 100', '0 <= k < n'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], src = 0, dst = 3, k = 1', output: '700' },
      { title: 'Test Case 2', input: 'n = 3, flights = [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src = 0, dst = 2, k = 1', output: '200' },
      { title: 'Test Case 3', input: 'n = 3, flights = [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src = 0, dst = 2, k = 0', output: '500' },
      { title: 'Test Case 4', input: 'n = 3, flights = [[0, 1, 50]], src = 0, dst = 2, k = 2', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long cheapestWithinKHops(int n, int[][] flights, int src, int dst, int k) {
        long INF = Long.MAX_VALUE / 4;
        long[] dist = new long[n];
        Arrays.fill(dist, INF);
        dist[src] = 0;
        for (int step = 0; step <= k; step++) {
            long[] next = dist.clone();
            for (int[] f : flights) {
                if (dist[f[0]] < INF && dist[f[0]] + f[2] < next[f[1]]) {
                    next[f[1]] = dist[f[0]] + f[2];
                }
            }
            dist = next;
        }
        return dist[dst] >= INF ? -1 : dist[dst];
    }
}`,
    pythonSolution: `def cheapestWithinKHops(n, flights, src, dst, k):
    INF = 10**15
    dist = [INF] * n
    dist[src] = 0
    for _ in range(k + 1):
        nxt = dist[:]
        for u, v, w in flights:
            if dist[u] < INF and dist[u] + w < nxt[v]:
                nxt[v] = dist[u] + w
        dist = nxt
    return -1 if dist[dst] >= INF else dist[dst]`
  },
  {
    number: 45,
    title: 'UPI Voucher Denomination Ways',
    fnName: 'countSplitWays',
    difficulty: 'Medium',
    description: 'Given distinct positive voucher denominations <code>coins</code> and a cashback <code>amount</code>, return the number of combinations that sum to <code>amount</code> modulo <code>1000000007</code> (unlimited supply of each voucher).',
    constraints: ['1 <= coins.length <= 100', '0 <= amount <= 5000'],
    testCases: [
      { title: 'Test Case 1', input: 'coins = [1, 2, 5], amount = 5', output: '4' },
      { title: 'Test Case 2', input: 'coins = [2], amount = 3', output: '0' },
      { title: 'Test Case 3', input: 'coins = [10], amount = 10', output: '1' },
      { title: 'Test Case 4', input: 'coins = [1, 5], amount = 0', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int countSplitWays(int[] coins, int amount) {
        int MOD = 1000000007;
        int[] dp = new int[amount + 1];
        dp[0] = 1;
        for (int c : coins) {
            for (int a = c; a <= amount; a++) {
                dp[a] = (dp[a] + dp[a - c]) % MOD;
            }
        }
        return dp[amount];
    }
}`,
    pythonSolution: `def countSplitWays(coins, amount):
    MOD = 1000000007
    dp = [0] * (amount + 1)
    dp[0] = 1
    for c in coins:
        for a in range(c, amount + 1):
            dp[a] = (dp[a] + dp[a - c]) % MOD
    return dp[amount]`
  },
  {
    number: 46,
    title: 'Merchant Hierarchy Max Level Volume',
    fnName: 'maxTreeLevelVolume',
    difficulty: 'Medium',
    description: 'A merchant franchise hierarchy is given in level-order array <code>tree</code> where <code>-1</code> indicates an empty node. Valid nodes have non-negative integer volumes. Return the 0-indexed tree level with the maximum sum of node volumes (smallest level on tie).',
    constraints: ['1 <= tree.length <= 10^4', 'tree[0] != -1'],
    testCases: [
      { title: 'Test Case 1', input: 'tree = [1, 7, 0, 7, -1, 8, 2]', output: '2' },
      { title: 'Test Case 2', input: 'tree = [100, 20, 30]', output: '0' },
      { title: 'Test Case 3', input: 'tree = [5, 5, -1, 2, 3]', output: '0' },
      { title: 'Test Case 4', input: 'tree = [1, 2, 3, -1, -1, 4, 5]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxTreeLevelVolume(int[] tree) {
        Queue<Integer> q = new ArrayDeque<>();
        q.add(0);
        int level = 0, bestLevel = 0;
        long bestSum = -1;
        while (!q.isEmpty()) {
            int sz = q.size();
            long curSum = 0;
            for (int i = 0; i < sz; i++) {
                int idx = q.poll();
                curSum += tree[idx];
                int l = 2 * idx + 1, r = 2 * idx + 2;
                if (l < tree.length && tree[l] != -1) q.add(l);
                if (r < tree.length && tree[r] != -1) q.add(r);
            }
            if (curSum > bestSum) {
                bestSum = curSum;
                bestLevel = level;
            }
            level++;
        }
        return bestLevel;
    }
}`,
    pythonSolution: `from collections import deque
def maxTreeLevelVolume(tree):
    q = deque([0])
    level = best_level = 0
    best_sum = -1
    n = len(tree)
    while q:
        cur_sum = 0
        for _ in range(len(q)):
            idx = q.popleft()
            cur_sum += tree[idx]
            l, r = 2 * idx + 1, 2 * idx + 2
            if l < n and tree[l] != -1:
                q.append(l)
            if r < n and tree[r] != -1:
                q.append(r)
        if cur_sum > best_sum:
            best_sum = cur_sum
            best_level = level
        level += 1
    return best_level`
  },
  {
    number: 47,
    title: 'LRU Idempotency Cache Hit Counter',
    fnName: 'countLruCacheHits',
    difficulty: 'Medium',
    description: 'Simulate an LRU idempotency cache of capacity <code>cap</code> across sequential integer request keys <code>requests</code>. Each hit refreshes recency; each miss inserts the key (evicting the least recently used if full). Return total cache hits.',
    constraints: ['1 <= cap <= 10^4', '1 <= requests.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'cap = 2, requests = [1, 2, 1, 3, 2, 1]', output: '1' },
      { title: 'Test Case 2', input: 'cap = 3, requests = [1, 2, 3, 2, 1]', output: '2' },
      { title: 'Test Case 3', input: 'cap = 1, requests = [5, 5, 6, 5]', output: '1' },
      { title: 'Test Case 4', input: 'cap = 2, requests = [10, 20, 30]', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countLruCacheHits(int cap, int[] requests) {
        LinkedHashMap<Integer, Integer> lru = new LinkedHashMap<>(cap, 0.75f, true) {
            protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {
                return size() > cap;
            }
        };
        int hits = 0;
        for (int r : requests) {
            if (lru.containsKey(r)) hits++;
            lru.put(r, 1);
        }
        return hits;
    }
}`,
    pythonSolution: `from collections import OrderedDict
def countLruCacheHits(cap, requests):
    lru = OrderedDict()
    hits = 0
    for r in requests:
        if r in lru:
            hits += 1
            lru.move_to_end(r)
        else:
            if len(lru) == cap:
                lru.popitem(last=False)
            lru[r] = 1
    return hits`
  },
  {
    number: 48,
    title: 'Word Break Fraud Rule Tokenizer',
    fnName: 'canSegmentRule',
    difficulty: 'Medium',
    description: 'Given a concatenated fraud-rule identifier <code>s</code> and a dictionary of allowed tokens <code>wordDict</code>, return <code>true</code> if <code>s</code> can be segmented into a sequence of one or more dictionary words (words may be reused).',
    constraints: ['1 <= s.length <= 300', '1 <= wordDict.length <= 1000'],
    testCases: [
      { title: 'Test Case 1', input: 's = "upipaygate", wordDict = ["upi", "pay", "gate"]', output: 'true' },
      { title: 'Test Case 2', input: 's = "catsandog", wordDict = ["cats", "dog", "sand", "and", "cat"]', output: 'false' },
      { title: 'Test Case 3', input: 's = "riskrisk", wordDict = ["risk"]', output: 'true' },
      { title: 'Test Case 4', input: 's = "a", wordDict = ["b"]', output: 'false' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean canSegmentRule(String s, String[] wordDict) {
        Set<String> dict = new HashSet<>(Arrays.asList(wordDict));
        int n = s.length();
        boolean[] dp = new boolean[n + 1];
        dp[0] = true;
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) {
                if (dp[j] && dict.contains(s.substring(j, i))) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[n];
    }
}`,
    pythonSolution: `def canSegmentRule(s, wordDict):
    words = set(wordDict)
    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[n]`
  },
  {
    number: 49,
    title: 'Critical Gateway Bridge Finder',
    fnName: 'countCriticalLinks',
    difficulty: 'Hard',
    description: 'Given <code>n</code> switch nodes (<code>0..n-1</code>) and undirected network links <code>links</code> <code>[u, v]</code>, a bridge is a link whose removal increases the number of connected components. Return the total count of bridges.',
    constraints: ['1 <= n <= 10^4', '0 <= links.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, links = [[0, 1], [1, 2], [2, 0], [1, 3]]', output: '1' },
      { title: 'Test Case 2', input: 'n = 4, links = [[0, 1], [1, 2], [2, 3], [3, 0]]', output: '0' },
      { title: 'Test Case 3', input: 'n = 5, links = [[0, 1], [1, 2], [2, 3], [3, 4]]', output: '4' },
      { title: 'Test Case 4', input: 'n = 2, links = [[0, 1]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static int timer;
    static int bridges;
    static void dfs(int u, int p, List<List<Integer>> g, int[] tin, int[] low) {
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
    public static int countCriticalLinks(int n, int[][] links) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] e : links) { g.get(e[0]).add(e[1]); g.get(e[1]).add(e[0]); }
        int[] tin = new int[n], low = new int[n];
        timer = 0; bridges = 0;
        for (int i = 0; i < n; i++) if (tin[i] == 0) dfs(i, -1, g, tin, low);
        return bridges;
    }
}`,
    pythonSolution: `def countCriticalLinks(n, links):
    import sys
    sys.setrecursionlimit(20000)
    g = [[] for _ in range(n)]
    for u, v in links:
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
        if not tin[i]:
            dfs(i, -1)
    return bridges[0]`
  },
  {
    number: 50,
    title: 'Running Median of Settlement Stream',
    fnName: 'runningSettlementMedians',
    difficulty: 'Hard',
    description: 'Given a stream of integer transaction amounts <code>nums</code>, after inserting each element return the current integer floor median: the middle value when count is odd, or <code>(a + b) // 2</code> (floor average of the two middle values) when count is even.',
    constraints: ['1 <= nums.length <= 5 * 10^4', '0 <= nums[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [5, 15, 1, 3]', output: '[5, 10, 5, 4]' },
      { title: 'Test Case 2', input: 'nums = [2, 4, 6]', output: '[2, 3, 4]' },
      { title: 'Test Case 3', input: 'nums = [10]', output: '[10]' },
      { title: 'Test Case 4', input: 'nums = [1, 2, 3, 4, 5]', output: '[1, 1, 2, 2, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] runningSettlementMedians(int[] nums) {
        PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> hi = new PriorityQueue<>();
        int[] res = new int[nums.length];
        for (int i = 0; i < nums.length; i++) {
            lo.offer(nums[i]);
            hi.offer(lo.poll());
            if (hi.size() > lo.size()) lo.offer(hi.poll());
            if (lo.size() > hi.size()) res[i] = lo.peek();
            else res[i] = (int)(((long) lo.peek() + hi.peek()) / 2);
        }
        return res;
    }
}`,
    pythonSolution: `import heapq
def runningSettlementMedians(nums):
    lo, hi = [], []
    res = []
    for x in nums:
        heapq.heappush(lo, -x)
        heapq.heappush(hi, -heapq.heappop(lo))
        if len(hi) > len(lo):
            heapq.heappush(lo, -heapq.heappop(hi))
        if len(lo) > len(hi):
            res.append(-lo[0])
        else:
            res.append((-lo[0] + hi[0]) // 2)
    return res`
  }
];
