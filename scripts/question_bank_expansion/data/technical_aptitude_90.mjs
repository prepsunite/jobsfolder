export const QUESTIONS = [
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "What is the output of (13 & 10) in bitwise arithmetic?",
    "options": [
      "8",
      "15",
      "7",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "In binary: 13 = 1101 and 10 = 1010. Bitwise AND evaluates 1101 & 1010 = 1000 in binary = 8."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "Evaluate the bitwise XOR expression: 12 ^ 5 ^ 12",
    "options": [
      "0",
      "5",
      "12",
      "17"
    ],
    "correctIndex": 1,
    "explanation": "XOR is commutative and self-inverse (x ^ x = 0): (12 ^ 12) ^ 5 = 0 ^ 5 = 5."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "For a positive unsigned integer n = 7, what does (n << 3) evaluate to?",
    "options": [
      "10",
      "21",
      "56",
      "64"
    ],
    "correctIndex": 2,
    "explanation": "Left-shifting by 3 bits multiplies by 2³ = 8: 7 × 8 = 56 (binary 00111000)."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "Which bitwise check determines if a positive integer n > 0 is an exact power of 2?",
    "options": [
      "(n & (n - 1)) == 0",
      "(n | (n - 1)) == 0",
      "(n ^ (n - 1)) == 0",
      "(n & 1) == 0"
    ],
    "correctIndex": 0,
    "explanation": "A power of 2 has exactly one set bit (1000...0). Subtracting 1 flips it and all lower trailing bits (0111...1), so (n & (n - 1)) clears the sole bit to 0."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "EASY",
    "statement": "What is the result of (9 | 6)?",
    "options": [
      "0",
      "7",
      "15",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "9 = 1001, 6 = 0110. Bitwise OR gives 1111 = 15."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "If uint8_t x = 0x2D (45 in decimal), what is x after clearing bit 2 (0-indexed from LSB) using x &= ~(1 << 2)?",
    "options": [
      "41",
      "45",
      "37",
      "43"
    ],
    "correctIndex": 0,
    "explanation": "45 = 00101101. (1 << 2) = 4 = 00000100. Clearing bit 2 subtracts 4: 45 - 4 = 41 (00101001)."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "What does n & (-n) compute for any nonzero two's-complement integer n (e.g., n = 20)?",
    "options": [
      "Clears the rightmost set bit",
      "Isolates the lowest set bit (least significant 1-bit)",
      "Flips all bits of n",
      "Returns the total number of 1-bits"
    ],
    "correctIndex": 1,
    "explanation": "In two's complement, -n = ~n + 1 keeps the lowest 1-bit unchanged and inverts all higher bits. For n = 20 (10100), -20 (...01100), n & (-n) = 00100 = 4 (used in Fenwick Trees)."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "In C/C++, what is the result of (~0) on a standard 32-bit signed int using two's complement?",
    "options": [
      "0",
      "1",
      "-1",
      "2147483647"
    ],
    "correctIndex": 2,
    "explanation": "Bitwise NOT turns all 32 zero-bits into all 32 one-bits (0xFFFFFFFF), which in signed 32-bit two's complement represents -1."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "Given uint8_t reg = 0b10100110, what binary value results after reg ^= (1 << 4) | (1 << 1)?",
    "options": [
      "0b10110100",
      "0b10100100",
      "0b10110110",
      "0b10010100"
    ],
    "correctIndex": 0,
    "explanation": "(1<<4) | (1<<1) = 0b00010010. XOR toggles bits 4 and 1 of 0b10100110 → bit 4 flips 0→1, bit 1 flips 1→0 → 0b10110100."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "MEDIUM",
    "statement": "Evaluate: (19 >> 2) + (5 << 1)",
    "options": [
      "14",
      "15",
      "13",
      "19"
    ],
    "correctIndex": 0,
    "explanation": "19 >> 2 = floor(19 / 4) = 4. 5 << 1 = 5 × 2 = 10. Sum = 4 + 10 = 14."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "In an array where every integer appears THREE times except one unique integer appearing ONCE, which bitwise technique finds the single element in O(N) time and O(1) space?",
    "options": [
      "XOR all elements directly together",
      "Sum each bit position 0..31 modulo 3 across all numbers",
      "AND all elements together",
      "Sort first in O(N) comparisons without extra memory"
    ],
    "correctIndex": 1,
    "explanation": "Bits belonging to numbers occurring 3 times sum to multiples of 3, so taking bitCount[b] % 3 reconstructs every bit of the sole single element cleanly in O(32·N) = O(N) time and O(1) space."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "What does this loop count for an unsigned 32-bit integer n = 29?\n\n```cpp\nint c = 0; while (n) { n &= (n - 1); c++; }\n```",
    "options": [
      "3",
      "4",
      "5",
      "29"
    ],
    "correctIndex": 1,
    "explanation": "Brian Kernighan's algorithm clears the lowest set bit per iteration, so c equals the population count (1-bits). 29 = 11101 in binary → 4 set bits."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "If uint8_t a = 0x5A and b = 0x3C, compute (a ^ b) & (~a) in hexadecimal.",
    "options": [
      "0x24",
      "0x66",
      "0x42",
      "0x18"
    ],
    "correctIndex": 0,
    "explanation": "Note (a ^ b) & (~a) simplifies logically to b & (~a) (bits set in b but NOT in a). a = 0x5A = 0101 1010, ~a = 1010 0101, b = 0x3C = 0011 1100. 0011 1100 & 1010 0101 = 0010 0100 = 0x24."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "What happens if x and y point to the SAME memory variable (x == y) in: *x ^= *y; *y ^= *x; *x ^= *y; ?",
    "options": [
      "The value stays unchanged",
      "The value becomes 0 (data is wiped)",
      "It swaps cleanly with two copies",
      "A compile-time syntax error occurs"
    ],
    "correctIndex": 1,
    "explanation": "Because *x and *y alias the exact same address, the first step *x ^= *x zeros out the memory location itself, destroying the stored value completely."
  },
  {
    "topic_id": "bitwise-operators",
    "difficulty": "HARD",
    "statement": "Compute the unsigned 8-bit right circular rotation of 0b10110011 by 3 positions (ROR 3).",
    "options": [
      "0b01110110",
      "0b00010110",
      "0b11001110",
      "0b10011101"
    ],
    "correctIndex": 0,
    "explanation": "Moving the rightmost 3 bits (011) around to the left MSB side before the upper 5 bits (10110) gives 011_10110 = 0b01110110."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "What does f(4) return?\n\n```c\nint f(int n) { if (n <= 1) return 1; return n + f(n - 1); }\n```",
    "options": [
      "4",
      "6",
      "10",
      "24"
    ],
    "correctIndex": 2,
    "explanation": "f(4) = 4 + f(3) = 4 + 3 + f(2) = 4 + 3 + 2 + f(1) = 4 + 3 + 2 + 1 = 10."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "What output does printSeq(3) print?\n\n```c\nvoid printSeq(int n) { if (n == 0) return; printSeq(n - 1); printf(\"%d \", n); }\n```",
    "options": [
      "3 2 1",
      "1 2 3",
      "0 1 2 3",
      "3 2 1 0"
    ],
    "correctIndex": 1,
    "explanation": "Because printf executes AFTER the recursive call returns (unwinding phase), numbers print in ascending order: 1 2 3."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "In a recursive function missing a reachable base case, what runtime failure occurs first?",
    "options": [
      "Division by zero",
      "Stack overflow error",
      "Syntax error",
      "Deadlock"
    ],
    "correctIndex": 1,
    "explanation": "Unbounded recursive calls keep allocating stack frames until the fixed thread call-stack limit overflows."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "EASY",
    "statement": "What does mystery(5, 3) return?\n\n```c\nint mystery(int a, int b) { if (b == 0) return 0; return a + mystery(a, b - 1); }\n```",
    "options": [
      "8",
      "15",
      "125",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "Adds \"a\" to itself \"b\" times: 5 + 5 + 5 + 0 = 15 (recursive multiplication a × b)."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "What does g(18, 12) return?\n\n```c\nint g(int a, int b) { return (b == 0) ? a : g(b, a % b); }\n```",
    "options": [
      "2",
      "3",
      "6",
      "12"
    ],
    "correctIndex": 2,
    "explanation": "Euclid's GCD algorithm: g(18, 12) → g(12, 6) → g(6, 0) → returns 6."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "How many total calls to fib() (including the initial fib(5) call) occur in naive recursion?\n\n```c\nint fib(int n) { if (n <= 1) return n; return fib(n - 1) + fib(n - 2); }\n```",
    "options": [
      "9",
      "13",
      "15",
      "19"
    ],
    "correctIndex": 2,
    "explanation": "Recurrence C(n) = 1 + C(n-1) + C(n-2) with C(0)=1, C(1)=1: C(2)=3, C(3)=5, C(4)=9, C(5)=1 + 9 + 5 = 15 calls."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "What value does countBits(19) return?\n\n```c\nint countBits(int n) { if (n == 0) return 0; return (n & 1) + countBits(n >> 1); }\n```",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "19 = 10011₂. Recursive shifts process bits 1 + 1 + 0 + 0 + 1 = 3."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "In C, what does fun(3) print?\n\n```c\nvoid fun(int n) {\n  static int d = 1;\n  printf(\"%d \", d);\n  d++;\n  if (n > 1) fun(n - 1);\n  printf(\"%d \", d);\n}\n```",
    "options": [
      "1 2 3 4 4 4",
      "1 2 3 3 2 1",
      "1 2 3 4 3 2",
      "1 1 1 2 2 2"
    ],
    "correctIndex": 0,
    "explanation": "Static variable d retains a single shared instance across all recursive frames! Winding prints 1, 2, 3 (leaving d=4 before unwinding). All 3 unwinding printf statements print the current value d=4 → \"1 2 3 4 4 4\"."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "What does power(2, 5) return?\n\n```c\nint power(int x, int n) {\n  if (n == 0) return 1;\n  int h = power(x, n / 2);\n  return (n % 2 == 0) ? h * h : x * h * h;\n}\n```",
    "options": [
      "16",
      "32",
      "64",
      "10"
    ],
    "correctIndex": 1,
    "explanation": "Binary exponentiation: power(2, 0)=1 → power(2, 1)=2 → power(2, 2)=4 → power(2, 5)=2 × 4 × 4 = 32."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "MEDIUM",
    "statement": "For Tower of Hanoi with n = 4 disks, what is the exact minimum number of disk moves generated by hanoi(4)?",
    "options": [
      "8",
      "15",
      "16",
      "31"
    ],
    "correctIndex": 1,
    "explanation": "Minimum moves T(n) = 2ⁿ - 1. For n = 4: 2⁴ - 1 = 16 - 1 = 15 moves."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "What does bar(3) print?\n\n```c\nvoid bar(int n) { if (n > 0) { bar(n - 1); printf(\"%d \", n); bar(n - 1); } }\n```",
    "options": [
      "1 2 1 3 1 2 1",
      "3 2 1 1 2 3 1",
      "1 2 3 2 1",
      "1 1 2 1 1 2 3"
    ],
    "correctIndex": 0,
    "explanation": "Inorder traversal pattern: bar(1)=\"1\"; bar(2)=bar(1) 2 bar(1)=\"1 2 1\"; bar(3)=\"1 2 1 3 1 2 1\"."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "What does calc(5) return?\n\n```c\nint calc(int n) {\n  if (n <= 1) return n;\n  if (n % 2 == 0) return calc(n / 2);\n  return calc((n - 1) / 2) + calc((n + 1) / 2);\n}\n```",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "calc(1) = 1 and calc(2) = calc(1) = 1. For odd values: calc(3) = calc(1) + calc(2) = 1 + 1 = 2; calc(5) = calc(2) + calc(3) = 1 + 2 = 3."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "What is the maximum call-stack depth (in O notation) of a tail-recursive function WITHOUT tail-call optimization (TCO) summing n elements, vs WITH TCO enabled?",
    "options": [
      "O(1) without TCO, O(N) with TCO",
      "O(N) without TCO, O(1) with TCO",
      "O(N log N) in both cases",
      "O(log N) without TCO, O(N) with TCO"
    ],
    "correctIndex": 1,
    "explanation": "Without TCO, each recursive call allocates a new O(N) total stack chain. When the compiler performs TCO, the tail call reuses the existing stack frame in O(1) stack space."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "What does f(99) return (McCarthy 91 function)?\n\n```c\nint f(int n) { if (n > 100) return n - 10; return f(f(n + 11)); }\n```",
    "options": [
      "89",
      "91",
      "99",
      "101"
    ],
    "correctIndex": 1,
    "explanation": "Trace: f(99) = f(f(110)) = f(100) = f(f(111)) = f(101) = 101 - 10 = 91 (returns 91 for all n <= 101)."
  },
  {
    "topic_id": "recursion-functions",
    "difficulty": "HARD",
    "statement": "What does rec(\"abcd\", 0, 3) output into buf if it swaps characters at l and r and recurses (l+1, r-1)?",
    "options": [
      "abcd",
      "badc",
      "dcba",
      "dbca"
    ],
    "correctIndex": 2,
    "explanation": "Swaps (0,3) → \"dbca\", then (1,2) → \"dcba\", then base case l=2 >= r=1 stops → reversed string \"dcba\"."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "Spot the bug in summing an array arr of length n:\n\n```c\nint sum = 0;\nfor (int i = 0; i <= n; i++) { sum += arr[i]; }\n```",
    "options": [
      "Missing semicolon after sum = 0",
      "Off-by-one loop condition i <= n accesses out-of-bounds arr[n]",
      "sum should be initialized to 1",
      "i should decrement instead of increment"
    ],
    "correctIndex": 1,
    "explanation": "Zero-indexed array valid indices span 0 .. n - 1. Using i <= n triggers an out-of-bounds read at arr[n]."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "Why does this C snippet assign instead of comparing?\n\n```c\nif (status = 200) { printf(\"OK\"); }\n```",
    "options": [
      "Uses single \"=\" assignment instead of \"==\" equality comparison",
      "200 exceeds uint8_t range",
      "printf lacks a return statement",
      "if blocks require else clauses in C"
    ],
    "correctIndex": 0,
    "explanation": "status = 200 overwrites status with 200 and always evaluates truthy (non-zero), printing \"OK\" unconditionally."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "Identify the bug in finding the average of two integers a = 5 and b = 2 in Java/C:\n\n```java\ndouble avg = (a + b) / 2;\n```",
    "options": [
      "Integer division (5 + 2) / 2 truncates to 3 before widening to double 3.0 instead of 3.5",
      "a + b overflows 32-bit int",
      "Parentheses reverse operator precedence",
      "double variables cannot hold decimal values ending in .5"
    ],
    "correctIndex": 0,
    "explanation": "Both numerator (a+b) and denominator (2) are ints, so integer division computes 3 first; divide by 2.0 or cast (double)."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "EASY",
    "statement": "Why does this loop never terminate for unsigned int i?\n\n```c\nfor (unsigned int i = 5; i >= 0; i--) { process(i); }\n```",
    "options": [
      "process(i) throws compile error",
      "Decrementing unsigned int 0 wraps around to UINT_MAX, so i >= 0 is always true",
      "unsigned int cannot start at 5",
      "for loops cannot decrement"
    ],
    "correctIndex": 1,
    "explanation": "Unsigned integers are always >= 0; decrementing past 0 wraps modularly to 4294967295 (infinite loop)."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Spot the memory bug in Binary Search when lo = 1,500,000,000 and hi = 2,000,000,000 on 32-bit signed ints:\n\n```c\nint mid = (lo + hi) / 2;\n```",
    "options": [
      "Division by 2 rounds upward",
      "lo + hi overflows 32-bit signed INT_MAX (~2.14e9), turning mid negative",
      "lo must always equal 0",
      "Binary search requires floats"
    ],
    "correctIndex": 1,
    "explanation": "1.5e9 + 2.0e9 = 3.5e9 > 2,147,483,647 (INT_MAX), causing signed overflow! Fix with lo + (hi - lo) / 2."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "In Java, why might this string equality check fail for dynamically constructed strings?\n\n```java\nif (inputRole == \"ADMIN\") { allow(); }\n```",
    "options": [
      "\"==\" compares String object references rather than character contents; use \"ADMIN\".equals(inputRole)",
      "Java Strings are mutable arrays",
      "inputRole must be uppercase before compile time",
      "\"==\" only works on integers, never objects"
    ],
    "correctIndex": 0,
    "explanation": "String literals live in the string pool, while runtime strings occupy distinct heap objects; .equals() checks value equality safely."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Spot the Python mutable default-argument bug:\n\n```python\ndef add_item(item, bucket=[]):\n    bucket.append(item)\n    return bucket\n```",
    "options": [
      "Lists cannot hold strings in Python",
      "The empty list [] is evaluated ONCE at function definition and shared across subsequent calls omitting bucket",
      "append returns the mutated list directly, causing SyntaxError",
      "Python functions cannot have two parameters"
    ],
    "correctIndex": 1,
    "explanation": "Default mutable arguments persist across calls! Calling add_item(\"a\") then add_item(\"b\") yields [\"a\", \"b\"]. Use bucket=None and initialize inside."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Why does returning a pointer to a local stack variable fail in C?\n\n```c\nint* makeVal() { int x = 42; return &x; }\n```",
    "options": [
      "x is not declared static",
      "x's stack frame is popped on return, leaving a dangling pointer (undefined behavior)",
      "Pointers cannot point to integers",
      "42 exceeds signed char"
    ],
    "correctIndex": 1,
    "explanation": "Local automatic variable x lives on makeVal's stack frame, which is invalidated as soon as makeVal returns (use heap malloc or return by value)."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Identify the bug in checking if a linked-list head has 2 nodes before stepping head->next->next:\n\n```pseudocode\nif (head->next != NULL && head != NULL)\n```",
    "options": [
      "Short-circuit order is backwards: head->next dereferences NULL first if head is NULL",
      "&& operator should be bitwise &",
      "NULL cannot compare against struct pointers",
      "A node cannot hold a next pointer"
    ],
    "correctIndex": 0,
    "explanation": "You must guard head != NULL BEFORE evaluating head->next != NULL to prevent NULL pointer dereference crashes."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "MEDIUM",
    "statement": "Spot the SQL logical bug when finding rows where discount is NOT equal to 10 (table has NULL discounts too):\n\n```sql\nSELECT * FROM orders WHERE discount <> 10;\n```",
    "options": [
      "<> is invalid SQL syntax",
      "Rows where discount IS NULL evaluate to UNKNOWN and are silently excluded unless \"OR discount IS NULL\" is added",
      "WHERE cannot filter numeric columns",
      "SQL ignores <> when table has indexes"
    ],
    "correctIndex": 1,
    "explanation": "Under three-valued SQL logic, NULL <> 10 yields UNKNOWN (treated as false in WHERE), dropping NULL rows unintentionally."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "Spot the JavaScript closure trap inside a loop:\n\n```java\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 10);\n}\n```",
    "options": [
      "Prints 0, 1, 2 asynchronously",
      "var is function-scoped (single shared binding i), so all 3 callbacks print 3 after the loop ends; use let",
      "setTimeout cannot accept arrow functions",
      "Throws ReferenceError immediately"
    ],
    "correctIndex": 1,
    "explanation": "Because var shares one binding across iterations, by the time the 10ms timers run, i === 3, logging 3 three times. Block-scoped let fixes it."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "What logic bug breaks Kadane's maximum-subarray algorithm when ALL array elements are strictly negative (e.g., [-5, -2, -8])?\n\n```c\nint best = 0, cur = 0;\nfor (int x : arr) { cur = max(0, cur + x); best = max(best, cur); }\n```",
    "options": [
      "Returning 0 instead of the largest single negative element -2 because best & cur started at 0 and clamped at 0",
      "max() cannot compare negative numbers",
      "Loop complexity becomes O(N^2)",
      "cur overflows integer limits"
    ],
    "correctIndex": 0,
    "explanation": "Initializing cur = arr[0], best = arr[0] and updating cur = max(x, cur + x) returns -2 cleanly for non-empty subarray definitions."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "Why does modifying an array/list in place while iterating forward by index skip an element?\n\n```javascript\nfor (let i = 0; i < arr.length; i++) { if (arr[i] < 0) arr.splice(i, 1); }\n```",
    "options": [
      "splice() shifts subsequent elements left into index i, and i++ skips checking the shifted element",
      "splice() reverses the array",
      "arr.length caches before the loop starts",
      "JavaScript forbids removing negative numbers"
    ],
    "correctIndex": 0,
    "explanation": "When element at index i is removed, old arr[i+1] shifts down to index i; incrementing i immediately jumps past it to i+1."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "In C++, why should a base class with virtual methods ALWAYS declare a virtual destructor (~Base())?\n\n```cpp\nBase* ptr = new Derived();\ndelete ptr;\n```",
    "options": [
      "Without virtual ~Base(), \"delete ptr\" invokes ONLY Base's destructor, leaking Derived's resources (undefined behavior)",
      "Virtual destructors make objects twice as fast to allocate",
      "C++ forbids deleting Derived pointers directly otherwise",
      "Virtual destructors bypass constructors automatically"
    ],
    "correctIndex": 0,
    "explanation": "Non-virtual destructor uses static binding on Base*, failing to clean up Derived members and risking memory/handle leaks."
  },
  {
    "topic_id": "code-debugging-logic",
    "difficulty": "HARD",
    "statement": "Spot the subtle concurrency bug in checking-then-inserting inside a HashMap across threads:\n\n```java\nif (!map.containsKey(k)) { map.put(k, expensiveCompute(k)); }\n```",
    "options": [
      "Check-then-act is non-atomic: two threads can both observe !containsKey(k), compute twice, and overwrite one another; use computeIfAbsent",
      "containsKey() mutates the map keys automatically",
      "HashMaps reject string keys across multiple threads without crashes",
      "put() returns void instead of boolean"
    ],
    "correctIndex": 0,
    "explanation": "A race window sits between containsKey() and put(); ConcurrentHashMap.computeIfAbsent executes atomically per bucket."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Compare the target reference code with the four options and find the EXACT match:\n\n```text\nTarget: TXN-9084-IND-2026B\n```",
    "options": [
      "TXN-9084-IND-2026B",
      "TXN-9804-IND-2026B",
      "TXN-9084-lND-2026B",
      "TXN-9084-IND-20268"
    ],
    "correctIndex": 0,
    "explanation": "Option B swaps 08→80; Option C replaces uppercase \"I\" with lowercase \"l\" (lND); Option D replaces \"B\" with \"8\". Option A matches identically."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Find the option that EXACTLY matches the target email & roll ID:\n\n```text\nTarget: priya.sharma09@campus-tech.in\n```",
    "options": [
      "priya.sharmaO9@campus-tech.in",
      "priya.sharma09@campus_tech.in",
      "priya.sharma09@campus-tech.in",
      "priya.shrama09@campus-tech.in"
    ],
    "correctIndex": 2,
    "explanation": "Option A uses capital letter O instead of zero; Option B uses underscore instead of hyphen; Option D transposes \"sharma\" to \"shrama\". Only Option C matches."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Given rule: \"Reject if Amount > 50000 OR Country != IN OR KYCPending == true\". Which candidate record is ACCEPTED?",
    "options": [
      "Amount=45000, Country=IN, KYCPending=false",
      "Amount=52000, Country=IN, KYCPending=false",
      "Amount=30000, Country=SG, KYCPending=false",
      "Amount=12000, Country=IN, KYCPending=true"
    ],
    "correctIndex": 0,
    "explanation": "Record A satisfies all three gates: 45000 <= 50000, Country == IN, and KYCPending == false."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Count how many entries in the list below match the pattern [2 uppercase letters][3 digits][1 uppercase letter] EXACTLY:\nAB123Z, A1B23Z, XY009Q, pq456R, MN77A, KL888C",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "Matches: AB123Z (yes), A1B23Z (no: letter-digit-letter), XY009Q (yes), pq456R (no: lowercase), MN77A (no: only 2 digits), KL888C (yes). Total = 3."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Apply the substitution cipher rules to \"PREPUNITE\": Shift vowels forward +1 letter (A→B, E→F, I→J, O→P, U→V), and keep consonants UNCHANGED. What is the resulting string?",
    "options": [
      "PRFPUNJTF",
      "PRFPVNJTF",
      "PRFPUMJTF",
      "QRFPVNJTF"
    ],
    "correctIndex": 1,
    "explanation": "Vowels in PREPUNITE: E→F, U→V, I→J, E→F. Consonants P,R,P,N,T stay unchanged → P-R-F-P-V-N-J-T-F = PRFPVNJTF."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Compare the two JSON config strings and locate the difference:\nConfig 1: {\"port\":8080,\"tls\":true,\"region\":\"ap-south-1\",\"retry\":3}\nConfig 2: {\"port\":8080,\"tls\":true,\"region\":\"ap-south-l\",\"retry\":3}",
    "options": [
      "No difference — both strings are byte-for-byte identical",
      "The port number differs",
      "In Config 2, the region ends with lowercase letter \"l\" instead of digit \"1\"",
      "The retry count differs"
    ],
    "correctIndex": 2,
    "explanation": "In Config 2, \"ap-south-1\" silently changed digit \"1\" to lowercase letter \"l\" (\"ap-south-l\")."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Eligibility rule: Shortlist if (CGPA >= 7.5 AND Backlogs == 0) AND (Branch == \"CSE\" OR Branch == \"IT\" OR InternshipMonths >= 3). Which student is SHORTLISTED?",
    "options": [
      "CGPA=8.2, Backlogs=0, Branch=\"ECE\", InternshipMonths=2",
      "CGPA=7.6, Backlogs=0, Branch=\"MECH\", InternshipMonths=4",
      "CGPA=9.0, Backlogs=1, Branch=\"CSE\", InternshipMonths=6",
      "CGPA=7.4, Backlogs=0, Branch=\"IT\", InternshipMonths=6"
    ],
    "correctIndex": 1,
    "explanation": "Student B meets CGPA 7.6 >= 7.5, Backlogs == 0, AND satisfies InternshipMonths 4 >= 3 inside the second OR clause."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "In these four product serial numbers, ALL follow the rule except ONE anomaly. Identify the anomaly:\nRule: Starts with SKU-, followed by 4 digits whose sum equals 18, ending with -X or -Y.",
    "options": [
      "SKU-4554-X",
      "SKU-9126-Y",
      "SKU-3844-X",
      "SKU-7290-Y"
    ],
    "correctIndex": 2,
    "explanation": "Digit sums: 4+5+5+4=18 ✔, 9+1+2+6=18 ✔, 3+8+4+4=19 ✘ (sum is 19, not 18!), 7+2+9+0=18 ✔. Anomaly is SKU-3844-X."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Compare Target and Received MAC addresses:\n\n```text\nTarget:   00:1B:63:84:45:E6\nReceived: 00:1B:63:48:45:E6\nWhich 1-indexed octet differs?\n```",
    "options": [
      "2nd octet",
      "4th octet",
      "5th octet",
      "6th octet"
    ],
    "correctIndex": 1,
    "explanation": "Counting 1-based octets in 00:1B:63:84:45:E6 vs 00:1B:63:48:45:E6: the 4th octet changes from 84 to 48."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Verify audit rule: Reverse the 5-digit PIN \"47291\", add 1 to each even digit, and subtract 1 from each odd digit. What 5-digit PIN results?",
    "options": [
      "19274",
      "08365",
      "08265",
      "28365"
    ],
    "correctIndex": 1,
    "explanation": "Reverse \"47291\" → \"19274\". Apply per-digit adjustment (even +1, odd -1): 1(odd)→0, 9(odd)→8, 2(even)→3, 7(odd)→6, 4(even)→5 → \"08365\"."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Routing table rules evaluated TOP-TO-BOTTOM (first match wins):\n1. Path starts with /api/v2/admin AND Role == \"ROOT\" -> Allow\n2. Path starts with /api/v2/admin -> Deny\n3. Method == \"GET\" -> Allow\n4. Default -> Deny\nWhat happens to: Method=\"GET\", Path=\"/api/v2/admin/users\", Role=\"EDITOR\"?",
    "options": [
      "Allow (matches Rule 1)",
      "Deny (matches Rule 2 before Rule 3)",
      "Allow (matches Rule 3)",
      "Default Deny (matches Rule 4)"
    ],
    "correctIndex": 1,
    "explanation": "Rule 1 fails because Role != \"ROOT\". Rule 2 matches /api/v2/admin first and immediately returns Deny before Rule 3 is ever checked."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Compare two URLs carefully:\nURL A: https://api-eu-west.prepunite.in/v2/auth/callback?mode=strict&retry=2\nURL B: https://api-eu-west.prepunite.in/v2/auth/calback?mode=strict&retry=2\nIdentify the exact defect in URL B.",
    "options": [
      "Domain TLD changed from .in to .com",
      "Path segment \"callback\" is misspelled as \"calback\" (missing \"l\")",
      "Query parameter retry changed value",
      "Protocol switched from https to http"
    ],
    "correctIndex": 1,
    "explanation": "In URL B, \"callback\" omits one \"l\" (\"calback\"). Every other token is identical."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "How many balanced parentheses pairs match strictly from left to right inside: \"((a+b)*[c-{d/e}])\" AND what type of bracket is missing if we delete the 2nd character from the end?",
    "options": [
      "All brackets currently balance; deleting \"]\" leaves an unclosed \"[\"",
      "Already unbalanced because \"}\" precedes \")\"",
      "All brackets currently balance; deleting \"]\" leaves an unclosed \"(\"",
      "Deleting \")\" at the end leaves an unclosed \"{\""
    ],
    "correctIndex": 0,
    "explanation": "((a+b)*[c-{d/e}]) is completely balanced. The 2nd character from the end is \"]\" (just before final \")\"), so removing \"]\" leaves \"[\" unclosed."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Batch transaction verification: Check 4 records where Fee MUST equal 2% of Amount (rounded to integer):\nR1: Amount=1500, Fee=30\nR2: Amount=2450, Fee=49\nR3: Amount=3200, Fee=62\nR4: Amount=900, Fee=18\nWhich record fails audit?",
    "options": [
      "R1",
      "R2",
      "R3",
      "R4"
    ],
    "correctIndex": 2,
    "explanation": "2% of 1500 = 30 ✔; 2% of 2450 = 49 ✔; 2% of 3200 = 64 (NOT 62!) ✘; 2% of 900 = 18 ✔. Record R3 fails."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Find the sole record violating this naming invariant: \"<3 lowercase letters>-<4 digits with NO repeated digit>-<YES or NO>\"",
    "options": [
      "dev-1928-YES",
      "ops-4057-NO",
      "qa1-3456-YES",
      "sec-8312-NO"
    ],
    "correctIndex": 2,
    "explanation": "Prefix \"qa1\" in Option C contains a digit (\"1\") and only 2 lowercase letters instead of 3 lowercase letters."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "Trace the pseudocode:\n\n```c\nint x = 5, y = 10;\nx = x + y;\ny = x - y;\nx = x - y;\nprint(x, y);\n```",
    "options": [
      "5, 10",
      "10, 5",
      "15, 5",
      "10, 10"
    ],
    "correctIndex": 1,
    "explanation": "In-place arithmetic swap: x becomes 15, y becomes 15-10=5, x becomes 15-5=10 → prints 10, 5."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "What does this pseudocode print?\n\n```c\nint s = 0;\nfor i from 1 to 5:\n  if i % 2 != 0: s = s + i\nprint(s)\n```",
    "options": [
      "6",
      "9",
      "15",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "Adds odd integers in 1..5: 1 + 3 + 5 = 9."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "Trace the loop output:\n\n```c\nint a = 1, n = 4;\nwhile (n > 0) { a = a * 2; n = n - 1; }\nprint(a);\n```",
    "options": [
      "8",
      "16",
      "32",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Loop executes for n = 4, 3, 2, 1 (4 doublings): 1 → 2 → 4 → 8 → 16."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "What is printed?\n\n```c\nint x = 3, y = 4, z = 5;\nif ((x > y) || (y < z && z == 5)) { x = x + z; } else { y = y + z; }\nprint(x, y);\n```",
    "options": [
      "8, 4",
      "3, 9",
      "8, 9",
      "3, 4"
    ],
    "correctIndex": 0,
    "explanation": "(4 < 5 && 5 == 5) is true, so OR condition is true. Then x = 3 + 5 = 8, y stays 4 → prints 8, 4."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace nested loop iterations:\n\n```c\nint count = 0;\nfor i from 1 to 4:\n  for j from 1 to i:\n    count = count + 1\nprint(count)\n```",
    "options": [
      "8",
      "10",
      "12",
      "16"
    ],
    "correctIndex": 1,
    "explanation": "Inner loop executes 1 + 2 + 3 + 4 = 10 times → count = 10."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace integer digit transform:\n\n```c\nint n = 472, res = 0;\nwhile (n > 0) {\n  res = res * 10 + (n % 10);\n  n = n / 10; // integer division\n}\nprint(res);\n```",
    "options": [
      "274",
      "472",
      "13",
      "724"
    ],
    "correctIndex": 0,
    "explanation": "Standard digit reversal: 0→2 → 27 → 274."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Evaluate the sequential in-place loop on arr = [2, 4, 1, 3, 0]:\n\n```pseudocode\nfor i from 0 to 4:\n  arr[i] = arr[arr[i]]\nWhat is arr[2] immediately after iteration i = 2 completes?\n```",
    "options": [
      "1",
      "4",
      "0",
      "2"
    ],
    "correctIndex": 2,
    "explanation": "Tracing sequentially in place: i=0 sets arr[0] = arr[2] = 1 → [1,4,1,3,0]. i=1 sets arr[1] = arr[4] = 0 → [1,0,1,3,0]. i=2 sets arr[2] = arr[arr[2]] = arr[1] = 0 (because arr[1] was updated in step i=1)."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "What does this pseudocode print?\n\n```c\nint a = 12, b = 8;\nwhile (a != b) {\n  if (a > b) a = a - b; else b = b - a;\n}\nprint(a);\n```",
    "options": [
      "2",
      "4",
      "8",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Subtractive GCD: (12, 8) → (4, 8) → (4, 4) → loop ends, prints 4."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace continue and break statements:\n\n```c\nint s = 0;\nfor i from 1 to 6:\n  if i == 3: continue\n  if i == 5: break\n  s = s + i\nprint(s)\n```",
    "options": [
      "7",
      "10",
      "12",
      "18"
    ],
    "correctIndex": 0,
    "explanation": "i=1(s=1), i=2(s=3), i=3(skipped), i=4(s=7), i=5(breaks loop). Output = 7."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace the state variables carefully:\n\n```c\nint p = 2, q = 3, r = 1;\nfor (int k = 1; k <= 3; k++) {\n  r = p + q;\n  p = q;\n  q = r;\n}\nprint(r);\n```",
    "options": [
      "8",
      "13",
      "21",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "k=1: r=5, p=3, q=5; k=2: r=8, p=5, q=8; k=3: r=13, p=8, q=13. Prints r = 13."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "What does this function output for x = 4?\n\n```c\nint calc(int x) {\n  int ans = 0;\n  for (int i = 1; i <= x; i++)\n    for (int j = i; j <= x; j++)\n      if ((i + j) % 2 == 0) ans++;\n  return ans;\n}\n```",
    "options": [
      "4",
      "5",
      "6",
      "8"
    ],
    "correctIndex": 2,
    "explanation": "Pairs (i <= j) in 1..4 with even sum (i+j): (1,1), (1,3), (2,2), (2,4), (3,3), (4,4) → 6 pairs."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace bitwise XOR & shift loop:\n\n```c\nint a = 15, b = 3, ans = 0;\nwhile (b > 0) {\n  if (b & 1) ans ^= a;\n  a <<= 1;\n  b >>= 1;\n}\nprint(ans);\n```",
    "options": [
      "45",
      "17",
      "35",
      "15"
    ],
    "correctIndex": 1,
    "explanation": "Iteration 1 (b=3=11₂): bit 0 is 1 → ans = 0 ^ 15 = 15; a = 30 (11110₂), b = 1. Iteration 2 (b=1): bit 0 is 1 → ans = 15 ^ 30 = 01111₂ ^ 11110₂ = 10001₂ = 17."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "What is printed?\n\n```c\nint x = 10;\nfor (int i = 0; i < 3; i++) {\n  switch (x % 3) {\n    case 0: x += 4; break;\n    case 1: x += 2;\n    case 2: x += 1;\n  }\n}\nprint(x);\n```",
    "options": [
      "19",
      "20",
      "21",
      "17"
    ],
    "correctIndex": 0,
    "explanation": "Note missing break in case 1 (falls through to case 2)! i=0: 10%3=1 → x+=2 (12), falls into case 2 → x+=1 (13). i=1: 13%3=1 → +2 (15) +1 (16). i=2: 16%3=1 → +2 (18) +1 (19). Output = 19!"
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace the two-pointer convergence count on arr = [1, 3, 5, 7, 9], target = 10:\n\n```c\nint l = 0, r = 4, hits = 0;\nwhile (l < r) {\n  int s = arr[l] + arr[r];\n  if (s == target) { hits++; l++; r--; }\n  else if (s < target) l++;\n  else r--;\n}\nprint(hits);\n```",
    "options": [
      "1",
      "2",
      "3",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "l=0,r=4: 1+9=10 → hits=1, l=1,r=3. l=1,r=3: 3+7=10 → hits=2, l=2,r=2 → loop terminates (l < r false). Prints 2."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "What value does f(6) return?\n\n```c\nint f(int n) {\n  int dp[7]; dp[0] = 1; dp[1] = 1;\n  for (int i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];\n  return dp[n];\n}\n```",
    "options": [
      "8",
      "13",
      "21",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "dp[0]=1, dp[1]=1, dp[2]=2, dp[3]=3, dp[4]=5, dp[5]=8, dp[6]=13."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "Which OSI layer handles logical IP addressing and packet routing across different networks?",
    "options": [
      "Physical Layer (Layer 1)",
      "Data Link Layer (Layer 2)",
      "Network Layer (Layer 3)",
      "Transport Layer (Layer 4)"
    ],
    "correctIndex": 2,
    "explanation": "Layer 3 (Network Layer) encapsulates packets with source/destination IP addresses and determines routes across interconnected networks."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "In cloud computing, which service model provides virtualized servers, storage, and networking while leaving OS patching and runtime setup to the customer?",
    "options": [
      "SaaS (Software as a Service)",
      "PaaS (Platform as a Service)",
      "IaaS (Infrastructure as a Service)",
      "FaaS (Function as a Service)"
    ],
    "correctIndex": 2,
    "explanation": "IaaS (e.g., AWS EC2, Azure VMs) gives raw infrastructure control (OS, runtime, apps managed by customer)."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "Which standard network port is used by HTTPS traffic over TLS?",
    "options": [
      "22",
      "53",
      "80",
      "443"
    ],
    "correctIndex": 3,
    "explanation": "HTTPS runs on port 443 (HTTP uses 80, DNS uses 53, SSH uses 22)."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "Which protocol translates human-readable domain names like api.prepunite.in into IP addresses?",
    "options": [
      "ARP",
      "DNS",
      "ICMP",
      "DHCP"
    ],
    "correctIndex": 1,
    "explanation": "Domain Name System (DNS) resolves hostnames to IPv4/IPv6 addresses (ARP maps IP→MAC; DHCP assigns IPs dynamically)."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "How many usable host IPv4 addresses exist inside a /26 CIDR subnet mask (255.255.255.192)?",
    "options": [
      "30",
      "62",
      "64",
      "126"
    ],
    "correctIndex": 1,
    "explanation": "32 - 26 = 6 host bits → 2⁶ = 64 total addresses. Subtracting network and broadcast addresses yields 64 - 2 = 62 usable hosts."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "Which HTTP status code specifically indicates the client failed authentication (missing or invalid credentials)?",
    "options": [
      "400 Bad Request",
      "401 Unauthorized",
      "403 Forbidden",
      "404 Not Found"
    ],
    "correctIndex": 1,
    "explanation": "401 Unauthorized signals invalid/missing authentication; 403 Forbidden means authenticated identity lacks permission."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "What is the primary operational difference between TCP and UDP at the Transport Layer?",
    "options": [
      "UDP establishes a 3-way handshake whereas TCP is connectionless",
      "TCP guarantees reliable ordered delivery with congestion control; UDP is connectionless low-overhead best-effort delivery",
      "TCP runs at Layer 2 whereas UDP runs at Layer 7",
      "UDP encrypts payloads automatically whereas TCP cannot support TLS"
    ],
    "correctIndex": 1,
    "explanation": "TCP enforces SYN/SYN-ACK/ACK handshake, ordering, ACKs, and retransmission; UDP skips connection state for lower latency in streaming/DNS/gaming."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "What does CORS (Cross-Origin Resource Sharing) enforce in web browsers?",
    "options": [
      "Automatic database table encryption",
      "Server-specified HTTP headers controlling which external origins may read responses via browser JS",
      "Client-side password hashing",
      "Compression of static PNG images"
    ],
    "correctIndex": 1,
    "explanation": "CORS governs how servers opt-in via Access-Control-Allow-Origin headers to permit cross-origin browser requests."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "In public cloud architectures, what is the role of a Content Delivery Network (CDN)?",
    "options": [
      "Encrypts SQL database columns",
      "Caches static assets and edge responses geographically closer to end users to slash latency",
      "Compiles Java bytecode on client devices",
      "Replaces primary keys with foreign keys"
    ],
    "correctIndex": 1,
    "explanation": "CDNs serve cached content from nearby Edge Points of Presence (PoPs), minimizing round-trip latency and origin load."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "Which cybersecurity attack tricks an authenticated user's browser into silently submitting an unintended state-changing request to a trusted site using stored session cookies?",
    "options": [
      "SQL Injection",
      "CSRF (Cross-Site Request Forgery)",
      "DNS Cache Poisoning",
      "ARP Spoofing"
    ],
    "correctIndex": 1,
    "explanation": "CSRF exploits ambient browser cookies sent cross-site unless mitigated by SameSite cookies and CSRF anti-forgery tokens."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "During the TLS 1.3 / HTTPS handshake, which cryptographic mechanism securely establishes a shared symmetric session key over an insecure network?",
    "options": [
      "Ephemeral Diffie-Hellman (ECDHE) key exchange authenticated by server certificate signature",
      "Sending the symmetric AES key in plain HTTP headers before TLS starts",
      "Hashing the URL path with MD5",
      "Hardcoding the same private key inside every browser client"
    ],
    "correctIndex": 0,
    "explanation": "ECDHE provides Forward Secrecy by deriving a fresh ephemeral symmetric key verified by the server's asymmetric CA-signed certificate."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "In cloud load balancing, what separates a Layer 4 Network Load Balancer (NLB) from a Layer 7 Application Load Balancer (ALB)?",
    "options": [
      "NLB inspects HTTP URL paths, cookies, and headers; ALB routes purely by IP/port",
      "NLB forwards TCP/UDP streams by IP and port with ultra-low latency; ALB inspects HTTP headers, URL paths, and hosts",
      "NLB supports HTTPS termination only on port 21",
      "ALB cannot distribute traffic across Availability Zones"
    ],
    "correctIndex": 1,
    "explanation": "L4 load balancers route fast packet flows at TCP/UDP; L7 load balancers parse HTTP semantics (paths like /api vs /static, host headers, cookies)."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "Why do VPC private subnets in cloud environments attach a NAT Gateway in a public subnet?",
    "options": [
      "To allow inbound public SSH logins directly from any external internet IP",
      "To let private-subnet instances initiate outbound internet requests (e.g., OS security patches) without exposing inbound public IPs",
      "To store object backups faster than S3",
      "To convert IPv6 packets into Ethernet MAC frames only"
    ],
    "correctIndex": 1,
    "explanation": "NAT Gateway enables outbound internet connectivity for private instances while blocking unsolicited inbound internet traffic."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "In distributed systems, what does the CAP Theorem prove when a Network Partition (P) occurs?",
    "options": [
      "A system can simultaneously guarantee 100% Linearizable Consistency (C) and 100% Availability (A) on all nodes",
      "A distributed datastore must choose between preserving strong Consistency (rejecting stale writes/reads) or maintaining Availability (serving potentially stale data)",
      "Network partitions automatically upgrade databases from SQL to NoSQL",
      "Replication factor must equal zero during partitions"
    ],
    "correctIndex": 1,
    "explanation": "When nodes cannot communicate across a partition (P), the cluster must trade off Consistency (CP) against Availability (AP)."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "Which attack specifically targets dynamic SQL queries constructed by unsafe string concatenation rather than prepared statements?",
    "options": [
      "Clickjacking",
      "SQL Injection (SQLi)",
      "BGP Hijacking",
      "SYN Flood"
    ],
    "correctIndex": 1,
    "explanation": "SQL Injection alters query AST structure via untrusted input unless parameterized queries bind inputs strictly as scalar data."
  }
];
