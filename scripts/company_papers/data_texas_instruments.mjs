export const TEXAS_INSTRUMENTS_QUESTIONS = [
  {
    number: 1,
    title: 'GPIO Register Bitfield Update',
    fnName: 'setRegisterField',
    difficulty: 'Easy',
    description: 'Given a non-negative 31-bit control register value <code>reg</code>, bit offset <code>pos</code>, field width <code>width</code>, and new value <code>fieldVal</code>, clear the <code>width</code> bits starting at bit <code>pos</code> and write the lower <code>width</code> bits of <code>fieldVal</code> into that field. Return the updated register value.',
    constraints: ['0 <= reg <= 2^30', '0 <= pos, width <= 20', 'pos + width <= 30'],
    testCases: [
      { title: 'Test Case 1', input: 'reg = 255, pos = 2, width = 3, fieldVal = 2', output: '235' },
      { title: 'Test Case 2', input: 'reg = 0, pos = 4, width = 4, fieldVal = 15', output: '240' },
      { title: 'Test Case 3', input: 'reg = 1023, pos = 0, width = 4, fieldVal = 0', output: '1008' },
      { title: 'Test Case 4', input: 'reg = 16, pos = 1, width = 2, fieldVal = 7', output: '22' }
    ],
    javaSolution: `public class Solution {
    public static int setRegisterField(int reg, int pos, int width, int fieldVal) {
        int mask = ((1 << width) - 1) << pos;
        return (reg & ~mask) | ((fieldVal & ((1 << width) - 1)) << pos);
    }
}`,
    pythonSolution: `def setRegisterField(reg, pos, width, fieldVal):
    mask = ((1 << width) - 1) << pos
    return (reg & ~mask) | ((fieldVal & ((1 << width) - 1)) << pos)`
  },
  {
    number: 2,
    title: 'UART Frame Even Parity Audit',
    fnName: 'countValidParityFrames',
    difficulty: 'Easy',
    description: 'In a UART receiver, each integer in <code>frames</code> represents a received 8-bit frame (<code>0..255</code>). A frame passes even-parity verification if its binary representation has an even number of set bits. Return how many frames pass.',
    constraints: ['1 <= frames.length <= 10^5', '0 <= frames[i] <= 255'],
    testCases: [
      { title: 'Test Case 1', input: 'frames = [3, 7, 12, 15, 1]', output: '3' },
      { title: 'Test Case 2', input: 'frames = [0, 255]', output: '2' },
      { title: 'Test Case 3', input: 'frames = [1, 2, 4, 8]', output: '0' },
      { title: 'Test Case 4', input: 'frames = [6, 9, 10]', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int countValidParityFrames(int[] frames) {
        int valid = 0;
        for (int f : frames) {
            if ((Integer.bitCount(f) & 1) == 0) valid++;
        }
        return valid;
    }
}`,
    pythonSolution: `def countValidParityFrames(frames):
    return sum(1 for f in frames if f.bit_count() % 2 == 0)`
  },
  {
    number: 3,
    title: 'ADC Sample Offset Calibration',
    fnName: 'calibrateAdcSamples',
    difficulty: 'Easy',
    description: 'Given raw ADC readings <code>samples</code>, a signed calibration <code>offset</code>, and saturation ceiling <code>maxCode</code>, add <code>offset</code> to each sample and clamp the result into <code>[0, maxCode]</code>. Return the calibrated array.',
    constraints: ['1 <= samples.length <= 10^5', '0 <= maxCode <= 65535'],
    testCases: [
      { title: 'Test Case 1', input: 'samples = [10, 4090, 200], offset = 15, maxCode = 4095', output: '[25, 4095, 215]' },
      { title: 'Test Case 2', input: 'samples = [5, 20, 100], offset = -10, maxCode = 4095', output: '[0, 10, 90]' },
      { title: 'Test Case 3', input: 'samples = [0, 100], offset = 0, maxCode = 50', output: '[0, 50]' },
      { title: 'Test Case 4', input: 'samples = [500], offset = -600, maxCode = 1000', output: '[0]' }
    ],
    javaSolution: `public class Solution {
    public static int[] calibrateAdcSamples(int[] samples, int offset, int maxCode) {
        int[] out = new int[samples.length];
        for (int i = 0; i < samples.length; i++) {
            int val = samples[i] + offset;
            if (val < 0) val = 0;
            if (val > maxCode) val = maxCode;
            out[i] = val;
        }
        return out;
    }
}`,
    pythonSolution: `def calibrateAdcSamples(samples, offset, maxCode):
    return [max(0, min(maxCode, s + offset)) for s in samples]`
  },
  {
    number: 4,
    title: 'Highest Priority Pending IRQ',
    fnName: 'highestPriorityIrq',
    difficulty: 'Easy',
    description: 'An interrupt controller exposes a 31-bit pending mask <code>pending</code> where bit <code>i</code> (0-indexed from LSB) has higher priority than bit <code>j</code> when <code>i &lt; j</code>. Return the lowest set bit index, or <code>-1</code> if <code>pending == 0</code>.',
    constraints: ['0 <= pending <= 2^31 - 1'],
    testCases: [
      { title: 'Test Case 1', input: 'pending = 24', output: '3' },
      { title: 'Test Case 2', input: 'pending = 1', output: '0' },
      { title: 'Test Case 3', input: 'pending = 0', output: '-1' },
      { title: 'Test Case 4', input: 'pending = 128', output: '7' }
    ],
    javaSolution: `public class Solution {
    public static int highestPriorityIrq(int pending) {
        if (pending == 0) return -1;
        return Integer.numberOfTrailingZeros(pending);
    }
}`,
    pythonSolution: `def highestPriorityIrq(pending):
    if pending == 0:
        return -1
    return (pending & -pending).bit_length() - 1`
  },
  {
    number: 5,
    title: 'Circular Ring Buffer Cursor',
    fnName: 'advanceRingCursor',
    difficulty: 'Easy',
    description: 'A DMA circular ring buffer has capacity <code>cap</code> (indices <code>0..cap-1</code>). Starting at index <code>head</code>, advance by signed integer <code>steps</code> (positive forward, negative backward, wrapping around). Return the final index in <code>[0, cap - 1]</code>.',
    constraints: ['1 <= cap <= 10^5', '0 <= head < cap', '-10^9 <= steps <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'cap = 8, head = 6, steps = 5', output: '3' },
      { title: 'Test Case 2', input: 'cap = 8, head = 2, steps = -5', output: '5' },
      { title: 'Test Case 3', input: 'cap = 10, head = 0, steps = -100', output: '0' },
      { title: 'Test Case 4', input: 'cap = 1, head = 0, steps = 99', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int advanceRingCursor(int cap, int head, int steps) {
        return (int) (((head + (long) steps) % cap + cap) % cap);
    }
}`,
    pythonSolution: `def advanceRingCursor(cap, head, steps):
    return (head + steps) % cap`
  },
  {
    number: 6,
    title: 'Firmware Packet XOR Checksum',
    fnName: 'computeXorChecksum',
    difficulty: 'Easy',
    description: 'Given a byte payload array <code>packet</code> where each entry is in <code>0..255</code>, compute and return the bitwise XOR checksum across all bytes.',
    constraints: ['1 <= packet.length <= 10^5', '0 <= packet[i] <= 255'],
    testCases: [
      { title: 'Test Case 1', input: 'packet = [170, 85, 255]', output: '0' },
      { title: 'Test Case 2', input: 'packet = [12, 5, 9]', output: '0' },
      { title: 'Test Case 3', input: 'packet = [1, 2, 4, 8]', output: '15' },
      { title: 'Test Case 4', input: 'packet = [42]', output: '42' }
    ],
    javaSolution: `public class Solution {
    public static int computeXorChecksum(int[] packet) {
        int xor = 0;
        for (int b : packet) xor ^= b;
        return xor;
    }
}`,
    pythonSolution: `def computeXorChecksum(packet):
    x = 0
    for b in packet:
        x ^= b
    return x`
  },
  {
    number: 7,
    title: 'DMA Buffer Power-of-Two Alignment',
    fnName: 'isDmaBufferAligned',
    difficulty: 'Easy',
    description: 'Given memory address <code>addr</code> and required alignment <code>align</code>, return <code>true</code> if <code>align</code> is strictly a positive power of two AND <code>addr</code> is evenly divisible by <code>align</code>; otherwise return <code>false</code>.',
    constraints: ['0 <= addr <= 2^31 - 1', '0 <= align <= 2^30'],
    testCases: [
      { title: 'Test Case 1', input: 'addr = 4096, align = 64', output: 'true' },
      { title: 'Test Case 2', input: 'addr = 100, align = 10', output: 'false' },
      { title: 'Test Case 3', input: 'addr = 0, align = 128', output: 'true' },
      { title: 'Test Case 4', input: 'addr = 250, align = 16', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean isDmaBufferAligned(int addr, int align) {
        if (align <= 0 || (align & (align - 1)) != 0) return false;
        return (addr & (align - 1)) == 0;
    }
}`,
    pythonSolution: `def isDmaBufferAligned(addr, align):
    if align <= 0 or (align & (align - 1)) != 0:
        return False
    return (addr & (align - 1)) == 0`
  },
  {
    number: 8,
    title: 'Thermal Shutdown Trip Index',
    fnName: 'firstThermalTrip',
    difficulty: 'Easy',
    description: 'Starting from initial die temperature <code>baseTemp</code>, consecutive sensor intervals record signed temperature changes <code>deltas</code>. Return the 0-based index of the first interval where temperature reaches or exceeds <code>tripTemp</code>, or <code>-1</code> if never reached.',
    constraints: ['1 <= deltas.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'baseTemp = 40, deltas = [10, 15, 20, 10], tripTemp = 80', output: '2' },
      { title: 'Test Case 2', input: 'baseTemp = 50, deltas = [-5, -5, 10], tripTemp = 60', output: '-1' },
      { title: 'Test Case 3', input: 'baseTemp = 90, deltas = [-10, 5], tripTemp = 80', output: '0' },
      { title: 'Test Case 4', input: 'baseTemp = 30, deltas = [25, 25], tripTemp = 80', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int firstThermalTrip(int baseTemp, int[] deltas, int tripTemp) {
        long temp = baseTemp;
        for (int i = 0; i < deltas.length; i++) {
            temp += deltas[i];
            if (temp >= tripTemp) return i;
        }
        return -1;
    }
}`,
    pythonSolution: `def firstThermalTrip(baseTemp, deltas, tripTemp):
    temp = baseTemp
    for i, d in enumerate(deltas):
        temp += d
        if temp >= tripTemp:
            return i
    return -1`
  },
  {
    number: 9,
    title: 'SPI Active-Low Single Chip Select',
    fnName: 'countSingleChipSelect',
    difficulty: 'Easy',
    description: 'An SPI controller drives <code>nPins</code> active-low chip-select lines (bit <code>0</code> means selected, bit <code>1</code> means idle). Given bus state masks <code>masks</code> (each within <code>0..(1 &lt;&lt; nPins)-1</code>), count how many cycles select exactly one slave device.',
    constraints: ['1 <= nPins <= 16', '1 <= masks.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'masks = [14, 13, 12, 15], nPins = 4', output: '2' },
      { title: 'Test Case 2', input: 'masks = [0, 3], nPins = 2', output: '0' },
      { title: 'Test Case 3', input: 'masks = [6, 5, 3], nPins = 3', output: '3' },
      { title: 'Test Case 4', input: 'masks = [0], nPins = 1', output: '1' }
    ],
    javaSolution: `public class Solution {
    public static int countSingleChipSelect(int[] masks, int nPins) {
        int full = (1 << nPins) - 1;
        int cnt = 0;
        for (int m : masks) {
            int active = m ^ full;
            if (Integer.bitCount(active) == 1) cnt++;
        }
        return cnt;
    }
}`,
    pythonSolution: `def countSingleChipSelect(masks, nPins):
    full = (1 << nPins) - 1
    return sum(1 for m in masks if (m ^ full).bit_count() == 1)`
  },
  {
    number: 10,
    title: 'Watchdog Unpaired Heartbeat ID',
    fnName: 'findSilentSensorId',
    difficulty: 'Easy',
    description: 'In a diagnostic log <code>logs</code>, every active peripheral sends an even number of heartbeat IDs except one failing peripheral that sends its ID an odd number of times. Return the failing peripheral ID.',
    constraints: ['1 <= logs.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'logs = [4, 1, 2, 1, 2]', output: '4' },
      { title: 'Test Case 2', input: 'logs = [7, 3, 7]', output: '3' },
      { title: 'Test Case 3', input: 'logs = [99]', output: '99' },
      { title: 'Test Case 4', input: 'logs = [10, 20, 10, 30, 20]', output: '30' }
    ],
    javaSolution: `public class Solution {
    public static int findSilentSensorId(int[] logs) {
        int x = 0;
        for (int id : logs) x ^= id;
        return x;
    }
}`,
    pythonSolution: `def findSilentSensorId(logs):
    x = 0
    for val in logs:
        x ^= val
    return x`
  },
  {
    number: 11,
    title: 'I2C Bus Address Collision Check',
    fnName: 'hasBusAddressCollision',
    difficulty: 'Easy',
    description: 'Given a list of 7-bit I2C peripheral addresses <code>addrs</code>, return <code>true</code> if any two peripherals share the same address, or <code>false</code> if all addresses are distinct.',
    constraints: ['1 <= addrs.length <= 10^4', '0 <= addrs[i] <= 127'],
    testCases: [
      { title: 'Test Case 1', input: 'addrs = [72, 73, 104, 72]', output: 'true' },
      { title: 'Test Case 2', input: 'addrs = [24, 32, 64, 96]', output: 'false' },
      { title: 'Test Case 3', input: 'addrs = [80]', output: 'false' },
      { title: 'Test Case 4', input: 'addrs = [0, 0]', output: 'true' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean hasBusAddressCollision(int[] addrs) {
        Set<Integer> seen = new HashSet<>();
        for (int a : addrs) {
            if (!seen.add(a)) return true;
        }
        return false;
    }
}`,
    pythonSolution: `def hasBusAddressCollision(addrs):
    return len(set(addrs)) < len(addrs)`
  },
  {
    number: 12,
    title: '16-Bit Endianness Word Swap',
    fnName: 'swapEndianWords',
    difficulty: 'Easy',
    description: 'Given an array of unsigned 16-bit register words <code>words</code> (<code>0..65535</code>), swap the high byte and low byte of each word to convert between big-endian and little-endian, returning the transformed array.',
    constraints: ['1 <= words.length <= 10^5', '0 <= words[i] <= 65535'],
    testCases: [
      { title: 'Test Case 1', input: 'words = [4660, 256, 1]', output: '[13330, 1, 256]' },
      { title: 'Test Case 2', input: 'words = [0, 65535]', output: '[0, 65535]' },
      { title: 'Test Case 3', input: 'words = [43981]', output: '[52651]' },
      { title: 'Test Case 4', input: 'words = [255]', output: '[65280]' }
    ],
    javaSolution: `public class Solution {
    public static int[] swapEndianWords(int[] words) {
        int[] res = new int[words.length];
        for (int i = 0; i < words.length; i++) {
            int w = words[i];
            res[i] = ((w & 0xFF) << 8) | ((w >> 8) & 0xFF);
        }
        return res;
    }
}`,
    pythonSolution: `def swapEndianWords(words):
    return [((w & 0xFF) << 8) | ((w >> 8) & 0xFF) for w in words]`
  },
  {
    number: 13,
    title: 'Hex Firmware Opcode Scanner',
    fnName: 'countValidOpcodes',
    difficulty: 'Easy',
    description: 'Given an even-length hex instruction stream <code>stream</code> and an array of recognized 2-character opcodes <code>opcodes</code>, partition <code>stream</code> into consecutive non-overlapping 2-character chunks and return how many chunks belong to <code>opcodes</code>.',
    constraints: ['2 <= stream.length <= 10^4', 'stream.length is even'],
    testCases: [
      { title: 'Test Case 1', input: 'stream = "A1FF04A1", opcodes = ["A1", "04"]', output: '3' },
      { title: 'Test Case 2', input: 'stream = "112233", opcodes = ["44"]', output: '0' },
      { title: 'Test Case 3', input: 'stream = "FEFE", opcodes = ["FE"]', output: '2' },
      { title: 'Test Case 4', input: 'stream = "00", opcodes = ["00", "FF"]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countValidOpcodes(String stream, String[] opcodes) {
        Set<String> valid = new HashSet<>(Arrays.asList(opcodes));
        int cnt = 0;
        for (int i = 0; i < stream.length(); i += 2) {
            if (valid.contains(stream.substring(i, i + 2))) cnt++;
        }
        return cnt;
    }
}`,
    pythonSolution: `def countValidOpcodes(stream, opcodes):
    valid = set(opcodes)
    return sum(1 for i in range(0, len(stream), 2) if stream[i:i+2] in valid)`
  },
  {
    number: 14,
    title: 'DSP Signal Zero-Crossing Counter',
    fnName: 'countZeroCrossings',
    difficulty: 'Easy',
    description: 'Given an array of non-zero signed DSP samples <code>samples</code>, count how many adjacent sample pairs <code>(samples[i], samples[i+1])</code> have opposite signs (indicating a zero-crossing).',
    constraints: ['1 <= samples.length <= 10^5', 'samples[i] != 0'],
    testCases: [
      { title: 'Test Case 1', input: 'samples = [5, -3, -1, 4, -2]', output: '3' },
      { title: 'Test Case 2', input: 'samples = [1, 2, 3, 4]', output: '0' },
      { title: 'Test Case 3', input: 'samples = [-1, 1, -1, 1]', output: '3' },
      { title: 'Test Case 4', input: 'samples = [10]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static int countZeroCrossings(int[] samples) {
        int cnt = 0;
        for (int i = 0; i + 1 < samples.length; i++) {
            if ((samples[i] > 0) != (samples[i + 1] > 0)) cnt++;
        }
        return cnt;
    }
}`,
    pythonSolution: `def countZeroCrossings(samples):
    return sum(1 for i in range(len(samples) - 1) if (samples[i] > 0) != (samples[i + 1] > 0))`
  },
  {
    number: 15,
    title: 'Balanced Comparator State Spans',
    fnName: 'countBalancedVoltageSpans',
    difficulty: 'Medium',
    description: 'Given a comparator output stream <code>states</code> containing only <code>1</code> (over-threshold) and <code>-1</code> (under-threshold), count how many non-empty contiguous subarrays have an equal number of <code>1</code>s and <code>-1</code>s.',
    constraints: ['1 <= states.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'states = [1, -1, 1, -1]', output: '4' },
      { title: 'Test Case 2', input: 'states = [1, 1, 1]', output: '0' },
      { title: 'Test Case 3', input: 'states = [1, 1, -1, -1]', output: '2' },
      { title: 'Test Case 4', input: 'states = [-1, 1]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long countBalancedVoltageSpans(int[] states) {
        Map<Integer, Integer> freq = new HashMap<>();
        freq.put(0, 1);
        int sum = 0;
        long ans = 0;
        for (int s : states) {
            sum += s;
            int prev = freq.getOrDefault(sum, 0);
            ans += prev;
            freq.put(sum, prev + 1);
        }
        return ans;
    }
}`,
    pythonSolution: `from collections import defaultdict
def countBalancedVoltageSpans(states):
    freq = defaultdict(int)
    freq[0] = 1
    s = ans = 0
    for v in states:
        s += v
        ans += freq[s]
        freq[s] += 1
    return ans`
  },
  {
    number: 16,
    title: 'FIR Moving-Sum Peak Response',
    fnName: 'maxMovingAverageSum',
    difficulty: 'Medium',
    description: 'Given ADC signal readings <code>samples</code> and FIR filter tap width <code>k</code>, return the maximum sum over all contiguous windows of length <code>k</code>.',
    constraints: ['1 <= k <= samples.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'samples = [10, 20, -5, 30, 15], k = 3', output: '45' },
      { title: 'Test Case 2', input: 'samples = [-4, -2, -8], k = 2', output: '-6' },
      { title: 'Test Case 3', input: 'samples = [100], k = 1', output: '100' },
      { title: 'Test Case 4', input: 'samples = [3, 8, 2, 9, 4], k = 2', output: '13' }
    ],
    javaSolution: `public class Solution {
    public static long maxMovingAverageSum(int[] samples, int k) {
        long cur = 0;
        for (int i = 0; i < k; i++) cur += samples[i];
        long best = cur;
        for (int i = k; i < samples.length; i++) {
            cur += samples[i] - samples[i - k];
            best = Math.max(best, cur);
        }
        return best;
    }
}`,
    pythonSolution: `def maxMovingAverageSum(samples, k):
    cur = sum(samples[:k])
    best = cur
    for i in range(k, len(samples)):
        cur += samples[i] - samples[i - k]
        if cur > best:
            best = cur
    return best`
  },
  {
    number: 17,
    title: 'Ring Buffer At-Most-K Distinct Channels',
    fnName: 'longestWindowAtMostKDistinct',
    difficulty: 'Medium',
    description: 'Given a stream of multiplexed sensor channel IDs <code>packets</code> and hardware FIFO limit <code>k</code>, return the length of the longest contiguous segment containing at most <code>k</code> distinct channel IDs.',
    constraints: ['1 <= packets.length <= 10^5', '1 <= k <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'packets = [1, 2, 1, 2, 3], k = 2', output: '4' },
      { title: 'Test Case 2', input: 'packets = [1, 2, 3, 4], k = 1', output: '1' },
      { title: 'Test Case 3', input: 'packets = [5, 5, 5, 5], k = 3', output: '4' },
      { title: 'Test Case 4', input: 'packets = [1, 2, 3, 2, 2, 4, 2], k = 2', output: '4' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int longestWindowAtMostKDistinct(int[] packets, int k) {
        Map<Integer, Integer> cnt = new HashMap<>();
        int l = 0, best = 0;
        for (int r = 0; r < packets.length; r++) {
            cnt.put(packets[r], cnt.getOrDefault(packets[r], 0) + 1);
            while (cnt.size() > k) {
                int lv = packets[l++];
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
def longestWindowAtMostKDistinct(packets, k):
    cnt = defaultdict(int)
    l = best = 0
    for r, x in enumerate(packets):
        cnt[x] += 1
        while len(cnt) > k:
            lv = packets[l]
            cnt[lv] -= 1
            if cnt[lv] == 0:
                del cnt[lv]
            l += 1
        if r - l + 1 > best:
            best = r - l + 1
    return best`
  },
  {
    number: 18,
    title: 'ADC Calibration Floor Breakpoint',
    fnName: 'findCalibrationFloor',
    difficulty: 'Medium',
    description: 'Given strictly increasing ADC calibration breakpoints <code>rawPts</code> and an array of sensor readings <code>queries</code>, for each query return the largest value in <code>rawPts</code> that is less than or equal to the query, or <code>-1</code> if no such breakpoint exists.',
    constraints: ['1 <= rawPts.length, queries.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'rawPts = [100, 250, 500, 900], queries = [50, 100, 400, 1000]', output: '[-1, 100, 250, 900]' },
      { title: 'Test Case 2', input: 'rawPts = [10, 20], queries = [10, 15, 20]', output: '[10, 10, 20]' },
      { title: 'Test Case 3', input: 'rawPts = [500], queries = [499, 500, 501]', output: '[-1, 500, 500]' },
      { title: 'Test Case 4', input: 'rawPts = [1, 3, 5, 7], queries = [0, 6]', output: '[-1, 5]' }
    ],
    javaSolution: `public class Solution {
    public static int[] findCalibrationFloor(int[] rawPts, int[] queries) {
        int[] res = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int q = queries[i];
            int lo = 0, hi = rawPts.length - 1, ans = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (rawPts[mid] <= q) {
                    ans = rawPts[mid];
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            res[i] = ans;
        }
        return res;
    }
}`,
    pythonSolution: `from bisect import bisect_right
def findCalibrationFloor(rawPts, queries):
    res = []
    for q in queries:
        idx = bisect_right(rawPts, q) - 1
        res.append(rawPts[idx] if idx >= 0 else -1)
    return res`
  },
  {
    number: 19,
    title: 'DMA Bus Window Consolidation',
    fnName: 'mergeDmaWindows',
    difficulty: 'Medium',
    description: 'Given DMA bus reservation intervals <code>bursts</code> <code>[start, end]</code>, merge all overlapping or touching intervals and return the consolidated list sorted by start cycle.',
    constraints: ['1 <= bursts.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'bursts = [[10, 20], [15, 25], [30, 40]]', output: '[[10, 25], [30, 40]]' },
      { title: 'Test Case 2', input: 'bursts = [[1, 3], [3, 6], [6, 9]]', output: '[[1, 9]]' },
      { title: 'Test Case 3', input: 'bursts = [[5, 8], [1, 2]]', output: '[[1, 2], [5, 8]]' },
      { title: 'Test Case 4', input: 'bursts = [[2, 10], [4, 6]]', output: '[[2, 10]]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[][] mergeDmaWindows(int[][] bursts) {
        Arrays.sort(bursts, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> out = new ArrayList<>();
        for (int[] b : bursts) {
            if (out.isEmpty() || out.get(out.size() - 1)[1] < b[0]) {
                out.add(new int[]{b[0], b[1]});
            } else {
                out.get(out.size() - 1)[1] = Math.max(out.get(out.size() - 1)[1], b[1]);
            }
        }
        return out.toArray(new int[0][]);
    }
}`,
    pythonSolution: `def mergeDmaWindows(bursts):
    out = []
    for s, e in sorted(bursts):
        if not out or out[-1][1] < s:
            out.append([s, e])
        else:
            out[-1][1] = max(out[-1][1], e)
    return out`
  },
  {
    number: 20,
    title: 'Peak Nested Interrupt Depth',
    fnName: 'maxActiveInterrupts',
    difficulty: 'Medium',
    description: 'Given hardware ISR execution windows <code>irqs</code> as half-open intervals <code>[start, end)</code>, return the maximum number of interrupts active simultaneously.',
    constraints: ['1 <= irqs.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'irqs = [[0, 10], [2, 6], [4, 8]]', output: '3' },
      { title: 'Test Case 2', input: 'irqs = [[1, 3], [3, 5], [5, 7]]', output: '1' },
      { title: 'Test Case 3', input: 'irqs = [[0, 5], [1, 4]]', output: '2' },
      { title: 'Test Case 4', input: 'irqs = [[10, 20]]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxActiveInterrupts(int[][] irqs) {
        int n = irqs.length;
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = irqs[i][0];
            e[i] = irqs[i][1];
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
    pythonSolution: `def maxActiveInterrupts(irqs):
    s = sorted(x[0] for x in irqs)
    e = sorted(x[1] for x in irqs)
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
    title: 'First Firmware Regression Build',
    fnName: 'findFirstFailingBuild',
    difficulty: 'Medium',
    description: 'Given a sorted (non-decreasing) array of fault counts per firmware release <code>errors</code> and a failure threshold <code>limit</code>, return the 0-based index of the earliest release with <code>errors[i] &gt;= limit</code>, or <code>-1</code> if none exceed the threshold.',
    constraints: ['1 <= errors.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'errors = [0, 1, 2, 5, 5, 9], limit = 5', output: '3' },
      { title: 'Test Case 2', input: 'errors = [1, 2, 3], limit = 10', output: '-1' },
      { title: 'Test Case 3', input: 'errors = [4, 4, 4], limit = 4', output: '0' },
      { title: 'Test Case 4', input: 'errors = [0, 0, 1], limit = 1', output: '2' }
    ],
    javaSolution: `public class Solution {
    public static int findFirstFailingBuild(int[] errors, int limit) {
        int lo = 0, hi = errors.length - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (errors[mid] >= limit) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return ans;
    }
}`,
    pythonSolution: `from bisect import bisect_left
def findFirstFailingBuild(errors, limit):
    i = bisect_left(errors, limit)
    return i if i < len(errors) else -1`
  },
  {
    number: 22,
    title: 'Protocol Frame Delimiter Validator',
    fnName: 'isPacketFramingValid',
    difficulty: 'Medium',
    description: 'Given a nested protocol control sequence <code>frame</code> composed of <code>(</code>, <code>)</code>, <code>[</code>, <code>]</code>, <code>{</code>, <code>}</code>, return <code>true</code> if every opening delimiter is closed in the proper LIFO order, else <code>false</code>.',
    constraints: ['1 <= frame.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'frame = "{[()]}"', output: 'true' },
      { title: 'Test Case 2', input: 'frame = "([)]"', output: 'false' },
      { title: 'Test Case 3', input: 'frame = "((("', output: 'false' },
      { title: 'Test Case 4', input: 'frame = "()[]{}"', output: 'true' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean isPacketFramingValid(String frame) {
        Deque<Character> st = new ArrayDeque<>();
        for (int i = 0; i < frame.length(); i++) {
            char c = frame.charAt(i);
            if (c == '(') st.push(')');
            else if (c == '[') st.push(']');
            else if (c == '{') st.push('}');
            else if (st.isEmpty() || st.pop() != c) return false;
        }
        return st.isEmpty();
    }
}`,
    pythonSolution: `def isPacketFramingValid(frame):
    match = {'(': ')', '[': ']', '{': '}'}
    st = []
    for c in frame:
        if c in match:
            st.append(match[c])
        elif not st or st.pop() != c:
            return False
    return not st`
  },
  {
    number: 23,
    title: 'Bus Request Sliding Window Counter',
    fnName: 'recentBusRequests',
    difficulty: 'Medium',
    description: 'Given non-decreasing bus transaction timestamps <code>timestamps</code> (in ms) and window duration <code>windowMs</code>, return an array where index <code>i</code> equals the number of requests occurring in <code>[timestamps[i] - windowMs, timestamps[i]]</code>.',
    constraints: ['1 <= timestamps.length <= 10^5', '0 <= windowMs <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'timestamps = [1, 100, 3001, 3002], windowMs = 3000', output: '[1, 2, 3, 3]' },
      { title: 'Test Case 2', input: 'timestamps = [10, 20, 30], windowMs = 5', output: '[1, 1, 1]' },
      { title: 'Test Case 3', input: 'timestamps = [1, 2, 3, 4], windowMs = 10', output: '[1, 2, 3, 4]' },
      { title: 'Test Case 4', input: 'timestamps = [5, 5, 5], windowMs = 0', output: '[1, 2, 3]' }
    ],
    javaSolution: `public class Solution {
    public static int[] recentBusRequests(int[] timestamps, int windowMs) {
        int n = timestamps.length;
        int[] res = new int[n];
        int l = 0;
        for (int r = 0; r < n; r++) {
            while ((long) timestamps[r] - timestamps[l] > windowMs) l++;
            res[r] = r - l + 1;
        }
        return res;
    }
}`,
    pythonSolution: `def recentBusRequests(timestamps, windowMs):
    res = []
    l = 0
    for r, t in enumerate(timestamps):
        while t - timestamps[l] > windowMs:
            l += 1
        res.append(r - l + 1)
    return res`
  },
  {
    number: 24,
    title: 'Harmonic Frequency Pair Check',
    fnName: 'hasHarmonicPair',
    difficulty: 'Medium',
    description: 'Given a sorted array of discrete oscillator frequency bins <code>bins</code> and target resonant sum <code>target</code>, return <code>true</code> if there exist two distinct indices <code>i &lt; j</code> such that <code>bins[i] + bins[j] == target</code>.',
    constraints: ['2 <= bins.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'bins = [10, 25, 40, 55, 80], target = 65', output: 'true' },
      { title: 'Test Case 2', input: 'bins = [1, 2, 3, 4], target = 10', output: 'false' },
      { title: 'Test Case 3', input: 'bins = [-5, 0, 5, 12], target = 0', output: 'true' },
      { title: 'Test Case 4', input: 'bins = [3, 3], target = 6', output: 'true' }
    ],
    javaSolution: `public class Solution {
    public static boolean hasHarmonicPair(int[] bins, int target) {
        int l = 0, r = bins.length - 1;
        while (l < r) {
            long s = (long) bins[l] + bins[r];
            if (s == target) return true;
            if (s < target) l++;
            else r--;
        }
        return false;
    }
}`,
    pythonSolution: `def hasHarmonicPair(bins, target):
    l, r = 0, len(bins) - 1
    while l < r:
        s = bins[l] + bins[r]
        if s == target:
            return True
        if s < target:
            l += 1
        else:
            r -= 1
    return False`
  },
  {
    number: 25,
    title: 'Multi-Core DSP Cycle Partition',
    fnName: 'minPeakCoreCycles',
    difficulty: 'Medium',
    description: 'An ordered pipeline of DSP task cycle costs <code>tasks</code> must be split into at most <code>k</code> contiguous segments, one per DSP core. Return the minimum possible maximum segment sum across all cores.',
    constraints: ['1 <= k <= tasks.length <= 10^4', '0 <= tasks[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'tasks = [7, 2, 5, 10, 8], k = 2', output: '18' },
      { title: 'Test Case 2', input: 'tasks = [1, 2, 3, 4, 5], k = 2', output: '9' },
      { title: 'Test Case 3', input: 'tasks = [10, 20, 30], k = 3', output: '30' },
      { title: 'Test Case 4', input: 'tasks = [5, 5, 5, 5], k = 1', output: '20' }
    ],
    javaSolution: `public class Solution {
    public static long minPeakCoreCycles(int[] tasks, int k) {
        long lo = 0, hi = 0;
        for (int t : tasks) {
            lo = Math.max(lo, t);
            hi += t;
        }
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            int parts = 1;
            long cur = 0;
            for (int t : tasks) {
                if (cur + t > mid) {
                    parts++;
                    cur = t;
                } else {
                    cur += t;
                }
            }
            if (parts <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
    pythonSolution: `def minPeakCoreCycles(tasks, k):
    lo, hi = max(tasks), sum(tasks)
    while lo < hi:
        mid = (lo + hi) // 2
        parts, cur = 1, 0
        for t in tasks:
            if cur + t > mid:
                parts += 1
                cur = t
            else:
                cur += t
        if parts <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`
  },
  {
    number: 26,
    title: 'CMOS Sensor Spiral Pixel Readout',
    fnName: 'spiralScanMatrix',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> CMOS sensor readout matrix <code>grid</code>, return all pixel intensities in clockwise spiral order starting from top-left.',
    constraints: ['1 <= grid.length, grid[0].length <= 200'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[1, 2, 3, 6, 9, 8, 7, 4, 5]' },
      { title: 'Test Case 2', input: 'grid = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]', output: '[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]' },
      { title: 'Test Case 3', input: 'grid = [[42]]', output: '[42]' },
      { title: 'Test Case 4', input: 'grid = [[1], [2], [3]]', output: '[1, 2, 3]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] spiralScanMatrix(int[][] grid) {
        int top = 0, bot = grid.length - 1, left = 0, right = grid[0].length - 1;
        int[] res = new int[grid.length * grid[0].length];
        int idx = 0;
        while (top <= bot && left <= right) {
            for (int c = left; c <= right; c++) res[idx++] = grid[top][c];
            top++;
            for (int r = top; r <= bot; r++) res[idx++] = grid[r][right];
            right--;
            if (top <= bot) {
                for (int c = right; c >= left; c--) res[idx++] = grid[bot][c];
                bot--;
            }
            if (left <= right) {
                for (int r = bot; r >= top; r--) res[idx++] = grid[r][left];
                left++;
            }
        }
        return res;
    }
}`,
    pythonSolution: `def spiralScanMatrix(grid):
    top, bot = 0, len(grid) - 1
    left, right = 0, len(grid[0]) - 1
    res = []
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
    title: 'Clock Gating Total Idle Time',
    fnName: 'totalIdleTime',
    difficulty: 'Medium',
    description: 'Given peripheral active intervals <code>active</code> <code>[start, end]</code> within a power cycle horizon <code>[0, horizon]</code>, return the total time during <code>[0, horizon]</code> when no peripheral is active (eligible for deep clock gating).',
    constraints: ['0 <= active.length <= 10^4', '0 <= start <= end <= horizon <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'active = [[2, 5], [4, 8], [12, 15]], horizon = 20', output: '11' },
      { title: 'Test Case 2', input: 'active = [[0, 10]], horizon = 10', output: '0' },
      { title: 'Test Case 3', input: 'active = [], horizon = 15', output: '15' },
      { title: 'Test Case 4', input: 'active = [[1, 3], [5, 7]], horizon = 10', output: '6' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long totalIdleTime(int[][] active, int horizon) {
        if (active.length == 0) return horizon;
        Arrays.sort(active, Comparator.comparingInt(a -> a[0]));
        long busy = 0;
        int curS = active[0][0], curE = active[0][1];
        for (int i = 1; i < active.length; i++) {
            if (active[i][0] <= curE) {
                curE = Math.max(curE, active[i][1]);
            } else {
                busy += (curE - curS);
                curS = active[i][0];
                curE = active[i][1];
            }
        }
        busy += (curE - curS);
        return horizon - busy;
    }
}`,
    pythonSolution: `def totalIdleTime(active, horizon):
    if not active:
        return horizon
    pts = sorted(active)
    busy = 0
    cur_s, cur_e = pts[0]
    for s, e in pts[1:]:
        if s <= cur_e:
            cur_e = max(cur_e, e)
        else:
            busy += cur_e - cur_s
            cur_s, cur_e = s, e
    busy += cur_e - cur_s
    return horizon - busy`
  },
  {
    number: 28,
    title: 'SPI Packet Priority Dispatch Order',
    fnName: 'sortPacketsByPriority',
    difficulty: 'Medium',
    description: 'Given queued SPI descriptors <code>packets</code> where each descriptor is <code>[priority, seqId]</code>, sort packets by higher <code>priority</code> first, breaking ties by smaller <code>seqId</code> first. Return the ordered array of <code>seqId</code>s.',
    constraints: ['1 <= packets.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'packets = [[2, 101], [5, 102], [2, 99], [5, 100]]', output: '[100, 102, 99, 101]' },
      { title: 'Test Case 2', input: 'packets = [[1, 3], [1, 1], [1, 2]]', output: '[1, 2, 3]' },
      { title: 'Test Case 3', input: 'packets = [[10, 7]]', output: '[7]' },
      { title: 'Test Case 4', input: 'packets = [[3, 5], [4, 2], [1, 9]]', output: '[2, 5, 9]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] sortPacketsByPriority(int[][] packets) {
        Arrays.sort(packets, (a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(a[1], b[1]));
        int[] res = new int[packets.length];
        for (int i = 0; i < packets.length; i++) res[i] = packets[i][1];
        return res;
    }
}`,
    pythonSolution: `def sortPacketsByPriority(packets):
    return [seq for _, seq in sorted(packets, key=lambda p: (-p[0], p[1]))]`
  },
  {
    number: 29,
    title: 'Next Voltage Sag Detection',
    fnName: 'nextLowerVoltage',
    difficulty: 'Medium',
    description: 'Given sequential power-rail voltage readings <code>volts</code>, for each index <code>i</code> return the value of the first reading to the right strictly less than <code>volts[i]</code>, or <code>-1</code> if no such sag occurs.',
    constraints: ['1 <= volts.length <= 10^5', '0 <= volts[i] <= 10^6'],
    testCases: [
      { title: 'Test Case 1', input: 'volts = [3300, 3250, 3400, 3100, 3200]', output: '[3250, 3100, 3100, -1, -1]' },
      { title: 'Test Case 2', input: 'volts = [100, 200, 300]', output: '[-1, -1, -1]' },
      { title: 'Test Case 3', input: 'volts = [500, 400, 300]', output: '[400, 300, -1]' },
      { title: 'Test Case 4', input: 'volts = [250, 250, 200]', output: '[200, 200, -1]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] nextLowerVoltage(int[] volts) {
        int n = volts.length;
        int[] res = new int[n];
        Arrays.fill(res, -1);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!st.isEmpty() && volts[i] < volts[st.peek()]) {
                res[st.pop()] = volts[i];
            }
            st.push(i);
        }
        return res;
    }
}`,
    pythonSolution: `def nextLowerVoltage(volts):
    res = [-1] * len(volts)
    st = []
    for i, v in enumerate(volts):
        while st and v < volts[st[-1]]:
            res[st.pop()] = v
        st.append(i)
    return res`
  },
  {
    number: 30,
    title: 'Sliding Window Noise Floor',
    fnName: 'slidingWindowMinNoise',
    difficulty: 'Medium',
    description: 'Given sampled signal amplitudes <code>signal</code> and tracking window length <code>k</code>, return an array of the minimum amplitude within each contiguous window of size <code>k</code>.',
    constraints: ['1 <= k <= signal.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'signal = [4, 2, 12, 3, 8, 1], k = 3', output: '[2, 2, 3, 1]' },
      { title: 'Test Case 2', input: 'signal = [10, 5, 2], k = 2', output: '[5, 2]' },
      { title: 'Test Case 3', input: 'signal = [7], k = 1', output: '[7]' },
      { title: 'Test Case 4', input: 'signal = [9, 8, 7, 6], k = 4', output: '[6]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] slidingWindowMinNoise(int[] signal, int k) {
        int n = signal.length;
        int[] res = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && signal[dq.peekLast()] >= signal[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) res[i - k + 1] = signal[dq.peekFirst()];
        }
        return res;
    }
}`,
    pythonSolution: `from collections import deque
def slidingWindowMinNoise(signal, k):
    dq = deque()
    res = []
    for i, v in enumerate(signal):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and signal[dq[-1]] >= v:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(signal[dq[0]])
    return res`
  },
  {
    number: 31,
    title: 'PCB Pad Clearance Maximization',
    fnName: 'maxMinPinSpacing',
    difficulty: 'Medium',
    description: 'Given candidate 1D pad positions <code>pads</code> on an IC edge and <code>k</code> high-voltage pins to place, choose <code>k</code> pad positions to maximize the minimum distance between any two placed pins. Return that maximum minimum spacing.',
    constraints: ['2 <= k <= pads.length <= 10^5', '0 <= pads[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'pads = [1, 2, 8, 4, 9], k = 3', output: '3' },
      { title: 'Test Case 2', input: 'pads = [1, 2, 3, 4, 7], k = 3', output: '3' },
      { title: 'Test Case 3', input: 'pads = [5, 4, 3, 2, 1, 1000000000], k = 2', output: '999999999' },
      { title: 'Test Case 4', input: 'pads = [10, 20, 30], k = 3', output: '10' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int maxMinPinSpacing(int[] pads, int k) {
        Arrays.sort(pads);
        int lo = 1, hi = pads[pads.length - 1] - pads[0], ans = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int cnt = 1, last = pads[0];
            for (int i = 1; i < pads.length; i++) {
                if (pads[i] - last >= mid) {
                    cnt++;
                    last = pads[i];
                }
            }
            if (cnt >= k) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }
}`,
    pythonSolution: `def maxMinPinSpacing(pads, k):
    p = sorted(pads)
    lo, hi, ans = 1, p[-1] - p[0], 0
    while lo <= hi:
        mid = (lo + hi) // 2
        cnt, last = 1, p[0]
        for x in p[1:]:
            if x - last >= mid:
                cnt += 1
                last = x
        if cnt >= k:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`
  },
  {
    number: 32,
    title: 'Longest Safe Current Burst',
    fnName: 'longestSafeCurrentBurst',
    difficulty: 'Medium',
    description: 'Given non-negative per-cycle current draws <code>currents</code> and fuse thermal budget <code>maxSum</code>, return the length of the longest contiguous cycle window whose total current draw does not exceed <code>maxSum</code>.',
    constraints: ['1 <= currents.length <= 10^5', '0 <= currents[i] <= 10^4', '0 <= maxSum <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'currents = [2, 1, 5, 1, 3, 2], maxSum = 7', output: '3' },
      { title: 'Test Case 2', input: 'currents = [10, 20, 30], maxSum = 5', output: '0' },
      { title: 'Test Case 3', input: 'currents = [1, 1, 1, 1], maxSum = 4', output: '4' },
      { title: 'Test Case 4', input: 'currents = [3, 1, 2, 1, 4], maxSum = 4', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int longestSafeCurrentBurst(int[] currents, int maxSum) {
        int l = 0, best = 0;
        long sum = 0;
        for (int r = 0; r < currents.length; r++) {
            sum += currents[r];
            while (sum > maxSum && l <= r) sum -= currents[l++];
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
    pythonSolution: `def longestSafeCurrentBurst(currents, maxSum):
    l = best = cur = 0
    for r, x in enumerate(currents):
        cur += x
        while cur > maxSum and l <= r:
            cur -= currents[l]
            l += 1
        if r - l + 1 > best:
            best = r - l + 1
    return best`
  },
  {
    number: 33,
    title: 'Minimum Bus Repeater Hops',
    fnName: 'minRepeaterHops',
    difficulty: 'Medium',
    description: 'A linear backplane has <code>n</code> nodes (<code>0..n-1</code>). A repeater at node <code>i</code> can drive signals up to <code>ranges[i]</code> hops forward (reaching up to <code>min(n - 1, i + ranges[i])</code>). Return the minimum hops from node <code>0</code> to node <code>n - 1</code>, or <code>-1</code> if unreachable.',
    constraints: ['1 <= ranges.length <= 10^5', '0 <= ranges[i] <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'ranges = [2, 3, 1, 1, 4]', output: '2' },
      { title: 'Test Case 2', input: 'ranges = [3, 2, 1, 0, 4]', output: '-1' },
      { title: 'Test Case 3', input: 'ranges = [0]', output: '0' },
      { title: 'Test Case 4', input: 'ranges = [1, 2, 1, 1, 1]', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int minRepeaterHops(int[] ranges) {
        int n = ranges.length;
        if (n <= 1) return 0;
        int hops = 0, curEnd = 0, farthest = 0;
        for (int i = 0; i < n - 1; i++) {
            farthest = Math.max(farthest, i + ranges[i]);
            if (i == curEnd) {
                if (farthest <= i) return -1;
                hops++;
                curEnd = farthest;
                if (curEnd >= n - 1) return hops;
            }
        }
        return curEnd >= n - 1 ? hops : -1;
    }
}`,
    pythonSolution: `def minRepeaterHops(ranges):
    n = len(ranges)
    if n <= 1:
        return 0
    hops = cur_end = farthest = 0
    for i in range(n - 1):
        if i + ranges[i] > farthest:
            farthest = i + ranges[i]
        if i == cur_end:
            if farthest <= i:
                return -1
            hops += 1
            cur_end = farthest
            if cur_end >= n - 1:
                return hops
    return hops if cur_end >= n - 1 else -1`
  },
  {
    number: 34,
    title: 'Distinct Bitwise OR Subarrays',
    fnName: 'countUniqueWindowOrs',
    difficulty: 'Medium',
    description: 'Given an array of non-negative 30-bit register flags <code>nums</code>, return the count of distinct bitwise OR values produced across all non-empty contiguous subarrays.',
    constraints: ['1 <= nums.length <= 5 * 10^4', '0 <= nums[i] <= 10^9'],
    testCases: [
      { title: 'Test Case 1', input: 'nums = [1, 1, 2]', output: '3' },
      { title: 'Test Case 2', input: 'nums = [1, 2, 4]', output: '6' },
      { title: 'Test Case 3', input: 'nums = [0]', output: '1' },
      { title: 'Test Case 4', input: 'nums = [3, 3, 3]', output: '1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int countUniqueWindowOrs(int[] nums) {
        Set<Integer> all = new HashSet<>();
        Set<Integer> prev = new HashSet<>();
        for (int x : nums) {
            Set<Integer> cur = new HashSet<>();
            cur.add(x);
            for (int p : prev) cur.add(p | x);
            all.addAll(cur);
            prev = cur;
        }
        return all.size();
    }
}`,
    pythonSolution: `def countUniqueWindowOrs(nums):
    all_ors = set()
    cur = set()
    for x in nums:
        cur = {x | y for y in cur} | {x}
        all_ors |= cur
    return len(all_ors)`
  },
  {
    number: 35,
    title: 'Silicon Wafer Map 90-Degree Rotation',
    fnName: 'rotateDieMap90',
    difficulty: 'Medium',
    description: 'Given an <code>n x n</code> wafer test bin matrix <code>matrix</code>, rotate it 90 degrees clockwise and return the rotated matrix.',
    constraints: ['1 <= matrix.length <= 200', 'matrix[i].length == matrix.length'],
    testCases: [
      { title: 'Test Case 1', input: 'matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]', output: '[[7, 4, 1], [8, 5, 2], [9, 6, 3]]' },
      { title: 'Test Case 2', input: 'matrix = [[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]', output: '[[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]]' },
      { title: 'Test Case 3', input: 'matrix = [[1]]', output: '[[1]]' },
      { title: 'Test Case 4', input: 'matrix = [[1, 2], [3, 4]]', output: '[[3, 1], [4, 2]]' }
    ],
    javaSolution: `public class Solution {
    public static int[][] rotateDieMap90(int[][] matrix) {
        int n = matrix.length;
        int[][] res = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                res[j][n - 1 - i] = matrix[i][j];
            }
        }
        return res;
    }
}`,
    pythonSolution: `def rotateDieMap90(matrix):
    n = len(matrix)
    return [[matrix[n - 1 - i][j] for i in range(n)] for j in range(n)]`
  },
  {
    number: 36,
    title: 'Clock Tree Maximum Skew Delay',
    fnName: 'maxClockTreeSkew',
    difficulty: 'Medium',
    description: 'A clock distribution tree has <code>n</code> buffers (<code>0..n-1</code>) rooted at PLL source <code>0</code> with directed buffer delays <code>edges</code> <code>[parent, child, delay]</code>. Return the maximum propagation delay from node <code>0</code> to any reachable buffer.',
    constraints: ['1 <= n <= 10^4', 'edges forms a directed tree rooted at 0'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 5, edges = [[0, 1, 4], [0, 2, 2], [1, 3, 5], [2, 4, 8]]', output: '10' },
      { title: 'Test Case 2', input: 'n = 1, edges = []', output: '0' },
      { title: 'Test Case 3', input: 'n = 3, edges = [[0, 1, 7], [1, 2, 3]]', output: '10' },
      { title: 'Test Case 4', input: 'n = 4, edges = [[0, 1, 1], [0, 2, 9], [0, 3, 4]]', output: '9' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long maxClockTreeSkew(int n, int[][] edges) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) adj.get(e[0]).add(new int[]{e[1], e[2]});
        long best = 0;
        Deque<long[]> q = new ArrayDeque<>();
        q.offer(new long[]{0, 0});
        while (!q.isEmpty()) {
            long[] cur = q.poll();
            int u = (int) cur[0];
            long d = cur[1];
            best = Math.max(best, d);
            for (int[] nx : adj.get(u)) q.offer(new long[]{nx[0], d + nx[1]});
        }
        return best;
    }
}`,
    pythonSolution: `from collections import deque
def maxClockTreeSkew(n, edges):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((v, w))
    q = deque([(0, 0)])
    best = 0
    while q:
        u, d = q.popleft()
        if d > best:
            best = d
        for v, w in adj[u]:
            q.append((v, d + w))
    return best`
  },
  {
    number: 37,
    title: 'Peripheral Driver Boot Sequence',
    fnName: 'computeBootOrder',
    difficulty: 'Medium',
    description: 'An RTOS must initialize <code>n</code> drivers (<code>0..n-1</code>) respecting prerequisites <code>deps</code> where <code>[req, driver]</code> means <code>req</code> must initialize before <code>driver</code>. Return the lexicographically smallest valid boot order, or <code>[]</code> if a dependency cycle exists.',
    constraints: ['1 <= n <= 10^4', '0 <= deps.length <= 2 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, deps = [[1, 0], [2, 0], [3, 1], [3, 2]]', output: '[3, 1, 2, 0]' },
      { title: 'Test Case 2', input: 'n = 2, deps = [[0, 1], [1, 0]]', output: '[]' },
      { title: 'Test Case 3', input: 'n = 3, deps = [[2, 1]]', output: '[0, 2, 1]' },
      { title: 'Test Case 4', input: 'n = 1, deps = []', output: '[0]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int[] computeBootOrder(int n, int[][] deps) {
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
def computeBootOrder(n, deps):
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
    title: 'PCB Netlist Isolated Net Count',
    fnName: 'countIsolatedNets',
    difficulty: 'Medium',
    description: 'Given <code>n</code> PCB pads (<code>0..n-1</code>) and routed copper trace segments <code>traces</code> <code>[u, v]</code>, return the number of electrically independent connected nets.',
    constraints: ['1 <= n <= 10^4', '0 <= traces.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 6, traces = [[0, 1], [1, 2], [3, 4]]', output: '3' },
      { title: 'Test Case 2', input: 'n = 3, traces = [[0, 1], [1, 2]]', output: '1' },
      { title: 'Test Case 3', input: 'n = 5, traces = []', output: '5' },
      { title: 'Test Case 4', input: 'n = 4, traces = [[0, 2], [1, 3], [0, 1]]', output: '1' }
    ],
    javaSolution: `public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static int countIsolatedNets(int n, int[][] traces) {
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        int nets = n;
        for (int[] t : traces) {
            int ru = find(p, t[0]), rv = find(p, t[1]);
            if (ru != rv) {
                p[ru] = rv;
                nets--;
            }
        }
        return nets;
    }
}`,
    pythonSolution: `def countIsolatedNets(n, traces):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    nets = n
    for u, v in traces:
        ru, rv = find(u), find(v)
        if ru != rv:
            p[ru] = rv
            nets -= 1
    return nets`
  },
  {
    number: 39,
    title: 'Kth Largest Signal Harmonic Peak',
    fnName: 'kthLargestSignalPeak',
    difficulty: 'Medium',
    description: 'Given FFT spectral magnitudes <code>signals</code> and rank <code>k</code>, return the <code>k</code>-th largest magnitude in the spectrum (1-indexed, counting duplicates).',
    constraints: ['1 <= k <= signals.length <= 10^5'],
    testCases: [
      { title: 'Test Case 1', input: 'signals = [3, 2, 1, 5, 6, 4], k = 2', output: '5' },
      { title: 'Test Case 2', input: 'signals = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4', output: '4' },
      { title: 'Test Case 3', input: 'signals = [10], k = 1', output: '10' },
      { title: 'Test Case 4', input: 'signals = [-1, -5, 0, 2], k = 3', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int kthLargestSignalPeak(int[] signals, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int s : signals) {
            pq.offer(s);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }
}`,
    pythonSolution: `import heapq
def kthLargestSignalPeak(signals, k):
    pq = []
    for s in signals:
        heapq.heappush(pq, s)
        if len(pq) > k:
            heapq.heappop(pq)
    return pq[0]`
  },
  {
    number: 40,
    title: 'AT Firmware Command Prefix Trie',
    fnName: 'checkAtCommandPrefixes',
    difficulty: 'Medium',
    description: 'Given supported modem firmware AT commands <code>commands</code> and candidate prefix strings <code>prefixes</code>, return a boolean array where entry <code>i</code> is <code>true</code> if <code>prefixes[i]</code> is a prefix of at least one command in <code>commands</code>.',
    constraints: ['1 <= commands.length, prefixes.length <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'commands = ["AT+CGMR", "AT+CGSN", "ATE0"], prefixes = ["AT+CG", "ATE", "ATZ"]', output: '[true, true, false]' },
      { title: 'Test Case 2', input: 'commands = ["SPI_INIT", "SPI_READ"], prefixes = ["SPI_", "I2C"]', output: '[true, false]' },
      { title: 'Test Case 3', input: 'commands = ["RESET"], prefixes = ["RESET", "RESET1"]', output: '[true, false]' },
      { title: 'Test Case 4', input: 'commands = ["CMD"], prefixes = ["C", "CM", "CMD"]', output: '[true, true, true]' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    static class Node {
        Map<Character, Node> ch = new HashMap<>();
    }
    public static boolean[] checkAtCommandPrefixes(String[] commands, String[] prefixes) {
        Node root = new Node();
        for (String cmd : commands) {
            Node cur = root;
            for (int i = 0; i < cmd.length(); i++) {
                cur = cur.ch.computeIfAbsent(cmd.charAt(i), k -> new Node());
            }
        }
        boolean[] res = new boolean[prefixes.length];
        for (int i = 0; i < prefixes.length; i++) {
            Node cur = root;
            boolean ok = true;
            for (int j = 0; j < prefixes[i].length(); j++) {
                cur = cur.ch.get(prefixes[i].charAt(j));
                if (cur == null) { ok = false; break; }
            }
            res[i] = ok;
        }
        return res;
    }
}`,
    pythonSolution: `def checkAtCommandPrefixes(commands, prefixes):
    root = {}
    for cmd in commands:
        cur = root
        for c in cmd:
            cur = cur.setdefault(c, {})
    res = []
    for p in prefixes:
        cur = root
        ok = True
        for c in p:
            if c not in cur:
                ok = False
                break
            cur = cur[c]
        res.append(ok)
    return res`
  },
  {
    number: 41,
    title: 'Low-Power Sleep State Transition Cost',
    fnName: 'minWakeupTransitionCost',
    difficulty: 'Medium',
    description: 'An MCU sequences through power stages <code>0..n-1</code> toward active mode at stage <code>n</code>. Entering stage <code>i</code> consumes <code>costs[i]</code> microjoules, after which you can advance 1 or 2 stages. You may start at stage <code>0</code> or stage <code>1</code>. Return the minimum total energy to reach stage <code>n</code>.',
    constraints: ['2 <= costs.length <= 10^5', '0 <= costs[i] <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'costs = [10, 15, 20]', output: '15' },
      { title: 'Test Case 2', input: 'costs = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1]', output: '6' },
      { title: 'Test Case 3', input: 'costs = [5, 8]', output: '5' },
      { title: 'Test Case 4', input: 'costs = [0, 0, 0, 1]', output: '0' }
    ],
    javaSolution: `public class Solution {
    public static long minWakeupTransitionCost(int[] costs) {
        long a = 0, b = 0;
        for (int i = 2; i <= costs.length; i++) {
            long c = Math.min(b + costs[i - 1], a + costs[i - 2]);
            a = b;
            b = c;
        }
        return b;
    }
}`,
    pythonSolution: `def minWakeupTransitionCost(costs):
    a = b = 0
    for i in range(2, len(costs) + 1):
        a, b = b, min(b + costs[i - 1], a + costs[i - 2])
    return b`
  },
  {
    number: 42,
    title: 'PCB Grid Shortest Signal Trace',
    fnName: 'minTraceLength',
    difficulty: 'Medium',
    description: 'Given an <code>m x n</code> PCB routing layer <code>grid</code> where <code>0</code> is routable and <code>1</code> is a keep-out via, return the minimum number of 4-directional steps from top-left <code>(0, 0)</code> to bottom-right <code>(m - 1, n - 1)</code>, or <code>-1</code> if blocked.',
    constraints: ['1 <= grid.length, grid[0].length <= 300'],
    testCases: [
      { title: 'Test Case 1', input: 'grid = [[0, 0, 0], [1, 1, 0], [0, 0, 0]]', output: '4' },
      { title: 'Test Case 2', input: 'grid = [[0, 1], [1, 0]]', output: '-1' },
      { title: 'Test Case 3', input: 'grid = [[0]]', output: '0' },
      { title: 'Test Case 4', input: 'grid = [[1, 0], [0, 0]]', output: '-1' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minTraceLength(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        if (grid[0][0] == 1 || grid[m - 1][n - 1] == 1) return -1;
        if (m == 1 && n == 1) return 0;
        boolean[][] vis = new boolean[m][n];
        Deque<int[]> q = new ArrayDeque<>();
        q.offer(new int[]{0, 0, 0});
        vis[0][0] = true;
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int nr = cur[0] + d[0], nc = cur[1] + d[1];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && !vis[nr][nc] && grid[nr][nc] == 0) {
                    if (nr == m - 1 && nc == n - 1) return cur[2] + 1;
                    vis[nr][nc] = true;
                    q.offer(new int[]{nr, nc, cur[2] + 1});
                }
            }
        }
        return -1;
    }
}`,
    pythonSolution: `from collections import deque
def minTraceLength(grid):
    m, n = len(grid), len(grid[0])
    if grid[0][0] == 1 or grid[m - 1][n - 1] == 1:
        return -1
    if m == 1 and n == 1:
        return 0
    vis = [[False] * n for _ in range(m)]
    vis[0][0] = True
    q = deque([(0, 0, 0)])
    while q:
        r, c, d = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and not vis[nr][nc] and grid[nr][nc] == 0:
                if nr == m - 1 and nc == n - 1:
                    return d + 1
                vis[nr][nc] = True
                q.append((nr, nc, d + 1))
    return -1`
  },
  {
    number: 43,
    title: 'DMA Scatter-Gather Descriptor Packing',
    fnName: 'minDmaDescriptors',
    difficulty: 'Medium',
    description: 'A DMA engine supports fixed block descriptor sizes <code>sizes</code> (each reusable infinitely). Given total transfer length <code>totalBytes</code>, return the minimum number of descriptors needed to sum to <code>totalBytes</code>, or <code>-1</code> if impossible.',
    constraints: ['1 <= sizes.length <= 20', '0 <= totalBytes <= 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'sizes = [1, 4, 8], totalBytes = 15', output: '5' },
      { title: 'Test Case 2', input: 'sizes = [4, 8], totalBytes = 10', output: '-1' },
      { title: 'Test Case 3', input: 'sizes = [1, 5, 10], totalBytes = 0', output: '0' },
      { title: 'Test Case 4', input: 'sizes = [2, 6, 9], totalBytes = 12', output: '2' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static int minDmaDescriptors(int[] sizes, int totalBytes) {
        int INF = totalBytes + 1;
        int[] dp = new int[totalBytes + 1];
        Arrays.fill(dp, INF);
        dp[0] = 0;
        for (int b = 1; b <= totalBytes; b++) {
            for (int s : sizes) {
                if (s <= b) dp[b] = Math.min(dp[b], dp[b - s] + 1);
            }
        }
        return dp[totalBytes] > totalBytes ? -1 : dp[totalBytes];
    }
}`,
    pythonSolution: `def minDmaDescriptors(sizes, totalBytes):
    inf = totalBytes + 1
    dp = [inf] * (totalBytes + 1)
    dp[0] = 0
    for b in range(1, totalBytes + 1):
        for s in sizes:
            if s <= b and dp[b - s] + 1 < dp[b]:
                dp[b] = dp[b - s] + 1
    return -1 if dp[totalBytes] > totalBytes else dp[totalBytes]`
  },
  {
    number: 44,
    title: 'NoC Bus Minimum Hop Latency',
    fnName: 'minBusHopLatency',
    difficulty: 'Medium',
    description: 'In a Network-on-Chip with <code>n</code> routers (<code>0..n-1</code>) and directed weighted links <code>links</code> <code>[u, v, latency]</code>, return the minimum latency from <code>src</code> to <code>dst</code> using Dijkstra, or <code>-1</code> if unreachable.',
    constraints: ['1 <= n <= 10^4', '0 <= links.length <= 5 * 10^4', 'latency >= 0'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, links = [[0, 1, 2], [0, 2, 6], [1, 2, 1], [2, 3, 3]], src = 0, dst = 3', output: '6' },
      { title: 'Test Case 2', input: 'n = 3, links = [[0, 1, 4]], src = 0, dst = 2', output: '-1' },
      { title: 'Test Case 3', input: 'n = 2, links = [[0, 1, 5]], src = 1, dst = 1', output: '0' },
      { title: 'Test Case 4', input: 'n = 4, links = [[0, 1, 1], [1, 3, 10], [0, 2, 2], [2, 3, 2]], src = 0, dst = 3', output: '4' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static long minBusHopLatency(int n, int[][] links, int src, int dst) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : links) adj.get(e[0]).add(new int[]{e[1], e[2]});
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
def minBusHopLatency(n, links, src, dst):
    adj = [[] for _ in range(n)]
    for u, v, w in links:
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
    number: 45,
    title: 'Quantized Waveform LCS Match',
    fnName: 'longestCommonWaveform',
    difficulty: 'Medium',
    description: 'Given two quantized signal symbol sequences <code>sigA</code> and <code>sigB</code>, return the length of their longest common subsequence.',
    constraints: ['1 <= sigA.length, sigB.length <= 500'],
    testCases: [
      { title: 'Test Case 1', input: 'sigA = "HLHLH", sigB = "LHH"', output: '3' },
      { title: 'Test Case 2', input: 'sigA = "ABCD", sigB = "EFGH"', output: '0' },
      { title: 'Test Case 3', input: 'sigA = "PWM123", sigB = "PWM123"', output: '6' },
      { title: 'Test Case 4', input: 'sigA = "DACADC", sigB = "ADAC"', output: '3' }
    ],
    javaSolution: `public class Solution {
    public static int longestCommonWaveform(String sigA, String sigB) {
        int m = sigA.length(), n = sigB.length();
        int[] dp = new int[n + 1];
        for (int i = 1; i <= m; i++) {
            int prev = 0;
            for (int j = 1; j <= n; j++) {
                int tmp = dp[j];
                if (sigA.charAt(i - 1) == sigB.charAt(j - 1)) dp[j] = prev + 1;
                else dp[j] = Math.max(dp[j], dp[j - 1]);
                prev = tmp;
            }
        }
        return dp[n];
    }
}`,
    pythonSolution: `def longestCommonWaveform(sigA, sigB):
    n = len(sigB)
    dp = [0] * (n + 1)
    for ca in sigA:
        prev = 0
        for j, cb in enumerate(sigB, 1):
            tmp = dp[j]
            if ca == cb:
                dp[j] = prev + 1
            elif dp[j - 1] > dp[j]:
                dp[j] = dp[j - 1]
            prev = tmp
    return dp[n]`
  },
  {
    number: 46,
    title: 'Chiplet Power Grid Minimum Wire',
    fnName: 'minPowerGridWire',
    difficulty: 'Hard',
    description: 'Given <code>n</code> silicon chiplet blocks (<code>0..n-1</code>) and candidate undirected power rails <code>rails</code> <code>[u, v, length]</code>, return the minimum total rail length required to connect all blocks into a single power grid, or <code>-1</code> if impossible.',
    constraints: ['1 <= n <= 10^4', '0 <= rails.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, rails = [[0, 1, 3], [1, 2, 4], [2, 3, 2], [0, 3, 10], [0, 2, 5]]', output: '9' },
      { title: 'Test Case 2', input: 'n = 3, rails = [[0, 1, 7]]', output: '-1' },
      { title: 'Test Case 3', input: 'n = 1, rails = []', output: '0' },
      { title: 'Test Case 4', input: 'n = 4, rails = [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 1]]', output: '3' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static long minPowerGridWire(int n, int[][] rails) {
        Arrays.sort(rails, Comparator.comparingInt(a -> a[2]));
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        long total = 0;
        int used = 0;
        for (int[] r : rails) {
            int ru = find(p, r[0]), rv = find(p, r[1]);
            if (ru != rv) {
                p[ru] = rv;
                total += r[2];
                used++;
            }
        }
        return used == n - 1 ? total : -1;
    }
}`,
    pythonSolution: `def minPowerGridWire(n, rails):
    p = list(range(n))
    def find(x):
        while p[x] != x:
            p[x] = p[p[x]]
            x = p[x]
        return x
    total = used = 0
    for u, v, w in sorted(rails, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru != rv:
            p[ru] = rv
            total += w
            used += 1
    return total if used == n - 1 else -1`
  },
  {
    number: 47,
    title: 'Real-Time Job Deadline Value',
    fnName: 'maxFirmwareJobValue',
    difficulty: 'Hard',
    description: 'Given real-time tasks <code>jobs</code> where each entry is <code>[deadline, value]</code> (1-indexed integer slot deadline <code>&gt;= 1</code>, each task takes 1 time slot), at most one task can execute per slot <code>1, 2, ...</code>. Return the maximum total value achievable.',
    constraints: ['1 <= jobs.length <= 5 * 10^4', '1 <= deadline <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'jobs = [[2, 100], [1, 19], [2, 27], [1, 25], [3, 15]]', output: '142' },
      { title: 'Test Case 2', input: 'jobs = [[4, 20], [1, 10], [1, 40], [1, 30]]', output: '60' },
      { title: 'Test Case 3', input: 'jobs = [[1, 50]]', output: '50' },
      { title: 'Test Case 4', input: 'jobs = [[2, 10], [2, 20], [2, 30]]', output: '50' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static int find(int[] p, int x) {
        while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
        return x;
    }
    public static long maxFirmwareJobValue(int[][] jobs) {
        int maxD = 0;
        for (int[] j : jobs) maxD = Math.max(maxD, j[0]);
        maxD = Math.min(maxD, jobs.length);
        int[] parent = new int[maxD + 1];
        for (int i = 0; i <= maxD; i++) parent[i] = i;
        Arrays.sort(jobs, (a, b) -> Integer.compare(b[1], a[1]));
        long total = 0;
        for (int[] j : jobs) {
            int slot = find(parent, Math.min(j[0], maxD));
            if (slot > 0) {
                total += j[1];
                parent[slot] = find(parent, slot - 1);
            }
        }
        return total;
    }
}`,
    pythonSolution: `def maxFirmwareJobValue(jobs):
    max_d = min(len(jobs), max(j[0] for j in jobs))
    parent = list(range(max_d + 1))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    total = 0
    for d, val in sorted(jobs, key=lambda x: -x[1]):
        slot = find(min(d, max_d))
        if slot > 0:
            total += val
            parent[slot] = find(slot - 1)
    return total`
  },
  {
    number: 48,
    title: 'DAC Resistor Ladder Equal Split',
    fnName: 'canBalanceVoltageRails',
    difficulty: 'Medium',
    description: 'Given positive integer resistor values <code>resistors</code>, return <code>true</code> if they can be partitioned into two disjoint banks with identical total resistance, else <code>false</code>.',
    constraints: ['1 <= resistors.length <= 200', '1 <= resistors[i] <= 100'],
    testCases: [
      { title: 'Test Case 1', input: 'resistors = [1, 5, 11, 5]', output: 'true' },
      { title: 'Test Case 2', input: 'resistors = [1, 2, 3, 5]', output: 'false' },
      { title: 'Test Case 3', input: 'resistors = [10, 10]', output: 'true' },
      { title: 'Test Case 4', input: 'resistors = [7]', output: 'false' }
    ],
    javaSolution: `public class Solution {
    public static boolean canBalanceVoltageRails(int[] resistors) {
        int sum = 0;
        for (int r : resistors) sum += r;
        if ((sum & 1) == 1) return false;
        int target = sum / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;
        for (int r : resistors) {
            for (int t = target; t >= r; t--) {
                if (dp[t - r]) dp[t] = true;
            }
        }
        return dp[target];
    }
}`,
    pythonSolution: `def canBalanceVoltageRails(resistors):
    total = sum(resistors)
    if total % 2 != 0:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for r in resistors:
        for t in range(target, r - 1, -1):
            if dp[t - r]:
                dp[t] = True
    return dp[target]`
  },
  {
    number: 49,
    title: 'Dual-Phase Clock Domain Check',
    fnName: 'isDualClockValid',
    difficulty: 'Medium',
    description: 'Given <code>n</code> flip-flop cells (<code>0..n-1</code>) and interference edges <code>edges</code> <code>[u, v]</code> requiring connected cells to run on opposite clock phases, return <code>true</code> if a valid 2-phase clock assignment exists.',
    constraints: ['1 <= n <= 10^4', '0 <= edges.length <= 5 * 10^4'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 4, edges = [[0, 1], [1, 2], [2, 3], [3, 0]]', output: 'true' },
      { title: 'Test Case 2', input: 'n = 3, edges = [[0, 1], [1, 2], [2, 0]]', output: 'false' },
      { title: 'Test Case 3', input: 'n = 4, edges = []', output: 'true' },
      { title: 'Test Case 4', input: 'n = 5, edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]', output: 'false' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    public static boolean isDualClockValid(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        int[] color = new int[n];
        Deque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (color[i] != 0) continue;
            color[i] = 1;
            q.offer(i);
            while (!q.isEmpty()) {
                int u = q.poll();
                for (int v : adj.get(u)) {
                    if (color[v] == 0) {
                        color[v] = -color[u];
                        q.offer(v);
                    } else if (color[v] == color[u]) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
}`,
    pythonSolution: `from collections import deque
def isDualClockValid(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    color = [0] * n
    for i in range(n):
        if color[i] != 0:
            continue
        color[i] = 1
        q = deque([i])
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
    number: 50,
    title: 'Amplifier Tree Maximum Gain Path',
    fnName: 'maxPathBetweenAmplifiers',
    difficulty: 'Hard',
    description: 'Given a tree of <code>n</code> signal stages (<code>0..n-1</code>) with signed stage gains <code>gains</code> and undirected links <code>edges</code> <code>[u, v]</code>, return the maximum sum of stage gains along any non-empty simple path in the tree.',
    constraints: ['1 <= n <= 5 * 10^4', 'edges forms a tree of n - 1 edges'],
    testCases: [
      { title: 'Test Case 1', input: 'n = 3, gains = [1, 2, 3], edges = [[0, 1], [0, 2]]', output: '6' },
      { title: 'Test Case 2', input: 'n = 5, gains = [-10, 9, 20, 15, 7], edges = [[0, 1], [0, 2], [2, 3], [2, 4]]', output: '42' },
      { title: 'Test Case 3', input: 'n = 3, gains = [-5, -2, -8], edges = [[0, 1], [1, 2]]', output: '-2' },
      { title: 'Test Case 4', input: 'n = 1, gains = [12], edges = []', output: '12' }
    ],
    javaSolution: `import java.util.*;
public class Solution {
    private static long best;
    private static long dfs(int u, int p, List<List<Integer>> adj, int[] gains) {
        long top1 = 0, top2 = 0;
        for (int v : adj.get(u)) {
            if (v == p) continue;
            long child = Math.max(0L, dfs(v, u, adj, gains));
            if (child >= top1) { top2 = top1; top1 = child; }
            else if (child > top2) top2 = child;
        }
        best = Math.max(best, gains[u] + top1 + top2);
        return gains[u] + top1;
    }
    public static long maxPathBetweenAmplifiers(int n, int[] gains, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        best = Long.MIN_VALUE;
        dfs(0, -1, adj, gains);
        return best;
    }
}`,
    pythonSolution: `import sys
def maxPathBetweenAmplifiers(n, gains, edges):
    sys.setrecursionlimit(max(sys.getrecursionlimit(), n + 500))
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    best = [float('-inf')]
    def dfs(u, p):
        top1 = top2 = 0
        for v in adj[u]:
            if v == p:
                continue
            c = max(0, dfs(v, u))
            if c >= top1:
                top2, top1 = top1, c
            elif c > top2:
                top2 = c
        if gains[u] + top1 + top2 > best[0]:
            best[0] = gains[u] + top1 + top2
        return gains[u] + top1
    dfs(0, -1)
    return best[0]`
  }
];
