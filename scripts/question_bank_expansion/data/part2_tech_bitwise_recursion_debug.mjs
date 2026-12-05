export const SLOT_START_BY_TOPIC = {
  "bitwise-operators": 16,
  "recursion-functions": 16,
  "code-debugging-logic": 16
};

export const QUESTIONS = [
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "If uint8_t flags = 0x12 (18 in decimal), what is the decimal value of flags after executing flags |= (1 << 3)?",
    "options": [
      "26",
      "20",
      "24",
      "10"
    ],
    "correctIndex": 0,
    "explanation": "0x12 in binary is 00010010 (18). The mask (1 << 3) is 00001000 (8). Bitwise OR sets bit 3 without disturbing other bits: 00010010 | 00001000 = 00011010 = 18 + 8 = 26."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "For uint8_t status = 0x54, what does the bit-test expression ((status & (1 << 4)) != 0) evaluate to?",
    "options": [
      "true (1), because bit 5 is set",
      "false (0), because bit 4 is 0",
      "true (1), because bit 4 is set",
      "Compile-time error due to shifting 1"
    ],
    "correctIndex": 2,
    "explanation": "0x54 = 01010100 in binary (bits 6, 4, and 2 are 1, 0-indexed from LSB). Since (1 << 4) = 00010000 = 0x10, 0x54 & 0x10 = 0x10 != 0, so the check evaluates to true."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "What is the 8-bit signed two's-complement binary representation of -18?",
    "options": [
      "11101110",
      "10010010",
      "11101101",
      "11101100"
    ],
    "correctIndex": 0,
    "explanation": "+18 in 8-bit binary is 00010010. Inverting all bits (one's complement) gives 11101101, and adding 1 gives 11101110 (which equals -128 + 64 + 32 + 8 + 4 + 2 = -18)."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "In C/Java, what is the value of (~15) on a standard 32-bit signed two's-complement integer?",
    "options": [
      "-16",
      "-15",
      "16",
      "0"
    ],
    "correctIndex": 0,
    "explanation": "In two's complement arithmetic, bitwise NOT satisfies ~n = -(n + 1). Therefore, ~15 = -(15 + 1) = -16 (all upper 28 bits become 1 and lower 4 bits flip from 1111 to 0000)."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "In C and Java, what does the expression (1 << 2 + 1) evaluate to?",
    "options": [
      "8",
      "4",
      "6",
      "5"
    ],
    "correctIndex": 0,
    "explanation": "Arithmetic addition (+) has higher operator precedence than bitwise left-shift (<<). Thus (1 << 2 + 1) is parsed as 1 << (2 + 1) = 1 << 3 = 8, not (1 << 2) + 1 = 5."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "Which bitwise expression evaluates to 1 for every odd integer n and 0 for every even integer n (in two's complement)?",
    "options": [
      "(n ^ 1)",
      "(n | 1)",
      "(n & 1)",
      "(n >> 1)"
    ],
    "correctIndex": 2,
    "explanation": "The least significant bit (bit 0) determines parity in binary and two's complement: odd numbers end in 1 and even numbers end in 0. Masking with 1 isolates bit 0 directly."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "In ASCII, uppercase 'G' is 71 (0x47). What character results from ('G' | 0x20)?",
    "options": [
      "'f' (ASCII 102)",
      "'h' (ASCII 104)",
      "'g' (ASCII 103)",
      "'G' (unchanged, ASCII 71)"
    ],
    "correctIndex": 2,
    "explanation": "ASCII uppercase letters ('A'-'Z', 0x41-0x5A) and lowercase letters ('a'-'z', 0x61-0x7A) differ only in bit 5 (0x20 = 32). Setting bit 5 via 0x47 | 0x20 yields 0x67 = 103, which is 'g'."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "Evaluate the bitwise expression: (24 >> 3) ^ (3 << 2)",
    "options": [
      "9",
      "12",
      "0",
      "15"
    ],
    "correctIndex": 3,
    "explanation": "24 >> 3 = 24 / 8 = 3 (0011 in binary). 3 << 2 = 3 * 4 = 12 (1100 in binary). Bitwise XOR of 0011 and 1100 is 1111 in binary, which is 15."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "Given uint8_t x = 0b11001010, what is the decimal result of masking the lower nibble with (x & 0x0F)?",
    "options": [
      "12",
      "15",
      "5",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "0x0F = 00001111 keeps only the lower 4 bits of x. For x = 11001010, the lower 4 bits are 1010 in binary, which equals 8 + 2 = 10 in decimal."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "For two unsigned integers a and b such that (a & b) == 0, which expression is ALWAYS equal to (a + b)?",
    "options": [
      "a & b",
      "a ^ b",
      "~(a ^ b)",
      "(a << 1) | b"
    ],
    "correctIndex": 1,
    "explanation": "Because a + b = (a ^ b) + 2 * (a & b), when a and b share no set bits ((a & b) == 0), there are no carries during binary addition, so a + b equals a ^ b (and also a | b)."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "In Java, what does the unsigned right-shift expression ((-1) >>> 29) evaluate to for a 32-bit int?",
    "options": [
      "-1",
      "7",
      "3",
      "15"
    ],
    "correctIndex": 1,
    "explanation": "-1 in 32-bit two's complement is 0xFFFFFFFF (32 ones). The unsigned shift >>> shifts in 0s from the MSB, leaving the lowest 32 - 29 = 3 bits as 1s: 0b111 = 7."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "Which bitwise condition accurately checks if a 32-bit signed integer n > 0 is an exact power of 4?",
    "options": [
      "(n & 3) == 0",
      "(n & (n - 1)) == 0 && (n & 0xAAAAAAAA) != 0",
      "(n & (n + 1)) == 0 && (n & 0x55555555) != 0",
      "(n & (n - 1)) == 0 && (n & 0x55555555) != 0"
    ],
    "correctIndex": 3,
    "explanation": "First, (n & (n - 1)) == 0 ensures n has exactly one 1-bit (power of 2). Second, powers of 4 (1, 4, 16, 64, ...) have that single bit at even 0-based positions (0, 2, 4, ...), matched by mask 0x55555555 (0101...0101)."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "Using the standard Binary-to-Gray code formula G = n ^ (n >> 1), what is the 4-bit Gray code for decimal n = 11?",
    "options": [
      "1110",
      "1011",
      "1101",
      "1001"
    ],
    "correctIndex": 0,
    "explanation": "n = 11 is 1011 in binary. Right-shifting by 1 gives n >> 1 = 0101. Taking XOR: 1011 ^ 0101 = 1110 (decimal 14)."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "What 4-bit binary number corresponds to the 4-bit Gray code 1101?",
    "options": [
      "1010",
      "1001",
      "1110",
      "1011"
    ],
    "correctIndex": 1,
    "explanation": "Convert Gray g3g2g1g0 = 1101 to binary b3b2b1b0: b3 = g3 = 1; b2 = b3 ^ g2 = 1 ^ 1 = 0; b1 = b2 ^ g1 = 0 ^ 0 = 0; b0 = b1 ^ g0 = 0 ^ 1 = 1. Thus binary is 1001 (decimal 9)."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "In an array where every element appears twice except TWO distinct numbers a and b, total XOR gives xorAll = 6 (0b0110). Using mask = xorAll & (-xorAll), how do you find a and b in O(1) space?",
    "options": [
      "Mask is 4; partition by bit 2 because a and b agree at bit 2",
      "Mask is 6; divide xorAll by 2 to recover the smaller number",
      "Mask is 2; partition numbers by whether (num & 2) is nonzero, then XOR each group separately",
      "Mask is 1; XOR only the odd integers in the array"
    ],
    "correctIndex": 2,
    "explanation": "For xorAll = 6 (0b0110), mask = 6 & (-6) = 2 (0b0010), which isolates a bit where a and b differ. Partitioning elements by (num & 2) puts a and b into opposite buckets while every duplicate pair lands in the same bucket and cancels out."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "To find the missing integer in [0..5] from array [3, 0, 1, 4, 5], you compute acc = (0 ^ 1 ^ 2 ^ 3 ^ 4 ^ 5) ^ (3 ^ 0 ^ 1 ^ 4 ^ 5). What is acc?",
    "options": [
      "3",
      "0",
      "2",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "Because x ^ x = 0 and XOR is associative/commutative, every present value (0, 1, 3, 4, 5) pairs up with itself and cancels to 0, leaving only 2 ^ 0 = 2."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "If uint8_t x = 0xA7, what hexadecimal value is produced by swapping its two 4-bit nibbles via ((x & 0x0F) << 4) | ((x & 0xF0) >> 4)?",
    "options": [
      "0xE5",
      "0xA7",
      "0x58",
      "0x7A"
    ],
    "correctIndex": 3,
    "explanation": "(x & 0x0F) << 4 shifts the lower nibble 0x7 left by 4 bits to 0x70. (x & 0xF0) >> 4 shifts the upper nibble 0xA0 right by 4 bits to 0x0A. ORing gives 0x70 | 0x0A = 0x7A."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "Given uint8_t x = 0b10110110, what decimal value does ((x >> 2) & 0x0F) extract (bits 2 through 5, 0-indexed from LSB)?",
    "options": [
      "11",
      "6",
      "13",
      "9"
    ],
    "correctIndex": 2,
    "explanation": "x = 10110110. Shifting right by 2 gives 00101101. Masking with 0x0F (00001111) isolates the lower 4 bits: 1101 in binary = 8 + 4 + 1 = 13."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "In C, given int8_t a = 100; int8_t b = 50; int8_t c = a + b; what signed value does c hold assuming standard 8-bit two's-complement wraparound?",
    "options": [
      "150",
      "-106",
      "-22",
      "127"
    ],
    "correctIndex": 1,
    "explanation": "100 + 50 = 150, which is 10010110 in 8-bit binary. Interpreted as signed 8-bit two's complement (range -128..127), 150 wraps to 150 - 256 = -106."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "For any unsigned integer n (with at least one 0-bit), what does the expression (n | (n + 1)) accomplish?",
    "options": [
      "Clears the rightmost set bit",
      "Clears all trailing 1-bits",
      "Turns on (sets to 1) the rightmost 0-bit",
      "Doubles the value of n"
    ],
    "correctIndex": 2,
    "explanation": "Adding 1 to n flips all trailing 1s to 0s and flips the rightmost 0-bit to 1. ORing with n restores the trailing 1s while keeping that rightmost 0-bit set to 1."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "For two 32-bit signed integers a and b, which bitwise expression evaluates to true if and only if a and b have OPPOSITE signs (one strictly negative, one non-negative)?",
    "options": [
      "(a & b) < 0",
      "(a | b) < 0",
      "(a ^ b) < 0",
      "(a ^ b) == 0"
    ],
    "correctIndex": 2,
    "explanation": "In two's complement, the sign bit (MSB) is 1 for negative numbers and 0 for non-negative numbers. XOR produces 1 at the sign bit only when the sign bits differ, making (a ^ b) < 0."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "To test whether a positive integer n has strictly alternating bits in binary (like 10101 = 21), let t = n ^ (n >> 1). Which check on t returns true if and only if n has alternating bits?",
    "options": [
      "(t & (t + 1)) == 0",
      "(t & (t - 1)) == 0",
      "(t | (t - 1)) == 0",
      "(t ^ (t + 1)) == 0"
    ],
    "correctIndex": 0,
    "explanation": "If n has alternating bits (e.g., 10101), shifting right by 1 gives 01010, so t = n ^ (n >> 1) = 11111 (all 1s). Adding 1 gives 100000, so (t & (t + 1)) == 0 holds."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "In C, what value is assigned to x by: int x = 5 & 3 == 1;",
    "options": [
      "1",
      "0",
      "5",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Equality (==) has higher precedence than bitwise AND (&). Thus 5 & 3 == 1 is parsed as 5 & (3 == 1) = 5 & 0 = 0, not (5 & 3) == 1 (which would be 1)."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "A 16-bit packed date stores year_offset (bits 9..15), month (bits 5..8), and day (bits 0..4) via ((year << 9) | (month << 5) | day). What hex value represents year = 26, month = 12, day = 5?",
    "options": [
      "0x3585",
      "0x34C5",
      "0x1A85",
      "0x3505"
    ],
    "correctIndex": 0,
    "explanation": "26 << 9 = 26 * 512 = 13312 = 0x3400. 12 << 5 = 12 * 32 = 384 = 0x0180. day = 5 = 0x0005. ORing them: 0x3400 | 0x0180 | 0x0005 = 0x3585."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "Given n = 0b10101 (21), what decimal value results from swapping bit 1 and bit 2 (0-indexed from LSB) using:\n\n```pseudocode\nif (((n >> 1) & 1) != ((n >> 2) & 1)) n ^= (1 << 1) | (1 << 2);\n```",
    "options": [
      "21",
      "19",
      "23",
      "17"
    ],
    "correctIndex": 1,
    "explanation": "In 10101, bit 1 is 0 and bit 2 is 1. Since they differ, XORing with (1 << 1) | (1 << 2) = 00110 flips both bits: 10101 ^ 00110 = 10011 in binary = 16 + 2 + 1 = 19."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "What is the result of n & (n + 1) when n = 0b010111 (23)?",
    "options": [
      "22",
      "16",
      "20",
      "18"
    ],
    "correctIndex": 1,
    "explanation": "n & (n + 1) clears the rightmost contiguous block of trailing 1-bits. For n = 010111 (23), n + 1 = 011000 (24), and 010111 & 011000 = 010000 = 16."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "Consider bitwise addition without '+':\n\n```pseudocode\nwhile (b != 0) { unsigned c = (a & b) << 1; a = a ^ b; b = c; }\nStarting with a = 13 and b = 11, what are (a, b) immediately after 2 iterations of the loop?\n```",
    "options": [
      "a = 6, b = 18",
      "a = 20, b = 4",
      "a = 16, b = 8",
      "a = 24, b = 0"
    ],
    "correctIndex": 1,
    "explanation": "Iteration 1: c = (13 & 11) << 1 = 9 << 1 = 18; a = 13 ^ 11 = 6; b = 18. Iteration 2: c = (6 & 18) << 1 = 2 << 1 = 4; a = 6 ^ 18 = 20; b = 4. Thus after 2 iterations, a = 20 and b = 4."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "Gosper's hack finds the next larger integer with the same popcount as x > 0:\n\n```pseudocode\nc = x & -x; r = x + c; next = (((r ^ x) >> 2) / c) | r;\nWhat decimal value does next evaluate to for x = 12 (0b01100)?\n```",
    "options": [
      "14",
      "24",
      "20",
      "17"
    ],
    "correctIndex": 3,
    "explanation": "For x = 12 (01100): c = 12 & (-12) = 4 (00100); r = 12 + 4 = 16 (10000); r ^ x = 10000 ^ 01100 = 11100 (28); (28 >> 2) = 7; 7 / 4 = 1 (integer division); next = 1 | 16 = 17 (10001), which is the next integer with two 1-bits."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "An 8-bit integer x = 0xB4 is bit-reversed using:\n\n```pseudocode\nx = ((x & 0xF0) >> 4) | ((x & 0x0F) << 4);\nx = ((x & 0xCC) >> 2) | ((x & 0x33) << 2);\nx = ((x & 0xAA) >> 1) | ((x & 0x55) << 1);\nWhat is the final hex value of x?\n```",
    "options": [
      "0x4B",
      "0xD2",
      "0x4D",
      "0x2D"
    ],
    "correctIndex": 3,
    "explanation": "0xB4 in binary is 10110100. Reversing all 8 bits from MSB..LSB gives 00101101, which is 0x2D. Step check: 0xB4 -> 0x4B -> 0x1E -> 0x2D."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "In C, the branchless minimum macro uses: r = y ^ ((x ^ y) & -(x < y)). What does -(x < y) evaluate to when x = 5 and y = 9, and what is r?",
    "options": [
      "-(x < y) is 0 (0x00000000), so r = 9",
      "-(x < y) is -1, so r = 5 ^ 9 = 12",
      "-(x < y) is 1, so r = 9 ^ 1 = 8",
      "-(x < y) is -1 (all 1-bits), so r = y ^ (x ^ y) = 5"
    ],
    "correctIndex": 3,
    "explanation": "Since 5 < 9 is true (1), -(1) = -1, which in two's complement is all 1-bits (0xFFFFFFFF). Thus (x ^ y) & -1 = x ^ y, and y ^ (x ^ y) = x = 5."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "Over a 4-element set {A, B, C, D} where bit 0 = A and bit 3 = D, how many non-empty subsets represented by masks 1..15 satisfy (mask & (mask >> 1)) == 0 (no two adjacent elements selected)?",
    "options": [
      "7",
      "6",
      "5",
      "8"
    ],
    "correctIndex": 0,
    "explanation": "Bitstrings of length 4 with no adjacent 1s count to F_6 = 8 total (including empty mask 0000): 0000, 0001, 0010, 0100, 1000, 0101, 1001, 1010. Excluding mask 0 leaves 7 non-empty subsets."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "In Java/C (with arithmetic right shift on signed two's-complement ints), what do (-7) >> 1 and (-7) / 2 evaluate to respectively?",
    "options": [
      "-3 and -3",
      "-4 and -3",
      "-4 and -4",
      "-3 and -4"
    ],
    "correctIndex": 1,
    "explanation": "Integer division (-7) / 2 truncates toward zero to -3. Arithmetic right shift (-7) >> 1 shifts ...11111001 right by 1 to ...11111100 = -4 (rounds toward negative infinity, i.e., floor(-7/2))."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "In C, given int8_t a = -5; (stored as 0xFB), what are the hexadecimal values of u1 = (uint32_t)(int32_t)a and u2 = (uint32_t)(uint8_t)a?",
    "options": [
      "u1 = 0xFFFFFFFB, u2 = 0x000000FB",
      "u1 = 0x000000FB, u2 = 0xFFFFFFFB",
      "u1 = 0xFFFFFFFB, u2 = 0xFFFFFFFB",
      "u1 = 0x00000005, u2 = 0x000000FB"
    ],
    "correctIndex": 0,
    "explanation": "Casting int8_t(-5) to int32_t sign-extends the MSB (1) across the upper 24 bits -> -5 (0xFFFFFFFB), which keeps those bits as uint32_t. Casting first to uint8_t yields 251 (0xFB), which zero-extends to 0x000000FB."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "For finding the unique integer when all others appear 3 times, the bit-counter state machine runs:\n\n```c\nfor (int x : arr) { ones = (ones ^ x) & ~twos; twos = (twos ^ x) & ~ones; }\nStarting from ones = 0, twos = 0 on arr = [4, 4, 5, 4], what are (ones, twos) at the end?\n```",
    "options": [
      "ones = 4, twos = 5",
      "ones = 0, twos = 5",
      "ones = 5, twos = 4",
      "ones = 5, twos = 0"
    ],
    "correctIndex": 3,
    "explanation": "After 4: ones=4, twos=0. After 4: ones=0, twos=4. After 5: ones=(0^5)&~4=1, twos=(4^5)&~1=0. After final 4: ones=(1^4)&~0=5, twos=(0^4)&~5=0. Thus ones = 5 and twos = 0."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "The parity-folding trick computes the 1-bit parity of uint8_t x:\n\n```pseudocode\nx ^= x >> 4; x ^= x >> 2; x ^= x >> 1; return x & 1;\nWhat value is returned for x = 0x6D?\n```",
    "options": [
      "0",
      "2",
      "1",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "0x6D in binary is 01101101, which has five 1-bits (odd parity, so result must be 1). Tracing: 0110^1101=1011; low 4 bits 1011 -> 10^11=01; 0^1=1 -> 1 & 1 = 1."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "What does sumDigits(4729) return?\n\n```c\nint sumDigits(int n) {\n  if (n == 0) return 0;\n  return (n % 10) + sumDigits(n / 10);\n}\n```",
    "options": [
      "19",
      "24",
      "22",
      "13"
    ],
    "correctIndex": 2,
    "explanation": "Each recursive call peels off the last digit (n % 10) and recurses on n / 10: 9 + sumDigits(472) = 9 + 2 + sumDigits(47) = 9 + 2 + 7 + sumDigits(4) = 9 + 2 + 7 + 4 + 0 = 22."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "What output does p(7) print in C?\n\n```c\nvoid p(int n) {\n  if (n <= 0) return;\n  printf(\"%d \", n);\n  p(n - 2);\n}\n```",
    "options": [
      "1 3 5 7",
      "7 5 3 1",
      "7 5 3 1 -1",
      "7 6 5 4 3 2 1"
    ],
    "correctIndex": 1,
    "explanation": "Because printf runs BEFORE the recursive call p(n - 2), numbers print in descending order: 7, then 5, then 3, then 1. Next call is p(-1), which hits n <= 0 and returns."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "What does countKey(arr, 5, 3) return for arr = [3, 7, 3, 2, 3]?\n\n```c\nint countKey(int a[], int n, int k) {\n  if (n == 0) return 0;\n  return (a[n - 1] == k ? 1 : 0) + countKey(a, n - 1, k);\n}\n```",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "The function inspects elements from index 4 down to 0, adding 1 whenever an element equals k = 3. Indices 4, 2, and 0 hold 3, so it returns 1 + 0 + 1 + 0 + 1 = 3."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "What does toBin(13) print?\n\n```c\nvoid toBin(int n) {\n  if (n == 0) return;\n  toBin(n / 2);\n  printf(\"%d\", n % 2);\n}\n```",
    "options": [
      "1011",
      "1110",
      "01101",
      "1101"
    ],
    "correctIndex": 3,
    "explanation": "toBin recurses down to 0 before printing remainders on the way back up: 13->6(1), 6->3(0), 3->1(1), 1->0(1). Unwinding prints MSB to LSB: 1101."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "Which of the following recursive functions is strictly TAIL-recursive?",
    "options": [
      "int f(int n) { return n <= 1 ? 1 : n * f(n - 1); }",
      "int f(int n, int acc) { return n <= 1 ? acc : f(n - 1, acc * n); }",
      "int f(int n) { return n <= 1 ? n : f(n - 1) + f(n - 2); }",
      "void f(int n) { if (n > 0) { f(n - 1); printf(\"%d \", n); } }"
    ],
    "correctIndex": 1,
    "explanation": "A function is tail-recursive when the recursive call is the very last operation performed, with no pending multiplication, addition, or print after it returns. Only f(n - 1, acc * n) returns the recursive result directly."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "For isPal(\"radar\", 0, 4), how many total calls to isPal (including the initial call) occur?\n\n```c\nbool isPal(string s, int l, int r) {\n  if (l >= r) return true;\n  if (s[l] != s[r]) return false;\n  return isPal(s, l + 1, r - 1);\n}\n```",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correctIndex": 0,
    "explanation": "Call 1: (0, 4) compares 'r'=='r'. Call 2: (1, 3) compares 'a'=='a'. Call 3: (2, 2) hits base case l >= r and returns true. Total calls = 3."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "When function A calls function B, and function B calls function A before returning, this pattern is known as:",
    "options": [
      "Indirect (mutual) recursion",
      "Tail recursion",
      "Linear memoization",
      "Nested self-recursion"
    ],
    "correctIndex": 0,
    "explanation": "When two or more functions call one another in a cycle (A -> B -> A), it is called indirect or mutual recursion."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "In int fact(int n) { return (n <= 1) ? 1 : n * fact(n - 1); }, what is the maximum number of simultaneous active stack frames of fact() during fact(5)?",
    "options": [
      "4",
      "5",
      "6",
      "15"
    ],
    "correctIndex": 1,
    "explanation": "fact(5) waits for fact(4), which waits for fact(3), fact(2), and finally fact(1) (base case). At peak depth, 5 frames of fact() sit on the call stack simultaneously."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "What does f(85) return?\n\n```c\nint f(int n) {\n  if (n < 3) return n;\n  return 1 + f(n / 3);\n}\n```",
    "options": [
      "4",
      "5",
      "6",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Using integer division: f(85) = 1 + f(28) = 2 + f(9) = 3 + f(3) = 4 + f(1). Since 1 < 3, f(1) returns 1, so f(85) = 4 + 1 = 5."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "What does searchLast(arr, 0, 5, 4) return for arr = [4, 2, 4, 9, 7] (length 5)?\n\n```c\nint searchLast(int a[], int i, int n, int key) {\n  if (i == n) return -1;\n  int res = searchLast(a, i + 1, n, key);\n  if (res != -1) return res;\n  return (a[i] == key) ? i : -1;\n}\n```",
    "options": [
      "0",
      "-1",
      "4",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Because it recurses to the end first and returns a non-negative res immediately if found later in the array, it returns the LAST index of key = 4, which is index 2."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "Trace the mutual recursion and find A(7):\n\n```c\nint A(int n) { return (n <= 0) ? 1 : n + B(n - 1); }\nint B(int n) { return (n <= 0) ? 2 : n * A(n - 2); }\n```",
    "options": [
      "85",
      "79",
      "67",
      "91"
    ],
    "correctIndex": 0,
    "explanation": "Tracing A(7) directly: A(7) = 7 + B(6), B(6) = 6 * A(4), A(4) = 4 + B(3), B(3) = 3 * A(1), and A(1) = 1 + B(0) = 1 + 2 = 3. Substituting back up: B(3) = 3 * 3 = 9, A(4) = 4 + 9 = 13, B(6) = 6 * 13 = 78, and A(7) = 7 + 78 = 85."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "In C, what does fun(4) return?\n\n```c\nint fun(int n) {\n  static int x = 0;\n  if (n > 0) {\n    x++;\n    int res = fun(n - 1);\n    return res + x;\n  }\n  return 0;\n}\n```",
    "options": [
      "10",
      "16",
      "20",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Static variable x is shared across all recursive calls. Before hitting fun(0), x is incremented 4 times (reaching x = 4). During unwinding, each of the 4 frames adds the current value x = 4: 0 + 4 + 4 + 4 + 4 = 16."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "What sequence does t(3) print?\n\n```c\nvoid t(int n) {\n  if (n <= 0) return;\n  printf(\"%d \", n);\n  t(n - 1);\n  t(n - 2);\n}\n```",
    "options": [
      "1 2 1 3",
      "3 2 1 2 1",
      "3 2 1 1",
      "3 1 2 1"
    ],
    "correctIndex": 2,
    "explanation": "t(3) prints 3, calls t(2) then t(1). t(2) prints 2, calls t(1) (prints 1, calls t(0) and t(-1)) and calls t(0). Then t(3)'s second call t(1) prints 1. Output: 3 2 1 1."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "How many total calls to bs() (including the initial call) execute when searching for target = 25 in arr = [4, 8, 12, 16, 20, 24, 28]?\n\n```c\nint bs(int a[], int l, int r, int t) {\n  if (l > r) return -1;\n  int m = (l + r) / 2;\n  if (a[m] == t) return m;\n  return (a[m] < t) ? bs(a, m + 1, r, t) : bs(a, l, m - 1, t);\n}\n```",
    "options": [
      "3",
      "2",
      "5",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "Call 1: (0,6), m=3 (16<25). Call 2: (4,6), m=5 (24<25). Call 3: (6,6), m=6 (28>25). Call 4: (6,5) hits l > r and returns -1. Total calls = 4."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "For the naive recursive binomial coefficient:\n\n```c\nint C(int n, int r) { if (r == 0 || r == n) return 1; return C(n - 1, r - 1) + C(n - 1, r); }\nHow many total calls to C() are made when evaluating C(4, 2)?\n```",
    "options": [
      "9",
      "11",
      "13",
      "7"
    ],
    "correctIndex": 1,
    "explanation": "C(4,2) calls C(3,1) and C(3,2). C(3,1) calls C(2,0)=1 and C(2,1) [which calls C(1,0)=1 and C(1,1)=1]. Symmetrically, C(3,2) calls C(2,1) [3 calls] and C(2,2)=1. Total: 1 + (1+1+3) + (1+3+1) = 11 calls."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "In top-down memoized Fibonacci (checking memo AFTER incrementing a call counter):\n\n```c\nint fib(int n) { calls++; if (n <= 1) return n; if (memo[n] != -1) return memo[n]; return memo[n] = fib(n-1) + fib(n-2); }\nWhat is calls after calling fib(6)?\n```",
    "options": [
      "7",
      "13",
      "11",
      "25"
    ],
    "correctIndex": 2,
    "explanation": "The recursion computes fib(6)->fib(5)->fib(4)->fib(3)->fib(2)->fib(1)->fib(0) (7 calls down the left spine). As it unwinds, fib(2) also calls fib(0) (base case), and fib(3), fib(4), fib(5), fib(6) each make one second call to fib(1), fib(2), fib(3), fib(4) respectively (4 calls). Total invocations = 7 + 4 = 11."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "Using Josephus recurrence J(n, k) = (J(n - 1, k) + k) % n with base case J(1, k) = 0 (0-indexed positions 0..n-1), what is J(5, 2)?",
    "options": [
      "2",
      "1",
      "0",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "J(1,2)=0; J(2,2)=(0+2)%2=0; J(3,2)=(0+2)%3=2; J(4,2)=(2+2)%4=0; J(5,2)=(0+2)%5=2 (which is the 3rd person in 1-based numbering)."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "How many total calls to findMax() execute for an array of length 5 (l = 0, r = 4)?\n\n```c\nint findMax(int a[], int l, int r) {\n  if (l == r) return a[l];\n  int m = (l + r) / 2;\n  return max(findMax(a, l, m), findMax(a, m + 1, r));\n}\n```",
    "options": [
      "5",
      "7",
      "11",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "A full binary recursion tree with N = 5 leaves has N - 1 = 4 internal nodes, so total nodes (calls) = 2N - 1 = 9: (0,4)->(0,2)&(3,4); (0,2)->(0,1)&(2,2); (0,1)->(0,0)&(1,1); (3,4)->(3,3)&(4,4)."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "To rewrite sum(n) = 1 + 2 + ... + n into a tail-recursive function sumTail(int n, int acc) called as sumTail(n, 0), what should the body be?",
    "options": [
      "if (n == 0) return 0; return sumTail(n - 1, acc + n);",
      "if (n == 0) return acc; return n + sumTail(n - 1, acc);",
      "if (n == 0) return acc; return sumTail(n - 1, acc + n);",
      "if (n == 1) return acc; return sumTail(n - 1, acc + n);"
    ],
    "correctIndex": 2,
    "explanation": "The accumulated sum is carried in acc, so when n reaches 0 the base case must return acc (not 0). The recursive step must pass acc + n and return the call directly with no trailing addition."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "What does the nested recursion f(4) return?\n\n```c\nint f(int n) {\n  if (n > 10) return n - 3;\n  return f(f(n + 5));\n}\n```",
    "options": [
      "8",
      "9",
      "10",
      "11"
    ],
    "correctIndex": 1,
    "explanation": "f(4) = f(f(9)). f(9) = f(f(14)) = f(11) = 8. Then f(4) = f(8) = f(f(13)) = f(10) = f(f(15)) = f(12) = 9."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "In Merge Sort on an array of n = 6 elements (indices 0..5), using mid = (l + r) / 2 and base case if (l >= r) return;, how many total calls to mergeSort(l, r) are made?",
    "options": [
      "6",
      "9",
      "11",
      "13"
    ],
    "correctIndex": 2,
    "explanation": "The recursion splits (0,5) into (0,2) and (3,5). Each size-3 subarray splits into size-2 and size-1, and size-2 splits into two size-1 leaves. Every binary tree with 6 leaves and no degree-1 nodes has 2*6 - 1 = 11 calls."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "What does dr(9875) return?\n\n```c\nint dr(int n) {\n  if (n < 10) return n;\n  return dr((n % 10) + dr(n / 10));\n}\n```",
    "options": [
      "9",
      "2",
      "5",
      "1"
    ],
    "correctIndex": 1,
    "explanation": "dr(n) computes the recursive digital root: 9+8+7+5 = 29 -> 2+9 = 11 -> 1+1 = 2 (equivalently, 9875 % 9 = 2). Tracing: dr(9)=9, dr(98)=dr(8+9)=8, dr(987)=dr(7+8)=6, dr(9875)=dr(5+6)=2."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "What does modPow(3, 5, 7) return?\n\n```c\nint modPow(int x, int n, int m) {\n  if (n == 0) return 1 % m;\n  long long h = modPow(x, n / 2, m);\n  long long r = (h * h) % m;\n  return (n % 2 == 0) ? r : (r * (x % m)) % m;\n}\n```",
    "options": [
      "5",
      "3",
      "1",
      "6"
    ],
    "correctIndex": 0,
    "explanation": "modPow(3,0,7)=1; modPow(3,1,7)=(1*3)%7=3; modPow(3,2,7)=(3*3)%7=2; modPow(3,5,7)=((2*2)*3)%7=12%7=5 (which matches 3^5 = 243 = 34*7 + 5)."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "Why does calling f(-3) cause a stack overflow in the following function even though a base case exists?\n\n```c\nint f(int n) {\n  if (n == 0) return 1;\n  return n * f(n - 1);\n}\n```",
    "options": [
      "n starts negative and decrements further away from 0, so n == 0 is never reached",
      "Multiplication overflows int before the base case runs",
      "C does not allow negative arguments in recursive functions",
      "Return value 1 is incompatible with negative n"
    ],
    "correctIndex": 0,
    "explanation": "The base case checks exact equality n == 0 instead of n <= 0. Starting at n = -3, calls proceed to -4, -5, -6, ... indefinitely until the call stack is exhausted."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "What does f(5) return?\n\n```c\nint f(int n) {\n  if (n <= 1) return 1;\n  if (n % 2 == 0) return f(n / 2) + 1;\n  return f(n - 1) + f(n - 2);\n}\n```",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctIndex": 2,
    "explanation": "f(2) = f(1) + 1 = 2. f(3) = f(2) + f(1) = 2 + 1 = 3. f(4) = f(2) + 1 = 3. Finally f(5) = f(4) + f(3) = 3 + 3 = 6."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "Given global int cnt = 0;, what is cnt after calling f(3)?\n\n```c\nvoid g(int n);\nvoid f(int n) { cnt++; if (n >= 1) g(n - 1); }\nvoid g(int n) { cnt += 2; if (n >= 0) f(n - 1); }\n```",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "correctIndex": 1,
    "explanation": "f(3): cnt=1, calls g(2). g(2): cnt=3, calls f(1). f(1): cnt=4, calls g(0). g(0): cnt=6, calls f(-1). f(-1): cnt=7, and since -1 >= 1 is false, recursion terminates with cnt = 7."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "For the Ackermann function:\n\n```c\nint A(int m, int n) {\n  if (m == 0) return n + 1;\n  if (n == 0) return A(m - 1, 1);\n  return A(m - 1, A(m, n - 1));\n}\nWhat is the value of A(2, 2)?\n```",
    "options": [
      "5",
      "11",
      "9",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Recall A(1, n) = n + 2 and A(2, n) = 2n + 3. Tracing A(2, 2) = A(1, A(2, 1)) = A(1, A(1, A(2, 0))) = A(1, A(1, A(1, 1))) = A(1, A(1, 3)) = A(1, 5) = 7."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "Consider McCarthy's 91 function:\n\n```c\nint M(int n) {\n  if (n > 100) return n - 10;\n  return M(M(n + 11));\n}\nHow many TOTAL calls to M() (including the initial call) occur when evaluating M(95)?\n```",
    "options": [
      "9",
      "11",
      "13",
      "15"
    ],
    "correctIndex": 2,
    "explanation": "Tracing M(95): M(95)->M(M(106))->M(96)->M(M(107))->M(97)->M(M(108))->M(98)->M(M(109))->M(99)->M(M(110))->M(100)->M(M(111))->M(101)->91. Counting all calls: 95, 106, 96, 107, 97, 108, 98, 109, 99, 110, 100, 111, 101 = 13 calls."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "For grid paths:\n\n```c\nint paths(int r, int c) { if (r == 0 || c == 0) return 1; return paths(r - 1, c) + paths(r, c - 1); }\nHow many total function invocations occur for paths(3, 3) WITHOUT memoization vs WITH memoization (counting cache-hit calls)?\n```",
    "options": [
      "39 naive vs 19 memoized",
      "20 naive vs 16 memoized",
      "39 naive vs 16 memoized",
      "25 naive vs 15 memoized"
    ],
    "correctIndex": 0,
    "explanation": "paths(3, 3) returns C(6, 3) = 20. A binary call tree whose leaves all return 1 and sum to 20 has 20 leaves and 19 internal nodes = 39 naive calls. With memoization, 9 internal states (r,c in 1..3) + 6 base states (0,1..3 and 1..3,0) are computed, plus repeated edge hits: total = 19 calls."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "In C++, what does f(p, 5) return when p is initialized to 5?\n\n```cpp\nint f(int &x, int c) {\n  c = c - 1;\n  if (c == 0) return 1;\n  x = x + 1;\n  return f(x, c) * x;\n}\n```",
    "options": [
      "3024",
      "720",
      "15120",
      "6561"
    ],
    "correctIndex": 3,
    "explanation": "x is passed by reference while c is passed by value. x increments 4 times (for c = 4, 3, 2, 1) before c == 0 returns 1, leaving x = 9. Upon unwinding, every frame multiplies by the same reference x = 9: 1 * 9 * 9 * 9 * 9 = 9^4 = 6561."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "In C, what does fun(5) return?\n\n```c\nint fun(int n) {\n  static int s = 1;\n  if (n <= 0) return s;\n  s += n;\n  int sub = fun(n - 2);\n  return sub + s;\n}\n```",
    "options": [
      "40",
      "30",
      "25",
      "20"
    ],
    "correctIndex": 0,
    "explanation": "Trace s across calls: fun(5) sets s=1+5=6, calls fun(3). fun(3) sets s=6+3=9, calls fun(1). fun(1) sets s=9+1=10, calls fun(-1). fun(-1) returns s=10. Unwinding: fun(1) returns 10+10=20; fun(3) returns 20+10=30; fun(5) returns 30+10=40."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "A recursive generator emits balanced parentheses strings of length 2n:\n\n```c\nvoid gen(int open, int close, int n) {\n  if (open == n && close == n) { count++; return; }\n  if (open < n) gen(open + 1, close, n);\n  if (close < open) gen(open, close + 1, n);\n}\nWhat is count after calling gen(0, 0, 4)?\n```",
    "options": [
      "12",
      "24",
      "16",
      "14"
    ],
    "correctIndex": 3,
    "explanation": "The number of valid balanced parentheses strings of n = 4 pairs is the 4th Catalan number: C_4 = (1 / (4 + 1)) * C(8, 4) = 70 / 5 = 14."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "What does h(1) return for an implicit 1-indexed binary tree of size 7?\n\n```c\nint h(int i) {\n  if (i > 7) return 0;\n  return i + max(h(2 * i), h(2 * i + 1));\n}\n```",
    "options": [
      "10",
      "13",
      "12",
      "11"
    ],
    "correctIndex": 3,
    "explanation": "Leaves 4,5,6,7 return 4,5,6,7. Internal node h(2) = 2 + max(4, 5) = 7. Internal node h(3) = 3 + max(6, 7) = 10. Root h(1) = 1 + max(7, 10) = 11."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "For the standard Tower of Hanoi function hanoi(3, 'A', 'C', 'B') (moving 3 disks from A to C using auxiliary B), what is the 5th disk move printed?",
    "options": [
      "Disk 1 from C to B",
      "Disk 2 from B to C",
      "Disk 1 from B to A",
      "Disk 3 from A to C"
    ],
    "correctIndex": 2,
    "explanation": "The 7 moves of hanoi(3, A, C, B) are: (1) D1 A->C, (2) D2 A->B, (3) D1 C->B, (4) D3 A->C, (5) D1 B->A, (6) D2 B->C, (7) D1 A->C. Thus the 5th move is Disk 1 from B to A."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "What is the asymptotic time complexity T(n) of:\n\n```c\nvoid solve(int n) {\n  if (n <= 1) return;\n  solve(n / 2);\n  solve(n / 2);\n  for (int i = 0; i < n; i++) work();\n}\n```",
    "options": [
      "O(n log n)",
      "O(n)",
      "O(n^2)",
      "O(2^n)"
    ],
    "correctIndex": 0,
    "explanation": "The recurrence is T(n) = 2T(n/2) + Theta(n). By Case 2 of the Master Theorem (a = 2, b = 2, f(n) = Theta(n^(log_2 2))), T(n) = Theta(n log n)."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "What bug occurs when grade = 'A' in this C/Java switch statement?\n\n```java\nswitch (grade) {\n  case 'A': points = 10;\n  case 'B': points = 8;\n  default: points = 0;\n}\n```",
    "options": [
      "points ends up as 0 due to missing break statements causing fall-through",
      "A compile error occurs because char cannot be used in switch",
      "points becomes 18 because cases accumulate automatically",
      "default runs only when grade is invalid, so points stays 10"
    ],
    "correctIndex": 0,
    "explanation": "Without break statements after each case, execution falls through case 'A' into case 'B' and then into default, overwriting points from 10 to 8 and finally to 0."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "Spot the bug in this C loop computing the sum of array a[0..n-1]:\n\n```c\nint sum;\nfor (int i = 0; i < n; i++) sum += a[i];\n```",
    "options": [
      "The loop condition i < n skips the last element",
      "sum is uninitialized and holds indeterminate garbage before += runs",
      "sum += a[i] is invalid syntax in C",
      "i should start at 1 instead of 0"
    ],
    "correctIndex": 1,
    "explanation": "Local automatic variables in C are not zero-initialized by default. Reading sum in sum += a[i] without int sum = 0; reads indeterminate garbage (undefined behavior)."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "Why is printf(\"%s\", buf) unsafe in this C snippet?\n\n```c\nchar buf[4];\nbuf[0] = 'C'; buf[1] = 'A'; buf[2] = 'T'; buf[3] = 'S';\nprintf(\"%s\", buf);\n```",
    "options": [
      "char arrays cannot be printed with %s",
      "buf lacks a null terminator '\\0', causing printf to read past the buffer",
      "buf[0] must be reserved for string length",
      "Assigning single characters requires double quotes"
    ],
    "correctIndex": 1,
    "explanation": "C strings require a terminating '\\0' byte. Because all 4 bytes of buf are filled with 'C', 'A', 'T', 'S' with no '\\0', printf(\"%s\", buf) reads out of bounds until a zero byte happens to appear in memory."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "Spot the off-by-one bug in this Python function meant to return 1 + 2 + ... + n:\n\n```python\ndef sum_to_n(n):\n    total = 0\n    for i in range(1, n):\n        total += i\n    return total\n```",
    "options": [
      "range(1, n) starts at 0 and includes n",
      "range(1, n) excludes n, so it sums 1..n-1 instead of 1..n",
      "total should be initialized to 1",
      "total += i is illegal inside a for loop in Python"
    ],
    "correctIndex": 1,
    "explanation": "Python's range(start, stop) is half-open [start, stop), stopping at stop - 1. To include n, it must be range(1, n + 1)."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "Why does denyAccess() ALWAYS execute in this C/Java snippet regardless of x?\n\n```java\nif (x > 10);\n{\n  denyAccess();\n}\n```",
    "options": [
      "Curly braces cannot follow an if statement",
      "The trailing semicolon terminates the if with an empty body, making { denyAccess(); } an unconditional block",
      "x > 10 returns a pointer instead of a boolean",
      "Java/C automatically invert conditions followed by blocks"
    ],
    "correctIndex": 1,
    "explanation": "The stray semicolon immediately after if (x > 10); acts as the entire empty statement controlled by the if. The following { denyAccess(); } block executes unconditionally."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "Given int marks = 45, total = 50; in Java/C, why does double pct = (marks / total) * 100.0; evaluate to 0.0?",
    "options": [
      "100.0 overflows double precision",
      "Parentheses force right-to-left evaluation",
      "marks / total performs integer division first (45 / 50 == 0) before multiplying by 100.0",
      "double cannot store percentages"
    ],
    "correctIndex": 2,
    "explanation": "Both marks and total are int, so (marks / total) performs truncating integer division (45 / 50 = 0), and 0 * 100.0 = 0.0. Casting one operand, e.g. ((double) marks / total) * 100.0, fixes it."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "In Java/C++, why does long prod = a * b; produce a wrong negative/wrapped number when int a = 100000, b = 100000;?",
    "options": [
      "long cannot hold 10^10",
      "Multiplication in Java always returns unsigned int",
      "a * b is computed in 32-bit int arithmetic and overflows BEFORE widening to long",
      "Variables a and b must be declared volatile"
    ],
    "correctIndex": 2,
    "explanation": "Because both operands a and b have type int, a * b is evaluated as a 32-bit signed int (overflowing 2^31 - 1 for 10^10) before the result is promoted to long. Fix: (long) a * b."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "In SQL, why can SELECT COUNT(email) FROM users; return a smaller number than SELECT COUNT(*) FROM users;?",
    "options": [
      "COUNT(email) counts only distinct email values",
      "COUNT(email) ignores rows where email is NULL, whereas COUNT(*) counts all rows",
      "COUNT(*) includes column headers in the total",
      "COUNT(email) skips empty strings automatically"
    ],
    "correctIndex": 1,
    "explanation": "In SQL, aggregate COUNT(column) counts only non-NULL values in that column, whereas COUNT(*) counts every row in the table regardless of NULL fields."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "In standard Binary Search on an array arr of length n, what bug arises if you initialize int lo = 0, hi = n; and check arr[mid] when target is greater than every element?",
    "options": [
      "mid becomes fractional",
      "lo becomes negative",
      "The loop exits on the very first iteration",
      "mid can equal n, causing an out-of-bounds read arr[n]"
    ],
    "correctIndex": 3,
    "explanation": "If lo = n and hi = n (after moving right repeatedly when target > all elements), mid = (n + n) / 2 = n, accessing arr[n] one past the last valid index n - 1. Initialize hi = n - 1."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "In C, why does if (s1 == s2) fail to compare the characters of two char* strings s1 and s2?",
    "options": [
      "== compares only the first character of each string",
      "C does not support == inside if statements",
      "== compares the memory addresses (pointers) rather than string contents; use strcmp(s1, s2) == 0",
      "char* strings are compared lexicographically by length only"
    ],
    "correctIndex": 2,
    "explanation": "In C, s1 and s2 are pointers to char. Comparing s1 == s2 checks whether both pointers point to the exact same memory address, not whether their characters match."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Spot the short-circuit bug when logAttempt() is supposed to run on every check:\n\n```pseudocode\nif (isCached || logAttempt()) { serve(); }\n```",
    "options": [
      "When isCached is true, || short-circuits and never invokes logAttempt()",
      "logAttempt() runs twice when isCached is false",
      "isCached is overwritten by logAttempt()",
      "Both operands of || always execute in C/Java"
    ],
    "correctIndex": 0,
    "explanation": "Logical OR (||) uses short-circuit evaluation: if the left operand isCached is true, the right operand logAttempt() is skipped completely, losing the side effect."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Why does if (0.1 + 0.2 == 0.3) evaluate to false in IEEE-754 double-precision floating point (Java, C, Python, JS)?",
    "options": [
      "Addition rounds down to 0.2999999",
      "== performs integer truncation on floating-point literals",
      "0.3 is stored as a 32-bit float while 0.1 + 0.2 is 64-bit double",
      "0.1 + 0.2 evaluates to 0.30000000000000004 because 0.1 and 0.2 have non-terminating binary representations"
    ],
    "correctIndex": 3,
    "explanation": "Neither 0.1 nor 0.2 can be represented exactly in base-2 floating point. Their rounded IEEE-754 sum slightly exceeds the binary approximation of 0.3, so exact == fails; compare using an epsilon tolerance instead."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "In C/C++, what does this snippet print and why?\n\n```cpp\nint x = -1; unsigned int y = 1;\nprintf(\"%s\", (x < y) ? \"LESS\" : \"NOT_LESS\");\n```",
    "options": [
      "LESS, because -1 < 1",
      "LESS, because y is converted to signed int",
      "Compile error: cannot compare signed and unsigned int",
      "NOT_LESS, because usual arithmetic conversions promote x (-1) to UINT_MAX"
    ],
    "correctIndex": 3,
    "explanation": "When comparing int and unsigned int of the same rank in C/C++, the signed operand is converted to unsigned int. -1 becomes UINT_MAX (4294967295 on 32-bit), which is not less than 1, printing NOT_LESS."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Given the C macro #define SQ(x) x * x, what value does SQ(2 + 3) evaluate to?",
    "options": [
      "11",
      "25",
      "13",
      "10"
    ],
    "correctIndex": 0,
    "explanation": "C preprocessor macros perform pure text substitution before compilation: SQ(2 + 3) expands to 2 + 3 * 2 + 3 = 2 + 6 + 3 = 11. Proper defensive definition requires #define SQ(x) ((x) * (x))."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "What subtle bug occurs when calling #define MAX(a, b) ((a) > (b) ? (a) : (b)) as int m = MAX(x++, y++); with x = 3, y = 5?",
    "options": [
      "Both x and y are incremented twice",
      "x is incremented twice and y once",
      "y is incremented TWICE (ending at 7) and m becomes 6 instead of 5",
      "A syntax error occurs because ++ cannot be used in ternary operators"
    ],
    "correctIndex": 2,
    "explanation": "The macro expands to ((x++) > (y++) ? (x++) : (y++)). First 3 > 5 is false (x becomes 4, y becomes 6). Then the false branch evaluates (y++) again, returning 6 and incrementing y to 7."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Why should C code set ptr = NULL; immediately after free(ptr);?",
    "options": [
      "free() fails to release memory unless ptr is set to NULL",
      "To zero out the heap bytes that ptr pointed to",
      "To prevent dangling-pointer use-after-free and make any accidental second free(ptr) a harmless no-op",
      "Because the C compiler requires pointers to be NULL before function exit"
    ],
    "correctIndex": 2,
    "explanation": "free(ptr) deallocates the heap block but leaves ptr holding the stale address (dangling pointer). Dereferencing or double-freeing it causes undefined behavior/heap corruption, whereas free(NULL) is safely a no-op."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Why does computing array length inside a C function fail?\n\n```c\nvoid printLen(int arr[]) {\n  size_t n = sizeof(arr) / sizeof(arr[0]);\n  printf(\"%zu\", n);\n}\n```",
    "options": [
      "arr[] in a parameter list decays to int*, so sizeof(arr) returns pointer size (4 or 8 bytes), not the array's total byte size",
      "sizeof cannot be applied to parameters",
      "sizeof(arr[0]) returns 1 instead of 4",
      "size_t overflows for arrays smaller than 100"
    ],
    "correctIndex": 0,
    "explanation": "In C/C++, an array parameter int arr[] is adjusted to a pointer int *arr. Therefore sizeof(arr) evaluates to sizeof(int*), yielding 8/4 = 2 (on 64-bit) regardless of the caller's array size."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "In Java, why does:\n\n```java\nInteger a = 100, b = 100; // a == b is true\nInteger x = 200, y = 200; // x == y is false\nbehave inconsistently?\n```",
    "options": [
      "Autoboxing disables garbage collection for numbers < 128",
      "Values above 127 overflow Java's Integer class",
      "== compares hash codes for values >= 128",
      "Java caches Integer objects only in the range -128 to 127; 200 creates two distinct objects compared by reference with =="
    ],
    "correctIndex": 3,
    "explanation": "Integer.valueOf() caches instances for [-128, 127]. So a and b point to the same cached object, while x and y refer to two separate Integer objects on the heap; always use .equals() for boxed wrappers."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Spot the Python aliasing bug when creating a 3x3 matrix:\n\n```python\ngrid = [[0] * 3] * 3\ngrid[0][1] = 9\n```",
    "options": [
      "IndexError because [[0] * 3] * 3 creates a 1D list",
      "Lists of integers are immutable in Python",
      "All 3 rows reference the SAME inner list object, so grid[1][1] and grid[2][1] also become 9",
      "grid[0][1] modifies column 0 instead of row 0"
    ],
    "correctIndex": 2,
    "explanation": "The outer * 3 duplicates the reference to the single inner list [0, 0, 0] three times rather than creating three independent lists. Fix with [[0] * 3 for _ in range(3)]."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Why does SELECT * FROM employees WHERE manager_id = NULL; always return zero rows in standard SQL even when rows have NULL manager_id?",
    "options": [
      "NULL is not allowed in WHERE clauses",
      "manager_id must be indexed before checking NULL",
      "Any comparison with = NULL evaluates to UNKNOWN (never TRUE) in SQL three-valued logic; use IS NULL instead",
      "= NULL matches empty strings only"
    ],
    "correctIndex": 2,
    "explanation": "In SQL three-valued logic, NULL represents an unknown value, so manager_id = NULL evaluates to UNKNOWN, which WHERE filters out. Use WHERE manager_id IS NULL."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "In JavaScript, what does [10, 2, 30, 5].sort() return and why?",
    "options": [
      "[10, 2, 30, 5], because Array.prototype.sort() converts elements to UTF-16 strings and sorts lexicographically",
      "[2, 5, 10, 30], sorted numerically",
      "[30, 10, 5, 2], descending numeric order",
      "Throws TypeError unless a comparator is passed"
    ],
    "correctIndex": 0,
    "explanation": "Without a comparator callback, JS Array.prototype.sort() coerces elements to strings (\"10\", \"2\", \"30\", \"5\") and compares UTF-16 code units (\"10\" < \"2\" < \"30\" < \"5\"). Pass (a, b) => a - b for numeric sort."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Spot the bug in checking that both flags x = 2 and y = 1 are nonzero in C:\n\n```pseudocode\nif (x & y) { process(); }\n```",
    "options": [
      "process() runs because both x and y are nonzero",
      "x & y assigns y to x",
      "& cannot operate on integers in an if condition",
      "Bitwise AND evaluates 0b10 & 0b01 = 0 (false), skipping process() even though both variables are truthy; logical && was intended"
    ],
    "correctIndex": 3,
    "explanation": "Bitwise & compares bits pairwise: 2 (10) & 1 (01) = 0, which is falsy. To test whether both values are logically true/nonzero, && must be used."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "When reading an integer followed by a full line of text in C++:\n\n```cpp\nint id; string name;\ncin >> id;\ngetline(cin, name);\nWhy is name often read as an empty string \"\"?\n```",
    "options": [
      "cin >> id leaves the trailing newline '\\n' in the input buffer, which getline() immediately consumes as an empty line",
      "getline() only works on char arrays",
      "cin >> id fails when followed by string input",
      "getline() clears id before reading name"
    ],
    "correctIndex": 0,
    "explanation": "Formatted extraction (cin >> id) stops at whitespace and leaves the newline character in the stream. The subsequent getline() reads up to that newline immediately, producing \"\". Fix with cin.ignore()."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Spot the pointer loss bug in reversing a singly linked list:\n\n```pseudocode\nwhile (curr != NULL) {\n  curr->next = prev;\n  prev = curr;\n  curr = curr->next;\n}\n```",
    "options": [
      "Overwriting curr->next = prev before saving curr->next in a temp pointer makes curr = curr->next step backward to prev",
      "prev should be initialized to head",
      "The loop condition should be curr->next != NULL",
      "prev = curr creates a cycle on the last node"
    ],
    "correctIndex": 0,
    "explanation": "Because curr->next was already changed to prev, curr = curr->next moves curr back to prev instead of advancing forward, dropping the remainder of the list. Save Node* nxt = curr->next; first."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "In Java/C, why can Math.abs(Integer.MIN_VALUE) (or abs(INT_MIN)) still return a NEGATIVE number (-2147483648)?",
    "options": [
      "32-bit signed two's complement ranges from -2^31 to 2^31 - 1, so +2147483648 overflows back to -2147483648",
      "Math.abs returns unsigned values only",
      "Integer.MIN_VALUE is treated as NaN",
      "abs() shifts bits right by 1"
    ],
    "correctIndex": 0,
    "explanation": "Two's complement is asymmetric: -INT_MIN (+2147483648) exceeds INT_MAX (2147483647), overflowing back to INT_MIN in Java (and causing signed overflow UB in C/C++)."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "In Java/JS, what bug occurs in extracting a substring between inclusive indices l and r (e.g., indices 1..3 of \"HELLO\") using s.substring(l, r)?",
    "options": [
      "It reverses the characters between l and r",
      "The start index l is 1-based",
      "s.substring(l, r) treats r as length rather than index",
      "The end index r is exclusive, so s.substring(1, 3) returns \"EL\" (2 chars) instead of \"ELL\" (3 chars)"
    ],
    "correctIndex": 3,
    "explanation": "In Java String.substring(beginIndex, endIndex) and JS String.prototype.substring(start, end), the second argument is exclusive. To include index r, pass r + 1."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "Why is the following C pattern considered a classic memory-leak bug?\n\n```pseudocode\nptr = realloc(ptr, newSize);\n```",
    "options": [
      "realloc() always allocates a new block and never frees the old block",
      "newSize must be passed in bits rather than bytes",
      "realloc() cannot shrink an existing allocation",
      "If realloc() fails and returns NULL, overwriting ptr destroys the only reference to the original still-allocated block"
    ],
    "correctIndex": 3,
    "explanation": "When realloc() fails, it returns NULL WITHOUT freeing the original memory. Assigning directly back to ptr loses the original pointer, causing an unrecoverable leak. Always assign to a temporary pointer first."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "In C++, why does this loop exhibit undefined behavior?\n\n```cpp\nfor (auto it = vec.begin(); it != vec.end(); ++it) {\n  if (*it > 0) vec.push_back(-1);\n}\n```",
    "options": [
      "push_back cannot insert negative values into a vector",
      "auto cannot deduce vector iterator types",
      "push_back may reallocate vec's internal buffer when capacity is exceeded, invalidating it and vec.end()",
      "++it skips every second element when pushing back"
    ],
    "correctIndex": 2,
    "explanation": "If vec.push_back triggers reallocation (or even alters end() iterator), existing iterators including it and the cached end condition become invalidated, causing dangling-iterator undefined behavior."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "How does int res = i++ + ++i; (with int i = 5;) differ between C/C++ (pre-C++17/C11) and Java?",
    "options": [
      "Both languages strictly evaluate it to 12",
      "In C/C++ it is undefined behavior (unsequenced side effects on i), whereas Java defines left-to-right operand evaluation yielding 5 + 7 = 12",
      "In Java it throws ArithmeticException, while C returns 11",
      "In C++ it is always 11 and in Java it is undefined"
    ],
    "correctIndex": 1,
    "explanation": "C/C++ leaves operand evaluation order of + unsequenced, so modifying i twice without sequencing is Undefined Behavior. Java strictly specifies left-to-right evaluation: i++ yields 5 (i becomes 6), then ++i yields 7, giving 5 + 7 = 12."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "In C++ std::sort(v.begin(), v.end(), cmp), why can defining bool cmp(int a, int b) { return a <= b; } cause out-of-bounds crashes on large inputs with duplicates?",
    "options": [
      "std::sort requires descending order comparators",
      "Returning true when a == b violates strict weak ordering (irreflexivity), causing internal partition loops to walk past container bounds",
      "<= is slower than < by an O(n) factor",
      "std::sort only accepts function objects, not functions"
    ],
    "correctIndex": 1,
    "explanation": "std::sort requires a strict weak ordering where cmp(x, x) MUST be false. Using <= returns true for equal elements, breaking Introsort's unguarded partition pointer checks and risking buffer overrun."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "Why does this 32-bit IEEE-754 float loop hang / stop incrementing at 16,777,216?\n\n```pseudocode\nfloat counter = 0.0f;\nwhile (counter < 20000000.0f) { counter += 1.0f; }\n```",
    "options": [
      "A 32-bit float has 24 bits of significand precision (2^24 = 16,777,216); above 2^24 the ULP spacing is 2, so + 1.0f rounds back to 16,777,216.0f",
      "32-bit float maximum value is 16,777,216",
      "while loops cannot compare float values",
      "counter overflows to NaN at 2^24"
    ],
    "correctIndex": 0,
    "explanation": "IEEE-754 binary32 has 23 explicit mantissa bits + 1 implicit bit = 24 bits of precision. At 2^24 = 16,777,216, adjacent representable floats differ by 2.0, so adding 1.0f rounds right back to 16,777,216.0f forever."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "Thread 1 executes lock(mutexA); lock(mutexB); while Thread 2 executes lock(mutexB); lock(mutexA);. Which concurrency defect can occur?",
    "options": [
      "Livelock caused by excessive CPU spinning",
      "Data race due to double locking the same mutex",
      "Deadlock via circular wait when Thread 1 holds mutexA and Thread 2 holds mutexB simultaneously",
      "Priority inversion prevented by OS scheduling"
    ],
    "correctIndex": 2,
    "explanation": "Acquiring locks in opposite orders creates a circular-wait condition: Thread 1 holds A waiting for B while Thread 2 holds B waiting for A. Enforce a global lock-acquisition order to prevent deadlock."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "In Java double-checked locking for a lazy singleton, why is the static instance field REQUIRED to be declared volatile?",
    "options": [
      "Without volatile, synchronized blocks fail to acquire the class monitor",
      "Without volatile, instruction reordering can publish a non-null reference to a partially constructed object before its constructor finishes",
      "volatile makes reads faster by bypassing RAM entirely",
      "Java forbids null checks on non-volatile static fields"
    ],
    "correctIndex": 1,
    "explanation": "Object creation involves allocating memory, running the constructor, and assigning the reference. Without volatile (happens-before guarantee), the CPU/JIT may assign the reference before construction completes, exposing an uninitialized object to another thread."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "In C, someone tries to initialize every element of int arr[10]; to 1 using memset(arr, 1, sizeof(arr));. What value does arr[0] actually hold (assuming 32-bit int)?",
    "options": [
      "1",
      "16843009 (0x01010101)",
      "256",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "memset sets each individual BYTE to (unsigned char)1, not each 4-byte integer. Thus every 32-bit int receives byte pattern 0x01010101, which equals 16,843,009 in decimal (memset only works cleanly for 0 or -1)."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "In SQL, why does:\n\n```sql\nSELECT id FROM customers WHERE id NOT IN (SELECT customer_id FROM banned);\nreturn ZERO rows whenever even a single row in banned has customer_id IS NULL?\n```",
    "options": [
      "SQL prohibits subqueries inside NOT IN",
      "NOT IN treats NULL as matching every integer",
      "NULL overrides primary key constraints in customers",
      "x NOT IN (1, NULL) expands to x <> 1 AND x <> NULL, which evaluates to UNKNOWN for every row"
    ],
    "correctIndex": 3,
    "explanation": "NOT IN (a, b, NULL) is equivalent to (x <> a AND x <> b AND x <> NULL). Since x <> NULL is UNKNOWN, and (TRUE AND UNKNOWN) is UNKNOWN, the WHERE filter rejects all rows. Use NOT EXISTS or filter WHERE customer_id IS NOT NULL."
  }
];
