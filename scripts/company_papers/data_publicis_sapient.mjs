export const PUBLICIS_SAPIENT_QUESTIONS = [
  {
    number: 1,
    title: 'Cart SKU Quantity Consolidator',
    fnName: 'countActiveCartSkus',
    difficulty: 'Easy',
    description: 'In a Publicis Sapient digital commerce cart service, events are given as <code>updates</code> where each element is <code>[skuId, delta]</code>. All SKUs start at quantity <code>0</code>, and after each event a SKU quantity is clamped to <code>max(0, current + delta)</code>. Return how many distinct SKUs finish with quantity strictly greater than <code>0</code>.',
    constraints: ['1 <= updates.length <= 10^5', '-10^4 <= delta <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'updates = [[101, 2], [102, 1], [101, -5], [103, 4]]', output: '2' },
      { title: 'Test Case 2', input: 'updates = [[1, 3], [1, -3]]', output: '0' },
      { title: 'Test Case 3', input: 'updates = [[5, -2], [5, 1]]', output: '1' },
      { title: 'Test Case 4', input: 'updates = [[10, 5], [20, 2], [10, -2], [20, -2]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countActiveCartSkus(int[][] updates) {
        Map<Integer, Integer> qty = new HashMap<>();
        for (int[] u : updates) {
            int cur = qty.getOrDefault(u[0], 0);
            qty.put(u[0], Math.max(0, cur + u[1]));
        }
        int active = 0;
        for (int v : qty.values()) if (v > 0) active++;
        return active;
    }
}`,
    pythonSolution: `def countActiveCartSkus(updates):
    qty = {}
    for sku, delta in updates:
        qty[sku] = max(0, qty.get(sku, 0) + delta)
    return sum(1 for v in qty.values() if v > 0)`
  },
  {
    number: 2,
    title: 'Tiered Retail Discount Calculator',
    fnName: 'calculateTieredTotal',
    difficulty: 'Easy',
    description: 'Given item unit prices <code>prices</code> and corresponding quantities <code>qtys</code>, compute the cart subtotal. If the subtotal is at least <code>threshold</code>, apply an integer floor discount of <code>discountPct</code> percent: <code>subtotal - (subtotal * discountPct) // 100</code>. Return the final payable amount.',
    constraints: ['1 <= prices.length == qtys.length <= 10^5', '0 <= discountPct <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [100, 50], qtys = [2, 3], threshold = 300, discountPct = 10', output: '315' },
      { title: 'Test Case 2', input: 'prices = [40, 20], qtys = [2, 1], threshold = 200, discountPct = 15', output: '100' },
      { title: 'Test Case 3', input: 'prices = [99], qtys = [3], threshold = 297, discountPct = 5', output: '283' },
      { title: 'Test Case 4', input: 'prices = [150, 25], qtys = [1, 4], threshold = 250, discountPct = 0', output: '250' }
    ],
    javaSolution: `public class Solution {
    public static long calculateTieredTotal(int[] prices, int[] qtys, long threshold, int discountPct) {
        long sub = 0;
        for (int i = 0; i < prices.length; i++) sub += (long) prices[i] * qtys[i];
        if (sub >= threshold) {
            return sub - (sub * discountPct) / 100;
        }
        return sub;
    }
}`,
    pythonSolution: `def calculateTieredTotal(prices, qtys, threshold, discountPct):
    sub = sum(p * q for p, q in zip(prices, qtys))
    if sub >= threshold:
        return sub - (sub * discountPct) // 100
    return sub`
  },
  {
    number: 3,
    title: 'API Gateway Route Normalizer',
    fnName: 'normalizeApiRoute',
    difficulty: 'Easy',
    description: 'An API gateway receives raw endpoint path <code>route</code>. Resolve <code>.</code> (current segment), <code>..</code> (parent segment, stopping at root), and collapse repeated slashes into a canonical Unix-style path starting with <code>/</code> and no trailing slash unless it is <code>"/"</code>.',
    constraints: ['1 <= route.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'route = "/api//v1/./cart/../orders/"', output: '/api/v1/orders' },
      { title: 'Test Case 2', input: 'route = "/../../"', output: '/' },
      { title: 'Test Case 3', input: 'route = "/catalog/shoes/"', output: '/catalog/shoes' },
      { title: 'Test Case 4', input: 'route = "///a/b/..//c/."', output: '/a/c' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String normalizeApiRoute(String route) {
        Deque<String> st = new ArrayDeque<>();
        for (String part : route.split("/")) {
            if (part.isEmpty() || part.equals(".")) continue;
            if (part.equals("..")) {
                if (!st.isEmpty()) st.removeLast();
            } else {
                st.addLast(part);
            }
        }
        if (st.isEmpty()) return "/";
        StringBuilder sb = new StringBuilder();
        for (String s : st) sb.append('/').append(s);
        return sb.toString();
    }
}`,
    pythonSolution: `def normalizeApiRoute(route):
    st = []
    for part in route.split('/'):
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
    number: 4,
    title: 'Promo Code Case-Insensitive Deduplicator',
    fnName: 'countUniquePromoCodes',
    difficulty: 'Easy',
    description: 'Given submitted promotion strings <code>codes</code>, trim leading/trailing whitespace and normalize to uppercase. Ignore empty strings after trimming and return the count of distinct valid promo codes.',
    constraints: ['1 <= codes.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'codes = [" save10 ", "SAVE10", "VIP20", "  ", "vip20 "]', output: '2' },
      { title: 'Test Case 2', input: 'codes = ["   ", ""]', output: '0' },
      { title: 'Test Case 3', input: 'codes = ["alpha", "BETA", "Gamma"]', output: '3' },
      { title: 'Test Case 4', input: 'codes = ["bogo", "BOGO", "BoGo"]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countUniquePromoCodes(String[] codes) {
        Set<String> seen = new HashSet<>();
        for (String c : codes) {
            String norm = c.trim().toUpperCase();
            if (!norm.isEmpty()) seen.add(norm);
        }
        return seen.size();
    }
}`,
    pythonSolution: `def countUniquePromoCodes(codes):
    seen = set()
    for c in codes:
        norm = c.strip().upper()
        if norm:
            seen.add(norm)
    return len(seen)`
  },
  {
    number: 5,
    title: 'Bitmask Feature Flag Matcher',
    fnName: 'countMatchingTenants',
    difficulty: 'Easy',
    description: 'Each retail tenant has an integer bitmask in <code>masks</code> representing enabled commerce features. Return how many tenants have all features in bitmask <code>required</code> enabled.',
    constraints: ['1 <= masks.length <= 10^5', '0 <= masks[i], required < 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'masks = [7, 5, 3, 15], required = 5', output: '3' },
      { title: 'Test Case 2', input: 'masks = [1, 2, 4], required = 3', output: '0' },
      { title: 'Test Case 3', input: 'masks = [0, 8, 12], required = 0', output: '3' },
      { title: 'Test Case 4', input: 'masks = [14, 6, 7], required = 6', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int countMatchingTenants(int[] masks, int required) {
        int cnt = 0;
        for (int m : masks) {
            if ((m & required) == required) cnt++;
        }
        return cnt;
    }
}`,
    pythonSolution: `def countMatchingTenants(masks, required):
    return sum(1 for m in masks if (m & required) == required)`
  },
  {
    number: 6,
    title: 'Prefix Sum Hourly GMV Query',
    fnName: 'rangeGmvTotals',
    difficulty: 'Easy',
    description: 'Given hourly gross merchandise volume <code>rev</code> and inclusive 0-indexed queries <code>queries</code> where each query is <code>[l, r]</code>, return a list of total GMV for each query window.',
    constraints: ['1 <= rev.length <= 10^5', '1 <= queries.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'rev = [10, 20, 30, 40], queries = [[0, 2], [1, 3], [2, 2]]', output: '[60, 90, 30]' },
      { title: 'Test Case 2', input: 'rev = [5], queries = [[0, 0]]', output: '[5]' },
      { title: 'Test Case 3', input: 'rev = [1, 2, 3, 4, 5], queries = [[0, 4]]', output: '[15]' },
      { title: 'Test Case 4', input: 'rev = [100, 0, 50], queries = [[0, 1], [1, 2]]', output: '[100, 50]' }
    ],
    javaSolution: `public class Solution {
    public static long[] rangeGmvTotals(int[] rev, int[][] queries) {
        int n = rev.length;
        long[] pref = new long[n + 1];
        for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + rev[i];
        long[] ans = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            ans[i] = pref[queries[i][1] + 1] - pref[queries[i][0]];
        }
        return ans;
    }
}`,
    pythonSolution: `def rangeGmvTotals(rev, queries):
    pref = [0]
    for x in rev:
        pref.append(pref[-1] + x)
    return [pref[r + 1] - pref[l] for l, r in queries]`
  },
  {
    number: 7,
    title: 'Product Slug Collision Resolver',
    fnName: 'deduplicateProductSlugs',
    difficulty: 'Easy',
    description: 'Given product URL slugs <code>slugs</code> in insertion order, if a slug has not appeared yet keep it as-is; otherwise append <code>-k</code> with the smallest positive integer <code>k >= 1</code> such that the resulting slug has not appeared before. Return the resolved slug list.',
    constraints: ['1 <= slugs.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'slugs = ["shoe", "bag", "shoe", "shoe-1", "shoe"]', output: '["shoe", "bag", "shoe-1", "shoe-1-1", "shoe-2"]' },
      { title: 'Test Case 2', input: 'slugs = ["hat", "hat", "hat"]', output: '["hat", "hat-1", "hat-2"]' },
      { title: 'Test Case 3', input: 'slugs = ["a", "b", "c"]', output: '["a", "b", "c"]' },
      { title: 'Test Case 4', input: 'slugs = ["tee", "tee-1", "tee"]', output: '["tee", "tee-1", "tee-2"]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String[] deduplicateProductSlugs(String[] slugs) {
        Set<String> used = new HashSet<>();
        Map<String, Integer> nextIdx = new HashMap<>();
        String[] res = new String[slugs.length];
        for (int i = 0; i < slugs.length; i++) {
            String s = slugs[i];
            if (!used.contains(s)) {
                res[i] = s;
                used.add(s);
            } else {
                int k = nextIdx.getOrDefault(s, 1);
                while (used.contains(s + "-" + k)) k++;
                String cand = s + "-" + k;
                nextIdx.put(s, k + 1);
                used.add(cand);
                res[i] = cand;
            }
        }
        return res;
    }
}`,
    pythonSolution: `def deduplicateProductSlugs(slugs):
    used = set()
    next_idx = {}
    res = []
    for s in slugs:
        if s not in used:
            res.append(s)
            used.add(s)
        else:
            k = next_idx.get(s, 1)
            while f"{s}-{k}" in used:
                k += 1
            cand = f"{s}-{k}"
            next_idx[s] = k + 1
            used.add(cand)
            res.append(cand)
    return res`
  },
  {
    number: 8,
    title: 'Even-Parity Coupon Subset Max',
    fnName: 'maxEvenCouponSum',
    difficulty: 'Easy',
    description: 'Given positive integer coupon discounts <code>coupons</code>, select a subset of coupons with the maximum total discount such that the final total is an even integer (0 if no positive even sum exists).',
    constraints: ['1 <= coupons.length <= 10^5', '1 <= coupons[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'coupons = [4, 3, 5, 2]', output: '14' },
      { title: 'Test Case 2', input: 'coupons = [10, 7, 2]', output: '12' },
      { title: 'Test Case 3', input: 'coupons = [9]', output: '0' },
      { title: 'Test Case 4', input: 'coupons = [1, 1, 1]', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static long maxEvenCouponSum(int[] coupons) {
        long tot = 0;
        int minOdd = Integer.MAX_VALUE;
        for (int c : coupons) {
            tot += c;
            if ((c & 1) == 1 && c < minOdd) minOdd = c;
        }
        if ((tot & 1) == 0) return tot;
        return minOdd == Integer.MAX_VALUE ? 0 : tot - minOdd;
    }
}`,
    pythonSolution: `def maxEvenCouponSum(coupons):
    tot = sum(coupons)
    if tot % 2 == 0:
        return tot
    odds = [c for c in coupons if c % 2 == 1]
    return tot - min(odds) if odds else 0`
  },
  {
    number: 9,
    title: 'Inventory Stockout Streak',
    fnName: 'longestStockoutStreak',
    difficulty: 'Easy',
    description: 'Given daily closing inventory counts <code>stock</code> for a flagship SKU, return the length of the longest contiguous streak of days where inventory was <code>0</code>.',
    constraints: ['1 <= stock.length <= 10^5', '0 <= stock[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'stock = [5, 0, 0, 3, 0, 0, 0, 2]', output: '3' },
      { title: 'Test Case 2', input: 'stock = [1, 2, 3]', output: '0' },
      { title: 'Test Case 3', input: 'stock = [0, 0, 0, 0]', output: '4' },
      { title: 'Test Case 4', input: 'stock = [0, 1, 0]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int longestStockoutStreak(int[] stock) {
        int best = 0, cur = 0;
        for (int s : stock) {
            if (s == 0) {
                cur++;
                if (cur > best) best = cur;
            } else {
                cur = 0;
            }
        }
        return best;
    }
}`,
    pythonSolution: `def longestStockoutStreak(stock):
    best = cur = 0
    for s in stock:
        if s == 0:
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 0
    return best`
  },
  {
    number: 10,
    title: 'First Unique Telemetry Event',
    fnName: 'firstUniqueEventIndex',
    difficulty: 'Easy',
    description: 'Given a checkout telemetry trace string <code>events</code> of lowercase characters, return the 0-based index of the first character that appears exactly once, or <code>-1</code> if none exists.',
    constraints: ['1 <= events.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'events = "cartcheckout"', output: '1' },
      { title: 'Test Case 2', input: 'events = "aabbcc"', output: '-1' },
      { title: 'Test Case 3', input: 'events = "sapient"', output: '0' },
      { title: 'Test Case 4', input: 'events = "zzx"', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int firstUniqueEventIndex(String events) {
        int[] freq = new int[26];
        for (int i = 0; i < events.length(); i++) freq[events.charAt(i) - 'a']++;
        for (int i = 0; i < events.length(); i++) {
            if (freq[events.charAt(i) - 'a'] == 1) return i;
        }
        return -1;
    }
}`,
    pythonSolution: `from collections import Counter
def firstUniqueEventIndex(events):
    freq = Counter(events)
    for i, ch in enumerate(events):
        if freq[ch] == 1:
            return i
    return -1`
  },
  {
    number: 11,
    title: 'Bundle Complement Pair Counter',
    fnName: 'countBundlePairs',
    difficulty: 'Easy',
    description: 'Given catalog item prices <code>prices</code> and a promotional two-item bundle price <code>target</code>, count the number of index pairs <code>(i, j)</code> with <code>i &lt; j</code> such that <code>prices[i] + prices[j] == target</code>.',
    constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i], target <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [20, 30, 20, 30], target = 50', output: '4' },
      { title: 'Test Case 2', input: 'prices = [25, 25, 25], target = 50', output: '3' },
      { title: 'Test Case 3', input: 'prices = [10, 20, 30], target = 100', output: '0' },
      { title: 'Test Case 4', input: 'prices = [15, 35, 10, 40], target = 50', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countBundlePairs(int[] prices, int target) {
        Map<Integer, Integer> cnt = new HashMap<>();
        long ans = 0;
        for (int p : prices) {
            ans += cnt.getOrDefault(target - p, 0);
            cnt.put(p, cnt.getOrDefault(p, 0) + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `def countBundlePairs(prices, target):
    cnt = {}
    ans = 0
    for p in prices:
        ans += cnt.get(target - p, 0)
        cnt[p] = cnt.get(p, 0) + 1
    return ans`
  },
  {
    number: 12,
    title: 'Gateway Header Signature Anagram',
    fnName: 'areHeaderSetsAnagrams',
    difficulty: 'Easy',
    description: 'Given two compact API gateway header signature strings <code>a</code> and <code>b</code> containing lowercase letters, return <code>true</code> if <code>b</code> is a permutation of <code>a</code>, else <code>false</code>.',
    constraints: ['1 <= a.length, b.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'a = "authcache", b = "cacheauth"', output: 'true' },
      { title: 'Test Case 2', input: 'a = "token", b = "tokens"', output: 'false' },
      { title: 'Test Case 3', input: 'a = "abc", b = "abd"', output: 'false' },
      { title: 'Test Case 4', input: 'a = "x", b = "x"', output: 'true' }
    ],
    javaSolution: `public class Solution {
    public static boolean areHeaderSetsAnagrams(String a, String b) {
        if (a.length() != b.length()) return false;
        int[] cnt = new int[26];
        for (int i = 0; i < a.length(); i++) {
            cnt[a.charAt(i) - 'a']++;
            cnt[b.charAt(i) - 'a']--;
        }
        for (int c : cnt) if (c != 0) return false;
        return true;
    }
}`,
    pythonSolution: `from collections import Counter
def areHeaderSetsAnagrams(a, b):
    return len(a) == len(b) and Counter(a) == Counter(b)`
  },
  {
    number: 13,
    title: 'Loyalty Tier Binary Lookup',
    fnName: 'assignLoyaltyTiers',
    difficulty: 'Medium',
    description: 'Given strictly increasing loyalty point thresholds <code>tiers</code> (1-indexed tiers <code>1..m</code>) and customer point balances <code>points</code>, return an array where each element is the highest tier index <code>k</code> with <code>tiers[k-1] &lt;= p</code>, or <code>0</code> if <code>p &lt; tiers[0]</code>.',
    constraints: ['1 <= tiers.length <= 10^5', '1 <= points.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'tiers = [100, 500, 1000], points = [50, 100, 750, 1200]', output: '[0, 1, 2, 3]' },
      { title: 'Test Case 2', input: 'tiers = [10, 20], points = [10, 20, 19]', output: '[1, 2, 1]' },
      { title: 'Test Case 3', input: 'tiers = [500], points = [499, 500]', output: '[0, 1]' },
      { title: 'Test Case 4', input: 'tiers = [1, 2, 3], points = [0]', output: '[0]' }
    ],
    javaSolution: `public class Solution {
    public static int[] assignLoyaltyTiers(int[] tiers, int[] points) {
        int[] ans = new int[points.length];
        for (int i = 0; i < points.length; i++) {
            int p = points[i], lo = 0, hi = tiers.length - 1, res = 0;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (tiers[mid] <= p) {
                    res = mid + 1;
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            ans[i] = res;
        }
        return ans;
    }
}`,
    pythonSolution: `from bisect import bisect_right
def assignLoyaltyTiers(tiers, points):
    return [bisect_right(tiers, p) for p in points]`
  },
  {
    number: 14,
    title: 'Closest Competitive Price Gap',
    fnName: 'minPriceGap',
    difficulty: 'Easy',
    description: 'Given competitor SKU prices <code>prices</code> (length at least 2), return the minimum absolute difference between any two distinct indices <code>i != j</code>.',
    constraints: ['2 <= prices.length <= 10^5', '0 <= prices[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [120, 95, 140, 100]', output: '5' },
      { title: 'Test Case 2', input: 'prices = [50, 50, 80]', output: '0' },
      { title: 'Test Case 3', input: 'prices = [10, 100]', output: '90' },
      { title: 'Test Case 4', input: 'prices = [300, 150, 220, 223]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minPriceGap(int[] prices) {
        int[] arr = prices.clone();
        Arrays.sort(arr);
        int best = Integer.MAX_VALUE;
        for (int i = 1; i < arr.length; i++) {
            best = Math.min(best, arr[i] - arr[i - 1]);
        }
        return best;
    }
}`,
    pythonSolution: `def minPriceGap(prices):
    arr = sorted(prices)
    return min(arr[i] - arr[i - 1] for i in range(1, len(arr)))`
  },
  {
    number: 15,
    title: 'Missing Fulfillment Node Audit',
    fnName: 'missingWarehouseId',
    difficulty: 'Easy',
    description: 'Warehouse IDs are numbered <code>0</code> through <code>n</code>, where <code>n = ids.length</code>. Exactly one warehouse failed heartbeat reporting and is absent from <code>ids</code>. Return the missing ID.',
    constraints: ['1 <= ids.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ids = [3, 0, 1]', output: '2' },
      { title: 'Test Case 2', input: 'ids = [0, 1]', output: '2' },
      { title: 'Test Case 3', input: 'ids = [9, 6, 4, 2, 3, 5, 7, 0, 1]', output: '8' },
      { title: 'Test Case 4', input: 'ids = [1]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int missingWarehouseId(int[] ids) {
        int xor = ids.length;
        for (int i = 0; i < ids.length; i++) xor ^= i ^ ids[i];
        return xor;
    }
}`,
    pythonSolution: `def missingWarehouseId(ids):
    xor = len(ids)
    for i, v in enumerate(ids):
        xor ^= i ^ v
    return xor`
  },
  {
    number: 16,
    title: 'Sliding Window Peak API Traffic',
    fnName: 'maxRequestsInWindow',
    difficulty: 'Medium',
    description: 'Given non-decreasing API gateway request timestamps <code>times</code> in milliseconds and window duration <code>w</code>, return the maximum number of requests arriving inside any inclusive window <code>[t, t + w]</code>.',
    constraints: ['1 <= times.length <= 10^5', '0 <= w <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'times = [10, 20, 25, 40, 45, 50], w = 20', output: '3' },
      { title: 'Test Case 2', input: 'times = [1, 2, 3, 4], w = 0', output: '1' },
      { title: 'Test Case 3', input: 'times = [5, 5, 5, 100], w = 10', output: '3' },
      { title: 'Test Case 4', input: 'times = [100], w = 50', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int maxRequestsInWindow(int[] times, int w) {
        int l = 0, best = 0;
        for (int r = 0; r < times.length; r++) {
            while ((long) times[r] - times[l] > w) l++;
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def maxRequestsInWindow(times, w):
    l = best = 0
    for r, t in enumerate(times):
        while t - times[l] > w:
            l += 1
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 17,
    title: 'Token Bucket Rate Limiter Simulation',
    fnName: 'countAcceptedRequests',
    difficulty: 'Medium',
    description: 'An API gateway enforces a token bucket with max <code>capacity</code> tokens and integer <code>refillRate</code> tokens added per second. Starting full at <code>times[0]</code>, given non-decreasing request timestamps in seconds <code>times</code>, before handling request at <code>t</code> add <code>(t - prevTime) * refillRate</code> tokens capped at <code>capacity</code>. If at least 1 token is available, consume 1 and accept; else reject. Return total accepted requests.',
    constraints: ['1 <= times.length <= 10^5', '1 <= capacity <= 10^5', '0 <= refillRate <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'times = [0, 0, 0, 1, 1], capacity = 2, refillRate = 1', output: '3' },
      { title: 'Test Case 2', input: 'times = [1, 2, 3, 4], capacity = 1, refillRate = 1', output: '4' },
      { title: 'Test Case 3', input: 'times = [5, 5, 5, 5], capacity = 2, refillRate = 5', output: '2' },
      { title: 'Test Case 4', input: 'times = [0, 10, 10, 10], capacity = 3, refillRate = 1', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int countAcceptedRequests(int[] times, int capacity, int refillRate) {
        long tokens = capacity;
        int prev = times[0], ok = 0;
        for (int t : times) {
            tokens = Math.min((long) capacity, tokens + (long) (t - prev) * refillRate);
            prev = t;
            if (tokens >= 1) {
                tokens--;
                ok++;
            }
        }
        return ok;
    }
}`,
    pythonSolution: `def countAcceptedRequests(times, capacity, refillRate):
    tokens = capacity
    prev = times[0]
    ok = 0
    for t in times:
        tokens = min(capacity, tokens + (t - prev) * refillRate)
        prev = t
        if tokens >= 1:
            tokens -= 1
            ok += 1
    return ok`
  },
  {
    number: 18,
    title: 'Minimum Subarray Cart for Free Shipping',
    fnName: 'minItemsForFreeShipping',
    difficulty: 'Medium',
    description: 'Given positive item prices <code>prices</code> and free-shipping threshold <code>threshold</code>, return the minimum length of a contiguous subarray whose sum is at least <code>threshold</code>, or <code>0</code> if no such subarray exists.',
    constraints: ['1 <= prices.length <= 10^5', '1 <= prices[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [20, 30, 10, 20, 40, 30], threshold = 70', output: '2' },
      { title: 'Test Case 2', input: 'prices = [10, 20, 15], threshold = 100', output: '0' },
      { title: 'Test Case 3', input: 'prices = [50, 10, 10, 50], threshold = 50', output: '1' },
      { title: 'Test Case 4', input: 'prices = [5, 5, 5, 5], threshold = 20', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int minItemsForFreeShipping(int[] prices, int threshold) {
        int l = 0, best = Integer.MAX_VALUE;
        long sum = 0;
        for (int r = 0; r < prices.length; r++) {
            sum += prices[r];
            while (sum >= threshold) {
                best = Math.min(best, r - l + 1);
                sum -= prices[l++];
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }
}`,
    pythonSolution: `def minItemsForFreeShipping(prices, threshold):
    l = 0
    s = 0
    best = float('inf')
    for r, p in enumerate(prices):
        s += p
        while s >= threshold:
            best = min(best, r - l + 1)
            s -= prices[l]
            l += 1
    return 0 if best == float('inf') else best`
  },
  {
    number: 19,
    title: 'Browsing Session Distinct Category Window',
    fnName: 'longestDistinctCategoryWindow',
    difficulty: 'Medium',
    description: 'Given a sequence of viewed category IDs <code>cats</code>, return the length of the longest contiguous browsing window containing at most <code>k</code> distinct category IDs.',
    constraints: ['1 <= cats.length <= 10^5', '0 <= k <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'cats = [1, 2, 1, 2, 3], k = 2', output: '4' },
      { title: 'Test Case 2', input: 'cats = [4, 4, 4], k = 1', output: '3' },
      { title: 'Test Case 3', input: 'cats = [1, 2, 3], k = 0', output: '0' },
      { title: 'Test Case 4', input: 'cats = [5, 6, 1, 2, 1, 2, 1, 7], k = 2', output: '5' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestDistinctCategoryWindow(int[] cats, int k) {
        if (k == 0) return 0;
        Map<Integer, Integer> cnt = new HashMap<>();
        int l = 0, best = 0;
        for (int r = 0; r < cats.length; r++) {
            cnt.put(cats[r], cnt.getOrDefault(cats[r], 0) + 1);
            while (cnt.size() > k) {
                int lv = cats[l++];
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
def longestDistinctCategoryWindow(cats, k):
    if k == 0:
        return 0
    cnt = defaultdict(int)
    l = best = 0
    for r, c in enumerate(cats):
        cnt[c] += 1
        while len(cnt) > k:
            lv = cats[l]
            cnt[lv] -= 1
            if cnt[lv] == 0:
                del cnt[lv]
            l += 1
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 20,
    title: 'Merge Overlapping Flash Sale Windows',
    fnName: 'mergeFlashSales',
    difficulty: 'Medium',
    description: 'Given scheduled flash-sale time intervals <code>sales</code> where each interval is <code>[start, end]</code>, merge all overlapping or touching intervals (<code>curStart &lt;= prevEnd</code>) and return the sorted merged list.',
    constraints: ['1 <= sales.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'sales = [[1, 3], [2, 6], [8, 10], [10, 12]]', output: '[[1, 6], [8, 12]]' },
      { title: 'Test Case 2', input: 'sales = [[5, 8], [1, 4]]', output: '[[1, 4], [5, 8]]' },
      { title: 'Test Case 3', input: 'sales = [[1, 10], [2, 3], [4, 7]]', output: '[[1, 10]]' },
      { title: 'Test Case 4', input: 'sales = [[0, 0]]', output: '[[0, 0]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] mergeFlashSales(int[][] sales) {
        Arrays.sort(sales, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> res = new ArrayList<>();
        for (int[] s : sales) {
            if (res.isEmpty() || s[0] > res.get(res.size() - 1)[1]) {
                res.add(new int[]{s[0], s[1]});
            } else {
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], s[1]);
            }
        }
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def mergeFlashSales(sales):
    sales = sorted(sales)
    res = []
    for s, e in sales:
        if not res or s > res[-1][1]:
            res.append([s, e])
        else:
            res[-1][1] = max(res[-1][1], e)
    return res`
  },
  {
    number: 21,
    title: 'Days Until Strictly Lower Price',
    fnName: 'daysUntilLowerPrice',
    difficulty: 'Medium',
    description: 'A retail price tracker records daily prices <code>prices</code>. For each day <code>i</code>, return how many days a shopper must wait to see a strictly lower price (<code>prices[j] &lt; prices[i]</code>, <code>j &gt; i</code>), or <code>0</code> if no future day is cheaper.',
    constraints: ['1 <= prices.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [100, 105, 98, 99, 90]', output: '[2, 1, 2, 1, 0]' },
      { title: 'Test Case 2', input: 'prices = [10, 20, 30]', output: '[0, 0, 0]' },
      { title: 'Test Case 3', input: 'prices = [50, 50, 40]', output: '[2, 1, 0]' },
      { title: 'Test Case 4', input: 'prices = [80]', output: '[0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] daysUntilLowerPrice(int[] prices) {
        int n = prices.length;
        int[] ans = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && prices[i] < prices[st.peek()]) {
                int idx = st.pop();
                ans[idx] = i - idx;
            }
            st.push(i);
        }
        return ans;
    }
}`,
    pythonSolution: `def daysUntilLowerPrice(prices):
    ans = [0] * len(prices)
    st = []
    for i, p in enumerate(prices):
        while st and p < prices[st[-1]]:
            idx = st.pop()
            ans[idx] = i - idx
        st.append(i)
    return ans`
  },
  {
    number: 22,
    title: 'Minimum Courier Van Capacity',
    fnName: 'minTruckCapacity',
    difficulty: 'Medium',
    description: 'Parcel weights in <code>weights</code> must be loaded onto delivery vans in order. Return the minimum van weight capacity required to ship all parcels within <code>days</code> days.',
    constraints: ['1 <= days <= weights.length <= 5 * 10^4', '1 <= weights[i] <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days = 5', output: '15' },
      { title: 'Test Case 2', input: 'weights = [3, 2, 2, 4, 1, 4], days = 3', output: '6' },
      { title: 'Test Case 3', input: 'weights = [10, 10], days = 1', output: '20' },
      { title: 'Test Case 4', input: 'weights = [5, 8, 3], days = 3', output: '8' }
    ],
    javaSolution: `public class Solution {
    public static int minTruckCapacity(int[] weights, int days) {
        int lo = 0, hi = 0;
        for (int w : weights) {
            lo = Math.max(lo, w);
            hi += w;
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int need = 1, cur = 0;
            for (int w : weights) {
                if (cur + w > mid) {
                    need++;
                    cur = 0;
                }
                cur += w;
            }
            if (need <= days) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minTruckCapacity(weights, days):
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        need, cur = 1, 0
        for w in weights:
            if cur + w > mid:
                need += 1
                cur = 0
            cur += w
        if need <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 23,
    title: 'Warehouse Planogram Grid Rotation',
    fnName: 'rotatePlanogram',
    difficulty: 'Medium',
    description: 'Given an <code>n x n</code> shelf planogram matrix <code>grid</code>, rotate it 90 degrees clockwise and return the rotated matrix.',
    constraints: ['1 <= n <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[[7, 4, 1], [8, 5, 2], [9, 6, 3]]' },
      { title: 'Test Case 2', input: 'grid = [[1, 2], [3, 4]]', output: '[[3, 1], [4, 2]]' },
      { title: 'Test Case 3', input: 'grid = [[99]]', output: '[[99]]' },
      { title: 'Test Case 4', input: 'grid = [[1, 0], [0, 1]]', output: '[[0, 1], [1, 0]]' }
    ],
    javaSolution: `public class Solution {
    public static int[][] rotatePlanogram(int[][] grid) {
        int n = grid.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int tmp = grid[i][j];
                grid[i][j] = grid[j][i];
                grid[j][i] = tmp;
            }
        }
        for (int i = 0; i < n; i++) {
            for (int l = 0, r = n - 1; l < r; l++, r--) {
                int tmp = grid[i][l];
                grid[i][l] = grid[i][r];
                grid[i][r] = tmp;
            }
        }
        return grid;
    }
}`,
    pythonSolution: `def rotatePlanogram(grid):
    n = len(grid)
    for i in range(n):
        for j in range(i + 1, n):
            grid[i][j], grid[j][i] = grid[j][i], grid[i][j]
    for row in grid:
        row.reverse()
    return grid`
  },
  {
    number: 24,
    title: 'Split Fulfillment Batches Minimizing Peak Load',
    fnName: 'minMaxBatchWeight',
    difficulty: 'Medium',
    description: 'Given positive order weights <code>weights</code>, split the array into at most <code>k</code> non-empty contiguous batches so that the largest batch weight sum is minimized. Return that minimized largest sum.',
    constraints: ['1 <= k <= weights.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'weights = [7, 2, 5, 10, 8], k = 2', output: '18' },
      { title: 'Test Case 2', input: 'weights = [1, 2, 3, 4, 5], k = 2', output: '9' },
      { title: 'Test Case 3', input: 'weights = [10, 20, 30], k = 3', output: '30' },
      { title: 'Test Case 4', input: 'weights = [4, 4, 4, 4], k = 1', output: '16' }
    ],
    javaSolution: `public class Solution {
    public static long minMaxBatchWeight(int[] weights, int k) {
        long lo = 0, hi = 0;
        for (int w : weights) {
            lo = Math.max(lo, w);
            hi += w;
        }
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            int parts = 1;
            long cur = 0;
            for (int w : weights) {
                if (cur + w > mid) {
                    parts++;
                    cur = 0;
                }
                cur += w;
            }
            if (parts <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minMaxBatchWeight(weights, k):
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        parts, cur = 1, 0
        for w in weights:
            if cur + w > mid:
                parts += 1
                cur = 0
            cur += w
        if parts <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 25,
    title: 'Minimum Insertions for Valid Expression Template',
    fnName: 'minAdditionsValidTemplate',
    difficulty: 'Medium',
    description: 'Given a discount rule expression string <code>s</code> consisting only of <code>(</code> and <code>)</code>, return the minimum number of parentheses that must be inserted anywhere to make the expression balanced.',
    constraints: ['1 <= s.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 's = "())"', output: '1' },
      { title: 'Test Case 2', input: 's = "((("', output: '3' },
      { title: 'Test Case 3', input: 's = "()()"', output: '0' },
      { title: 'Test Case 4', input: 's = ")))((("', output: '6' }
    ],
    javaSolution: `public class Solution {
    public static int minAdditionsValidTemplate(String s) {
        int open = 0, add = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') open++;
            else if (open > 0) open--;
            else add++;
        }
        return open + add;
    }
}`,
    pythonSolution: `def minAdditionsValidTemplate(s):
    open_cnt = add = 0
    for ch in s:
        if ch == '(':
            open_cnt += 1
        elif open_cnt > 0:
            open_cnt -= 1
        else:
            add += 1
    return open_cnt + add`
  },
  {
    number: 26,
    title: 'Storefront Merchandising Spiral Traverse',
    fnName: 'spiralCatalogOrder',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> product display matrix <code>grid</code>, return all product IDs in clockwise spiral order starting from top-left.',
    constraints: ['1 <= m, n <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[1, 2, 3, 6, 9, 8, 7, 4, 5]' },
      { title: 'Test Case 2', input: 'grid = [[1, 2, 3, 4], [5, 6, 7, 8]]', output: '[1, 2, 3, 4, 8, 7, 6, 5]' },
      { title: 'Test Case 3', input: 'grid = [[7], [8], [9]]', output: '[7, 8, 9]' },
      { title: 'Test Case 4', input: 'grid = [[42]]', output: '[42]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> spiralCatalogOrder(int[][] grid) {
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
    pythonSolution: `def spiralCatalogOrder(grid):
    res = []
    top, bot, left, right = 0, len(grid) - 1, 0, len(grid[0]) - 1
    while top <= bot and left <= right:
        for c in range(left, right + 1):
            res.append(grid[top][c])
        top += 1
        for r in range(top, bot + 1):
            res.append(grid[r][right])
        right -= 1
        if top <= bot:
            for c in range(right, left - 1, -1):
                res.append(grid[bot][c])
            bot -= 1
        if left <= right:
            for r in range(bot, top - 1, -1):
                res.append(grid[r][left])
            left += 1
    return res`
  },
  {
    number: 27,
    title: 'Two-Item Gift Budget Max Spend',
    fnName: 'maxPairUnderBudget',
    difficulty: 'Medium',
    description: 'Given catalog item prices <code>prices</code> and gift-card balance <code>budget</code>, return the maximum sum <code>prices[i] + prices[j]</code> with <code>i &lt; j</code> and <code>prices[i] + prices[j] &lt;= budget</code>, or <code>-1</code> if no pair fits.',
    constraints: ['2 <= prices.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [34, 23, 1, 24, 75, 33, 54, 8], budget = 60', output: '58' },
      { title: 'Test Case 2', input: 'prices = [10, 20, 30], budget = 15', output: '-1' },
      { title: 'Test Case 3', input: 'prices = [25, 25], budget = 50', output: '50' },
      { title: 'Test Case 4', input: 'prices = [5, 12, 18, 22], budget = 30', output: '30' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxPairUnderBudget(int[] prices, int budget) {
        int[] arr = prices.clone();
        Arrays.sort(arr);
        int l = 0, r = arr.length - 1, best = -1;
        while (l < r) {
            int s = arr[l] + arr[r];
            if (s <= budget) {
                best = Math.max(best, s);
                l++;
            } else {
                r--;
            }
        }
        return best;
    }
}`,
    pythonSolution: `def maxPairUnderBudget(prices, budget):
    arr = sorted(prices)
    l, r, best = 0, len(arr) - 1, -1
    while l < r:
        s = arr[l] + arr[r]
        if s <= budget:
            if s > best:
                best = s
            l += 1
        else:
            r -= 1
    return best`
  },
  {
    number: 28,
    title: 'API Microservice Cooldown Scheduler',
    fnName: 'minGatewayScheduleTime',
    difficulty: 'Medium',
    description: 'An orchestrator must execute a list of service calls <code>calls</code> (uppercase letters). Each call takes 1 tick, and identical service calls must be separated by at least <code>cooldown</code> ticks (either other calls or idle ticks). Calls may be reordered freely. Return the minimum total ticks required.',
    constraints: ['1 <= calls.length <= 10^4', '0 <= cooldown <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'calls = ["A", "A", "A", "B", "B", "B"], cooldown = 2', output: '8' },
      { title: 'Test Case 2', input: 'calls = ["A", "A", "A", "B", "B", "B"], cooldown = 0', output: '6' },
      { title: 'Test Case 3', input: 'calls = ["A", "A", "A", "A", "B", "C", "D"], cooldown = 2', output: '10' },
      { title: 'Test Case 4', input: 'calls = ["X", "Y", "Z"], cooldown = 3', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int minGatewayScheduleTime(String[] calls, int cooldown) {
        int[] freq = new int[26];
        int maxF = 0;
        for (String c : calls) {
            int idx = c.charAt(0) - 'A';
            freq[idx]++;
            maxF = Math.max(maxF, freq[idx]);
        }
        int maxCnt = 0;
        for (int f : freq) if (f == maxF) maxCnt++;
        int framed = (maxF - 1) * (cooldown + 1) + maxCnt;
        return Math.max(calls.length, framed);
    }
}`,
    pythonSolution: `from collections import Counter
def minGatewayScheduleTime(calls, cooldown):
    freq = Counter(calls)
    max_f = max(freq.values())
    max_cnt = sum(1 for v in freq.values() if v == max_f)
    return max(len(calls), (max_f - 1) * (cooldown + 1) + max_cnt)`
  },
  {
    number: 29,
    title: 'Bitonic Demand Curve Peak Index',
    fnName: 'findDemandPeakIndex',
    difficulty: 'Medium',
    description: 'A seasonal demand curve <code>demand</code> strictly increases up to a unique peak index and then strictly decreases. Return the 0-based index of the peak in <code>O(log n)</code> time.',
    constraints: ['3 <= demand.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'demand = [10, 30, 50, 40, 20]', output: '2' },
      { title: 'Test Case 2', input: 'demand = [1, 5, 2]', output: '1' },
      { title: 'Test Case 3', input: 'demand = [2, 4, 6, 8, 3]', output: '3' },
      { title: 'Test Case 4', input: 'demand = [5, 100, 90, 80, 70]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int findDemandPeakIndex(int[] demand) {
        int lo = 0, hi = demand.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (demand[mid] < demand[mid + 1]) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}`,
    pythonSolution: `def findDemandPeakIndex(demand):
    lo, hi = 0, len(demand) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if demand[mid] < demand[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`
  },
  {
    number: 30,
    title: 'Top K Storefront Search Terms',
    fnName: 'topKSearchTerms',
    difficulty: 'Medium',
    description: 'Given logged search query strings <code>queries</code> and integer <code>k</code>, return the <code>k</code> most frequent queries sorted by frequency descending, breaking ties lexicographically ascending.',
    constraints: ['1 <= k <= unique(queries) <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'queries = ["shoe", "bag", "shoe", "hat", "bag", "watch"], k = 2', output: '["bag", "shoe"]' },
      { title: 'Test Case 2', input: 'queries = ["tv", "tv", "ac", "fridge", "ac", "tv"], k = 3', output: '["tv", "ac", "fridge"]' },
      { title: 'Test Case 3', input: 'queries = ["z", "a", "m"], k = 2', output: '["a", "m"]' },
      { title: 'Test Case 4', input: 'queries = ["laptop"], k = 1', output: '["laptop"]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<String> topKSearchTerms(String[] queries, int k) {
        Map<String, Integer> freq = new HashMap<>();
        for (String q : queries) freq.put(q, freq.getOrDefault(q, 0) + 1);
        List<String> keys = new ArrayList<>(freq.keySet());
        keys.sort((a, b) -> {
            int cmp = Integer.compare(freq.get(b), freq.get(a));
            return cmp != 0 ? cmp : a.compareTo(b);
        });
        return keys.subList(0, k);
    }
}`,
    pythonSolution: `from collections import Counter
def topKSearchTerms(queries, k):
    freq = Counter(queries)
    return sorted(freq.keys(), key=lambda w: (-freq[w], w))[:k]`
  },
  {
    number: 31,
    title: 'Minimum Omnichannel Checkout Counters',
    fnName: 'minCheckoutCounters',
    difficulty: 'Medium',
    description: 'Given customer checkout intervals <code>intervals</code> where each entry is <code>[arrival, departure]</code> (a counter freed at <code>departure</code> can immediately serve a customer arriving at <code>departure</code>), return the minimum number of counters required.',
    constraints: ['1 <= intervals.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'intervals = [[0, 30], [5, 10], [15, 20]]', output: '2' },
      { title: 'Test Case 2', input: 'intervals = [[1, 5], [5, 10], [10, 15]]', output: '1' },
      { title: 'Test Case 3', input: 'intervals = [[2, 8], [3, 9], [4, 10]]', output: '3' },
      { title: 'Test Case 4', input: 'intervals = [[7, 10]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minCheckoutCounters(int[][] intervals) {
        int n = intervals.length;
        int[] starts = new int[n], ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = intervals[i][0];
            ends[i] = intervals[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int used = 0, best = 0, e = 0;
        for (int s : starts) {
            while (ends[e] <= s) {
                used--;
                e++;
            }
            used++;
            best = Math.max(best, used);
        }
        return best;
    }
}`,
    pythonSolution: `def minCheckoutCounters(intervals):
    starts = sorted(iv[0] for iv in intervals)
    ends = sorted(iv[1] for iv in intervals)
    used = best = e = 0
    for s in starts:
        while ends[e] <= s:
            used -= 1
            e += 1
        used += 1
        if used > best:
            best = used
    return best`
  },
  {
    number: 32,
    title: 'Stable Featured Catalog Partition',
    fnName: 'partitionFeaturedFirst',
    difficulty: 'Medium',
    description: 'Given product records <code>items</code> where each element is <code>[productId, isFeatured]</code> (<code>1</code> for featured, <code>0</code> for standard), return the list of <code>productId</code>s placing all featured items first while preserving relative order inside each group.',
    constraints: ['1 <= items.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'items = [[10, 0], [20, 1], [30, 0], [40, 1]]', output: '[20, 40, 10, 30]' },
      { title: 'Test Case 2', input: 'items = [[1, 1], [2, 1]]', output: '[1, 2]' },
      { title: 'Test Case 3', input: 'items = [[5, 0], [6, 0]]', output: '[5, 6]' },
      { title: 'Test Case 4', input: 'items = [[9, 0], [8, 1]]', output: '[8, 9]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] partitionFeaturedFirst(int[][] items) {
        int[] res = new int[items.length];
        int idx = 0;
        for (int[] it : items) if (it[1] == 1) res[idx++] = it[0];
        for (int[] it : items) if (it[1] == 0) res[idx++] = it[0];
        return res;
    }
}`,
    pythonSolution: `def partitionFeaturedFirst(items):
    return [pid for pid, feat in items if feat == 1] + [pid for pid, feat in items if feat == 0]`
  },
  {
    number: 33,
    title: 'Subarray Multiplier Cap Counter',
    fnName: 'countBudgetSubarrays',
    difficulty: 'Medium',
    description: 'Given positive integer risk/weight multipliers <code>nums</code> and integer cap <code>k</code>, return the count of contiguous subarrays whose product is strictly less than <code>k</code>.',
    constraints: ['1 <= nums.length <= 5 * 10^4', '1 <= nums[i] <= 1000', '0 <= k <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [10, 5, 2, 6], k = 100', output: '8' },
      { title: 'Test Case 2', input: 'nums = [1, 2, 3], k = 0', output: '0' },
      { title: 'Test Case 3', input: 'nums = [1, 1, 1], k = 2', output: '6' },
      { title: 'Test Case 4', input: 'nums = [5, 10, 2], k = 11', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static long countBudgetSubarrays(int[] nums, int k) {
        if (k <= 1) return 0;
        long prod = 1, ans = 0;
        int l = 0;
        for (int r = 0; r < nums.length; r++) {
            prod *= nums[r];
            while (prod >= k) prod /= nums[l++];
            ans += r - l + 1;
        }
        return ans;
    }
}`,
    pythonSolution: `def countBudgetSubarrays(nums, k):
    if k <= 1:
        return 0
    prod = 1
    l = ans = 0
    for r, x in enumerate(nums):
        prod *= x
        while prod >= k:
            prod //= nums[l]
            l += 1
        ans += r - l + 1
    return ans`
  },
  {
    number: 34,
    title: 'Three-Tier SKU Priority Sorter',
    fnName: 'sortByTierPriority',
    difficulty: 'Medium',
    description: 'Given SKU fulfillment tier codes <code>codes</code> containing only values <code>0</code> (Same-Day), <code>1</code> (Express), and <code>2</code> (Standard), sort the array in-place in ascending tier order and return it.',
    constraints: ['1 <= codes.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'codes = [2, 0, 2, 1, 1, 0]', output: '[0, 0, 1, 1, 2, 2]' },
      { title: 'Test Case 2', input: 'codes = [2, 0, 1]', output: '[0, 1, 2]' },
      { title: 'Test Case 3', input: 'codes = [1, 1, 1]', output: '[1, 1, 1]' },
      { title: 'Test Case 4', input: 'codes = [0]', output: '[0]' }
    ],
    javaSolution: `public class Solution {
    public static int[] sortByTierPriority(int[] codes) {
        int lo = 0, mid = 0, hi = codes.length - 1;
        while (mid <= hi) {
            if (codes[mid] == 0) {
                int t = codes[lo]; codes[lo++] = codes[mid]; codes[mid++] = t;
            } else if (codes[mid] == 1) {
                mid++;
            } else {
                int t = codes[mid]; codes[mid] = codes[hi]; codes[hi--] = t;
            }
        }
        return codes;
    }
}`,
    pythonSolution: `def sortByTierPriority(codes):
    lo, mid, hi = 0, 0, len(codes) - 1
    while mid <= hi:
        if codes[mid] == 0:
            codes[lo], codes[mid] = codes[mid], codes[lo]
            lo += 1
            mid += 1
        elif codes[mid] == 1:
            mid += 1
        else:
            codes[mid], codes[hi] = codes[hi], codes[mid]
            hi -= 1
    return codes`
  },
  {
    number: 35,
    title: 'Evaluate Pricing Rule RPN Expression',
    fnName: 'evalPromoExpression',
    difficulty: 'Medium',
    description: 'Evaluate a Reverse Polish Notation pricing formula given as string tokens <code>tokens</code> containing integers and operators <code>"+"</code>, <code>"-"</code>, <code>"*"</code>, <code>"/"</code> (integer division truncating toward zero). Return the final integer value.',
    constraints: ['1 <= tokens.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tokens = ["100", "20", "-", "2", "*"]', output: '160' },
      { title: 'Test Case 2', input: 'tokens = ["13", "-5", "/"]', output: '-2' },
      { title: 'Test Case 3', input: 'tokens = ["4", "13", "5", "/", "+"]', output: '6' },
      { title: 'Test Case 4', input: 'tokens = ["42"]', output: '42' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int evalPromoExpression(String[] tokens) {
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
    pythonSolution: `def evalPromoExpression(tokens):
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
    number: 36,
    title: 'Omnichannel Hub Shortest Hops',
    fnName: 'shortestHubHops',
    difficulty: 'Medium',
    description: 'Given <code>n</code> fulfillment hubs numbered <code>0..n-1</code> and bidirectional shuttle links <code>edges</code> <code>[u, v]</code>, return the minimum number of hops from hub <code>src</code> to hub <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 5 * 10^4', '0 <= edges.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, edges = [[0, 1], [1, 2], [0, 3], [3, 4], [4, 2]], src = 0, dst = 2', output: '2' },
      { title: 'Test Case 2', input: 'n = 4, edges = [[0, 1], [2, 3]], src = 0, dst = 3', output: '-1' },
      { title: 'Test Case 3', input: 'n = 3, edges = [[0, 1]], src = 1, dst = 1', output: '0' },
      { title: 'Test Case 4', input: 'n = 4, edges = [[0, 1], [1, 2], [2, 3]], src = 0, dst = 3', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int shortestHubHops(int n, int[][] edges, int src, int dst) {
        if (src == dst) return 0;
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        Deque<Integer> q = new ArrayDeque<>();
        dist[src] = 0;
        q.add(src);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : g.get(u)) {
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
def shortestHubHops(n, edges, src, dst):
    if src == dst:
        return 0
    g = [[] for _ in range(n)]
    for u, v in edges:
        g[u].append(v)
        g[v].append(u)
    dist = [-1] * n
    dist[src] = 0
    q = deque([src])
    while q:
        u = q.popleft()
        for v in g[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                if v == dst:
                    return dist[v]
                q.append(v)
    return -1`
  },
  {
    number: 37,
    title: 'Microservice Deployment Topological Order',
    fnName: 'serviceDeployOrder',
    difficulty: 'Medium',
    description: 'Given <code>n</code> microservices <code>0..n-1</code> and dependency pairs <code>deps</code> where <code>[svc, req]</code> means <code>req</code> must deploy before <code>svc</code>, return the lexicographically smallest valid deployment order (always picking the smallest available service ID), or <code>[]</code> if a dependency cycle exists.',
    constraints: ['1 <= n <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, deps = [[1, 0], [2, 0], [3, 1], [3, 2]]', output: '[0, 1, 2, 3]' },
      { title: 'Test Case 2', input: 'n = 2, deps = [[0, 1], [1, 0]]', output: '[]' },
      { title: 'Test Case 3', input: 'n = 3, deps = [[0, 2]]', output: '[1, 2, 0]' },
      { title: 'Test Case 4', input: 'n = 3, deps = []', output: '[0, 1, 2]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] serviceDeployOrder(int n, int[][] deps) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] d : deps) {
            g.get(d[1]).add(d[0]);
            indeg[d[0]]++;
        }
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) pq.add(i);
        int[] order = new int[n];
        int idx = 0;
        while (!pq.isEmpty()) {
            int u = pq.poll();
            order[idx++] = u;
            for (int v : g.get(u)) {
                if (--indeg[v] == 0) pq.add(v);
            }
        }
        return idx == n ? order : new int[0];
    }
}`,
    pythonSolution: `import heapq
def serviceDeployOrder(n, deps):
    g = [[] for _ in range(n)]
    indeg = [0] * n
    for svc, req in deps:
        g[req].append(svc)
        indeg[svc] += 1
    pq = [i for i in range(n) if indeg[i] == 0]
    heapq.heapify(pq)
    order = []
    while pq:
        u = heapq.heappop(pq)
        order.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                heapq.heappush(pq, v)
    return order if len(order) == n else []`
  },
  {
    number: 38,
    title: 'Weighted Courier Latency Routing',
    fnName: 'minDeliveryLatency',
    difficulty: 'Medium',
    description: 'Given <code>n</code> logistics nodes <code>0..n-1</code> and directed weighted routes <code>routes</code> <code>[u, v, minutes]</code> (non-negative minutes), return the minimum travel time from <code>src</code> to <code>dst</code> using Dijkstra, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 5 * 10^4', '0 <= minutes <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, routes = [[0, 1, 5], [0, 2, 1], [2, 1, 2], [1, 3, 3]], src = 0, dst = 3', output: '6' },
      { title: 'Test Case 2', input: 'n = 3, routes = [[0, 1, 4]], src = 0, dst = 2', output: '-1' },
      { title: 'Test Case 3', input: 'n = 2, routes = [[0, 1, 10]], src = 0, dst = 0', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, routes = [[0, 1, 2], [1, 2, 3], [0, 2, 10]], src = 0, dst = 2', output: '5' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long minDeliveryLatency(int n, int[][] routes, int src, int dst) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] r : routes) g.get(r[0]).add(new int[]{r[1], r[2]});
        long[] dist = new long[n];
        Arrays.fill(dist, Long.MAX_VALUE);
        dist[src] = 0;
        PriorityQueue<long[]> pq = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        pq.add(new long[]{0, src});
        while (!pq.isEmpty()) {
            long[] top = pq.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;
            if (u == dst) return d;
            for (int[] e : g.get(u)) {
                long nd = d + e[1];
                if (nd < dist[e[0]]) {
                    dist[e[0]] = nd;
                    pq.add(new long[]{nd, e[0]});
                }
            }
        }
        return -1;
    }
}`,
    pythonSolution: `import heapq
def minDeliveryLatency(n, routes, src, dst):
    g = [[] for _ in range(n)]
    for u, v, w in routes:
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
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(pq, (nd, v))
    return -1`
  },
  {
    number: 39,
    title: 'Catalog Trie Prefix Counter',
    fnName: 'countPrefixMatches',
    difficulty: 'Medium',
    description: 'Given a catalog list of product keywords <code>words</code> and prefix queries <code>prefixes</code>, build a Trie and return for each prefix the number of catalog words that start with that prefix.',
    constraints: ['1 <= words.length, prefixes.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'words = ["shoe", "shirt", "shorts", "bag"], prefixes = ["sh", "sho", "b", "x"]', output: '[3, 2, 1, 0]' },
      { title: 'Test Case 2', input: 'words = ["ap", "app", "apple"], prefixes = ["app", "a"]', output: '[2, 3]' },
      { title: 'Test Case 3', input: 'words = ["tv"], prefixes = ["t", "tv", "tvs"]', output: '[1, 1, 0]' },
      { title: 'Test Case 4', input: 'words = ["cart", "cart"], prefixes = ["car"]', output: '[2]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static class Node {
        Node[] ch = new Node[26];
        int cnt = 0;
    }
    public static int[] countPrefixMatches(String[] words, String[] prefixes) {
        Node root = new Node();
        for (String w : words) {
            Node cur = root;
            for (int i = 0; i < w.length(); i++) {
                int idx = w.charAt(i) - 'a';
                if (cur.ch[idx] == null) cur.ch[idx] = new Node();
                cur = cur.ch[idx];
                cur.cnt++;
            }
        }
        int[] ans = new int[prefixes.length];
        for (int i = 0; i < prefixes.length; i++) {
            Node cur = root;
            String p = prefixes[i];
            for (int j = 0; j < p.length() && cur != null; j++) {
                cur = cur.ch[p.charAt(j) - 'a'];
            }
            ans[i] = cur == null ? 0 : cur.cnt;
        }
        return ans;
    }
}`,
    pythonSolution: `def countPrefixMatches(words, prefixes):
    root = {}
    for w in words:
        cur = root
        for ch in w:
            nxt = cur.get(ch)
            if nxt is None:
                nxt = {'#': 0}
                cur[ch] = nxt
            nxt['#'] += 1
            cur = nxt
    ans = []
    for p in prefixes:
        cur = root
        ok = True
        for ch in p:
            if ch not in cur:
                ok = False
                break
            cur = cur[ch]
        ans.append(cur['#'] if ok else 0)
    return ans`
  },
  {
    number: 40,
    title: 'Connected Storefront Clusters',
    fnName: 'countRegionClusters',
    difficulty: 'Medium',
    description: 'Given <code>n</code> regional retail stores <code>0..n-1</code> and bidirectional inventory-sharing links <code>links</code> <code>[u, v]</code>, return the total number of connected store clusters using Disjoint Set Union.',
    constraints: ['1 <= n <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, links = [[0, 1], [1, 2], [3, 4]]', output: '2' },
      { title: 'Test Case 2', input: 'n = 4, links = [[0, 1], [1, 2], [2, 3], [3, 0]]', output: '1' },
      { title: 'Test Case 3', input: 'n = 4, links = []', output: '4' },
      { title: 'Test Case 4', input: 'n = 1, links = []', output: '1' }
    ],
    javaSolution: `public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) {
            p[x] = p[p[x]];
            x = p[x];
        }
        return x;
    }
    public static int countRegionClusters(int n, int[][] links) {
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        int comp = n;
        for (int[] e : links) {
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a != b) {
                p[a] = b;
                comp--;
            }
        }
        return comp;
    }
}`,
    pythonSolution: `def countRegionClusters(n, links):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    comp = n
    for u, v in links:
        a, b = find(u), find(v)
        if a != b:
            p[a] = b
            comp -= 1
    return comp`
  },
  {
    number: 41,
    title: 'Category Taxonomy Depth Revenue Sum',
    fnName: 'categoryLevelTotals',
    difficulty: 'Medium',
    description: 'A retail category hierarchy is serialized as a level-order binary tree array <code>nodes</code> (where <code>null</code> denotes an absent child). Return a list containing the sum of non-null node values at each depth level from root downward.',
    constraints: ['1 <= nodes.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nodes = [10, 20, 30, 5, null, 15, 25]', output: '[10, 50, 45]' },
      { title: 'Test Case 2', input: 'nodes = [100]', output: '[100]' },
      { title: 'Test Case 3', input: 'nodes = [1, 2, null, 3]', output: '[1, 2, 3]' },
      { title: 'Test Case 4', input: 'nodes = [5, 10, 20, null, null, 4, 6]', output: '[5, 30, 10]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Long> categoryLevelTotals(Integer[] nodes) {
        List<Long> res = new ArrayList<>();
        if (nodes.length == 0 || nodes[0] == null) return res;
        Deque<Integer> q = new ArrayDeque<>();
        q.add(0);
        while (!q.isEmpty()) {
            int sz = q.size();
            long levelSum = 0;
            for (int i = 0; i < sz; i++) {
                int idx = q.poll();
                levelSum += nodes[idx];
                int l = 2 * idx + 1, r = 2 * idx + 2;
                if (l < nodes.length && nodes[l] != null) q.add(l);
                if (r < nodes.length && nodes[r] != null) q.add(r);
            }
            res.add(levelSum);
        }
        return res;
    }
}`,
    pythonSolution: `from collections import deque
def categoryLevelTotals(nodes):
    if not nodes or nodes[0] is None:
        return []
    res = []
    q = deque([0])
    while q:
        s = 0
        for _ in range(len(q)):
            idx = q.popleft()
            s += nodes[idx]
            l, r = 2 * idx + 1, 2 * idx + 2
            if l < len(nodes) and nodes[l] is not None:
                q.append(l)
            if r < len(nodes) and nodes[r] is not None:
                q.append(r)
        res.append(s)
    return res`
  },
  {
    number: 42,
    title: 'Lowest Common Category Ancestor',
    fnName: 'findCommonCategory',
    difficulty: 'Medium',
    description: 'Given a binary category tree in level-order array representation <code>nodes</code> (distinct integer IDs, <code>null</code> for missing slots) and two existing category IDs <code>p</code> and <code>q</code>, return the value of their lowest common ancestor.',
    constraints: ['1 <= nodes.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nodes = [1, 2, 3, 4, 5, 6, 7], p = 4, q = 5', output: '2' },
      { title: 'Test Case 2', input: 'nodes = [1, 2, 3, 4, null, 6, 7], p = 4, q = 7', output: '1' },
      { title: 'Test Case 3', input: 'nodes = [10, 20, 30, 40], p = 20, q = 40', output: '20' },
      { title: 'Test Case 4', input: 'nodes = [5, null, 8, null, null, null, 9], p = 8, q = 9', output: '8' }
    ],
    javaSolution: `public class Solution {
    private static int dfs(Integer[] nodes, int idx, int p, int q) {
        if (idx >= nodes.length || nodes[idx] == null) return -1;
        int val = nodes[idx];
        if (val == p || val == q) return val;
        int l = dfs(nodes, 2 * idx + 1, p, q);
        int r = dfs(nodes, 2 * idx + 2, p, q);
        if (l != -1 && r != -1) return val;
        return l != -1 ? l : r;
    }
    public static int findCommonCategory(Integer[] nodes, int p, int q) {
        return dfs(nodes, 0, p, q);
    }
}`,
    pythonSolution: `def findCommonCategory(nodes, p, q):
    def dfs(idx):
        if idx >= len(nodes) or nodes[idx] is None:
            return None
        val = nodes[idx]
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
    number: 43,
    title: 'Promotional Gift Basket Knapsack',
    fnName: 'maxPromotionValue',
    difficulty: 'Medium',
    description: 'Given candidate items with costs <code>costs</code>, promotional values <code>values</code>, and total marketing budget <code>cap</code>, choose at most one of each item so total cost is at most <code>cap</code> and total value is maximized.',
    constraints: ['1 <= costs.length == values.length <= 200', '0 <= cap <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'costs = [2, 3, 4, 5], values = [3, 4, 5, 6], cap = 5', output: '7' },
      { title: 'Test Case 2', input: 'costs = [4, 5, 1], values = [10, 20, 15], cap = 6', output: '35' },
      { title: 'Test Case 3', input: 'costs = [10, 20], values = [100, 200], cap = 5', output: '0' },
      { title: 'Test Case 4', input: 'costs = [3], values = [12], cap = 3', output: '12' }
    ],
    javaSolution: `public class Solution {
    public static int maxPromotionValue(int[] costs, int[] values, int cap) {
        int[] dp = new int[cap + 1];
        for (int i = 0; i < costs.length; i++) {
            int c = costs[i], v = values[i];
            for (int w = cap; w >= c; w--) {
                dp[w] = Math.max(dp[w], dp[w - c] + v);
            }
        }
        return dp[cap];
    }
}`,
    pythonSolution: `def maxPromotionValue(costs, values, cap):
    dp = [0] * (cap + 1)
    for c, v in zip(costs, values):
        for w in range(cap, c - 1, -1):
            if dp[w - c] + v > dp[w]:
                dp[w] = dp[w - c] + v
    return dp[cap]`
  },
  {
    number: 44,
    title: 'Minimum Gift Vouchers for Exact Amount',
    fnName: 'minVouchersForTotal',
    difficulty: 'Medium',
    description: 'Given unlimited gift voucher denominations <code>vouchers</code> and a target cart payable <code>amount</code>, return the fewest vouchers needed to sum exactly to <code>amount</code>, or <code>-1</code> if impossible.',
    constraints: ['1 <= vouchers.length <= 20', '0 <= amount <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'vouchers = [1, 2, 5], amount = 11', output: '3' },
      { title: 'Test Case 2', input: 'vouchers = [2, 4], amount = 7', output: '-1' },
      { title: 'Test Case 3', input: 'vouchers = [1, 5, 10], amount = 0', output: '0' },
      { title: 'Test Case 4', input: 'vouchers = [3, 7], amount = 17', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minVouchersForTotal(int[] vouchers, int amount) {
        int inf = amount + 1;
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, inf);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int v : vouchers) {
                if (v <= a && dp[a - v] + 1 < dp[a]) {
                    dp[a] = dp[a - v] + 1;
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
    pythonSolution: `def minVouchersForTotal(vouchers, amount):
    inf = amount + 1
    dp = [inf] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for v in vouchers:
            if v <= a and dp[a - v] + 1 < dp[a]:
                dp[a] = dp[a - v] + 1
    return -1 if dp[amount] > amount else dp[amount]`
  },
  {
    number: 45,
    title: 'Search Query Fuzzy Edit Distance',
    fnName: 'minQueryEditDistance',
    difficulty: 'Hard',
    description: 'Given a misspelled customer search term <code>src</code> and a canonical catalog term <code>dst</code>, return the minimum number of single-character insertions, deletions, or replacements needed to transform <code>src</code> into <code>dst</code>.',
    constraints: ['0 <= src.length, dst.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'src = "sneaker", dst = "sneakers"', output: '1' },
      { title: 'Test Case 2', input: 'src = "jacket", dst = "jackets"', output: '1' },
      { title: 'Test Case 3', input: 'src = "intention", dst = "execution"', output: '5' },
      { title: 'Test Case 4', input: 'src = "", dst = "bag"', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int minQueryEditDistance(String src, String dst) {
        int m = src.length(), n = dst.length();
        int[] dp = new int[n + 1];
        for (int j = 0; j <= n; j++) dp[j] = j;
        for (int i = 1; i <= m; i++) {
            int prev = dp[0];
            dp[0] = i;
            for (int j = 1; j <= n; j++) {
                int tmp = dp[j];
                if (src.charAt(i - 1) == dst.charAt(j - 1)) dp[j] = prev;
                else dp[j] = 1 + Math.min(prev, Math.min(dp[j], dp[j - 1]));
                prev = tmp;
            }
        }
        return dp[n];
    }
}`,
    pythonSolution: `def minQueryEditDistance(src, dst):
    m, n = len(src), len(dst)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        prev = dp[0]
        dp[0] = i
        for j in range(1, n + 1):
            tmp = dp[j]
            if src[i - 1] == dst[j - 1]:
                dp[j] = prev
            else:
                dp[j] = 1 + min(prev, dp[j], dp[j - 1])
            prev = tmp
    return dp[n]`
  },
  {
    number: 46,
    title: 'Minimum Warehouse Fiber Backbone Cost',
    fnName: 'minNetworkConnectCost',
    difficulty: 'Hard',
    description: 'Given <code>n</code> fulfillment hubs <code>0..n-1</code> and candidate bidirectional fiber links <code>links</code> <code>[u, v, cost]</code>, return the minimum total cost to connect all hubs into one network (MST), or <code>-1</code> if impossible.',
    constraints: ['1 <= n <= 2 * 10^4', '0 <= links.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, links = [[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]]', output: '19' },
      { title: 'Test Case 2', input: 'n = 3, links = [[0, 1, 5]]', output: '-1' },
      { title: 'Test Case 3', input: 'n = 1, links = []', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, links = [[0, 1, 1], [1, 2, 2], [0, 2, 3]]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) {
            p[x] = p[p[x]];
            x = p[x];
        }
        return x;
    }
    public static long minNetworkConnectCost(int n, int[][] links) {
        if (n <= 1) return 0;
        Arrays.sort(links, Comparator.comparingInt(a -> a[2]));
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        long total = 0;
        int used = 0;
        for (int[] e : links) {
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
    pythonSolution: `def minNetworkConnectCost(n, links):
    if n <= 1:
        return 0
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    total = used = 0
    for u, v, c in sorted(links, key=lambda x: x[2]):
        a, b = find(u), find(v)
        if a != b:
            p[a] = b
            total += c
            used += 1
            if used == n - 1:
                return total
    return -1`
  },
  {
    number: 47,
    title: 'Non-Adjacent Loyalty Campaign Points',
    fnName: 'maxNonAdjacentPoints',
    difficulty: 'Medium',
    description: 'A shopper sees daily bonus campaign rewards <code>points</code>, but anti-abuse rules forbid claiming rewards on two consecutive days. Return the maximum total points claimable.',
    constraints: ['1 <= points.length <= 10^5', '0 <= points[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'points = [2, 7, 9, 3, 1]', output: '12' },
      { title: 'Test Case 2', input: 'points = [1, 2, 3, 1]', output: '4' },
      { title: 'Test Case 3', input: 'points = [50]', output: '50' },
      { title: 'Test Case 4', input: 'points = [4, 1, 1, 4]', output: '8' }
    ],
    javaSolution: `public class Solution {
    public static long maxNonAdjacentPoints(int[] points) {
        long take = 0, skip = 0;
        for (int p : points) {
            long nt = skip + p;
            skip = Math.max(skip, take);
            take = nt;
        }
        return Math.max(take, skip);
    }
}`,
    pythonSolution: `def maxNonAdjacentPoints(points):
    take = skip = 0
    for p in points:
        take, skip = skip + p, max(skip, take)
    return max(take, skip)`
  },
  {
    number: 48,
    title: 'Segmented Promo Token Validator',
    fnName: 'canSegmentPromo',
    difficulty: 'Medium',
    description: 'Given a composite promo token string <code>s</code> and a dictionary of allowed voucher segments <code>wordDict</code>, return <code>true</code> if <code>s</code> can be partitioned into one or more dictionary words (with reuse allowed), else <code>false</code>.',
    constraints: ['1 <= s.length <= 300', '1 <= wordDict.length <= 1000'],
    testCases: [
      { title: 'Test Case 1', input: 's = "sapientcart", wordDict = ["sapient", "cart"]', output: 'true' },
      { title: 'Test Case 2', input: 's = "vipbogo", wordDict = ["vip", "bo", "go"]', output: 'true' },
      { title: 'Test Case 3', input: 's = "catsandog", wordDict = ["cats", "dog", "sand", "and", "cat"]', output: 'false' },
      { title: 'Test Case 4', input: 's = "sale", wordDict = ["sa", "le", "x"]', output: 'true' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean canSegmentPromo(String s, String[] wordDict) {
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
    pythonSolution: `def canSegmentPromo(s, wordDict):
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
    title: 'Merge K Sorted Price Feeds',
    fnName: 'mergePriceFeeds',
    difficulty: 'Hard',
    description: 'Given <code>feeds</code>, a list of sorted integer price streams from <code>k</code> regional catalog microservices, merge them into a single sorted list using a min-heap.',
    constraints: ['0 <= feeds.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'feeds = [[1, 4, 5], [1, 3, 4], [2, 6]]', output: '[1, 1, 2, 3, 4, 4, 5, 6]' },
      { title: 'Test Case 2', input: 'feeds = [[], [10, 20]]', output: '[10, 20]' },
      { title: 'Test Case 3', input: 'feeds = []', output: '[]' },
      { title: 'Test Case 4', input: 'feeds = [[5], [1], [3]]', output: '[1, 3, 5]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> mergePriceFeeds(int[][] feeds) {
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        for (int i = 0; i < feeds.length; i++) {
            if (feeds[i].length > 0) pq.add(new int[]{feeds[i][0], i, 0});
        }
        List<Integer> res = new ArrayList<>();
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            res.add(cur[0]);
            int r = cur[1], c = cur[2] + 1;
            if (c < feeds[r].length) pq.add(new int[]{feeds[r][c], r, c});
        }
        return res;
    }
}`,
    pythonSolution: `import heapq
def mergePriceFeeds(feeds):
    pq = []
    for i, f in enumerate(feeds):
        if f:
            heapq.heappush(pq, (f[0], i, 0))
    res = []
    while pq:
        val, r, c = heapq.heappop(pq)
        res.append(val)
        if c + 1 < len(feeds[r]):
            heapq.heappush(pq, (feeds[r][c + 1], r, c + 1))
    return res`
  },
  {
    number: 50,
    title: 'API Gateway LRU Response Cache',
    fnName: 'simulateLruCache',
    difficulty: 'Hard',
    description: 'Simulate an LRU cache of capacity <code>cap</code> processing operations <code>ops</code>, where each operation is either <code>["PUT", key, value]</code> or <code>["GET", key]</code> (with integer keys/values). Return a list containing the return value of each <code>GET</code> (<code>-1</code> on cache miss).',
    constraints: ['1 <= cap <= 1000', '1 <= ops.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'cap = 2, ops = [["PUT", 1, 10], ["PUT", 2, 20], ["GET", 1], ["PUT", 3, 30], ["GET", 2], ["GET", 3]]', output: '[10, -1, 30]' },
      { title: 'Test Case 2', input: 'cap = 1, ops = [["PUT", 1, 5], ["PUT", 1, 8], ["GET", 1], ["PUT", 2, 9], ["GET", 1]]', output: '[8, -1]' },
      { title: 'Test Case 3', input: 'cap = 2, ops = [["GET", 4], ["PUT", 4, 40], ["GET", 4]]', output: '[-1, 40]' },
      { title: 'Test Case 4', input: 'cap = 2, ops = [["PUT", 1, 1], ["PUT", 2, 2], ["GET", 1], ["PUT", 3, 3], ["GET", 1], ["GET", 2]]', output: '[1, 1, -1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> simulateLruCache(int cap, Object[][] ops) {
        LinkedHashMap<Integer, Integer> cache = new LinkedHashMap<>(cap, 0.75f, true) {
            protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {
                return size() > cap;
            }
        };
        List<Integer> out = new ArrayList<>();
        for (Object[] op : ops) {
            String cmd = (String) op[0];
            int k = ((Number) op[1]).intValue();
            if ("PUT".equals(cmd)) {
                int v = ((Number) op[2]).intValue();
                cache.put(k, v);
            } else {
                out.add(cache.getOrDefault(k, -1));
            }
        }
        return out;
    }
}`,
    pythonSolution: `from collections import OrderedDict
def simulateLruCache(cap, ops):
    cache = OrderedDict()
    out = []
    for op in ops:
        if op[0] == "PUT":
            k, v = op[1], op[2]
            if k in cache:
                cache.move_to_end(k)
            cache[k] = v
            if len(cache) > cap:
                cache.popitem(last=False)
        else:
            k = op[1]
            if k not in cache:
                out.append(-1)
            else:
                cache.move_to_end(k)
                out.append(cache[k])
    return out`
  }
];
