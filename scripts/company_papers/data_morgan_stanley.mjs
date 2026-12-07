export const MORGAN_STANLEY_QUESTIONS = [
  {
    number: 1,
    title: 'Net Portfolio Position Aggregator',
    fnName: 'countLongPositions',
    difficulty: 'Easy',
    description: 'At a Morgan Stanley equities desk, executions are streamed as <code>trades</code> where each item is <code>[tickerId, signedQty]</code> (positive for buy, negative for sell). All tickers start with <code>0</code> shares. Return how many distinct tickers end with a strictly positive net long position.',
    constraints: ['1 <= trades.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'trades = [[1, 100], [2, -50], [1, -120], [3, 40]]', output: '1' },
      { title: 'Test Case 2', input: 'trades = [[10, 50], [10, -50]]', output: '0' },
      { title: 'Test Case 3', input: 'trades = [[7, 10], [8, 20], [7, 5]]', output: '2' },
      { title: 'Test Case 4', input: 'trades = [[5, -10], [5, 11]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countLongPositions(int[][] trades) {
        Map<Integer, Long> pos = new HashMap<>();
        for (int[] t : trades) pos.put(t[0], pos.getOrDefault(t[0], 0L) + t[1]);
        int cnt = 0;
        for (long v : pos.values()) if (v > 0) cnt++;
        return cnt;
    }
}`,
    pythonSolution: `def countLongPositions(trades):
    pos = {}
    for tid, qty in trades:
        pos[tid] = pos.get(tid, 0) + qty
    return sum(1 for v in pos.values() if v > 0)`
  },
  {
    number: 2,
    title: 'Max Bid-Ask Spread in Basis Points',
    fnName: 'maxSpreadBps',
    difficulty: 'Easy',
    description: 'Given parallel arrays of integer best <code>bids</code> and best <code>asks</code> in cents (with <code>asks[i] &gt;= bids[i] &gt; 0</code>), compute the integer floor spread in basis points for each quote as <code>((asks[i] - bids[i]) * 10000) // bids[i]</code> and return the maximum spread observed.',
    constraints: ['1 <= bids.length == asks.length <= 10^5', '1 <= bids[i] <= asks[i] <= 10^7'],
    testCases: [
      { title: 'Test Case 1', input: 'bids = [1000, 2000, 500], asks = [1005, 2020, 502]', output: '100' },
      { title: 'Test Case 2', input: 'bids = [100], asks = [100]', output: '0' },
      { title: 'Test Case 3', input: 'bids = [250, 400], asks = [255, 404]', output: '200' },
      { title: 'Test Case 4', input: 'bids = [10000], asks = [10001]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static long maxSpreadBps(int[] bids, int[] asks) {
        long best = 0;
        for (int i = 0; i < bids.length; i++) {
            long bps = ((long) (asks[i] - bids[i]) * 10000L) / bids[i];
            if (bps > best) best = bps;
        }
        return best;
    }
}`,
    pythonSolution: `def maxSpreadBps(bids, asks):
    return max(((a - b) * 10000) // b for b, a in zip(bids, asks))`
  },
  {
    number: 3,
    title: 'T+2 Settlement Cutoff Audit',
    fnName: 'countSettledTrades',
    difficulty: 'Easy',
    description: 'Each trade executes on day <code>tradeDays[i]</code> and settles in 2 days (<code>tradeDays[i] + 2</code>). Return how many trades settle on or before day <code>cutoff</code>.',
    constraints: ['1 <= tradeDays.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'tradeDays = [1, 3, 4, 6], cutoff = 5', output: '2' },
      { title: 'Test Case 2', input: 'tradeDays = [10, 12], cutoff = 11', output: '0' },
      { title: 'Test Case 3', input: 'tradeDays = [2, 2, 3], cutoff = 5', output: '3' },
      { title: 'Test Case 4', input: 'tradeDays = [0, 1, 2], cutoff = 2', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int countSettledTrades(int[] tradeDays, int cutoff) {
        int cnt = 0;
        for (int d : tradeDays) if (d + 2 <= cutoff) cnt++;
        return cnt;
    }
}`,
    pythonSolution: `def countSettledTrades(tradeDays, cutoff):
    return sum(1 for d in tradeDays if d + 2 <= cutoff)`
  },
  {
    number: 4,
    title: 'Zero-Net PnL Window Detector',
    fnName: 'hasZeroNetExposure',
    difficulty: 'Easy',
    description: 'Given daily desk profit-and-loss integers <code>pnl</code>, return <code>true</code> if there exists any non-empty contiguous subarray whose sum is exactly <code>0</code>, otherwise return <code>false</code>.',
    constraints: ['1 <= pnl.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'pnl = [4, 2, -3, 1, 6]', output: 'true' },
      { title: 'Test Case 2', input: 'pnl = [4, 2, 0, 1]', output: 'true' },
      { title: 'Test Case 3', input: 'pnl = [1, 2, 3, 4]', output: 'false' },
      { title: 'Test Case 4', input: 'pnl = [-5, 5]', output: 'true' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean hasZeroNetExposure(int[] pnl) {
        Set<Long> seen = new HashSet<>();
        seen.add(0L);
        long pref = 0;
        for (int x : pnl) {
            pref += x;
            if (!seen.add(pref)) return true;
        }
        return false;
    }
}`,
    pythonSolution: `def hasZeroNetExposure(pnl):
    seen = {0}
    pref = 0
    for x in pnl:
        pref += x
        if pref in seen:
            return True
        seen.add(pref)
    return False`
  },
  {
    number: 5,
    title: 'Compliance Desk Bitmask Audit',
    fnName: 'countCompliantTraders',
    difficulty: 'Easy',
    description: 'Each trader has an access bitmask in <code>masks</code>. A compliance rule forbids any bit in <code>forbidden</code> from being set. Return how many traders have zero overlap with <code>forbidden</code>.',
    constraints: ['1 <= masks.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'masks = [1, 2, 4, 5, 8], forbidden = 6', output: '2' },
      { title: 'Test Case 2', input: 'masks = [3, 7, 15], forbidden = 1', output: '0' },
      { title: 'Test Case 3', input: 'masks = [8, 16, 32], forbidden = 0', output: '3' },
      { title: 'Test Case 4', input: 'masks = [0, 4, 8], forbidden = 4', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int countCompliantTraders(int[] masks, int forbidden) {
        int ok = 0;
        for (int m : masks) if ((m & forbidden) == 0) ok++;
        return ok;
    }
}`,
    pythonSolution: `def countCompliantTraders(masks, forbidden):
    return sum(1 for m in masks if (m & forbidden) == 0)`
  },
  {
    number: 6,
    title: 'Cumulative Margin Exposure Query',
    fnName: 'queryMarginBalances',
    difficulty: 'Easy',
    description: 'Given daily margin account changes <code>deltas</code> starting from <code>0</code>, return the cumulative margin balance at the end of each 0-indexed day listed in <code>days</code>.',
    constraints: ['1 <= deltas.length <= 10^5', '1 <= days.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'deltas = [100, -40, 60, -20], days = [0, 2, 3]', output: '[100, 120, 100]' },
      { title: 'Test Case 2', input: 'deltas = [50], days = [0, 0]', output: '[50, 50]' },
      { title: 'Test Case 3', input: 'deltas = [-10, -20, 30], days = [1, 2]', output: '[-30, 0]' },
      { title: 'Test Case 4', input: 'deltas = [10, 20, 30], days = [2]', output: '[60]' }
    ],
    javaSolution: `public class Solution {
    public static long[] queryMarginBalances(int[] deltas, int[] days) {
        long[] pref = new long[deltas.length];
        long s = 0;
        for (int i = 0; i < deltas.length; i++) {
            s += deltas[i];
            pref[i] = s;
        }
        long[] ans = new long[days.length];
        for (int i = 0; i < days.length; i++) ans[i] = pref[days[i]];
        return ans;
    }
}`,
    pythonSolution: `def queryMarginBalances(deltas, days):
    pref = []
    s = 0
    for d in deltas:
        s += d
        pref.append(s)
    return [pref[i] for i in days]`
  },
  {
    number: 7,
    title: 'Duplicate FIX Order ID Scanner',
    fnName: 'findDuplicateOrders',
    difficulty: 'Easy',
    description: 'Given a stream of integer execution IDs <code>orderIds</code>, return a sorted list of all distinct order IDs that appear strictly more than once.',
    constraints: ['1 <= orderIds.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'orderIds = [40, 10, 20, 10, 40, 30]', output: '[10, 40]' },
      { title: 'Test Case 2', input: 'orderIds = [1, 2, 3, 4]', output: '[]' },
      { title: 'Test Case 3', input: 'orderIds = [5, 5, 5]', output: '[5]' },
      { title: 'Test Case 4', input: 'orderIds = [9, 8, 9, 8, 7]', output: '[8, 9]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> findDuplicateOrders(int[] orderIds) {
        Map<Integer, Integer> cnt = new HashMap<>();
        for (int id : orderIds) cnt.put(id, cnt.getOrDefault(id, 0) + 1);
        List<Integer> res = new ArrayList<>();
        for (Map.Entry<Integer, Integer> e : cnt.entrySet()) {
            if (e.getValue() > 1) res.add(e.getKey());
        }
        Collections.sort(res);
        return res;
    }
}`,
    pythonSolution: `from collections import Counter
def findDuplicateOrders(orderIds):
    cnt = Counter(orderIds)
    return sorted(k for k, v in cnt.items() if v > 1)`
  },
  {
    number: 8,
    title: 'Odd-Lot Equity Share Aggregator',
    fnName: 'sumOddLotTrades',
    difficulty: 'Easy',
    description: 'In equity trading, a round lot is a positive multiple of <code>100</code> shares. Given positive trade share counts <code>lots</code>, return the sum of shares from all non-round-lot (odd-lot) executions.',
    constraints: ['1 <= lots.length <= 10^5', '1 <= lots[i] <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'lots = [100, 45, 200, 125, 50]', output: '220' },
      { title: 'Test Case 2', input: 'lots = [100, 300, 500]', output: '0' },
      { title: 'Test Case 3', input: 'lots = [99, 1]', output: '100' },
      { title: 'Test Case 4', input: 'lots = [250]', output: '250' }
    ],
    javaSolution: `public class Solution {
    public static long sumOddLotTrades(int[] lots) {
        long s = 0;
        for (int x : lots) if (x % 100 != 0) s += x;
        return s;
    }
}`,
    pythonSolution: `def sumOddLotTrades(lots):
    return sum(x for x in lots if x % 100 != 0)`
  },
  {
    number: 9,
    title: 'Longest Profitable Trading Streak',
    fnName: 'longestProfitStreak',
    difficulty: 'Easy',
    description: 'Given daily desk returns <code>returns</code>, return the length of the longest contiguous streak of strictly positive return days (<code>returns[i] &gt; 0</code>).',
    constraints: ['1 <= returns.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'returns = [10, 20, -5, 1, 2, 3, 0, 8]', output: '3' },
      { title: 'Test Case 2', input: 'returns = [0, -1, -2]', output: '0' },
      { title: 'Test Case 3', input: 'returns = [5, 6, 7, 8]', output: '4' },
      { title: 'Test Case 4', input: 'returns = [-1, 4, -2, 9]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int longestProfitStreak(int[] returns) {
        int best = 0, cur = 0;
        for (int r : returns) {
            if (r > 0) {
                cur++;
                if (cur > best) best = cur;
            } else {
                cur = 0;
            }
        }
        return best;
    }
}`,
    pythonSolution: `def longestProfitStreak(returns):
    best = cur = 0
    for r in returns:
        if r > 0:
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 0
    return best`
  },
  {
    number: 10,
    title: 'First Intraday Margin Breach',
    fnName: 'firstMarginBreachDay',
    difficulty: 'Easy',
    description: 'Given periodic risk utilization snapshots <code>util</code> and threshold <code>limit</code>, return the first 0-based index where <code>util[i] &gt; limit</code>, or <code>-1</code> if no breach occurred.',
    constraints: ['1 <= util.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'util = [70, 85, 100, 105, 120], limit = 100', output: '3' },
      { title: 'Test Case 2', input: 'util = [50, 60, 70], limit = 80', output: '-1' },
      { title: 'Test Case 3', input: 'util = [95, 90], limit = 90', output: '0' },
      { title: 'Test Case 4', input: 'util = [10, 20, 30], limit = 30', output: '-1' }
    ],
    javaSolution: `public class Solution {
    public static int firstMarginBreachDay(int[] util, int limit) {
        for (int i = 0; i < util.length; i++) {
            if (util[i] > limit) return i;
        }
        return -1;
    }
}`,
    pythonSolution: `def firstMarginBreachDay(util, limit):
    for i, u in enumerate(util):
        if u > limit:
            return i
    return -1`
  },
  {
    number: 11,
    title: 'Dark Pool Exact-Size Cross Matcher',
    fnName: 'countDarkPoolCrosses',
    difficulty: 'Easy',
    description: 'A dark pool matching engine receives buy block sizes <code>buys</code> and sell block sizes <code>sells</code>. An order can match with at most one order of identical size on the opposite side. Return the maximum number of matched crosses.',
    constraints: ['1 <= buys.length, sells.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'buys = [100, 200, 100, 500], sells = [200, 100, 300]', output: '2' },
      { title: 'Test Case 2', input: 'buys = [50, 50], sells = [50, 50, 50]', output: '2' },
      { title: 'Test Case 3', input: 'buys = [10, 20], sells = [30, 40]', output: '0' },
      { title: 'Test Case 4', input: 'buys = [1000], sells = [1000]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countDarkPoolCrosses(int[] buys, int[] sells) {
        Map<Integer, Integer> cnt = new HashMap<>();
        for (int b : buys) cnt.put(b, cnt.getOrDefault(b, 0) + 1);
        int matches = 0;
        for (int s : sells) {
            int c = cnt.getOrDefault(s, 0);
            if (c > 0) {
                matches++;
                cnt.put(s, c - 1);
            }
        }
        return matches;
    }
}`,
    pythonSolution: `from collections import Counter
def countDarkPoolCrosses(buys, sells):
    bc = Counter(buys)
    sc = Counter(sells)
    return sum(min(bc[k], sc[k]) for k in bc)`
  },
  {
    number: 12,
    title: 'FIX Message Modulo-256 Checksum',
    fnName: 'isValidFixChecksum',
    difficulty: 'Easy',
    description: 'Given a FIX message payload string <code>msg</code> and integer <code>expectedChecksum</code>, verify whether the sum of ASCII values of all characters in <code>msg</code> modulo <code>256</code> equals <code>expectedChecksum</code>.',
    constraints: ['1 <= msg.length <= 10^4', '0 <= expectedChecksum <= 255'],
    testCases: [
      { title: 'Test Case 1', input: 'msg = "AB", expectedChecksum = 131', output: 'true' },
      { title: 'Test Case 2', input: 'msg = "FIX", expectedChecksum = 100', output: 'false' },
      { title: 'Test Case 3', input: 'msg = "8=FIX", expectedChecksum = 92', output: 'true' },
      { title: 'Test Case 4', input: 'msg = "aaaa", expectedChecksum = 132', output: 'true' }
    ],
    javaSolution: `public class Solution {
    public static boolean isValidFixChecksum(String msg, int expectedChecksum) {
        int sum = 0;
        for (int i = 0; i < msg.length(); i++) sum = (sum + msg.charAt(i)) % 256;
        return sum == expectedChecksum;
    }
}`,
    pythonSolution: `def isValidFixChecksum(msg, expectedChecksum):
    return sum(ord(ch) for ch in msg) % 256 == expectedChecksum`
  },
  {
    number: 13,
    title: 'Sovereign Bond Yield Bracket Counter',
    fnName: 'classifyYieldBrackets',
    difficulty: 'Medium',
    description: 'Given strictly increasing yield cutoffs <code>cutoffs</code> in basis points and bond yields <code>yields</code>, return an array where each entry is the number of cutoffs strictly less than that bond yield.',
    constraints: ['1 <= cutoffs.length, yields.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'cutoffs = [100, 250, 400], yields = [50, 100, 300, 500]', output: '[0, 0, 2, 3]' },
      { title: 'Test Case 2', input: 'cutoffs = [200, 300], yields = [200, 201]', output: '[0, 1]' },
      { title: 'Test Case 3', input: 'cutoffs = [50], yields = [100]', output: '[1]' },
      { title: 'Test Case 4', input: 'cutoffs = [10, 20, 30], yields = [5]', output: '[0]' }
    ],
    javaSolution: `public class Solution {
    public static int[] classifyYieldBrackets(int[] cutoffs, int[] yields) {
        int[] res = new int[yields.length];
        for (int i = 0; i < yields.length; i++) {
            int y = yields[i], lo = 0, hi = cutoffs.length;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (cutoffs[mid] < y) lo = mid + 1;
                else hi = mid;
            }
            res[i] = lo;
        }
        return res;
    }
}`,
    pythonSolution: `from bisect import bisect_left
def classifyYieldBrackets(cutoffs, yields):
    return [bisect_left(cutoffs, y) for y in yields]`
  },
  {
    number: 14,
    title: 'Minimum Colocation Latency Jitter',
    fnName: 'minLatencyJitter',
    difficulty: 'Easy',
    description: 'Given server round-trip latencies <code>pings</code> (at least 2 servers) in microseconds, return the minimum absolute latency difference between any two distinct servers.',
    constraints: ['2 <= pings.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'pings = [42, 18, 35, 21]', output: '3' },
      { title: 'Test Case 2', input: 'pings = [10, 10, 50]', output: '0' },
      { title: 'Test Case 3', input: 'pings = [5, 100]', output: '95' },
      { title: 'Test Case 4', input: 'pings = [88, 70, 72, 60]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minLatencyJitter(int[] pings) {
        int[] a = pings.clone();
        Arrays.sort(a);
        int best = Integer.MAX_VALUE;
        for (int i = 1; i < a.length; i++) best = Math.min(best, a[i] - a[i - 1]);
        return best;
    }
}`,
    pythonSolution: `def minLatencyJitter(pings):
    a = sorted(pings)
    return min(a[i] - a[i - 1] for i in range(1, len(a)))`
  },
  {
    number: 15,
    title: 'Unpaired Clearing House Ticket',
    fnName: 'findUnpairedTicket',
    difficulty: 'Easy',
    description: 'In a clearing reconciliation batch <code>tickets</code>, every ticket ID appears twice (buy leg and sell leg) except exactly one orphan ticket ID that appears once. Return the orphan ticket ID.',
    constraints: ['1 <= tickets.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'tickets = [401, 202, 401, 303, 202]', output: '303' },
      { title: 'Test Case 2', input: 'tickets = [99]', output: '99' },
      { title: 'Test Case 3', input: 'tickets = [7, 1, 7]', output: '1' },
      { title: 'Test Case 4', input: 'tickets = [10, 20, 30, 20, 10]', output: '30' }
    ],
    javaSolution: `public class Solution {
    public static int findUnpairedTicket(int[] tickets) {
        int x = 0;
        for (int t : tickets) x ^= t;
        return x;
    }
}`,
    pythonSolution: `def findUnpairedTicket(tickets):
    x = 0
    for t in tickets:
        x ^= t
    return x`
  },
  {
    number: 16,
    title: 'Worst K-Day Risk Window PnL',
    fnName: 'minKDayWindowPnl',
    difficulty: 'Medium',
    description: 'Given daily PnL series <code>pnl</code> and integer window length <code>k</code>, return the minimum sum across all contiguous subarrays of length exactly <code>k</code> (representing the worst <code>k</code>-day drawdown window).',
    constraints: ['1 <= k <= pnl.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'pnl = [10, -20, -15, 30, -25, -10], k = 2', output: '-35' },
      { title: 'Test Case 2', input: 'pnl = [5, 10, 15], k = 3', output: '30' },
      { title: 'Test Case 3', input: 'pnl = [-4, -8, -1, -9], k = 1', output: '-9' },
      { title: 'Test Case 4', input: 'pnl = [100, -50, -60, 20], k = 3', output: '-90' }
    ],
    javaSolution: `public class Solution {
    public static long minKDayWindowPnl(int[] pnl, int k) {
        long cur = 0;
        for (int i = 0; i < k; i++) cur += pnl[i];
        long best = cur;
        for (int i = k; i < pnl.length; i++) {
            cur += pnl[i] - pnl[i - k];
            if (cur < best) best = cur;
        }
        return best;
    }
}`,
    pythonSolution: `def minKDayWindowPnl(pnl, k):
    cur = sum(pnl[:k])
    best = cur
    for i in range(k, len(pnl)):
        cur += pnl[i] - pnl[i - k]
        if cur < best:
            best = cur
    return best`
  },
  {
    number: 17,
    title: 'Sliding Window Peak Gateway Latency',
    fnName: 'slidingMaxLatency',
    difficulty: 'Medium',
    description: 'Given millisecond latency samples <code>latencies</code> and sliding window size <code>k</code>, return an array of the maximum latency within every contiguous window of length <code>k</code>.',
    constraints: ['1 <= k <= latencies.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'latencies = [1, 3, -1, -3, 5, 3, 6, 7], k = 3', output: '[3, 3, 5, 5, 6, 7]' },
      { title: 'Test Case 2', input: 'latencies = [10, 5, 2], k = 1', output: '[10, 5, 2]' },
      { title: 'Test Case 3', input: 'latencies = [4, 2, 9], k = 3', output: '[9]' },
      { title: 'Test Case 4', input: 'latencies = [8, 7, 6, 5], k = 2', output: '[8, 7, 6]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] slidingMaxLatency(int[] latencies, int k) {
        int n = latencies.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && latencies[dq.peekLast()] <= latencies[i]) dq.pollLast();
            dq.addLast(i);
            if (i >= k - 1) res[i - k + 1] = latencies[dq.peekFirst()];
        }
        return res;
    }
}`,
    pythonSolution: `from collections import deque
def slidingMaxLatency(latencies, k):
    dq = deque()
    res = []
    for i, x in enumerate(latencies):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and latencies[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(latencies[dq[0]])
    return res`
  },
  {
    number: 18,
    title: 'Nested Risk Rule Bracket Validator',
    fnName: 'isValidBracketBatch',
    difficulty: 'Medium',
    description: 'Given a risk-engine filter rule string <code>s</code> containing only <code>(</code>, <code>)</code>, <code>[</code>, <code>]</code>, <code>{</code>, <code>}</code>, return <code>true</code> if every opening bracket is closed by the matching type in proper LIFO order.',
    constraints: ['1 <= s.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 's = "({[]})"', output: 'true' },
      { title: 'Test Case 2', input: 's = "([)]"', output: 'false' },
      { title: 'Test Case 3', input: 's = "()[]{}"', output: 'true' },
      { title: 'Test Case 4', input: 's = "((("', output: 'false' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean isValidBracketBatch(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') st.push(c);
            else {
                if (st.isEmpty()) return false;
                char top = st.pop();
                if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{')) return false;
            }
        }
        return st.isEmpty();
    }
}`,
    pythonSolution: `def isValidBracketBatch(s):
    match = {')': '(', ']': '[', '}': '{'}
    st = []
    for ch in s:
        if ch in '([{':
            st.append(ch)
        else:
            if not st or st[-1] != match[ch]:
                return False
            st.pop()
    return not st`
  },
  {
    number: 19,
    title: 'Merge Exchange Maintenance Windows',
    fnName: 'mergeDowntimeWindows',
    difficulty: 'Medium',
    description: 'Given scheduled server maintenance intervals <code>windows</code> <code>[start, end]</code>, merge all overlapping or contiguous intervals (<code>curStart &lt;= prevEnd</code>) and return them sorted by start time.',
    constraints: ['1 <= windows.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'windows = [[10, 20], [15, 25], [30, 40]]', output: '[[10, 25], [30, 40]]' },
      { title: 'Test Case 2', input: 'windows = [[5, 7], [1, 5]]', output: '[[1, 7]]' },
      { title: 'Test Case 3', input: 'windows = [[1, 2], [4, 5]]', output: '[[1, 2], [4, 5]]' },
      { title: 'Test Case 4', input: 'windows = [[3, 9], [4, 6]]', output: '[[3, 9]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] mergeDowntimeWindows(int[][] windows) {
        Arrays.sort(windows, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> res = new ArrayList<>();
        for (int[] w : windows) {
            if (res.isEmpty() || w[0] > res.get(res.size() - 1)[1]) {
                res.add(new int[]{w[0], w[1]});
            } else {
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], w[1]);
            }
        }
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def mergeDowntimeWindows(windows):
    res = []
    for s, e in sorted(windows):
        if not res or s > res[-1][1]:
            res.append([s, e])
        else:
            res[-1][1] = max(res[-1][1], e)
    return res`
  },
  {
    number: 20,
    title: 'Days Until Higher Treasury Yield',
    fnName: 'daysToHigherYield',
    difficulty: 'Medium',
    description: 'Given daily Treasury yields <code>yields</code> in basis points, return an array where index <code>i</code> holds the number of days until a strictly higher yield appears, or <code>0</code> if none exists.',
    constraints: ['1 <= yields.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'yields = [410, 412, 408, 405, 415]', output: '[1, 3, 2, 1, 0]' },
      { title: 'Test Case 2', input: 'yields = [500, 490, 480]', output: '[0, 0, 0]' },
      { title: 'Test Case 3', input: 'yields = [300, 300, 305]', output: '[2, 1, 0]' },
      { title: 'Test Case 4', input: 'yields = [250]', output: '[0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] daysToHigherYield(int[] yields) {
        int n = yields.length;
        int[] ans = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && yields[i] > yields[st.peek()]) {
                int idx = st.pop();
                ans[idx] = i - idx;
            }
            st.push(i);
        }
        return ans;
    }
}`,
    pythonSolution: `def daysToHigherYield(yields):
    ans = [0] * len(yields)
    st = []
    for i, y in enumerate(yields):
        while st and y > yields[st[-1]]:
            idx = st.pop()
            ans[idx] = i - idx
        st.append(i)
    return ans`
  },
  {
    number: 21,
    title: 'Equal Bandwidth Slice Allocation',
    fnName: 'maxEqualServerSlice',
    difficulty: 'Medium',
    description: 'Given network link capacities <code>caps</code> and <code>servers</code> trading engines, each engine must receive an equal integer bandwidth slice <code>x</code> carved from a single link (multiple engines can share one link without exceeding its capacity). Return the maximum possible integer <code>x</code> (<code>0</code> if impossible).',
    constraints: ['1 <= caps.length <= 10^5', '1 <= servers <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'caps = [10, 14, 18], servers = 4', output: '9' },
      { title: 'Test Case 2', input: 'caps = [5, 7, 5], servers = 3', output: '5' },
      { title: 'Test Case 3', input: 'caps = [1, 2], servers = 10', output: '0' },
      { title: 'Test Case 4', input: 'caps = [100], servers = 5', output: '20' }
    ],
    javaSolution: `public class Solution {
    public static long maxEqualServerSlice(int[] caps, long servers) {
        long lo = 1, hi = 0, ans = 0;
        for (int c : caps) hi = Math.max(hi, c);
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long pieces = 0;
            for (int c : caps) pieces += c / mid;
            if (pieces >= servers) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }
}`,
    pythonSolution: `def maxEqualServerSlice(caps, servers):
    lo, hi, ans = 1, max(caps), 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if sum(c // mid for c in caps) >= servers:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`
  },
  {
    number: 22,
    title: 'Closest-to-Zero Hedged Asset Pair',
    fnName: 'closestZeroSumPair',
    difficulty: 'Medium',
    description: 'Given asset beta exposures <code>scores</code> (length at least 2), return the minimum possible absolute net exposure <code>|scores[i] + scores[j]|</code> across any pair of distinct indices <code>i &lt; j</code>.',
    constraints: ['2 <= scores.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'scores = [-8, 4, -2, 10, 3]', output: '1' },
      { title: 'Test Case 2', input: 'scores = [-5, 5, 12]', output: '0' },
      { title: 'Test Case 3', input: 'scores = [10, 20, 30]', output: '30' },
      { title: 'Test Case 4', input: 'scores = [-10, -20, -3]', output: '13' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long closestZeroSumPair(int[] scores) {
        int[] a = scores.clone();
        Arrays.sort(a);
        int l = 0, r = a.length - 1;
        long best = Long.MAX_VALUE;
        while (l < r) {
            long s = (long) a[l] + a[r];
            best = Math.min(best, Math.abs(s));
            if (s < 0) l++;
            else r--;
        }
        return best;
    }
}`,
    pythonSolution: `def closestZeroSumPair(scores):
    a = sorted(scores)
    l, r = 0, len(a) - 1
    best = float('inf')
    while l < r:
        s = a[l] + a[r]
        if abs(s) < best:
            best = abs(s)
        if s < 0:
            l += 1
        else:
            r -= 1
    return best`
  },
  {
    number: 23,
    title: 'Circular Portfolio Weight Rotation',
    fnName: 'rotatePortfolioWeights',
    difficulty: 'Medium',
    description: 'Given portfolio allocation weights <code>weights</code>, cyclically rotate the array to the right by <code>k</code> positions and return the resulting array.',
    constraints: ['1 <= weights.length <= 10^5', '0 <= k <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'weights = [10, 20, 30, 40, 50], k = 2', output: '[40, 50, 10, 20, 30]' },
      { title: 'Test Case 2', input: 'weights = [1, 2, 3], k = 6', output: '[1, 2, 3]' },
      { title: 'Test Case 3', input: 'weights = [5], k = 100', output: '[5]' },
      { title: 'Test Case 4', input: 'weights = [7, 8, 9, 10], k = 1', output: '[10, 7, 8, 9]' }
    ],
    javaSolution: `public class Solution {
    private static void rev(int[] a, int l, int r) {
        while (l < r) {
            int t = a[l]; a[l++] = a[r]; a[r--] = t;
        }
    }
    public static int[] rotatePortfolioWeights(int[] weights, int k) {
        int n = weights.length;
        k %= n;
        if (k == 0) return weights;
        rev(weights, 0, n - 1);
        rev(weights, 0, k - 1);
        rev(weights, k, n - 1);
        return weights;
    }
}`,
    pythonSolution: `def rotatePortfolioWeights(weights, k):
    n = len(weights)
    k %= n
    if k == 0:
        return weights
    return weights[-k:] + weights[:-k]`
  },
  {
    number: 24,
    title: 'Minimum Risk Desks for Volatility Bound',
    fnName: 'minRiskDesksNeeded',
    difficulty: 'Medium',
    description: 'Given asset volatility scores <code>vols</code>, partition all assets into the minimum number of risk desks such that within each desk the difference between maximum and minimum volatility is at most <code>maxDiff</code>.',
    constraints: ['1 <= vols.length <= 10^5', '0 <= maxDiff <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'vols = [3, 6, 1, 2, 5], maxDiff = 2', output: '2' },
      { title: 'Test Case 2', input: 'vols = [1, 10, 20], maxDiff = 5', output: '3' },
      { title: 'Test Case 3', input: 'vols = [4, 4, 4], maxDiff = 0', output: '1' },
      { title: 'Test Case 4', input: 'vols = [2, 5, 8, 11], maxDiff = 3', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minRiskDesksNeeded(int[] vols, int maxDiff) {
        int[] a = vols.clone();
        Arrays.sort(a);
        int desks = 1, start = a[0];
        for (int v : a) {
            if (v - start > maxDiff) {
                desks++;
                start = v;
            }
        }
        return desks;
    }
}`,
    pythonSolution: `def minRiskDesksNeeded(vols, maxDiff):
    a = sorted(vols)
    desks = 1
    start = a[0]
    for v in a:
        if v - start > maxDiff:
            desks += 1
            start = v
    return desks`
  },
  {
    number: 25,
    title: 'Minimum Parallel Execution Cores',
    fnName: 'minProcessingCores',
    difficulty: 'Medium',
    description: 'Given batch risk jobs <code>jobs</code> as <code>[start, end]</code> intervals where a core finishing at <code>end</code> is immediately available at <code>end</code>, return the minimum number of CPU cores needed to run all jobs without delay.',
    constraints: ['1 <= jobs.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'jobs = [[1, 4], [2, 5], [7, 9]]', output: '2' },
      { title: 'Test Case 2', input: 'jobs = [[1, 3], [3, 6], [6, 9]]', output: '1' },
      { title: 'Test Case 3', input: 'jobs = [[0, 10], [1, 8], [2, 6]]', output: '3' },
      { title: 'Test Case 4', input: 'jobs = [[5, 12]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minProcessingCores(int[][] jobs) {
        int n = jobs.length;
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = jobs[i][0];
            e[i] = jobs[i][1];
        }
        Arrays.sort(s);
        Arrays.sort(e);
        int cur = 0, best = 0, j = 0;
        for (int st : s) {
            while (e[j] <= st) {
                cur--;
                j++;
            }
            cur++;
            best = Math.max(best, cur);
        }
        return best;
    }
}`,
    pythonSolution: `def minProcessingCores(jobs):
    starts = sorted(j[0] for j in jobs)
    ends = sorted(j[1] for j in jobs)
    cur = best = e = 0
    for s in starts:
        while ends[e] <= s:
            cur -= 1
            e += 1
        cur += 1
        if cur > best:
            best = cur
    return best`
  },
  {
    number: 26,
    title: 'Counterparty Exposure Matrix Spiral',
    fnName: 'spiralRiskMatrix',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> counterparty exposure matrix <code>matrix</code>, traverse and return all entries in clockwise spiral order.',
    constraints: ['1 <= m, n <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[1, 2, 3, 6, 9, 8, 7, 4, 5]' },
      { title: 'Test Case 2', input: 'matrix = [[10, 20, 30]]', output: '[10, 20, 30]' },
      { title: 'Test Case 3', input: 'matrix = [[1], [2], [3]]', output: '[1, 2, 3]' },
      { title: 'Test Case 4', input: 'matrix = [[1, 2], [3, 4]]', output: '[1, 2, 4, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> spiralRiskMatrix(int[][] matrix) {
        List<Integer> res = new ArrayList<>();
        int t = 0, b = matrix.length - 1, l = 0, r = matrix[0].length - 1;
        while (t <= b && l <= r) {
            for (int c = l; c <= r; c++) res.add(matrix[t][c]);
            t++;
            for (int row = t; row <= b; row++) res.add(matrix[row][r]);
            r--;
            if (t <= b) {
                for (int c = r; c >= l; c--) res.add(matrix[b][c]);
                b--;
            }
            if (l <= r) {
                for (int row = b; row >= t; row--) res.add(matrix[row][l]);
                l++;
            }
        }
        return res;
    }
}`,
    pythonSolution: `def spiralRiskMatrix(matrix):
    res = []
    t, b, l, r = 0, len(matrix) - 1, 0, len(matrix[0]) - 1
    while t <= b and l <= r:
        for c in range(l, r + 1):
            res.append(matrix[t][c])
        t += 1
        for row in range(t, b + 1):
            res.append(matrix[row][r])
        r -= 1
        if t <= b:
            for c in range(r, l - 1, -1):
                res.append(matrix[b][c])
            b -= 1
        if l <= r:
            for row in range(b, t - 1, -1):
                res.append(matrix[row][l])
            l += 1
    return res`
  },
  {
    number: 27,
    title: 'Rotated Ring-Buffer Tick Search',
    fnName: 'searchRotatedTicks',
    difficulty: 'Medium',
    description: 'A strictly increasing sequence of tick timestamps <code>ticks</code> was cyclically rotated at an unknown pivot. Find the index of <code>target</code> in <code>O(log n)</code> time, or return <code>-1</code> if absent.',
    constraints: ['1 <= ticks.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ticks = [40, 50, 60, 10, 20, 30], target = 10', output: '3' },
      { title: 'Test Case 2', input: 'ticks = [4, 5, 6, 7, 0, 1, 2], target = 3', output: '-1' },
      { title: 'Test Case 3', input: 'ticks = [1], target = 1', output: '0' },
      { title: 'Test Case 4', input: 'ticks = [5, 1, 3], target = 5', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int searchRotatedTicks(int[] ticks, int target) {
        int lo = 0, hi = ticks.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (ticks[mid] == target) return mid;
            if (ticks[lo] <= ticks[mid]) {
                if (ticks[lo] <= target && target < ticks[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {
                if (ticks[mid] < target && target <= ticks[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }
}`,
    pythonSolution: `def searchRotatedTicks(ticks, target):
    lo, hi = 0, len(ticks) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if ticks[mid] == target:
            return mid
        if ticks[lo] <= ticks[mid]:
            if ticks[lo] <= target < ticks[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if ticks[mid] < target <= ticks[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`
  },
  {
    number: 28,
    title: 'Subarray PnL Equals Target',
    fnName: 'countTargetPnlWindows',
    difficulty: 'Medium',
    description: 'Given signed daily PnL integers <code>pnl</code> and integer <code>target</code>, count the number of contiguous subarrays whose sum equals <code>target</code>.',
    constraints: ['1 <= pnl.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'pnl = [1, 1, 1], target = 2', output: '2' },
      { title: 'Test Case 2', input: 'pnl = [10, -10, 10, -10], target = 0', output: '4' },
      { title: 'Test Case 3', input: 'pnl = [3, 4, 7, 2, -3, 1, 4, 2], target = 7', output: '4' },
      { title: 'Test Case 4', input: 'pnl = [5], target = 10', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countTargetPnlWindows(int[] pnl, int target) {
        Map<Long, Integer> cnt = new HashMap<>();
        cnt.put(0L, 1);
        long pref = 0, ans = 0;
        for (int x : pnl) {
            pref += x;
            ans += cnt.getOrDefault(pref - target, 0);
            cnt.put(pref, cnt.getOrDefault(pref, 0) + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `def countTargetPnlWindows(pnl, target):
    cnt = {0: 1}
    pref = ans = 0
    for x in pnl:
        pref += x
        ans += cnt.get(pref - target, 0)
        cnt[pref] = cnt.get(pref, 0) + 1
    return ans`
  },
  {
    number: 29,
    title: 'Largest Order Book Depth Block',
    fnName: 'largestOrderHistogram',
    difficulty: 'Medium',
    description: 'Given resting order volumes at consecutive price levels <code>heights</code> (each level has unit width <code>1</code>), return the largest rectangular volume area that can fit under the histogram.',
    constraints: ['1 <= heights.length <= 10^5', '0 <= heights[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'heights = [2, 1, 5, 6, 2, 3]', output: '10' },
      { title: 'Test Case 2', input: 'heights = [2, 4]', output: '4' },
      { title: 'Test Case 3', input: 'heights = [5, 5, 5, 5]', output: '20' },
      { title: 'Test Case 4', input: 'heights = [0, 9, 0]', output: '9' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long largestOrderHistogram(int[] heights) {
        Deque<Integer> st = new ArrayDeque<>();
        long best = 0;
        int n = heights.length;
        for (int i = 0; i <= n; i++) {
            int h = (i == n) ? 0 : heights[i];
            while (!st.isEmpty() && heights[st.peek()] > h) {
                int height = heights[st.pop()];
                int w = st.isEmpty() ? i : i - st.peek() - 1;
                best = Math.max(best, (long) height * w);
            }
            st.push(i);
        }
        return best;
    }
}`,
    pythonSolution: `def largestOrderHistogram(heights):
    st = []
    best = 0
    for i in range(len(heights) + 1):
        h = 0 if i == len(heights) else heights[i]
        while st and heights[st[-1]] > h:
            height = heights[st.pop()]
            w = i if not st else i - st[-1] - 1
            if height * w > best:
                best = height * w
        st.append(i)
    return best`
  },
  {
    number: 30,
    title: 'K Nearest Colocation Gateways',
    fnName: 'kClosestServers',
    difficulty: 'Medium',
    description: 'Given server coordinates <code>coords</code> <code>[x, y]</code> relative to an exchange matching engine at <code>(0, 0)</code>, return the <code>k</code> closest servers sorted by Euclidean distance ascending (breaking ties by <code>x</code> ascending, then <code>y</code> ascending).',
    constraints: ['1 <= k <= coords.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'coords = [[3, 3], [5, -1], [-2, 4]], k = 2', output: '[[3, 3], [-2, 4]]' },
      { title: 'Test Case 2', input: 'coords = [[1, 3], [-2, 2]], k = 1', output: '[[-2, 2]]' },
      { title: 'Test Case 3', input: 'coords = [[1, 0], [0, 1]], k = 2', output: '[[0, 1], [1, 0]]' },
      { title: 'Test Case 4', input: 'coords = [[2, 2]], k = 1', output: '[[2, 2]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] kClosestServers(int[][] coords, int k) {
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
    pythonSolution: `def kClosestServers(coords, k):
    return sorted(coords, key=lambda p: (p[0] * p[0] + p[1] * p[1], p[0], p[1]))[:k]`
  },
  {
    number: 31,
    title: 'Minimum Swaps to Cluster Buy Orders',
    fnName: 'minSwapsGroupBuys',
    difficulty: 'Medium',
    description: 'Given a binary sequence <code>sides</code> (<code>1</code> for buy, <code>0</code> for sell), return the minimum number of swaps between any two positions needed to group all <code>1</code>s into a single contiguous block.',
    constraints: ['1 <= sides.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'sides = [1, 0, 1, 0, 1]', output: '1' },
      { title: 'Test Case 2', input: 'sides = [0, 0, 0, 1, 0]', output: '0' },
      { title: 'Test Case 3', input: 'sides = [1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1]', output: '3' },
      { title: 'Test Case 4', input: 'sides = [0, 0, 0]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int minSwapsGroupBuys(int[] sides) {
        int ones = 0;
        for (int s : sides) ones += s;
        if (ones <= 1) return 0;
        int cur = 0;
        for (int i = 0; i < ones; i++) cur += sides[i];
        int maxInWin = cur;
        for (int i = ones; i < sides.length; i++) {
            cur += sides[i] - sides[i - ones];
            if (cur > maxInWin) maxInWin = cur;
        }
        return ones - maxInWin;
    }
}`,
    pythonSolution: `def minSwapsGroupBuys(sides):
    ones = sum(sides)
    if ones <= 1:
        return 0
    cur = sum(sides[:ones])
    best = cur
    for i in range(ones, len(sides)):
        cur += sides[i] - sides[i - ones]
        if cur > best:
            best = cur
    return ones - best`
  },
  {
    number: 32,
    title: 'Clearing Ring Liquidity Circuit',
    fnName: 'canCompleteClearingCycle',
    difficulty: 'Medium',
    description: 'There are <code>n</code> clearing nodes in a ring. Node <code>i</code> supplies liquidity <code>inflow[i]</code> and requires cost <code>outflow[i]</code> to advance to node <code>(i + 1) % n</code>. Starting with <code>0</code> liquidity, return the smallest starting index <code>i</code> that allows completing a full clockwise cycle without negative liquidity, or <code>-1</code> if impossible.',
    constraints: ['1 <= inflow.length == outflow.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'inflow = [1, 2, 3, 4, 5], outflow = [3, 4, 5, 1, 2]', output: '3' },
      { title: 'Test Case 2', input: 'inflow = [2, 3, 4], outflow = [3, 4, 3]', output: '-1' },
      { title: 'Test Case 3', input: 'inflow = [5, 1, 2], outflow = [2, 3, 3]', output: '0' },
      { title: 'Test Case 4', input: 'inflow = [0], outflow = [0]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int canCompleteClearingCycle(int[] inflow, int[] outflow) {
        long total = 0, tank = 0;
        int start = 0;
        for (int i = 0; i < inflow.length; i++) {
            int diff = inflow[i] - outflow[i];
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
    pythonSolution: `def canCompleteClearingCycle(inflow, outflow):
    total = tank = start = 0
    for i, (inp, out) in enumerate(zip(inflow, outflow)):
        diff = inp - out
        total += diff
        tank += diff
        if tank < 0:
            start = i + 1
            tank = 0
    return start if total >= 0 else -1`
  },
  {
    number: 33,
    title: 'Ask-Book Level Price-Size Priority Sort',
    fnName: 'sortAskOrders',
    difficulty: 'Medium',
    description: 'Given ask limit orders <code>orders</code> as <code>[price, qty]</code>, sort them according to matching-engine priority: lowest <code>price</code> first, breaking price ties by largest <code>qty</code> first. Return the sorted list.',
    constraints: ['1 <= orders.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'orders = [[102, 50], [100, 20], [100, 80], [101, 40]]', output: '[[100, 80], [100, 20], [101, 40], [102, 50]]' },
      { title: 'Test Case 2', input: 'orders = [[50, 10], [50, 30], [50, 20]]', output: '[[50, 30], [50, 20], [50, 10]]' },
      { title: 'Test Case 3', input: 'orders = [[99, 100]]', output: '[[99, 100]]' },
      { title: 'Test Case 4', input: 'orders = [[10, 5], [9, 1]]', output: '[[9, 1], [10, 5]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] sortAskOrders(int[][] orders) {
        Arrays.sort(orders, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(b[1], a[1]));
        return orders;
    }
}`,
    pythonSolution: `def sortAskOrders(orders):
    return sorted(orders, key=lambda o: (o[0], -o[1]))`
  },
  {
    number: 34,
    title: 'Longest Balanced Buy-Sell Segment',
    fnName: 'longestBalancedBuySell',
    difficulty: 'Medium',
    description: 'Given a trade tape <code>sides</code> containing only <code>0</code> (sell) and <code>1</code> (buy), return the length of the longest contiguous subarray with an equal count of buys and sells.',
    constraints: ['1 <= sides.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'sides = [0, 1, 0, 0, 1, 1, 0]', output: '6' },
      { title: 'Test Case 2', input: 'sides = [1, 1, 1]', output: '0' },
      { title: 'Test Case 3', input: 'sides = [0, 1]', output: '2' },
      { title: 'Test Case 4', input: 'sides = [1, 0, 1, 1, 0, 0]', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestBalancedBuySell(int[] sides) {
        Map<Integer, Integer> first = new HashMap<>();
        first.put(0, -1);
        int bal = 0, best = 0;
        for (int i = 0; i < sides.length; i++) {
            bal += (sides[i] == 1 ? 1 : -1);
            if (first.containsKey(bal)) {
                best = Math.max(best, i - first.get(bal));
            } else {
                first.put(bal, i);
            }
        }
        return best;
    }
}`,
    pythonSolution: `def longestBalancedBuySell(sides):
    first = {0: -1}
    bal = best = 0
    for i, s in enumerate(sides):
        bal += 1 if s == 1 else -1
        if bal in first:
            if i - first[bal] > best:
                best = i - first[bal]
        else:
            first[bal] = i
    return best`
  },
  {
    number: 35,
    title: 'Intraday Price Dominance Span',
    fnName: 'computePriceSpans',
    difficulty: 'Medium',
    description: 'Given daily closing prices <code>prices</code>, compute for each day <code>i</code> the maximum number of consecutive days up to and including day <code>i</code> with price less than or equal to <code>prices[i]</code>.',
    constraints: ['1 <= prices.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [100, 80, 60, 70, 60, 75, 85]', output: '[1, 1, 1, 2, 1, 4, 6]' },
      { title: 'Test Case 2', input: 'prices = [10, 20, 30]', output: '[1, 2, 3]' },
      { title: 'Test Case 3', input: 'prices = [30, 20, 10]', output: '[1, 1, 1]' },
      { title: 'Test Case 4', input: 'prices = [50, 50, 50]', output: '[1, 2, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] computePriceSpans(int[] prices) {
        int n = prices.length;
        int[] span = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && prices[st.peek()] <= prices[i]) st.pop();
            span[i] = st.isEmpty() ? (i + 1) : (i - st.peek());
            st.push(i);
        }
        return span;
    }
}`,
    pythonSolution: `def computePriceSpans(prices):
    st = []
    span = []
    for i, p in enumerate(prices):
        while st and prices[st[-1]] <= p:
            st.pop()
        span.append(i + 1 if not st else i - st[-1])
        st.append(i)
    return span`
  },
  {
    number: 36,
    title: 'Counterparty Credit Contagion BFS',
    fnName: 'maxContagionSteps',
    difficulty: 'Medium',
    description: 'Given <code>n</code> institutions <code>0..n-1</code>, undirected credit links <code>edges</code> <code>[u, v]</code>, and initially distressed nodes <code>defaults</code>, distress spreads to all neighbors every day. Return the minimum days until every institution is affected, or <code>-1</code> if any institution remains unaffected.',
    constraints: ['1 <= n <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, edges = [[0, 1], [1, 2], [2, 3], [3, 4]], defaults = [0]', output: '4' },
      { title: 'Test Case 2', input: 'n = 4, edges = [[0, 1], [2, 3]], defaults = [0]', output: '-1' },
      { title: 'Test Case 3', input: 'n = 4, edges = [[0, 1], [1, 2], [2, 3]], defaults = [0, 3]', output: '1' },
      { title: 'Test Case 4', input: 'n = 1, edges = [], defaults = [0]', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxContagionSteps(int n, int[][] edges, int[] defaults) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            g.get(e[1]).add(e[0]);
        }
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        Deque<Integer> q = new ArrayDeque<>();
        for (int s : defaults) {
            if (dist[s] == -1) {
                dist[s] = 0;
                q.add(s);
            }
        }
        int seen = q.size(), maxD = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : g.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    maxD = Math.max(maxD, dist[v]);
                    seen++;
                    q.add(v);
                }
            }
        }
        return seen == n ? maxD : -1;
    }
}`,
    pythonSolution: `from collections import deque
def maxContagionSteps(n, edges, defaults):
    g = [[] for _ in range(n)]
    for u, v in edges:
        g[u].append(v)
        g[v].append(u)
    dist = [-1] * n
    q = deque()
    for s in defaults:
        if dist[s] == -1:
            dist[s] = 0
            q.append(s)
    seen = len(q)
    max_d = 0
    while q:
        u = q.popleft()
        for v in g[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                if dist[v] > max_d:
                    max_d = dist[v]
                seen += 1
                q.append(v)
    return max_d if seen == n else -1`
  },
  {
    number: 37,
    title: 'Settlement Leg Topological Sequence',
    fnName: 'settlementExecutionOrder',
    difficulty: 'Medium',
    description: 'Given <code>n</code> settlement legs <code>0..n-1</code> and prerequisite pairs <code>prereqs</code> where <code>[leg, req]</code> means <code>req</code> must settle before <code>leg</code>, return the lexicographically smallest valid settlement sequence, or <code>[]</code> if a dependency cycle creates a deadlock.',
    constraints: ['1 <= n <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, prereqs = [[1, 0], [2, 0], [3, 1], [3, 2]]', output: '[0, 1, 2, 3]' },
      { title: 'Test Case 2', input: 'n = 2, prereqs = [[0, 1], [1, 0]]', output: '[]' },
      { title: 'Test Case 3', input: 'n = 3, prereqs = [[0, 1], [1, 2]]', output: '[2, 1, 0]' },
      { title: 'Test Case 4', input: 'n = 2, prereqs = []', output: '[0, 1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] settlementExecutionOrder(int n, int[][] prereqs) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] p : prereqs) {
            g.get(p[1]).add(p[0]);
            indeg[p[0]]++;
        }
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) pq.add(i);
        int[] ans = new int[n];
        int idx = 0;
        while (!pq.isEmpty()) {
            int u = pq.poll();
            ans[idx++] = u;
            for (int v : g.get(u)) if (--indeg[v] == 0) pq.add(v);
        }
        return idx == n ? ans : new int[0];
    }
}`,
    pythonSolution: `import heapq
def settlementExecutionOrder(n, prereqs):
    g = [[] for _ in range(n)]
    indeg = [0] * n
    for leg, req in prereqs:
        g[req].append(leg)
        indeg[leg] += 1
    pq = [i for i in range(n) if indeg[i] == 0]
    heapq.heapify(pq)
    ans = []
    while pq:
        u = heapq.heappop(pq)
        ans.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                heapq.heappush(pq, v)
    return ans if len(ans) == n else []`
  },
  {
    number: 38,
    title: 'Negative-Weight FX Cycle Detection',
    fnName: 'hasCurrencyCycle',
    difficulty: 'Hard',
    description: 'Given <code>n</code> currencies <code>0..n-1</code> and directed log-transformed conversion edges <code>edges</code> <code>[u, v, w]</code> (which may be negative), return <code>true</code> if any negative-weight cycle exists in the currency graph (indicating risk-free FX arbitrage), else <code>false</code>.',
    constraints: ['1 <= n <= 500', '0 <= edges.length <= 5000'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 3, edges = [[0, 1, 2], [1, 2, -4], [2, 0, 1]]', output: 'true' },
      { title: 'Test Case 2', input: 'n = 3, edges = [[0, 1, 2], [1, 2, -1], [2, 0, 0]]', output: 'false' },
      { title: 'Test Case 3', input: 'n = 4, edges = [[1, 2, -5], [2, 1, 2]]', output: 'true' },
      { title: 'Test Case 4', input: 'n = 2, edges = []', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean hasCurrencyCycle(int n, int[][] edges) {
        long[] dist = new long[n];
        for (int i = 0; i < n; i++) {
            boolean updated = false;
            for (int[] e : edges) {
                if (dist[e[0]] + e[2] < dist[e[1]]) {
                    dist[e[1]] = dist[e[0]] + e[2];
                    updated = true;
                }
            }
            if (!updated) return false;
            if (i == n - 1) return true;
        }
        return false;
    }
}`,
    pythonSolution: `def hasCurrencyCycle(n, edges):
    dist = [0] * n
    for i in range(n):
        updated = False
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated:
            return False
        if i == n - 1:
            return True
    return False`
  },
  {
    number: 39,
    title: 'Fastest Order Routing Path',
    fnName: 'fastestRoutingTime',
    difficulty: 'Medium',
    description: 'Given <code>n</code> exchange venues <code>0..n-1</code> and directed latency links <code>links</code> <code>[u, v, ms]</code> with non-negative latencies, return the minimum latency in milliseconds from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 5 * 10^4', '0 <= ms <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, links = [[0, 1, 10], [0, 2, 3], [2, 1, 4], [1, 3, 2]], src = 0, dst = 3', output: '9' },
      { title: 'Test Case 2', input: 'n = 3, links = [[0, 1, 5]], src = 0, dst = 2', output: '-1' },
      { title: 'Test Case 3', input: 'n = 2, links = [[0, 1, 7]], src = 1, dst = 1', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, links = [[0, 1, 1], [1, 2, 2], [0, 2, 5]], src = 0, dst = 2', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long fastestRoutingTime(int n, int[][] links, int src, int dst) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] l : links) g.get(l[0]).add(new int[]{l[1], l[2]});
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
def fastestRoutingTime(n, links, src, dst):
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
    number: 40,
    title: 'Largest Counterparty Risk Cluster',
    fnName: 'largestRiskClusterSize',
    difficulty: 'Medium',
    description: 'Given <code>n</code> counterparties <code>0..n-1</code> and bilateral guarantee edges <code>edges</code> <code>[u, v]</code>, return the size of the largest connected risk cluster using Union-Find.',
    constraints: ['1 <= n <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 6, edges = [[0, 1], [1, 2], [3, 4]]', output: '3' },
      { title: 'Test Case 2', input: 'n = 5, edges = []', output: '1' },
      { title: 'Test Case 3', input: 'n = 4, edges = [[0, 1], [2, 3], [1, 2]]', output: '4' },
      { title: 'Test Case 4', input: 'n = 1, edges = []', output: '1' }
    ],
    javaSolution: `public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) {
            p[x] = p[p[x]];
            x = p[x];
        }
        return x;
    }
    public static int largestRiskClusterSize(int n, int[][] edges) {
        int[] p = new int[n], sz = new int[n];
        for (int i = 0; i < n; i++) { p[i] = i; sz[i] = 1; }
        int best = 1;
        for (int[] e : edges) {
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a != b) {
                p[b] = a;
                sz[a] += sz[b];
                if (sz[a] > best) best = sz[a];
            }
        }
        return best;
    }
}`,
    pythonSolution: `def largestRiskClusterSize(n, edges):
    p = list(range(n))
    sz = [1] * n
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    best = 1
    for u, v in edges:
        a, b = find(u), find(v)
        if a != b:
            p[b] = a
            sz[a] += sz[b]
            if sz[a] > best:
                best = sz[a]
    return best`
  },
  {
    number: 41,
    title: 'Running Trade Price Median Stream',
    fnName: 'runningMedianPrices',
    difficulty: 'Hard',
    description: 'Given a stream of non-negative trade execution prices <code>prices</code>, return an array of running medians after each trade. When the prefix has an odd count, return the middle element; when even, return the integer floor average <code>(mid1 + mid2) // 2</code>.',
    constraints: ['1 <= prices.length <= 5 * 10^4', '0 <= prices[i] <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [10, 20, 30, 40]', output: '[10, 15, 20, 25]' },
      { title: 'Test Case 2', input: 'prices = [5, 15, 1, 3]', output: '[5, 10, 5, 4]' },
      { title: 'Test Case 3', input: 'prices = [100]', output: '[100]' },
      { title: 'Test Case 4', input: 'prices = [2, 4, 6]', output: '[2, 3, 4]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] runningMedianPrices(int[] prices) {
        PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> hi = new PriorityQueue<>();
        int[] res = new int[prices.length];
        for (int i = 0; i < prices.length; i++) {
            lo.add(prices[i]);
            hi.add(lo.poll());
            if (hi.size() > lo.size()) lo.add(hi.poll());
            if (lo.size() > hi.size()) res[i] = lo.peek();
            else res[i] = (lo.peek() + hi.peek()) / 2;
        }
        return res;
    }
}`,
    pythonSolution: `import heapq
def runningMedianPrices(prices):
    lo, hi = [], []
    res = []
    for p in prices:
        heapq.heappush(lo, -p)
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
    number: 42,
    title: 'Portfolio Book Max Subtree Exposure',
    fnName: 'maxSubtreeExposure',
    difficulty: 'Medium',
    description: 'A portfolio hierarchy is given as a level-order binary tree array <code>nodes</code> (<code>null</code> for missing slots, integer exposures may be negative). Return the maximum total exposure across any non-empty subtree.',
    constraints: ['1 <= nodes.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'nodes = [-10, 5, 8, -2, 6, null, -1]', output: '9' },
      { title: 'Test Case 2', input: 'nodes = [1, 2, 3]', output: '6' },
      { title: 'Test Case 3', input: 'nodes = [-5, -2, -3]', output: '-2' },
      { title: 'Test Case 4', input: 'nodes = [10, -3, -2, 5, 4]', output: '14' }
    ],
    javaSolution: `public class Solution {
    private static long best;
    private static long dfs(Integer[] nodes, int idx) {
        if (idx >= nodes.length || nodes[idx] == null) return 0;
        long sum = nodes[idx] + dfs(nodes, 2 * idx + 1) + dfs(nodes, 2 * idx + 2);
        if (sum > best) best = sum;
        return sum;
    }
    public static long maxSubtreeExposure(Integer[] nodes) {
        best = Long.MIN_VALUE;
        dfs(nodes, 0);
        return best;
    }
}`,
    pythonSolution: `def maxSubtreeExposure(nodes):
    best = [float('-inf')]
    def dfs(idx):
        if idx >= len(nodes) or nodes[idx] is None:
            return 0
        s = nodes[idx] + dfs(2 * idx + 1) + dfs(2 * idx + 2)
        if s > best[0]:
            best[0] = s
        return s
    dfs(0)
    return best[0]`
  },
  {
    number: 43,
    title: 'Capital-Constrained Portfolio Knapsack',
    fnName: 'maxPortfolioReturn',
    difficulty: 'Medium',
    description: 'Given candidate investment sleeves with capital requirements <code>costs</code>, expected returns <code>returns</code>, and total available capital <code>budget</code>, select at most one of each sleeve to maximize total expected return without exceeding <code>budget</code>.',
    constraints: ['1 <= costs.length == returns.length <= 200', '0 <= budget <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'costs = [3, 4, 5], returns = [30, 50, 60], budget = 8', output: '90' },
      { title: 'Test Case 2', input: 'costs = [2, 3, 4], returns = [10, 20, 30], budget = 5', output: '30' },
      { title: 'Test Case 3', input: 'costs = [10], returns = [100], budget = 5', output: '0' },
      { title: 'Test Case 4', input: 'costs = [1, 2, 3], returns = [15, 25, 35], budget = 6', output: '75' }
    ],
    javaSolution: `public class Solution {
    public static int maxPortfolioReturn(int[] costs, int[] returns, int budget) {
        int[] dp = new int[budget + 1];
        for (int i = 0; i < costs.length; i++) {
            int c = costs[i], r = returns[i];
            for (int b = budget; b >= c; b--) {
                dp[b] = Math.max(dp[b], dp[b - c] + r);
            }
        }
        return dp[budget];
    }
}`,
    pythonSolution: `def maxPortfolioReturn(costs, returns, budget):
    dp = [0] * (budget + 1)
    for c, r in zip(costs, returns):
        for b in range(budget, c - 1, -1):
            if dp[b - c] + r > dp[b]:
                dp[b] = dp[b - c] + r
    return dp[budget]`
  },
  {
    number: 44,
    title: 'Maximum Profit with Two Trade Roundtrips',
    fnName: 'maxTwoTradesProfit',
    difficulty: 'Hard',
    description: 'Given daily equity prices <code>prices</code>, you may complete at most two non-overlapping buy-then-sell transactions (you must sell before buying again). Return the maximum total profit achievable.',
    constraints: ['1 <= prices.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'prices = [3, 3, 5, 0, 0, 3, 1, 4]', output: '6' },
      { title: 'Test Case 2', input: 'prices = [1, 2, 3, 4, 5]', output: '4' },
      { title: 'Test Case 3', input: 'prices = [7, 6, 4, 3, 1]', output: '0' },
      { title: 'Test Case 4', input: 'prices = [10, 20, 5, 30]', output: '35' }
    ],
    javaSolution: `public class Solution {
    public static int maxTwoTradesProfit(int[] prices) {
        int buy1 = Integer.MIN_VALUE, sell1 = 0;
        int buy2 = Integer.MIN_VALUE, sell2 = 0;
        for (int p : prices) {
            buy1 = Math.max(buy1, -p);
            sell1 = Math.max(sell1, buy1 + p);
            buy2 = Math.max(buy2, sell1 - p);
            sell2 = Math.max(sell2, buy2 + p);
        }
        return sell2;
    }
}`,
    pythonSolution: `def maxTwoTradesProfit(prices):
    buy1 = buy2 = float('-inf')
    sell1 = sell2 = 0
    for p in prices:
        buy1 = max(buy1, -p)
        sell1 = max(sell1, buy1 + p)
        buy2 = max(buy2, sell1 - p)
        sell2 = max(sell2, buy2 + p)
    return sell2`
  },
  {
    number: 45,
    title: 'Longest Rising Yield Subsequence',
    fnName: 'longestRisingYields',
    difficulty: 'Medium',
    description: 'Given quarterly yield observations <code>yields</code>, return the length of the longest strictly increasing subsequence in <code>O(n log n)</code> time.',
    constraints: ['1 <= yields.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'yields = [10, 9, 2, 5, 3, 7, 101, 18]', output: '4' },
      { title: 'Test Case 2', input: 'yields = [0, 1, 0, 3, 2, 3]', output: '4' },
      { title: 'Test Case 3', input: 'yields = [7, 7, 7, 7]', output: '1' },
      { title: 'Test Case 4', input: 'yields = [5, 4, 3, 2]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestRisingYields(int[] yields) {
        int[] tails = new int[yields.length];
        int len = 0;
        for (int y : yields) {
            int lo = 0, hi = len;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (tails[mid] < y) lo = mid + 1;
                else hi = mid;
            }
            tails[lo] = y;
            if (lo == len) len++;
        }
        return len;
    }
}`,
    pythonSolution: `from bisect import bisect_left
def longestRisingYields(yields):
    tails = []
    for y in yields:
        idx = bisect_left(tails, y)
        if idx == len(tails):
            tails.append(y)
        else:
            tails[idx] = y
    return len(tails)`
  },
  {
    number: 46,
    title: 'Minimum Cost Inter-Desk Clearing Mesh',
    fnName: 'minClearingMeshCost',
    difficulty: 'Hard',
    description: 'Given <code>n</code> clearinghouses <code>0..n-1</code> and bidirectional fiber link options <code>links</code> <code>[u, v, cost]</code>, return the minimum spanning tree cost to connect all clearinghouses, or <code>-1</code> if they cannot all be connected.',
    constraints: ['1 <= n <= 2 * 10^4', '0 <= links.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, links = [[0, 1, 3], [1, 2, 4], [2, 3, 2], [0, 3, 10], [0, 2, 5]]', output: '9' },
      { title: 'Test Case 2', input: 'n = 3, links = [[0, 1, 10]]', output: '-1' },
      { title: 'Test Case 3', input: 'n = 1, links = []', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, links = [[0, 1, 2], [1, 2, 2], [0, 2, 1]]', output: '3' }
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
    public static long minClearingMeshCost(int n, int[][] links) {
        if (n <= 1) return 0;
        Arrays.sort(links, Comparator.comparingInt(a -> a[2]));
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        long total = 0;
        int edges = 0;
        for (int[] e : links) {
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a != b) {
                p[a] = b;
                total += e[2];
                if (++edges == n - 1) return total;
            }
        }
        return -1;
    }
}`,
    pythonSolution: `def minClearingMeshCost(n, links):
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
    title: 'Optimal Non-Overlapping Desk Deals',
    fnName: 'maxDeskProfitSchedule',
    difficulty: 'Hard',
    description: 'Given candidate block trades <code>jobs</code> as <code>[start, end, profit]</code> (trades sharing only an endpoint <code>end &lt;= nextStart</code> are compatible), return the maximum total profit achievable.',
    constraints: ['1 <= jobs.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'jobs = [[1, 3, 50], [2, 4, 10], [3, 5, 40], [3, 6, 70]]', output: '120' },
      { title: 'Test Case 2', input: 'jobs = [[1, 2, 20], [2, 3, 30], [3, 4, 40]]', output: '90' },
      { title: 'Test Case 3', input: 'jobs = [[1, 10, 100], [2, 3, 40], [4, 5, 40]]', output: '100' },
      { title: 'Test Case 4', input: 'jobs = [[1, 4, 25]]', output: '25' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long maxDeskProfitSchedule(int[][] jobs) {
        int n = jobs.length;
        Arrays.sort(jobs, Comparator.comparingInt(a -> a[1]));
        int[] ends = new int[n];
        for (int i = 0; i < n; i++) ends[i] = jobs[i][1];
        long[] dp = new long[n + 1];
        for (int i = 0; i < n; i++) {
            int s = jobs[i][0], p = jobs[i][2];
            int lo = 0, hi = i;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ends[mid] <= s) lo = mid + 1;
                else hi = mid;
            }
            dp[i + 1] = Math.max(dp[i], dp[lo] + p);
        }
        return dp[n];
    }
}`,
    pythonSolution: `from bisect import bisect_right
def maxDeskProfitSchedule(jobs):
    jobs = sorted(jobs, key=lambda x: x[1])
    ends = [j[1] for j in jobs]
    dp = [0] * (len(jobs) + 1)
    for i, (s, e, p) in enumerate(jobs):
        prev = bisect_right(ends, s, 0, i)
        dp[i + 1] = max(dp[i], dp[prev] + p)
    return dp[-1]`
  },
  {
    number: 48,
    title: 'Ticker Symbol Word Ladder Distance',
    fnName: 'minTickerTransformSteps',
    difficulty: 'Hard',
    description: 'Given two equal-length ticker codes <code>beginWord</code> and <code>endWord</code> and a dictionary <code>wordList</code>, return the number of words in the shortest transformation sequence from <code>beginWord</code> to <code>endWord</code> changing one character at a time (each intermediate word must be in <code>wordList</code>), or <code>0</code> if impossible.',
    constraints: ['1 <= beginWord.length <= 10', '1 <= wordList.length <= 5000'],
    testCases: [
      { title: 'Test Case 1', input: 'beginWord = "HIT", endWord = "COG", wordList = ["HOT", "DOT", "DOG", "LOT", "LOG", "COG"]', output: '5' },
      { title: 'Test Case 2', input: 'beginWord = "HIT", endWord = "COG", wordList = ["HOT", "DOT", "DOG", "LOT", "LOG"]', output: '0' },
      { title: 'Test Case 3', input: 'beginWord = "MS", endWord = "GS", wordList = ["GS"]', output: '2' },
      { title: 'Test Case 4', input: 'beginWord = "AAA", endWord = "CCC", wordList = ["AAB", "ABB", "BBB"]', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minTickerTransformSteps(String beginWord, String endWord, String[] wordList) {
        Set<String> dict = new HashSet<>(Arrays.asList(wordList));
        if (!dict.contains(endWord)) return 0;
        Deque<String> q = new ArrayDeque<>();
        q.add(beginWord);
        Set<String> vis = new HashSet<>();
        vis.add(beginWord);
        int steps = 1;
        while (!q.isEmpty()) {
            int sz = q.size();
            for (int s = 0; s < sz; s++) {
                String cur = q.poll();
                if (cur.equals(endWord)) return steps;
                char[] arr = cur.toCharArray();
                for (int i = 0; i < arr.length; i++) {
                    char orig = arr[i];
                    for (char c = 'A'; c <= 'Z'; c++) {
                        arr[i] = c;
                        String nxt = new String(arr);
                        if (dict.contains(nxt) && vis.add(nxt)) q.add(nxt);
                    }
                    arr[i] = orig;
                }
            }
            steps++;
        }
        return 0;
    }
}`,
    pythonSolution: `from collections import deque
def minTickerTransformSteps(beginWord, endWord, wordList):
    wordSet = set(wordList)
    if endWord not in wordSet:
        return 0
    q = deque([(beginWord, 1)])
    vis = {beginWord}
    while q:
        word, steps = q.popleft()
        if word == endWord:
            return steps
        for i in range(len(word)):
            for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
                nxt = word[:i] + c + word[i+1:]
                if nxt in wordSet and nxt not in vis:
                    vis.add(nxt)
                    q.append((nxt, steps + 1))
    return 0`
  },
  {
    number: 49,
    title: 'K-th Largest Block Trade Volume',
    fnName: 'kthLargestTradeSize',
    difficulty: 'Medium',
    description: 'Given block trade volumes <code>sizes</code> and integer <code>k</code>, return the <code>k</code>-th largest trade volume (in sorted descending order, counting duplicates).',
    constraints: ['1 <= k <= sizes.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'sizes = [3, 2, 1, 5, 6, 4], k = 2', output: '5' },
      { title: 'Test Case 2', input: 'sizes = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4', output: '4' },
      { title: 'Test Case 3', input: 'sizes = [100], k = 1', output: '100' },
      { title: 'Test Case 4', input: 'sizes = [10, 10, 10], k = 2', output: '10' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int kthLargestTradeSize(int[] sizes, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int s : sizes) {
            pq.add(s);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }
}`,
    pythonSolution: `import heapq
def kthLargestTradeSize(sizes, k):
    pq = []
    for s in sizes:
        heapq.heappush(pq, s)
        if len(pq) > k:
            heapq.heappop(pq)
    return pq[0]`
  },
  {
    number: 50,
    title: 'Market Data LFU Quote Cache',
    fnName: 'simulateLfuCache',
    difficulty: 'Hard',
    description: 'Simulate a Least-Frequently-Used (LFU) cache of capacity <code>cap</code> processing operations <code>ops</code> (<code>["PUT", key, val]</code> or <code>["GET", key]</code>). On capacity eviction, evict the key with minimum access frequency, breaking ties by least recently used. Return a list of all <code>GET</code> results (<code>-1</code> on miss).',
    constraints: ['1 <= cap <= 1000', '1 <= ops.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'cap = 2, ops = [["PUT", 1, 10], ["PUT", 2, 20], ["GET", 1], ["PUT", 3, 30], ["GET", 2], ["GET", 3]]', output: '[10, -1, 30]' },
      { title: 'Test Case 2', input: 'cap = 2, ops = [["PUT", 1, 1], ["PUT", 2, 2], ["GET", 1], ["GET", 1], ["PUT", 3, 3], ["GET", 2], ["PUT", 4, 4], ["GET", 3], ["GET", 4]]', output: '[1, 1, -1, -1, 4]' },
      { title: 'Test Case 3', input: 'cap = 1, ops = [["PUT", 1, 5], ["PUT", 1, 9], ["GET", 1], ["PUT", 2, 8], ["GET", 1]]', output: '[9, -1]' },
      { title: 'Test Case 4', input: 'cap = 2, ops = [["GET", 7], ["PUT", 7, 70], ["GET", 7]]', output: '[-1, 70]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static List<Integer> simulateLfuCache(int cap, Object[][] ops) {
        Map<Integer, Integer> val = new HashMap<>();
        Map<Integer, Integer> freq = new HashMap<>();
        Map<Integer, LinkedHashSet<Integer>> buckets = new HashMap<>();
        int minF = 0;
        List<Integer> out = new ArrayList<>();
        for (Object[] op : ops) {
            String cmd = (String) op[0];
            int k = ((Number) op[1]).intValue();
            if ("GET".equals(cmd)) {
                if (!val.containsKey(k)) { out.add(-1); continue; }
                int f = freq.get(k);
                buckets.get(f).remove(k);
                if (f == minF && buckets.get(f).isEmpty()) minF++;
                freq.put(k, f + 1);
                buckets.computeIfAbsent(f + 1, x -> new LinkedHashSet<>()).add(k);
                out.add(val.get(k));
            } else {
                int v = ((Number) op[2]).intValue();
                if (val.containsKey(k)) {
                    val.put(k, v);
                    int f = freq.get(k);
                    buckets.get(f).remove(k);
                    if (f == minF && buckets.get(f).isEmpty()) minF++;
                    freq.put(k, f + 1);
                    buckets.computeIfAbsent(f + 1, x -> new LinkedHashSet<>()).add(k);
                } else {
                    if (val.size() == cap) {
                        int evict = buckets.get(minF).iterator().next();
                        buckets.get(minF).remove(evict);
                        val.remove(evict);
                        freq.remove(evict);
                    }
                    val.put(k, v);
                    freq.put(k, 1);
                    minF = 1;
                    buckets.computeIfAbsent(1, x -> new LinkedHashSet<>()).add(k);
                }
            }
        }
        return out;
    }
}`,
    pythonSolution: `from collections import defaultdict, OrderedDict
def simulateLfuCache(cap, ops):
    val = {}
    freq = {}
    buckets = defaultdict(OrderedDict)
    min_f = 0
    out = []
    def touch(k):
        nonlocal min_f
        f = freq[k]
        del buckets[f][k]
        if f == min_f and not buckets[f]:
            min_f += 1
        freq[k] = f + 1
        buckets[f + 1][k] = None
    for op in ops:
        if op[0] == "GET":
            k = op[1]
            if k not in val:
                out.append(-1)
            else:
                touch(k)
                out.append(val[k])
        else:
            k, v = op[1], op[2]
            if k in val:
                val[k] = v
                touch(k)
            else:
                if len(val) == cap:
                    evict, _ = buckets[min_f].popitem(last=False)
                    del val[evict]
                    del freq[evict]
                val[k] = v
                freq[k] = 1
                min_f = 1
                buckets[1][k] = None
    return out`
  }
];
