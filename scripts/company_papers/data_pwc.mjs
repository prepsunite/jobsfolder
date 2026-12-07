export const PWC_QUESTIONS = [
  {
    number: 1,
    title: 'ERP Ledger Voucher Checksum',
    fnName: 'validateVoucherChecksum',
    difficulty: 'Easy',
    description: 'In a PwC ERP reconciliation pipeline, a voucher code string <code>code</code> consists of digits and uppercase English letters. Its weighted sum adds the numeric value of each digit and <code>(ASCII(ch) - ASCII(\'A\') + 1)</code> for each letter. Return <code>true</code> if the total sum is divisible by <code>11</code>, else <code>false</code>.',
    constraints: ['1 <= code.length <= 10^4', 'code contains only 0-9 and A-Z'],
    testCases: [
      { title: 'Test Case 1', input: 'code = "A91"', output: 'true' },
      { title: 'Test Case 2', input: 'code = "PWC2025"', output: 'false' },
      { title: 'Test Case 3', input: 'code = "K"', output: 'true' },
      { title: 'Test Case 4', input: 'code = "Z9B"', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean validateVoucherChecksum(String code) {
        long sum = 0;
        for (int i = 0; i < code.length(); i++) {
            char c = code.charAt(i);
            if (c >= '0' && c <= '9') {
                sum += (c - '0');
            } else {
                sum += (c - 'A' + 1);
            }
        }
        return sum % 11 == 0;
    }
}`,
    pythonSolution: `def validateVoucherChecksum(code):
    total = 0
    for c in code:
        if '0' <= c <= '9':
            total += ord(c) - ord('0')
        else:
            total += ord(c) - ord('A') + 1
    return total % 11 == 0`
  },
  {
    number: 2,
    title: 'Cloud Tag Compliance Mask',
    fnName: 'countCompliantTags',
    difficulty: 'Easy',
    description: 'A PwC Cloud Governance scanner audits resource tags <code>tags</code>. A tag is compliant if it starts with <code>prefix</code> and contains neither spaces nor underscores (<code>\'_\'</code>). Return the number of compliant tags.',
    constraints: ['1 <= tags.length <= 10^4', '1 <= prefix.length <= 32'],
    testCases: [
      { title: 'Test Case 1', input: 'tags = ["prod-api", "prod_db", "prod-web", "dev-api"], prefix = "prod-"', output: '2' },
      { title: 'Test Case 2', input: 'tags = ["fin core", "fin-core", "fin_tax"], prefix = "fin"', output: '1' },
      { title: 'Test Case 3', input: 'tags = ["sec-iam", "sec-kms"], prefix = "sec-"', output: '2' },
      { title: 'Test Case 4', input: 'tags = ["audit"], prefix = "cloud-"', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int countCompliantTags(String[] tags, String prefix) {
        int count = 0;
        for (String tag : tags) {
            if (tag.startsWith(prefix) && !tag.contains(" ") && !tag.contains("_")) {
                count++;
            }
        }
        return count;
    }
}`,
    pythonSolution: `def countCompliantTags(tags, prefix):
    return sum(1 for t in tags if t.startswith(prefix) and ' ' not in t and '_' not in t)`
  },
  {
    number: 3,
    title: 'Audit Sampling Bitmask Parity',
    fnName: 'countOddControlFlags',
    difficulty: 'Easy',
    description: 'Given an array of non-negative integer control bitmasks <code>masks</code> representing triggered audit flags, return how many masks have an odd number of <code>1</code>-bits in their binary representation.',
    constraints: ['1 <= masks.length <= 10^5', '0 <= masks[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'masks = [3, 7, 8, 15]', output: '2' },
      { title: 'Test Case 2', input: 'masks = [0, 5, 10, 12]', output: '0' },
      { title: 'Test Case 3', input: 'masks = [1, 2, 4, 8]', output: '4' },
      { title: 'Test Case 4', input: 'masks = [31, 63, 127]', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int countOddControlFlags(int[] masks) {
        int count = 0;
        for (int m : masks) {
            if ((Integer.bitCount(m) & 1) == 1) {
                count++;
            }
        }
        return count;
    }
}`,
    pythonSolution: `def countOddControlFlags(masks):
    return sum(1 for m in masks if (m.bit_count() & 1) == 1)`
  },
  {
    number: 4,
    title: 'ERP Journal Duplicate Detector',
    fnName: 'findFirstDuplicateEntry',
    difficulty: 'Easy',
    description: 'In an ERP journal stream <code>txIds</code>, return the first transaction ID whose second occurrence appears earliest when scanning from left to right. Return <code>-1</code> if all transaction IDs are unique.',
    constraints: ['1 <= txIds.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'txIds = [101, 204, 305, 204, 101]', output: '204' },
      { title: 'Test Case 2', input: 'txIds = [1, 2, 3, 4]', output: '-1' },
      { title: 'Test Case 3', input: 'txIds = [9, 9, 8, 8]', output: '9' },
      { title: 'Test Case 4', input: 'txIds = [42]', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int findFirstDuplicateEntry(int[] txIds) {
        Set<Integer> seen = new HashSet<>();
        for (int id : txIds) {
            if (!seen.add(id)) return id;
        }
        return -1;
    }
}`,
    pythonSolution: `def findFirstDuplicateEntry(txIds):
    seen = set()
    for x in txIds:
        if x in seen:
            return x
        seen.add(x)
    return -1`
  },
  {
    number: 5,
    title: 'Quarterly Variance Prefix Balance',
    fnName: 'findBalancedAuditQuarter',
    difficulty: 'Easy',
    description: 'Given an integer array <code>variances</code> of quarterly budget deltas, find the smallest index <code>i</code> such that the sum of elements strictly to the left of <code>i</code> equals the sum of elements strictly to the right of <code>i</code>. Return <code>-1</code> if no such pivot exists.',
    constraints: ['1 <= variances.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'variances = [1, 7, 3, 6, 5, 6]', output: '3' },
      { title: 'Test Case 2', input: 'variances = [1, 2, 3]', output: '-1' },
      { title: 'Test Case 3', input: 'variances = [2, 1, -1]', output: '0' },
      { title: 'Test Case 4', input: 'variances = [-1, -1, 0, 1, 1, 0]', output: '5' }
    ],
    javaSolution: `public class Solution {
    public static int findBalancedAuditQuarter(int[] variances) {
        long total = 0;
        for (int v : variances) total += v;
        long left = 0;
        for (int i = 0; i < variances.length; i++) {
            if (left == total - left - variances[i]) return i;
            left += variances[i];
        }
        return -1;
    }
}`,
    pythonSolution: `def findBalancedAuditQuarter(variances):
    total = sum(variances)
    left = 0
    for i, v in enumerate(variances):
        if left == total - left - v:
            return i
        left += v
    return -1`
  },
  {
    number: 6,
    title: 'IAM Role Permission Intersection',
    fnName: 'commonRolePermissions',
    difficulty: 'Easy',
    description: 'Given two integer arrays of IAM permission IDs <code>roleA</code> and <code>roleB</code>, return a sorted list of distinct permission IDs granted by both roles.',
    constraints: ['0 <= roleA.length, roleB.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'roleA = [4, 9, 5, 4], roleB = [9, 4, 9, 8, 4]', output: '[4, 9]' },
      { title: 'Test Case 2', input: 'roleA = [1, 2, 3], roleB = [4, 5, 6]', output: '[]' },
      { title: 'Test Case 3', input: 'roleA = [10, 20, 10], roleB = [20, 10]', output: '[10, 20]' },
      { title: 'Test Case 4', input: 'roleA = [7], roleB = [7, 7]', output: '[7]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] commonRolePermissions(int[] roleA, int[] roleB) {
        Set<Integer> setA = new HashSet<>();
        for (int x : roleA) setA.add(x);
        Set<Integer> common = new TreeSet<>();
        for (int y : roleB) {
            if (setA.contains(y)) common.add(y);
        }
        int[] res = new int[common.size()];
        int idx = 0;
        for (int v : common) res[idx++] = v;
        return res;
    }
}`,
    pythonSolution: `def commonRolePermissions(roleA, roleB):
    return sorted(set(roleA) & set(roleB))`
  },
  {
    number: 7,
    title: 'SAP Cost Center Code Normalizer',
    fnName: 'normalizeCostCenterCode',
    difficulty: 'Easy',
    description: 'Normalize an SAP cost center code <code>rawCode</code> containing alphanumeric characters and hyphens: remove all hyphens, convert letters to uppercase, and insert hyphens every 4 characters from left to right.',
    constraints: ['1 <= rawCode.length <= 10^4', 'At least 1 alphanumeric character exists'],
    testCases: [
      { title: 'Test Case 1', input: 'rawCode = "pwc-4a9b-12c"', output: 'PWC4-A9B1-2C' },
      { title: 'Test Case 2', input: 'rawCode = "ab-cd-ef-gh"', output: 'ABCD-EFGH' },
      { title: 'Test Case 3', input: 'rawCode = "x1"', output: 'X1' },
      { title: 'Test Case 4', input: 'rawCode = "--a1b2c3d4e--"', output: 'A1B2-C3D4-E' }
    ],
    javaSolution: `public class Solution {
    public static String normalizeCostCenterCode(String rawCode) {
        StringBuilder clean = new StringBuilder();
        for (int i = 0; i < rawCode.length(); i++) {
            char c = rawCode.charAt(i);
            if (c != '-') clean.append(Character.toUpperCase(c));
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < clean.length(); i++) {
            if (i > 0 && i % 4 == 0) out.append('-');
            out.append(clean.charAt(i));
        }
        return out.toString();
    }
}`,
    pythonSolution: `def normalizeCostCenterCode(rawCode):
    clean = [c.upper() for c in rawCode if c != '-']
    s = ''.join(clean)
    return '-'.join(s[i:i + 4] for i in range(0, len(s), 4))`
  },
  {
    number: 8,
    title: 'Audit Trail Missing Sequence',
    fnName: 'findMissingAuditSeq',
    difficulty: 'Easy',
    description: 'An audit log contains <code>n</code> distinct sequence numbers taken from <code>0, 1, ..., n</code> in array <code>seqs</code>. Return the single missing sequence number.',
    constraints: ['1 <= seqs.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'seqs = [3, 0, 1]', output: '2' },
      { title: 'Test Case 2', input: 'seqs = [0, 1]', output: '2' },
      { title: 'Test Case 3', input: 'seqs = [9, 6, 4, 2, 3, 5, 7, 0, 1]', output: '8' },
      { title: 'Test Case 4', input: 'seqs = [1]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int findMissingAuditSeq(int[] seqs) {
        int xor = seqs.length;
        for (int i = 0; i < seqs.length; i++) {
            xor ^= i ^ seqs[i];
        }
        return xor;
    }
}`,
    pythonSolution: `def findMissingAuditSeq(seqs):
    xor = len(seqs)
    for i, v in enumerate(seqs):
        xor ^= i ^ v
    return xor`
  },
  {
    number: 9,
    title: 'Consulting Utilization Streak',
    fnName: 'maxBillableStreak',
    difficulty: 'Easy',
    description: 'Given a binary array <code>days</code> where <code>1</code> represents a billable consulting day and <code>0</code> represents a non-billable day, return the maximum number of consecutive billable days.',
    constraints: ['1 <= days.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'days = [1, 1, 0, 1, 1, 1]', output: '3' },
      { title: 'Test Case 2', input: 'days = [0, 0, 0]', output: '0' },
      { title: 'Test Case 3', input: 'days = [1, 0, 1, 1, 0, 1]', output: '2' },
      { title: 'Test Case 4', input: 'days = [1, 1, 1, 1]', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int maxBillableStreak(int[] days) {
        int best = 0, cur = 0;
        for (int d : days) {
            cur = (d == 1) ? cur + 1 : 0;
            if (cur > best) best = cur;
        }
        return best;
    }
}`,
    pythonSolution: `def maxBillableStreak(days):
    best = cur = 0
    for d in days:
        cur = cur + 1 if d == 1 else 0
        if cur > best:
            best = cur
    return best`
  },
  {
    number: 10,
    title: 'ERP Currency Exposure Netting',
    fnName: 'netCurrencyExposure',
    difficulty: 'Easy',
    description: 'Given a string <code>movements</code> consisting of <code>\'C\'</code> (credit, +1) and <code>\'D\'</code> (debit, -1) applied sequentially starting from <code>0</code>, return the maximum absolute net exposure reached at any step.',
    constraints: ['1 <= movements.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'movements = "CCCDDDDD"', output: '3' },
      { title: 'Test Case 2', input: 'movements = "DDDCCCC"', output: '3' },
      { title: 'Test Case 3', input: 'movements = "CDCDCD"', output: '1' },
      { title: 'Test Case 4', input: 'movements = "CCCCC"', output: '5' }
    ],
    javaSolution: `public class Solution {
    public static int netCurrencyExposure(String movements) {
        int cur = 0, best = 0;
        for (int i = 0; i < movements.length(); i++) {
            cur += (movements.charAt(i) == 'C') ? 1 : -1;
            best = Math.max(best, Math.abs(cur));
        }
        return best;
    }
}`,
    pythonSolution: `def netCurrencyExposure(movements):
    cur = best = 0
    for ch in movements:
        cur += 1 if ch == 'C' else -1
        if abs(cur) > best:
            best = abs(cur)
    return best`
  },
  {
    number: 11,
    title: 'Subledger Zero-Sum Subarrays',
    fnName: 'countZeroVarianceSubarrays',
    difficulty: 'Medium',
    description: 'In a PwC reconciliation batch, given an integer array <code>entries</code>, count the total number of non-empty contiguous subarrays whose elements sum to <code>0</code>.',
    constraints: ['1 <= entries.length <= 10^5', '-10^4 <= entries[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'entries = [4, -2, -2, 3, -3]', output: '3' },
      { title: 'Test Case 2', input: 'entries = [0, 0, 0]', output: '6' },
      { title: 'Test Case 3', input: 'entries = [1, 2, 3]', output: '0' },
      { title: 'Test Case 4', input: 'entries = [6, -1, -3, 4, -2, 2, 4, 6, -12, -7]', output: '4' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countZeroVarianceSubarrays(int[] entries) {
        Map<Long, Long> freq = new HashMap<>();
        freq.put(0L, 1L);
        long prefix = 0, ans = 0;
        for (int x : entries) {
            prefix += x;
            long c = freq.getOrDefault(prefix, 0L);
            ans += c;
            freq.put(prefix, c + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import defaultdict
def countZeroVarianceSubarrays(entries):
    freq = defaultdict(int)
    freq[0] = 1
    prefix = ans = 0
    for x in entries:
        prefix += x
        ans += freq[prefix]
        freq[prefix] += 1
    return ans`
  },
  {
    number: 12,
    title: 'Vendor Invoice Anagram Grouping',
    fnName: 'countDistinctInvoiceClusters',
    difficulty: 'Medium',
    description: 'Given a list of lowercase invoice descriptor strings <code>codes</code>, two descriptors belong to the same reconciliation cluster if one is an anagram of the other. Return the total number of distinct clusters.',
    constraints: ['1 <= codes.length <= 10^4', '1 <= codes[i].length <= 50'],
    testCases: [
      { title: 'Test Case 1', input: 'codes = ["eat", "tea", "tan", "ate", "nat", "bat"]', output: '3' },
      { title: 'Test Case 2', input: 'codes = ["inv", "vni", "niv"]', output: '1' },
      { title: 'Test Case 3', input: 'codes = ["a", "b", "c", "d"]', output: '4' },
      { title: 'Test Case 4', input: 'codes = ["sap", "aps", "erp", "rep", "tax"]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countDistinctInvoiceClusters(String[] codes) {
        Set<String> groups = new HashSet<>();
        for (String s : codes) {
            char[] arr = s.toCharArray();
            Arrays.sort(arr);
            groups.add(new String(arr));
        }
        return groups.size();
    }
}`,
    pythonSolution: `def countDistinctInvoiceClusters(codes):
    return len({''.join(sorted(s)) for s in codes})`
  },
  {
    number: 13,
    title: 'Cloud Policy Bitwise XOR Key',
    fnName: 'findUnpairedPolicyKey',
    difficulty: 'Medium',
    description: 'In a cloud governance key store <code>keys</code>, every integer policy key appears exactly twice except two distinct keys that appear once. Return those two unpaired keys sorted in ascending order.',
    constraints: ['2 <= keys.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'keys = [1, 2, 1, 3, 2, 5]', output: '[3, 5]' },
      { title: 'Test Case 2', input: 'keys = [-1, 0]', output: '[-1, 0]' },
      { title: 'Test Case 3', input: 'keys = [10, 20, 30, 10, 40, 30]', output: '[20, 40]' },
      { title: 'Test Case 4', input: 'keys = [7, 9, 9, 4]', output: '[4, 7]' }
    ],
    javaSolution: `public class Solution {
    public static int[] findUnpairedPolicyKey(int[] keys) {
        int xor = 0;
        for (int k : keys) xor ^= k;
        int diffBit = xor & (-xor);
        int a = 0, b = 0;
        for (int k : keys) {
            if ((k & diffBit) != 0) a ^= k;
            else b ^= k;
        }
        return a < b ? new int[]{a, b} : new int[]{b, a};
    }
}`,
    pythonSolution: `def findUnpairedPolicyKey(keys):
    xor = 0
    for k in keys:
        xor ^= k
    diff = xor & -xor
    a = b = 0
    for k in keys:
        if k & diff:
            a ^= k
        else:
            b ^= k
    return [min(a, b), max(a, b)]`
  },
  {
    number: 14,
    title: 'ERP Batch Prefix Divisibility',
    fnName: 'countDivisiblePrefixes',
    difficulty: 'Medium',
    description: 'Given an integer array <code>amounts</code> and a positive integer <code>k</code>, return the number of non-empty contiguous subarrays whose sum is divisible by <code>k</code>.',
    constraints: ['1 <= amounts.length <= 10^5', '1 <= k <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'amounts = [4, 5, 0, -2, -3, 1], k = 5', output: '7' },
      { title: 'Test Case 2', input: 'amounts = [5], k = 9', output: '0' },
      { title: 'Test Case 3', input: 'amounts = [3, 6, 9], k = 3', output: '6' },
      { title: 'Test Case 4', input: 'amounts = [-1, 2, 9], k = 2', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countDivisiblePrefixes(int[] amounts, int k) {
        Map<Integer, Long> cnt = new HashMap<>();
        cnt.put(0, 1L);
        long prefix = 0, ans = 0;
        for (int a : amounts) {
            prefix += a;
            int rem = (int) (((prefix % k) + k) % k);
            long c = cnt.getOrDefault(rem, 0L);
            ans += c;
            cnt.put(rem, c + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import defaultdict
def countDivisiblePrefixes(amounts, k):
    cnt = defaultdict(int)
    cnt[0] = 1
    prefix = ans = 0
    for a in amounts:
        prefix += a
        rem = prefix % k
        ans += cnt[rem]
        cnt[rem] += 1
    return ans`
  },
  {
    number: 15,
    title: 'Audit Log Majority Anomaly',
    fnName: 'findDominantErrorCode',
    difficulty: 'Medium',
    description: 'Given an integer array <code>errorCodes</code> of length <code>n</code>, find all error codes that appear strictly more than <code>floor(n / 3)</code> times. Return the result sorted in ascending order.',
    constraints: ['1 <= errorCodes.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'errorCodes = [3, 2, 3]', output: '[3]' },
      { title: 'Test Case 2', input: 'errorCodes = [1, 2]', output: '[1, 2]' },
      { title: 'Test Case 3', input: 'errorCodes = [1, 1, 1, 3, 3, 2, 2, 2]', output: '[1, 2]' },
      { title: 'Test Case 4', input: 'errorCodes = [1, 2, 3, 4]', output: '[]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> findDominantErrorCode(int[] errorCodes) {
        int c1 = 0, c2 = 0, v1 = 0, v2 = 1;
        for (int x : errorCodes) {
            if (x == v1) c1++;
            else if (x == v2) c2++;
            else if (c1 == 0) { v1 = x; c1 = 1; }
            else if (c2 == 0) { v2 = x; c2 = 1; }
            else { c1--; c2--; }
        }
        int f1 = 0, f2 = 0;
        for (int x : errorCodes) {
            if (x == v1) f1++;
            else if (x == v2) f2++;
        }
        List<Integer> res = new ArrayList<>();
        int lim = errorCodes.length / 3;
        if (f1 > lim) res.add(v1);
        if (f2 > lim) res.add(v2);
        Collections.sort(res);
        return res;
    }
}`,
    pythonSolution: `def findDominantErrorCode(errorCodes):
    c1 = c2 = 0
    v1, v2 = None, None
    for x in errorCodes:
        if x == v1:
            c1 += 1
        elif x == v2:
            c2 += 1
        elif c1 == 0:
            v1, c1 = x, 1
        elif c2 == 0:
            v2, c2 = x, 1
        else:
            c1 -= 1
            c2 -= 1
    lim = len(errorCodes) // 3
    res = [v for v in (v1, v2) if v is not None and errorCodes.count(v) > lim]
    return sorted(res)`
  },
  {
    number: 16,
    title: 'Telemetry Spike Sliding Window',
    fnName: 'maxRiskWindowSum',
    difficulty: 'Medium',
    description: 'Given an array of non-negative risk scores <code>scores</code> and window size <code>k</code>, return the maximum sum of any contiguous subarray of length <code>k</code> in which all <code>k</code> elements are distinct. Return <code>-1</code> if no valid window exists.',
    constraints: ['1 <= k <= scores.length <= 10^5', '0 <= scores[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'scores = [1, 5, 4, 2, 9, 9, 9], k = 3', output: '15' },
      { title: 'Test Case 2', input: 'scores = [4, 4, 4], k = 3', output: '-1' },
      { title: 'Test Case 3', input: 'scores = [1, 2, 3, 4, 5], k = 2', output: '9' },
      { title: 'Test Case 4', input: 'scores = [9, 9, 9, 1, 2, 3], k = 3', output: '12' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long maxRiskWindowSum(int[] scores, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        long sum = 0, best = -1;
        for (int i = 0; i < scores.length; i++) {
            sum += scores[i];
            freq.put(scores[i], freq.getOrDefault(scores[i], 0) + 1);
            if (i >= k) {
                int out = scores[i - k];
                sum -= out;
                int c = freq.get(out) - 1;
                if (c == 0) freq.remove(out);
                else freq.put(out, c);
            }
            if (i >= k - 1 && freq.size() == k) {
                best = Math.max(best, sum);
            }
        }
        return best;
    }
}`,
    pythonSolution: `from collections import defaultdict
def maxRiskWindowSum(scores, k):
    freq = defaultdict(int)
    cur = 0
    best = -1
    for i, x in enumerate(scores):
        cur += x
        freq[x] += 1
        if i >= k:
            out = scores[i - k]
            cur -= out
            freq[out] -= 1
            if freq[out] == 0:
                del freq[out]
        if i >= k - 1 and len(freq) == k:
            if cur > best:
                best = cur
    return best`
  },
  {
    number: 17,
    title: 'Minimum Audit Window Coverage',
    fnName: 'minAuditWindowLength',
    difficulty: 'Medium',
    description: 'Given an array of positive audit event weights <code>events</code> and a target threshold <code>targetSum</code>, return the minimal length of a contiguous subarray whose sum is greater than or equal to <code>targetSum</code>. Return <code>0</code> if no such subarray exists.',
    constraints: ['1 <= events.length <= 10^5', '1 <= events[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'events = [2, 3, 1, 2, 4, 3], targetSum = 7', output: '2' },
      { title: 'Test Case 2', input: 'events = [1, 4, 4], targetSum = 4', output: '1' },
      { title: 'Test Case 3', input: 'events = [1, 1, 1, 1, 1], targetSum = 11', output: '0' },
      { title: 'Test Case 4', input: 'events = [5, 1, 3, 5, 10, 7], targetSum = 15', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int minAuditWindowLength(int[] events, int targetSum) {
        int l = 0, best = Integer.MAX_VALUE;
        long sum = 0;
        for (int r = 0; r < events.length; r++) {
            sum += events[r];
            while (sum >= targetSum) {
                best = Math.min(best, r - l + 1);
                sum -= events[l++];
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }
}`,
    pythonSolution: `def minAuditWindowLength(events, targetSum):
    l = 0
    cur = 0
    best = float('inf')
    for r, x in enumerate(events):
        cur += x
        while cur >= targetSum:
            best = min(best, r - l + 1)
            cur -= events[l]
            l += 1
    return 0 if best == float('inf') else best`
  },
  {
    number: 18,
    title: 'Two-Way ERP Reconciliation Match',
    fnName: 'countTwoWayMatches',
    difficulty: 'Medium',
    description: 'Given two sorted arrays of ledger values <code>erpA</code> and <code>erpB</code> and a non-negative integer <code>tolerance</code>, count how many elements <code>x</code> in <code>erpA</code> have at least one element <code>y</code> in <code>erpB</code> satisfying <code>|x - y| &lt;= tolerance</code>.',
    constraints: ['1 <= erpA.length, erpB.length <= 10^5', '0 <= tolerance <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'erpA = [10, 20, 30, 40], erpB = [12, 29, 50], tolerance = 2', output: '2' },
      { title: 'Test Case 2', input: 'erpA = [5, 15, 25], erpB = [10, 20], tolerance = 5', output: '3' },
      { title: 'Test Case 3', input: 'erpA = [1, 2, 3], erpB = [100, 200], tolerance = 10', output: '0' },
      { title: 'Test Case 4', input: 'erpA = [-5, 0, 5, 10], erpB = [-4, 11], tolerance = 1', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int countTwoWayMatches(int[] erpA, int[] erpB, int tolerance) {
        int j = 0, count = 0;
        for (int x : erpA) {
            while (j < erpB.length && erpB[j] < x - tolerance) j++;
            if (j < erpB.length && erpB[j] <= x + tolerance) count++;
        }
        return count;
    }
}`,
    pythonSolution: `def countTwoWayMatches(erpA, erpB, tolerance):
    j = 0
    count = 0
    for x in erpA:
        while j < len(erpB) and erpB[j] < x - tolerance:
            j += 1
        if j < len(erpB) and erpB[j] <= x + tolerance:
            count += 1
    return count`
  },
  {
    number: 19,
    title: 'Consultant Pairing Capacity',
    fnName: 'maxConsultingTeams',
    difficulty: 'Medium',
    description: 'Given an array of consultant skill ratings <code>skills</code> and a required minimum combined team skill <code>minSum</code>, form as many disjoint 2-person teams as possible such that each team\'s sum is at least <code>minSum</code>. Return the maximum number of teams.',
    constraints: ['1 <= skills.length <= 10^5', '0 <= skills[i], minSum <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'skills = [1, 4, 3, 2, 5], minSum = 6', output: '2' },
      { title: 'Test Case 2', input: 'skills = [2, 2, 2, 2], minSum = 5', output: '0' },
      { title: 'Test Case 3', input: 'skills = [1, 2, 8, 9], minSum = 10', output: '2' },
      { title: 'Test Case 4', input: 'skills = [10], minSum = 5', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxConsultingTeams(int[] skills, int minSum) {
        Arrays.sort(skills);
        int l = 0, r = skills.length - 1, teams = 0;
        while (l < r) {
            if ((long) skills[l] + skills[r] >= minSum) {
                teams++;
                l++;
                r--;
            } else {
                l++;
            }
        }
        return teams;
    }
}`,
    pythonSolution: `def maxConsultingTeams(skills, minSum):
    s = sorted(skills)
    l, r = 0, len(s) - 1
    teams = 0
    while l < r:
        if s[l] + s[r] >= minSum:
            teams += 1
            l += 1
            r -= 1
        else:
            l += 1
    return teams`
  },
  {
    number: 20,
    title: 'Cloud Budget Allocation Search',
    fnName: 'minDailyCloudCap',
    difficulty: 'Medium',
    description: 'A sequence of cloud migration workloads <code>jobs</code> must be executed in order over at most <code>days</code> days without splitting any single job. Return the minimum daily budget capacity needed to finish all jobs within <code>days</code> days.',
    constraints: ['1 <= days <= jobs.length <= 10^5', '1 <= jobs[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'jobs = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days = 5', output: '15' },
      { title: 'Test Case 2', input: 'jobs = [3, 2, 2, 4, 1, 4], days = 3', output: '6' },
      { title: 'Test Case 3', input: 'jobs = [1, 2, 3, 1, 1], days = 4', output: '3' },
      { title: 'Test Case 4', input: 'jobs = [10, 10, 10], days = 1', output: '30' }
    ],
    javaSolution: `public class Solution {
    public static int minDailyCloudCap(int[] jobs, int days) {
        int lo = 0, hi = 0;
        for (int j : jobs) {
            lo = Math.max(lo, j);
            hi += j;
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int need = 1, cur = 0;
            for (int j : jobs) {
                if (cur + j > mid) {
                    need++;
                    cur = 0;
                }
                cur += j;
            }
            if (need <= days) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minDailyCloudCap(jobs, days):
    lo, hi = max(jobs), sum(jobs)
    while lo < hi:
        mid = (lo + hi) // 2
        need, cur = 1, 0
        for j in jobs:
            if cur + j > mid:
                need += 1
                cur = 0
            cur += j
        if need <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 21,
    title: 'Audit Threshold Pivot Search',
    fnName: 'searchRotatedLedger',
    difficulty: 'Medium',
    description: 'A strictly increasing array of ledger checkpoint IDs <code>ids</code> was rotated at an unknown pivot. Given <code>target</code>, return its index in <code>ids</code> in <code>O(log n)</code> time, or <code>-1</code> if not present.',
    constraints: ['1 <= ids.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ids = [4, 5, 6, 7, 0, 1, 2], target = 0', output: '4' },
      { title: 'Test Case 2', input: 'ids = [4, 5, 6, 7, 0, 1, 2], target = 3', output: '-1' },
      { title: 'Test Case 3', input: 'ids = [1], target = 1', output: '0' },
      { title: 'Test Case 4', input: 'ids = [30, 40, 50, 10, 20], target = 40', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int searchRotatedLedger(int[] ids, int target) {
        int l = 0, r = ids.length - 1;
        while (l <= r) {
            int m = l + (r - l) / 2;
            if (ids[m] == target) return m;
            if (ids[l] <= ids[m]) {
                if (ids[l] <= target && target < ids[m]) r = m - 1;
                else l = m + 1;
            } else {
                if (ids[m] < target && target <= ids[r]) l = m + 1;
                else r = m - 1;
            }
        }
        return -1;
    }
}`,
    pythonSolution: `def searchRotatedLedger(ids, target):
    l, r = 0, len(ids) - 1
    while l <= r:
        m = (l + r) // 2
        if ids[m] == target:
            return m
        if ids[l] <= ids[m]:
            if ids[l] <= target < ids[m]:
                r = m - 1
            else:
                l = m + 1
        else:
            if ids[m] < target <= ids[r]:
                l = m + 1
            else:
                r = m - 1
    return -1`
  },
  {
    number: 22,
    title: 'Nested Governance Rule Validator',
    fnName: 'minAddToValidRules',
    difficulty: 'Medium',
    description: 'A compliance rule string <code>rules</code> consists only of <code>\'(\'</code> and <code>\')\'</code>. Return the minimum number of parentheses that must be inserted anywhere to make <code>rules</code> properly balanced.',
    constraints: ['1 <= rules.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'rules = "())"', output: '1' },
      { title: 'Test Case 2', input: 'rules = "((("', output: '3' },
      { title: 'Test Case 3', input: 'rules = "()()"', output: '0' },
      { title: 'Test Case 4', input: 'rules = "))(("', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int minAddToValidRules(String rules) {
        int open = 0, add = 0;
        for (int i = 0; i < rules.length(); i++) {
            if (rules.charAt(i) == '(') open++;
            else if (open > 0) open--;
            else add++;
        }
        return open + add;
    }
}`,
    pythonSolution: `def minAddToValidRules(rules):
    open_cnt = add = 0
    for ch in rules:
        if ch == '(':
            open_cnt += 1
        elif open_cnt > 0:
            open_cnt -= 1
        else:
            add += 1
    return open_cnt + add`
  },
  {
    number: 23,
    title: 'ERP Expression RPN Evaluator',
    fnName: 'evalErpFormula',
    difficulty: 'Medium',
    description: 'Given a list of tokens <code>tokens</code> representing an ERP ledger formula in Reverse Polish Notation (operators <code>"+"</code>, <code>"-"</code>, <code>"*"</code>, <code>"/"</code> with division truncating toward zero), evaluate and return the integer result.',
    constraints: ['1 <= tokens.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tokens = ["2", "1", "+", "3", "*"]', output: '9' },
      { title: 'Test Case 2', input: 'tokens = ["4", "13", "5", "/", "+"]', output: '6' },
      { title: 'Test Case 3', input: 'tokens = ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]', output: '22' },
      { title: 'Test Case 4', input: 'tokens = ["-7", "2", "/"]', output: '-3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int evalErpFormula(String[] tokens) {
        Deque<Integer> st = new ArrayDeque<>();
        for (String t : tokens) {
            if (t.equals("+")) st.push(st.pop() + st.pop());
            else if (t.equals("-")) { int b = st.pop(); st.push(st.pop() - b); }
            else if (t.equals("*")) st.push(st.pop() * st.pop());
            else if (t.equals("/")) { int b = st.pop(); st.push(st.pop() / b); }
            else st.push(Integer.parseInt(t));
        }
        return st.pop();
    }
}`,
    pythonSolution: `def evalErpFormula(tokens):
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
    return st[-1]`
  },
  {
    number: 24,
    title: 'Daily Risk Monotonic Span',
    fnName: 'nextHigherRiskDay',
    difficulty: 'Medium',
    description: 'Given daily risk index scores <code>risks</code>, return an array <code>wait</code> where <code>wait[i]</code> is the number of days after day <code>i</code> until a strictly higher risk score occurs, or <code>0</code> if no future day has a higher score.',
    constraints: ['1 <= risks.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'risks = [73, 74, 75, 71, 69, 72, 76, 73]', output: '[1, 1, 4, 2, 1, 1, 0, 0]' },
      { title: 'Test Case 2', input: 'risks = [30, 40, 50, 60]', output: '[1, 1, 1, 0]' },
      { title: 'Test Case 3', input: 'risks = [60, 50, 40]', output: '[0, 0, 0]' },
      { title: 'Test Case 4', input: 'risks = [55]', output: '[0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] nextHigherRiskDay(int[] risks) {
        int n = risks.length;
        int[] ans = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && risks[st.peek()] < risks[i]) {
                int idx = st.pop();
                ans[idx] = i - idx;
            }
            st.push(i);
        }
        return ans;
    }
}`,
    pythonSolution: `def nextHigherRiskDay(risks):
    ans = [0] * len(risks)
    st = []
    for i, r in enumerate(risks):
        while st and risks[st[-1]] < r:
            idx = st.pop()
            ans[idx] = i - idx
        st.append(i)
    return ans`
  },
  {
    number: 25,
    title: 'Cloud Patch Window Merging',
    fnName: 'mergeMaintenanceWindows',
    difficulty: 'Medium',
    description: 'Given a list of cloud maintenance windows <code>windows</code> where each item is <code>[start, end]</code>, merge all overlapping or touching intervals and return the sorted list of merged intervals.',
    constraints: ['1 <= windows.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'windows = [[1, 3], [2, 6], [8, 10], [15, 18]]', output: '[[1, 6], [8, 10], [15, 18]]' },
      { title: 'Test Case 2', input: 'windows = [[1, 4], [4, 5]]', output: '[[1, 5]]' },
      { title: 'Test Case 3', input: 'windows = [[5, 7], [1, 3], [2, 6]]', output: '[[1, 7]]' },
      { title: 'Test Case 4', input: 'windows = [[10, 12]]', output: '[[10, 12]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] mergeMaintenanceWindows(int[][] windows) {
        Arrays.sort(windows, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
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
    pythonSolution: `def mergeMaintenanceWindows(windows):
    ws = sorted(windows)
    res = []
    for s, e in ws:
        if not res or res[-1][1] < s:
            res.append([s, e])
        else:
            res[-1][1] = max(res[-1][1], e)
    return res`
  },
  {
    number: 26,
    title: 'Audit Room Concurrent Sessions',
    fnName: 'minAuditRoomsNeeded',
    difficulty: 'Medium',
    description: 'Given a list of half-open audit meeting intervals <code>sessions</code> where each entry is <code>[start, end)</code>, return the minimum number of concurrent audit rooms required.',
    constraints: ['1 <= sessions.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'sessions = [[0, 30], [5, 10], [15, 20]]', output: '2' },
      { title: 'Test Case 2', input: 'sessions = [[7, 10], [2, 4]]', output: '1' },
      { title: 'Test Case 3', input: 'sessions = [[1, 5], [5, 10], [10, 15]]', output: '1' },
      { title: 'Test Case 4', input: 'sessions = [[1, 10], [2, 7], [3, 19], [8, 12]]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minAuditRoomsNeeded(int[][] sessions) {
        int n = sessions.length;
        int[] starts = new int[n], ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = sessions[i][0];
            ends[i] = sessions[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int rooms = 0, maxRooms = 0, e = 0;
        for (int s : starts) {
            while (e < n && ends[e] <= s) {
                rooms--;
                e++;
            }
            rooms++;
            maxRooms = Math.max(maxRooms, rooms);
        }
        return maxRooms;
    }
}`,
    pythonSolution: `def minAuditRoomsNeeded(sessions):
    starts = sorted(s[0] for s in sessions)
    ends = sorted(s[1] for s in sessions)
    rooms = best = e = 0
    for s in starts:
        while e < len(ends) and ends[e] <= s:
            rooms -= 1
            e += 1
        rooms += 1
        if rooms > best:
            best = rooms
    return best`
  },
  {
    number: 27,
    title: 'Non-Overlapping Governance Reviews',
    fnName: 'minRemovedReviews',
    difficulty: 'Medium',
    description: 'Given a list of governance review intervals <code>reviews</code> <code>[start, end]</code>, return the minimum number of intervals to remove so that the remaining intervals do not overlap (touching at endpoints like <code>[1, 2]</code> and <code>[2, 3]</code> is allowed).',
    constraints: ['1 <= reviews.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'reviews = [[1, 2], [2, 3], [3, 4], [1, 3]]', output: '1' },
      { title: 'Test Case 2', input: 'reviews = [[1, 2], [1, 2], [1, 2]]', output: '2' },
      { title: 'Test Case 3', input: 'reviews = [[1, 2], [2, 3]]', output: '0' },
      { title: 'Test Case 4', input: 'reviews = [[1, 10], [2, 3], [4, 5], [6, 7]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minRemovedReviews(int[][] reviews) {
        Arrays.sort(reviews, (a, b) -> Integer.compare(a[1], b[1]));
        int kept = 0, prevEnd = Integer.MIN_VALUE;
        for (int[] r : reviews) {
            if (r[0] >= prevEnd) {
                kept++;
                prevEnd = r[1];
            }
        }
        return reviews.length - kept;
    }
}`,
    pythonSolution: `def minRemovedReviews(reviews):
    rs = sorted(reviews, key=lambda x: x[1])
    kept = 0
    prev_end = float('-inf')
    for s, e in rs:
        if s >= prev_end:
            kept += 1
            prev_end = e
    return len(reviews) - kept`
  },
  {
    number: 28,
    title: 'Cloud Migration Job Sequencing',
    fnName: 'maxMigrationProfit',
    difficulty: 'Medium',
    description: 'Each migration job in <code>jobs</code> is given as <code>[deadline, profit]</code> and takes <code>1</code> unit time slot starting from time <code>0</code> (must finish at or before <code>deadline</code>, at most one job per slot). Return the maximum total profit achievable.',
    constraints: ['1 <= jobs.length <= 10^4', '1 <= deadline <= 10^4', '1 <= profit <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'jobs = [[4, 20], [1, 10], [1, 40], [1, 30]]', output: '60' },
      { title: 'Test Case 2', input: 'jobs = [[2, 100], [1, 19], [2, 27], [1, 25], [3, 15]]', output: '142' },
      { title: 'Test Case 3', input: 'jobs = [[1, 50], [1, 60]]', output: '60' },
      { title: 'Test Case 4', input: 'jobs = [[3, 10], [3, 20], [3, 30]]', output: '60' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    public static long maxMigrationProfit(int[][] jobs) {
        int maxD = 0;
        for (int[] j : jobs) maxD = Math.max(maxD, j[0]);
        int[] parent = new int[maxD + 1];
        for (int i = 0; i <= maxD; i++) parent[i] = i;
        Arrays.sort(jobs, (a, b) -> Integer.compare(b[1], a[1]));
        long total = 0;
        for (int[] j : jobs) {
            int slot = find(parent, j[0]);
            if (slot > 0) {
                total += j[1];
                parent[slot] = find(parent, slot - 1);
            }
        }
        return total;
    }
}`,
    pythonSolution: `def maxMigrationProfit(jobs):
    max_d = max(d for d, _ in jobs)
    parent = list(range(max_d + 1))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    total = 0
    for d, p in sorted(jobs, key=lambda x: -x[1]):
        slot = find(d)
        if slot > 0:
            total += p
            parent[slot] = find(slot - 1)
    return total`
  },
  {
    number: 29,
    title: 'Risk Matrix Spiral Audit',
    fnName: 'spiralMatrixAudit',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> integer matrix <code>grid</code> of audit risk scores, return all elements traversed in clockwise spiral order starting from the top-left corner.',
    constraints: ['1 <= m, n <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[1, 2, 3, 6, 9, 8, 7, 4, 5]' },
      { title: 'Test Case 2', input: 'grid = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]', output: '[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]' },
      { title: 'Test Case 3', input: 'grid = [[7]]', output: '[7]' },
      { title: 'Test Case 4', input: 'grid = [[1], [2], [3]]', output: '[1, 2, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> spiralMatrixAudit(int[][] grid) {
        List<Integer> res = new ArrayList<>();
        int top = 0, bot = grid.length - 1, left = 0, right = grid[0].length - 1;
        while (top <= bot && left <= right) {
            for (int c = left; c <= right; c++) res.add(grid[top][c]);
            top++;
            for (int r = top; r <= bot; r++) res.add(grid[r][right]);
            right--;
            if (top <= bot) {
                for (int c = right; c >= left; c--) res.add(grid[bot][c]);
                bot--;
            }
            if (left <= right) {
                for (int r = bot; r >= top; r--) res.add(grid[r][left]);
                left++;
            }
        }
        return res;
    }
}`,
    pythonSolution: `def spiralMatrixAudit(grid):
    res = []
    top, bot, left, right = 0, len(grid) - 1, 0, len(grid[0]) - 1
    while top <= bot and left <= right:
        for c in range(left, right + 1): res.append(grid[top][c])
        top += 1
        for r in range(top, bot + 1): res.append(grid[r][right])
        right -= 1
        if top <= bot:
            for c in range(right, left - 1, -1): res.append(grid[bot][c])
            bot -= 1
        if left <= right:
            for r in range(bot, top - 1, -1): res.append(grid[r][left])
            left += 1
    return res`
  },
  {
    number: 30,
    title: 'Compliance Grid Threshold Search',
    fnName: 'searchSortedRiskMatrix',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> matrix <code>matrix</code> where each row is sorted left-to-right and each column is sorted top-to-bottom, return <code>true</code> if <code>target</code> is present in <code>matrix</code>, else <code>false</code>.',
    constraints: ['1 <= m, n <= 300'],
    testCases: [
      { title: 'Test Case 1', input: 'matrix = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], target = 5', output: 'true' },
      { title: 'Test Case 2', input: 'matrix = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], target = 10', output: 'false' },
      { title: 'Test Case 3', input: 'matrix = [[-5]], target = -5', output: 'true' },
      { title: 'Test Case 4', input: 'matrix = [[1, 3, 5], [2, 4, 6]], target = 7', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean searchSortedRiskMatrix(int[][] matrix, int target) {
        int r = 0, c = matrix[0].length - 1;
        while (r < matrix.length && c >= 0) {
            if (matrix[r][c] == target) return true;
            if (matrix[r][c] > target) c--;
            else r++;
        }
        return false;
    }
}`,
    pythonSolution: `def searchSortedRiskMatrix(matrix, target):
    r, c = 0, len(matrix[0]) - 1
    while r < len(matrix) and c >= 0:
        if matrix[r][c] == target:
            return True
        if matrix[r][c] > target:
            c -= 1
        else:
            r += 1
    return False`
  },
  {
    number: 31,
    title: 'Consultant Queue Reconstruction',
    fnName: 'minQueueWaitTime',
    difficulty: 'Medium',
    description: 'A single advisory review desk processes tasks of durations <code>durations</code> sequentially. The wait time of a task is the sum of durations of all tasks scheduled before it. Return the minimum possible total wait time across all tasks.',
    constraints: ['1 <= durations.length <= 10^5', '1 <= durations[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'durations = [3, 2, 1, 2, 6]', output: '17' },
      { title: 'Test Case 2', input: 'durations = [5, 1, 4]', output: '6' },
      { title: 'Test Case 3', input: 'durations = [10]', output: '0' },
      { title: 'Test Case 4', input: 'durations = [2, 2, 2]', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long minQueueWaitTime(int[] durations) {
        Arrays.sort(durations);
        long wait = 0, prefix = 0;
        for (int i = 0; i < durations.length - 1; i++) {
            prefix += durations[i];
            wait += prefix;
        }
        return wait;
    }
}`,
    pythonSolution: `def minQueueWaitTime(durations):
    ds = sorted(durations)
    wait = prefix = 0
    for d in ds[:-1]:
        prefix += d
        wait += prefix
    return wait`
  },
  {
    number: 32,
    title: 'ERP Batch Partition Balancing',
    fnName: 'canPartitionThreeEqual',
    difficulty: 'Medium',
    description: 'Given an integer array <code>batches</code>, return <code>true</code> if the array can be split into three non-empty contiguous parts with equal sums, else <code>false</code>.',
    constraints: ['3 <= batches.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'batches = [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1]', output: 'true' },
      { title: 'Test Case 2', input: 'batches = [0, 2, 1, -6, 6, 7, 9, -1, 2, 0, 1]', output: 'false' },
      { title: 'Test Case 3', input: 'batches = [3, 3, 6, 5, -2, 2, 5, 1, -9, 4]', output: 'true' },
      { title: 'Test Case 4', input: 'batches = [1, -1, 1, -1]', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean canPartitionThreeEqual(int[] batches) {
        long total = 0;
        for (int b : batches) total += b;
        if (total % 3 != 0) return false;
        long target = total / 3, cur = 0;
        int parts = 0;
        for (int i = 0; i < batches.length - 1; i++) {
            cur += batches[i];
            if (cur == target) {
                parts++;
                cur = 0;
                if (parts == 2) return true;
            }
        }
        return false;
    }
}`,
    pythonSolution: `def canPartitionThreeEqual(batches):
    total = sum(batches)
    if total % 3 != 0:
        return False
    target = total // 3
    cur = parts = 0
    for x in batches[:-1]:
        cur += x
        if cur == target:
            parts += 1
            cur = 0
            if parts == 2:
                return True
    return False`
  },
  {
    number: 33,
    title: 'Longest Balanced Compliance Window',
    fnName: 'longestBalancedWindow',
    difficulty: 'Medium',
    description: 'Given a string <code>s</code> of <code>\'A\'</code> (approved) and <code>\'R\'</code> (rejected) compliance decisions, return the length of the longest contiguous substring containing an equal number of <code>\'A\'</code> and <code>\'R\'</code>.',
    constraints: ['1 <= s.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 's = "AARRRAA"', output: '6' },
      { title: 'Test Case 2', input: 's = "ARAR"', output: '4' },
      { title: 'Test Case 3', input: 's = "AAAA"', output: '0' },
      { title: 'Test Case 4', input: 's = "RRAAAR"', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestBalancedWindow(String s) {
        Map<Integer, Integer> first = new HashMap<>();
        first.put(0, -1);
        int bal = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            bal += (s.charAt(i) == 'A') ? 1 : -1;
            if (first.containsKey(bal)) {
                best = Math.max(best, i - first.get(bal));
            } else {
                first.put(bal, i);
            }
        }
        return best;
    }
}`,
    pythonSolution: `def longestBalancedWindow(s):
    first = {0: -1}
    bal = best = 0
    for i, c in enumerate(s):
        bal += 1 if c == 'A' else -1
        if bal in first:
            best = max(best, i - first[bal])
        else:
            first[bal] = i
    return best`
  },
  {
    number: 34,
    title: 'Priority Ticket Round-Robin Queue',
    fnName: 'lastTicketTime',
    difficulty: 'Medium',
    description: 'Given an array of ticket work units <code>tickets</code> and a time quantum <code>q</code>, tickets are serviced in FIFO queue order. Each turn processes <code>min(q, remaining)</code> units (1 second per unit), and unfinished tickets move to the back. Return the total elapsed time when ticket at index <code>targetIdx</code> completes.',
    constraints: ['1 <= tickets.length <= 10^3', '1 <= tickets[i], q <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tickets = [5, 3, 2], q = 2, targetIdx = 0', output: '10' },
      { title: 'Test Case 2', input: 'tickets = [2, 3, 2], q = 1, targetIdx = 2', output: '6' },
      { title: 'Test Case 3', input: 'tickets = [4, 4], q = 5, targetIdx = 1', output: '8' },
      { title: 'Test Case 4', input: 'tickets = [1, 5, 3], q = 2, targetIdx = 2', output: '8' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int lastTicketTime(int[] tickets, int q, int targetIdx) {
        Deque<int[]> dq = new ArrayDeque<>();
        for (int i = 0; i < tickets.length; i++) dq.addLast(new int[]{i, tickets[i]});
        int time = 0;
        while (!dq.isEmpty()) {
            int[] cur = dq.pollFirst();
            int step = Math.min(q, cur[1]);
            time += step;
            cur[1] -= step;
            if (cur[1] == 0) {
                if (cur[0] == targetIdx) return time;
            } else {
                dq.addLast(cur);
            }
        }
        return time;
    }
}`,
    pythonSolution: `from collections import deque
def lastTicketTime(tickets, q, targetIdx):
    dq = deque([[i, t] for i, t in enumerate(tickets)])
    time = 0
    while dq:
        idx, rem = dq.popleft()
        step = min(q, rem)
        time += step
        rem -= step
        if rem == 0:
            if idx == targetIdx:
                return time
        else:
            dq.append([idx, rem])
    return time`
  },
  {
    number: 35,
    title: 'Custom Risk Tier Sorting',
    fnName: 'sortBySeverityAndId',
    difficulty: 'Medium',
    description: 'Given a list of audit findings <code>items</code> where each element is <code>[id, severity]</code>, sort them by descending <code>severity</code>, breaking ties by ascending <code>id</code>. Return the sorted list.',
    constraints: ['1 <= items.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'items = [[102, 3], [101, 5], [100, 3]]', output: '[[101, 5], [100, 3], [102, 3]]' },
      { title: 'Test Case 2', input: 'items = [[5, 1], [2, 1], [9, 1]]', output: '[[2, 1], [5, 1], [9, 1]]' },
      { title: 'Test Case 3', input: 'items = [[1, 10], [2, 20]]', output: '[[2, 20], [1, 10]]' },
      { title: 'Test Case 4', input: 'items = [[42, 7]]', output: '[[42, 7]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] sortBySeverityAndId(int[][] items) {
        Arrays.sort(items, (a, b) -> a[1] != b[1] ? Integer.compare(b[1], a[1]) : Integer.compare(a[0], b[0]));
        return items;
    }
}`,
    pythonSolution: `def sortBySeverityAndId(items):
    return sorted(items, key=lambda x: (-x[1], x[0]))`
  },
  {
    number: 36,
    title: 'Org Hierarchy Level Audit',
    fnName: 'levelOrderMaxRisk',
    difficulty: 'Medium',
    description: 'Given a binary tree of non-negative risk scores encoded in level-order array <code>tree</code> (where <code>null</code> marks an absent node), return a list containing the maximum risk score at each depth level from root downward.',
    constraints: ['1 <= tree.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tree = [1, 3, 2, 5, 3, null, 9]', output: '[1, 3, 9]' },
      { title: 'Test Case 2', input: 'tree = [10, 20, 30]', output: '[10, 30]' },
      { title: 'Test Case 3', input: 'tree = [7]', output: '[7]' },
      { title: 'Test Case 4', input: 'tree = [4, 9, 2, null, 15, 8]', output: '[4, 9, 15]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> levelOrderMaxRisk(Integer[] tree) {
        List<Integer> res = new ArrayList<>();
        if (tree == null || tree.length == 0 || tree[0] == null) return res;
        Queue<Integer> q = new ArrayDeque<>();
        q.add(0);
        while (!q.isEmpty()) {
            int sz = q.size();
            int mx = Integer.MIN_VALUE;
            for (int i = 0; i < sz; i++) {
                int idx = q.poll();
                mx = Math.max(mx, tree[idx]);
                int l = 2 * idx + 1, r = 2 * idx + 2;
                if (l < tree.length && tree[l] != null) q.add(l);
                if (r < tree.length && tree[r] != null) q.add(r);
            }
            res.add(mx);
        }
        return res;
    }
}`,
    pythonSolution: `from collections import deque
def levelOrderMaxRisk(tree):
    if not tree or tree[0] is None:
        return []
    res = []
    q = deque([0])
    while q:
        mx = float('-inf')
        for _ in range(len(q)):
            idx = q.popleft()
            mx = max(mx, tree[idx])
            l, r = 2 * idx + 1, 2 * idx + 2
            if l < len(tree) and tree[l] is not None:
                q.append(l)
            if r < len(tree) and tree[r] is not None:
                q.append(r)
        res.append(mx)
    return res`
  },
  {
    number: 37,
    title: 'Cloud Resource Dependency Order',
    fnName: 'resolveCloudDeployOrder',
    difficulty: 'Medium',
    description: 'Given <code>n</code> cloud modules numbered <code>0</code> to <code>n - 1</code> and directed dependency pairs <code>deps</code> where <code>[u, v]</code> means module <code>u</code> must be deployed before <code>v</code>, return the lexicographically smallest valid deployment order, or <code>[]</code> if a cycle makes deployment impossible.',
    constraints: ['1 <= n <= 10^4', '0 <= deps.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, deps = [[1, 0], [2, 0], [3, 1], [3, 2]]', output: '[3, 1, 2, 0]' },
      { title: 'Test Case 2', input: 'n = 2, deps = [[0, 1], [1, 0]]', output: '[]' },
      { title: 'Test Case 3', input: 'n = 3, deps = []', output: '[0, 1, 2]' },
      { title: 'Test Case 4', input: 'n = 4, deps = [[0, 2], [1, 2], [2, 3]]', output: '[0, 1, 2, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] resolveCloudDeployOrder(int n, int[][] deps) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] d : deps) {
            adj.get(d[0]).add(d[1]);
            indeg[d[1]]++;
        }
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) pq.add(i);
        int[] order = new int[n];
        int idx = 0;
        while (!pq.isEmpty()) {
            int u = pq.poll();
            order[idx++] = u;
            for (int v : adj.get(u)) {
                if (--indeg[v] == 0) pq.add(v);
            }
        }
        return idx == n ? order : new int[0];
    }
}`,
    pythonSolution: `import heapq
def resolveCloudDeployOrder(n, deps):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in deps:
        adj[u].append(v)
        indeg[v] += 1
    pq = [i for i in range(n) if indeg[i] == 0]
    heapq.heapify(pq)
    order = []
    while pq:
        u = heapq.heappop(pq)
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                heapq.heappush(pq, v)
    return order if len(order) == n else []`
  },
  {
    number: 38,
    title: 'Audit Cluster Connected Components',
    fnName: 'countAuditClusters',
    difficulty: 'Medium',
    description: 'Given <code>n</code> legal entities numbered <code>0</code> to <code>n - 1</code> and undirected ownership links <code>edges</code>, return the number of connected entity clusters.',
    constraints: ['1 <= n <= 10^5', '0 <= edges.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, edges = [[0, 1], [1, 2], [3, 4]]', output: '2' },
      { title: 'Test Case 2', input: 'n = 4, edges = []', output: '4' },
      { title: 'Test Case 3', input: 'n = 4, edges = [[0, 1], [1, 2], [2, 3]]', output: '1' },
      { title: 'Test Case 4', input: 'n = 6, edges = [[0, 2], [2, 4], [1, 3]]', output: '3' }
    ],
    javaSolution: `public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static int countAuditClusters(int n, int[][] edges) {
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        int comps = n;
        for (int[] e : edges) {
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a != b) { p[a] = b; comps--; }
        }
        return comps;
    }
}`,
    pythonSolution: `def countAuditClusters(n, edges):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    comps = n
    for u, v in edges:
        a, b = find(u), find(v)
        if a != b:
            p[a] = b
            comps -= 1
    return comps`
  },
  {
    number: 39,
    title: 'Min-Latency Governance Gateway',
    fnName: 'minGatewayLatency',
    difficulty: 'Medium',
    description: 'Given <code>n</code> network gateways <code>0..n-1</code>, directed weighted links <code>edges</code> as <code>[u, v, w]</code> (non-negative latency <code>w</code>), a source <code>src</code>, and destination <code>dst</code>, return the minimum total latency from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 10^4', '0 <= w <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1]], src = 0, dst = 3', output: '4' },
      { title: 'Test Case 2', input: 'n = 3, edges = [[0, 1, 5]], src = 0, dst = 2', output: '-1' },
      { title: 'Test Case 3', input: 'n = 3, edges = [[0, 1, 2], [1, 2, 3]], src = 0, dst = 0', output: '0' },
      { title: 'Test Case 4', input: 'n = 4, edges = [[0, 1, 10], [0, 2, 3], [2, 3, 4], [3, 1, 1]], src = 0, dst = 1', output: '8' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long minGatewayLatency(int n, int[][] edges, int src, int dst) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});
        long[] dist = new long[n];
        Arrays.fill(dist, Long.MAX_VALUE);
        dist[src] = 0;
        PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        pq.add(new long[]{0, src});
        while (!pq.isEmpty()) {
            long[] cur = pq.poll();
            long d = cur[0];
            int u = (int) cur[1];
            if (d > dist[u]) continue;
            if (u == dst) return d;
            for (int[] nxt : adj.get(u)) {
                if (d + nxt[1] < dist[nxt[0]]) {
                    dist[nxt[0]] = d + nxt[1];
                    pq.add(new long[]{dist[nxt[0]], nxt[0]});
                }
            }
        }
        return -1;
    }
}`,
    pythonSolution: `import heapq
def minGatewayLatency(n, edges, src, dst):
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
    number: 40,
    title: 'Top K Risky ERP Accounts',
    fnName: 'topKRiskyAccounts',
    difficulty: 'Medium',
    description: 'Given a list of audit findings <code>records</code> where each item is <code>[accountId, risk]</code>, aggregate the total risk per <code>accountId</code> and return the top <code>k</code> account IDs sorted by descending total risk (tie-break by smaller <code>accountId</code>).',
    constraints: ['1 <= k <= unique accounts <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'records = [[10, 5], [20, 8], [10, 6], [30, 11]], k = 2', output: '[10, 30]' },
      { title: 'Test Case 2', input: 'records = [[1, 3], [2, 3], [3, 3]], k = 2', output: '[1, 2]' },
      { title: 'Test Case 3', input: 'records = [[5, 100]], k = 1', output: '[5]' },
      { title: 'Test Case 4', input: 'records = [[7, 2], [8, 9], [7, 10], [9, 4]], k = 3', output: '[7, 8, 9]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] topKRiskyAccounts(int[][] records, int k) {
        Map<Integer, Long> totals = new HashMap<>();
        for (int[] r : records) totals.put(r[0], totals.getOrDefault(r[0], 0L) + r[1]);
        List<Map.Entry<Integer, Long>> list = new ArrayList<>(totals.entrySet());
        list.sort((a, b) -> !a.getValue().equals(b.getValue())
            ? Long.compare(b.getValue(), a.getValue())
            : Integer.compare(a.getKey(), b.getKey()));
        int[] res = new int[k];
        for (int i = 0; i < k; i++) res[i] = list.get(i).getKey();
        return res;
    }
}`,
    pythonSolution: `from collections import defaultdict
def topKRiskyAccounts(records, k):
    totals = defaultdict(int)
    for acc, risk in records:
        totals[acc] += risk
    ranked = sorted(totals.items(), key=lambda x: (-x[1], x[0]))
    return [acc for acc, _ in ranked[:k]]`
  },
  {
    number: 41,
    title: 'Governance Policy Prefix Trie',
    fnName: 'countPolicyPrefixMatches',
    difficulty: 'Medium',
    description: 'Given a list of cloud policy keys <code>policies</code> and a list of prefix queries <code>queries</code>, return a list where the <code>i</code>-th element is the number of strings in <code>policies</code> that start with <code>queries[i]</code>.',
    constraints: ['1 <= policies.length, queries.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'policies = ["iam:read", "iam:write", "s3:put", "iam:admin"], queries = ["iam:", "s3", "ec2"]', output: '[3, 1, 0]' },
      { title: 'Test Case 2', input: 'policies = ["a", "ab", "abc"], queries = ["a", "ab", "abc", "abcd"]', output: '[3, 2, 1, 0]' },
      { title: 'Test Case 3', input: 'policies = ["kms:key"], queries = ["kms:key"]', output: '[1]' },
      { title: 'Test Case 4', input: 'policies = ["vpc", "vpn"], queries = ["vp", "z"]', output: '[2, 0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static class Node {
        Map<Character, Node> next = new HashMap<>();
        int count = 0;
    }
    public static int[] countPolicyPrefixMatches(String[] policies, String[] queries) {
        Node root = new Node();
        for (String p : policies) {
            Node cur = root;
            for (int i = 0; i < p.length(); i++) {
                cur = cur.next.computeIfAbsent(p.charAt(i), k -> new Node());
                cur.count++;
            }
        }
        int[] res = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            Node cur = root;
            boolean ok = true;
            for (int j = 0; j < queries[i].length(); j++) {
                cur = cur.next.get(queries[i].charAt(j));
                if (cur == null) { ok = false; break; }
            }
            res[i] = ok ? cur.count : 0;
        }
        return res;
    }
}`,
    pythonSolution: `def countPolicyPrefixMatches(policies, queries):
    root = {}
    for p in policies:
        cur = root
        for ch in p:
            if ch not in cur:
                cur[ch] = {'#': 0}
            cur = cur[ch]
            cur['#'] += 1
    res = []
    for q in queries:
        cur = root
        for ch in q:
            if ch not in cur:
                cur = None
                break
            cur = cur[ch]
        res.append(cur['#'] if cur is not None else 0)
    return res`
  },
  {
    number: 42,
    title: 'ERP Reconciliation Edit Distance',
    fnName: 'minLedgerEditDistance',
    difficulty: 'Medium',
    description: 'Given two ERP account reference strings <code>a</code> and <code>b</code>, return the minimum number of single-character insertions, deletions, or replacements needed to transform <code>a</code> into <code>b</code>.',
    constraints: ['0 <= a.length, b.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'a = "horse", b = "ros"', output: '3' },
      { title: 'Test Case 2', input: 'a = "intention", b = "execution"', output: '5' },
      { title: 'Test Case 3', input: 'a = "erp", b = "erp"', output: '0' },
      { title: 'Test Case 4', input: 'a = "", b = "pwc"', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int minLedgerEditDistance(String a, String b) {
        int m = a.length(), n = b.length();
        int[] dp = new int[n + 1];
        for (int j = 0; j <= n; j++) dp[j] = j;
        for (int i = 1; i <= m; i++) {
            int prev = dp[0];
            dp[0] = i;
            for (int j = 1; j <= n; j++) {
                int tmp = dp[j];
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[j] = prev;
                else dp[j] = 1 + Math.min(prev, Math.min(dp[j], dp[j - 1]));
                prev = tmp;
            }
        }
        return dp[n];
    }
}`,
    pythonSolution: `def minLedgerEditDistance(a, b):
    m, n = len(a), len(b)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        prev = dp[0]
        dp[0] = i
        for j in range(1, n + 1):
            tmp = dp[j]
            if a[i - 1] == b[j - 1]:
                dp[j] = prev
            else:
                dp[j] = 1 + min(prev, dp[j], dp[j - 1])
            prev = tmp
    return dp[n]`
  },
  {
    number: 43,
    title: 'Cloud Cost Min-Path Grid',
    fnName: 'minCloudMigrationCost',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> grid <code>costs</code> of non-negative migration costs, find a path from top-left <code>(0, 0)</code> to bottom-right <code>(m - 1, n - 1)</code> moving only right or down that minimizes the sum of visited cells.',
    constraints: ['1 <= m, n <= 200', '0 <= costs[i][j] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'costs = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]', output: '7' },
      { title: 'Test Case 2', input: 'costs = [[1, 2, 3], [4, 5, 6]]', output: '12' },
      { title: 'Test Case 3', input: 'costs = [[5]]', output: '5' },
      { title: 'Test Case 4', input: 'costs = [[1, 10, 1], [1, 1, 1], [9, 9, 1]]', output: '5' }
    ],
    javaSolution: `public class Solution {
    public static int minCloudMigrationCost(int[][] costs) {
        int m = costs.length, n = costs[0].length;
        int[] dp = new int[n];
        dp[0] = costs[0][0];
        for (int j = 1; j < n; j++) dp[j] = dp[j - 1] + costs[0][j];
        for (int i = 1; i < m; i++) {
            dp[0] += costs[i][0];
            for (int j = 1; j < n; j++) {
                dp[j] = costs[i][j] + Math.min(dp[j], dp[j - 1]);
            }
        }
        return dp[n - 1];
    }
}`,
    pythonSolution: `def minCloudMigrationCost(costs):
    m, n = len(costs), len(costs[0])
    dp = [0] * n
    dp[0] = costs[0][0]
    for j in range(1, n):
        dp[j] = dp[j - 1] + costs[0][j]
    for i in range(1, m):
        dp[0] += costs[i][0]
        for j in range(1, n):
            dp[j] = costs[i][j] + min(dp[j], dp[j - 1])
    return dp[-1]`
  },
  {
    number: 44,
    title: 'Advisory Knapsack Portfolio',
    fnName: 'maxAdvisoryValue',
    difficulty: 'Medium',
    description: 'A consulting practice evaluates <code>n</code> engagements where engagement <code>i</code> requires <code>effort[i]</code> hours and yields <code>value[i]</code> revenue. Each engagement can be chosen at most once. Return the maximum revenue achievable within <code>budget</code> total hours.',
    constraints: ['1 <= effort.length <= 500', '0 <= budget <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'effort = [1, 3, 4, 5], value = [1, 4, 5, 7], budget = 7', output: '9' },
      { title: 'Test Case 2', input: 'effort = [4, 5, 6], value = [10, 20, 30], budget = 3', output: '0' },
      { title: 'Test Case 3', input: 'effort = [2, 3, 4], value = [4, 5, 6], budget = 5', output: '9' },
      { title: 'Test Case 4', input: 'effort = [1, 2, 3], value = [10, 15, 40], budget = 6', output: '65' }
    ],
    javaSolution: `public class Solution {
    public static int maxAdvisoryValue(int[] effort, int[] value, int budget) {
        int[] dp = new int[budget + 1];
        for (int i = 0; i < effort.length; i++) {
            for (int w = budget; w >= effort[i]; w--) {
                dp[w] = Math.max(dp[w], dp[w - effort[i]] + value[i]);
            }
        }
        return dp[budget];
    }
}`,
    pythonSolution: `def maxAdvisoryValue(effort, value, budget):
    dp = [0] * (budget + 1)
    for e, v in zip(effort, value):
        for w in range(budget, e - 1, -1):
            if dp[w - e] + v > dp[w]:
                dp[w] = dp[w - e] + v
    return dp[budget]`
  },
  {
    number: 45,
    title: 'Redundant Governance Link Finder',
    fnName: 'findRedundantLink',
    difficulty: 'Hard',
    description: 'A cloud governance topology has <code>n</code> nodes labeled <code>1</code> to <code>n</code> connected as a tree plus one extra undirected edge in <code>edges</code> (total <code>n</code> edges). Return the last edge <code>[u, v]</code> in <code>edges</code> that creates a cycle.',
    constraints: ['3 <= edges.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'edges = [[1, 2], [1, 3], [2, 3]]', output: '[2, 3]' },
      { title: 'Test Case 2', input: 'edges = [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]', output: '[1, 4]' },
      { title: 'Test Case 3', input: 'edges = [[1, 4], [3, 4], [1, 3], [1, 2], [4, 5]]', output: '[1, 3]' },
      { title: 'Test Case 4', input: 'edges = [[1, 2], [2, 3], [1, 3]]', output: '[1, 3]' }
    ],
    javaSolution: `public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static int[] findRedundantLink(int[][] edges) {
        int n = edges.length;
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = i;
        for (int[] e : edges) {
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a == b) return e;
            p[a] = b;
        }
        return new int[0];
    }
}`,
    pythonSolution: `def findRedundantLink(edges):
    p = list(range(len(edges) + 1))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    for u, v in edges:
        a, b = find(u), find(v)
        if a == b:
            return [u, v]
        p[a] = b
    return []`
  },
  {
    number: 46,
    title: 'Critical Cloud Bridge Detection',
    fnName: 'countCriticalBridges',
    difficulty: 'Hard',
    description: 'Given <code>n</code> cloud servers <code>0..n-1</code> and undirected links <code>edges</code>, a bridge is an edge whose removal increases the number of connected components. Return the total number of critical bridges.',
    constraints: ['1 <= n <= 10^4', '0 <= edges.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1], [1, 2], [2, 0], [1, 3]]', output: '1' },
      { title: 'Test Case 2', input: 'n = 2, edges = [[0, 1]]', output: '1' },
      { title: 'Test Case 3', input: 'n = 4, edges = [[0, 1], [1, 2], [2, 3], [3, 0]]', output: '0' },
      { title: 'Test Case 4', input: 'n = 5, edges = [[0, 1], [1, 2], [2, 3], [3, 4]]', output: '4' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int timer;
    private static int bridges;
    private static void dfs(int u, int p, int[] tin, int[] low, List<List<Integer>> adj) {
        tin[u] = low[u] = ++timer;
        for (int v : adj.get(u)) {
            if (v == p) continue;
            if (tin[v] != 0) {
                low[u] = Math.min(low[u], tin[v]);
            } else {
                dfs(v, u, tin, low, adj);
                low[u] = Math.min(low[u], low[v]);
                if (low[v] > tin[u]) bridges++;
            }
        }
    }
    public static int countCriticalBridges(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        int[] tin = new int[n], low = new int[n];
        timer = 0;
        bridges = 0;
        for (int i = 0; i < n; i++) {
            if (tin[i] == 0) dfs(i, -1, tin, low, adj);
        }
        return bridges;
    }
}`,
    pythonSolution: `import sys
sys.setrecursionlimit(100000)
def countCriticalBridges(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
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
  },
  {
    number: 47,
    title: 'Maximum Subtree Compliance Score',
    fnName: 'maxTreePathCompliance',
    difficulty: 'Hard',
    description: 'Given a binary tree of integer compliance scores (possibly negative) encoded as level-order array <code>tree</code> (with <code>null</code> for missing nodes), return the maximum sum of any non-empty simple path between two nodes in the tree.',
    constraints: ['1 <= tree.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tree = [-10, 9, 20, null, null, 15, 7]', output: '42' },
      { title: 'Test Case 2', input: 'tree = [1, 2, 3]', output: '6' },
      { title: 'Test Case 3', input: 'tree = [-3]', output: '-3' },
      { title: 'Test Case 4', input: 'tree = [2, -1, -2]', output: '2' }
    ],
    javaSolution: `public class Solution {
    private static int best;
    private static int dfs(Integer[] tree, int idx) {
        if (idx >= tree.length || tree[idx] == null) return 0;
        int l = Math.max(0, dfs(tree, 2 * idx + 1));
        int r = Math.max(0, dfs(tree, 2 * idx + 2));
        best = Math.max(best, tree[idx] + l + r);
        return tree[idx] + Math.max(l, r);
    }
    public static int maxTreePathCompliance(Integer[] tree) {
        best = Integer.MIN_VALUE;
        dfs(tree, 0);
        return best;
    }
}`,
    pythonSolution: `def maxTreePathCompliance(tree):
    best = [float('-inf')]
    def dfs(idx):
        if idx >= len(tree) or tree[idx] is None:
            return 0
        l = max(0, dfs(2 * idx + 1))
        r = max(0, dfs(2 * idx + 2))
        best[0] = max(best[0], tree[idx] + l + r)
        return tree[idx] + max(l, r)
    dfs(0)
    return best[0]`
  },
  {
    number: 48,
    title: 'ERP Partition Minimum Difference',
    fnName: 'minBudgetSplitDiff',
    difficulty: 'Hard',
    description: 'Given an array of positive integer cost items <code>costs</code>, partition all items into two subsets such that the absolute difference between the sums of the two subsets is minimized. Return that minimum absolute difference.',
    constraints: ['1 <= costs.length <= 200', '1 <= sum(costs) <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'costs = [1, 6, 11, 5]', output: '1' },
      { title: 'Test Case 2', input: 'costs = [2, 7, 4, 1, 8, 1]', output: '1' },
      { title: 'Test Case 3', input: 'costs = [31, 26, 33, 21, 40]', output: '5' },
      { title: 'Test Case 4', input: 'costs = [10, 10]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int minBudgetSplitDiff(int[] costs) {
        int total = 0;
        for (int c : costs) total += c;
        int half = total / 2;
        boolean[] dp = new boolean[half + 1];
        dp[0] = true;
        for (int c : costs) {
            for (int s = half; s >= c; s--) {
                dp[s] = dp[s] || dp[s - c];
            }
        }
        for (int s = half; s >= 0; s--) {
            if (dp[s]) return total - 2 * s;
        }
        return total;
    }
}`,
    pythonSolution: `def minBudgetSplitDiff(costs):
    total = sum(costs)
    half = total // 2
    dp = [False] * (half + 1)
    dp[0] = True
    for c in costs:
        for s in range(half, c - 1, -1):
            if dp[s - c]:
                dp[s] = True
    for s in range(half, -1, -1):
        if dp[s]:
            return total - 2 * s
    return total`
  },
  {
    number: 49,
    title: 'Multi-Stage Cloud Provisioning DAG',
    fnName: 'longestDagPipelineTime',
    difficulty: 'Hard',
    description: 'Given <code>n</code> provisioning tasks <code>0..n-1</code> with durations <code>dur</code> and directed prerequisite edges <code>deps</code> (a DAG where <code>[u, v]</code> means <code>u</code> must finish before <code>v</code> starts), unlimited parallel workers can execute independent tasks simultaneously. Return the minimum total time to complete all tasks.',
    constraints: ['1 <= n <= 10^4', '1 <= dur[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 3, dur = [3, 2, 5], deps = [[0, 2], [1, 2]]', output: '8' },
      { title: 'Test Case 2', input: 'n = 5, dur = [1, 2, 3, 4, 5], deps = [[0, 2], [1, 2], [2, 3], [2, 4]]', output: '10' },
      { title: 'Test Case 3', input: 'n = 3, dur = [4, 7, 2], deps = []', output: '7' },
      { title: 'Test Case 4', input: 'n = 4, dur = [2, 3, 4, 1], deps = [[0, 1], [1, 2], [2, 3]]', output: '10' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long longestDagPipelineTime(int n, int[] dur, int[][] deps) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] d : deps) {
            adj.get(d[0]).add(d[1]);
            indeg[d[1]]++;
        }
        long[] finish = new long[n];
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (indeg[i] == 0) {
                finish[i] = dur[i];
                q.add(i);
            }
        }
        long ans = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            ans = Math.max(ans, finish[u]);
            for (int v : adj.get(u)) {
                finish[v] = Math.max(finish[v], finish[u] + dur[v]);
                if (--indeg[v] == 0) q.add(v);
            }
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import deque
def longestDagPipelineTime(n, dur, deps):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in deps:
        adj[u].append(v)
        indeg[v] += 1
    finish = [0] * n
    q = deque()
    for i in range(n):
        if indeg[i] == 0:
            finish[i] = dur[i]
            q.append(i)
    while q:
        u = q.popleft()
        for v in adj[u]:
            if finish[u] + dur[v] > finish[v]:
                finish[v] = finish[u] + dur[v]
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return max(finish)`
  },
  {
    number: 50,
    title: 'K-Stop Cloud Routing Budget',
    fnName: 'cheapestKStopRoute',
    difficulty: 'Hard',
    description: 'Given <code>n</code> cloud regions <code>0..n-1</code>, directed transit links <code>routes</code> <code>[u, v, cost]</code>, source <code>src</code>, destination <code>dst</code>, and maximum intermediate stops <code>k</code> (at most <code>k + 1</code> hops), return the cheapest route cost from <code>src</code> to <code>dst</code>, or <code>-1</code> if none exists.',
    constraints: ['1 <= n <= 100', '0 <= k &lt; n'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, routes = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], src = 0, dst = 3, k = 1', output: '700' },
      { title: 'Test Case 2', input: 'n = 3, routes = [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src = 0, dst = 2, k = 1', output: '200' },
      { title: 'Test Case 3', input: 'n = 3, routes = [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src = 0, dst = 2, k = 0', output: '500' },
      { title: 'Test Case 4', input: 'n = 3, routes = [[0, 1, 100]], src = 0, dst = 2, k = 1', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int cheapestKStopRoute(int n, int[][] routes, int src, int dst, int k) {
        int INF = 1_000_000_000;
        int[] dist = new int[n];
        Arrays.fill(dist, INF);
        dist[src] = 0;
        for (int i = 0; i <= k; i++) {
            int[] next = dist.clone();
            for (int[] r : routes) {
                if (dist[r[0]] != INF && dist[r[0]] + r[2] < next[r[1]]) {
                    next[r[1]] = dist[r[0]] + r[2];
                }
            }
            dist = next;
        }
        return dist[dst] >= INF ? -1 : dist[dst];
    }
}`,
    pythonSolution: `def cheapestKStopRoute(n, routes, src, dst, k):
    INF = 10**12
    dist = [INF] * n
    dist[src] = 0
    for _ in range(k + 1):
        nxt = dist[:]
        for u, v, w in routes:
            if dist[u] + w < nxt[v]:
                nxt[v] = dist[u] + w
        dist = nxt
    return -1 if dist[dst] >= INF else dist[dst]`
  }
];
