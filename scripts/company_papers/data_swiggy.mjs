export const SWIGGY_QUESTIONS = [
  {
    number: 1,
    title: 'Nearest Dark Store Manhattan Dispatch',
    fnName: 'nearestDarkStore',
    difficulty: 'Easy',
    description: 'Swiggy Instamart operates dark stores at 2D coordinates <code>stores</code> <code>[[x, y], ...]</code>. Given customer location <code>[cx, cy]</code>, return the 0-based index of the store with the smallest Manhattan distance <code>|x - cx| + |y - cy|</code> (breaking ties by smallest index).',
    constraints: ['1 <= stores.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'stores = [[10, 10], [2, 4], [5, 1]], cx = 0, cy = 0', output: '1' },
      { title: 'Test Case 2', input: 'stores = [[1, 3], [2, 2]], cx = 0, cy = 0', output: '0' },
      { title: 'Test Case 3', input: 'stores = [[7, 8]], cx = 7, cy = 8', output: '0' },
      { title: 'Test Case 4', input: 'stores = [[5, 5], [1, 2], [3, 0]], cx = 2, cy = 1', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int nearestDarkStore(int[][] stores, int cx, int cy) {
        int bestIdx = 0;
        long bestDist = Long.MAX_VALUE;
        for (int i = 0; i < stores.length; i++) {
            long d = Math.abs((long) stores[i][0] - cx) + Math.abs((long) stores[i][1] - cy);
            if (d < bestDist) {
                bestDist = d;
                bestIdx = i;
            }
        }
        return bestIdx;
    }
}`,
    pythonSolution: `def nearestDarkStore(stores, cx, cy):
    return min(range(len(stores)), key=lambda i: abs(stores[i][0] - cx) + abs(stores[i][1] - cy))`
  },
  {
    number: 2,
    title: 'Kitchen Multi-Dish Prep Window',
    fnName: 'orderReadyTimes',
    difficulty: 'Easy',
    description: 'Each restaurant order in <code>orders</code> is a non-empty list of dish preparation times (prepared in parallel) plus a fixed <code>pack</code> minutes for packaging. Return an array containing total ready time <code>max(dishes) + pack</code> for each order.',
    constraints: ['1 <= orders.length <= 10^4', '1 <= orders[i].length <= 50'],
    testCases: [
      { title: 'Test Case 1', input: 'orders = [[12, 8, 15], [5, 10]], pack = 3', output: '[18, 13]' },
      { title: 'Test Case 2', input: 'orders = [[20]], pack = 0', output: '[20]' },
      { title: 'Test Case 3', input: 'orders = [[1, 2, 3], [4, 4]], pack = 5', output: '[8, 9]' },
      { title: 'Test Case 4', input: 'orders = [[7, 9, 2]], pack = 2', output: '[11]' }
    ],
    javaSolution: `public class Solution {
    public static int[] orderReadyTimes(int[][] orders, int pack) {
        int[] res = new int[orders.length];
        for (int i = 0; i < orders.length; i++) {
            int mx = 0;
            for (int t : orders[i]) mx = Math.max(mx, t);
            res[i] = mx + pack;
        }
        return res;
    }
}`,
    pythonSolution: `def orderReadyTimes(orders, pack):
    return [max(o) + pack for o in orders]`
  },
  {
    number: 3,
    title: 'Rider Shift Overtime Payout',
    fnName: 'computeShiftPay',
    difficulty: 'Easy',
    description: 'A Swiggy delivery partner completes <code>counts[i]</code> orders in hour <code>i</code>. They earn <code>base</code> rupees per delivery up to the first <code>quota</code> total deliveries across the shift, and <code>bonus</code> rupees per delivery beyond <code>quota</code>. Return total earnings.',
    constraints: ['1 <= counts.length <= 24', '0 <= quota <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'counts = [3, 4, 5], quota = 10, base = 30, bonus = 50', output: '400' },
      { title: 'Test Case 2', input: 'counts = [2, 2], quota = 10, base = 25, bonus = 60', output: '100' },
      { title: 'Test Case 3', input: 'counts = [6], quota = 0, base = 20, bonus = 40', output: '240' },
      { title: 'Test Case 4', input: 'counts = [0, 0], quota = 5, base = 30, bonus = 50', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static long computeShiftPay(int[] counts, long quota, long base, long bonus) {
        long total = 0;
        for (int c : counts) total += c;
        long regular = Math.min(total, quota);
        long extra = Math.max(0L, total - quota);
        return regular * base + extra * bonus;
    }
}`,
    pythonSolution: `def computeShiftPay(counts, quota, base, bonus):
    total = sum(counts)
    regular = min(total, quota)
    extra = max(0, total - quota)
    return regular * base + extra * bonus`
  },
  {
    number: 4,
    title: 'Instamart SKU Stockout Bitmask',
    fnName: 'countFulfillableOrders',
    difficulty: 'Easy',
    description: 'A dark store inventory is represented by a bitmask <code>inv</code> where bit <code>k</code> = <code>1</code> means SKU <code>k</code> is in stock. Given customer cart bitmasks <code>reqs</code>, count how many orders can be completely fulfilled (<code>(req &amp; inv) == req</code>).',
    constraints: ['1 <= reqs.length <= 10^5', '0 <= inv, reqs[i] < 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'inv = 13, reqs = [1, 5, 6, 8, 13]', output: '4' },
      { title: 'Test Case 2', input: 'inv = 0, reqs = [1, 2, 0]', output: '1' },
      { title: 'Test Case 3', input: 'inv = 15, reqs = [3, 7, 15]', output: '3' },
      { title: 'Test Case 4', input: 'inv = 2, reqs = [1, 4, 8]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int countFulfillableOrders(int inv, int[] reqs) {
        int ok = 0;
        for (int r : reqs) if ((r & inv) == r) ok++;
        return ok;
    }
}`,
    pythonSolution: `def countFulfillableOrders(inv, reqs):
    return sum(1 for r in reqs if (r & inv) == r)`
  },
  {
    number: 5,
    title: 'Delivery Route Prefix Waypoint Distances',
    fnName: 'segmentDistances',
    difficulty: 'Easy',
    description: 'A rider route has <code>n + 1</code> stops where <code>segs[k]</code> is the distance in meters from stop <code>k</code> to <code>k + 1</code>. Given queries <code>[i, j]</code> with <code>0 &lt;= i &lt;= j &lt;= n</code>, return total distance from stop <code>i</code> to stop <code>j</code> for each query.',
    constraints: ['1 <= segs.length <= 10^5', '1 <= queries.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'segs = [400, 600, 250, 750], queries = [[0, 2], [1, 4], [2, 2]]', output: '[1000, 1600, 0]' },
      { title: 'Test Case 2', input: 'segs = [100], queries = [[0, 1]]', output: '[100]' },
      { title: 'Test Case 3', input: 'segs = [50, 50, 50], queries = [[0, 3], [1, 2]]', output: '[150, 50]' },
      { title: 'Test Case 4', input: 'segs = [300, 200], queries = [[1, 1], [0, 2]]', output: '[0, 500]' }
    ],
    javaSolution: `public class Solution {
    public static long[] segmentDistances(int[] segs, int[][] queries) {
        long[] pref = new long[segs.length + 1];
        for (int i = 0; i < segs.length; i++) pref[i + 1] = pref[i] + segs[i];
        long[] ans = new long[queries.length];
        for (int q = 0; q < queries.length; q++) {
            ans[q] = pref[queries[q][1]] - pref[queries[q][0]];
        }
        return ans;
    }
}`,
    pythonSolution: `def segmentDistances(segs, queries):
    pref = [0]
    for s in segs:
        pref.append(pref[-1] + s)
    return [pref[j] - pref[i] for i, j in queries]`
  },
  {
    number: 6,
    title: 'First-Time Promo Coupon Enforcer',
    fnName: 'countValidCouponUses',
    difficulty: 'Easy',
    description: 'Each user in <code>customers</code> attempts to redeem coupon <code>coupons[i]</code>. A customer can redeem any specific coupon code at most once. Return the total number of valid redemptions.',
    constraints: ['1 <= customers.length == coupons.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'customers = [1, 2, 1, 1, 2], coupons = ["TRYNEW", "TRYNEW", "TRYNEW", "SWIGGY50", "TRYNEW"]', output: '3' },
      { title: 'Test Case 2', input: 'customers = [10, 10, 10], coupons = ["FLAT", "FLAT", "FLAT"]', output: '1' },
      { title: 'Test Case 3', input: 'customers = [1, 2, 3], coupons = ["A", "A", "A"]', output: '3' },
      { title: 'Test Case 4', input: 'customers = [5], coupons = ["VIP"]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countValidCouponUses(int[] customers, String[] coupons) {
        Set<String> seen = new HashSet<>();
        for (int i = 0; i < customers.length; i++) {
            seen.add(customers[i] + "#" + coupons[i]);
        }
        return seen.size();
    }
}`,
    pythonSolution: `def countValidCouponUses(customers, coupons):
    return len(set(zip(customers, coupons)))`
  },
  {
    number: 7,
    title: 'Hotspot Delivery Zone Frequency',
    fnName: 'mostFrequentZone',
    difficulty: 'Easy',
    description: 'Given integer delivery zone IDs <code>zones</code> for today’s orders, return the zone ID with the highest order count (breaking ties by smallest zone ID).',
    constraints: ['1 <= zones.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'zones = [560001, 560034, 560001, 560038, 560034, 560001]', output: '560001' },
      { title: 'Test Case 2', input: 'zones = [20, 10, 20, 10]', output: '10' },
      { title: 'Test Case 3', input: 'zones = [7]', output: '7' },
      { title: 'Test Case 4', input: 'zones = [3, 1, 2, 2]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int mostFrequentZone(int[] zones) {
        Map<Integer, Integer> cnt = new HashMap<>();
        for (int z : zones) cnt.put(z, cnt.getOrDefault(z, 0) + 1);
        int bestZ = zones[0], bestC = -1;
        for (Map.Entry<Integer, Integer> e : cnt.entrySet()) {
            int z = e.getKey(), c = e.getValue();
            if (c > bestC || (c == bestC && z < bestZ)) {
                bestC = c;
                bestZ = z;
            }
        }
        return bestZ;
    }
}`,
    pythonSolution: `from collections import Counter
def mostFrequentZone(zones):
    cnt = Counter(zones)
    return min(cnt, key=lambda z: (-cnt[z], z))`
  },
  {
    number: 8,
    title: 'Menu Search Slug Normalizer',
    fnName: 'normalizeDishTitle',
    difficulty: 'Easy',
    description: 'Normalize a restaurant dish title <code>s</code> into a URL slug: convert ASCII letters to lowercase, replace any maximal run of spaces, underscores (<code>_</code>), or hyphens (<code>-</code>) with a single hyphen <code>-</code>, and strip leading or trailing hyphens. Assume result is non-empty.',
    constraints: ['1 <= s.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 's = "  Paneer__Tikka  Masala--Bowl "', output: 'paneer-tikka-masala-bowl' },
      { title: 'Test Case 2', input: 's = "Biryani"', output: 'biryani' },
      { title: 'Test Case 3', input: 's = "---Masala_Dosa---"', output: 'masala-dosa' },
      { title: 'Test Case 4', input: 's = "Cold   Coffee 2"', output: 'cold-coffee-2' }
    ],
    javaSolution: `public class Solution {
    public static String normalizeDishTitle(String s) {
        StringBuilder sb = new StringBuilder();
        boolean inSep = true;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == ' ' || c == '_' || c == '-') {
                if (!inSep) { sb.append('-'); inSep = true; }
            } else {
                sb.append(Character.toLowerCase(c));
                inSep = false;
            }
        }
        if (sb.length() > 0 && sb.charAt(sb.length() - 1) == '-') {
            sb.deleteCharAt(sb.length() - 1);
        }
        return sb.toString();
    }
}`,
    pythonSolution: `import re
def normalizeDishTitle(s):
    return re.sub(r'[ _-]+', '-', s.lower()).strip('-')`
  },
  {
    number: 9,
    title: 'Rain Surge Delivery Fee Total',
    fnName: 'totalRainSurge',
    difficulty: 'Easy',
    description: 'Given delivery distances <code>distances</code> (km) and rain flags <code>isRaining</code> (<code>0</code> or <code>1</code>): normal deliveries cost <code>2 * d</code>, while rain-surge deliveries cost <code>15 + 3 * d</code>. Return total delivery fees.',
    constraints: ['1 <= distances.length == isRaining.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'distances = [4, 5, 2], isRaining = [0, 1, 1]', output: '59' },
      { title: 'Test Case 2', input: 'distances = [10], isRaining = [0]', output: '20' },
      { title: 'Test Case 3', input: 'distances = [0], isRaining = [1]', output: '15' },
      { title: 'Test Case 4', input: 'distances = [3, 3], isRaining = [1, 0]', output: '30' }
    ],
    javaSolution: `public class Solution {
    public static long totalRainSurge(int[] distances, int[] isRaining) {
        long total = 0;
        for (int i = 0; i < distances.length; i++) {
            total += isRaining[i] == 1 ? 15L + 3L * distances[i] : 2L * distances[i];
        }
        return total;
    }
}`,
    pythonSolution: `def totalRainSurge(distances, isRaining):
    return sum(15 + 3 * d if r else 2 * d for d, r in zip(distances, isRaining))`
  },
  {
    number: 10,
    title: 'Missing Rider Check-In Badge',
    fnName: 'findMissingRiderId',
    difficulty: 'Easy',
    description: 'Shift roster IDs are <code>0..n</code>. Given an array <code>ids</code> of length <code>n</code> containing distinct checked-in rider IDs with exactly one rider missing, return the missing rider ID.',
    constraints: ['1 <= ids.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ids = [3, 0, 1]', output: '2' },
      { title: 'Test Case 2', input: 'ids = [0, 1]', output: '2' },
      { title: 'Test Case 3', input: 'ids = [9, 6, 4, 2, 3, 5, 7, 0, 1]', output: '8' },
      { title: 'Test Case 4', input: 'ids = [1]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int findMissingRiderId(int[] ids) {
        int xor = ids.length;
        for (int i = 0; i < ids.length; i++) xor ^= i ^ ids[i];
        return xor;
    }
}`,
    pythonSolution: `def findMissingRiderId(ids):
    n = len(ids)
    return n * (n + 1) // 2 - sum(ids)`
  },
  {
    number: 11,
    title: 'Sequential Instamart Bag Packer',
    fnName: 'countDeliveryBags',
    difficulty: 'Easy',
    description: 'Pack grocery items of weights <code>weights</code> in order into insulated bags of capacity <code>cap</code> (every item weight <code>&lt;= cap</code>). When adding the next item would exceed <code>cap</code>, seal the current bag and start a new one. Return total bags used.',
    constraints: ['1 <= weights.length <= 10^5', '1 <= weights[i] <= cap <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'weights = [4, 5, 3, 6, 2], cap = 9', output: '3' },
      { title: 'Test Case 2', input: 'weights = [10, 10, 10], cap = 10', output: '3' },
      { title: 'Test Case 3', input: 'weights = [1, 2, 3, 4], cap = 10', output: '1' },
      { title: 'Test Case 4', input: 'weights = [5], cap = 5', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int countDeliveryBags(int[] weights, int cap) {
        int bags = 1, cur = 0;
        for (int w : weights) {
            if (cur + w > cap) {
                bags++;
                cur = w;
            } else {
                cur += w;
            }
        }
        return bags;
    }
}`,
    pythonSolution: `def countDeliveryBags(weights, cap):
    bags = 1
    cur = 0
    for w in weights:
        if cur + w > cap:
            bags += 1
            cur = w
        else:
            cur += w
    return bags`
  },
  {
    number: 12,
    title: 'Kitchen Combo Order Multiset Match',
    fnName: 'areSameComboItems',
    difficulty: 'Easy',
    description: 'Given two lists of integer dish SKU IDs <code>orderA</code> and <code>orderB</code>, return <code>true</code> if they contain the exact same multiset of SKUs (regardless of order), else <code>false</code>.',
    constraints: ['0 <= orderA.length, orderB.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'orderA = [101, 205, 101], orderB = [101, 101, 205]', output: 'true' },
      { title: 'Test Case 2', input: 'orderA = [1, 2, 2], orderB = [1, 1, 2]', output: 'false' },
      { title: 'Test Case 3', input: 'orderA = [5], orderB = [5]', output: 'true' },
      { title: 'Test Case 4', input: 'orderA = [1, 2], orderB = [1, 2, 3]', output: 'false' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean areSameComboItems(int[] orderA, int[] orderB) {
        if (orderA.length != orderB.length) return false;
        Map<Integer, Integer> cnt = new HashMap<>();
        for (int x : orderA) cnt.put(x, cnt.getOrDefault(x, 0) + 1);
        for (int x : orderB) {
            int c = cnt.getOrDefault(x, 0);
            if (c == 0) return false;
            cnt.put(x, c - 1);
        }
        return true;
    }
}`,
    pythonSolution: `from collections import Counter
def areSameComboItems(orderA, orderB):
    return Counter(orderA) == Counter(orderB)`
  },
  {
    number: 13,
    title: 'Dinner Rush Milestone Hour',
    fnName: 'firstHourReachingTarget',
    difficulty: 'Easy',
    description: 'Given hourly order counts <code>orders</code> and a shift milestone <code>target</code>, return the smallest 0-based hour index at which cumulative orders reach at least <code>target</code>, or <code>-1</code> if never reached.',
    constraints: ['1 <= orders.length <= 10^5', '0 <= orders[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'orders = [12, 18, 25, 40], target = 50', output: '2' },
      { title: 'Test Case 2', input: 'orders = [10, 10], target = 25', output: '-1' },
      { title: 'Test Case 3', input: 'orders = [100], target = 100', output: '0' },
      { title: 'Test Case 4', input: 'orders = [0, 5, 10], target = 0', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int firstHourReachingTarget(int[] orders, long target) {
        long cum = 0;
        for (int i = 0; i < orders.length; i++) {
            cum += orders[i];
            if (cum >= target) return i;
        }
        return -1;
    }
}`,
    pythonSolution: `def firstHourReachingTarget(orders, target):
    cum = 0
    for i, o in enumerate(orders):
        cum += o
        if cum >= target:
            return i
    return -1`
  },
  {
    number: 14,
    title: 'Rider Five-Star Streak Counter',
    fnName: 'longestFiveStarStreak',
    difficulty: 'Easy',
    description: 'Given chronological delivery star ratings <code>ratings</code> (integers 1..5), return the length of the longest contiguous streak of <code>5</code>-star ratings.',
    constraints: ['1 <= ratings.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ratings = [5, 5, 4, 5, 5, 5, 3]', output: '3' },
      { title: 'Test Case 2', input: 'ratings = [4, 3, 2, 1]', output: '0' },
      { title: 'Test Case 3', input: 'ratings = [5, 5, 5, 5]', output: '4' },
      { title: 'Test Case 4', input: 'ratings = [5]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int longestFiveStarStreak(int[] ratings) {
        int cur = 0, best = 0;
        for (int r : ratings) {
            if (r == 5) {
                cur++;
                best = Math.max(best, cur);
            } else {
                cur = 0;
            }
        }
        return best;
    }
}`,
    pythonSolution: `def longestFiveStarStreak(ratings):
    cur = best = 0
    for r in ratings:
        if r == 5:
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 0
    return best`
  },
  {
    number: 15,
    title: 'Reverse Pickup-Dropoff Route Segment',
    fnName: 'reverseRouteSegment',
    difficulty: 'Easy',
    description: 'Given a rider stop sequence <code>stops</code> and inclusive indices <code>l</code> and <code>r</code>, reverse the stops from index <code>l</code> to <code>r</code> in-place and return the updated route.',
    constraints: ['1 <= stops.length <= 10^5', '0 <= l <= r < stops.length'],
    testCases: [
      { title: 'Test Case 1', input: 'stops = [10, 20, 30, 40, 50], l = 1, r = 3', output: '[10, 40, 30, 20, 50]' },
      { title: 'Test Case 2', input: 'stops = [1, 2, 3], l = 0, r = 2', output: '[3, 2, 1]' },
      { title: 'Test Case 3', input: 'stops = [9, 8], l = 1, r = 1', output: '[9, 8]' },
      { title: 'Test Case 4', input: 'stops = [42], l = 0, r = 0', output: '[42]' }
    ],
    javaSolution: `public class Solution {
    public static int[] reverseRouteSegment(int[] stops, int l, int r) {
        int[] res = stops.clone();
        while (l < r) {
            int tmp = res[l];
            res[l++] = res[r];
            res[r--] = tmp;
        }
        return res;
    }
}`,
    pythonSolution: `def reverseRouteSegment(stops, l, r):
    res = stops[:]
    res[l:r+1] = res[l:r+1][::-1]
    return res`
  },
  {
    number: 16,
    title: 'Max Orders In Batching Window',
    fnName: 'maxBatchableOrders',
    difficulty: 'Medium',
    description: 'Given sorted food-ready timestamps <code>ready</code> (in seconds) and a rider waiting window <code>win</code>, return the maximum number of orders ready inside any closed interval <code>[t, t + win]</code>.',
    constraints: ['1 <= ready.length <= 10^5', '0 <= win <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'ready = [10, 15, 22, 24, 30, 60], win = 10', output: '3' },
      { title: 'Test Case 2', input: 'ready = [5, 5, 5], win = 0', output: '3' },
      { title: 'Test Case 3', input: 'ready = [1, 100, 200], win = 10', output: '1' },
      { title: 'Test Case 4', input: 'ready = [0, 3, 6, 9, 10], win = 6', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int maxBatchableOrders(int[] ready, int win) {
        int l = 0, best = 0;
        for (int r = 0; r < ready.length; r++) {
            while (ready[r] - ready[l] > win) l++;
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def maxBatchableOrders(ready, win):
    l = best = 0
    for r, t in enumerate(ready):
        while t - ready[l] > win:
            l += 1
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 17,
    title: 'Scooter Capacity Binary Search',
    fnName: 'minScooterLoad',
    difficulty: 'Medium',
    description: 'A rider must deliver parcels of weights <code>weights</code> in exact FIFO order within at most <code>trips</code> trips. Each trip carries a contiguous prefix of remaining parcels up to capacity <code>C</code>. Return the minimum feasible integer capacity <code>C</code>.',
    constraints: ['1 <= weights.length <= 10^5', '1 <= trips <= weights.length'],
    testCases: [
      { title: 'Test Case 1', input: 'weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], trips = 5', output: '15' },
      { title: 'Test Case 2', input: 'weights = [3, 2, 2, 4, 1, 4], trips = 3', output: '6' },
      { title: 'Test Case 3', input: 'weights = [10, 20, 30], trips = 3', output: '30' },
      { title: 'Test Case 4', input: 'weights = [5, 5, 5], trips = 1', output: '15' }
    ],
    javaSolution: `public class Solution {
    public static long minScooterLoad(int[] weights, int trips) {
        long lo = 0, hi = 0;
        for (int w : weights) {
            lo = Math.max(lo, w);
            hi += w;
        }
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            int need = 1;
            long cur = 0;
            for (int w : weights) {
                if (cur + w > mid) {
                    need++;
                    cur = w;
                } else {
                    cur += w;
                }
            }
            if (need <= trips) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minScooterLoad(weights, trips):
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        need, cur = 1, 0
        for w in weights:
            if cur + w > mid:
                need += 1
                cur = w
            else:
                cur += w
        if need <= trips:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 18,
    title: 'Kitchen Peak Active Burners',
    fnName: 'maxActiveBurners',
    difficulty: 'Medium',
    description: 'Given dish cooking intervals <code>slots</code> <code>[start, end)</code> (half-open), return the minimum number of stove burners needed so all dishes cook without delay.',
    constraints: ['1 <= slots.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'slots = [[0, 30], [5, 10], [15, 20]]', output: '2' },
      { title: 'Test Case 2', input: 'slots = [[7, 10], [2, 4]]', output: '1' },
      { title: 'Test Case 3', input: 'slots = [[1, 5], [2, 6], [3, 7], [4, 8]]', output: '4' },
      { title: 'Test Case 4', input: 'slots = [[1, 4], [4, 7]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxActiveBurners(int[][] slots) {
        int n = slots.length;
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) { s[i] = slots[i][0]; e[i] = slots[i][1]; }
        Arrays.sort(s); Arrays.sort(e);
        int i = 0, j = 0, cur = 0, best = 0;
        while (i < n) {
            if (s[i] < e[j]) { cur++; best = Math.max(best, cur); i++; }
            else { cur--; j++; }
        }
        return best;
    }
}`,
    pythonSolution: `def maxActiveBurners(slots):
    s = sorted(x[0] for x in slots)
    e = sorted(x[1] for x in slots)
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
    number: 19,
    title: 'Merge Rider Shift Availability',
    fnName: 'mergeRiderShifts',
    difficulty: 'Medium',
    description: 'Given a rider’s chosen availability blocks <code>shifts</code> <code>[start, end]</code>, merge all overlapping or adjacent touching blocks and return the sorted list.',
    constraints: ['1 <= shifts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'shifts = [[9, 11], [10, 14], [16, 18]]', output: '[[9, 14], [16, 18]]' },
      { title: 'Test Case 2', input: 'shifts = [[1, 3], [3, 6]]', output: '[[1, 6]]' },
      { title: 'Test Case 3', input: 'shifts = [[5, 8], [1, 2]]', output: '[[1, 2], [5, 8]]' },
      { title: 'Test Case 4', input: 'shifts = [[0, 24]]', output: '[[0, 24]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] mergeRiderShifts(int[][] shifts) {
        Arrays.sort(shifts, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> res = new ArrayList<>();
        for (int[] sh : shifts) {
            if (res.isEmpty() || res.get(res.size() - 1)[1] < sh[0]) {
                res.add(new int[]{sh[0], sh[1]});
            } else {
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], sh[1]);
            }
        }
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def mergeRiderShifts(shifts):
    res = []
    for s, e in sorted(shifts):
        if not res or res[-1][1] < s:
            res.append([s, e])
        else:
            res[-1][1] = max(res[-1][1], e)
    return res`
  },
  {
    number: 20,
    title: 'Next Faster Kitchen Prep Order',
    fnName: 'nextShorterPrepDistance',
    difficulty: 'Medium',
    description: 'Given estimated prep durations <code>times</code> for incoming orders, for each order <code>i</code> return the distance <code>j - i</code> to the next order with strictly shorter prep time (<code>times[j] &lt; times[i]</code>), or <code>0</code> if none exists.',
    constraints: ['1 <= times.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'times = [20, 25, 18, 15, 30, 10]', output: '[2, 1, 1, 2, 1, 0]' },
      { title: 'Test Case 2', input: 'times = [10, 20, 30]', output: '[0, 0, 0]' },
      { title: 'Test Case 3', input: 'times = [30, 20, 10]', output: '[1, 1, 0]' },
      { title: 'Test Case 4', input: 'times = [15, 15, 10]', output: '[2, 1, 0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] nextShorterPrepDistance(int[] times) {
        int n = times.length;
        int[] ans = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && times[st.peek()] > times[i]) {
                int j = st.pop();
                ans[j] = i - j;
            }
            st.push(i);
        }
        return ans;
    }
}`,
    pythonSolution: `def nextShorterPrepDistance(times):
    ans = [0] * len(times)
    st = []
    for i, t in enumerate(times):
        while st and times[st[-1]] > t:
            j = st.pop()
            ans[j] = i - j
        st.append(i)
    return ans`
  },
  {
    number: 21,
    title: 'Two-Order Bag Weight Under Cap',
    fnName: 'maxPairWeightWithinCap',
    difficulty: 'Medium',
    description: 'Given unsorted order weights <code>weights</code> and a scooter box capacity <code>cap</code>, find the maximum possible total weight of two distinct orders <code>weights[i] + weights[j] &lt;= cap</code>, or return <code>-1</code> if no pair fits.',
    constraints: ['1 <= weights.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'weights = [34, 23, 1, 24, 75, 33, 54, 8], cap = 60', output: '58' },
      { title: 'Test Case 2', input: 'weights = [10, 20, 30], cap = 15', output: '-1' },
      { title: 'Test Case 3', input: 'weights = [25, 25], cap = 50', output: '50' },
      { title: 'Test Case 4', input: 'weights = [100], cap = 200', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxPairWeightWithinCap(int[] weights, int cap) {
        Arrays.sort(weights);
        int l = 0, r = weights.length - 1, best = -1;
        while (l < r) {
            int s = weights[l] + weights[r];
            if (s <= cap) {
                best = Math.max(best, s);
                l++;
            } else {
                r--;
            }
        }
        return best;
    }
}`,
    pythonSolution: `def maxPairWeightWithinCap(weights, cap):
    w = sorted(weights)
    l, r = 0, len(w) - 1
    best = -1
    while l < r:
        s = w[l] + w[r]
        if s <= cap:
            best = max(best, s)
            l += 1
        else:
            r -= 1
    return best`
  },
  {
    number: 22,
    title: 'Longest Dish Run Within Prep Budget',
    fnName: 'longestPrepWindow',
    difficulty: 'Medium',
    description: 'Given positive dish prep times <code>times</code> and total chef time <code>budget</code>, return the maximum length of a contiguous subarray of dishes whose sum is at most <code>budget</code>.',
    constraints: ['1 <= times.length <= 10^5', '1 <= times[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'times = [4, 2, 1, 7, 8, 1, 2, 8, 1, 0], budget = 8', output: '3' },
      { title: 'Test Case 2', input: 'times = [10, 20, 30], budget = 5', output: '0' },
      { title: 'Test Case 3', input: 'times = [1, 2, 3, 4], budget = 10', output: '4' },
      { title: 'Test Case 4', input: 'times = [3, 1, 2, 1, 1, 1], budget = 5', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int longestPrepWindow(int[] times, long budget) {
        int l = 0, best = 0;
        long sum = 0;
        for (int r = 0; r < times.length; r++) {
            sum += times[r];
            while (sum > budget) sum -= times[l++];
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def longestPrepWindow(times, budget):
    l = s = best = 0
    for r, t in enumerate(times):
        s += t
        while s > budget:
            s -= times[l]
            l += 1
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 23,
    title: 'Diagonal Zone Dispatch Traversal',
    fnName: 'diagonalCityScan',
    difficulty: 'Medium',
    description: 'Given an <code>R x C</code> city sector grid <code>mat</code>, return all cell values grouped along anti-diagonals (increasing <code>r + c</code>) in zig-zag order: diagonal 0 goes up-right, diagonal 1 goes down-left, alternating.',
    constraints: ['1 <= R, C <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'mat = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[1, 2, 4, 7, 5, 3, 6, 8, 9]' },
      { title: 'Test Case 2', input: 'mat = [[1, 2], [3, 4]]', output: '[1, 2, 3, 4]' },
      { title: 'Test Case 3', input: 'mat = [[5]]', output: '[5]' },
      { title: 'Test Case 4', input: 'mat = [[1, 2, 3]]', output: '[1, 2, 3]' }
    ],
    javaSolution: `public class Solution {
    public static int[] diagonalCityScan(int[][] mat) {
        int R = mat.length, C = mat[0].length;
        int[] res = new int[R * C];
        int idx = 0, r = 0, c = 0;
        boolean up = true;
        while (idx < R * C) {
            res[idx++] = mat[r][c];
            if (up) {
                if (c == C - 1) { r++; up = false; }
                else if (r == 0) { c++; up = false; }
                else { r--; c++; }
            } else {
                if (r == R - 1) { c++; up = true; }
                else if (c == 0) { r++; up = true; }
                else { r++; c--; }
            }
        }
        return res;
    }
}`,
    pythonSolution: `def diagonalCityScan(mat):
    R, C = len(mat), len(mat[0])
    res = []
    for d in range(R + C - 1):
        diag = []
        r = 0 if d < C else d - C + 1
        c = d if d < C else C - 1
        while r < R and c >= 0:
            diag.append(mat[r][c])
            r += 1
            c -= 1
        if d % 2 == 0:
            diag.reverse()
        res.extend(diag)
    return res`
  },
  {
    number: 24,
    title: 'Dark Store Picker Speed Threshold',
    fnName: 'minPickerSpeed',
    difficulty: 'Medium',
    description: 'Given item counts per aisle <code>aisles</code> and a restock window of <code>hours</code>, a picker clears at most one aisle per hour at rate <code>k</code> items/hour (taking <code>ceil(a / k)</code> hours). Return minimum integer <code>k</code> to clear all aisles within <code>hours</code>.',
    constraints: ['1 <= aisles.length <= 10^5', 'aisles.length <= hours <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'aisles = [4, 9, 11, 17], hours = 8', output: '6' },
      { title: 'Test Case 2', input: 'aisles = [25, 10, 23, 4], hours = 4', output: '25' },
      { title: 'Test Case 3', input: 'aisles = [8, 8, 8], hours = 6', output: '4' },
      { title: 'Test Case 4', input: 'aisles = [1], hours = 1', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int minPickerSpeed(int[] aisles, int hours) {
        int lo = 1, hi = 1;
        for (int a : aisles) hi = Math.max(hi, a);
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            long need = 0;
            for (int a : aisles) need += (a + mid - 1L) / mid;
            if (need <= hours) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minPickerSpeed(aisles, hours):
    lo, hi = 1, max(aisles)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((a + mid - 1) // mid for a in aisles) <= hours:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 25,
    title: 'Minimum Insertions Valid Kitchen Batch Tags',
    fnName: 'minAddValidBatch',
    difficulty: 'Medium',
    description: 'Kitchen batch bracket logs consist of <code>(</code> (order opened) and <code>)</code> (order closed). Given string <code>s</code>, return the minimum number of parentheses that must be inserted anywhere to make <code>s</code> balanced.',
    constraints: ['1 <= s.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 's = "())"', output: '1' },
      { title: 'Test Case 2', input: 's = "((("', output: '3' },
      { title: 'Test Case 3', input: 's = "()"', output: '0' },
      { title: 'Test Case 4', input: 's = "()))(("', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int minAddValidBatch(String s) {
        int open = 0, add = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') open++;
            else if (open > 0) open--;
            else add++;
        }
        return open + add;
    }
}`,
    pythonSolution: `def minAddValidBatch(s):
    open_cnt = add = 0
    for c in s:
        if c == '(':
            open_cnt += 1
        elif open_cnt > 0:
            open_cnt -= 1
        else:
            add += 1
    return open_cnt + add`
  },
  {
    number: 26,
    title: 'Sliding Window Peak Delivery Delay',
    fnName: 'slidingMaxDelay',
    difficulty: 'Medium',
    description: 'Given order delivery delays <code>delays</code> and window size <code>k</code>, return an array containing the maximum delay in every contiguous subarray of size <code>k</code>.',
    constraints: ['1 <= k <= delays.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'delays = [1, 3, -1, -3, 5, 3, 6, 7], k = 3', output: '[3, 3, 5, 5, 6, 7]' },
      { title: 'Test Case 2', input: 'delays = [1], k = 1', output: '[1]' },
      { title: 'Test Case 3', input: 'delays = [9, 7, 5, 3], k = 2', output: '[9, 7, 5]' },
      { title: 'Test Case 4', input: 'delays = [4, 2, 8], k = 3', output: '[8]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] slidingMaxDelay(int[] delays, int k) {
        int n = delays.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && delays[dq.peekLast()] <= delays[i]) dq.pollLast();
            dq.addLast(i);
            if (i >= k - 1) res[i - k + 1] = delays[dq.peekFirst()];
        }
        return res;
    }
}`,
    pythonSolution: `from collections import deque
def slidingMaxDelay(delays, k):
    dq = deque()
    res = []
    for i, x in enumerate(delays):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and delays[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(delays[dq[0]])
    return res`
  },
  {
    number: 27,
    title: 'Dispatch Queue Multi-Key Sorter',
    fnName: 'sortDispatchQueue',
    difficulty: 'Medium',
    description: 'Each pending order in <code>orders</code> is <code>[id, priority, eta]</code>. Sort orders by <code>priority</code> descending, then <code>eta</code> ascending, then <code>id</code> ascending. Return the ordered list of <code>id</code>s.',
    constraints: ['1 <= orders.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'orders = [[101, 2, 15], [102, 3, 20], [103, 2, 10], [104, 2, 10]]', output: '[102, 103, 104, 101]' },
      { title: 'Test Case 2', input: 'orders = [[5, 1, 30]]', output: '[5]' },
      { title: 'Test Case 3', input: 'orders = [[9, 1, 5], [2, 1, 5], [7, 1, 5]]', output: '[2, 7, 9]' },
      { title: 'Test Case 4', input: 'orders = [[1, 5, 10], [2, 5, 8]]', output: '[2, 1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] sortDispatchQueue(int[][] orders) {
        Arrays.sort(orders, (a, b) -> {
            if (a[1] != b[1]) return Integer.compare(b[1], a[1]);
            if (a[2] != b[2]) return Integer.compare(a[2], b[2]);
            return Integer.compare(a[0], b[0]);
        });
        int[] res = new int[orders.length];
        for (int i = 0; i < orders.length; i++) res[i] = orders[i][0];
        return res;
    }
}`,
    pythonSolution: `def sortDispatchQueue(orders):
    return [o[0] for o in sorted(orders, key=lambda x: (-x[1], x[2], x[0]))]`
  },
  {
    number: 28,
    title: 'Greedy Two-Order Scooter Batching',
    fnName: 'minRidersTwoPerTrip',
    difficulty: 'Medium',
    description: 'Given order weights <code>weights</code> (each <code>&lt;= limit</code>) and scooter weight capacity <code>limit</code>, each rider can carry at most <code>2</code> orders whose combined weight is at most <code>limit</code>. Return the minimum number of riders required.',
    constraints: ['1 <= weights.length <= 10^5', '1 <= weights[i] <= limit <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'weights = [3, 2, 2, 1], limit = 3', output: '3' },
      { title: 'Test Case 2', input: 'weights = [3, 5, 3, 4], limit = 5', output: '4' },
      { title: 'Test Case 3', input: 'weights = [1, 2], limit = 3', output: '1' },
      { title: 'Test Case 4', input: 'weights = [5], limit = 5', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minRidersTwoPerTrip(int[] weights, int limit) {
        Arrays.sort(weights);
        int l = 0, r = weights.length - 1, riders = 0;
        while (l <= r) {
            if (l < r && weights[l] + weights[r] <= limit) l++;
            r--;
            riders++;
        }
        return riders;
    }
}`,
    pythonSolution: `def minRidersTwoPerTrip(weights, limit):
    w = sorted(weights)
    l, r = 0, len(w) - 1
    riders = 0
    while l <= r:
        if l < r and w[l] + w[r] <= limit:
            l += 1
        r -= 1
        riders += 1
    return riders`
  },
  {
    number: 29,
    title: 'Longest Unique Dish Sequence',
    fnName: 'longestUniqueDishSeq',
    difficulty: 'Medium',
    description: 'Given a sequence of ordered dish IDs <code>dishes</code>, return the maximum length of a contiguous subarray in which every dish ID is distinct.',
    constraints: ['1 <= dishes.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'dishes = [10, 20, 30, 20, 40, 50]', output: '4' },
      { title: 'Test Case 2', input: 'dishes = [7, 7, 7]', output: '1' },
      { title: 'Test Case 3', input: 'dishes = [1, 2, 3, 4]', output: '4' },
      { title: 'Test Case 4', input: 'dishes = [5, 1, 5, 2, 5]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestUniqueDishSeq(int[] dishes) {
        Map<Integer, Integer> last = new HashMap<>();
        int l = 0, best = 0;
        for (int r = 0; r < dishes.length; r++) {
            int d = dishes[r];
            if (last.containsKey(d) && last.get(d) >= l) l = last.get(d) + 1;
            last.put(d, r);
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def longestUniqueDishSeq(dishes):
    last = {}
    l = best = 0
    for r, d in enumerate(dishes):
        if d in last and last[d] >= l:
            l = last[d] + 1
        last[d] = r
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 30,
    title: 'Adjacent Swaps To Prioritize Swiggy One',
    fnName: 'minAdjacentSwapsVip',
    difficulty: 'Medium',
    description: 'Given a binary dispatch queue <code>vip</code> where <code>1</code> marks a Swiggy One priority order and <code>0</code> marks a standard order, return the minimum number of adjacent swaps needed to move all <code>1</code>s to the front of the queue.',
    constraints: ['1 <= vip.length <= 10^5', 'vip[i] in {0, 1}'],
    testCases: [
      { title: 'Test Case 1', input: 'vip = [0, 1, 0, 1, 0]', output: '3' },
      { title: 'Test Case 2', input: 'vip = [1, 1, 0, 0]', output: '0' },
      { title: 'Test Case 3', input: 'vip = [0, 0, 1]', output: '2' },
      { title: 'Test Case 4', input: 'vip = [0, 0, 0]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static long minAdjacentSwapsVip(int[] vip) {
        long zeros = 0, swaps = 0;
        for (int x : vip) {
            if (x == 0) zeros++;
            else swaps += zeros;
        }
        return swaps;
    }
}`,
    pythonSolution: `def minAdjacentSwapsVip(vip):
    zeros = swaps = 0
    for x in vip:
        if x == 0:
            zeros += 1
        else:
            swaps += zeros
    return swaps`
  },
  {
    number: 31,
    title: 'Instamart Fulfillment Grid Shortest Steps',
    fnName: 'minInstamartGridSteps',
    difficulty: 'Medium',
    description: 'In a dark-store layout <code>grid</code> (<code>0</code> = clear aisle, <code>1</code> = rack), a picker starts at <code>(0, 0)</code> and moves 4-directionally to reach <code>(R - 1, C - 1)</code>. Return the minimum number of steps, or <code>-1</code> if unreachable.',
    constraints: ['1 <= R, C <= 200'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[0, 0, 0], [1, 1, 0], [0, 0, 0]]', output: '4' },
      { title: 'Test Case 2', input: 'grid = [[0, 1], [1, 0]]', output: '-1' },
      { title: 'Test Case 3', input: 'grid = [[0]]', output: '0' },
      { title: 'Test Case 4', input: 'grid = [[0, 0], [0, 1]]', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minInstamartGridSteps(int[][] grid) {
        int R = grid.length, C = grid[0].length;
        if (grid[0][0] == 1 || grid[R - 1][C - 1] == 1) return -1;
        if (R == 1 && C == 1) return 0;
        boolean[][] vis = new boolean[R][C];
        Queue<int[]> q = new ArrayDeque<>();
        vis[0][0] = true;
        q.add(new int[]{0, 0, 0});
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int nr = cur[0] + d[0], nc = cur[1] + d[1];
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && !vis[nr][nc] && grid[nr][nc] == 0) {
                    if (nr == R - 1 && nc == C - 1) return cur[2] + 1;
                    vis[nr][nc] = true;
                    q.add(new int[]{nr, nc, cur[2] + 1});
                }
            }
        }
        return -1;
    }
}`,
    pythonSolution: `from collections import deque
def minInstamartGridSteps(grid):
    R, C = len(grid), len(grid[0])
    if grid[0][0] == 1 or grid[R - 1][C - 1] == 1:
        return -1
    if R == 1 and C == 1:
        return 0
    vis = {(0, 0)}
    q = deque([(0, 0, 0)])
    while q:
        r, c, d = q.popleft()
        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and (nr, nc) not in vis and grid[nr][nc] == 0:
                if nr == R - 1 and nc == C - 1:
                    return d + 1
                vis.add((nr, nc))
                q.append((nr, nc, d + 1))
    return -1`
  },
  {
    number: 32,
    title: 'Subarray Sums Divisible By Batch Size',
    fnName: 'countDivisibleOrderSubarrays',
    difficulty: 'Medium',
    description: 'Given signed order batch values <code>orders</code> and positive integer <code>k</code>, return the number of contiguous subarrays whose sum is divisible by <code>k</code>.',
    constraints: ['1 <= orders.length <= 10^5', '1 <= k <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'orders = [4, 5, 0, -2, -3, 1], k = 5', output: '7' },
      { title: 'Test Case 2', input: 'orders = [5], k = 9', output: '0' },
      { title: 'Test Case 3', input: 'orders = [3, 3, 3], k = 3', output: '6' },
      { title: 'Test Case 4', input: 'orders = [-2, 2], k = 4', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static long countDivisibleOrderSubarrays(int[] orders, int k) {
        int[] modCnt = new int[k];
        modCnt[0] = 1;
        long ans = 0;
        int pref = 0;
        for (int x : orders) {
            pref = ((pref + x) % k + k) % k;
            ans += modCnt[pref];
            modCnt[pref]++;
        }
        return ans;
    }
}`,
    pythonSolution: `def countDivisibleOrderSubarrays(orders, k):
    cnt = [0] * k
    cnt[0] = 1
    pref = ans = 0
    for x in orders:
        pref = (pref + x) % k
        ans += cnt[pref]
        cnt[pref] += 1
    return ans`
  },
  {
    number: 33,
    title: 'Search 2D Sorted Zone Matrix',
    fnName: 'existsInZoneMatrix',
    difficulty: 'Medium',
    description: 'Given an <code>R x C</code> matrix <code>grid</code> where every row is sorted left-to-right and every column is sorted top-to-bottom, return <code>true</code> if <code>target</code> exists in <code>grid</code>, else <code>false</code>.',
    constraints: ['1 <= R, C <= 300'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], target = 5', output: 'true' },
      { title: 'Test Case 2', input: 'grid = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], target = 13', output: 'false' },
      { title: 'Test Case 3', input: 'grid = [[10]], target = 10', output: 'true' },
      { title: 'Test Case 4', input: 'grid = [[1, 3], [2, 4]], target = 0', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean existsInZoneMatrix(int[][] grid, int target) {
        int r = 0, c = grid[0].length - 1;
        while (r < grid.length && c >= 0) {
            if (grid[r][c] == target) return true;
            if (grid[r][c] > target) c--;
            else r++;
        }
        return false;
    }
}`,
    pythonSolution: `def existsInZoneMatrix(grid, target):
    r, c = 0, len(grid[0]) - 1
    while r < len(grid) and c >= 0:
        if grid[r][c] == target:
            return True
        if grid[r][c] > target:
            c -= 1
        else:
            r += 1
    return False`
  },
  {
    number: 34,
    title: 'Opposing Lane Rider Crossings',
    fnName: 'remainingMovingRiders',
    difficulty: 'Medium',
    description: 'Riders along a one-way corridor are given by non-zero integers <code>riders</code>: positive moves East, negative moves West, and absolute value is priority weight. When an East rider meets a West rider, the smaller-weight one yields (drops out); if equal, both drop out. Return surviving riders in order.',
    constraints: ['1 <= riders.length <= 10^5', 'riders[i] != 0'],
    testCases: [
      { title: 'Test Case 1', input: 'riders = [5, 10, -5]', output: '[5, 10]' },
      { title: 'Test Case 2', input: 'riders = [8, -8]', output: '[]' },
      { title: 'Test Case 3', input: 'riders = [10, 2, -5]', output: '[10]' },
      { title: 'Test Case 4', input: 'riders = [-2, -1, 1, 2]', output: '[-2, -1, 1, 2]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] remainingMovingRiders(int[] riders) {
        Deque<Integer> st = new ArrayDeque<>();
        for (int r : riders) {
            boolean alive = true;
            while (alive && r < 0 && !st.isEmpty() && st.peekLast() > 0) {
                int top = st.peekLast();
                if (top < -r) st.pollLast();
                else if (top == -r) { st.pollLast(); alive = false; }
                else alive = false;
            }
            if (alive) st.addLast(r);
        }
        int[] res = new int[st.size()];
        int i = 0;
        for (int x : st) res[i++] = x;
        return res;
    }
}`,
    pythonSolution: `def remainingMovingRiders(riders):
    st = []
    for r in riders:
        alive = True
        while alive and r < 0 and st and st[-1] > 0:
            if st[-1] < -r:
                st.pop()
            elif st[-1] == -r:
                st.pop()
                alive = False
            else:
                alive = False
        if alive:
            st.append(r)
    return st`
  },
  {
    number: 35,
    title: 'Minimum Time For Total Deliveries',
    fnName: 'minTimeTotalDeliveries',
    difficulty: 'Medium',
    description: 'Given an array <code>times</code> where rider <code>i</code> completes 1 delivery every <code>times[i]</code> minutes (operating concurrently), return the minimum minutes needed for all riders combined to complete at least <code>totalTrips</code> deliveries.',
    constraints: ['1 <= times.length <= 10^5', '1 <= times[i] <= 10^6', '1 <= totalTrips <= 10^7'],
    testCases: [
      { title: 'Test Case 1', input: 'times = [1, 2, 3], totalTrips = 5', output: '3' },
      { title: 'Test Case 2', input: 'times = [2], totalTrips = 1', output: '2' },
      { title: 'Test Case 3', input: 'times = [5, 10, 10], totalTrips = 9', output: '25' },
      { title: 'Test Case 4', input: 'times = [3, 3, 3], totalTrips = 6', output: '6' }
    ],
    javaSolution: `public class Solution {
    public static long minTimeTotalDeliveries(int[] times, long totalTrips) {
        long minT = times[0];
        for (int t : times) minT = Math.min(minT, t);
        long lo = 1, hi = minT * totalTrips;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            long done = 0;
            for (int t : times) {
                done += mid / t;
                if (done >= totalTrips) break;
            }
            if (done >= totalTrips) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minTimeTotalDeliveries(times, totalTrips):
    lo, hi = 1, min(times) * totalTrips
    while lo < hi:
        mid = (lo + hi) // 2
        if sum(mid // t for t in times) >= totalTrips:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 36,
    title: 'City Road Dijkstra Shortest Delivery',
    fnName: 'shortestDeliveryTime',
    difficulty: 'Medium',
    description: 'Given <code>n</code> city junctions (<code>0..n-1</code>) and undirected weighted roads <code>roads</code> <code>[u, v, mins]</code>, return the shortest travel time from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 1000', '0 <= roads.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, roads = [[0, 1, 5], [1, 3, 10], [0, 2, 3], [2, 3, 4]], src = 0, dst = 3', output: '7' },
      { title: 'Test Case 2', input: 'n = 3, roads = [[0, 1, 8]], src = 0, dst = 2', output: '-1' },
      { title: 'Test Case 3', input: 'n = 2, roads = [[0, 1, 12]], src = 1, dst = 0', output: '12' },
      { title: 'Test Case 4', input: 'n = 3, roads = [], src = 2, dst = 2', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long shortestDeliveryTime(int n, int[][] roads, int src, int dst) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] r : roads) {
            g.get(r[0]).add(new int[]{r[1], r[2]});
            g.get(r[1]).add(new int[]{r[0], r[2]});
        }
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
def shortestDeliveryTime(n, roads, src, dst):
    g = [[] for _ in range(n)]
    for u, v, w in roads:
        g[u].append((v, w))
        g[v].append((u, w))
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
    title: 'Multi-Source Rider Pickup Spread',
    fnName: 'minutesAllOrdersPicked',
    difficulty: 'Medium',
    description: 'In a sector <code>grid</code>: <code>0</code> = empty block, <code>1</code> = waiting order, <code>2</code> = active rider hub. Each minute, riders simultaneously expand 4-directionally to pick up adjacent waiting orders (<code>1</code> becomes <code>2</code>). Return minutes until all waiting orders are reached, or <code>-1</code> if any remain.',
    constraints: ['1 <= R, C <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[2, 1, 1], [1, 1, 0], [0, 1, 1]]', output: '4' },
      { title: 'Test Case 2', input: 'grid = [[2, 1, 1], [0, 1, 1], [1, 0, 1]]', output: '-1' },
      { title: 'Test Case 3', input: 'grid = [[0, 2]]', output: '0' },
      { title: 'Test Case 4', input: 'grid = [[1]]', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minutesAllOrdersPicked(int[][] grid) {
        int R = grid.length, C = grid[0].length, waiting = 0;
        Queue<int[]> q = new ArrayDeque<>();
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                if (grid[r][c] == 2) q.add(new int[]{r, c});
                else if (grid[r][c] == 1) waiting++;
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
                    if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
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
def minutesAllOrdersPicked(grid):
    R, C = len(grid), len(grid[0])
    g = [row[:] for row in grid]
    q = deque()
    waiting = 0
    for r in range(R):
        for c in range(C):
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
            for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                    g[nr][nc] = 2
                    waiting -= 1
                    q.append((nr, nc))
    return mins if waiting == 0 else -1`
  },
  {
    number: 38,
    title: 'Multi-Stop Route Feasibility Check',
    fnName: 'canCompleteAllStops',
    difficulty: 'Medium',
    description: 'Given <code>n</code> route waypoints (<code>0..n-1</code>) and directed precedence constraints <code>prereqs</code> <code>[after, before]</code> (meaning <code>before</code> must be visited before <code>after</code>), return <code>true</code> if a valid visit order exists.',
    constraints: ['1 <= n <= 2000', '0 <= prereqs.length <= 5000'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 2, prereqs = [[1, 0]]', output: 'true' },
      { title: 'Test Case 2', input: 'n = 2, prereqs = [[1, 0], [0, 1]]', output: 'false' },
      { title: 'Test Case 3', input: 'n = 4, prereqs = [[1, 0], [2, 1], [3, 2]]', output: 'true' },
      { title: 'Test Case 4', input: 'n = 3, prereqs = []', output: 'true' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean canCompleteAllStops(int n, int[][] prereqs) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[] ind = new int[n];
        for (int[] p : prereqs) {
            g.get(p[1]).add(p[0]);
            ind[p[0]]++;
        }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (ind[i] == 0) q.add(i);
        int seen = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            seen++;
            for (int v : g.get(u)) if (--ind[v] == 0) q.add(v);
        }
        return seen == n;
    }
}`,
    pythonSolution: `from collections import deque
def canCompleteAllStops(n, prereqs):
    g = [[] for _ in range(n)]
    ind = [0] * n
    for a, b in prereqs:
        g[b].append(a)
        ind[a] += 1
    q = deque(i for i in range(n) if ind[i] == 0)
    seen = 0
    while q:
        u = q.popleft()
        seen += 1
        for v in g[u]:
            ind[v] -= 1
            if ind[v] == 0:
                q.append(v)
    return seen == n`
  },
  {
    number: 39,
    title: 'K Closest Restaurants To Origin',
    fnName: 'kClosestRestaurants',
    difficulty: 'Medium',
    description: 'Given restaurant coordinates <code>coords</code> <code>[[x, y], ...]</code> and integer <code>k</code>, return the <code>k</code> closest coordinates to <code>(0, 0)</code> by Euclidean distance, sorted by squared distance ascending, then <code>x</code> ascending, then <code>y</code> ascending.',
    constraints: ['1 <= k <= coords.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'coords = [[1, 3], [-2, 2]], k = 1', output: '[[-2, 2]]' },
      { title: 'Test Case 2', input: 'coords = [[3, 3], [5, -1], [-2, 4]], k = 2', output: '[[3, 3], [-2, 4]]' },
      { title: 'Test Case 3', input: 'coords = [[0, 1], [1, 0]], k = 2', output: '[[0, 1], [1, 0]]' },
      { title: 'Test Case 4', input: 'coords = [[2, 2]], k = 1', output: '[[2, 2]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] kClosestRestaurants(int[][] coords, int k) {
        Arrays.sort(coords, (a, b) -> {
            long da = (long) a[0] * a[0] + (long) a[1] * a[1];
            long db = (long) b[0] * b[0] + (long) b[1] * b[1];
            if (da != db) return Long.compare(da, db);
            if (a[0] != b[0]) return Integer.compare(a[0], b[0]);
            return Integer.compare(a[1], b[1]);
        });
        return Arrays.copyOfRange(coords, 0, k);
    }
}`,
    pythonSolution: `def kClosestRestaurants(coords, k):
    return sorted(coords, key=lambda p: (p[0]*p[0] + p[1]*p[1], p[0], p[1]))[:k]`
  },
  {
    number: 40,
    title: 'No-Adjacent Kitchen Pickup Tip Max',
    fnName: 'maxBatchTipNoAdjacent',
    difficulty: 'Medium',
    description: 'Restaurants along a high-street offer pickup tips <code>tips</code>. A rider cannot accept orders from two directly adjacent restaurants due to parking rules. Return the maximum total tip achievable.',
    constraints: ['1 <= tips.length <= 10^5', '0 <= tips[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'tips = [2, 7, 9, 3, 1]', output: '12' },
      { title: 'Test Case 2', input: 'tips = [1, 2, 3, 1]', output: '4' },
      { title: 'Test Case 3', input: 'tips = [50]', output: '50' },
      { title: 'Test Case 4', input: 'tips = [10, 20]', output: '20' }
    ],
    javaSolution: `public class Solution {
    public static long maxBatchTipNoAdjacent(int[] tips) {
        long prev2 = 0, prev1 = 0;
        for (int t : tips) {
            long cur = Math.max(prev1, prev2 + t);
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}`,
    pythonSolution: `def maxBatchTipNoAdjacent(tips):
    p2 = p1 = 0
    for t in tips:
        p2, p1 = p1, max(p1, p2 + t)
    return p1`
  },
  {
    number: 41,
    title: 'Minimum Fuel Cost Grid Route',
    fnName: 'minFuelPathGrid',
    difficulty: 'Medium',
    description: 'Given an <code>R x C</code> grid <code>cost</code> of non-negative sector traversal fuel costs, a delivery drone starts at <code>(0, 0)</code> and moves only right or down to <code>(R - 1, C - 1)</code>. Return the minimum total fuel cost.',
    constraints: ['1 <= R, C <= 200'],
    testCases: [
      { title: 'Test Case 1', input: 'cost = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]', output: '7' },
      { title: 'Test Case 2', input: 'cost = [[1, 2, 3], [4, 5, 6]]', output: '12' },
      { title: 'Test Case 3', input: 'cost = [[5]]', output: '5' },
      { title: 'Test Case 4', input: 'cost = [[1, 10], [1, 1]]', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static long minFuelPathGrid(int[][] cost) {
        int R = cost.length, C = cost[0].length;
        long[] dp = new long[C];
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                if (r == 0 && c == 0) dp[c] = cost[0][0];
                else if (r == 0) dp[c] = dp[c - 1] + cost[0][c];
                else if (c == 0) dp[c] = dp[c] + cost[r][0];
                else dp[c] = Math.min(dp[c], dp[c - 1]) + cost[r][c];
            }
        }
        return dp[C - 1];
    }
}`,
    pythonSolution: `def minFuelPathGrid(cost):
    R, C = len(cost), len(cost[0])
    dp = [0] * C
    for r in range(R):
        for c in range(C):
            if r == 0 and c == 0:
                dp[c] = cost[0][0]
            elif r == 0:
                dp[c] = dp[c - 1] + cost[0][c]
            elif c == 0:
                dp[c] = dp[c] + cost[r][0]
            else:
                dp[c] = min(dp[c], dp[c - 1]) + cost[r][c]
    return dp[-1]`
  },
  {
    number: 42,
    title: 'Cheapest Delivery With One Half-Price Shortcut',
    fnName: 'shortestPathWithOneCoupon',
    difficulty: 'Hard',
    description: 'Given <code>n</code> nodes (<code>0..n-1</code>) and undirected weighted roads <code>roads</code> <code>[u, v, w]</code>, a rider has one express coupon that halves (<code>w // 2</code> integer floor) the cost of at most ONE road along the path from <code>0</code> to <code>n - 1</code>. Return the minimum cost, or <code>-1</code> if unreachable.',
    constraints: ['2 <= n <= 1000', '0 <= roads.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, roads = [[0, 1, 10], [1, 3, 20], [0, 2, 12], [2, 3, 12]]', output: '18' },
      { title: 'Test Case 2', input: 'n = 3, roads = [[0, 1, 7]]', output: '-1' },
      { title: 'Test Case 3', input: 'n = 2, roads = [[0, 1, 9]]', output: '4' },
      { title: 'Test Case 4', input: 'n = 3, roads = [[0, 1, 4], [1, 2, 100]]', output: '54' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long shortestPathWithOneCoupon(int n, int[][] roads) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] r : roads) {
            g.get(r[0]).add(new int[]{r[1], r[2]});
            g.get(r[1]).add(new int[]{r[0], r[2]});
        }
        long INF = Long.MAX_VALUE / 4;
        long[][] dist = new long[n][2];
        for (long[] row : dist) Arrays.fill(row, INF);
        dist[0][0] = 0;
        PriorityQueue<long[]> pq = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        pq.add(new long[]{0, 0, 0});
        while (!pq.isEmpty()) {
            long[] cur = pq.poll();
            long d = cur[0]; int u = (int) cur[1], used = (int) cur[2];
            if (d > dist[u][used]) continue;
            for (int[] e : g.get(u)) {
                int v = e[0], w = e[1];
                if (d + w < dist[v][used]) {
                    dist[v][used] = d + w;
                    pq.add(new long[]{dist[v][used], v, used});
                }
                if (used == 0 && d + w / 2 < dist[v][1]) {
                    dist[v][1] = d + w / 2;
                    pq.add(new long[]{dist[v][1], v, 1});
                }
            }
        }
        long ans = Math.min(dist[n - 1][0], dist[n - 1][1]);
        return ans >= INF ? -1 : ans;
    }
}`,
    pythonSolution: `import heapq
def shortestPathWithOneCoupon(n, roads):
    g = [[] for _ in range(n)]
    for u, v, w in roads:
        g[u].append((v, w))
        g[v].append((u, w))
    INF = 10**18
    dist = [[INF, INF] for _ in range(n)]
    dist[0][0] = 0
    pq = [(0, 0, 0)]
    while pq:
        d, u, used = heapq.heappop(pq)
        if d > dist[u][used]:
            continue
        for v, w in g[u]:
            if d + w < dist[v][used]:
                dist[v][used] = d + w
                heapq.heappush(pq, (dist[v][used], v, used))
            if used == 0 and d + w // 2 < dist[v][1]:
                dist[v][1] = d + w // 2
                heapq.heappush(pq, (dist[v][1], v, 1))
    ans = min(dist[n - 1])
    return -1 if ans >= INF else ans`
  },
  {
    number: 43,
    title: 'Active Delivery Cluster Count',
    fnName: 'countDeliveryZones',
    difficulty: 'Medium',
    description: 'Given a city bitmap <code>grid</code> where <code>1</code> represents a serviceable block and <code>0</code> represents unserviceable terrain, return the number of 4-directionally connected delivery zones.',
    constraints: ['1 <= R, C <= 200'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 1, 0, 0], [1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]', output: '3' },
      { title: 'Test Case 2', input: 'grid = [[1, 1, 1], [0, 1, 0], [1, 1, 1]]', output: '1' },
      { title: 'Test Case 3', input: 'grid = [[0, 0], [0, 0]]', output: '0' },
      { title: 'Test Case 4', input: 'grid = [[1]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countDeliveryZones(int[][] grid) {
        int R = grid.length, C = grid[0].length, zones = 0;
        boolean[][] vis = new boolean[R][C];
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                if (grid[r][c] == 1 && !vis[r][c]) {
                    zones++;
                    Queue<int[]> q = new ArrayDeque<>();
                    vis[r][c] = true;
                    q.add(new int[]{r, c});
                    while (!q.isEmpty()) {
                        int[] cur = q.poll();
                        for (int[] d : dirs) {
                            int nr = cur[0] + d[0], nc = cur[1] + d[1];
                            if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1 && !vis[nr][nc]) {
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
def countDeliveryZones(grid):
    R, C = len(grid), len(grid[0])
    vis = [[False] * C for _ in range(R)]
    zones = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 1 and not vis[r][c]:
                zones += 1
                vis[r][c] = True
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 1 and not vis[nr][nc]:
                            vis[nr][nc] = True
                            q.append((nr, nc))
    return zones`
  },
  {
    number: 44,
    title: 'Trie Menu Dish Autocomplete Counter',
    fnName: 'countDishPrefixMatches',
    difficulty: 'Medium',
    description: 'Given a catalog of lowercase menu item names <code>menu</code> and search prefix queries <code>queries</code>, use a Trie to return an array containing how many items in <code>menu</code> begin with each query prefix.',
    constraints: ['1 <= menu.length, queries.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'menu = ["biryani", "burger", "butter", "dosa"], queries = ["b", "bu", "bir", "z"]', output: '[3, 2, 1, 0]' },
      { title: 'Test Case 2', input: 'menu = ["idli", "idli"], queries = ["id"]', output: '[2]' },
      { title: 'Test Case 3', input: 'menu = ["chai"], queries = ["chaii"]', output: '[0]' },
      { title: 'Test Case 4', input: 'menu = ["naan", "noodles"], queries = ["n"]', output: '[2]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static class Node {
        Node[] next = new Node[26];
        int cnt = 0;
    }
    public static int[] countDishPrefixMatches(String[] menu, String[] queries) {
        Node root = new Node();
        for (String m : menu) {
            Node cur = root;
            for (int i = 0; i < m.length(); i++) {
                int idx = m.charAt(i) - 'a';
                if (cur.next[idx] == null) cur.next[idx] = new Node();
                cur = cur.next[idx];
                cur.cnt++;
            }
        }
        int[] res = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            Node cur = root;
            for (int j = 0; j < queries[i].length() && cur != null; j++) {
                cur = cur.next[queries[i].charAt(j) - 'a'];
            }
            res[i] = cur == null ? 0 : cur.cnt;
        }
        return res;
    }
}`,
    pythonSolution: `def countDishPrefixMatches(menu, queries):
    root = {}
    for m in menu:
        cur = root
        for c in m:
            nxt = cur.setdefault(c, [0, {}])
            nxt[0] += 1
            cur = nxt[1]
    ans = []
    for q in queries:
        cur = root
        cnt = 0
        for c in q:
            if c not in cur:
                cnt = 0
                break
            cnt, cur = cur[c]
        ans.append(cnt)
    return ans`
  },
  {
    number: 45,
    title: 'Kitchen Task Scheduler With Cooldown',
    fnName: 'minDispatchSlotsCooldown',
    difficulty: 'Medium',
    description: 'Given dish prep tasks <code>tasks</code> (uppercase letters) taking 1 slot each, identical task types must wait at least <code>cooldown</code> slots between executions. Return the minimum total slots needed to finish all tasks.',
    constraints: ['1 <= tasks.length <= 10^4', '0 <= cooldown <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'tasks = ["A", "A", "A", "B", "B", "B"], cooldown = 2', output: '8' },
      { title: 'Test Case 2', input: 'tasks = ["A", "A", "A", "B", "B", "B"], cooldown = 0', output: '6' },
      { title: 'Test Case 3', input: 'tasks = ["A", "A", "A", "A", "B", "C", "D"], cooldown = 2', output: '10' },
      { title: 'Test Case 4', input: 'tasks = ["A"], cooldown = 5', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int minDispatchSlotsCooldown(String[] tasks, int cooldown) {
        int[] freq = new int[26];
        int maxF = 0;
        for (String t : tasks) {
            int f = ++freq[t.charAt(0) - 'A'];
            if (f > maxF) maxF = f;
        }
        int maxCount = 0;
        for (int f : freq) if (f == maxF) maxCount++;
        return Math.max(tasks.length, (maxF - 1) * (cooldown + 1) + maxCount);
    }
}`,
    pythonSolution: `from collections import Counter
def minDispatchSlotsCooldown(tasks, cooldown):
    cnt = Counter(tasks)
    max_f = max(cnt.values())
    max_cnt = sum(1 for v in cnt.values() if v == max_f)
    return max(len(tasks), (max_f - 1) * (cooldown + 1) + max_cnt)`
  },
  {
    number: 46,
    title: 'Minimum Falling Path Zone Cost',
    fnName: 'minZoneDescentCost',
    difficulty: 'Medium',
    description: 'Given an <code>N x N</code> integer cost matrix <code>mat</code>, start at any cell in row <code>0</code> and step from <code>(r, c)</code> to <code>(r + 1, c - 1)</code>, <code>(r + 1, c)</code>, or <code>(r + 1, c + 1)</code>. Return the minimum path sum reaching row <code>N - 1</code>.',
    constraints: ['1 <= N <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'mat = [[2, 1, 3], [6, 5, 4], [7, 8, 9]]', output: '13' },
      { title: 'Test Case 2', input: 'mat = [[-19, 57], [-40, -5]]', output: '-59' },
      { title: 'Test Case 3', input: 'mat = [[42]]', output: '42' },
      { title: 'Test Case 4', input: 'mat = [[1, 2], [3, 4]]', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int minZoneDescentCost(int[][] mat) {
        int n = mat.length;
        int[] dp = mat[0].clone();
        for (int r = 1; r < n; r++) {
            int[] nxt = new int[n];
            for (int c = 0; c < n; c++) {
                int best = dp[c];
                if (c > 0) best = Math.min(best, dp[c - 1]);
                if (c + 1 < n) best = Math.min(best, dp[c + 1]);
                nxt[c] = mat[r][c] + best;
            }
            dp = nxt;
        }
        int ans = dp[0];
        for (int x : dp) ans = Math.min(ans, x);
        return ans;
    }
}`,
    pythonSolution: `def minZoneDescentCost(mat):
    n = len(mat)
    dp = mat[0][:]
    for r in range(1, n):
        nxt = [0] * n
        for c in range(n):
            best = dp[c]
            if c > 0:
                best = min(best, dp[c - 1])
            if c + 1 < n:
                best = min(best, dp[c + 1])
            nxt[c] = mat[r][c] + best
        dp = nxt
    return min(dp)`
  },
  {
    number: 47,
    title: 'Rider Fleet Dispatch Signal Broadcast',
    fnName: 'allRidersNotifiedTime',
    difficulty: 'Medium',
    description: 'Given <code>n</code> rider nodes (<code>0..n-1</code>), directed relay links <code>links</code> <code>[u, v, ms]</code>, and origin <code>src</code>, return the minimum time for all <code>n</code> riders to receive a broadcast ping, or <code>-1</code> if some rider cannot be reached.',
    constraints: ['1 <= n <= 500', '0 <= links.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, links = [[1, 0, 1], [1, 2, 1], [2, 3, 1]], src = 1', output: '2' },
      { title: 'Test Case 2', input: 'n = 2, links = [[0, 1, 5]], src = 1', output: '-1' },
      { title: 'Test Case 3', input: 'n = 1, links = [], src = 0', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, links = [[0, 1, 2], [0, 2, 5], [1, 2, 1]], src = 0', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long allRidersNotifiedTime(int n, int[][] links, int src) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] e : links) g.get(e[0]).add(new int[]{e[1], e[2]});
        long[] dist = new long[n];
        Arrays.fill(dist, Long.MAX_VALUE);
        dist[src] = 0;
        PriorityQueue<long[]> pq = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        pq.add(new long[]{0, src});
        while (!pq.isEmpty()) {
            long[] cur = pq.poll();
            long d = cur[0]; int u = (int) cur[1];
            if (d > dist[u]) continue;
            for (int[] e : g.get(u)) {
                if (d + e[1] < dist[e[0]]) {
                    dist[e[0]] = d + e[1];
                    pq.add(new long[]{dist[e[0]], e[0]});
                }
            }
        }
        long mx = 0;
        for (long d : dist) {
            if (d == Long.MAX_VALUE) return -1;
            mx = Math.max(mx, d);
        }
        return mx;
    }
}`,
    pythonSolution: `import heapq
def allRidersNotifiedTime(n, links, src):
    g = [[] for _ in range(n)]
    for u, v, w in links:
        g[u].append((v, w))
    dist = [float('inf')] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in g[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    mx = max(dist)
    return -1 if mx == float('inf') else mx`
  },
  {
    number: 48,
    title: 'Word Ladder Kitchen Menu Transform',
    fnName: 'minMenuTransformSteps',
    difficulty: 'Hard',
    description: 'Given equal-length lowercase words <code>begin</code>, <code>end</code>, and <code>wordList</code>, return the number of words in the shortest transformation sequence from <code>begin</code> to <code>end</code> changing one character per step (all intermediates must be in <code>wordList</code>), or <code>0</code> if impossible.',
    constraints: ['1 <= begin.length <= 10', '1 <= wordList.length <= 2000'],
    testCases: [
      { title: 'Test Case 1', input: 'begin = "hit", end = "cog", wordList = ["hot", "dot", "dog", "lot", "log", "cog"]', output: '5' },
      { title: 'Test Case 2', input: 'begin = "hit", end = "cog", wordList = ["hot", "dot", "dog", "lot", "log"]', output: '0' },
      { title: 'Test Case 3', input: 'begin = "rice", end = "nice", wordList = ["nice"]', output: '2' },
      { title: 'Test Case 4', input: 'begin = "soup", end = "soap", wordList = ["soar", "soap"]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minMenuTransformSteps(String begin, String end, String[] wordList) {
        Set<String> dict = new HashSet<>(Arrays.asList(wordList));
        if (!dict.contains(end)) return 0;
        Queue<String> q = new ArrayDeque<>();
        q.add(begin);
        Set<String> vis = new HashSet<>();
        vis.add(begin);
        int steps = 1;
        while (!q.isEmpty()) {
            int sz = q.size();
            for (int i = 0; i < sz; i++) {
                String w = q.poll();
                if (w.equals(end)) return steps;
                char[] arr = w.toCharArray();
                for (int j = 0; j < arr.length; j++) {
                    char orig = arr[j];
                    for (char c = 'a'; c <= 'z'; c++) {
                        arr[j] = c;
                        String nxt = new String(arr);
                        if (dict.contains(nxt) && vis.add(nxt)) q.add(nxt);
                    }
                    arr[j] = orig;
                }
            }
            steps++;
        }
        return 0;
    }
}`,
    pythonSolution: `from collections import deque
def minMenuTransformSteps(begin, end, wordList):
    words = set(wordList)
    if end not in words:
        return 0
    q = deque([(begin, 1)])
    vis = {begin}
    while q:
        w, d = q.popleft()
        if w == end:
            return d
        for i in range(len(w)):
            for c in 'abcdefghijklmnopqrstuvwxyz':
                nxt = w[:i] + c + w[i+1:]
                if nxt in words and nxt not in vis:
                    vis.add(nxt)
                    q.append((nxt, d + 1))
    return 0`
  },
  {
    number: 49,
    title: '0-1 BFS Traffic Signal Override Route',
    fnName: 'minSignalViolationsPath',
    difficulty: 'Hard',
    description: 'In an <code>R x C</code> city traffic <code>grid</code>, each cell arrow indicates preferred green flow: <code>1</code> = right, <code>2</code> = left, <code>3</code> = down, <code>4</code> = up. Moving from a cell in its arrow direction costs <code>0</code>; moving in any other valid 4-directional step costs <code>1</code>. Return minimum cost from <code>(0, 0)</code> to <code>(R - 1, C - 1)</code>.',
    constraints: ['1 <= R, C <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 1, 1, 1], [2, 2, 2, 2], [1, 1, 1, 1], [2, 2, 2, 2]]', output: '3' },
      { title: 'Test Case 2', input: 'grid = [[1, 1, 3], [3, 2, 2], [1, 1, 4]]', output: '0' },
      { title: 'Test Case 3', input: 'grid = [[1, 2], [4, 3]]', output: '1' },
      { title: 'Test Case 4', input: 'grid = [[1]]', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minSignalViolationsPath(int[][] grid) {
        int R = grid.length, C = grid[0].length;
        int[][] dist = new int[R][C];
        for (int[] row : dist) Arrays.fill(row, Integer.MAX_VALUE);
        dist[0][0] = 0;
        Deque<int[]> dq = new ArrayDeque<>();
        dq.addFirst(new int[]{0, 0});
        int[][] dirs = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}};
        while (!dq.isEmpty()) {
            int[] cur = dq.pollFirst();
            int r = cur[0], c = cur[1];
            if (r == R - 1 && c == C - 1) return dist[r][c];
            for (int d = 0; d < 4; d++) {
                int nr = r + dirs[d][0], nc = c + dirs[d][1];
                if (nr >= 0 && nr < R && nc >= 0 && nc < C) {
                    int w = (grid[r][c] == d + 1) ? 0 : 1;
                    if (dist[r][c] + w < dist[nr][nc]) {
                        dist[nr][nc] = dist[r][c] + w;
                        if (w == 0) dq.addFirst(new int[]{nr, nc});
                        else dq.addLast(new int[]{nr, nc});
                    }
                }
            }
        }
        return dist[R - 1][C - 1];
    }
}`,
    pythonSolution: `from collections import deque
def minSignalViolationsPath(grid):
    R, C = len(grid), len(grid[0])
    dist = [[10**9] * C for _ in range(R)]
    dist[0][0] = 0
    dq = deque([(0, 0)])
    dirs = ((0, 1), (0, -1), (1, 0), (-1, 0))
    while dq:
        r, c = dq.popleft()
        if r == R - 1 and c == C - 1:
            return dist[r][c]
        for idx, (dr, dc) in enumerate(dirs, 1):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C:
                w = 0 if grid[r][c] == idx else 1
                if dist[r][c] + w < dist[nr][nc]:
                    dist[nr][nc] = dist[r][c] + w
                    if w == 0:
                        dq.appendleft((nr, nc))
                    else:
                        dq.append((nr, nc))
    return dist[R - 1][C - 1]`
  },
  {
    number: 50,
    title: 'Max Batch Bonus With Delivery Deadlines',
    fnName: 'maxBatchBonusDeadlines',
    difficulty: 'Hard',
    description: 'Given delivery jobs <code>jobs</code> <code>[deadline, bonus]</code> where each job takes 1 unit time slot starting from slot <code>1</code> and must finish by its integer <code>deadline &gt;= 1</code>, at most one job can run per slot. Return the maximum total bonus.',
    constraints: ['1 <= jobs.length <= 10^4', '1 <= deadline <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'jobs = [[2, 100], [1, 19], [2, 27], [1, 25], [3, 15]]', output: '142' },
      { title: 'Test Case 2', input: 'jobs = [[4, 20], [1, 10], [1, 40], [1, 30]]', output: '60' },
      { title: 'Test Case 3', input: 'jobs = [[1, 50]]', output: '50' },
      { title: 'Test Case 4', input: 'jobs = [[2, 10], [2, 20], [2, 30]]', output: '50' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static int find(int[] p, int x) {
        if (p[x] == x) return x;
        return p[x] = find(p, p[x]);
    }
    public static long maxBatchBonusDeadlines(int[][] jobs) {
        int maxD = 0;
        for (int[] j : jobs) maxD = Math.max(maxD, j[0]);
        int[] p = new int[maxD + 1];
        for (int i = 0; i <= maxD; i++) p[i] = i;
        Arrays.sort(jobs, (a, b) -> Integer.compare(b[1], a[1]));
        long total = 0;
        for (int[] j : jobs) {
            int slot = find(p, j[0]);
            if (slot > 0) {
                total += j[1];
                p[slot] = find(p, slot - 1);
            }
        }
        return total;
    }
}`,
    pythonSolution: `def maxBatchBonusDeadlines(jobs):
    max_d = max(j[0] for j in jobs)
    p = list(range(max_d + 1))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    total = 0
    for d, b in sorted(jobs, key=lambda x: -x[1]):
        slot = find(d)
        if slot > 0:
            total += b
            p[slot] = find(slot - 1)
    return total`
  }
];
