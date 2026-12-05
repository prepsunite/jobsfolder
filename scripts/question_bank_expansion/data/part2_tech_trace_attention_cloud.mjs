export const SLOT_START_BY_TOPIC = {
  "pseudocode-tracing": 16,
  "attention-to-detail": 16,
  "cloud-networking-basics": 16
};

export const QUESTIONS = [
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "Trace the short-circuit evaluation and increment operators:\n\n```c\nint a = 0, b = 5;\nif (a++ > 0 && ++b > 5) {\n  a += 10;\n}\nprint(a, b);\n```",
    "options": [
      "0 5",
      "1 5",
      "1 6",
      "11 6"
    ],
    "correctIndex": 1,
    "explanation": "In (a++ > 0), post-increment uses the current value a = 0 for the comparison (0 > 0 is false), then increments a to 1. Because && short-circuits on false, ++b > 5 is never evaluated, so b remains 5 and the if-body is skipped. Output: 1 5."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "What does this switch block print?\n\n```c\nint k = 2, res = 1;\nswitch (k) {\n  case 1: res += 3;\n  case 2: res *= 4;\n  case 3: res += 5; break;\n  default: res += 10;\n}\nprint(res);\n```",
    "options": [
      "4",
      "9",
      "19",
      "11"
    ],
    "correctIndex": 1,
    "explanation": "k = 2 jumps to case 2, setting res = 1 * 4 = 4. Because case 2 has no break, execution falls through into case 3, adding 5 (res = 9), then hits break and exits before default. Output: 9."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "Trace the nested loop with break:\n\n```c\nint total = 0;\nfor (int i = 1; i <= 4; i++) {\n  for (int j = 1; j <= 4; j++) {\n    if (j == i) break;\n    total += j;\n  }\n}\nprint(total);\n```",
    "options": [
      "6",
      "10",
      "14",
      "20"
    ],
    "correctIndex": 1,
    "explanation": "For i = 1, j = 1 breaks immediately (+0). For i = 2, j = 1 adds 1 then j = 2 breaks (+1). For i = 3, j = 1, 2 add 1 + 2 = 3. For i = 4, j = 1, 2, 3 add 1 + 2 + 3 = 6. Total = 0 + 1 + 3 + 6 = 10."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "Evaluate the bitwise expression:\n\n```c\nint a = 6, b = 3, c = 5;\nint r = (a & b) | (c ^ b);\nprint(r);\n```",
    "options": [
      "2",
      "4",
      "6",
      "7"
    ],
    "correctIndex": 2,
    "explanation": "In binary: a = 110, b = 011, c = 101. (a & b) = 110 & 011 = 010 (2). (c ^ b) = 101 ^ 011 = 110 (6). Finally, 010 | 110 = 110, which is 6 in decimal."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "Trace the circular index traversal:\n\n```c\nint arr[] = {10, 20, 30, 40, 50};\nint idx = 1, sum = 0;\nfor (int k = 0; k < 4; k++) {\n  sum += arr[idx];\n  idx = (idx + 2) % 5;\n}\nprint(sum);\n```",
    "options": [
      "80",
      "90",
      "100",
      "120"
    ],
    "correctIndex": 2,
    "explanation": "k=0: idx=1 -> sum=20, next idx=(1+2)%5=3. k=1: idx=3 -> sum=20+40=60, next idx=0. k=2: idx=0 -> sum=60+10=70, next idx=2. k=3: idx=2 -> sum=70+30=100. Output: 100."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "Trace pass-by-value parameters:\n\n```c\nvoid update(int x, int y) {\n  x = x + 5;\n  y = y * 2;\n}\nint main() {\n  int a = 4, b = 7;\n  update(a, b);\n  print(a + b);\n}\n```",
    "options": [
      "11",
      "16",
      "23",
      "28"
    ],
    "correctIndex": 0,
    "explanation": "Both x and y are passed by value, so update() modifies local copies only. Variables a and b in main() remain 4 and 7, giving a + b = 11."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "Trace continue inside a nested loop:\n\n```c\nint s = 0;\nfor (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= 3; j++) {\n    if (i == j) continue;\n    s += i * j;\n  }\n}\nprint(s);\n```",
    "options": [
      "14",
      "22",
      "26",
      "36"
    ],
    "correctIndex": 1,
    "explanation": "The sum of all i*j for i, j in 1..3 is (1+2+3)*(1+2+3) = 36. Skipping the diagonal terms where i == j removes 1*1 + 2*2 + 3*3 = 1 + 4 + 9 = 14. Remaining sum = 36 - 14 = 22."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "What does this pseudocode print?\n\n```c\nint p = 2, q = 3;\nif (p == 2 || ++q > 3) {\n  p += q;\n}\nprint(p, q);\n```",
    "options": [
      "5 3",
      "6 4",
      "5 4",
      "2 3"
    ],
    "correctIndex": 0,
    "explanation": "Since p == 2 is true, the logical OR (||) short-circuits immediately without evaluating ++q > 3. Thus q stays 3, the if-block executes p += q (p = 2 + 3 = 5), and it prints 5 3."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "What value does f(384) return?\n\n```c\nint f(int n) {\n  if (n < 10) return n;\n  return (n % 10) + f(n / 10); // integer division\n}\n```",
    "options": [
      "12",
      "15",
      "18",
      "24"
    ],
    "correctIndex": 1,
    "explanation": "f(384) = (384 % 10) + f(38) = 4 + (8 + f(3)) = 4 + 8 + 3 = 15. The recursive function computes the sum of digits of n."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "EASY",
    "statement": "Trace the in-place two-pointer reversal:\n\n```c\nint arr[] = {5, 1, 8, 3, 2};\nint l = 0, r = 4;\nwhile (l < r) {\n  int t = arr[l]; arr[l] = arr[r]; arr[r] = t;\n  l++; r--;\n}\nprint(arr[1], arr[3]);\n```",
    "options": [
      "1 3",
      "8 1",
      "3 8",
      "3 1"
    ],
    "correctIndex": 3,
    "explanation": "Iteration 1 swaps index 0 and 4: [2, 1, 8, 3, 5]. Iteration 2 swaps index 1 and 3: [2, 3, 8, 1, 5]. Now l = 2, r = 2 terminates the loop. Thus arr[1] = 3 and arr[3] = 1."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace mixed pass-by-value and pass-by-reference calls:\n\n```c\nvoid mix(int a, int &b) { // a by value, b by reference\n  a = a + b;\n  b = b * 2;\n  a = a - 1;\n}\nint main() {\n  int x = 5, y = 4;\n  mix(x, y);\n  mix(y, x);\n  print(x, y);\n}\n```",
    "options": [
      "5 8",
      "8 10",
      "12 8",
      "10 8"
    ],
    "correctIndex": 3,
    "explanation": "Call 1 mix(x=5, &y=4): local a changes (5->9->8) without affecting x; reference b doubles y to 8. Now x=5, y=8. Call 2 mix(y=8, &x=5): local a changes without affecting y; reference b doubles x to 10. Final x = 10, y = 8."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace the fixed-size sliding window maximum sum:\n\n```c\nint a[] = {2, -3, 4, 5, -1, 6, -2};\nint w = a[0] + a[1] + a[2];\nint best = w;\nfor (int i = 3; i < 7; i++) {\n  w = w + a[i] - a[i - 3];\n  if (w > best) best = w;\n}\nprint(best);\n```",
    "options": [
      "8",
      "9",
      "10",
      "12"
    ],
    "correctIndex": 2,
    "explanation": "Initial window [2,-3,4] = 3 (best=3). i=3: 3+5-2 = 6 (best=6). i=4: 6+(-1)-(-3) = 8 (best=8). i=5: 8+6-4 = 10 (best=10). i=6: 10+(-2)-5 = 3 (best=10). Maximum window sum is 10."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace bitwise operations and short-circuit side effects:\n\n```cpp\nint a = 4, b = 7, c = 2;\nint res = (a ^ b) + (a & c) * 3;\nif (res > 10 || (b - a == 3 && c++ == 2)) {\n  res += c;\n}\nprint(res, c);\n```",
    "options": [
      "3 2",
      "5 3",
      "9 3",
      "6 3"
    ],
    "correctIndex": 3,
    "explanation": "a=100, b=111, c=010 in binary. a^b = 011 (3), a&c = 000 (0), so res = 3 + 0*3 = 3. In the if condition, res > 10 is false, so RHS of || runs: b-a == 3 is true, and c++ == 2 checks 2 == 2 (true) then increments c to 3. Inside if, res += c makes res = 3 + 3 = 6. Output: 6 3."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace the modular exponentiation loop:\n\n```c\nint base = 3, exp = 5, mod = 7, res = 1;\nwhile (exp > 0) {\n  if (exp % 2 == 1) res = (res * base) % mod;\n  base = (base * base) % mod;\n  exp = exp / 2; // integer division\n}\nprint(res);\n```",
    "options": [
      "2",
      "3",
      "5",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "exp=5 (odd): res=(1*3)%7=3, base=(3*3)%7=2, exp=2. exp=2 (even): res stays 3, base=(2*2)%7=4, exp=1. exp=1 (odd): res=(3*4)%7=5, base=2, exp=0. Loop ends and prints 5 (matching 3^5 mod 7 = 243 mod 7 = 5)."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace the prefix-maximum deficit accumulation:\n\n```c\nint arr[] = {3, 1, 5, 2, 6, 4};\nint m = arr[0], ans = 0;\nfor (int i = 1; i < 6; i++) {\n  if (arr[i] < m) ans += (m - arr[i]);\n  else m = arr[i];\n}\nprint(ans);\n```",
    "options": [
      "5",
      "6",
      "7",
      "9"
    ],
    "correctIndex": 2,
    "explanation": "Start m=3, ans=0. i=1 (1<3): ans+=2 (2). i=2 (5>=3): m=5. i=3 (2<5): ans+=3 (5). i=4 (6>=5): m=6. i=5 (4<6): ans+=2 (7). Final ans = 7."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "What does this while-switch combination print? (Note: continue applies to the enclosing while loop.)\n\n```c\nint i = 0, sum = 0;\nwhile (i < 5) {\n  i++;\n  switch (i % 3) {\n    case 0: continue;\n    case 1: sum += i;\n    case 2: sum += 2; break;\n  }\n  sum += 1;\n}\nprint(sum);\n```",
    "options": [
      "17",
      "18",
      "20",
      "21"
    ],
    "correctIndex": 0,
    "explanation": "i=1 (1%3=1): case 1 adds 1, falls through to case 2 adding 2, breaks switch, then sum+=1 -> sum=4. i=2 (2%3=2): case 2 adds 2, breaks, sum+=1 -> sum=7. i=3 (3%3=0): continue skips sum+=1 -> sum=7. i=4 (4%3=1): +4+2+1=7 -> sum=14. i=5 (5%3=2): +2+1=3 -> sum=17."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace the in-place even/odd partition pass:\n\n```c\nint a[] = {3, 8, 5, 2, 7, 4};\nint p = 0;\nfor (int i = 0; i < 6; i++) {\n  if (a[i] % 2 == 0) {\n    int t = a[p]; a[p] = a[i]; a[i] = t;\n    p++;\n  }\n}\nprint(p, a[2], a[5]);\n```",
    "options": [
      "3 4 5",
      "3 5 4",
      "2 4 5",
      "3 4 7"
    ],
    "correctIndex": 0,
    "explanation": "i=0 (3 odd): unchanged. i=1 (8 even): swap(0,1) -> [8,3,5,2,7,4], p=1. i=2 (5 odd): unchanged. i=3 (2 even): swap(1,3) -> [8,2,5,3,7,4], p=2. i=4 (7 odd): unchanged. i=5 (4 even): swap(2,5) -> [8,2,4,3,7,5], p=3. Thus p=3, a[2]=4, a[5]=5."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "What value does g(4) return?\n\n```c\nint g(int n) {\n  if (n <= 1) return 1;\n  return g(n - 1) + g(n - 2) + 1;\n}\n```",
    "options": [
      "5",
      "7",
      "9",
      "11"
    ],
    "correctIndex": 2,
    "explanation": "Base cases: g(0) = 1, g(1) = 1. Then g(2) = g(1)+g(0)+1 = 3; g(3) = g(2)+g(1)+1 = 3+1+1 = 5; g(4) = g(3)+g(2)+1 = 5+3+1 = 9."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace the while loop with continue:\n\n```c\nint i = 0, x = 1;\nwhile (i < 6) {\n  i++;\n  if (i % 2 == 0) {\n    x += i;\n    continue;\n  }\n  x *= 2;\n}\nprint(x);\n```",
    "options": [
      "24",
      "28",
      "30",
      "36"
    ],
    "correctIndex": 2,
    "explanation": "i=1 (odd): x = 1*2 = 2. i=2 (even): x = 2+2 = 4 (continue skips *=2). i=3 (odd): x = 4*2 = 8. i=4 (even): x = 8+4 = 12. i=5 (odd): x = 12*2 = 24. i=6 (even): x = 24+6 = 30. Prints 30."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace one pass of adjacent comparisons:\n\n```c\nint a[] = {5, 1, 4, 2, 8};\nint swaps = 0;\nfor (int i = 0; i < 4; i++) {\n  if (a[i] > a[i + 1]) {\n    int t = a[i]; a[i] = a[i + 1]; a[i + 1] = t;\n    swaps++;\n  }\n}\nprint(swaps, a[2], a[3]);\n```",
    "options": [
      "3 2 5",
      "3 4 5",
      "4 2 5",
      "2 4 2"
    ],
    "correctIndex": 0,
    "explanation": "i=0: 5>1 swaps -> [1,5,4,2,8], swaps=1. i=1: 5>4 swaps -> [1,4,5,2,8], swaps=2. i=2: 5>2 swaps -> [1,4,2,5,8], swaps=3. i=3: 5>8 is false. Final array [1,4,2,5,8], so swaps=3, a[2]=2, a[3]=5."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "How many iterations does this bitwise loop execute?\n\n```cpp\nint n = 45, c = 0;\nwhile (n > 0) {\n  n = n & (n - 1);\n  c++;\n}\nprint(c);\n```",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctIndex": 1,
    "explanation": "n & (n - 1) clears the lowest set bit of n on each iteration (Brian Kernighan algorithm). 45 in binary is 101101, which has 4 set bits (45 -> 44 -> 40 -> 32 -> 0). Therefore c = 4."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace the modular pointer jump loop:\n\n```c\nint a[] = {2, 4, 1, 3};\nint pos = 0;\nfor (int step = 0; step < 5; step++) {\n  pos = (pos + a[pos]) % 4;\n}\nprint(pos, a[pos]);\n```",
    "options": [
      "2 1",
      "3 3",
      "0 2",
      "1 4"
    ],
    "correctIndex": 0,
    "explanation": "step=0: pos=(0+2)%4=2. step=1: pos=(2+1)%4=3. step=2: pos=(3+3)%4=2. step=3: pos=(2+1)%4=3. step=4: pos=(3+3)%4=2. At pos=2, a[2]=1, so output is 2 1."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace the variable-size sliding window:\n\n```c\nint a[] = {2, 1, 5, 1, 3, 2};\nint l = 0, sum = 0, maxLen = 0, K = 7;\nfor (int r = 0; r < 6; r++) {\n  sum += a[r];\n  while (sum > K) {\n    sum -= a[l];\n    l++;\n  }\n  if (r - l + 1 > maxLen) maxLen = r - l + 1;\n}\nprint(maxLen);\n```",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "r=0: [2], len=1. r=1: [2,1], sum=3, len=2. r=2: sum=8>7 -> shrink l=1 -> [1,5], sum=6, len=2. r=3: [1,5,1], sum=7, len=3 (maxLen=3). r=4: sum=10>7 -> shrink l=2 (sum=9) -> l=3 ([1,3], sum=4, len=2). r=5: [1,3,2], sum=6, len=3. maxLen = 3."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Given global cnt = 0, what does calling fun(5) print?\n\n```c\nint cnt = 0;\nint fun(int n) {\n  cnt++;\n  if (n <= 1) return n;\n  return fun(n - 1) + fun(n / 2); // integer division\n}\nint v = fun(5);\nprint(v, cnt);\n```",
    "options": [
      "5 9",
      "7 11",
      "8 13",
      "7 13"
    ],
    "correctIndex": 3,
    "explanation": "fun(1)=1 (1 call). fun(2)=fun(1)+fun(1)=2 (3 calls). fun(3)=fun(2)+fun(1)=3 (1+3+1=5 calls). fun(4)=fun(3)+fun(2)=3+2=5 (1+5+3=9 calls). fun(5)=fun(4)+fun(2)=5+2=7 (1+9+3=13 calls). Output: 7 13."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace the nested digit-reduction loop:\n\n```c\nint n = 9875;\nwhile (n >= 10) {\n  int s = 0;\n  while (n > 0) {\n    s += n % 10;\n    n /= 10; // integer division\n  }\n  n = s;\n}\nprint(n);\n```",
    "options": [
      "1",
      "2",
      "5",
      "9"
    ],
    "correctIndex": 1,
    "explanation": "Pass 1: 9 + 8 + 7 + 5 = 29 (>= 10). Pass 2: 2 + 9 = 11 (>= 10). Pass 3: 1 + 1 = 2 (< 10). Loop terminates and prints 2."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "MEDIUM",
    "statement": "Trace the XOR reference-swap calls carefully:\n\n```cpp\nvoid swapRef(int &x, int &y) {\n  x = x ^ y;\n  y = x ^ y;\n  x = x ^ y;\n}\nint a[] = {10, 20, 30, 40};\nswapRef(a[1], a[3]);\nswapRef(a[2], a[2]);\nprint(a[1], a[2], a[3]);\n```",
    "options": [
      "40 30 20",
      "20 0 40",
      "40 30 40",
      "40 0 20"
    ],
    "correctIndex": 3,
    "explanation": "swapRef(a[1], a[3]) swaps 20 and 40 cleanly (a[1]=40, a[3]=20). However, swapRef(a[2], a[2]) passes the same memory address for both references x and y, so x = x ^ y sets a[2] = 30 ^ 30 = 0, and subsequent XORs keep it 0. Output: 40 0 20."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace the in-place sorted array deduplication:\n\n```c\nint a[] = {1, 1, 2, 2, 2, 3, 4, 4};\nint k = 1;\nfor (int i = 1; i < 8; i++) {\n  if (a[i] != a[k - 1]) {\n    a[k] = a[i];\n    k++;\n  }\n}\nprint(k, a[2], a[3]);\n```",
    "options": [
      "4 2 3",
      "5 3 4",
      "4 3 2",
      "4 3 4"
    ],
    "correctIndex": 3,
    "explanation": "k tracks the write position after unique elements. i=1 (1==1 skip); i=2 (2!=1 -> a[1]=2, k=2); i=3,4 (2==2 skip); i=5 (3!=2 -> a[2]=3, k=3); i=6 (4!=3 -> a[3]=4, k=4); i=7 (4==4 skip). Result: k=4, a[2]=3, a[3]=4."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace the nested loop with outer continue and inner break/continue:\n\n```c\nint ans = 0;\nfor (int i = 1; i <= 5; i++) {\n  if (i == 4) continue;\n  for (int j = 5; j >= 1; j--) {\n    if (i + j == 6) break;\n    if ((i * j) % 2 == 0) continue;\n    ans += i + j;\n  }\n}\nprint(ans);\n```",
    "options": [
      "18",
      "24",
      "26",
      "34"
    ],
    "correctIndex": 2,
    "explanation": "i=1: j=5 breaks (1+5=6). i=2: j=5 (2*5 even, skip), j=4 breaks. i=3: j=5 (15 odd -> ans+=8), j=4 (12 even, skip), j=3 breaks. i=4: outer continue. i=5: j=5 (25 odd -> ans+=10 -> 18), j=4 (even), j=3 (15 odd -> ans+=8 -> 26), j=2 (even), j=1 breaks. Final ans = 26."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace global shadowing alongside reference and value parameters:\n\n```c\nint g = 3;\nint calc(int &a, int b) { // a by reference, b by value\n  int g = 2;\n  a += g;\n  b += a;\n  return a + b + g;\n}\nint main() {\n  int x = 4;\n  int y = calc(x, g);\n  print(x, g, y);\n}\n```",
    "options": [
      "6 3 17",
      "6 2 17",
      "4 3 15",
      "6 3 18"
    ],
    "correctIndex": 0,
    "explanation": "Inside calc, a aliases x (4) and b receives value 3 (global g). Local int g = 2 shadows global g without modifying it. a += 2 updates x to 6; b += 6 sets local b to 9; return value y = 6 + 9 + 2 = 17. Global g remains 3. Output: 6 3 17."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace Kadane-style subarray state tracking:\n\n```c\nint a[] = {-2, 5, -3, 4, -6, 3, 2, -1};\nint cur = 0, best = 0;\nfor (int i = 0; i < 8; i++) {\n  cur = cur + a[i];\n  if (cur < 0) cur = 0;\n  if (cur > best) best = cur;\n}\nprint(cur, best);\n```",
    "options": [
      "4 6",
      "5 6",
      "4 5",
      "0 6"
    ],
    "correctIndex": 0,
    "explanation": "i=0(-2): cur=0, best=0. i=1(5): cur=5, best=5. i=2(-3): cur=2, best=5. i=3(4): cur=6, best=6. i=4(-6): cur=0, best=6. i=5(3): cur=3, best=6. i=6(2): cur=5, best=6. i=7(-1): cur=4, best=6. Output: 4 6."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace the 3-way Dutch National Flag partition:\n\n```c\nint a[] = {1, 2, 0, 2, 1, 0};\nint low = 0, mid = 0, high = 5;\nwhile (mid <= high) {\n  if (a[mid] == 0) { swap(a[low], a[mid]); low++; mid++; }\n  else if (a[mid] == 1) { mid++; }\n  else { swap(a[mid], a[high]); high--; }\n}\nprint(low, high, a[2]);\n```",
    "options": [
      "2 3 1",
      "2 4 1",
      "1 3 0",
      "2 2 1"
    ],
    "correctIndex": 0,
    "explanation": "mid=0(1)->mid=1. mid=1(2)->swap(1,5)=[1,0,0,2,1,2], high=4. mid=1(0)->swap(0,1)=[0,1,0,2,1,2], low=1, mid=2. mid=2(0)->swap(1,2)=[0,0,1,2,1,2], low=2, mid=3. mid=3(2)->swap(3,4)=[0,0,1,1,2,2], high=3. mid=3(1)->mid=4 (>high, stops). Final: low=2, high=3, a[2]=1."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace the recursive accumulator passed by reference:\n\n```c\nvoid rec(int n, int &acc) {\n  if (n <= 0) return;\n  rec(n - 2, acc);\n  acc = acc * 10 + n;\n  rec(n - 1, acc);\n}\nint acc = 0;\nrec(3, acc);\nprint(acc);\n```",
    "options": [
      "132",
      "1231",
      "3121",
      "1321"
    ],
    "correctIndex": 3,
    "explanation": "rec(3) calls rec(1): rec(-1) returns, acc=0*10+1=1, rec(0) returns. Back in rec(3), acc=1*10+3=13, then rec(2) runs: rec(0) returns, acc=13*10+2=132, then rec(1) runs: acc=132*10+1=1321. Output: 1321."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace the two-pointer pair-difference search:\n\n```c\nint a[] = {1, 4, 6, 8, 11};\nint i = 0, j = 1, count = 0;\nwhile (j < 5) {\n  int diff = a[j] - a[i];\n  if (diff == 5) { count++; i++; j++; }\n  else if (diff < 5) j++;\n  else { i++; if (i == j) j++; }\n}\nprint(count, i, j);\n```",
    "options": [
      "1 2 5",
      "2 2 5",
      "3 3 5",
      "2 3 5"
    ],
    "correctIndex": 3,
    "explanation": "(i=0,j=1): 4-1=3<5 -> j=2. (0,2): 6-1=5 -> count=1, i=1, j=3. (1,3): 8-4=4<5 -> j=4. (1,4): 11-4=7>5 -> i=2. (2,4): 11-6=5 -> count=2, i=3, j=5 (loop exits). Output: 2 3 5."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace the rolling bitwise-shift hash loop:\n\n```c\nint a[] = {3, 5, 2, 7};\nint h = 1;\nfor (int i = 0; i < 4; i++) {\n  h = ((h << 2) ^ a[i]) % 13;\n}\nprint(h);\n```",
    "options": [
      "2",
      "4",
      "7",
      "11"
    ],
    "correctIndex": 1,
    "explanation": "i=0: ((1<<2)^3)%13 = (4^3)%13 = 7. i=1: ((7<<2)^5)%13 = (28^5)%13 = 25%13 = 12. i=2: ((12<<2)^2)%13 = (48^2)%13 = 50%13 = 11. i=3: ((11<<2)^7)%13 = (44^7)%13 = 43%13 = 4. Prints 4."
  },
  {
    "topic_id": "pseudocode-tracing",
    "difficulty": "HARD",
    "statement": "Trace the array-driven state machine (note: continue inside switch skips to the next for-iteration):\n\n```c\nint a[] = {2, 3, 1, 4, 2};\nint s = 1;\nfor (int i = 0; i < 5; i++) {\n  switch (a[i]) {\n    case 1: s += 5; continue;\n    case 2: s *= 2;\n    case 3: s -= 1; break;\n    default: s = s % 7 + 3;\n  }\n  s += i;\n}\nprint(s);\n```",
    "options": [
      "23",
      "25",
      "27",
      "29"
    ],
    "correctIndex": 2,
    "explanation": "i=0 (a[0]=2): case 2 doubles s->2, falls through case 3->1, breaks, s+=0 -> 1. i=1 (3): case 3->0, breaks, s+=1 -> 1. i=2 (1): case 1->6, continue skips s+=2. i=3 (4): default s=6%7+3=9, s+=3 -> 12. i=4 (2): case 2->24, falls through case 3->23, breaks, s+=4 -> 27."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Select the option that EXACTLY matches the target IFSC code:\n\n```text\nTarget: HDFC0004819\n```",
    "options": [
      "HDFC00O4819",
      "HDFC0004891",
      "HDFC0004819",
      "HDFC0004189"
    ],
    "correctIndex": 2,
    "explanation": "Option 1 replaces the third zero with uppercase letter O. Option 2 transposes 19 to 91. Option 4 transposes 81 to 18. Only \"HDFC0004819\" is an exact character-for-character match."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Find the EXACT match for the target PAN card number:\n\n```text\nTarget: BKPTR8492M\n```",
    "options": [
      "BKPTR8492M",
      "BKRTP8492M",
      "BKPTR8429M",
      "BKPTR8492N"
    ],
    "correctIndex": 0,
    "explanation": "Option 2 scrambles PTR to RTP. Option 3 transposes 92 to 29. Option 4 changes trailing M to N. Only \"BKPTR8492M\" matches identically."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Identify the option that EXACTLY matches the university roll number:\n\n```text\nTarget: 22CSE10489B\n```",
    "options": [
      "22CSE1O489B",
      "22CES10489B",
      "22CSE10498B",
      "22CSE10489B"
    ],
    "correctIndex": 3,
    "explanation": "Option 1 substitutes letter O for digit 0. Option 2 swaps SE to ES. Option 3 transposes 89 to 98. Option 4 (\"22CSE10489B\") is the exact match."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Find the EXACT match for the 15-character GSTIN:\n\n```text\nTarget: 29ABCDE1234F1Z5\n```",
    "options": [
      "29ABCDE1234F1Z6",
      "29ABCDE1234F1Z5",
      "29ABCDE1243F1Z5",
      "29ABDCE1234F1Z5"
    ],
    "correctIndex": 1,
    "explanation": "Option 1 ends in 6 instead of 5. Option 3 transposes 34 to 43. Option 4 swaps CD to DC. Only \"29ABCDE1234F1Z5\" matches every character."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Select the EXACT match for the corporate email address:\n\n```text\nTarget: arjun.mehta_24@infotech-corp.co.in\n```",
    "options": [
      "arjun.mehta-24@infotech-corp.co.in",
      "arjun.mehta_24@infotech_corp.co.in",
      "arjun.mehta_42@infotech-corp.co.in",
      "arjun.mehta_24@infotech-corp.co.in"
    ],
    "correctIndex": 3,
    "explanation": "Option 1 replaces underscore \"_\" with hyphen \"-\". Option 2 replaces the domain hyphen with an underscore. Option 3 reverses 24 to 42. Option 4 matches character-for-character."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Count the exact number of uppercase letter \"O\" (not digit zero \"0\") in the string below:\n\n```text\n\"0O0OO00O0O0O\"\n```",
    "options": [
      "6",
      "7",
      "8",
      "9"
    ],
    "correctIndex": 0,
    "explanation": "Checking all 12 characters left to right: [1]=0, [2]=O, [3]=0, [4]=O, [5]=O, [6]=0, [7]=0, [8]=O, [9]=0, [10]=O, [11]=0, [12]=O. There are 6 zeros and 6 uppercase \"O\"s."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Compare the two 12-character symbol strings position by position. How many positions differ?\n\n```text\nS1: @#*$%&@#*$%&\nS2: @#*%%&@#*$$&\n```",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 0,
    "explanation": "Comparing indices 1 to 12: positions 1-3 (@#*) match; position 4 differs ($ vs %); positions 5-10 (%&@#*) match; position 11 differs (% vs $); position 12 (&) matches. Total mismatches = 2."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Compare the Target and Recorded phone numbers:\n\n```text\nTarget:   9845127360\nRecorded: 9845217360\nWhich two adjacent 1-indexed digit positions were transposed?\n```",
    "options": [
      "Positions 4 and 5",
      "Positions 5 and 6",
      "Positions 6 and 7",
      "Positions 7 and 8"
    ],
    "correctIndex": 1,
    "explanation": "Indexing 1..10: 1:9, 2:8, 3:4, 4:5, 5:1, 6:2, 7:7, 8:3, 9:6, 10:0. In the recorded number, positions 5 and 6 changed from \"12\" to \"21\"."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Invoice rule: Must follow \"INV-<2025 or 2026>-<2 uppercase letters>-<3 digits>\". Which invoice code is VALID?",
    "options": [
      "INV-2024-AB-109",
      "INV-2025-A9-312",
      "INV-2026-KR-045",
      "INV-2026-MN-78"
    ],
    "correctIndex": 2,
    "explanation": "\"INV-2024-AB-109\" fails year (2024). \"INV-2025-A9-312\" has a digit in the 2-letter block. \"INV-2026-MN-78\" has only 2 trailing digits. \"INV-2026-KR-045\" satisfies all constraints."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "EASY",
    "statement": "Discount Rule: An order gets 15% off if (CartValue >= 2000 AND IsMember == true) OR Coupon == \"FEST50\". Which order does NOT qualify?",
    "options": [
      "CartValue=2400, IsMember=true, Coupon=\"NONE\"",
      "CartValue=1200, IsMember=false, Coupon=\"FEST50\"",
      "CartValue=2800, IsMember=false, Coupon=\"SAVE10\"",
      "CartValue=2000, IsMember=true, Coupon=\"\""
    ],
    "correctIndex": 2,
    "explanation": "Order 3 has IsMember=false (failing the first clause) AND Coupon=\"SAVE10\" (failing Coupon==\"FEST50\"), so it does not qualify. Orders 1 and 4 meet the CartValue+Member clause; Order 2 meets the Coupon clause."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Loan Approval Rule: Approve ONLY if CreditScore >= 720 AND MonthlyIncome >= 45000 AND ExistingLoans <= 1 AND 23 <= Age <= 58. Which applicant is APPROVED?",
    "options": [
      "A1: Score=735, Income=48000, Loans=2, Age=34",
      "A2: Score=718, Income=62000, Loans=0, Age=29",
      "A3: Score=720, Income=45000, Loans=1, Age=58",
      "A4: Score=760, Income=55000, Loans=1, Age=22"
    ],
    "correctIndex": 2,
    "explanation": "A1 fails ExistingLoans <= 1 (has 2). A2 fails CreditScore >= 720 (718). A4 fails Age >= 23 (22). A3 satisfies all inclusive boundary conditions: 720 >= 720, 45000 >= 45000, 1 <= 1, and 23 <= 58 <= 58."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Inspect the four code pairs below. How many pairs are 100% IDENTICAL?\n\n```text\n1) X9#K2!M8  vs  X9#K2!M8\n2) P4@L7*Q1  vs  P4@L7*Q1\n3) R6$V3&N5  vs  R6$V5&N3\n4) T2%W8^B4  vs  T2%W8^B4\n```",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Pairs 1, 2, and 4 match character-for-character. Pair 3 swaps digits 3 and 5 (\"R6$V3&N5\" vs \"R6$V5&N3\"). Thus exactly 3 pairs are identical."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Apply this cipher to \"CLOUD742\": Shift every letter forward by +1 (A->B, ..., Z->A), multiply every even digit by 2, and add 1 to every odd digit. What string results?",
    "options": [
      "DMPVE884",
      "DMPVE784",
      "DNPVE884",
      "DMPUF884"
    ],
    "correctIndex": 0,
    "explanation": "Letters +1: C->D, L->M, O->P, U->V, D->E giving \"DMPVE\". Digits: 7 is odd (+1 -> 8), 4 is even (*2 -> 8), 2 is even (*2 -> 4). Combined result: \"DMPVE884\"."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Checksum Rule: A 5-digit SKU d1d2d3d4d5 is VALID iff (3*d1 + d2 + 3*d3 + d4 + d5) mod 10 == 0. Which SKU is VALID?",
    "options": [
      "24153",
      "42162",
      "51234",
      "31426"
    ],
    "correctIndex": 3,
    "explanation": "Testing each SKU: 24153 -> 3(2)+4+3(1)+5+3 = 21; 31426 -> 3(3)+1+3(4)+2+6 = 30 (30 mod 10 == 0, VALID); 42162 -> 3(4)+2+3(1)+6+2 = 25; 51234 -> 3(5)+1+3(2)+3+4 = 29. Only 31426 satisfies the checksum."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Find the option that EXACTLY matches the shipping address:\n\n```text\nTarget: Plot 42-B, Sector 18, Gurugram, HR-122015\n```",
    "options": [
      "Plot 42-B, Sector 18, Gurgaon, HR-122015",
      "Plot 42-B, Sector 81, Gurugram, HR-122015",
      "Plot 42-B, Sector 18, Gurugram, HR-122015",
      "Plot 42-D, Sector 18, Gurugram, HR-122015"
    ],
    "correctIndex": 2,
    "explanation": "Option 1 uses \"Gurgaon\" instead of \"Gurugram\". Option 2 transposes \"18\" to \"81\". Option 4 changes \"42-B\" to \"42-D\". Option 3 is an exact match."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Rule: Valid batch ID format is \"<2 uppercase consonants>-<3 digits in strictly ascending order>-<E or W>\". How many items VIOLATE the rule?\n\n```text\nList: BK-149-E, AT-258-W, MN-337-E, PR-469-N, XZ-058-W, DF-789-E\n```",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Check each: BK-149-E (valid); AT-258-W (violates: A is a vowel); MN-337-E (violates: 3 and 3 are not strictly ascending); PR-469-N (violates: ends with N instead of E/W); XZ-058-W (valid); DF-789-E (valid). Total violations = 3."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Compare Source and Backup employee records. How many individual field values differ across all 4 rows?\n\n```text\nSource: (101, IT, 64000) | (102, HR, 52000) | (103, FIN, 71000) | (104, OPS, 48000)\nBackup: (101, IT, 64000) | (102, HR, 52500) | (130, FIN, 71000) | (104, PRD, 48000)\n```",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "Row 101: all 3 match. Row 102: Salary differs (52000 vs 52500). Row 103: ID differs (103 vs 130). Row 104: Dept differs (OPS vs PRD). Total differing fields = 3."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Firewall rules evaluated TOP-TO-BOTTOM (first match wins):\n1. SrcIP starts with \"10.0.\" AND Auth == true -> ALLOW\n2. Port == 443 AND Country != \"IN\" -> RATE_LIMIT\n3. Port == 443 AND Auth == false -> LOG_ONLY\n4. Protocol == \"TCP\" -> ALLOW\n5. Default -> DENY\nWhat action applies to: Port=443, Protocol=\"TCP\", SrcIP=\"10.0.5.12\", Country=\"IN\", Auth=false?",
    "options": [
      "LOG_ONLY",
      "ALLOW",
      "RATE_LIMIT",
      "DENY"
    ],
    "correctIndex": 0,
    "explanation": "Rule 1 fails (Auth is false). Rule 2 fails (Country is \"IN\", so Country != \"IN\" is false). Rule 3 matches (Port == 443 and Auth == false), returning LOG_ONLY before Rule 4 is checked."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Compare Target and Received token IDs (ignoring hyphens, positions 1..16). How many character positions differ?\n\n```text\nTarget:   7F3A-9C2E-4B18-D05A\nReceived: 7F3A-9C2E-481B-D05A\n```",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "Blocks 1 (7F3A), 2 (9C2E), and 4 (D05A) are identical. In Block 3, Target has \"4B18\" while Received has \"481B\": positions 2 and 4 of that block differ (\"B\" vs \"8\" and \"8\" vs \"B\"). Total differing positions = 2."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Bonus Rule: Award 10% bonus if ((Rating >= 4 AND TenureMonths >= 12) OR Rating == 5), EXCEPT set bonus to 0% if Warnings > 0 OR Attendance < 85. Who receives the 10% bonus?",
    "options": [
      "E1: Rating=5, Tenure=6, Warnings=1, Attendance=95",
      "E2: Rating=4, Tenure=11, Warnings=0, Attendance=92",
      "E3: Rating=4, Tenure=12, Warnings=0, Attendance=84",
      "E4: Rating=5, Tenure=4, Warnings=0, Attendance=85"
    ],
    "correctIndex": 3,
    "explanation": "E1 has Warnings=1 (disqualified). E2 fails Tenure>=12 with Rating=4. E3 has Attendance=84 < 85 (disqualified). E4 satisfies Rating==5 with Warnings=0 and Attendance=85 (>=85), earning the 10% bonus."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Rule: A routing code must be 11 characters: chars 1-4 uppercase letters, chars 5-6 exactly \"IN\", chars 7-8 two digits NOT equal to \"00\", chars 9-11 uppercase alphanumeric. Which code VIOLATES the rule?",
    "options": [
      "SBININ019A2",
      "HDFCIN88XYZ",
      "AXISIN45001",
      "ICICIN00B12"
    ],
    "correctIndex": 3,
    "explanation": "Checking chars 7-8: SBININ019A2 has \"01\", HDFCIN88XYZ has \"88\", AXISIN45001 has \"45\", all valid. ICICIN00B12 has \"00\" in positions 7-8, violating the \"not equal to 00\" constraint."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Compare the two SQL queries word by word. How many space-separated tokens differ between Query A and Query B?\n\n```text\nQuery A: SELECT emp_id, dept_name FROM employees WHERE active = 1 ORDER BY joined_at DESC;\nQuery B: SELECT emp_id, dept_names FROM employee WHERE active = 1 ORDER BY joined_at ASC;\n```",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "Comparing tokens sequentially: \"dept_name,\" vs \"dept_names,\" (1), \"employees\" vs \"employee\" (2), and \"DESC;\" vs \"ASC;\" (3). All other 11 tokens match identically. Total differing tokens = 3."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Scan the bracket string from left to right (1-indexed):\n\n```text\n\"{[()]([{])}\"\nAt which 1-indexed position does the FIRST mismatched closing bracket occur?\n```",
    "options": [
      "Position 6",
      "Position 7",
      "Position 8",
      "Position 9"
    ],
    "correctIndex": 3,
    "explanation": "Pos 1-5: \"{[()]}\" balances cleanly. Pos 6: \"(\" pushed. Pos 7: \"[\" pushed. Pos 8: \"{\" pushed. Pos 9: \"]\" is encountered while top of stack is \"{\" (from pos 8). Thus the first mismatch occurs at position 9."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Audit the four server log timestamps (expected in strictly ascending chronological order). Which entry breaks the chronological order?\n\n```text\nT1: 2026-04-09 14:28:55\nT2: 2026-04-09 14:29:03\nT3: 2026-04-09 14:28:59\nT4: 2026-04-09 14:30:12\n```",
    "options": [
      "T1",
      "T2",
      "T3",
      "T4"
    ],
    "correctIndex": 2,
    "explanation": "T1 (14:28:55) < T2 (14:29:03), which is fine. However, T3 (14:28:59) is earlier than T2 (14:29:03), breaking strictly ascending order."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Username Rule: 6 to 10 characters long, starts with a lowercase letter, contains ONLY lowercase letters, digits, or dots (\".\"), must NOT end with a dot, and must NOT contain \"..\". How many usernames are VALID?\n\n```text\nList: a.k99, rohit.s1, 9neha.k, maya..22, kiran.07., dev_2026\n```",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "a.k99: length 5 (<6, invalid). rohit.s1: length 8, starts with r, valid chars, no trailing/double dot (VALID). 9neha.k: starts with digit (invalid). maya..22: has \"..\" (invalid). kiran.07.: ends with \".\" (invalid). dev_2026: contains \"_\" (invalid). Only 1 is valid."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "MEDIUM",
    "statement": "Warehouse Reconciliation Rule: ReportedClosing MUST equal Opening + Received - Dispatched. Which item has an audit discrepancy?\n\n```text\nI1: Open=420, Rec=185, Disp=240, Close=365\nI2: Open=310, Rec=95, Disp=150, Close=255\nI3: Open=540, Rec=120, Disp=285, Close=385\nI4: Open=275, Rec=225, Disp=190, Close=310\n```",
    "options": [
      "I1",
      "I2",
      "I3",
      "I4"
    ],
    "correctIndex": 2,
    "explanation": "I1: 420+185-240 = 365 (OK). I2: 310+95-150 = 255 (OK). I3: 540+120-285 = 375, NOT 385 (discrepancy of 10). I4: 275+225-190 = 310 (OK)."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Execute this 4-step transform on \"M4X-819-K2P\":\n1. Remove all hyphens.\n2. Reverse the entire 9-character string.\n3. Swap the 1st and last characters.\n4. Increment every digit d to (d + 1) mod 10.\nWhat string results?",
    "options": [
      "M2K918X4P",
      "M3K029X5P",
      "P2K918X5M",
      "M3K920X5P"
    ],
    "correctIndex": 1,
    "explanation": "Step 1: \"M4X819K2P\". Step 2 (reverse): \"P2K918X4M\". Step 3 (swap 1st & last): \"M2K918X4P\". Step 4 (digits +1 mod 10): 2->3, 9->0, 1->2, 8->9, 4->5, giving \"M3K029X5P\"."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Shipping Fee Engine:\n- Base fee: Rs 120 for up to 2 kg, plus Rs 40 per additional kg (or fraction above 2 kg rounded up to integer kg).\n- Zone multiplier: Local = 1.0x, Regional = 1.25x, National = 1.5x (applied to base fee).\n- Add Rs 60 flat if Express == true; add Rs 50 flat if Fragile == true.\nWhat is the exact fee for: Weight = 4.2 kg, Zone = Regional, Express = true, Fragile = false?",
    "options": [
      "Rs 360",
      "Rs 370",
      "Rs 380",
      "Rs 400"
    ],
    "correctIndex": 0,
    "explanation": "Weight 4.2 kg rounds up to 5 kg (3 extra kg above 2 kg). Base fee = 120 + 3*40 = Rs 240. Regional multiplier (1.25x) = 240 * 1.25 = Rs 300. Add Express (+60), Fragile is false (+0): 300 + 60 = Rs 360."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "ISBN-10 Check Digit Rule: Given the first 9 digits d1..d9 = \"030640615\", find d10 (0..9, or X for 10) such that (10*d1 + 9*d2 + 8*d3 + 7*d4 + 6*d5 + 5*d6 + 4*d7 + 3*d8 + 2*d9 + d10) is divisible by 11.",
    "options": [
      "2",
      "5",
      "8",
      "X"
    ],
    "correctIndex": 0,
    "explanation": "Weighted sum of first 9 digits: 10(0)+9(3)+8(0)+7(6)+6(4)+5(0)+4(6)+3(1)+2(5) = 0+27+0+42+24+0+24+3+10 = 130. Since 130 mod 11 = 9 (11*11 = 121), we need d10 = 11 - 9 = 2 so 132 mod 11 = 0."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Compare Grid A and Grid B (rows 1..4, cols 1..4). Which exact (Row, Col) coordinates differ?\n\n```text\nGrid A:               Grid B:\nR1: A7  B4  C9  D2    R1: A7  B4  C9  D2\nR2: E5  F1  G8  H3    R2: E5  F7  G8  H3\nR3: J6  K2  L4  M9    R3: J6  K2  L4  M9\nR4: N8  P3  Q5  R1    R4: N8  P3  Q6  R1\n```",
    "options": [
      "(2, 2) and (4, 3)",
      "(2, 3) and (4, 3)",
      "(2, 2) and (4, 2)",
      "(3, 2) and (4, 3)"
    ],
    "correctIndex": 0,
    "explanation": "Row 1 and Row 3 match across all 4 columns. In Row 2, Col 2 changes from F1 to F7 -> (2, 2). In Row 4, Col 3 changes from Q5 to Q6 -> (4, 3)."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Placement Shortlist Rule: Eligible if (Tenth >= 80 AND Twelfth >= 80 AND CGPA >= 7.5 AND Backlogs == 0) OR (CGPA >= 8.5 AND Backlogs == 0 AND GapYears <= 1 AND Projects >= 2). How many of the 5 students qualify?\n\n```text\nS1: 10th=82, 12th=79.5, CGPA=8.6, Backlogs=0, Gap=1, Projects=2\nS2: 10th=85, 12th=88, CGPA=7.5, Backlogs=0, Gap=2, Projects=1\nS3: 10th=90, 12th=91, CGPA=8.8, Backlogs=1, Gap=0, Projects=3\nS4: 10th=75, 12th=82, CGPA=8.7, Backlogs=0, Gap=2, Projects=4\nS5: 10th=80, 12th=80, CGPA=7.4, Backlogs=0, Gap=0, Projects=3\n```",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctIndex": 1,
    "explanation": "S1 fails clause 1 (12th=79.5) but PASSES clause 2 (CGPA 8.6>=8.5, Backlogs=0, Gap=1<=1, Projects=2>=2). S2 PASSES clause 1 (10th>=80, 12th>=80, CGPA=7.5>=7.5, Backlogs=0). S3 fails both (Backlogs=1). S4 fails clause 1 (10th=75) and clause 2 (Gap=2). S5 fails clause 1 (CGPA=7.4) and clause 2 (CGPA<8.5). Exactly 2 qualify."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Batch Payment Audit — ALL 4 conditions must hold:\n\n```text\n1) IFSC starts with 4 uppercase letters + \"0\"\n2) Account length is 10 to 12 digits\n3) MICR is exactly 9 digits and does NOT start with \"0\"\n4) Amount is an integer multiple of 500\nWhich record PASSES all 4 checks?\n```",
    "options": [
      "IFSC=ICIC0001234, Acct=123456789, MICR=560229011, Amt=4500",
      "IFSC=SBIN0004120, Acct=9876543210, MICR=060229011, Amt=3500",
      "IFSC=HDFC0009182, Acct=45612378901, MICR=400240005, Amt=7500",
      "IFSC=UTIB1004511, Acct=1122334455, MICR=110211009, Amt=2000"
    ],
    "correctIndex": 2,
    "explanation": "Record 1 fails Acct length (9 digits < 10). Record 2 fails MICR (starts with \"0\"). Record 4 fails IFSC (5th character is \"1\", not \"0\"). Record 3 passes all 4: HDFC0..., 11-digit Acct, 9-digit MICR starting with 4, and 7500 = 15*500."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Compare the two 24-character hex digests position by position. How many characters differ?\n\n```text\nH1: 4a9f0c2e8b1d7e3a5c90f214\nH2: 4a9f0e2c8b1d7f3a5c90e214\n```",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 2,
    "explanation": "Breaking into 4-char chunks: [4a9f]==[4a9f]; [0c2e] vs [0e2c] differs at pos 6 (c vs e) and pos 8 (e vs c); [8b1d]==[8b1d]; [7e3a] vs [7f3a] differs at pos 14 (e vs f); [5c90]==[5c90]; [f214] vs [e214] differs at pos 21 (f vs e). Total differences = 4."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Session Log Rules:\n- Session must start with LOGIN and end with LOGOUT.\n- EDIT may occur ONLY between LOGIN and LOGOUT.\n- DELETE is valid ONLY if immediately preceded by ADMIN_AUTH.\n- EXPORT may appear AT MOST once.\nWhich log sequence is VALID?",
    "options": [
      "LOGIN -> EDIT -> EXPORT -> DELETE -> LOGOUT",
      "LOGIN -> VIEW -> ADMIN_AUTH -> DELETE -> EXPORT -> LOGOUT",
      "LOGIN -> EXPORT -> ADMIN_AUTH -> DELETE -> EXPORT -> LOGOUT",
      "LOGIN -> ADMIN_AUTH -> VIEW -> DELETE -> LOGOUT"
    ],
    "correctIndex": 1,
    "explanation": "Log 1 has DELETE without preceding ADMIN_AUTH. Log 3 has two EXPORT events. Log 4 puts VIEW between ADMIN_AUTH and DELETE, so DELETE is not immediately preceded by ADMIN_AUTH. Log 2 obeys all four rules."
  },
  {
    "topic_id": "attention-to-detail",
    "difficulty": "HARD",
    "statement": "Container Tag Rule: \"<4 uppercase letters><6 digits>-<check digit>\", where check digit = (sum of the 6 digits + count of vowels A,E,I,O,U in the 4 letters) mod 10. Which tag is VALID?",
    "options": [
      "MSCU412035-8",
      "MAEU305124-8",
      "CMDU128403-7",
      "COSU510231-3"
    ],
    "correctIndex": 1,
    "explanation": "MSCU412035: vowels=1(U), digit sum=15 -> (15+1)%10=6 != 8. MAEU305124: vowels=3(A,E,U), digit sum=15 -> (15+3)%10=8 == 8 (VALID). CMDU128403: vowels=1(U), digit sum=18 -> (18+1)%10=9 != 7. COSU510231: vowels=2(O,U), digit sum=12 -> (12+2)%10=4 != 3."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "In the 4-layer TCP/IP model, which layer encompasses the responsibilities of the OSI Session, Presentation, and Application layers?",
    "options": [
      "Transport Layer",
      "Internet Layer",
      "Application Layer",
      "Network Access Layer"
    ],
    "correctIndex": 2,
    "explanation": "The TCP/IP Application layer merges the OSI Application (L7), Presentation (L6, encryption/encoding), and Session (L5, dialog control) layers into a single top layer."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "Which pair of DNS record types maps a hostname to an IPv4 address and maps a hostname alias to a canonical domain name, respectively?",
    "options": [
      "A and CNAME",
      "MX and PTR",
      "AAAA and TXT",
      "NS and SRV"
    ],
    "correctIndex": 0,
    "explanation": "An A record resolves a domain name to a 32-bit IPv4 address (AAAA is for IPv6), while a CNAME (Canonical Name) record aliases one domain name to another."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "Which DNS record type designates the mail servers responsible for accepting email messages on behalf of a domain?",
    "options": [
      "TXT",
      "CNAME",
      "MX",
      "SOA"
    ],
    "correctIndex": 2,
    "explanation": "MX (Mail Exchanger) records specify mail servers and their priority values for routing incoming SMTP email for a domain. TXT holds arbitrary text (like SPF/DKIM), CNAME defines aliases, and SOA stores zone authority metadata."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "After running \"chmod 754 deploy.sh\" in Linux, what permissions are granted to Owner, Group, and Others?",
    "options": [
      "Owner: rwx, Group: r-x, Others: r--",
      "Owner: rwx, Group: rw-, Others: r--",
      "Owner: rw-, Group: r-x, Others: --x",
      "Owner: rwx, Group: r--, Others: r-x"
    ],
    "correctIndex": 0,
    "explanation": "In octal permissions, r=4, w=2, x=1. 7 = 4+2+1 (rwx) for Owner; 5 = 4+0+1 (r-x) for Group; 4 = 4+0+0 (r--) for Others."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "Which HTTP status code indicates that a client has exceeded its allowed API request quota in a given time window (rate limiting)?",
    "options": [
      "403 Forbidden",
      "409 Conflict",
      "429 Too Many Requests",
      "503 Service Unavailable"
    ],
    "correctIndex": 2,
    "explanation": "HTTP 429 Too Many Requests specifically signals rate limiting (often accompanied by a Retry-After header). 403 indicates authorization denial, 409 a resource state conflict, and 503 temporary server unavailability."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "What is the exact sequence of flags exchanged during a standard TCP three-way handshake to establish a connection?",
    "options": [
      "SYN -> SYN-ACK -> ACK",
      "SYN -> ACK -> SYN-ACK",
      "ACK -> SYN -> FIN",
      "SYN-ACK -> SYN -> ACK"
    ],
    "correctIndex": 0,
    "explanation": "The client sends SYN with its initial sequence number, the server replies with SYN-ACK acknowledging the client SYN and sending its own SYN, and the client completes the handshake with ACK."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "Why is attaching an IAM Role to a cloud VM (such as an EC2 instance) preferred over embedding static IAM User access keys in application config files?",
    "options": [
      "IAM Roles provide short-lived, automatically rotated temporary credentials via instance metadata",
      "IAM Roles bypass all network security groups",
      "IAM Roles allow unlimited root privileges across all cloud accounts",
      "IAM Roles eliminate the need for TLS encryption in transit"
    ],
    "correctIndex": 0,
    "explanation": "IAM Roles issue temporary security tokens via the cloud instance metadata service (IMDS) that rotate automatically, eliminating the risk of leaked long-lived static credentials in code or config files."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "Which of the following is NOT one of the four Coffman necessary conditions for a deadlock to occur in an operating system?",
    "options": [
      "Mutual Exclusion",
      "Hold and Wait",
      "Circular Wait",
      "Preemptive Scheduling"
    ],
    "correctIndex": 3,
    "explanation": "The four Coffman conditions for deadlock are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. \"Preemptive Scheduling\" (or allowing preemption) actually prevents deadlock rather than causing it."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "Which IPv4 address lies inside a valid RFC 1918 private (non-internet-routable) address range?",
    "options": [
      "172.32.10.4",
      "192.169.1.25",
      "172.20.14.5",
      "11.0.0.8"
    ],
    "correctIndex": 2,
    "explanation": "RFC 1918 defines 10.0.0.0/8, 172.16.0.0/12 (172.16.0.0 to 172.31.255.255), and 192.168.0.0/16. Thus 172.20.14.5 is private, whereas 172.32.10.4, 192.169.1.25, and 11.0.0.8 are public IPv4 addresses."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "EASY",
    "statement": "Which cloud storage model is specifically designed for storing unstructured static media, logs, and backups accessed over HTTP/HTTPS REST APIs rather than mounting as an OS root filesystem?",
    "options": [
      "Object Storage (e.g., Amazon S3)",
      "Block Storage (e.g., Amazon EBS)",
      "In-Memory Cache (e.g., Redis)",
      "Swap Partition Storage"
    ],
    "correctIndex": 0,
    "explanation": "Object Storage (such as S3) stores data as objects with metadata and unique keys accessed via HTTP/HTTPS APIs, making it ideal for static assets and backups, whereas Block Storage attaches to VMs as raw volumes for OS/database filesystems."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "What are the Network Address and Broadcast Address of the host IP 192.168.10.138/27?",
    "options": [
      "Network: 192.168.10.128, Broadcast: 192.168.10.159",
      "Network: 192.168.10.128, Broadcast: 192.168.10.191",
      "Network: 192.168.10.96, Broadcast: 192.168.10.159",
      "Network: 192.168.10.136, Broadcast: 192.168.10.143"
    ],
    "correctIndex": 0,
    "explanation": "A /27 prefix leaves 32 - 27 = 5 host bits, giving a subnet block size of 2^5 = 32 addresses. The blocks in the last octet are 0..31, 32..63, 64..95, 96..127, 128..159. Since 138 falls in [128, 159], Network = .128 and Broadcast = .159."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "An organization must divide 10.0.0.0/24 into 3 equal subnets, each supporting at least 60 usable host IPv4 addresses. Which CIDR mask meets this requirement with minimal wasted IP space?",
    "options": [
      "/25",
      "/26",
      "/27",
      "/28"
    ],
    "correctIndex": 1,
    "explanation": "A /27 subnet only offers 2^5 - 2 = 30 usable hosts (too small). A /26 subnet offers 2^6 - 2 = 62 usable hosts (>= 60), and dividing a /24 into /26 subnets yields 2^(26-24) = 4 subnets (>= 3 required)."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "When a host needs to send an IPv4 packet to another device on the same Ethernet LAN and knows the target IP but not its hardware MAC address, which protocol resolves the MAC address?",
    "options": [
      "ICMP",
      "DHCP",
      "ARP",
      "NAT"
    ],
    "correctIndex": 2,
    "explanation": "ARP (Address Resolution Protocol) broadcasts a request on the local Layer 2 broadcast domain asking which device owns the target IPv4 address, and caches the returned MAC address."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "In a cloud Virtual Private Cloud (VPC), how do Security Groups differ from Network ACLs (NACLs)?",
    "options": [
      "Security Groups are stateless and operate at the subnet boundary; NACLs are stateful at the instance boundary",
      "Both Security Groups and NACLs support explicit Deny rules with numbered priority order",
      "NACLs automatically allow return traffic without needing outbound rules",
      "Security Groups are stateful and attach to instances/ENIs; NACLs are stateless and operate at the subnet boundary"
    ],
    "correctIndex": 3,
    "explanation": "VPC Security Groups act as stateful instance/ENI-level firewalls (return traffic for allowed inbound connections is automatically permitted, and only Allow rules exist). NACLs are stateless subnet-level filters with ordered Allow/Deny rules requiring explicit inbound and outbound entries."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "An API gateway proxies a request to a healthy backend service, which hangs and fails to respond before the gateway timeout expires. Which HTTP status code should the gateway return to the client?",
    "options": [
      "500 Internal Server Error",
      "502 Bad Gateway",
      "503 Service Unavailable",
      "504 Gateway Timeout"
    ],
    "correctIndex": 3,
    "explanation": "504 Gateway Timeout specifically means an upstream server did not respond within the proxy/gateway timeout window. 502 indicates an invalid/malformed upstream response, 503 indicates overload/maintenance, and 500 is an unhandled server error."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "What is the core distinction between TCP Flow Control and TCP Congestion Control?",
    "options": [
      "Flow Control uses cwnd to protect routers; Congestion Control uses rwnd to protect the receiver buffer",
      "Both mechanisms rely exclusively on ICMP Source Quench packets",
      "Flow Control operates at Layer 3 while Congestion Control operates at Layer 2",
      "Flow Control protects the receiver buffer via advertised rwnd; Congestion Control prevents overloading intermediate network links via cwnd"
    ],
    "correctIndex": 3,
    "explanation": "TCP Flow Control prevents a fast sender from overflowing the receiver buffer using the receiver-advertised window (rwnd). Congestion Control prevents saturating intermediate network paths by adjusting the sender congestion window (cwnd) via Slow Start and AIMD."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "A Linux user has permission r-- (4) on directory /opt/logs (no x bit) and permission r-- (4) on the file /opt/logs/app.log. What happens when the user runs \"cat /opt/logs/app.log\"?",
    "options": [
      "It prints the file contents because the user has read permission on app.log",
      "It prints only the first line of the file",
      "It succeeds only if the user also has write (w) permission on /opt/logs",
      "It fails with Permission Denied because accessing an inode inside a directory requires execute (x) permission on the directory"
    ],
    "correctIndex": 3,
    "explanation": "On a Linux directory, read (r) allows listing filenames, whereas execute (x) is required to traverse into the directory and access file inodes. Without +x on /opt/logs, \"cat /opt/logs/app.log\" fails with Permission Denied."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "In Linux, if default creation modes are 0666 for regular files and 0777 for directories, what permissions are assigned to a newly created file and directory when umask is 027?",
    "options": [
      "File: 0640, Directory: 0750",
      "File: 0641, Directory: 0751",
      "File: 0620, Directory: 0730",
      "File: 0750, Directory: 0640"
    ],
    "correctIndex": 0,
    "explanation": "umask masks out permission bits via (default & ~umask). With umask 027 (000 010 111): File 0666 & ~027 = 0640 (rw-r-----); Directory 0777 & ~027 = 0750 (rwxr-x---)."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "Which CPU scheduling algorithm is prone to the \"convoy effect\", where many short I/O-bound processes wait behind one long CPU-bound process?",
    "options": [
      "Shortest Remaining Time First (SRTF)",
      "Round Robin (RR)",
      "First-Come, First-Served (FCFS)",
      "Shortest Job First (SJF)"
    ],
    "correctIndex": 2,
    "explanation": "Because FCFS is non-preemptive and schedules strictly by arrival order, a single long CPU burst holds the CPU while short processes pile up behind it, causing poor average waiting time and low I/O utilization (the convoy effect)."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "A paged system uses a single-level page table in main memory. TLB access takes 10 ns, main memory access takes 100 ns, and the TLB hit ratio is 90%. What is the Effective Memory Access Time (EMAT)?",
    "options": [
      "110 ns",
      "120 ns",
      "130 ns",
      "190 ns"
    ],
    "correctIndex": 1,
    "explanation": "On a TLB hit (90%): TLB (10 ns) + data access (100 ns) = 110 ns. On a TLB miss (10%): TLB (10 ns) + page-table lookup in RAM (100 ns) + data access (100 ns) = 210 ns. EMAT = 0.9 * 110 + 0.1 * 210 = 99 + 21 = 120 ns."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "What causes a \"cold start\" latency spike in serverless functions (such as AWS Lambda)?",
    "options": [
      "A DNS TTL expiration inside the client browser",
      "TCP slow start dropping the first HTTP response packet",
      "S3 bucket encryption keys expiring every minute",
      "Provisioning a fresh execution container/microVM, initializing the language runtime, and running module-level init code when no warm instance is idle"
    ],
    "correctIndex": 3,
    "explanation": "When no pre-warmed execution environment is available, the serverless platform must allocate a microVM/container, load the deployment package, start the runtime, and execute initialization code before invoking the handler."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "Why do cloud-native auto-scaling architectures generally prefer stateless JWTs or a shared Redis session store over load-balancer sticky sessions?",
    "options": [
      "Sticky sessions prevent HTTPS TLS termination at the load balancer",
      "Sticky sessions double the size of TCP headers",
      "Sticky sessions block DNS round-robin resolution",
      "Sticky sessions pin users to specific backend instances, causing uneven load distribution and dropped sessions when instances scale in or fail"
    ],
    "correctIndex": 3,
    "explanation": "Sticky sessions tie a client to one backend VM/pod. If that instance terminates during scale-in or crashes, local session state is lost, and newly added instances receive little traffic from existing sticky users."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "During an HTTPS/TLS handshake, how does a client verify that the server public key actually belongs to api.example.com?",
    "options": [
      "By querying an HTTP cookie returned in the response header",
      "By hashing the server IPv4 address with SHA-256 and comparing it to the TCP port",
      "By checking that the server uses HTTP status 200 OK",
      "By validating the server X.509 certificate signature chain up to a trusted root CA, matching api.example.com in SAN/CN, and checking validity dates"
    ],
    "correctIndex": 3,
    "explanation": "The client verifies the digital signature chain of the X.509 certificate against its local trust store of Certificate Authorities (CAs), confirms the domain matches Subject Alternative Name (SAN), and verifies it is neither expired nor revoked."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "When a recursive DNS resolver receives an uncached lookup for shop.example.org, in what order does it query nameservers?",
    "options": [
      "Authoritative (.example.org) -> TLD (.org) -> Root (.)",
      "Root (.) -> TLD (.org) -> Authoritative (example.org)",
      "TLD (.org) -> Root (.) -> Authoritative (example.org)",
      "Local ISP Cache -> Authoritative -> Root (.)"
    ],
    "correctIndex": 1,
    "explanation": "A recursive resolver traverses the DNS hierarchy top-down: first asking a Root server for the .org TLD server, then asking the .org TLD server for example.org authoritative nameservers, and finally querying the authoritative server for shop.example.org."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "Which HTTP/1.1 limitation did HTTP/2 solve via multiplexed streams, and what remaining limitation in HTTP/2 did HTTP/3 (QUIC) eliminate?",
    "options": [
      "HTTP/2 solved HTTP-level head-of-line blocking over one TCP connection; HTTP/3 over UDP/QUIC eliminates TCP-level head-of-line blocking when a single packet drops",
      "HTTP/2 added TLS encryption for the first time; HTTP/3 removed TLS completely",
      "HTTP/2 replaced TCP with UDP; HTTP/3 switched back to TCP",
      "HTTP/2 solved DNS latency; HTTP/3 eliminated IP routing"
    ],
    "correctIndex": 0,
    "explanation": "HTTP/2 multiplexes concurrent streams over a single TCP connection, fixing HTTP-layer head-of-line blocking. However, a single lost TCP packet stalls all HTTP/2 streams at the OS TCP buffer; HTTP/3 uses QUIC over UDP so packet loss affects only the impacted stream."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "MEDIUM",
    "statement": "In OS virtual memory management, what is \"thrashing\"?",
    "options": [
      "Running a high-priority thread on multiple CPU cores simultaneously",
      "Excessive page swapping between RAM and disk where the CPU spends more time paging than executing instructions, caused by working sets exceeding physical frames",
      "Fragmenting free disk sectors after deleting small files",
      "Clearing the CPU L1 instruction cache after every function call"
    ],
    "correctIndex": 1,
    "explanation": "Thrashing occurs when the combined working sets of active processes exceed available physical memory frames, triggering continuous page faults and disk I/O that collapse CPU utilization."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "Four contiguous networks — 192.168.12.0/24, 192.168.13.0/24, 192.168.14.0/24, and 192.168.15.0/24 — are summarized into a single supernet CIDR route. What is the exact summarized route?",
    "options": [
      "192.168.12.0/21",
      "192.168.12.0/22",
      "192.168.12.0/23",
      "192.168.8.0/22"
    ],
    "correctIndex": 1,
    "explanation": "In binary, the 3rd octets 12..15 are 00001100, 00001101, 00001110, 00001111. They share the first 6 bits (000011) and span 4 contiguous /24 blocks (2^2 = 4). Total shared prefix = 8 + 8 + 6 = 22 bits, giving 192.168.12.0/22."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "Why does the side initiating TCP connection teardown (active close) remain in the TIME_WAIT state for 2 * MSL (Maximum Segment Lifetime)?",
    "options": [
      "To keep the socket open so the client can reuse the same sequence numbers immediately",
      "To let delayed duplicate packets expire in the network and allow retransmission of the final ACK if the peer retransmits FIN",
      "To wait for the DNS TTL cache entry to expire",
      "To allow the router ARP cache to flush all MAC addresses"
    ],
    "correctIndex": 1,
    "explanation": "Waiting 2 * MSL serves two purposes: (1) if the final ACK is lost and the passive closer resends FIN, the active closer is still around to re-ACK; (2) any stray delayed segments from the old 4-tuple drain from the network before a new connection reuses those ports."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "Why can FIFO page replacement suffer from Belady's Anomaly (more page faults when given more frames), whereas LRU never does?",
    "options": [
      "FIFO uses random eviction while LRU uses a hash map",
      "LRU satisfies the stack (inclusion) property where pages kept with k frames are always a subset of pages kept with k + 1 frames, whereas FIFO does not",
      "FIFO only works with 64-bit virtual addresses",
      "LRU pins all dirty pages permanently in RAM"
    ],
    "correctIndex": 1,
    "explanation": "Algorithms satisfying the inclusion property (stack algorithms like LRU and Optimal) guarantee that for any reference string, the set of resident pages with k frames is a subset of those with k + 1 frames, preventing Belady's Anomaly. FIFO lacks this property."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "A CPU has a 32-bit virtual address space, 4 KB (2^12 bytes) page size, and 4-byte page table entries. How much memory is needed to store one process's full single-level linear page table?",
    "options": [
      "512 KB",
      "1 MB",
      "4 MB",
      "16 MB"
    ],
    "correctIndex": 2,
    "explanation": "Number of virtual pages = 2^32 / 2^12 = 2^20 entries (1,048,576). Multiplying by 4 bytes (2^2) per entry gives 2^22 bytes = 4 MB per process."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "In AWS/cloud networking, VPC A is peered with VPC B, and VPC B is peered with VPC C (with non-overlapping CIDRs). Can an instance in VPC A route traffic directly to VPC C through VPC B over peering?",
    "options": [
      "Yes, if both peering route tables point to VPC B",
      "No, VPC peering is non-transitive; a direct A-C peering link or a hub like Transit Gateway is required",
      "Yes, provided Security Groups on VPC B allow ICMP forwarding",
      "Only for UDP traffic, not TCP traffic"
    ],
    "correctIndex": 1,
    "explanation": "VPC peering does not support transitive routing. Even if route tables are configured, VPC B will not forward peering traffic from VPC A onward to VPC C. You must establish a direct A-C peering connection or attach all VPCs to a Transit Gateway."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "Three processes arrive at t = 0 in order P1 (burst = 6), P2 (burst = 4), P3 (burst = 5). Under Round Robin scheduling with time quantum q = 2, what is the average waiting time?",
    "options": [
      "6 units",
      "7 units",
      "8 units",
      "9 units"
    ],
    "correctIndex": 2,
    "explanation": "Timeline: [0-2] P1(rem 4); [2-4] P2(rem 2); [4-6] P3(rem 3); [6-8] P1(rem 2); [8-10] P2 finishes at t=10 (WT=10-4=6); [10-12] P3(rem 1); [12-14] P1 finishes at t=14 (WT=14-6=8); [14-15] P3 finishes at t=15 (WT=15-5=10). Average WT = (6 + 8 + 10) / 3 = 8 units."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "In AWS IAM policy evaluation within a single account, an IAM User has Group Policy A (\"Allow s3:*\"), Inline User Policy B (\"Explicit Deny s3:PutObject\"), and an S3 Bucket Policy C (\"Allow s3:PutObject\" for that user). What happens when the user calls s3:PutObject?",
    "options": [
      "Allowed, because Bucket Policy C is closest to the resource",
      "Allowed, because two Allow policies outvote one Deny policy",
      "Denied, because an Explicit Deny in any applicable policy always overrides all Allows",
      "Allowed only if MFA is enabled on the user"
    ],
    "correctIndex": 2,
    "explanation": "AWS IAM evaluation starts with an implicit deny, checks for any explicit deny across all applicable policies (identity, resource, SCP, boundaries), and stops immediately as Denied if any Explicit Deny matches—regardless of any Allow statements."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "A TCP Reno connection has MSS = 1 KB, ssthresh = 16 KB, and cwnd = 16 KB. After 2 consecutive RTTs of successful ACKs without loss, a retransmission timeout occurs. What are ssthresh and cwnd immediately after the timeout?",
    "options": [
      "ssthresh = 9 KB, cwnd = 1 KB",
      "ssthresh = 9 KB, cwnd = 9 KB",
      "ssthresh = 8 KB, cwnd = 1 KB",
      "ssthresh = 18 KB, cwnd = 1 KB"
    ],
    "correctIndex": 0,
    "explanation": "Since cwnd >= ssthresh (16 KB), TCP is in Congestion Avoidance, increasing cwnd by 1 MSS (1 KB) per RTT: after 2 RTTs, cwnd = 18 KB. On a timeout, TCP sets ssthresh = cwnd / 2 = 9 KB and resets cwnd to 1 MSS = 1 KB."
  },
  {
    "topic_id": "cloud-networking-basics",
    "difficulty": "HARD",
    "statement": "A system has 3 identical processes, and each process requires at most 4 units of resource R to complete. What is the MINIMUM total number of units of R needed to guarantee the system is deadlock-free?",
    "options": [
      "9",
      "10",
      "11",
      "12"
    ],
    "correctIndex": 1,
    "explanation": "In the worst case, each of the 3 processes holds 4 - 1 = 3 units without being able to finish (3 * 3 = 9 units), causing deadlock. Adding 1 extra unit (9 + 1 = 10) guarantees at least one process acquires its 4th unit, finishes, and releases its resources."
  }
];
