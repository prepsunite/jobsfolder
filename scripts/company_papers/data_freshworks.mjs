export const FRESHWORKS_QUESTIONS = [
  {
    number: 1,
    title: 'Ticket Subject Hashtag Extractor',
    fnName: 'extractHashtagTokens',
    difficulty: 'Easy',
    description: 'Freshdesk ticket subjects contain inline tags starting with <code>#</code> followed by one or more lowercase alphanumeric characters. Given space-separated string <code>s</code>, extract all valid tag names (without <code>#</code>) in order of appearance, or return <code>["none"]</code> if no valid tag exists.',
    constraints: ['1 <= s.length <= 1000'],
    testCases: [
      { title: 'Test Case 1', input: 's = "Billing #urgent error on #sso login"', output: '["urgent", "sso"]' },
      { title: 'Test Case 2', input: 's = "Customer cannot reset password"', output: '["none"]' },
      { title: 'Test Case 3', input: 's = "#p1 #api2 #"', output: '["p1", "api2"]' },
      { title: 'Test Case 4', input: 's = "Re: #invoice42"', output: '["invoice42"]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String[] extractHashtagTokens(String s) {
        List<String> tags = new ArrayList<>();
        for (String tok : s.split(" ")) {
            if (tok.length() >= 2 && tok.charAt(0) == '#') {
                String body = tok.substring(1);
                boolean ok = true;
                for (int i = 0; i < body.length(); i++) {
                    char c = body.charAt(i);
                    if (!((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9'))) { ok = false; break; }
                }
                if (ok) tags.add(body);
            }
        }
        if (tags.isEmpty()) return new String[]{"none"};
        return tags.toArray(new String[0]);
    }
}`,
    pythonSolution: `def extractHashtagTokens(s):
    tags = []
    for tok in s.split(' '):
        if len(tok) >= 2 and tok[0] == '#' and all(c.isascii() and (c.islower() or c.isdigit()) for c in tok[1:]):
            tags.append(tok[1:])
    return tags if tags else ['none']`
  },
  {
    number: 2,
    title: 'Multi-Tenant SLA Breach Counter',
    fnName: 'countSlaBreaches',
    difficulty: 'Easy',
    description: 'Given ticket first-response durations <code>times</code> and tenant SLA thresholds <code>slas</code>, a ticket breaches SLA if <code>times[i] &gt; slas[i]</code>. Return total SLA breaches.',
    constraints: ['1 <= times.length == slas.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'times = [15, 45, 30, 60], slas = [20, 30, 30, 40]', output: '2' },
      { title: 'Test Case 2', input: 'times = [10, 20], slas = [10, 20]', output: '0' },
      { title: 'Test Case 3', input: 'times = [100], slas = [50]', output: '1' },
      { title: 'Test Case 4', input: 'times = [5, 8, 12], slas = [10, 10, 10]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int countSlaBreaches(int[] times, int[] slas) {
        int breaches = 0;
        for (int i = 0; i < times.length; i++) {
            if (times[i] > slas[i]) breaches++;
        }
        return breaches;
    }
}`,
    pythonSolution: `def countSlaBreaches(times, slas):
    return sum(1 for t, s in zip(times, slas) if t > s)`
  },
  {
    number: 3,
    title: 'Webhook Event Stream Deduplicator',
    fnName: 'dedupEventIds',
    difficulty: 'Easy',
    description: 'Freshworks webhook delivery guarantees at-least-once semantics. Given incoming integer event IDs <code>events</code>, return an array keeping only the first occurrence of each ID in original arrival order.',
    constraints: ['1 <= events.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'events = [101, 202, 101, 303, 202]', output: '[101, 202, 303]' },
      { title: 'Test Case 2', input: 'events = [7, 7, 7]', output: '[7]' },
      { title: 'Test Case 3', input: 'events = [1, 2, 3]', output: '[1, 2, 3]' },
      { title: 'Test Case 4', input: 'events = [99]', output: '[99]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] dedupEventIds(int[] events) {
        Set<Integer> seen = new HashSet<>();
        List<Integer> out = new ArrayList<>();
        for (int e : events) {
            if (seen.add(e)) out.add(e);
        }
        int[] res = new int[out.size()];
        for (int i = 0; i < out.size(); i++) res[i] = out.get(i);
        return res;
    }
}`,
    pythonSolution: `def dedupEventIds(events):
    seen = set()
    out = []
    for e in events:
        if e not in seen:
            seen.add(e)
            out.append(e)
    return out`
  },
  {
    number: 4,
    title: 'Agent Shift Overlap Bitmask',
    fnName: 'countSharedShiftHours',
    difficulty: 'Easy',
    description: 'Two support agents have 24-hour availability schedules encoded as integer bitmasks <code>agentA</code> and <code>agentB</code> (bit <code>h</code> = <code>1</code> means online at hour <code>h</code>). Return the number of hours where both agents are simultaneously online.',
    constraints: ['0 <= agentA, agentB < 2^24'],
    testCases: [
      { title: 'Test Case 1', input: 'agentA = 15, agentB = 12', output: '2' },
      { title: 'Test Case 2', input: 'agentA = 255, agentB = 0', output: '0' },
      { title: 'Test Case 3', input: 'agentA = 7, agentB = 7', output: '3' },
      { title: 'Test Case 4', input: 'agentA = 10, agentB = 5', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int countSharedShiftHours(int agentA, int agentB) {
        return Integer.bitCount(agentA & agentB);
    }
}`,
    pythonSolution: `def countSharedShiftHours(agentA, agentB):
    return (agentA & agentB).bit_count()`
  },
  {
    number: 5,
    title: 'Ticket Volume Running Peak Load',
    fnName: 'runningPeakLoad',
    difficulty: 'Easy',
    description: 'Given hourly incoming support ticket counts <code>counts</code>, return an array <code>peaks</code> where <code>peaks[i]</code> is the maximum ticket count observed from hour <code>0</code> through hour <code>i</code>.',
    constraints: ['1 <= counts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'counts = [12, 8, 25, 19, 30]', output: '[12, 12, 25, 25, 30]' },
      { title: 'Test Case 2', input: 'counts = [5, 4, 3, 2]', output: '[5, 5, 5, 5]' },
      { title: 'Test Case 3', input: 'counts = [42]', output: '[42]' },
      { title: 'Test Case 4', input: 'counts = [0, 1, 0, 2]', output: '[0, 1, 1, 2]' }
    ],
    javaSolution: `public class Solution {
    public static int[] runningPeakLoad(int[] counts) {
        int[] res = new int[counts.length];
        int mx = Integer.MIN_VALUE;
        for (int i = 0; i < counts.length; i++) {
            mx = Math.max(mx, counts[i]);
            res[i] = mx;
        }
        return res;
    }
}`,
    pythonSolution: `def runningPeakLoad(counts):
    mx = float('-inf')
    res = []
    for c in counts:
        if c > mx:
            mx = c
        res.append(mx)
    return res`
  },
  {
    number: 6,
    title: 'Tenant Subdomain Slug Validator',
    fnName: 'isValidTenantSlug',
    difficulty: 'Easy',
    description: 'A Freshworks tenant subdomain <code>slug</code> is valid if its length is between <code>3</code> and <code>20</code> inclusive, contains only lowercase ASCII letters, digits, or hyphens (<code>-</code>), starts and ends with an alphanumeric character, and contains no consecutive hyphens (<code>--</code>). Return <code>true</code> or <code>false</code>.',
    constraints: ['1 <= slug.length <= 50'],
    testCases: [
      { title: 'Test Case 1', input: 'slug = "acme-corp-01"', output: 'true' },
      { title: 'Test Case 2', input: 'slug = "-acme"', output: 'false' },
      { title: 'Test Case 3', input: 'slug = "ab"', output: 'false' },
      { title: 'Test Case 4', input: 'slug = "my--tenant"', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean isValidTenantSlug(String slug) {
        int n = slug.length();
        if (n < 3 || n > 20 || slug.contains("--")) return false;
        for (int i = 0; i < n; i++) {
            char c = slug.charAt(i);
            boolean alnum = (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9');
            if (!alnum && c != '-') return false;
            if ((i == 0 || i == n - 1) && !alnum) return false;
        }
        return true;
    }
}`,
    pythonSolution: `def isValidTenantSlug(slug):
    if not (3 <= len(slug) <= 20) or '--' in slug:
        return False
    if not slug[0].isalnum() or not slug[-1].isalnum():
        return False
    return all(c.isascii() and (c.islower() or c.isdigit() or c == '-') for c in slug)`
  },
  {
    number: 7,
    title: 'Inverted Index Exact Keyword Match',
    fnName: 'findMatchingTickets',
    difficulty: 'Easy',
    description: 'Given lowercase ticket descriptions <code>docs</code> (space-separated tokens) and a search token <code>word</code>, return a sorted list of 0-based ticket indices containing <code>word</code> as an exact token.',
    constraints: ['1 <= docs.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'docs = ["login failed", "invoice pdf", "sso login error"], word = "login"', output: '[0, 2]' },
      { title: 'Test Case 2', input: 'docs = ["resetting password", "reset"], word = "reset"', output: '[1]' },
      { title: 'Test Case 3', input: 'docs = ["api timeout", "webhook retry"], word = "refund"', output: '[]' },
      { title: 'Test Case 4', input: 'docs = ["sso"], word = "sso"', output: '[0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] findMatchingTickets(String[] docs, String word) {
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < docs.length; i++) {
            for (String tok : docs[i].split(" ")) {
                if (tok.equals(word)) { res.add(i); break; }
            }
        }
        int[] out = new int[res.size()];
        for (int i = 0; i < res.size(); i++) out[i] = res.get(i);
        return out;
    }
}`,
    pythonSolution: `def findMatchingTickets(docs, word):
    return [i for i, d in enumerate(docs) if word in d.split(' ')]`
  },
  {
    number: 8,
    title: 'Round-Robin Support Queue Assignment',
    fnName: 'assignTicketsRoundRobin',
    difficulty: 'Easy',
    description: 'Given <code>k</code> agents (<code>0..k-1</code>) and ticket workload points <code>loads</code>, ticket <code>i</code> is routed to agent <code>i % k</code>. Return an array of length <code>k</code> giving total assigned workload per agent.',
    constraints: ['1 <= k <= 10^4', '1 <= loads.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'k = 3, loads = [5, 2, 8, 4, 1]', output: '[9, 3, 8]' },
      { title: 'Test Case 2', input: 'k = 4, loads = [10, 20]', output: '[10, 20, 0, 0]' },
      { title: 'Test Case 3', input: 'k = 1, loads = [3, 6, 9]', output: '[18]' },
      { title: 'Test Case 4', input: 'k = 2, loads = [7, 3, 5, 5]', output: '[12, 8]' }
    ],
    javaSolution: `public class Solution {
    public static long[] assignTicketsRoundRobin(int k, int[] loads) {
        long[] totals = new long[k];
        for (int i = 0; i < loads.length; i++) {
            totals[i % k] += loads[i];
        }
        return totals;
    }
}`,
    pythonSolution: `def assignTicketsRoundRobin(k, loads):
    totals = [0] * k
    for i, w in enumerate(loads):
        totals[i % k] += w
    return totals`
  },
  {
    number: 9,
    title: 'Ticket Priority Tier Histogram',
    fnName: 'countByPriorityTier',
    difficulty: 'Easy',
    description: 'Given numeric urgency scores <code>scores</code> (<code>0..100</code>), classify each into <code>[low, medium, high, urgent]</code> where low is <code>&lt; 25</code>, medium is <code>25..49</code>, high is <code>50..74</code>, and urgent is <code>&gt;= 75</code>. Return the 4-element count array.',
    constraints: ['1 <= scores.length <= 10^5', '0 <= scores[i] <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'scores = [10, 25, 50, 75, 99, 49]', output: '[1, 2, 1, 2]' },
      { title: 'Test Case 2', input: 'scores = [0, 24]', output: '[2, 0, 0, 0]' },
      { title: 'Test Case 3', input: 'scores = [100]', output: '[0, 0, 0, 1]' },
      { title: 'Test Case 4', input: 'scores = [30, 60, 80]', output: '[0, 1, 1, 1]' }
    ],
    javaSolution: `public class Solution {
    public static int[] countByPriorityTier(int[] scores) {
        int[] hist = new int[4];
        for (int s : scores) {
            if (s < 25) hist[0]++;
            else if (s < 50) hist[1]++;
            else if (s < 75) hist[2]++;
            else hist[3]++;
        }
        return hist;
    }
}`,
    pythonSolution: `def countByPriorityTier(scores):
    hist = [0, 0, 0, 0]
    for s in scores:
        if s < 25: hist[0] += 1
        elif s < 50: hist[1] += 1
        elif s < 75: hist[2] += 1
        else: hist[3] += 1
    return hist`
  },
  {
    number: 10,
    title: 'Webhook Payload Field Diff Counter',
    fnName: 'countChangedFields',
    difficulty: 'Easy',
    description: 'Given two lists of <code>"key:value"</code> strings <code>oldPairs</code> and <code>newPairs</code> (each list has unique keys), return the total number of keys that were added, removed, or whose value changed.',
    constraints: ['0 <= oldPairs.length, newPairs.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'oldPairs = ["status:open", "prio:low", "tier:1"], newPairs = ["status:closed", "prio:low", "owner:ram"]', output: '3' },
      { title: 'Test Case 2', input: 'oldPairs = ["a:1", "b:2"], newPairs = ["b:2", "a:1"]', output: '0' },
      { title: 'Test Case 3', input: 'oldPairs = [], newPairs = ["k:v"]', output: '1' },
      { title: 'Test Case 4', input: 'oldPairs = ["x:1"], newPairs = []', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countChangedFields(String[] oldPairs, String[] newPairs) {
        Map<String, String> mOld = new HashMap<>(), mNew = new HashMap<>();
        for (String p : oldPairs) {
            int idx = p.indexOf(':');
            mOld.put(p.substring(0, idx), p.substring(idx + 1));
        }
        for (String p : newPairs) {
            int idx = p.indexOf(':');
            mNew.put(p.substring(0, idx), p.substring(idx + 1));
        }
        int diff = 0;
        for (String k : mOld.keySet()) {
            if (!mNew.containsKey(k) || !mNew.get(k).equals(mOld.get(k))) diff++;
        }
        for (String k : mNew.keySet()) {
            if (!mOld.containsKey(k)) diff++;
        }
        return diff;
    }
}`,
    pythonSolution: `def countChangedFields(oldPairs, newPairs):
    m_old = dict(p.split(':', 1) for p in oldPairs)
    m_new = dict(p.split(':', 1) for p in newPairs)
    keys = set(m_old) | set(m_new)
    return sum(1 for k in keys if m_old.get(k) != m_new.get(k))`
  },
  {
    number: 11,
    title: 'First Single-Ticket Customer',
    fnName: 'firstUniqueRequester',
    difficulty: 'Easy',
    description: 'Given chronological requester IDs <code>reqs</code> from incoming support chats, return the first requester ID that appears exactly once across the entire array, or <code>-1</code> if every requester has multiple tickets.',
    constraints: ['1 <= reqs.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'reqs = [10, 20, 10, 30, 20, 40]', output: '30' },
      { title: 'Test Case 2', input: 'reqs = [5, 5, 6, 6]', output: '-1' },
      { title: 'Test Case 3', input: 'reqs = [99]', output: '99' },
      { title: 'Test Case 4', input: 'reqs = [1, 2, 3]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int firstUniqueRequester(int[] reqs) {
        Map<Integer, Integer> cnt = new HashMap<>();
        for (int r : reqs) cnt.put(r, cnt.getOrDefault(r, 0) + 1);
        for (int r : reqs) if (cnt.get(r) == 1) return r;
        return -1;
    }
}`,
    pythonSolution: `from collections import Counter
def firstUniqueRequester(reqs):
    cnt = Counter(reqs)
    for r in reqs:
        if cnt[r] == 1:
            return r
    return -1`
  },
  {
    number: 12,
    title: 'Canned Macro Placeholder Expander',
    fnName: 'expandMacroTemplate',
    difficulty: 'Easy',
    description: 'Freshdesk canned responses contain placeholders <code>{name}</code> and <code>{id}</code>. Given template <code>tmpl</code>, customer <code>userName</code>, and <code>ticketId</code>, replace all occurrences of those placeholders and return the rendered text.',
    constraints: ['1 <= tmpl.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'tmpl = "Hi {name}, ticket #{id} is open", userName = "Anita", ticketId = "402"', output: 'Hi Anita, ticket #402 is open' },
      { title: 'Test Case 2', input: 'tmpl = "{name}-{name}-{id}", userName = "Bob", ticketId = "9"', output: 'Bob-Bob-9' },
      { title: 'Test Case 3', input: 'tmpl = "Static reply", userName = "X", ticketId = "1"', output: 'Static reply' },
      { title: 'Test Case 4', input: 'tmpl = "ID:{id}", userName = "A", ticketId = "77"', output: 'ID:77' }
    ],
    javaSolution: `public class Solution {
    public static String expandMacroTemplate(String tmpl, String userName, String ticketId) {
        return tmpl.replace("{name}", userName).replace("{id}", ticketId);
    }
}`,
    pythonSolution: `def expandMacroTemplate(tmpl, userName, ticketId):
    return tmpl.replace('{name}', userName).replace('{id}', ticketId)`
  },
  {
    number: 13,
    title: 'Ticket Thread Chronology Audit',
    fnName: 'isChronologicalThread',
    difficulty: 'Easy',
    description: 'Given message timestamps <code>ts</code> from a merged ticket thread, return <code>true</code> if they are in non-decreasing chronological order (<code>ts[i] &gt;= ts[i - 1]</code> for all <code>i &gt;= 1</code>), else <code>false</code>.',
    constraints: ['1 <= ts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ts = [100, 100, 105, 120]', output: 'true' },
      { title: 'Test Case 2', input: 'ts = [100, 105, 104]', output: 'false' },
      { title: 'Test Case 3', input: 'ts = [50]', output: 'true' },
      { title: 'Test Case 4', input: 'ts = [10, 9]', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean isChronologicalThread(int[] ts) {
        for (int i = 1; i < ts.length; i++) {
            if (ts[i] < ts[i - 1]) return false;
        }
        return true;
    }
}`,
    pythonSolution: `def isChronologicalThread(ts):
    return all(ts[i] >= ts[i - 1] for i in range(1, len(ts)))`
  },
  {
    number: 14,
    title: 'Non-Overlapping Search Snippet Matches',
    fnName: 'countKeywordOccurrences',
    difficulty: 'Easy',
    description: 'Given lowercase ticket body <code>text</code> and non-empty search string <code>pattern</code>, count how many non-overlapping occurrences of <code>pattern</code> appear scanning left-to-right.',
    constraints: ['1 <= text.length, pattern.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'text = "aaaa", pattern = "aa"', output: '2' },
      { title: 'Test Case 2', input: 'text = "error log error", pattern = "error"', output: '2' },
      { title: 'Test Case 3', input: 'text = "hello", pattern = "world"', output: '0' },
      { title: 'Test Case 4', input: 'text = "abababa", pattern = "aba"', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int countKeywordOccurrences(String text, String pattern) {
        int count = 0, idx = 0;
        while ((idx = text.indexOf(pattern, idx)) != -1) {
            count++;
            idx += pattern.length();
        }
        return count;
    }
}`,
    pythonSolution: `def countKeywordOccurrences(text, pattern):
    return text.count(pattern)`
  },
  {
    number: 15,
    title: 'Minimum Positive Remaining SLA Margin',
    fnName: 'minRemainingSla',
    difficulty: 'Easy',
    description: 'Given elapsed minutes <code>elapsed</code> and SLA deadlines <code>limits</code> for open tickets, consider only tickets that have NOT yet breached and have strictly positive margin (<code>limits[i] - elapsed[i] &gt; 0</code>). Return the smallest such remaining margin, or <code>-1</code> if none remain.',
    constraints: ['1 <= elapsed.length == limits.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'elapsed = [10, 30, 18, 25], limits = [30, 30, 20, 10]', output: '2' },
      { title: 'Test Case 2', input: 'elapsed = [40, 50], limits = [30, 50]', output: '-1' },
      { title: 'Test Case 3', input: 'elapsed = [0], limits = [60]', output: '60' },
      { title: 'Test Case 4', input: 'elapsed = [5, 10], limits = [15, 20]', output: '10' }
    ],
    javaSolution: `public class Solution {
    public static int minRemainingSla(int[] elapsed, int[] limits) {
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < elapsed.length; i++) {
            int rem = limits[i] - elapsed[i];
            if (rem > 0 && rem < best) best = rem;
        }
        return best == Integer.MAX_VALUE ? -1 : best;
    }
}`,
    pythonSolution: `def minRemainingSla(elapsed, limits):
    rems = [l - e for e, l in zip(elapsed, limits) if l - e > 0]
    return min(rems) if rems else -1`
  },
  {
    number: 16,
    title: 'Tenant Webhook Sliding Throttle Counter',
    fnName: 'countThrottledWebhooks',
    difficulty: 'Medium',
    description: 'A tenant webhook dispatcher permits at most <code>limit</code> accepted webhooks inside any closed sliding window <code>[t - win, t]</code>. Given non-decreasing arrival timestamps <code>times</code>, process each webhook sequentially: accept if fewer than <code>limit</code> accepted events lie in <code>[t - win, t]</code>, otherwise throttle. Return total throttled webhooks.',
    constraints: ['1 <= times.length <= 10^5', '1 <= limit <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'times = [1, 2, 3, 4, 10], win = 5, limit = 2', output: '2' },
      { title: 'Test Case 2', input: 'times = [0, 5, 10], win = 4, limit = 1', output: '0' },
      { title: 'Test Case 3', input: 'times = [1, 1, 1, 1], win = 10, limit = 2', output: '2' },
      { title: 'Test Case 4', input: 'times = [7], win = 0, limit = 1', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countThrottledWebhooks(int[] times, int win, int limit) {
        Deque<Integer> q = new ArrayDeque<>();
        int throttled = 0;
        for (int t : times) {
            while (!q.isEmpty() && t - q.peekFirst() > win) q.pollFirst();
            if (q.size() < limit) q.addLast(t);
            else throttled++;
        }
        return throttled;
    }
}`,
    pythonSolution: `from collections import deque
def countThrottledWebhooks(times, win, limit):
    q = deque()
    throttled = 0
    for t in times:
        while q and t - q[0] > win:
            q.popleft()
        if len(q) < limit:
            q.append(t)
        else:
            throttled += 1
    return throttled`
  },
  {
    number: 17,
    title: 'Balanced Agent Queue Partition',
    fnName: 'minMaxAgentLoad',
    difficulty: 'Medium',
    description: 'Partition an array of ticket workloads <code>loads</code> into at most <code>k</code> contiguous segments (one per support agent) such that the maximum workload sum assigned to any agent is minimized. Return that minimized maximum sum.',
    constraints: ['1 <= k <= loads.length <= 10^5', '0 <= loads[i] <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'loads = [7, 2, 5, 10, 8], k = 2', output: '18' },
      { title: 'Test Case 2', input: 'loads = [1, 2, 3, 4, 5], k = 2', output: '9' },
      { title: 'Test Case 3', input: 'loads = [1, 4, 4], k = 3', output: '4' },
      { title: 'Test Case 4', input: 'loads = [10], k = 1', output: '10' }
    ],
    javaSolution: `public class Solution {
    public static long minMaxAgentLoad(int[] loads, int k) {
        long lo = 0, hi = 0;
        for (int w : loads) {
            lo = Math.max(lo, w);
            hi += w;
        }
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            int parts = 1;
            long cur = 0;
            for (int w : loads) {
                if (cur + w > mid) {
                    parts++;
                    cur = w;
                } else {
                    cur += w;
                }
            }
            if (parts <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minMaxAgentLoad(loads, k):
    lo, hi = max(loads), sum(loads)
    while lo < hi:
        mid = (lo + hi) // 2
        parts, cur = 1, 0
        for w in loads:
            if cur + w > mid:
                parts += 1
                cur = w
            else:
                cur += w
        if parts <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 18,
    title: 'Agent Shift Coverage Merge',
    fnName: 'mergeSupportShifts',
    difficulty: 'Medium',
    description: 'Given support coverage intervals <code>shifts</code> <code>[start, end]</code>, merge all overlapping or touching intervals and return the sorted merged list.',
    constraints: ['1 <= shifts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'shifts = [[1, 4], [2, 5], [7, 9]]', output: '[[1, 5], [7, 9]]' },
      { title: 'Test Case 2', input: 'shifts = [[6, 8], [1, 3], [3, 6]]', output: '[[1, 8]]' },
      { title: 'Test Case 3', input: 'shifts = [[10, 12]]', output: '[[10, 12]]' },
      { title: 'Test Case 4', input: 'shifts = [[1, 2], [4, 5], [7, 8]]', output: '[[1, 2], [4, 5], [7, 8]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] mergeSupportShifts(int[][] shifts) {
        Arrays.sort(shifts, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> res = new ArrayList<>();
        for (int[] s : shifts) {
            if (res.isEmpty() || res.get(res.size() - 1)[1] < s[0]) {
                res.add(new int[]{s[0], s[1]});
            } else {
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], s[1]);
            }
        }
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def mergeSupportShifts(shifts):
    res = []
    for s, e in sorted(shifts):
        if not res or res[-1][1] < s:
            res.append([s, e])
        else:
            res[-1][1] = max(res[-1][1], e)
    return res`
  },
  {
    number: 19,
    title: 'Monotonic Stack Ticket Surge Span',
    fnName: 'ticketSpanDays',
    difficulty: 'Medium',
    description: 'Given daily ticket volumes <code>counts</code>, for each day <code>i</code> return the number of consecutive days ending on day <code>i</code> (inclusive) whose ticket volume was <code>&lt;= counts[i]</code>.',
    constraints: ['1 <= counts.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'counts = [100, 80, 60, 70, 60, 75, 85]', output: '[1, 1, 1, 2, 1, 4, 6]' },
      { title: 'Test Case 2', input: 'counts = [10, 20, 30, 40]', output: '[1, 2, 3, 4]' },
      { title: 'Test Case 3', input: 'counts = [40, 30, 20, 10]', output: '[1, 1, 1, 1]' },
      { title: 'Test Case 4', input: 'counts = [5, 5, 5]', output: '[1, 2, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] ticketSpanDays(int[] counts) {
        int n = counts.length;
        int[] span = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && counts[st.peek()] <= counts[i]) st.pop();
            span[i] = st.isEmpty() ? i + 1 : i - st.peek();
            st.push(i);
        }
        return span;
    }
}`,
    pythonSolution: `def ticketSpanDays(counts):
    st = []
    res = []
    for i, c in enumerate(counts):
        while st and counts[st[-1]] <= c:
            st.pop()
        res.append(i + 1 if not st else i - st[-1])
        st.append(i)
    return res`
  },
  {
    number: 20,
    title: 'Two-Pointer Ticket Pair Within SLA',
    fnName: 'countPairsWithinSla',
    difficulty: 'Medium',
    description: 'Given sorted ticket handling durations <code>times</code> and a combined buddy-shift budget <code>limit</code>, count pairs <code>(i, j)</code> with <code>i &lt; j</code> such that <code>times[i] + times[j] &lt;= limit</code>.',
    constraints: ['1 <= times.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'times = [1, 2, 3, 4, 5], limit = 5', output: '4' },
      { title: 'Test Case 2', input: 'times = [10, 20, 30], limit = 15', output: '0' },
      { title: 'Test Case 3', input: 'times = [2, 2, 2, 2], limit = 4', output: '6' },
      { title: 'Test Case 4', input: 'times = [5], limit = 10', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static long countPairsWithinSla(int[] times, long limit) {
        int l = 0, r = times.length - 1;
        long pairs = 0;
        while (l < r) {
            if ((long) times[l] + times[r] <= limit) {
                pairs += r - l;
                l++;
            } else {
                r--;
            }
        }
        return pairs;
    }
}`,
    pythonSolution: `def countPairsWithinSla(times, limit):
    l, r = 0, len(times) - 1
    pairs = 0
    while l < r:
        if times[l] + times[r] <= limit:
            pairs += r - l
            l += 1
        else:
            r -= 1
    return pairs`
  },
  {
    number: 21,
    title: 'Inverted Index Posting List Intersection',
    fnName: 'intersectPostingLists',
    difficulty: 'Medium',
    description: 'Given two strictly increasing sorted posting lists of matching document IDs <code>listA</code> and <code>listB</code>, return their sorted intersection using two pointers.',
    constraints: ['0 <= listA.length, listB.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'listA = [1, 3, 4, 8, 12], listB = [2, 3, 8, 10, 12]', output: '[3, 8, 12]' },
      { title: 'Test Case 2', input: 'listA = [1, 2], listB = [3, 4]', output: '[]' },
      { title: 'Test Case 3', input: 'listA = [], listB = [1, 2, 3]', output: '[]' },
      { title: 'Test Case 4', input: 'listA = [5, 9], listB = [5, 9]', output: '[5, 9]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] intersectPostingLists(int[] listA, int[] listB) {
        List<Integer> res = new ArrayList<>();
        int i = 0, j = 0;
        while (i < listA.length && j < listB.length) {
            if (listA[i] == listB[j]) { res.add(listA[i]); i++; j++; }
            else if (listA[i] < listB[j]) i++;
            else j++;
        }
        int[] out = new int[res.size()];
        for (int k = 0; k < res.size(); k++) out[k] = res.get(k);
        return out;
    }
}`,
    pythonSolution: `def intersectPostingLists(listA, listB):
    i = j = 0
    res = []
    while i < len(listA) and j < len(listB):
        if listA[i] == listB[j]:
            res.append(listA[i])
            i += 1
            j += 1
        elif listA[i] < listB[j]:
            i += 1
        else:
            j += 1
    return res`
  },
  {
    number: 22,
    title: 'Webhook Payload Bracket Depth Validator',
    fnName: 'maxJsonNestingDepth',
    difficulty: 'Medium',
    description: 'Given a webhook schema skeleton string <code>s</code> containing <code>{</code>, <code>}</code>, <code>[</code>, <code>]</code>, and lowercase field characters, verify that all brackets are properly matched and nested. Return the maximum nesting depth if valid, or <code>-1</code> if invalid.',
    constraints: ['1 <= s.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 's = "{a:[b,{c}]}"', output: '3' },
      { title: 'Test Case 2', input: 's = "{[}]"', output: '-1' },
      { title: 'Test Case 3', input: 's = "plain"', output: '0' },
      { title: 'Test Case 4', input: 's = "{[]()}"', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxJsonNestingDepth(String s) {
        Deque<Character> st = new ArrayDeque<>();
        int maxD = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '{' || c == '[') {
                st.push(c);
                maxD = Math.max(maxD, st.size());
            } else if (c == '}' || c == ']') {
                if (st.isEmpty()) return -1;
                char top = st.pop();
                if ((c == '}' && top != '{') || (c == ']' && top != '[')) return -1;
            } else if (c == '(' || c == ')') {
                return -1;
            }
        }
        return st.isEmpty() ? maxD : -1;
    }
}`,
    pythonSolution: `def maxJsonNestingDepth(s):
    st = []
    max_d = 0
    for c in s:
        if c in '{[':
            st.append(c)
            if len(st) > max_d:
                max_d = len(st)
        elif c in '}]':
            if not st:
                return -1
            top = st.pop()
            if (c == '}' and top != '{') or (c == ']' and top != '['):
                return -1
        elif c in '()':
            return -1
    return max_d if not st else -1`
  },
  {
    number: 23,
    title: 'Minimum Support Agents For Live Chats',
    fnName: 'minAgentsRequired',
    difficulty: 'Medium',
    description: 'Given live chat session intervals <code>chats</code> <code>[start, end)</code> (half-open), return the minimum number of support agents required so no chat waits in queue.',
    constraints: ['1 <= chats.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'chats = [[0, 10], [5, 15], [10, 20]]', output: '2' },
      { title: 'Test Case 2', input: 'chats = [[1, 3], [3, 5], [5, 7]]', output: '1' },
      { title: 'Test Case 3', input: 'chats = [[2, 9], [2, 9], [2, 9]]', output: '3' },
      { title: 'Test Case 4', input: 'chats = [[4, 6]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minAgentsRequired(int[][] chats) {
        int n = chats.length;
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) { s[i] = chats[i][0]; e[i] = chats[i][1]; }
        Arrays.sort(s); Arrays.sort(e);
        int i = 0, j = 0, cur = 0, best = 0;
        while (i < n) {
            if (s[i] < e[j]) { cur++; best = Math.max(best, cur); i++; }
            else { cur--; j++; }
        }
        return best;
    }
}`,
    pythonSolution: `def minAgentsRequired(chats):
    s = sorted(c[0] for c in chats)
    e = sorted(c[1] for c in chats)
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
    number: 24,
    title: 'Group Ticket Tag Anagram Templates',
    fnName: 'countDistinctTemplateGroups',
    difficulty: 'Medium',
    description: 'Given an array of lowercase ticket routing key strings <code>tags</code>, two keys belong to the same canonical template if one is an anagram of the other. Return the number of distinct canonical template groups.',
    constraints: ['1 <= tags.length <= 10^4', '1 <= tags[i].length <= 50'],
    testCases: [
      { title: 'Test Case 1', input: 'tags = ["eat", "tea", "tan", "ate", "nat", "bat"]', output: '3' },
      { title: 'Test Case 2', input: 'tags = ["sso", "oss", "sos"]', output: '1' },
      { title: 'Test Case 3', input: 'tags = ["a"]', output: '1' },
      { title: 'Test Case 4', input: 'tags = ["ab", "ba", "abc", "cba"]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countDistinctTemplateGroups(String[] tags) {
        Set<String> groups = new HashSet<>();
        for (String t : tags) {
            char[] a = t.toCharArray();
            Arrays.sort(a);
            groups.add(new String(a));
        }
        return groups.size();
    }
}`,
    pythonSolution: `def countDistinctTemplateGroups(tags):
    return len({''.join(sorted(t)) for t in tags})`
  },
  {
    number: 25,
    title: 'Subarray Sum Equals Target Escalation',
    fnName: 'countExactLoadWindows',
    difficulty: 'Medium',
    description: 'Given signed queue-change deltas <code>deltas</code> (+new tickets, -resolved tickets) and net escalation spike <code>target</code>, return the count of contiguous subarrays summing to <code>target</code>.',
    constraints: ['1 <= deltas.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'deltas = [2, -1, 3, -2, 1], target = 2', output: '4' },
      { title: 'Test Case 2', input: 'deltas = [1, 1, 1], target = 2', output: '2' },
      { title: 'Test Case 3', input: 'deltas = [0, 0], target = 0', output: '3' },
      { title: 'Test Case 4', input: 'deltas = [4], target = 5', output: '0' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countExactLoadWindows(int[] deltas, long target) {
        Map<Long, Integer> pref = new HashMap<>();
        pref.put(0L, 1);
        long s = 0, ans = 0;
        for (int x : deltas) {
            s += x;
            ans += pref.getOrDefault(s - target, 0);
            pref.put(s, pref.getOrDefault(s, 0) + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import defaultdict
def countExactLoadWindows(deltas, target):
    pref = defaultdict(int)
    pref[0] = 1
    s = ans = 0
    for x in deltas:
        s += x
        ans += pref[s - target]
        pref[s] += 1
    return ans`
  },
  {
    number: 26,
    title: 'K-th Smallest Webhook Latency',
    fnName: 'kthSmallestLatency',
    difficulty: 'Medium',
    description: 'Given an unsorted list of webhook response latencies <code>latencies</code> (in ms) and 1-indexed <code>k</code>, return the <code>k</code>-th smallest latency (counting duplicates).',
    constraints: ['1 <= k <= latencies.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'latencies = [45, 12, 88, 12, 30], k = 3', output: '30' },
      { title: 'Test Case 2', input: 'latencies = [9, 1, 5], k = 1', output: '1' },
      { title: 'Test Case 3', input: 'latencies = [7, 7, 7], k = 2', output: '7' },
      { title: 'Test Case 4', input: 'latencies = [100, 20, 50, 80], k = 4', output: '100' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int kthSmallestLatency(int[] latencies, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
        for (int x : latencies) {
            pq.offer(x);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }
}`,
    pythonSolution: `import heapq
def kthSmallestLatency(latencies, k):
    return heapq.nsmallest(k, latencies)[-1]`
  },
  {
    number: 27,
    title: 'Tenant SLA Analytics Matrix Transpose',
    fnName: 'transposeTenantMatrix',
    difficulty: 'Medium',
    description: 'Given an <code>R x C</code> tenant-by-hour SLA metrics matrix <code>mat</code>, return its <code>C x R</code> transpose.',
    constraints: ['1 <= R, C <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'mat = [[1, 2, 3], [4, 5, 6]]', output: '[[1, 4], [2, 5], [3, 6]]' },
      { title: 'Test Case 2', input: 'mat = [[1, 2], [3, 4]]', output: '[[1, 3], [2, 4]]' },
      { title: 'Test Case 3', input: 'mat = [[9]]', output: '[[9]]' },
      { title: 'Test Case 4', input: 'mat = [[7], [8], [9]]', output: '[[7, 8, 9]]' }
    ],
    javaSolution: `public class Solution {
    public static int[][] transposeTenantMatrix(int[][] mat) {
        int R = mat.length, C = mat[0].length;
        int[][] res = new int[C][R];
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) res[c][r] = mat[r][c];
        }
        return res;
    }
}`,
    pythonSolution: `def transposeTenantMatrix(mat):
    R, C = len(mat), len(mat[0])
    return [[mat[r][c] for r in range(R)] for c in range(C)]`
  },
  {
    number: 28,
    title: 'Minimum Health Probes For Outage Windows',
    fnName: 'minMonitorProbes',
    difficulty: 'Medium',
    description: 'Given webhook incident intervals <code>intervals</code> <code>[start, end]</code> (closed), a health probe timestamp <code>t</code> detects every interval with <code>start &lt;= t &lt;= end</code>. Return the minimum number of probes needed to detect all intervals.',
    constraints: ['1 <= intervals.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'intervals = [[10, 16], [2, 8], [1, 6], [7, 12]]', output: '2' },
      { title: 'Test Case 2', input: 'intervals = [[1, 2], [3, 4], [5, 6], [7, 8]]', output: '4' },
      { title: 'Test Case 3', input: 'intervals = [[1, 2], [2, 3], [3, 4]]', output: '2' },
      { title: 'Test Case 4', input: 'intervals = [[5, 10]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minMonitorProbes(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));
        int probes = 1, pos = intervals[0][1];
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] > pos) {
                probes++;
                pos = intervals[i][1];
            }
        }
        return probes;
    }
}`,
    pythonSolution: `def minMonitorProbes(intervals):
    intervals = sorted(intervals, key=lambda x: x[1])
    probes = 1
    pos = intervals[0][1]
    for s, e in intervals[1:]:
        if s > pos:
            probes += 1
            pos = e
    return probes`
  },
  {
    number: 29,
    title: 'Longest Window At Most K SLA Breaches',
    fnName: 'longestKBreachWindow',
    difficulty: 'Medium',
    description: 'Given a binary ticket audit log <code>breached</code> (<code>1</code> = SLA breached, <code>0</code> = met) and allowance <code>k</code>, return the maximum length of a contiguous subarray containing at most <code>k</code> breaches.',
    constraints: ['1 <= breached.length <= 10^5', '0 <= k <= breached.length'],
    testCases: [
      { title: 'Test Case 1', input: 'breached = [1, 0, 1, 1, 0, 0, 1], k = 1', output: '3' },
      { title: 'Test Case 2', input: 'breached = [1, 1, 1], k = 0', output: '0' },
      { title: 'Test Case 3', input: 'breached = [0, 0, 1, 0, 1], k = 2', output: '5' },
      { title: 'Test Case 4', input: 'breached = [1], k = 1', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int longestKBreachWindow(int[] breached, int k) {
        int l = 0, ones = 0, best = 0;
        for (int r = 0; r < breached.length; r++) {
            ones += breached[r];
            while (ones > k) ones -= breached[l++];
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def longestKBreachWindow(breached, k):
    l = ones = best = 0
    for r, x in enumerate(breached):
        ones += x
        while ones > k:
            ones -= breached[l]
            l += 1
        best = max(best, r - l + 1)
    return best`
  },
  {
    number: 30,
    title: 'Decode Compressed Webhook Payload',
    fnName: 'decodeWebhookString',
    difficulty: 'Medium',
    description: 'Compressed webhook payloads use <code>k[encoded]</code> notation where <code>encoded</code> inside brackets is repeated <code>k</code> times (<code>k &gt;= 1</code>, possibly nested). Decode and return the full payload string.',
    constraints: ['1 <= s.length <= 100', 'Decoded length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 's = "3[a]2[bc]"', output: 'aaabcbc' },
      { title: 'Test Case 2', input: 's = "3[a2[c]]"', output: 'accaccacc' },
      { title: 'Test Case 3', input: 's = "2[abc]3[cd]ef"', output: 'abcabccdcdcdef' },
      { title: 'Test Case 4', input: 's = "ping"', output: 'ping' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String decodeWebhookString(String s) {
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
                for (int j = 0; j < rep; j++) prev.append(cur);
                cur = prev;
            } else {
                cur.append(c);
            }
        }
        return cur.toString();
    }
}`,
    pythonSolution: `def decodeWebhookString(s):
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
    number: 31,
    title: 'Search Rotated Tenant Ticket Log',
    fnName: 'searchRotatedTickets',
    difficulty: 'Medium',
    description: 'Given a strictly increasing array of ticket IDs rotated at an unknown pivot <code>ids</code> and a query <code>target</code>, return the 0-based index of <code>target</code> in <code>O(log n)</code> time, or <code>-1</code>.',
    constraints: ['1 <= ids.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ids = [40, 50, 60, 10, 20, 30], target = 20', output: '4' },
      { title: 'Test Case 2', input: 'ids = [40, 50, 60, 10, 20, 30], target = 25', output: '-1' },
      { title: 'Test Case 3', input: 'ids = [5], target = 5', output: '0' },
      { title: 'Test Case 4', input: 'ids = [10, 20, 30], target = 10', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int searchRotatedTickets(int[] ids, int target) {
        int lo = 0, hi = ids.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (ids[mid] == target) return mid;
            if (ids[lo] <= ids[mid]) {
                if (ids[lo] <= target && target < ids[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {
                if (ids[mid] < target && target <= ids[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }
}`,
    pythonSolution: `def searchRotatedTickets(ids, target):
    lo, hi = 0, len(ids) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if ids[mid] == target:
            return mid
        if ids[lo] <= ids[mid]:
            if ids[lo] <= target < ids[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if ids[mid] < target <= ids[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`
  },
  {
    number: 32,
    title: 'Multi-Key SLA Ticket Triage Sorter',
    fnName: 'sortTicketTriage',
    difficulty: 'Medium',
    description: 'Each ticket in <code>tickets</code> is <code>[id, slaRemaining, severity]</code>. Sort tickets by <code>slaRemaining</code> ascending, then <code>severity</code> descending, then <code>id</code> ascending. Return the ordered list of ticket <code>id</code>s.',
    constraints: ['1 <= tickets.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'tickets = [[1, 30, 2], [2, 10, 1], [3, 10, 4], [4, 10, 4]]', output: '[3, 4, 2, 1]' },
      { title: 'Test Case 2', input: 'tickets = [[99, 5, 3]]', output: '[99]' },
      { title: 'Test Case 3', input: 'tickets = [[5, 20, 1], [2, 20, 1]]', output: '[2, 5]' },
      { title: 'Test Case 4', input: 'tickets = [[10, 50, 5], [11, 15, 1]]', output: '[11, 10]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] sortTicketTriage(int[][] tickets) {
        Arrays.sort(tickets, (a, b) -> {
            if (a[1] != b[1]) return Integer.compare(a[1], b[1]);
            if (a[2] != b[2]) return Integer.compare(b[2], a[2]);
            return Integer.compare(a[0], b[0]);
        });
        int[] res = new int[tickets.length];
        for (int i = 0; i < tickets.length; i++) res[i] = tickets[i][0];
        return res;
    }
}`,
    pythonSolution: `def sortTicketTriage(tickets):
    return [t[0] for t in sorted(tickets, key=lambda x: (x[1], -x[2], x[0]))]`
  },
  {
    number: 33,
    title: 'Minimum Window Containing All Alert Tags',
    fnName: 'minWindowAllTags',
    difficulty: 'Medium',
    description: 'Given a stream of integer alert tags <code>stream</code> and an array of distinct required alert tags <code>req</code>, return the minimum length of a contiguous subarray of <code>stream</code> containing every tag in <code>req</code>, or <code>0</code> if impossible.',
    constraints: ['1 <= stream.length <= 10^5', '1 <= req.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'stream = [1, 2, 3, 2, 4, 1, 3], req = [1, 3, 4]', output: '3' },
      { title: 'Test Case 2', input: 'stream = [1, 2, 2, 3], req = [1, 4]', output: '0' },
      { title: 'Test Case 3', input: 'stream = [5, 5, 5], req = [5]', output: '1' },
      { title: 'Test Case 4', input: 'stream = [2, 1, 3, 2], req = [1, 2, 3]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minWindowAllTags(int[] stream, int[] req) {
        Set<Integer> need = new HashSet<>();
        for (int r : req) need.add(r);
        Map<Integer, Integer> have = new HashMap<>();
        int formed = 0, l = 0, best = Integer.MAX_VALUE;
        for (int r = 0; r < stream.length; r++) {
            int x = stream[r];
            if (need.contains(x)) {
                int c = have.getOrDefault(x, 0) + 1;
                have.put(x, c);
                if (c == 1) formed++;
            }
            while (formed == need.size()) {
                best = Math.min(best, r - l + 1);
                int lv = stream[l++];
                if (need.contains(lv)) {
                    int c = have.get(lv) - 1;
                    have.put(lv, c);
                    if (c == 0) formed--;
                }
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }
}`,
    pythonSolution: `from collections import defaultdict
def minWindowAllTags(stream, req):
    need = set(req)
    have = defaultdict(int)
    formed = l = 0
    best = float('inf')
    for r, x in enumerate(stream):
        if x in need:
            have[x] += 1
            if have[x] == 1:
                formed += 1
        while formed == len(need):
            best = min(best, r - l + 1)
            lv = stream[l]
            if lv in need:
                have[lv] -= 1
                if have[lv] == 0:
                    formed -= 1
            l += 1
    return 0 if best == float('inf') else best`
  },
  {
    number: 34,
    title: 'Evaluate Ticket Scoring Arithmetic Formula',
    fnName: 'evalRoutingRule',
    difficulty: 'Medium',
    description: 'Given a formula string <code>expr</code> containing non-negative integers, spaces, and operators <code>+</code>, <code>-</code>, and <code>*</code> (standard precedence: <code>*</code> before <code>+</code> and <code>-</code>), evaluate and return the integer result.',
    constraints: ['1 <= expr.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'expr = "3+2*2"', output: '7' },
      { title: 'Test Case 2', input: 'expr = " 10 - 3 * 2 + 4 "', output: '8' },
      { title: 'Test Case 3', input: 'expr = "42"', output: '42' },
      { title: 'Test Case 4', input: 'expr = "1*2*3 - 10"', output: '-4' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long evalRoutingRule(String expr) {
        Deque<Long> st = new ArrayDeque<>();
        long num = 0;
        char op = '+';
        for (int i = 0; i < expr.length(); i++) {
            char c = expr.charAt(i);
            if (Character.isDigit(c)) num = num * 10 + (c - '0');
            if ((!Character.isDigit(c) && c != ' ') || i == expr.length() - 1) {
                if (op == '+') st.push(num);
                else if (op == '-') st.push(-num);
                else if (op == '*') st.push(st.pop() * num);
                op = c;
                num = 0;
            }
        }
        long ans = 0;
        for (long v : st) ans += v;
        return ans;
    }
}`,
    pythonSolution: `def evalRoutingRule(expr):
    st = []
    num = 0
    op = '+'
    for i, c in enumerate(expr):
        if c.isdigit():
            num = num * 10 + int(c)
        if (not c.isdigit() and c != ' ') or i == len(expr) - 1:
            if op == '+':
                st.append(num)
            elif op == '-':
                st.append(-num)
            elif op == '*':
                st.append(st.pop() * num)
            op = c
            num = 0
    return sum(st)`
  },
  {
    number: 35,
    title: 'Circular Next Higher Severity Ticket',
    fnName: 'nextHigherSeverityCircular',
    difficulty: 'Medium',
    description: 'Given a circular queue of ticket severities <code>sev</code>, for each index <code>i</code> return the next strictly greater severity moving clockwise (wrapping around at most once), or <code>-1</code> if none exists.',
    constraints: ['1 <= sev.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'sev = [1, 2, 1]', output: '[2, -1, 2]' },
      { title: 'Test Case 2', input: 'sev = [1, 2, 3, 4, 3]', output: '[2, 3, 4, -1, 4]' },
      { title: 'Test Case 3', input: 'sev = [5, 5, 5]', output: '[-1, -1, -1]' },
      { title: 'Test Case 4', input: 'sev = [9]', output: '[-1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] nextHigherSeverityCircular(int[] sev) {
        int n = sev.length;
        int[] res = new int[n];
        Arrays.fill(res, -1);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < 2 * n; i++) {
            int idx = i % n;
            while (!st.isEmpty() && sev[st.peek()] < sev[idx]) {
                res[st.pop()] = sev[idx];
            }
            if (i < n) st.push(idx);
        }
        return res;
    }
}`,
    pythonSolution: `def nextHigherSeverityCircular(sev):
    n = len(sev)
    res = [-1] * n
    st = []
    for i in range(2 * n):
        idx = i % n
        while st and sev[st[-1]] < sev[idx]:
            res[st.pop()] = sev[idx]
        if i < n:
            st.append(idx)
    return res`
  },
  {
    number: 36,
    title: 'Single-Agent Shortest Job SLA Queue',
    fnName: 'processSlaQueue',
    difficulty: 'Medium',
    description: 'Support tickets <code>tasks</code> are given as <code>[enqueueTime, processTime, id]</code>. A single agent handles one ticket at a time without preemption: whenever idle, if tickets are available (<code>enqueueTime &lt;= currentTime</code>), pick the one with smallest <code>processTime</code> (tie-break by original index or <code>id</code>: assume <code>id</code>s are distinct and tie-break by smallest <code>id</code>); if none are available, advance time to the next earliest <code>enqueueTime</code>. Return the execution order of ticket <code>id</code>s.',
    constraints: ['1 <= tasks.length <= 10^4', 'All task ids are distinct'],
    testCases: [
      { title: 'Test Case 1', input: 'tasks = [[1, 2, 0], [2, 4, 1], [3, 2, 2], [4, 1, 3]]', output: '[0, 2, 3, 1]' },
      { title: 'Test Case 2', input: 'tasks = [[7, 10, 0], [7, 12, 1], [7, 5, 2], [7, 4, 3]]', output: '[3, 2, 0, 1]' },
      { title: 'Test Case 3', input: 'tasks = [[5, 3, 10], [1, 2, 20]]', output: '[20, 10]' },
      { title: 'Test Case 4', input: 'tasks = [[0, 4, 1], [0, 4, 0]]', output: '[0, 1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] processSlaQueue(int[][] tasks) {
        int n = tasks.length;
        Arrays.sort(tasks, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[2], b[2]));
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] != b[1] ? Integer.compare(a[1], b[1]) : Integer.compare(a[2], b[2]));
        int[] order = new int[n];
        int i = 0, out = 0;
        long time = 0;
        while (out < n) {
            if (pq.isEmpty() && i < n && time < tasks[i][0]) time = tasks[i][0];
            while (i < n && tasks[i][0] <= time) pq.offer(tasks[i++]);
            int[] cur = pq.poll();
            time += cur[1];
            order[out++] = cur[2];
        }
        return order;
    }
}`,
    pythonSolution: `import heapq
def processSlaQueue(tasks):
    ordered = sorted(tasks, key=lambda x: (x[0], x[2]))
    pq = []
    res = []
    i = time = 0
    n = len(ordered)
    while len(res) < n:
        if not pq and i < n and time < ordered[i][0]:
            time = ordered[i][0]
        while i < n and ordered[i][0] <= time:
            enq, proc, tid = ordered[i]
            heapq.heappush(pq, (proc, tid))
            i += 1
        proc, tid = heapq.heappop(pq)
        time += proc
        res.append(tid)
    return res`
  },
  {
    number: 37,
    title: 'Support Org Escalation Tree Max Depth',
    fnName: 'maxOrgEscalationDepth',
    difficulty: 'Medium',
    description: 'An organization escalation tree of <code>n</code> agents (<code>0..n-1</code>) is given by parent array <code>parent</code> where <code>parent[i] == -1</code> for the single root VP. Return the maximum depth of the tree (root has depth <code>1</code>).',
    constraints: ['1 <= n <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'parent = [-1, 0, 0, 1, 1, 3]', output: '4' },
      { title: 'Test Case 2', input: 'parent = [-1]', output: '1' },
      { title: 'Test Case 3', input: 'parent = [1, 2, -1]', output: '3' },
      { title: 'Test Case 4', input: 'parent = [-1, 0, 0, 0]', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxOrgEscalationDepth(int[] parent) {
        int n = parent.length, root = 0;
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int i = 0; i < n; i++) {
            if (parent[i] == -1) root = i;
            else g.get(parent[i]).add(i);
        }
        Queue<Integer> q = new ArrayDeque<>();
        q.add(root);
        int depth = 0;
        while (!q.isEmpty()) {
            depth++;
            int sz = q.size();
            for (int i = 0; i < sz; i++) {
                int u = q.poll();
                for (int v : g.get(u)) q.add(v);
            }
        }
        return depth;
    }
}`,
    pythonSolution: `from collections import deque
def maxOrgEscalationDepth(parent):
    n = len(parent)
    g = [[] for _ in range(n)]
    root = 0
    for i, p in enumerate(parent):
        if p == -1:
            root = i
        else:
            g[p].append(i)
    q = deque([root])
    depth = 0
    while q:
        depth += 1
        for _ in range(len(q)):
            u = q.popleft()
            q.extend(g[u])
    return depth`
  },
  {
    number: 38,
    title: 'Webhook Pipeline DAG Execution Order',
    fnName: 'webhookExecutionOrder',
    difficulty: 'Medium',
    description: 'Given <code>n</code> webhook handlers (<code>0..n-1</code>) and directed edges <code>edges</code> <code>[u, v]</code> (meaning <code>u</code> must run before <code>v</code>), return the lexicographically smallest valid execution order, or <code>[]</code> if a dependency cycle exists.',
    constraints: ['1 <= n <= 1000', '0 <= edges.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1], [0, 2], [1, 3], [2, 3]]', output: '[0, 1, 2, 3]' },
      { title: 'Test Case 2', input: 'n = 2, edges = [[0, 1], [1, 0]]', output: '[]' },
      { title: 'Test Case 3', input: 'n = 3, edges = [[2, 1]]', output: '[0, 2, 1]' },
      { title: 'Test Case 4', input: 'n = 1, edges = []', output: '[0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] webhookExecutionOrder(int n, int[][] edges) {
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[] ind = new int[n];
        for (int[] e : edges) { g.get(e[0]).add(e[1]); ind[e[1]]++; }
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int i = 0; i < n; i++) if (ind[i] == 0) pq.add(i);
        int[] res = new int[n];
        int idx = 0;
        while (!pq.isEmpty()) {
            int u = pq.poll();
            res[idx++] = u;
            for (int v : g.get(u)) if (--ind[v] == 0) pq.add(v);
        }
        return idx == n ? res : new int[0];
    }
}`,
    pythonSolution: `import heapq
def webhookExecutionOrder(n, edges):
    g = [[] for _ in range(n)]
    ind = [0] * n
    for u, v in edges:
        g[u].append(v)
        ind[v] += 1
    pq = [i for i in range(n) if ind[i] == 0]
    heapq.heapify(pq)
    res = []
    while pq:
        u = heapq.heappop(pq)
        res.append(u)
        for v in g[u]:
            ind[v] -= 1
            if ind[v] == 0:
                heapq.heappush(pq, v)
    return res if len(res) == n else []`
  },
  {
    number: 39,
    title: 'Multi-Tenant Isolation Conflict Check',
    fnName: 'canIsolateTenants',
    difficulty: 'Medium',
    description: 'Given <code>n</code> workspace IDs (<code>0..n-1</code>), <code>sameOrg</code> pairs <code>[u, v]</code> that must share a shard, and <code>conflict</code> pairs <code>[u, v]</code> that must NEVER share a shard, return <code>true</code> if all constraints can be satisfied simultaneously using Union-Find.',
    constraints: ['1 <= n <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, sameOrg = [[0, 1], [1, 2]], conflict = [[0, 2]]', output: 'false' },
      { title: 'Test Case 2', input: 'n = 4, sameOrg = [[0, 1], [2, 3]], conflict = [[0, 3]]', output: 'true' },
      { title: 'Test Case 3', input: 'n = 3, sameOrg = [], conflict = [[0, 0]]', output: 'false' },
      { title: 'Test Case 4', input: 'n = 2, sameOrg = [[0, 1]], conflict = []', output: 'true' }
    ],
    javaSolution: `public class Solution {
    static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static boolean canIsolateTenants(int n, int[][] sameOrg, int[][] conflict) {
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        for (int[] e : sameOrg) p[find(p, e[0])] = find(p, e[1]);
        for (int[] c : conflict) {
            if (find(p, c[0]) == find(p, c[1])) return false;
        }
        return true;
    }
}`,
    pythonSolution: `def canIsolateTenants(n, sameOrg, conflict):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    for u, v in sameOrg:
        p[find(u)] = find(v)
    return all(find(u) != find(v) for u, v in conflict)`
  },
  {
    number: 40,
    title: 'Trie KB Article Top-3 Autocomplete',
    fnName: 'topThreePrefixMatches',
    difficulty: 'Medium',
    description: 'Given unique lowercase knowledge-base keywords <code>words</code> and a search <code>prefix</code>, return up to <code>3</code> lexicographically smallest words in <code>words</code> that start with <code>prefix</code>.',
    constraints: ['1 <= words.length <= 10^4', '1 <= prefix.length <= 50'],
    testCases: [
      { title: 'Test Case 1', input: 'words = ["billing", "bill", "bind", "backup", "bot"], prefix = "bi"', output: '["bill", "billing", "bind"]' },
      { title: 'Test Case 2', input: 'words = ["sla", "sso", "sdk", "search"], prefix = "s"', output: '["sdk", "search", "sla"]' },
      { title: 'Test Case 3', input: 'words = ["webhook", "widget"], prefix = "z"', output: '[]' },
      { title: 'Test Case 4', input: 'words = ["api"], prefix = "api"', output: '["api"]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static class Node {
        Node[] ch = new Node[26];
        List<String> top = new ArrayList<>();
    }
    public static String[] topThreePrefixMatches(String[] words, String prefix) {
        Arrays.sort(words);
        Node root = new Node();
        for (String w : words) {
            Node cur = root;
            for (int i = 0; i < w.length(); i++) {
                int idx = w.charAt(i) - 'a';
                if (cur.ch[idx] == null) cur.ch[idx] = new Node();
                cur = cur.ch[idx];
                if (cur.top.size() < 3) cur.top.add(w);
            }
        }
        Node cur = root;
        for (int i = 0; i < prefix.length() && cur != null; i++) {
            cur = cur.ch[prefix.charAt(i) - 'a'];
        }
        if (cur == null) return new String[0];
        return cur.top.toArray(new String[0]);
    }
}`,
    pythonSolution: `def topThreePrefixMatches(words, prefix):
    root = {}
    for w in sorted(words):
        cur = root
        for c in w:
            nxt = cur.setdefault(c, [[], {}])
            if len(nxt[0]) < 3:
                nxt[0].append(w)
            cur = nxt[1]
    cur = root
    top = []
    for c in prefix:
        if c not in cur:
            return []
        top, cur = cur[c]
    return top`
  },
  {
    number: 41,
    title: 'Dijkstra Lowest Latency Webhook Relay',
    fnName: 'minRelayLatency',
    difficulty: 'Medium',
    description: 'Given <code>n</code> webhook relay regions (<code>0..n-1</code>) and directed weighted links <code>edges</code> <code>[u, v, ms]</code>, return the minimum latency from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 1000', '0 <= edges.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1, 10], [0, 2, 3], [2, 1, 4], [1, 3, 2]], src = 0, dst = 3', output: '9' },
      { title: 'Test Case 2', input: 'n = 3, edges = [[0, 1, 5]], src = 0, dst = 2', output: '-1' },
      { title: 'Test Case 3', input: 'n = 2, edges = [], src = 0, dst = 0', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, edges = [[0, 1, 1], [1, 2, 2], [0, 2, 10]], src = 0, dst = 2', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long minRelayLatency(int n, int[][] edges, int src, int dst) {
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
def minRelayLatency(n, edges, src, dst):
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
    number: 42,
    title: 'Fuzzy Ticket Search Edit Distance',
    fnName: 'minSearchEditDistance',
    difficulty: 'Medium',
    description: 'Given a user search string <code>query</code> and a ticket title <code>title</code>, return the minimum number of single-character insertions, deletions, or substitutions required to transform <code>query</code> into <code>title</code>.',
    constraints: ['0 <= query.length, title.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'query = "horse", title = "ros"', output: '3' },
      { title: 'Test Case 2', input: 'query = "intention", title = "execution"', output: '5' },
      { title: 'Test Case 3', input: 'query = "sso", title = "sso"', output: '0' },
      { title: 'Test Case 4', input: 'query = "", title = "api"', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int minSearchEditDistance(String query, String title) {
        int m = query.length(), n = title.length();
        int[] dp = new int[n + 1];
        for (int j = 0; j <= n; j++) dp[j] = j;
        for (int i = 1; i <= m; i++) {
            int prev = dp[0];
            dp[0] = i;
            for (int j = 1; j <= n; j++) {
                int tmp = dp[j];
                if (query.charAt(i - 1) == title.charAt(j - 1)) dp[j] = prev;
                else dp[j] = 1 + Math.min(prev, Math.min(dp[j], dp[j - 1]));
                prev = tmp;
            }
        }
        return dp[n];
    }
}`,
    pythonSolution: `def minSearchEditDistance(query, title):
    m, n = len(query), len(title)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        prev = dp[0]
        dp[0] = i
        for j in range(1, n + 1):
            tmp = dp[j]
            if query[i - 1] == title[j - 1]:
                dp[j] = prev
            else:
                dp[j] = 1 + min(prev, dp[j], dp[j - 1])
            prev = tmp
    return dp[n]`
  },
  {
    number: 43,
    title: 'LRU Search Query Cache Miss Counter',
    fnName: 'countSearchCacheMisses',
    difficulty: 'Medium',
    description: 'Simulate an LRU search cache of capacity <code>cap</code> on incoming integer query hashes <code>queries</code>. Each hit refreshes recency; each miss increments the miss counter and inserts the hash (evicting the least recently used when full). Return total cache misses.',
    constraints: ['1 <= cap <= 10^4', '1 <= queries.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'cap = 2, queries = [1, 2, 1, 3, 2, 4]', output: '5' },
      { title: 'Test Case 2', input: 'cap = 3, queries = [1, 2, 3, 1, 2, 3]', output: '3' },
      { title: 'Test Case 3', input: 'cap = 1, queries = [7, 7, 7]', output: '1' },
      { title: 'Test Case 4', input: 'cap = 2, queries = [5]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countSearchCacheMisses(int cap, int[] queries) {
        LinkedHashMap<Integer, Integer> lru = new LinkedHashMap<>(cap, 0.75f, true) {
            protected boolean removeEldestEntry(Map.Entry<Integer, Integer> e) {
                return size() > cap;
            }
        };
        int misses = 0;
        for (int q : queries) {
            if (!lru.containsKey(q)) misses++;
            lru.put(q, 1);
        }
        return misses;
    }
}`,
    pythonSolution: `from collections import OrderedDict
def countSearchCacheMisses(cap, queries):
    lru = OrderedDict()
    misses = 0
    for q in queries:
        if q in lru:
            lru.move_to_end(q)
        else:
            misses += 1
            if len(lru) == cap:
                lru.popitem(last=False)
            lru[q] = 1
    return misses`
  },
  {
    number: 44,
    title: 'Agent Capacity Ticket Value Knapsack',
    fnName: 'maxTicketValueAssigned',
    difficulty: 'Medium',
    description: 'Given ticket effort costs <code>efforts</code>, SLA impact scores <code>values</code>, and an agent’s shift capacity <code>capacity</code>, each ticket can be assigned at most once. Return the maximum total SLA impact score achievable within <code>capacity</code>.',
    constraints: ['1 <= efforts.length == values.length <= 200', '0 <= capacity <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'efforts = [1, 3, 4, 5], values = [15, 20, 30, 50], capacity = 7', output: '65' },
      { title: 'Test Case 2', input: 'efforts = [5, 6], values = [10, 20], capacity = 4', output: '0' },
      { title: 'Test Case 3', input: 'efforts = [2, 2, 2], values = [5, 5, 5], capacity = 6', output: '15' },
      { title: 'Test Case 4', input: 'efforts = [3], values = [100], capacity = 3', output: '100' }
    ],
    javaSolution: `public class Solution {
    public static int maxTicketValueAssigned(int[] efforts, int[] values, int capacity) {
        int[] dp = new int[capacity + 1];
        for (int i = 0; i < efforts.length; i++) {
            for (int c = capacity; c >= efforts[i]; c--) {
                dp[c] = Math.max(dp[c], dp[c - efforts[i]] + values[i]);
            }
        }
        return dp[capacity];
    }
}`,
    pythonSolution: `def maxTicketValueAssigned(efforts, values, capacity):
    dp = [0] * (capacity + 1)
    for e, v in zip(efforts, values):
        for c in range(capacity, e - 1, -1):
            if dp[c - e] + v > dp[c]:
                dp[c] = dp[c - e] + v
    return dp[capacity]`
  },
  {
    number: 45,
    title: 'Ticket Thread Diff Longest Common Subsequence',
    fnName: 'longestCommonDiffLines',
    difficulty: 'Medium',
    description: 'Given two sequences of integer line hashes <code>a</code> and <code>b</code> from two edited ticket drafts, return the length of their longest common subsequence.',
    constraints: ['0 <= a.length, b.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'a = [1, 2, 3, 4, 5], b = [2, 4, 5]', output: '3' },
      { title: 'Test Case 2', input: 'a = [1, 2], b = [3, 4]', output: '0' },
      { title: 'Test Case 3', input: 'a = [7, 8, 9], b = [7, 8, 9]', output: '3' },
      { title: 'Test Case 4', input: 'a = [], b = [1, 2]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int longestCommonDiffLines(int[] a, int[] b) {
        int m = a.length, n = b.length;
        int[] dp = new int[n + 1];
        for (int i = 1; i <= m; i++) {
            int prev = 0;
            for (int j = 1; j <= n; j++) {
                int tmp = dp[j];
                if (a[i - 1] == b[j - 1]) dp[j] = prev + 1;
                else dp[j] = Math.max(dp[j], dp[j - 1]);
                prev = tmp;
            }
        }
        return dp[n];
    }
}`,
    pythonSolution: `def longestCommonDiffLines(a, b):
    m, n = len(a), len(b)
    dp = [0] * (n + 1)
    for x in a:
        prev = 0
        for j in range(1, n + 1):
            tmp = dp[j]
            if x == b[j - 1]:
                dp[j] = prev + 1
            elif dp[j - 1] > dp[j]:
                dp[j] = dp[j - 1]
            prev = tmp
    return dp[n]`
  },
  {
    number: 46,
    title: 'Microservice Mesh Shortest Hop Distance',
    fnName: 'minHopsServiceMesh',
    difficulty: 'Medium',
    description: 'Given <code>n</code> SaaS microservices (<code>0..n-1</code>) and directed RPC call edges <code>edges</code> <code>[u, v]</code>, return the minimum number of hops from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 10^4', '0 <= edges.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, edges = [[0, 1], [1, 2], [2, 4], [0, 3], [3, 4]], src = 0, dst = 4', output: '2' },
      { title: 'Test Case 2', input: 'n = 3, edges = [[0, 1]], src = 0, dst = 2', output: '-1' },
      { title: 'Test Case 3', input: 'n = 2, edges = [], src = 1, dst = 1', output: '0' },
      { title: 'Test Case 4', input: 'n = 4, edges = [[0, 1], [1, 2], [2, 3]], src = 0, dst = 3', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minHopsServiceMesh(int n, int[][] edges, int src, int dst) {
        if (src == dst) return 0;
        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        for (int[] e : edges) g.get(e[0]).add(e[1]);
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        dist[src] = 0;
        Queue<Integer> q = new ArrayDeque<>();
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
def minHopsServiceMesh(n, edges, src, dst):
    if src == dst:
        return 0
    g = [[] for _ in range(n)]
    for u, v in edges:
        g[u].append(v)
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
    number: 47,
    title: 'Multi-Region Shard Sync MST',
    fnName: 'minClusterSyncCost',
    difficulty: 'Medium',
    description: 'Given <code>n</code> regional search clusters (<code>0..n-1</code>) and undirected weighted replication links <code>links</code> <code>[u, v, cost]</code>, return the minimum spanning tree cost to connect all clusters, or <code>-1</code> if disconnected.',
    constraints: ['1 <= n <= 1000', '0 <= links.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 3, links = [[0, 1, 5], [1, 2, 6], [0, 2, 1]]', output: '6' },
      { title: 'Test Case 2', input: 'n = 4, links = [[0, 1, 2], [2, 3, 4]]', output: '-1' },
      { title: 'Test Case 3', input: 'n = 1, links = []', output: '0' },
      { title: 'Test Case 4', input: 'n = 4, links = [[0, 1, 1], [1, 2, 2], [2, 3, 3], [0, 3, 10]]', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static long minClusterSyncCost(int n, int[][] links) {
        Arrays.sort(links, (a, b) -> Integer.compare(a[2], b[2]));
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        long total = 0;
        int used = 0;
        for (int[] e : links) {
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a != b) { p[a] = b; total += e[2]; used++; }
        }
        return used == n - 1 ? total : -1;
    }
}`,
    pythonSolution: `def minClusterSyncCost(n, links):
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
    number: 48,
    title: 'Knowledge Base Tag Segmentation Ways',
    fnName: 'countKbSegmentations',
    difficulty: 'Hard',
    description: 'Given a concatenated lowercase search phrase <code>s</code> and a dictionary of unique tags <code>wordDict</code>, return the total number of distinct ways to segment <code>s</code> into a sequence of dictionary tags modulo <code>1000000007</code>.',
    constraints: ['1 <= s.length <= 300', '1 <= wordDict.length <= 1000'],
    testCases: [
      { title: 'Test Case 1', input: 's = "catsanddog", wordDict = ["cat", "cats", "and", "sand", "dog"]', output: '2' },
      { title: 'Test Case 2', input: 's = "pineapple", wordDict = ["pine", "apple", "pen"]', output: '1' },
      { title: 'Test Case 3', input: 's = "catsandog", wordDict = ["cats", "dog", "sand", "and", "cat"]', output: '0' },
      { title: 'Test Case 4', input: 's = "aaa", wordDict = ["a", "aa"]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countKbSegmentations(String s, String[] wordDict) {
        int MOD = 1000000007;
        Set<String> dict = new HashSet<>(Arrays.asList(wordDict));
        int n = s.length();
        long[] dp = new long[n + 1];
        dp[0] = 1;
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) {
                if (dp[j] > 0 && dict.contains(s.substring(j, i))) {
                    dp[i] = (dp[i] + dp[j]) % MOD;
                }
            }
        }
        return (int) dp[n];
    }
}`,
    pythonSolution: `def countKbSegmentations(s, wordDict):
    MOD = 1000000007
    words = set(wordDict)
    n = len(s)
    dp = [0] * (n + 1)
    dp[0] = 1
    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = (dp[i] + dp[j]) % MOD
    return dp[n]`
  },
  {
    number: 49,
    title: 'Sliding Window Median SLA Latency',
    fnName: 'slidingMedianLatency',
    difficulty: 'Hard',
    description: 'Given integer webhook latencies <code>nums</code> and window size <code>k</code>, return an array of integer floor medians for every contiguous window of length <code>k</code>: the middle element if <code>k</code> is odd, or <code>(a + b) // 2</code> (floor average of the two middle elements) if <code>k</code> is even.',
    constraints: ['1 <= k <= nums.length <= 10^4', '0 <= nums[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3', output: '[1, -1, -1, 3, 5, 6]' },
      { title: 'Test Case 2', input: 'nums = [1, 2, 3, 4], k = 2', output: '[1, 2, 3]' },
      { title: 'Test Case 3', input: 'nums = [10, 20, 30], k = 1', output: '[10, 20, 30]' },
      { title: 'Test Case 4', input: 'nums = [5, 1, 9, 3], k = 4', output: '[4]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] slidingMedianLatency(int[] nums, int k) {
        int n = nums.length;
        int[] res = new int[n - k + 1];
        List<Integer> win = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            int pos = Collections.binarySearch(win, nums[i]);
            if (pos < 0) pos = -(pos + 1);
            win.add(pos, nums[i]);
            if (i >= k) {
                int rem = Collections.binarySearch(win, nums[i - k]);
                win.remove(rem);
            }
            if (i >= k - 1) {
                if (k % 2 == 1) res[i - k + 1] = win.get(k / 2);
                else res[i - k + 1] = (int) Math.floorDiv((long) win.get(k / 2 - 1) + win.get(k / 2), 2L);
            }
        }
        return res;
    }
}`,
    pythonSolution: `from bisect import insort, bisect_left
def slidingMedianLatency(nums, k):
    win = []
    res = []
    for i, x in enumerate(nums):
        insort(win, x)
        if i >= k:
            idx = bisect_left(win, nums[i - k])
            win.pop(idx)
        if i >= k - 1:
            if k % 2 == 1:
                res.append(win[k // 2])
            else:
                res.append((win[k // 2 - 1] + win[k // 2]) // 2)
    return res`
  },
  {
    number: 50,
    title: 'Critical Escalation Path DAG Longest',
    fnName: 'longestDagEscalationPath',
    difficulty: 'Hard',
    description: 'Given a DAG of <code>n</code> escalation stages (<code>0..n-1</code>) and directed weighted transitions <code>edges</code> <code>[u, v, weight]</code> (positive weights), return the maximum total weight of any directed path in the DAG (0 if no edges).',
    constraints: ['1 <= n <= 10^4', '0 <= edges.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, edges = [[0, 1, 3], [1, 2, 4], [0, 3, 2], [3, 2, 6], [2, 4, 5]]', output: '13' },
      { title: 'Test Case 2', input: 'n = 3, edges = []', output: '0' },
      { title: 'Test Case 3', input: 'n = 4, edges = [[0, 1, 10], [2, 3, 25]]', output: '25' },
      { title: 'Test Case 4', input: 'n = 2, edges = [[0, 1, 7]]', output: '7' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long longestDagEscalationPath(int n, int[][] edges) {
        List<List<int[]>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
        int[] ind = new int[n];
        for (int[] e : edges) {
            g.get(e[0]).add(new int[]{e[1], e[2]});
            ind[e[1]]++;
        }
        Queue<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (ind[i] == 0) q.add(i);
        long[] dp = new long[n];
        long best = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            best = Math.max(best, dp[u]);
            for (int[] e : g.get(u)) {
                dp[e[0]] = Math.max(dp[e[0]], dp[u] + e[1]);
                if (--ind[e[0]] == 0) q.add(e[0]);
            }
        }
        return best;
    }
}`,
    pythonSolution: `from collections import deque
def longestDagEscalationPath(n, edges):
    g = [[] for _ in range(n)]
    ind = [0] * n
    for u, v, w in edges:
        g[u].append((v, w))
        ind[v] += 1
    q = deque(i for i in range(n) if ind[i] == 0)
    dp = [0] * n
    while q:
        u = q.popleft()
        for v, w in g[u]:
            if dp[u] + w > dp[v]:
                dp[v] = dp[u] + w
            ind[v] -= 1
            if ind[v] == 0:
                q.append(v)
    return max(dp)`
  }
];
