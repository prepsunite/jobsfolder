export const BOSCH_QUESTIONS = [
  {
    number: 1,
    title: 'CAN-Bus Odd Parity Validation',
    fnName: 'countValidCanFrames',
    difficulty: 'Easy',
    description: 'In a Bosch automotive CAN-bus logger, each integer in <code>frames</code> represents a payload bitmask. A frame passes odd-parity integrity checking if its binary representation has an odd number of set bits. Return the count of valid frames.',
    constraints: ['1 <= frames.length <= 10^5', '0 <= frames[i] <= 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'frames = [7, 3, 8, 15, 11]', output: '3' },
      { title: 'Test Case 2', input: 'frames = [0, 3, 5]', output: '0' },
      { title: 'Test Case 3', input: 'frames = [1, 2, 4, 8]', output: '4' },
      { title: 'Test Case 4', input: 'frames = [255]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int countValidCanFrames(int[] frames) {
        int valid = 0;
        for (int f : frames) {
            if ((Integer.bitCount(f) & 1) == 1) valid++;
        }
        return valid;
    }
}`,
    pythonSolution: `def countValidCanFrames(frames):
    return sum(1 for f in frames if f.bit_count() % 2 == 1)`
  },
  {
    number: 2,
    title: 'ECU Fault Code Deduplication',
    fnName: 'countUniqueDtcCodes',
    difficulty: 'Easy',
    description: 'Given an OBD-II diagnostic log <code>dtcs</code> of Diagnostic Trouble Code strings, return the number of distinct DTC codes recorded.',
    constraints: ['1 <= dtcs.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'dtcs = ["P0300", "P0171", "P0300", "U0100"]', output: '3' },
      { title: 'Test Case 2', input: 'dtcs = ["C0035", "C0035"]', output: '1' },
      { title: 'Test Case 3', input: 'dtcs = ["B1001"]', output: '1' },
      { title: 'Test Case 4', input: 'dtcs = ["P0100", "P0101", "P0102", "P0103"]', output: '4' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countUniqueDtcCodes(String[] dtcs) {
        return new HashSet<>(Arrays.asList(dtcs)).size();
    }
}`,
    pythonSolution: `def countUniqueDtcCodes(dtcs):
    return len(set(dtcs))`
  },
  {
    number: 3,
    title: 'ABS Wheel Speed Spread',
    fnName: 'maxWheelSpeedSpread',
    difficulty: 'Easy',
    description: 'Given ESP/ABS telemetry snapshots <code>readings</code> where each row contains four wheel speeds <code>[FL, FR, RL, RR]</code>, return the maximum spread (<code>max - min</code>) observed in any single snapshot.',
    constraints: ['1 <= readings.length <= 10^5', 'readings[i].length == 4'],
    testCases: [
      { title: 'Test Case 1', input: 'readings = [[60, 62, 60, 61], [80, 72, 80, 79]]', output: '8' },
      { title: 'Test Case 2', input: 'readings = [[50, 50, 50, 50]]', output: '0' },
      { title: 'Test Case 3', input: 'readings = [[10, 25, 15, 20], [30, 31, 30, 29]]', output: '15' },
      { title: 'Test Case 4', input: 'readings = [[0, 100, 50, 50]]', output: '100' }
    ],
    javaSolution: `public class Solution {
    public static int maxWheelSpeedSpread(int[][] readings) {
        int best = 0;
        for (int[] row : readings) {
            int mn = row[0], mx = row[0];
            for (int v : row) {
                mn = Math.min(mn, v);
                mx = Math.max(mx, v);
            }
            best = Math.max(best, mx - mn);
        }
        return best;
    }
}`,
    pythonSolution: `def maxWheelSpeedSpread(readings):
    return max(max(r) - min(r) for r in readings)`
  },
  {
    number: 4,
    title: 'EV Battery Undervoltage Cell Count',
    fnName: 'countUndervoltCells',
    difficulty: 'Easy',
    description: 'Given EV Battery Management System (BMS) cell voltages <code>millivolts</code> and safety floor <code>minMv</code>, return the count of cells whose voltage is strictly below <code>minMv</code>.',
    constraints: ['1 <= millivolts.length <= 10^5', '0 <= millivolts[i], minMv <= 5000'],
    testCases: [
      { title: 'Test Case 1', input: 'millivolts = [3650, 3100, 3200, 2950, 3400], minMv = 3200', output: '2' },
      { title: 'Test Case 2', input: 'millivolts = [3700, 3800], minMv = 3200', output: '0' },
      { title: 'Test Case 3', input: 'millivolts = [2800, 2900], minMv = 3000', output: '2' },
      { title: 'Test Case 4', input: 'millivolts = [3200], minMv = 3200', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int countUndervoltCells(int[] millivolts, int minMv) {
        int cnt = 0;
        for (int v : millivolts) if (v < minMv) cnt++;
        return cnt;
    }
}`,
    pythonSolution: `def countUndervoltCells(millivolts, minMv):
    return sum(1 for v in millivolts if v < minMv)`
  },
  {
    number: 5,
    title: 'Odometer Tamper Monotonicity Check',
    fnName: 'isOdometerMonotonic',
    difficulty: 'Easy',
    description: 'Given sequential vehicle odometer readings <code>readings</code>, return <code>true</code> if the sequence is monotonically non-decreasing (no rollback), else <code>false</code>.',
    constraints: ['1 <= readings.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'readings = [1200, 1205, 1205, 1310]', output: 'true' },
      { title: 'Test Case 2', input: 'readings = [5000, 5100, 4900, 5200]', output: 'false' },
      { title: 'Test Case 3', input: 'readings = [42]', output: 'true' },
      { title: 'Test Case 4', input: 'readings = [10, 9]', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean isOdometerMonotonic(int[] readings) {
        for (int i = 1; i < readings.length; i++) {
            if (readings[i] < readings[i - 1]) return false;
        }
        return true;
    }
}`,
    pythonSolution: `def isOdometerMonotonic(readings):
    return all(readings[i] >= readings[i - 1] for i in range(1, len(readings)))`
  },
  {
    number: 6,
    title: 'AUTOSAR Event Flag Toggle',
    fnName: 'toggleEventFlags',
    difficulty: 'Easy',
    description: 'Given a current ECU bitmask <code>status</code> and an event mask <code>toggle</code>, flip every bit in <code>status</code> that is set in <code>toggle</code> and return the resulting integer mask.',
    constraints: ['0 <= status, toggle <= 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'status = 10, toggle = 6', output: '12' },
      { title: 'Test Case 2', input: 'status = 255, toggle = 255', output: '0' },
      { title: 'Test Case 3', input: 'status = 0, toggle = 19', output: '19' },
      { title: 'Test Case 4', input: 'status = 16, toggle = 0', output: '16' }
    ],
    javaSolution: `public class Solution {
    public static int toggleEventFlags(int status, int toggle) {
        return status ^ toggle;
    }
}`,
    pythonSolution: `def toggleEventFlags(status, toggle):
    return status ^ toggle`
  },
  {
    number: 7,
    title: 'CAN Arbitration Winning ID',
    fnName: 'winningCanMessageId',
    difficulty: 'Easy',
    description: 'On a CAN bus, dominant-bit arbitration awards transmission to the frame with the numerically smallest identifier. Given competing frame IDs <code>ids</code>, return the winning CAN ID.',
    constraints: ['1 <= ids.length <= 10^5', '0 <= ids[i] <= 2^29 - 1'],
    testCases: [
      { title: 'Test Case 1', input: 'ids = [512, 256, 128, 300]', output: '128' },
      { title: 'Test Case 2', input: 'ids = [1024]', output: '1024' },
      { title: 'Test Case 3', input: 'ids = [15, 15, 20]', output: '15' },
      { title: 'Test Case 4', input: 'ids = [999, 1, 500]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int winningCanMessageId(int[] ids) {
        int best = ids[0];
        for (int id : ids) best = Math.min(best, id);
        return best;
    }
}`,
    pythonSolution: `def winningCanMessageId(ids):
    return min(ids)`
  },
  {
    number: 8,
    title: 'AEB Emergency Brake Trigger Index',
    fnName: 'firstEmergencyZone',
    difficulty: 'Easy',
    description: 'Given ultrasonic obstacle distances <code>dists</code> over consecutive radar frames and Autonomous Emergency Braking (AEB) threshold <code>brakeDist</code>, return the 0-based index of the first frame with <code>dists[i] &lt;= brakeDist</code>, or <code>-1</code> if safe throughout.',
    constraints: ['1 <= dists.length <= 10^5', '0 <= dists[i], brakeDist <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'dists = [150, 120, 85, 60, 40], brakeDist = 80', output: '3' },
      { title: 'Test Case 2', input: 'dists = [200, 180, 150], brakeDist = 100', output: '-1' },
      { title: 'Test Case 3', input: 'dists = [50, 90], brakeDist = 50', output: '0' },
      { title: 'Test Case 4', input: 'dists = [100, 95, 90], brakeDist = 90', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int firstEmergencyZone(int[] dists, int brakeDist) {
        for (int i = 0; i < dists.length; i++) {
            if (dists[i] <= brakeDist) return i;
        }
        return -1;
    }
}`,
    pythonSolution: `def firstEmergencyZone(dists, brakeDist):
    for i, d in enumerate(dists):
        if d <= brakeDist:
            return i
    return -1`
  },
  {
    number: 9,
    title: 'BMS Peak Single-Step Thermal Spike',
    fnName: 'maxBatteryTempJump',
    difficulty: 'Easy',
    description: 'Given sequential EV battery pack temperatures <code>temps</code>, return the maximum single-step temperature increase <code>temps[i + 1] - temps[i]</code>, or <code>0</code> if the temperature never increases.',
    constraints: ['1 <= temps.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'temps = [25, 27, 35, 34, 38]', output: '8' },
      { title: 'Test Case 2', input: 'temps = [40, 38, 35, 30]', output: '0' },
      { title: 'Test Case 3', input: 'temps = [20]', output: '0' },
      { title: 'Test Case 4', input: 'temps = [10, 10, 22]', output: '12' }
    ],
    javaSolution: `public class Solution {
    public static int maxBatteryTempJump(int[] temps) {
        int best = 0;
        for (int i = 0; i + 1 < temps.length; i++) {
            best = Math.max(best, temps[i + 1] - temps[i]);
        }
        return best;
    }
}`,
    pythonSolution: `def maxBatteryTempJump(temps):
    best = 0
    for i in range(len(temps) - 1):
        if temps[i + 1] - temps[i] > best:
            best = temps[i + 1] - temps[i]
    return best`
  },
  {
    number: 10,
    title: 'LIN-Bus Inverted Byte Checksum',
    fnName: 'computeLinChecksum',
    difficulty: 'Easy',
    description: 'Given a LIN-bus byte payload <code>data</code> (each byte in <code>0..255</code>), compute the 8-bit sum modulo 256 and return its bitwise inverted checksum <code>255 - (sum % 256)</code>.',
    constraints: ['1 <= data.length <= 10^4', '0 <= data[i] <= 255'],
    testCases: [
      { title: 'Test Case 1', input: 'data = [10, 20, 30]', output: '195' },
      { title: 'Test Case 2', input: 'data = [200, 100]', output: '211' },
      { title: 'Test Case 3', input: 'data = [255]', output: '0' },
      { title: 'Test Case 4', input: 'data = [0, 0, 0]', output: '255' }
    ],
    javaSolution: `public class Solution {
    public static int computeLinChecksum(int[] data) {
        int s = 0;
        for (int b : data) s = (s + b) & 255;
        return 255 - s;
    }
}`,
    pythonSolution: `def computeLinChecksum(data):
    return 255 - (sum(data) & 255)`
  },
  {
    number: 11,
    title: 'ADAS Camera Dropped Frame ID',
    fnName: 'findDroppedFrameId',
    difficulty: 'Easy',
    description: 'An ADAS camera streams frames numbered <code>1</code> through <code>n</code>, but one frame was dropped. Given the remaining <code>n - 1</code> distinct frame IDs <code>frames</code> in arbitrary order, return the dropped frame ID.',
    constraints: ['1 <= frames.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'frames = [4, 1, 2, 5]', output: '3' },
      { title: 'Test Case 2', input: 'frames = [2]', output: '1' },
      { title: 'Test Case 3', input: 'frames = [1, 2, 3]', output: '4' },
      { title: 'Test Case 4', input: 'frames = [6, 3, 2, 1, 5]', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int findDroppedFrameId(int[] frames) {
        int n = frames.length + 1;
        int xor = 0;
        for (int i = 1; i <= n; i++) xor ^= i;
        for (int f : frames) xor ^= f;
        return xor;
    }
}`,
    pythonSolution: `def findDroppedFrameId(frames):
    n = len(frames) + 1
    x = 0
    for i in range(1, n + 1):
        x ^= i
    for f in frames:
        x ^= f
    return x`
  },
  {
    number: 12,
    title: 'Vehicle VIN Plant Prefix Match',
    fnName: 'countMatchingVins',
    difficulty: 'Easy',
    description: 'Given an array of Vehicle Identification Numbers <code>vins</code> and a manufacturing plant prefix string <code>prefix</code>, return how many VINs begin with <code>prefix</code>.',
    constraints: ['1 <= vins.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'vins = ["WBA123", "WBA999", "WAU111", "WBA000"], prefix = "WBA"', output: '3' },
      { title: 'Test Case 2', input: 'vins = ["1HGCM", "2HGCM"], prefix = "3HG"', output: '0' },
      { title: 'Test Case 3', input: 'vins = ["BOSCH01", "BOSCH02"], prefix = "BOSCH"', output: '2' },
      { title: 'Test Case 4', input: 'vins = ["ABC"], prefix = "ABCD"', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int countMatchingVins(String[] vins, String prefix) {
        int cnt = 0;
        for (String v : vins) if (v.startsWith(prefix)) cnt++;
        return cnt;
    }
}`,
    pythonSolution: `def countMatchingVins(vins, prefix):
    return sum(1 for v in vins if v.startswith(prefix))`
  },
  {
    number: 13,
    title: 'Cumulative Positive Acceleration Gain',
    fnName: 'totalAccelerationGain',
    difficulty: 'Easy',
    description: 'Given sampled vehicle speeds <code>speeds</code>, sum only the positive step-to-step speed increases <code>max(0, speeds[i] - speeds[i - 1])</code> across the trip.',
    constraints: ['1 <= speeds.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'speeds = [0, 30, 20, 50, 45]', output: '60' },
      { title: 'Test Case 2', input: 'speeds = [80, 60, 40, 20]', output: '0' },
      { title: 'Test Case 3', input: 'speeds = [10, 20, 30]', output: '20' },
      { title: 'Test Case 4', input: 'speeds = [55]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static long totalAccelerationGain(int[] speeds) {
        long gain = 0;
        for (int i = 1; i < speeds.length; i++) {
            if (speeds[i] > speeds[i - 1]) gain += speeds[i] - speeds[i - 1];
        }
        return gain;
    }
}`,
    pythonSolution: `def totalAccelerationGain(speeds):
    return sum(max(0, speeds[i] - speeds[i - 1]) for i in range(1, len(speeds)))`
  },
  {
    number: 14,
    title: 'Dominant Radar Doppler Bin',
    fnName: 'dominantRadarBin',
    difficulty: 'Easy',
    description: 'Given quantized Doppler reflection bin IDs <code>bins</code>, return the bin ID appearing most frequently. Break ties by returning the smallest bin ID.',
    constraints: ['1 <= bins.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'bins = [12, 5, 12, 8, 5, 12]', output: '12' },
      { title: 'Test Case 2', input: 'bins = [9, 4, 9, 4]', output: '4' },
      { title: 'Test Case 3', input: 'bins = [3]', output: '3' },
      { title: 'Test Case 4', input: 'bins = [1, 2, 3, 2, 1, 3]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int dominantRadarBin(int[] bins) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int b : bins) freq.put(b, freq.getOrDefault(b, 0) + 1);
        int bestId = bins[0], bestCnt = 0;
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            int k = e.getKey(), v = e.getValue();
            if (v > bestCnt || (v == bestCnt && k < bestId)) {
                bestCnt = v;
                bestId = k;
            }
        }
        return bestId;
    }
}`,
    pythonSolution: `from collections import Counter
def dominantRadarBin(bins):
    freq = Counter(bins)
    return min(freq.keys(), key=lambda x: (-freq[x], x))`
  },
  {
    number: 15,
    title: 'Regenerative Braking Net Energy Prefixes',
    fnName: 'countPositiveEnergySpans',
    difficulty: 'Medium',
    description: 'Given per-interval signed net energy deltas <code>deltas</code> (negative for propulsion draw, positive for regenerative recovery), return how many non-empty prefixes <code>deltas[0..i]</code> have a strictly positive cumulative sum.',
    constraints: ['1 <= deltas.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'deltas = [5, -3, -4, 6, 1]', output: '4' },
      { title: 'Test Case 2', input: 'deltas = [-2, -3, 5]', output: '0' },
      { title: 'Test Case 3', input: 'deltas = [1, 1, 1]', output: '3' },
      { title: 'Test Case 4', input: 'deltas = [0, 2, -2, 1]', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int countPositiveEnergySpans(int[] deltas) {
        long sum = 0;
        int cnt = 0;
        for (int d : deltas) {
            sum += d;
            if (sum > 0) cnt++;
        }
        return cnt;
    }
}`,
    pythonSolution: `def countPositiveEnergySpans(deltas):
    s = cnt = 0
    for d in deltas:
        s += d
        if s > 0:
            cnt += 1
    return cnt`
  },
  {
    number: 16,
    title: 'Radar-Camera Sensor Fusion Sync',
    fnName: 'countSyncedRadarFrames',
    difficulty: 'Medium',
    description: 'Given strictly increasing radar timestamps <code>radar</code> and camera timestamps <code>camera</code>, plus synchronization tolerance <code>tol</code>, count how many radar frames have at least one camera frame within <code>[r - tol, r + tol]</code>.',
    constraints: ['1 <= radar.length, camera.length <= 10^5', '0 <= tol <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'radar = [10, 25, 40, 60], camera = [12, 30, 58], tol = 3', output: '2' },
      { title: 'Test Case 2', input: 'radar = [100, 200], camera = [50, 300], tol = 10', output: '0' },
      { title: 'Test Case 3', input: 'radar = [10, 20, 30], camera = [10, 20, 30], tol = 0', output: '3' },
      { title: 'Test Case 4', input: 'radar = [5, 15, 25], camera = [10, 20], tol = 5', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int countSyncedRadarFrames(int[] radar, int[] camera, int tol) {
        int j = 0, synced = 0;
        for (int r : radar) {
            while (j < camera.length && camera[j] < (long) r - tol) j++;
            if (j < camera.length && Math.abs((long) camera[j] - r) <= tol) synced++;
        }
        return synced;
    }
}`,
    pythonSolution: `def countSyncedRadarFrames(radar, camera, tol):
    j = synced = 0
    for r in radar:
        while j < len(camera) and camera[j] < r - tol:
            j += 1
        if j < len(camera) and abs(camera[j] - r) <= tol:
            synced += 1
    return synced`
  },
  {
    number: 17,
    title: 'LiDAR Point Cloud Span Density',
    fnName: 'maxLidarDensityWindow',
    difficulty: 'Medium',
    description: 'Given sorted 1D LiDAR point distances <code>points</code> and beam window width <code>span</code>, return the maximum number of points that can fit within any closed interval of length <code>span</code>.',
    constraints: ['1 <= points.length <= 10^5', '0 <= span <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'points = [1, 3, 5, 7, 12, 13, 14], span = 4', output: '3' },
      { title: 'Test Case 2', input: 'points = [10, 20, 30], span = 5', output: '1' },
      { title: 'Test Case 3', input: 'points = [2, 2, 2, 6], span = 0', output: '3' },
      { title: 'Test Case 4', input: 'points = [1, 4, 5, 6, 10], span = 5', output: '4' }
    ],
    javaSolution: `public class Solution {
    public static int maxLidarDensityWindow(int[] points, int span) {
        int l = 0, best = 0;
        for (int r = 0; r < points.length; r++) {
            while ((long) points[r] - points[l] > span) l++;
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def maxLidarDensityWindow(points, span):
    l = best = 0
    for r, x in enumerate(points):
        while x - points[l] > span:
            l += 1
        if r - l + 1 > best:
            best = r - l + 1
    return best`
  },
  {
    number: 18,
    title: 'EV Trip Minimum Battery Capacity',
    fnName: 'minBatteryCapacityForTrip',
    difficulty: 'Medium',
    description: 'An EV traverses ordered highway segments with energy costs <code>legs</code> and may make at most <code>maxCharges</code> full-recharge stops between segments (splitting the trip into at most <code>maxCharges + 1</code> contiguous runs). Return the minimum battery capacity required.',
    constraints: ['1 <= legs.length <= 5 * 10^4', '0 <= maxCharges < legs.length'],
    testCases: [
      { title: 'Test Case 1', input: 'legs = [10, 20, 30, 40], maxCharges = 1', output: '60' },
      { title: 'Test Case 2', input: 'legs = [15, 25, 10, 20], maxCharges = 2', output: '30' },
      { title: 'Test Case 3', input: 'legs = [5, 5, 5], maxCharges = 0', output: '15' },
      { title: 'Test Case 4', input: 'legs = [12, 8, 20, 5], maxCharges = 3', output: '20' }
    ],
    javaSolution: `public class Solution {
    public static long minBatteryCapacityForTrip(int[] legs, int maxCharges) {
        long lo = 0, hi = 0;
        for (int x : legs) {
            lo = Math.max(lo, x);
            hi += x;
        }
        int maxRuns = maxCharges + 1;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            int runs = 1;
            long cur = 0;
            for (int x : legs) {
                if (cur + x > mid) {
                    runs++;
                    cur = x;
                } else {
                    cur += x;
                }
            }
            if (runs <= maxRuns) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minBatteryCapacityForTrip(legs, maxCharges):
    lo, hi = max(legs), sum(legs)
    max_runs = maxCharges + 1
    while lo < hi:
        mid = (lo + hi) // 2
        runs, cur = 1, 0
        for x in legs:
            if cur + x > mid:
                runs += 1
                cur = x
            else:
                cur += x
        if runs <= max_runs:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 19,
    title: 'ECU Calibration Slot Merge',
    fnName: 'mergeCalibrationSlots',
    difficulty: 'Medium',
    description: 'Given scheduled ECU calibration windows <code>slots</code> <code>[start, end]</code>, merge all overlapping or touching intervals and return the sorted merged intervals.',
    constraints: ['1 <= slots.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'slots = [[1, 4], [2, 5], [7, 9]]', output: '[[1, 5], [7, 9]]' },
      { title: 'Test Case 2', input: 'slots = [[10, 20], [5, 10]]', output: '[[5, 20]]' },
      { title: 'Test Case 3', input: 'slots = [[3, 6]]', output: '[[3, 6]]' },
      { title: 'Test Case 4', input: 'slots = [[1, 10], [2, 3], [5, 7]]', output: '[[1, 10]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] mergeCalibrationSlots(int[][] slots) {
        Arrays.sort(slots, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> res = new ArrayList<>();
        for (int[] s : slots) {
            if (res.isEmpty() || res.get(res.size() - 1)[1] < s[0]) {
                res.add(new int[]{s[0], s[1]});
            } else {
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], s[1]);
            }
        }
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def mergeCalibrationSlots(slots):
    res = []
    for s, e in sorted(slots):
        if not res or res[-1][1] < s:
            res.append([s, e])
        else:
            res[-1][1] = max(res[-1][1], e)
    return res`
  },
  {
    number: 20,
    title: 'CAN Bus Concurrent Frame Peak',
    fnName: 'maxConcurrentCanFrames',
    difficulty: 'Medium',
    description: 'Given virtual CAN channel frame intervals <code>frames</code> <code>[start, end)</code>, return the maximum number of frames overlapping at any point in time.',
    constraints: ['1 <= frames.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'frames = [[0, 10], [3, 7], [5, 12]]', output: '3' },
      { title: 'Test Case 2', input: 'frames = [[0, 5], [5, 10], [10, 15]]', output: '1' },
      { title: 'Test Case 3', input: 'frames = [[1, 8], [2, 4]]', output: '2' },
      { title: 'Test Case 4', input: 'frames = [[4, 9]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxConcurrentCanFrames(int[][] frames) {
        int n = frames.length;
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = frames[i][0];
            e[i] = frames[i][1];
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
    pythonSolution: `def maxConcurrentCanFrames(frames):
    s = sorted(f[0] for f in frames)
    e = sorted(f[1] for f in frames)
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
    title: 'Smooth Cruise Control Segment',
    fnName: 'longestSmoothSpeedSegment',
    difficulty: 'Medium',
    description: 'Given sampled vehicle speeds <code>speeds</code> and allowed cruise tolerance <code>maxDiff</code>, return the length of the longest contiguous subarray where <code>max(subarray) - min(subarray) &lt;= maxDiff</code>.',
    constraints: ['1 <= speeds.length <= 5 * 10^4', '0 <= maxDiff <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'speeds = [60, 62, 61, 65, 63, 64], maxDiff = 2', output: '3' },
      { title: 'Test Case 2', input: 'speeds = [10, 20, 30], maxDiff = 0', output: '1' },
      { title: 'Test Case 3', input: 'speeds = [50, 52, 51, 50], maxDiff = 2', output: '4' },
      { title: 'Test Case 4', input: 'speeds = [40], maxDiff = 5', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestSmoothSpeedSegment(int[] speeds, int maxDiff) {
        Deque<Integer> maxD = new ArrayDeque<>(), minD = new ArrayDeque<>();
        int l = 0, best = 0;
        for (int r = 0; r < speeds.length; r++) {
            while (!maxD.isEmpty() && speeds[maxD.peekLast()] <= speeds[r]) maxD.pollLast();
            while (!minD.isEmpty() && speeds[minD.peekLast()] >= speeds[r]) minD.pollLast();
            maxD.offerLast(r);
            minD.offerLast(r);
            while (speeds[maxD.peekFirst()] - speeds[minD.peekFirst()] > maxDiff) {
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
def longestSmoothSpeedSegment(speeds, maxDiff):
    max_d, min_d = deque(), deque()
    l = best = 0
    for r, v in enumerate(speeds):
        while max_d and speeds[max_d[-1]] <= v:
            max_d.pop()
        while min_d and speeds[min_d[-1]] >= v:
            min_d.pop()
        max_d.append(r)
        min_d.append(r)
        while speeds[max_d[0]] - speeds[min_d[0]] > maxDiff:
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
    number: 22,
    title: 'ECU Diagnostics Directory Path Resolver',
    fnName: 'resolveNavigationPath',
    difficulty: 'Medium',
    description: 'Given a sequence of ECU filesystem navigation tokens <code>steps</code> (containing folder names, <code>"."</code> to stay, or <code>".."</code> to go up one level from root <code>"/"</code>), return the canonical simplified POSIX path.',
    constraints: ['1 <= steps.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'steps = ["ecu", "can", "..", "lin", "."]', output: '/ecu/lin' },
      { title: 'Test Case 2', input: 'steps = ["..", "..", "bms"]', output: '/bms' },
      { title: 'Test Case 3', input: 'steps = ["adas", ".."]', output: '/' },
      { title: 'Test Case 4', input: 'steps = ["a", "b", "c"]', output: '/a/b/c' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static String resolveNavigationPath(String[] steps) {
        Deque<String> st = new ArrayDeque<>();
        for (String s : steps) {
            if (s.equals(".") || s.isEmpty()) continue;
            if (s.equals("..")) {
                if (!st.isEmpty()) st.pollLast();
            } else {
                st.offerLast(s);
            }
        }
        if (st.isEmpty()) return "/";
        StringBuilder sb = new StringBuilder();
        for (String d : st) sb.append('/').append(d);
        return sb.toString();
    }
}`,
    pythonSolution: `def resolveNavigationPath(steps):
    st = []
    for s in steps:
        if s == "." or not s:
            continue
        if s == "..":
            if st:
                st.pop()
        else:
            st.append(s)
    return "/" + "/".join(st)`
  },
  {
    number: 23,
    title: 'Next Stricter Speed Limit Zone',
    fnName: 'nextStricterSpeedLimit',
    difficulty: 'Medium',
    description: 'Given consecutive highway speed limit zones <code>limits</code>, for each zone <code>i</code> return the number of zones ahead until a strictly lower speed limit appears, or <code>0</code> if no upcoming zone has a lower limit.',
    constraints: ['1 <= limits.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'limits = [100, 100, 80, 120, 60]', output: '[2, 1, 2, 1, 0]' },
      { title: 'Test Case 2', input: 'limits = [40, 50, 60, 70]', output: '[0, 0, 0, 0]' },
      { title: 'Test Case 3', input: 'limits = [90, 70, 50]', output: '[1, 1, 0]' },
      { title: 'Test Case 4', input: 'limits = [60]', output: '[0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] nextStricterSpeedLimit(int[] limits) {
        int n = limits.length;
        int[] res = new int[n];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && limits[i] < limits[st.peek()]) {
                int idx = st.pop();
                res[idx] = i - idx;
            }
            st.push(i);
        }
        return res;
    }
}`,
    pythonSolution: `def nextStricterSpeedLimit(limits):
    res = [0] * len(limits)
    st = []
    for i, v in enumerate(limits):
        while st and v < limits[st[-1]]:
            idx = st.pop()
            res[idx] = i - idx
        st.append(i)
    return res`
  },
  {
    number: 24,
    title: 'EV Charging Loop Start Station',
    fnName: 'canCompleteEvLoop',
    difficulty: 'Medium',
    description: 'There are <code>n</code> EV charging stations on a circular test track. Station <code>i</code> supplies <code>charge[i]</code> kWh and driving to station <code>(i + 1) % n</code> consumes <code>cost[i]</code> kWh. Starting with an empty battery, return the smallest starting station index from which the full loop can be completed, or <code>-1</code> if impossible.',
    constraints: ['1 <= charge.length == cost.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'charge = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]', output: '3' },
      { title: 'Test Case 2', input: 'charge = [2, 3, 4], cost = [3, 4, 3]', output: '-1' },
      { title: 'Test Case 3', input: 'charge = [5, 1, 2, 3, 4], cost = [4, 4, 1, 5, 1]', output: '4' },
      { title: 'Test Case 4', input: 'charge = [10], cost = [10]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int canCompleteEvLoop(int[] charge, int[] cost) {
        long total = 0, tank = 0;
        int start = 0;
        for (int i = 0; i < charge.length; i++) {
            int diff = charge[i] - cost[i];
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
    pythonSolution: `def canCompleteEvLoop(charge, cost):
    total = tank = start = 0
    for i, (g, c) in enumerate(zip(charge, cost)):
        diff = g - c
        total += diff
        tank += diff
        if tank < 0:
            start = i + 1
            tank = 0
    return start if total >= 0 else -1`
  },
  {
    number: 25,
    title: 'Safe Dual-Caliper Pressure Pairs',
    fnName: 'countSafeBrakingPairs',
    difficulty: 'Medium',
    description: 'Given sorted brake caliper pressures <code>pressures</code> (non-decreasing) and hydraulic manifold limit <code>maxSum</code>, count how many pairs <code>(i, j)</code> with <code>i &lt; j</code> satisfy <code>pressures[i] + pressures[j] &lt;= maxSum</code>.',
    constraints: ['2 <= pressures.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'pressures = [10, 20, 30, 40], maxSum = 50', output: '4' },
      { title: 'Test Case 2', input: 'pressures = [50, 60, 70], maxSum = 90', output: '0' },
      { title: 'Test Case 3', input: 'pressures = [5, 5, 5], maxSum = 10', output: '3' },
      { title: 'Test Case 4', input: 'pressures = [1, 2, 4, 8, 16], maxSum = 10', output: '5' }
    ],
    javaSolution: `public class Solution {
    public static long countSafeBrakingPairs(int[] pressures, int maxSum) {
        int l = 0, r = pressures.length - 1;
        long ans = 0;
        while (l < r) {
            if ((long) pressures[l] + pressures[r] <= maxSum) {
                ans += (r - l);
                l++;
            } else {
                r--;
            }
        }
        return ans;
    }
}`,
    pythonSolution: `def countSafeBrakingPairs(pressures, maxSum):
    l, r = 0, len(pressures) - 1
    ans = 0
    while l < r:
        if pressures[l] + pressures[r] <= maxSum:
            ans += r - l
            l += 1
        else:
            r -= 1
    return ans`
  },
  {
    number: 26,
    title: 'LiDAR Occupancy Obstacle Clusters',
    fnName: 'countObstacleClusters',
    difficulty: 'Medium',
    description: 'Given a 2D binary LiDAR bird-eye occupancy grid <code>grid</code> where <code>1</code> represents an occupied obstacle cell and <code>0</code> represents drivable space, return the number of 4-directionally connected obstacle clusters.',
    constraints: ['1 <= grid.length, grid[0].length <= 300'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1]]', output: '2' },
      { title: 'Test Case 2', input: 'grid = [[0, 0], [0, 0]]', output: '0' },
      { title: 'Test Case 3', input: 'grid = [[1, 0, 1], [0, 1, 0], [1, 0, 1]]', output: '5' },
      { title: 'Test Case 4', input: 'grid = [[1, 1], [1, 1]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countObstacleClusters(int[][] grid) {
        int m = grid.length, n = grid[0].length, count = 0;
        boolean[][] vis = new boolean[m][n];
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        Deque<int[]> q = new ArrayDeque<>();
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 1 && !vis[i][j]) {
                    count++;
                    vis[i][j] = true;
                    q.offer(new int[]{i, j});
                    while (!q.isEmpty()) {
                        int[] cur = q.poll();
                        for (int[] d : dirs) {
                            int nr = cur[0] + d[0], nc = cur[1] + d[1];
                            if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1 && !vis[nr][nc]) {
                                vis[nr][nc] = true;
                                q.offer(new int[]{nr, nc});
                            }
                        }
                    }
                }
            }
        }
        return count;
    }
}`,
    pythonSolution: `from collections import deque
def countObstacleClusters(grid):
    m, n = len(grid), len(grid[0])
    vis = [[False] * n for _ in range(m)]
    count = 0
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 1 and not vis[i][j]:
                count += 1
                vis[i][j] = True
                q = deque([(i, j)])
                while q:
                    r, c = q.popleft()
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = r + dr, c + dc
                        if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1 and not vis[nr][nc]:
                            vis[nr][nc] = True
                            q.append((nr, nc))
    return count`
  },
  {
    number: 27,
    title: 'AUTOSAR Multi-Key Task Ordering',
    fnName: 'orderEcuTasks',
    difficulty: 'Medium',
    description: 'Given ECU tasks <code>tasks</code> where each entry is <code>[priority, execTime, taskId]</code>, sort tasks by higher <code>priority</code> first, then shorter <code>execTime</code> first, then smaller <code>taskId</code> first. Return the ordered array of <code>taskId</code>s.',
    constraints: ['1 <= tasks.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'tasks = [[5, 10, 1], [5, 4, 2], [8, 20, 3], [5, 4, 0]]', output: '[3, 0, 2, 1]' },
      { title: 'Test Case 2', input: 'tasks = [[1, 5, 10], [1, 5, 2]]', output: '[2, 10]' },
      { title: 'Test Case 3', input: 'tasks = [[9, 1, 7]]', output: '[7]' },
      { title: 'Test Case 4', input: 'tasks = [[2, 8, 4], [3, 9, 5], [2, 3, 6]]', output: '[5, 6, 4]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] orderEcuTasks(int[][] tasks) {
        Arrays.sort(tasks, (a, b) -> {
            if (a[0] != b[0]) return Integer.compare(b[0], a[0]);
            if (a[1] != b[1]) return Integer.compare(a[1], b[1]);
            return Integer.compare(a[2], b[2]);
        });
        int[] res = new int[tasks.length];
        for (int i = 0; i < tasks.length; i++) res[i] = tasks[i][2];
        return res;
    }
}`,
    pythonSolution: `def orderEcuTasks(tasks):
    return [t[2] for t in sorted(tasks, key=lambda x: (-x[0], x[1], x[2]))]`
  },
  {
    number: 28,
    title: 'Radar Range-Doppler Frame Transpose',
    fnName: 'transposeSensorFrame',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> radar range-Doppler matrix <code>frame</code>, return its <code>n x m</code> transpose.',
    constraints: ['1 <= frame.length, frame[0].length <= 300'],
    testCases: [
      { title: 'Test Case 1', input: 'frame = [[1, 2, 3], [4, 5, 6]]', output: '[[1, 4], [2, 5], [3, 6]]' },
      { title: 'Test Case 2', input: 'frame = [[1, 2], [3, 4]]', output: '[[1, 3], [2, 4]]' },
      { title: 'Test Case 3', input: 'frame = [[7]]', output: '[[7]]' },
      { title: 'Test Case 4', input: 'frame = [[10], [20], [30]]', output: '[[10, 20, 30]]' }
    ],
    javaSolution: `public class Solution {
    public static int[][] transposeSensorFrame(int[][] frame) {
        int m = frame.length, n = frame[0].length;
        int[][] out = new int[n][m];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) out[j][i] = frame[i][j];
        }
        return out;
    }
}`,
    pythonSolution: `def transposeSensorFrame(frame):
    return [list(col) for col in zip(*frame)]`
  },
  {
    number: 29,
    title: 'Fleet Depot Minimum Charging Bays',
    fnName: 'minChargingBays',
    difficulty: 'Medium',
    description: 'Given EV charging reservation intervals <code>sessions</code> <code>[start, end)</code> at a Bosch fleet depot, return the minimum number of charging bays required so no vehicle has to wait.',
    constraints: ['1 <= sessions.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'sessions = [[0, 30], [5, 10], [15, 20]]', output: '2' },
      { title: 'Test Case 2', input: 'sessions = [[7, 10], [2, 4]]', output: '1' },
      { title: 'Test Case 3', input: 'sessions = [[1, 5], [2, 6], [3, 7], [4, 8]]', output: '4' },
      { title: 'Test Case 4', input: 'sessions = [[1, 4], [4, 7]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minChargingBays(int[][] sessions) {
        int n = sessions.length;
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = sessions[i][0];
            e[i] = sessions[i][1];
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
    pythonSolution: `def minChargingBays(sessions):
    s = sorted(x[0] for x in sessions)
    e = sorted(x[1] for x in sessions)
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
    number: 30,
    title: 'Bitonic Radar Beam Peak Index',
    fnName: 'findRadarPeakIndex',
    difficulty: 'Medium',
    description: 'Given a unimodal radar return profile <code>amps</code> that strictly increases up to a single peak index <code>p</code> and then strictly decreases, return <code>p</code> in <code>O(log n)</code> time.',
    constraints: ['3 <= amps.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'amps = [1, 5, 12, 9, 3]', output: '2' },
      { title: 'Test Case 2', input: 'amps = [0, 10, 5, 2]', output: '1' },
      { title: 'Test Case 3', input: 'amps = [2, 4, 6, 8, 3]', output: '3' },
      { title: 'Test Case 4', input: 'amps = [1, 100, 1]', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int findRadarPeakIndex(int[] amps) {
        int lo = 0, hi = amps.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (amps[mid] < amps[mid + 1]) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}`,
    pythonSolution: `def findRadarPeakIndex(amps):
    lo, hi = 0, len(amps) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if amps[mid] < amps[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`
  },
  {
    number: 31,
    title: 'Sliding Window Minimum Clearance',
    fnName: 'slidingWindowMinClearance',
    difficulty: 'Medium',
    description: 'Given sequential parking-assist clearance distances <code>clearances</code> and safety window size <code>k</code>, return an array of the minimum clearance observed in each contiguous window of length <code>k</code>.',
    constraints: ['1 <= k <= clearances.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'clearances = [80, 45, 60, 30, 50], k = 3', output: '[45, 30, 30]' },
      { title: 'Test Case 2', input: 'clearances = [10, 20, 30], k = 1', output: '[10, 20, 30]' },
      { title: 'Test Case 3', input: 'clearances = [100, 90, 80, 70], k = 4', output: '[70]' },
      { title: 'Test Case 4', input: 'clearances = [25, 15, 25, 15], k = 2', output: '[15, 15, 15]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] slidingWindowMinClearance(int[] clearances, int k) {
        int n = clearances.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && clearances[dq.peekLast()] >= clearances[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) res[i - k + 1] = clearances[dq.peekFirst()];
        }
        return res;
    }
}`,
    pythonSolution: `from collections import deque
def slidingWindowMinClearance(clearances, k):
    dq = deque()
    res = []
    for i, c in enumerate(clearances):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and clearances[dq[-1]] >= c:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(clearances[dq[0]])
    return res`
  },
  {
    number: 32,
    title: 'Shortest Fuel-Surge Span',
    fnName: 'minLengthFuelExceeds',
    difficulty: 'Medium',
    description: 'Given positive fuel injection rates <code>rates</code> and surge threshold <code>target</code>, return the minimum length of a contiguous subarray whose sum is at least <code>target</code>, or <code>0</code> if no such subarray exists.',
    constraints: ['1 <= rates.length <= 10^5', '1 <= rates[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'rates = [2, 3, 1, 2, 4, 3], target = 7', output: '2' },
      { title: 'Test Case 2', input: 'rates = [1, 4, 4], target = 4', output: '1' },
      { title: 'Test Case 3', input: 'rates = [1, 1, 1, 1], target = 10', output: '0' },
      { title: 'Test Case 4', input: 'rates = [5, 1, 3, 5, 10], target = 15', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int minLengthFuelExceeds(int[] rates, int target) {
        int l = 0, best = Integer.MAX_VALUE;
        long sum = 0;
        for (int r = 0; r < rates.length; r++) {
            sum += rates[r];
            while (sum >= target) {
                best = Math.min(best, r - l + 1);
                sum -= rates[l++];
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }
}`,
    pythonSolution: `def minLengthFuelExceeds(rates, target):
    l = cur = 0
    best = float('inf')
    for r, x in enumerate(rates):
        cur += x
        while cur >= target:
            if r - l + 1 < best:
                best = r - l + 1
            cur -= rates[l]
            l += 1
    return 0 if best == float('inf') else best`
  },
  {
    number: 33,
    title: 'TPMS Tire Pressure Deviation Sort',
    fnName: 'sortByDeviation',
    difficulty: 'Medium',
    description: 'Given Tire Pressure Monitoring System (TPMS) readings <code>pressures</code> and nominal pressure <code>ideal</code>, sort the readings by <code>abs(p - ideal)</code> ascending, breaking ties by smaller pressure value first.',
    constraints: ['1 <= pressures.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'pressures = [30, 35, 32, 34, 29], ideal = 32', output: '[32, 30, 34, 29, 35]' },
      { title: 'Test Case 2', input: 'pressures = [28, 36], ideal = 32', output: '[28, 36]' },
      { title: 'Test Case 3', input: 'pressures = [33], ideal = 32', output: '[33]' },
      { title: 'Test Case 4', input: 'pressures = [40, 20, 30], ideal = 30', output: '[30, 20, 40]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] sortByDeviation(int[] pressures, int ideal) {
        Integer[] arr = new Integer[pressures.length];
        for (int i = 0; i < pressures.length; i++) arr[i] = pressures[i];
        Arrays.sort(arr, (a, b) -> {
            int da = Math.abs(a - ideal), db = Math.abs(b - ideal);
            return da != db ? Integer.compare(da, db) : Integer.compare(a, b);
        });
        int[] res = new int[pressures.length];
        for (int i = 0; i < pressures.length; i++) res[i] = arr[i];
        return res;
    }
}`,
    pythonSolution: `def sortByDeviation(pressures, ideal):
    return sorted(pressures, key=lambda p: (abs(p - ideal), p))`
  },
  {
    number: 34,
    title: 'Automated Valet Parking Bay Fit',
    fnName: 'canParkAllVehicles',
    difficulty: 'Medium',
    description: 'Given autonomous vehicle lengths <code>cars</code> and parking bay lengths <code>bays</code>, each bay can hold at most one vehicle with <code>bay &gt;= car</code>. Return <code>true</code> if every vehicle can be parked simultaneously.',
    constraints: ['1 <= cars.length, bays.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'cars = [420, 480, 390], bays = [400, 450, 500, 410]', output: 'true' },
      { title: 'Test Case 2', input: 'cars = [450, 500], bays = [460, 480]', output: 'false' },
      { title: 'Test Case 3', input: 'cars = [400, 410], bays = [450]', output: 'false' },
      { title: 'Test Case 4', input: 'cars = [350], bays = [350]', output: 'true' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean canParkAllVehicles(int[] cars, int[] bays) {
        if (cars.length > bays.length) return false;
        Arrays.sort(cars);
        Arrays.sort(bays);
        int i = 0, j = 0;
        while (i < cars.length && j < bays.length) {
            if (bays[j] >= cars[i]) i++;
            j++;
        }
        return i == cars.length;
    }
}`,
    pythonSolution: `def canParkAllVehicles(cars, bays):
    if len(cars) > len(bays):
        return False
    c = sorted(cars)
    b = sorted(bays)
    i = j = 0
    while i < len(c) and j < len(b):
        if b[j] >= c[i]:
            i += 1
        j += 1
    return i == len(c)`
  },
  {
    number: 35,
    title: 'HD-Map Roadwork Zone Insertion',
    fnName: 'insertMaintenanceWindow',
    difficulty: 'Medium',
    description: 'Given sorted non-overlapping roadwork kilometer intervals <code>intervals</code> <code>[start, end]</code> and a new alert <code>newInterval</code> <code>[s, e]</code>, insert <code>newInterval</code> and merge any overlapping intervals, returning the sorted result.',
    constraints: ['0 <= intervals.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'intervals = [[1, 3], [6, 9]], newInterval = [2, 5]', output: '[[1, 5], [6, 9]]' },
      { title: 'Test Case 2', input: 'intervals = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], newInterval = [4, 8]', output: '[[1, 2], [3, 10], [12, 16]]' },
      { title: 'Test Case 3', input: 'intervals = [], newInterval = [5, 7]', output: '[[5, 7]]' },
      { title: 'Test Case 4', input: 'intervals = [[1, 5]], newInterval = [6, 8]', output: '[[1, 5], [6, 8]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] insertMaintenanceWindow(int[][] intervals, int[] newInterval) {
        List<int[]> res = new ArrayList<>();
        int i = 0, n = intervals.length;
        int ns = newInterval[0], ne = newInterval[1];
        while (i < n && intervals[i][1] < ns) res.add(intervals[i++]);
        while (i < n && intervals[i][0] <= ne) {
            ns = Math.min(ns, intervals[i][0]);
            ne = Math.max(ne, intervals[i][1]);
            i++;
        }
        res.add(new int[]{ns, ne});
        while (i < n) res.add(intervals[i++]);
        return res.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def insertMaintenanceWindow(intervals, newInterval):
    res = []
    i, n = 0, len(intervals)
    ns, ne = newInterval
    while i < n and intervals[i][1] < ns:
        res.append(intervals[i])
        i += 1
    while i < n and intervals[i][0] <= ne:
        ns = min(ns, intervals[i][0])
        ne = max(ne, intervals[i][1])
        i += 1
    res.append([ns, ne])
    while i < n:
        res.append(intervals[i])
        i += 1
    return res`
  },
  {
    number: 36,
    title: 'CAN Gateway Shortest Hop Route',
    fnName: 'shortestCanGatewayPath',
    difficulty: 'Medium',
    description: 'An automotive E/E architecture has <code>n</code> ECU nodes (<code>0..n-1</code>) linked by bidirectional CAN-FD gateways <code>bridges</code> <code>[u, v]</code>. Return the minimum hop count from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 10^4', '0 <= bridges.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, bridges = [[0, 1], [1, 2], [2, 4], [0, 3], [3, 4]], src = 0, dst = 4', output: '2' },
      { title: 'Test Case 2', input: 'n = 4, bridges = [[0, 1], [2, 3]], src = 0, dst = 3', output: '-1' },
      { title: 'Test Case 3', input: 'n = 3, bridges = [[0, 1]], src = 2, dst = 2', output: '0' },
      { title: 'Test Case 4', input: 'n = 4, bridges = [[0, 1], [1, 2], [2, 3]], src = 0, dst = 3', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int shortestCanGatewayPath(int n, int[][] bridges, int src, int dst) {
        if (src == dst) return 0;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] b : bridges) {
            adj.get(b[0]).add(b[1]);
            adj.get(b[1]).add(b[0]);
        }
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        dist[src] = 0;
        Deque<Integer> q = new ArrayDeque<>();
        q.offer(src);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    if (v == dst) return dist[v];
                    q.offer(v);
                }
            }
        }
        return -1;
    }
}`,
    pythonSolution: `from collections import deque
def shortestCanGatewayPath(n, bridges, src, dst):
    if src == dst:
        return 0
    adj = [[] for _ in range(n)]
    for u, v in bridges:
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
    number: 37,
    title: 'AUTOSAR Runnable Execution Order',
    fnName: 'scheduleAutosarRunnables',
    difficulty: 'Medium',
    description: 'Given <code>n</code> AUTOSAR runnables (<code>0..n-1</code>) and precedence constraints <code>deps</code> where <code>[before, after]</code> requires <code>before</code> to execute prior to <code>after</code>, return the lexicographically smallest valid execution schedule, or <code>[]</code> if a cycle exists.',
    constraints: ['1 <= n <= 10^4', '0 <= deps.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, deps = [[0, 2], [1, 2], [2, 3]]', output: '[0, 1, 2, 3]' },
      { title: 'Test Case 2', input: 'n = 3, deps = [[0, 1], [1, 2], [2, 0]]', output: '[]' },
      { title: 'Test Case 3', input: 'n = 3, deps = [[2, 0]]', output: '[1, 2, 0]' },
      { title: 'Test Case 4', input: 'n = 2, deps = []', output: '[0, 1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] scheduleAutosarRunnables(int n, int[][] deps) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] d : deps) {
            adj.get(d[0]).add(d[1]);
            indeg[d[1]]++;
        }
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) pq.offer(i);
        int[] order = new int[n];
        int k = 0;
        while (!pq.isEmpty()) {
            int u = pq.poll();
            order[k++] = u;
            for (int v : adj.get(u)) {
                if (--indeg[v] == 0) pq.offer(v);
            }
        }
        return k == n ? order : new int[0];
    }
}`,
    pythonSolution: `import heapq
def scheduleAutosarRunnables(n, deps):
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
    title: 'Vehicle ECU Fault Domain Clusters',
    fnName: 'countFaultSubsystems',
    difficulty: 'Medium',
    description: 'Given <code>n</code> vehicle ECUs (<code>0..n-1</code>) and shared power/bus couplings <code>links</code> <code>[u, v]</code>, return the number of disjoint fault-containment domains.',
    constraints: ['1 <= n <= 10^4', '0 <= links.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, links = [[0, 1], [2, 3], [3, 4]]', output: '2' },
      { title: 'Test Case 2', input: 'n = 3, links = [[0, 1], [1, 2]]', output: '1' },
      { title: 'Test Case 3', input: 'n = 4, links = []', output: '4' },
      { title: 'Test Case 4', input: 'n = 6, links = [[0, 2], [1, 3], [4, 5], [2, 4]]', output: '2' }
    ],
    javaSolution: `public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static int countFaultSubsystems(int n, int[][] links) {
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        int comps = n;
        for (int[] e : links) {
            int ru = find(p, e[0]), rv = find(p, e[1]);
            if (ru != rv) {
                p[ru] = rv;
                comps--;
            }
        }
        return comps;
    }
}`,
    pythonSolution: `def countFaultSubsystems(n, links):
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
    title: 'K Closest Radar Target Distances',
    fnName: 'kClosestRadarTargets',
    difficulty: 'Medium',
    description: 'Given detected 2D radar objects <code>targets</code> <code>[[x, y], ...]</code> relative to the ego vehicle at <code>(0, 0)</code> and integer <code>k</code>, return the <code>k</code> smallest squared Euclidean distances <code>x^2 + y^2</code> sorted ascending.',
    constraints: ['1 <= k <= targets.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'targets = [[3, 4], [1, 1], [-2, 2], [0, 5]], k = 2', output: '[2, 8]' },
      { title: 'Test Case 2', input: 'targets = [[1, 3], [-2, 2]], k = 1', output: '[8]' },
      { title: 'Test Case 3', input: 'targets = [[0, 2], [2, 0], [1, 1]], k = 3', output: '[2, 4, 4]' },
      { title: 'Test Case 4', input: 'targets = [[5, 5]], k = 1', output: '[50]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long[] kClosestRadarTargets(int[][] targets, int k) {
        PriorityQueue<Long> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        for (int[] t : targets) {
            long d = (long) t[0] * t[0] + (long) t[1] * t[1];
            maxHeap.offer(d);
            if (maxHeap.size() > k) maxHeap.poll();
        }
        long[] res = new long[k];
        for (int i = k - 1; i >= 0; i--) res[i] = maxHeap.poll();
        return res;
    }
}`,
    pythonSolution: `import heapq
def kClosestRadarTargets(targets, k):
    max_h = []
    for x, y in targets:
        d = x * x + y * y
        heapq.heappush(max_h, -d)
        if len(max_h) > k:
            heapq.heappop(max_h)
    return sorted(-v for v in max_h)`
  },
  {
    number: 40,
    title: 'DTC Diagnostic Prefix Trie Counter',
    fnName: 'countDtcWithPrefix',
    difficulty: 'Medium',
    description: 'Given known vehicle fault code strings <code>codes</code> and prefix queries <code>queries</code>, return an array containing the number of fault codes starting with each query prefix.',
    constraints: ['1 <= codes.length, queries.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'codes = ["P0100", "P0101", "P0200", "U0100"], queries = ["P01", "P0", "C0"]', output: '[2, 3, 0]' },
      { title: 'Test Case 2', input: 'codes = ["B100", "B101"], queries = ["B10"]', output: '[2]' },
      { title: 'Test Case 3', input: 'codes = ["U0001"], queries = ["U0001", "U00012"]', output: '[1, 0]' },
      { title: 'Test Case 4', input: 'codes = ["P1", "P2", "P3"], queries = ["P"]', output: '[3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static class Node {
        Map<Character, Node> ch = new HashMap<>();
        int cnt = 0;
    }
    public static int[] countDtcWithPrefix(String[] codes, String[] queries) {
        Node root = new Node();
        for (String s : codes) {
            Node cur = root;
            for (int i = 0; i < s.length(); i++) {
                cur = cur.ch.computeIfAbsent(s.charAt(i), k -> new Node());
                cur.cnt++;
            }
        }
        int[] res = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            Node cur = root;
            for (int j = 0; j < queries[i].length() && cur != null; j++) {
                cur = cur.ch.get(queries[i].charAt(j));
            }
            res[i] = cur == null ? 0 : cur.cnt;
        }
        return res;
    }
}`,
    pythonSolution: `def countDtcWithPrefix(codes, queries):
    root = {}
    for s in codes:
        cur = root
        for c in s:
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
    title: 'ADAS Safe Lane Grid Paths',
    fnName: 'countSafeLanePaths',
    difficulty: 'Medium',
    description: 'An autonomous shuttle moves from <code>(0, 0)</code> to <code>(m - 1, n - 1)</code> on an <code>m x n</code> <code>grid</code> (<code>0</code> = clear, <code>1</code> = cone) moving only right or down. Return the number of distinct safe paths modulo <code>10^9 + 7</code>.',
    constraints: ['1 <= grid.length, grid[0].length <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]', output: '2' },
      { title: 'Test Case 2', input: 'grid = [[0, 1], [0, 0]]', output: '1' },
      { title: 'Test Case 3', input: 'grid = [[1, 0], [0, 0]]', output: '0' },
      { title: 'Test Case 4', input: 'grid = [[0, 0], [0, 0]]', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int countSafeLanePaths(int[][] grid) {
        int MOD = 1_000_000_007;
        int m = grid.length, n = grid[0].length;
        int[] dp = new int[n];
        dp[0] = grid[0][0] == 1 ? 0 : 1;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 1) dp[j] = 0;
                else if (j > 0) dp[j] = (dp[j] + dp[j - 1]) % MOD;
            }
        }
        return dp[n - 1];
    }
}`,
    pythonSolution: `def countSafeLanePaths(grid):
    MOD = 10**9 + 7
    m, n = len(grid), len(grid[0])
    dp = [0] * n
    dp[0] = 0 if grid[0][0] == 1 else 1
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 1:
                dp[j] = 0
            elif j > 0:
                dp[j] = (dp[j] + dp[j - 1]) % MOD
    return dp[n - 1]`
  },
  {
    number: 42,
    title: 'Fastest ADAS Road Network Route',
    fnName: 'minWeightedRouteCost',
    difficulty: 'Medium',
    description: 'Given <code>n</code> map junctions (<code>0..n-1</code>) and directed road segments <code>roads</code> <code>[u, v, travelTime]</code> (non-negative times), return the minimum travel time from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 10^4', '0 <= roads.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, roads = [[0, 1, 5], [0, 2, 2], [2, 1, 1], [1, 3, 4]], src = 0, dst = 3', output: '7' },
      { title: 'Test Case 2', input: 'n = 3, roads = [[0, 1, 3]], src = 0, dst = 2', output: '-1' },
      { title: 'Test Case 3', input: 'n = 2, roads = [[0, 1, 10]], src = 0, dst = 0', output: '0' },
      { title: 'Test Case 4', input: 'n = 4, roads = [[0, 1, 1], [1, 2, 2], [2, 3, 3], [0, 3, 10]], src = 0, dst = 3', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long minWeightedRouteCost(int n, int[][] roads, int src, int dst) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] r : roads) adj.get(r[0]).add(new int[]{r[1], r[2]});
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
def minWeightedRouteCost(n, roads, src, dst):
    adj = [[] for _ in range(n)]
    for u, v, w in roads:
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
    title: 'BMS Charging Step Combinations',
    fnName: 'countChargingStepWays',
    difficulty: 'Medium',
    description: 'A smart EV charger supports discrete charge quanta <code>steps</code> (unlimited reuse). Return the number of distinct combinations (order-independent) that sum to exact State-of-Charge gain <code>target</code>.',
    constraints: ['1 <= steps.length <= 20', '0 <= target <= 5000'],
    testCases: [
      { title: 'Test Case 1', input: 'steps = [1, 2, 5], target = 5', output: '4' },
      { title: 'Test Case 2', input: 'steps = [2], target = 3', output: '0' },
      { title: 'Test Case 3', input: 'steps = [10], target = 10', output: '1' },
      { title: 'Test Case 4', input: 'steps = [1, 3, 4], target = 0', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static long countChargingStepWays(int[] steps, int target) {
        long[] dp = new long[target + 1];
        dp[0] = 1;
        for (int s : steps) {
            for (int t = s; t <= target; t++) {
                dp[t] += dp[t - s];
            }
        }
        return dp[target];
    }
}`,
    pythonSolution: `def countChargingStepWays(steps, target):
    dp = [0] * (target + 1)
    dp[0] = 1
    for s in steps:
        for t in range(s, target + 1):
            dp[t] += dp[t - s]
    return dp[target]`
  },
  {
    number: 44,
    title: 'Fleet Telemetry Longest Shared Route',
    fnName: 'longestSharedWaypointRoute',
    difficulty: 'Medium',
    description: 'Given two recorded GPS waypoint ID sequences <code>routeA</code> and <code>routeB</code>, return the length of their longest common subsequence of waypoints.',
    constraints: ['1 <= routeA.length, routeB.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'routeA = [10, 20, 30, 40, 50], routeB = [20, 35, 40, 50]', output: '3' },
      { title: 'Test Case 2', input: 'routeA = [1, 2, 3], routeB = [4, 5, 6]', output: '0' },
      { title: 'Test Case 3', input: 'routeA = [7, 8, 9], routeB = [7, 8, 9]', output: '3' },
      { title: 'Test Case 4', input: 'routeA = [1, 3, 1, 4], routeB = [3, 1, 4]', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int longestSharedWaypointRoute(int[] routeA, int[] routeB) {
        int m = routeA.length, n = routeB.length;
        int[] dp = new int[n + 1];
        for (int i = 1; i <= m; i++) {
            int prev = 0;
            for (int j = 1; j <= n; j++) {
                int tmp = dp[j];
                if (routeA[i - 1] == routeB[j - 1]) dp[j] = prev + 1;
                else dp[j] = Math.max(dp[j], dp[j - 1]);
                prev = tmp;
            }
        }
        return dp[n];
    }
}`,
    pythonSolution: `def longestSharedWaypointRoute(routeA, routeB):
    n = len(routeB)
    dp = [0] * (n + 1)
    for a in routeA:
        prev = 0
        for j, b in enumerate(routeB, 1):
            tmp = dp[j]
            if a == b:
                dp[j] = prev + 1
            elif dp[j - 1] > dp[j]:
                dp[j] = dp[j - 1]
            prev = tmp
    return dp[n]`
  },
  {
    number: 45,
    title: 'V2X Roadside Mesh Backbone MST',
    fnName: 'minV2xBackboneCost',
    difficulty: 'Hard',
    description: 'Given <code>n</code> V2X roadside units (<code>0..n-1</code>) and candidate undirected fiber links <code>links</code> <code>[u, v, cost]</code>, return the minimum total cost to connect all units into one network, or <code>-1</code> if impossible.',
    constraints: ['1 <= n <= 10^4', '0 <= links.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, links = [[0, 1, 5], [1, 2, 3], [2, 3, 4], [0, 3, 10], [0, 2, 6]]', output: '12' },
      { title: 'Test Case 2', input: 'n = 3, links = [[0, 1, 2]]', output: '-1' },
      { title: 'Test Case 3', input: 'n = 1, links = []', output: '0' },
      { title: 'Test Case 4', input: 'n = 3, links = [[0, 1, 1], [1, 2, 2], [0, 2, 5]]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static long minV2xBackboneCost(int n, int[][] links) {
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
    pythonSolution: `def minV2xBackboneCost(n, links):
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
    number: 46,
    title: 'ADAS Maneuver Sequence Edit Distance',
    fnName: 'minTrajectoryEdits',
    difficulty: 'Hard',
    description: 'Given two encoded ADAS driving maneuver strings <code>planA</code> and <code>planB</code>, return the minimum number of single-character insertions, deletions, or replacements needed to transform <code>planA</code> into <code>planB</code>.',
    constraints: ['0 <= planA.length, planB.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'planA = "LSRB", planB = "LBR"', output: '2' },
      { title: 'Test Case 2', input: 'planA = "STOP", planB = "STOP"', output: '0' },
      { title: 'Test Case 3', input: 'planA = "ACCEL", planB = "DECEL"', output: '2' },
      { title: 'Test Case 4', input: 'planA = "", planB = "GO"', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int minTrajectoryEdits(String planA, String planB) {
        int m = planA.length(), n = planB.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (planA.charAt(i - 1) == planB.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
            }
        }
        return dp[m][n];
    }
}`,
    pythonSolution: `def minTrajectoryEdits(planA, planB):
    m, n = len(planA), len(planB)
    dp = list(range(n + 1))
    for i in range(1, m + 1):
        ndp = [i] + [0] * n
        for j in range(1, n + 1):
            if planA[i - 1] == planB[j - 1]:
                ndp[j] = dp[j - 1]
            else:
                ndp[j] = 1 + min(dp[j - 1], dp[j], ndp[j - 1])
        dp = ndp
    return dp[n]`
  },
  {
    number: 47,
    title: 'EV Highway Minimum Recharge Stops',
    fnName: 'minRefuelStops',
    difficulty: 'Hard',
    description: 'An EV travels <code>target</code> km starting with <code>startFuel</code> km of range (1 unit fuel = 1 km). Along the route are charging stations <code>stations</code> sorted by distance <code>[pos, charge]</code>. Return the minimum number of recharge stops to reach <code>target</code>, or <code>-1</code> if impossible.',
    constraints: ['1 <= target, startFuel <= 10^9', '0 <= stations.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'target = 100, startFuel = 10, stations = [[10, 60], [20, 30], [30, 30], [60, 40]]', output: '2' },
      { title: 'Test Case 2', input: 'target = 100, startFuel = 1, stations = [[10, 100]]', output: '-1' },
      { title: 'Test Case 3', input: 'target = 50, startFuel = 60, stations = []', output: '0' },
      { title: 'Test Case 4', input: 'target = 100, startFuel = 50, stations = [[25, 25], [50, 50]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minRefuelStops(int target, int startFuel, int[][] stations) {
        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
        long range = startFuel;
        int stops = 0, i = 0;
        while (range < target) {
            while (i < stations.length && stations[i][0] <= range) {
                pq.offer(stations[i][1]);
                i++;
            }
            if (pq.isEmpty()) return -1;
            range += pq.poll();
            stops++;
        }
        return stops;
    }
}`,
    pythonSolution: `import heapq
def minRefuelStops(target, startFuel, stations):
    pq = []
    reach = startFuel
    stops = i = 0
    while reach < target:
        while i < len(stations) and stations[i][0] <= reach:
            heapq.heappush(pq, -stations[i][1])
            i += 1
        if not pq:
            return -1
        reach += -heapq.heappop(pq)
        stops += 1
    return stops`
  },
  {
    number: 48,
    title: 'Autonomous Grid Path With Overrides',
    fnName: 'shortestPathWithObstacles',
    difficulty: 'Hard',
    description: 'Given an <code>m x n</code> grid <code>grid</code> (<code>0</code> = clear, <code>1</code> = movable cone) and obstacle-override budget <code>k</code>, return the minimum 4-directional steps from <code>(0, 0)</code> to <code>(m - 1, n - 1)</code> clearing at most <code>k</code> cones, or <code>-1</code> if unreachable.',
    constraints: ['1 <= grid.length, grid[0].length <= 40', '0 <= k <= 1600'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[0, 0, 0], [1, 1, 0], [0, 0, 0], [0, 1, 1], [0, 0, 0]], k = 1', output: '6' },
      { title: 'Test Case 2', input: 'grid = [[0, 1, 1], [1, 1, 1], [1, 0, 0]], k = 1', output: '-1' },
      { title: 'Test Case 3', input: 'grid = [[0]], k = 0', output: '0' },
      { title: 'Test Case 4', input: 'grid = [[0, 1], [1, 0]], k = 1', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int shortestPathWithObstacles(int[][] grid, int k) {
        int m = grid.length, n = grid[0].length;
        if (m == 1 && n == 1) return 0;
        if (k >= m + n - 2) return m + n - 2;
        int[][] bestRem = new int[m][n];
        for (int[] row : bestRem) Arrays.fill(row, -1);
        bestRem[0][0] = k;
        Deque<int[]> q = new ArrayDeque<>();
        q.offer(new int[]{0, 0, k, 0});
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int r = cur[0], c = cur[1], rem = cur[2], steps = cur[3];
            for (int[] d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                int nrem = rem - grid[nr][nc];
                if (nrem >= 0 && nrem > bestRem[nr][nc]) {
                    if (nr == m - 1 && nc == n - 1) return steps + 1;
                    bestRem[nr][nc] = nrem;
                    q.offer(new int[]{nr, nc, nrem, steps + 1});
                }
            }
        }
        return -1;
    }
}`,
    pythonSolution: `from collections import deque
def shortestPathWithObstacles(grid, k):
    m, n = len(grid), len(grid[0])
    if m == 1 and n == 1:
        return 0
    if k >= m + n - 2:
        return m + n - 2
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
    number: 49,
    title: 'Predictive Eco-Driving Knapsack',
    fnName: 'maxEcoDrivingScore',
    difficulty: 'Medium',
    description: 'Given candidate predictive cruise maneuvers <code>maneuvers</code> where each entry is <code>[energyCost, ecoScore]</code> and total <code>energyBudget</code>, return the maximum total <code>ecoScore</code> achievable using each maneuver at most once.',
    constraints: ['1 <= maneuvers.length <= 200', '0 <= energyBudget <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'maneuvers = [[3, 10], [4, 15], [2, 7]], energyBudget = 5', output: '17' },
      { title: 'Test Case 2', input: 'maneuvers = [[6, 20], [5, 18]], energyBudget = 4', output: '0' },
      { title: 'Test Case 3', input: 'maneuvers = [[1, 5], [2, 8], [3, 12]], energyBudget = 6', output: '25' },
      { title: 'Test Case 4', input: 'maneuvers = [[2, 9], [2, 11], [3, 12]], energyBudget = 4', output: '20' }
    ],
    javaSolution: `public class Solution {
    public static int maxEcoDrivingScore(int[][] maneuvers, int energyBudget) {
        int[] dp = new int[energyBudget + 1];
        for (int[] m : maneuvers) {
            int cost = m[0], score = m[1];
            for (int b = energyBudget; b >= cost; b--) {
                dp[b] = Math.max(dp[b], dp[b - cost] + score);
            }
        }
        return dp[energyBudget];
    }
}`,
    pythonSolution: `def maxEcoDrivingScore(maneuvers, energyBudget):
    dp = [0] * (energyBudget + 1)
    for cost, score in maneuvers:
        for b in range(energyBudget, cost - 1, -1):
            if dp[b - cost] + score > dp[b]:
                dp[b] = dp[b - cost] + score
    return dp[energyBudget]`
  },
  {
    number: 50,
    title: 'Critical ECU Gateway Articulation Count',
    fnName: 'countCriticalEcuHubs',
    difficulty: 'Hard',
    description: 'Given <code>n</code> vehicle ECUs (<code>0..n-1</code>) connected by undirected bus links <code>links</code> <code>[u, v]</code>, count how many ECUs are articulation points whose single failure disconnects at least one existing connected component.',
    constraints: ['1 <= n <= 5 * 10^4', '0 <= links.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, links = [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4]]', output: '2' },
      { title: 'Test Case 2', input: 'n = 4, links = [[0, 1], [1, 2], [2, 3], [3, 0]]', output: '0' },
      { title: 'Test Case 3', input: 'n = 4, links = [[0, 1], [0, 2], [0, 3]]', output: '1' },
      { title: 'Test Case 4', input: 'n = 3, links = [[0, 1], [1, 2]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int timer;
    private static void dfs(int u, int p, List<List<Integer>> adj, int[] tin, int[] low, boolean[] isArt) {
        tin[u] = low[u] = ++timer;
        int children = 0;
        for (int v : adj.get(u)) {
            if (v == p) continue;
            if (tin[v] != 0) {
                low[u] = Math.min(low[u], tin[v]);
            } else {
                children++;
                dfs(v, u, adj, tin, low, isArt);
                low[u] = Math.min(low[u], low[v]);
                if (p != -1 && low[v] >= tin[u]) isArt[u] = true;
            }
        }
        if (p == -1 && children > 1) isArt[u] = true;
    }
    public static int countCriticalEcuHubs(int n, int[][] links) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : links) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        int[] tin = new int[n], low = new int[n];
        boolean[] isArt = new boolean[n];
        timer = 0;
        for (int i = 0; i < n; i++) {
            if (tin[i] == 0) dfs(i, -1, adj, tin, low, isArt);
        }
        int cnt = 0;
        for (boolean b : isArt) if (b) cnt++;
        return cnt;
    }
}`,
    pythonSolution: `import sys
def countCriticalEcuHubs(n, links):
    sys.setrecursionlimit(max(sys.getrecursionlimit(), n + 500))
    adj = [[] for _ in range(n)]
    for u, v in links:
        adj[u].append(v)
        adj[v].append(u)
    tin = [0] * n
    low = [0] * n
    is_art = [False] * n
    timer = [0]
    def dfs(u, p):
        timer[0] += 1
        tin[u] = low[u] = timer[0]
        children = 0
        for v in adj[u]:
            if v == p:
                continue
            if tin[v]:
                low[u] = min(low[u], tin[v])
            else:
                children += 1
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if p != -1 and low[v] >= tin[u]:
                    is_art[u] = True
        if p == -1 and children > 1:
            is_art[u] = True
    for i in range(n):
        if tin[i] == 0:
            dfs(i, -1)
    return sum(1 for x in is_art if x)`
  }
];
