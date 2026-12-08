import math
import random
from fractions import Fraction
from common import load_deficits, grid_idx, fmt_num, numeric_distractors, unique_options, ratio_distractors, frac_distractors, make_q, write_topic


def gen_hcf_lcm(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Least number leaving constant negative remainder (divisors d1,d2,d3 leaving r1,r2,r3 where di-ri=k) (HARD)
            triples = [(12, 15, 18), (15, 20, 25), (12, 18, 24), (16, 20, 24), (18, 24, 30), (14, 21, 28)]
            ta, tb = grid_idx(s, len(triples), 5)
            d1, d2, d3 = triples[ta]
            k = 3 + tb
            mult = 1 + (s // (len(triples) * 5))
            lcm_v = math.lcm(d1, d2, d3)
            ans = lcm_v * mult - k
            r1, r2, r3 = d1 - k, d2 - k, d3 - k
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = (
                f"Find the {mult}{'st' if mult==1 else 'nd' if mult==2 else 'rd' if mult==3 else 'th'} smallest positive integer that leaves "
                f"remainders {r1}, {r2}, and {r3} when divided by {d1}, {d2}, and {d3} respectively."
            )
            items.append(make_q(
                "hcf-lcm", 0, stmt, opts, idx,
                f"Common deficit d_i - r_i = {k}. Answer = {mult} * LCM({d1},{d2},{d3}) - {k} = {mult}*{lcm_v} - {k} = {ans}.",
                [f"Divisors ({d1},{d2},{d3}), Remainders ({r1},{r2},{r3}), Common deficit={k}"],
                [
                    ("Compute LCM", f"LCM({d1},{d2},{d3}) = {lcm_v}"),
                    ("Subtract common deficit", f"{mult}*{lcm_v} - {k} = {ans}"),
                ],
                ["N = m * LCM(d_i) - (d_i - r_i)"], ans_str, "HARD"
            ))
        elif kind == 1:  # Number of pairs given Sum and HCF (HARD)
            h = 12 + s * 4
            S_vals = [10, 12, 14, 15, 16, 18, 20, 24]
            S = S_vals[s % len(S_vals)]
            total_sum = h * S
            pairs_count = sum(1 for a in range(1, S // 2 + 1) if math.gcd(a, S - a) == 1)
            ans_str = fmt_num(pairs_count)
            opts, idx = unique_options(ans_str, [str(max(1, pairs_count + d)) for d in (-1, 1, 2, 3, -2) if pairs_count + d > 0], rng)
            stmt = (
                f"The sum of two positive integers is {total_sum} and their HCF is {h}. "
                f"How many unordered pairs of such integers exist?"
            )
            items.append(make_q(
                "hcf-lcm", 0, stmt, opts, idx,
                f"Divide by HCF={h}: coprime positive pairs (a, b) with a + b = {S} and a <= b -> {pairs_count} pair(s).",
                [f"Sum={total_sum}, HCF={h}"],
                [
                    ("Reduce sum", f"a + b = {total_sum}/{h} = {S}, gcd(a, b) = 1"),
                    ("Count coprime unordered pairs", f"Count = {pairs_count}"),
                ],
                ["x = h*a, y = h*b with gcd(a,b)=1"], ans_str, "HARD"
            ))
        else:  # LCM = k * HCF and LCM + HCF = S -> given one number, find the other (MEDIUM)
            h = 12 + s * 3
            k = 12 if s % 2 == 0 else 15
            # Pick coprime (a, b) with a*b = k
            a, b = (3, 4) if k == 12 else (3, 5)
            n1 = h * a
            n2 = h * b
            lcm_v = h * k
            ans_str = fmt_num(n2)
            opts, idx = numeric_distractors(n2, rng)
            stmt = (
                f"The LCM of two numbers is {k} times their HCF, and the sum of LCM and HCF is {lcm_v + h}. "
                f"If one of the numbers is {n1}, find the other number."
            )
            items.append(make_q(
                "hcf-lcm", 0, stmt, opts, idx,
                f"({k}+1)*HCF = {lcm_v+h} -> HCF={h}, LCM={lcm_v}. Other = ({h}*{lcm_v})/{n1} = {n2}.",
                [f"LCM={k}*HCF, LCM+HCF={lcm_v+h}, Num1={n1}"],
                [
                    ("Solve for HCF & LCM", f"HCF = {lcm_v+h}/{k+1} = {h}, LCM = {lcm_v}"),
                    ("Use product identity", f"Num2 = {h}*{lcm_v}/{n1} = {n2}"),
                ],
                ["HCF * LCM = N1 * N2"], ans_str, "MEDIUM"
            ))
    return items


def gen_numbers(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Remainder of large power via modular arithmetic / Fermat (HARD)
            primes = [7, 11, 13, 17, 19, 23]
            p = primes[s % len(primes)]
            base = 2 + s + p
            if base % p == 0:
                base += 1
            exp = 100 + s * 17
            rem = pow(base, exp, p)
            ans_str = fmt_num(rem)
            cands = [str(x) for x in range(0, p) if x != rem]
            rng.shuffle(cands)
            opts, idx = unique_options(ans_str, cands, rng)
            stmt = f"What is the remainder when {base}^{exp} is divided by {p}?"
            items.append(make_q(
                "numbers", 0, stmt, opts, idx,
                f"Since gcd({base},{p})=1, by Fermat's Little Theorem {base}^{p-1} ≡ 1 (mod {p}); {exp} mod {p-1} = {exp % (p-1)} -> remainder = {rem}.",
                [f"Base={base}, Exp={exp}, Prime mod={p}"],
                [
                    ("Reduce base & exponent mod (p-1)", f"{base} ≡ {base%p} (mod {p}), exp mod {p-1} = {exp%(p-1)}"),
                    ("Compute residue", f"({base%p})^{exp%(p-1)} mod {p} = {rem}"),
                ],
                ["a^(p-1) ≡ 1 (mod p) for prime p"], ans_str, "HARD"
            ))
        elif kind == 1:  # Trailing zeroes in factorial sum/product (MEDIUM)
            n = 120 + s * 15
            z = 0
            p5 = 5
            while p5 <= n:
                z += n // p5
                p5 *= 5
            ans_str = fmt_num(z)
            opts, idx = numeric_distractors(z, rng)
            stmt = f"How many trailing zeroes are there in {n}! (factorial of {n})?"
            items.append(make_q(
                "numbers", 0, stmt, opts, idx,
                f"Legendre's formula for factor of 5 in {n}!: sum of floor({n}/5^k) = {z}.",
                [f"N = {n}"],
                [
                    ("Count powers of 5", f"floor({n}/5) + floor({n}/25) + ... = {z}"),
                ],
                ["Zeroes(n!) = sum_{k>=1} floor(n / 5^k)"], ans_str, "MEDIUM"
            ))
        else:  # Number of positive divisors (MEDIUM)
            N = 360 + s * 60
            cnt = sum(1 for d in range(1, N + 1) if N % d == 0)
            ans_str = fmt_num(cnt)
            opts, idx = numeric_distractors(cnt, rng)
            stmt = f"How many positive divisors (factors) does the integer {N} have?"
            items.append(make_q(
                "numbers", 0, stmt, opts, idx,
                f"From prime factorization of {N}, multiplying (exponent + 1) across primes gives {cnt} divisors.",
                [f"N = {N}"],
                [
                    ("Prime factorize N", f"Factorize {N} = prod p_i^e_i"),
                    ("Multiply (e_i + 1)", f"Total divisors = {cnt}"),
                ],
                ["d(N) = prod (e_i + 1)"], ans_str, "MEDIUM"
            ))
    return items


def gen_problems_on_numbers(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Two-digit reversal diff + sum -> find product or number (MEDIUM)
            u = 1 + (s % 5)
            t = u + 1 + (s // 5)
            num = 10 * t + u
            rev = 10 * u + t
            diff = num - rev
            prod = t * u
            ans_str = fmt_num(num)
            opts, idx = numeric_distractors(num, rng)
            stmt = (
                f"The difference between a two-digit number and the number formed by reversing its digits is {diff}, "
                f"and the product of its two digits is {prod}. If the tens digit exceeds the units digit, find the original number."
            )
            items.append(make_q(
                "problems-on-numbers", 0, stmt, opts, idx,
                f"t - u = {diff}/9 = {t-u} and t*u = {prod} -> t={t}, u={u} -> {num}.",
                [f"10t + u - (10u + t) = {diff}, t*u = {prod}"],
                [
                    ("Difference of digits", f"t - u = {diff}/9 = {t-u}"),
                    ("Find digits", f"With t*u={prod} and t-u={t-u}, (t, u) = ({t}, {u}) -> {num}"),
                ],
                ["(10t+u) - (10u+t) = 9(t - u)"], ans_str, "MEDIUM"
            ))
        elif kind == 1:  # Fraction num/den shift simultaneous eq (HARD)
            num0 = 3 + (s % 5)
            den0 = 7 + (s % 6)
            if math.gcd(num0, den0) > 1:
                den0 += 1
            a1 = 2 + s
            b1 = 3 + (s % 4)
            f1 = Fraction(num0 + a1, den0 + b1)
            a2 = 1 + (s % 2)
            b2 = 4 + (s % 3)
            f2 = Fraction(num0 - a2, den0 + b2)
            det = -f1.denominator * f2.numerator + f1.numerator * f2.denominator
            if det == 0:
                num0, den0 = 5, 11
                f1 = Fraction(num0 + a1, den0 + b1)
                f2 = Fraction(num0 - a2, den0 + b2)
            ans_val = num0 + den0
            ans_str = fmt_num(ans_val)
            opts, idx = numeric_distractors(ans_val, rng)
            stmt = (
                f"When {a1} is added to the numerator and {b1} to the denominator of a fraction N/D, it equals {f1.numerator}/{f1.denominator}. "
                f"When {a2} is subtracted from N and {b2} is added to D, it equals {f2.numerator}/{f2.denominator}. Find N + D."
            )
            items.append(make_q(
                "problems-on-numbers", 0, stmt, opts, idx,
                f"Solving the two linear equations gives N={num0}, D={den0}, so N + D = {num0+den0}.",
                [f"(N+{a1})/(D+{b1}) = {f1.numerator}/{f1.denominator}", f"(N-{a2})/(D+{b2}) = {f2.numerator}/{f2.denominator}"],
                [
                    ("Form linear system", f"Cross-multiply both rational equations"),
                    ("Solve for N and D", f"N = {num0}, D = {den0} -> N + D = {ans_val}"),
                ],
                ["Solve 2x2 linear equations in N and D"], ans_str, "HARD"
            ))
        else:  # Product + sum of squares of 3 consecutive integers -> find largest (MEDIUM)
            x = 6 + s * 2
            s_sq = (x - 1) ** 2 + x ** 2 + (x + 1) ** 2
            ans = x + 1
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = (
                f"The sum of the squares of three consecutive positive integers is {s_sq}. What is the largest of the three integers?"
            )
            items.append(make_q(
                "problems-on-numbers", 0, stmt, opts, idx,
                f"3x^2 + 2 = {s_sq} -> x^2 = {(s_sq-2)//3} -> x = {x}, so largest = {ans}.",
                [f"(x-1)^2 + x^2 + (x+1)^2 = {s_sq}"],
                [
                    ("Simplify identity", f"3x^2 + 2 = {s_sq} => x^2 = {(s_sq-2)//3} => x = {x}"),
                    ("Largest integer", f"x + 1 = {ans}"),
                ],
                ["(x-1)^2 + x^2 + (x+1)^2 = 3x^2 + 2"], ans_str, "MEDIUM"
            ))
    return items


def gen_problems_on_ages(need, rng):
    items = []
    for i in range(need):
        kind = i % 2
        s = i // 2
        if kind == 0:  # Past ratio vs future ratio -> find difference or age (MEDIUM)
            t1 = 4 + s * 2
            t2 = 6 + (s % 4) * 2
            u = 4 + (s % 4) * 2
            v = 7 + (s % 3) * 2
            mul = 2 + (s % 4)
            a_now = u * mul + t1
            b_now = v * mul + t1
            a_fut = a_now + t2
            b_fut = b_now + t2
            g = math.gcd(a_fut, b_fut)
            c, d = a_fut // g, b_fut // g
            ans_str = fmt_num(b_now, " years")
            opts, idx = numeric_distractors(b_now, rng, unit=" years")
            stmt = (
                f"{t1} years ago, the ages of Arun and Bala were in the ratio {u}:{v}. "
                f"{t2} years from now, their ages will be in the ratio {c}:{d}. What is Bala's present age?"
            )
            items.append(make_q(
                "problems-on-ages", 0, stmt, opts, idx,
                f"({u}x + {t1+t2}) / ({v}x + {t1+t2}) = {c}/{d} gives x = {mul}, so Bala's age = {v}*{mul} + {t1} = {ans_str}.",
                [f"Past (-{t1}y): {u}:{v}; Future (+{t2}y): {c}:{d}"],
                [
                    ("Set past age = ux, vx", f"({u}x+{t1+t2})/({v}x+{t1+t2}) = {c}/{d}"),
                    ("Solve for x and Bala's present age", f"x={mul} -> Bala = {v}*{mul}+{t1} = {ans_str}"),
                ],
                ["(u*x + t1 + t2) / (v*x + t1 + t2) = c / d"], ans_str, "MEDIUM"
            ))
        else:  # Family average shifts with marriage/childbirth (HARD)
            n_fam = 4 + (s % 3)
            yrs = 5 + (s % 4)
            avg_old = 20 + s * 2
            baby_age = 1 + (s % 3)
            # Sum now = n_fam*(avg_old + yrs) + baby_age
            # Actually solve for marriage/child age or current average
            new_sum = n_fam * (avg_old + yrs) + baby_age
            new_avg = Fraction(new_sum, n_fam + 1)
            ans_str = fmt_num(new_avg, " years")
            opts, idx = numeric_distractors(new_avg, rng, unit=" years")
            stmt = (
                f"{yrs} years ago, the average age of a {n_fam}-member family was {avg_old} years. "
                f"A baby was born in the interim and is now {baby_age} year(s) old. What is the present average age of the {n_fam+1}-member family?"
            )
            items.append(make_q(
                "problems-on-ages", 0, stmt, opts, idx,
                f"Original sum = {n_fam*avg_old}; after {yrs}y those {n_fam} total {n_fam*(avg_old+yrs)}; with baby ({baby_age}), avg = {new_sum}/{n_fam+1} = {ans_str}.",
                [f"N={n_fam}, {yrs}y ago avg={avg_old}, baby={baby_age}y"],
                [
                    ("Grow original members' sum", f"{n_fam}*({avg_old}+{yrs}) = {n_fam*(avg_old+yrs)}"),
                    ("Add baby and divide", f"({n_fam*(avg_old+yrs)} + {baby_age}) / {n_fam+1} = {ans_str}"),
                ],
                ["New Avg = (N*(Old_Avg + t) + Baby) / (N + 1)"], ans_str, "HARD"
            ))
    return items


def gen_decimal_fraction(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Recurring decimal addition/subtraction as exact p/q (HARD)
            ag, bg, cg = grid_idx(s, 7, 7, 7)
            a = 1 + ag
            b = 2 + bg
            c = 1 + cg
            v1 = Fraction(10 * a + b, 99)
            v2 = Fraction(10 * b + c - b, 90)
            v3 = Fraction(c, 9)
            tot = v1 + v2 - v3
            if tot <= 0:
                a += 2
                v1 = Fraction(10 * a + b, 99)
                tot = v1 + v2 - v3
            ans_str = f"{tot.numerator}/{tot.denominator}" if tot.denominator != 1 else str(tot.numerator)
            opts, idx = frac_distractors(tot, rng)
            stmt = f"Express the value of 0.{a}{b}(bar on {a}{b}) + 0.{b}{c}(bar on {c}) - 0.{c}(bar on {c}) as a simplified fraction."
            items.append(make_q(
                "decimal-fraction", 0, stmt, opts, idx,
                f"{10*a+b}/99 + ({10*b+c}-{b})/90 - {c}/9 = {ans_str}.",
                [f"0.{a}{b}bar = {10*a+b}/99", f"0.{b}{c}bar({c}) = ({10*b+c}-{b})/90", f"0.{c}bar = {c}/9"],
                [
                    ("Convert recurring decimals to fractions", f"{fmt_num(v1)} + {fmt_num(v2)} - {fmt_num(v3)}"),
                    ("Combine and reduce", ans_str),
                ],
                ["0.ab_bar = ab/99; 0.a(b_bar) = (ab - a)/90"], ans_str, "HARD"
            ))
        elif kind == 1:  # Cube identity (a^3 + b^3)/(a^2 - ab + b^2) with decimals (MEDIUM)
            a_int = 12 + s * 3
            b_int = 7 + s * 2
            a = Fraction(a_int, 10)
            b = Fraction(b_int, 10)
            ans = a + b if i % 2 == 0 else a - b
            if i % 2 == 1 and ans <= 0:
                a_int += 20
                a = Fraction(a_int, 10)
                ans = a - b
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            a_s, b_s = fmt_num(a), fmt_num(b)
            if i % 2 == 0:
                stmt = f"Evaluate: ({a_s}^3 + {b_s}^3) / ({a_s}^2 - {a_s}*{b_s} + {b_s}^2)"
                formula = "(a^3 + b^3)/(a^2 - ab + b^2) = a + b"
            else:
                stmt = f"Evaluate: ({a_s}^3 - {b_s}^3) / ({a_s}^2 + {a_s}*{b_s} + {b_s}^2)"
                formula = "(a^3 - b^3)/(a^2 + ab + b^2) = a - b"
            items.append(make_q(
                "decimal-fraction", 0, stmt, opts, idx,
                f"Using identity {formula}, result = {ans_str}.",
                [f"a={a_s}, b={b_s}"],
                [
                    ("Recognize algebraic identity", formula),
                    ("Substitute values", f"{ans_str}"),
                ],
                [formula], ans_str, "MEDIUM"
            ))
        else:  # Continued fraction evaluation (MEDIUM)
            xg, yg, zg = grid_idx(s, 4, 4, 4)
            x, y, z = 1 + xg, 2 + yg, 2 + zg
            val = Fraction(x) + Fraction(1, Fraction(y) + Fraction(1, z))
            ans_str = f"{val.numerator}/{val.denominator}"
            opts, idx = frac_distractors(val, rng)
            stmt = f"Simplify the continued fraction: {x} + 1 / ({y} + 1 / {z})"
            items.append(make_q(
                "decimal-fraction", 0, stmt, opts, idx,
                f"Inner: {y} + 1/{z} = {y*z+1}/{z}; reciprocal = {z}/{y*z+1}; add {x} = {ans_str}.",
                [f"{x} + 1/({y} + 1/{z})"],
                [
                    ("Evaluate bottom fraction", f"{y} + 1/{z} = {y*z+1}/{z}"),
                    ("Invert and add", f"{x} + {z}/{y*z+1} = {ans_str}"),
                ],
                ["Evaluate continued fractions bottom-up"], ans_str, "MEDIUM"
            ))
    return items


def gen_simplification(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Telescoping partial fraction sum: sum_{k=a}^b 1/(k(k+d)) (HARD)
            d = 1 + (s % 3)
            start = 2 + (s % 5)
            steps_n = 10 + (s % 6) * 5
            # Terms at start, start+d, ..., start + (steps_n-1)*d
            last_k = start + (steps_n - 1) * d
            ans = (Fraction(1, start) - Fraction(1, last_k + d)) / d
            ans_str = f"{ans.numerator}/{ans.denominator}"
            cands = [f"{ans.numerator+k}/{ans.denominator}" for k in (-2, -1, 1, 2, 3) if ans.numerator + k > 0]
            opts, idx = unique_options(ans_str, cands, rng)
            t1 = f"1/({start}*{start+d})"
            t2 = f"1/({start+d}*{start+2*d})"
            tlast = f"1/({last_k}*{last_k+d})"
            stmt = f"Find the exact sum of the series: {t1} + {t2} + ... + {tlast}"
            items.append(make_q(
                "simplification", 0, stmt, opts, idx,
                f"Decompose 1/(k(k+{d})) = (1/{d})*(1/k - 1/(k+{d})); terms telescope to (1/{d})*(1/{start} - 1/{last_k+d}) = {ans_str}.",
                [f"Step={d}, First={start}, Last_end={last_k+d}"],
                [
                    ("Partial fraction split", f"(1/{d})*(1/k - 1/(k+{d}))"),
                    ("Telescope middle terms", f"(1/{d})*(1/{start} - 1/{last_k+d}) = {ans_str}"),
                ],
                ["sum 1/(k(k+d)) = (1/d)*(1/first - 1/last)"], ans_str, "HARD"
            ))
        elif kind == 1:  # (a+b)^2 + (a-b)^2 over a^2 + b^2 or difference (MEDIUM)
            a = 17 + s * 3
            b = 9 + s * 2
            mode = i % 2
            if mode == 0:
                ans = 2
                stmt = f"Simplify: (({a} + {b})^2 + ({a} - {b})^2) / ({a}^2 + {b}^2)"
                wrongs = ["1", "4", fmt_num(Fraction(a, b))]
                expl = "Using (a+b)^2 + (a-b)^2 = 2(a^2 + b^2), numerator/denominator simplifies directly to 2."
            else:
                ans = 4
                stmt = f"Simplify: (({a} + {b})^2 - ({a} - {b})^2) / ({a} * {b})"
                wrongs = ["1", "2", "8"]
                expl = "Using (a+b)^2 - (a-b)^2 = 4ab, dividing by ab simplifies directly to 4."
            ans_str = str(ans)
            opts, idx = unique_options(ans_str, wrongs, rng)
            items.append(make_q(
                "simplification", 0, stmt, opts, idx, expl, [f"a={a}, b={b}"],
                [("Apply algebraic identity", expl)],
                ["(a+b)^2 +- (a-b)^2 identities"], ans_str, "MEDIUM"
            ))
        else:  # Solving linear fraction expression with BODMAS + fractions (MEDIUM)
            a, b, c, d = 3 + (s % 4), 4 + (s % 3), 2 + (s % 5), 5 + (s % 3)
            # Evaluate (a/b + c/d) / (a/b - c/d) ensuring non-zero denom
            fa, fb = Fraction(a, b), Fraction(c, d)
            if fa == fb:
                fa += Fraction(1, 2)
            ans = (fa + fb) / abs(fa - fb)
            ans_str = f"{ans.numerator}/{ans.denominator}" if ans.denominator != 1 else str(ans.numerator)
            cands = [f"{ans.numerator+k}/{ans.denominator}" if ans.denominator != 1 else str(ans.numerator+k) for k in (-2, -1, 1, 2, 3) if ans.numerator + k > 0]
            opts, idx = unique_options(ans_str, cands, rng)
            stmt = f"Evaluate in lowest terms: ({fa.numerator}/{fa.denominator} + {fb.numerator}/{fb.denominator}) / |{fa.numerator}/{fa.denominator} - {fb.numerator}/{fb.denominator}|"
            items.append(make_q(
                "simplification", 0, stmt, opts, idx,
                f"Numerator = {fmt_num(fa+fb)}, Denominator = {fmt_num(abs(fa-fb))} -> quotient = {ans_str}.",
                [f"x={fa}, y={fb}"],
                [
                    ("Compute sum & difference", f"Sum={fa+fb}, |Diff|={abs(fa-fb)}"),
                    ("Divide", ans_str),
                ],
                ["(x + y) / |x - y|"], ans_str, "MEDIUM"
            ))
    return items


def gen_square_cube_root(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Smallest multiplier to make n a perfect cube (HARD)
            ag, bg, cg = grid_idx(s, 3, 3, 4)
            p1, p2 = [2, 3, 5][ag], [7, 11, 13][bg]
            e1 = 1 + (cg % 2)
            e2 = 1 + ((cg // 2) % 2)
            n = (p1 ** e1) * (p2 ** e2) * (17 if s >= 36 else 1)
            mult = (p1 ** ((3 - e1) % 3)) * (p2 ** ((3 - e2) % 3)) * ((17 ** 2) if s >= 36 else 1)
            ans_str = fmt_num(mult)
            opts, idx = numeric_distractors(mult, rng)
            stmt = f"Find the smallest positive integer by which {n} must be multiplied so that the product is a perfect cube."
            items.append(make_q(
                "square-cube-root", 0, stmt, opts, idx,
                f"Factorize {n}; pad every prime exponent up to the next multiple of 3 -> smallest multiplier = {mult}.",
                [f"N = {n}"],
                [
                    ("Prime factorize", f"Decompose {n} into prime powers"),
                    ("Complete exponents mod 3", f"Required multiplier = {mult}"),
                ],
                ["For perfect cube, every prime exponent must be divisible by 3"], ans_str, "HARD"
            ))
        elif kind == 1:  # Infinite nested radical sqrt(k + sqrt(k + ...)) = m (MEDIUM)
            m = 3 + s
            k = m * (m - 1)
            ans_str = fmt_num(m)
            opts, idx = numeric_distractors(m, rng)
            stmt = f"Evaluate the infinite nested radical: sqrt({k} + sqrt({k} + sqrt({k} + ...)))"
            items.append(make_q(
                "square-cube-root", 0, stmt, opts, idx,
                f"Let x = sqrt({k}+x) -> x^2 - x - {k} = 0 -> (x - {m})(x + {m-1}) = 0. Since x > 0, x = {m}.",
                [f"x = sqrt({k} + x), x > 0"],
                [
                    ("Square both sides", f"x^2 - x - {k} = 0"),
                    ("Factorize positive root", f"(x - {m})(x + {m-1}) = 0 => x = {m}"),
                ],
                ["sqrt(m*(m-1) + sqrt(...)) = m"], ans_str, "MEDIUM"
            ))
        else:  # Nested finite radical backwards evaluation (MEDIUM)
            r1 = 4 + s
            n3 = r1 * r1
            r2 = r1 + 3 + (s % 4)
            n2 = r2 * r2 - r1
            r3 = r2 + 2 + (s % 3)
            n1 = r3 * r3 - r2
            ans_str = fmt_num(r3)
            opts, idx = numeric_distractors(r3, rng)
            stmt = f"Evaluate: sqrt({n1} + sqrt({n2} + sqrt({n3})))"
            items.append(make_q(
                "square-cube-root", 0, stmt, opts, idx,
                f"sqrt({n3})={r1} -> sqrt({n2}+{r1})={r2} -> sqrt({n1}+{r2})={r3}.",
                [f"Inner={n3}, Mid={n2}, Outer={n1}"],
                [
                    ("Evaluate inside out", f"sqrt({n3})={r1} -> sqrt({n2+r1})={r2} -> sqrt({n1+r2})={r3}"),
                ],
                ["Resolve nested radicals from innermost root outward"], ans_str, "MEDIUM"
            ))
    return items


def gen_surds_indices(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Exponential equation with different bases -> solve x (HARD)
            base = 2 if s % 2 == 0 else 3
            p_right = 3 if base == 2 else 2
            right_val = base ** p_right
            x = 3 + s
            a = 2 + (s % 3)
            c = 1
            # Make (a - p_right*c)*x = p_right*d - b
            diff_coef = a - p_right * c
            if diff_coef == 0:
                a += 1
                diff_coef = a - p_right * c
            d = 2 + (s % 4)
            b = p_right * d - diff_coef * x
            sign_b = f"+ {b}" if b >= 0 else f"- {abs(b)}"
            ans_str = fmt_num(x)
            opts, idx = numeric_distractors(x, rng)
            stmt = f"Solve for x: {base}^({a}x {sign_b}) = {right_val}^(x + {d})"
            items.append(make_q(
                "surds-indices", 0, stmt, opts, idx,
                f"Rewrite {right_val} = {base}^{p_right}: {a}x {sign_b} = {p_right}(x + {d}) -> x = {x}.",
                [f"{base}^({a}x{sign_b}) = ({base}^{p_right})^(x+{d})"],
                [
                    ("Equate exponents of common base", f"{a}x {sign_b} = {p_right}x + {p_right*d}"),
                    ("Solve linear equation", f"x = {x}"),
                ],
                ["a^u = a^v => u = v"], ans_str, "HARD"
            ))
        elif kind == 1:  # Rationalizing conjugate sum (1/(sqrt(n+1)+sqrt(n)) + ...) (HARD)
            ag, bg = grid_idx(s, 4, 5)
            r_start = 2 + ag
            r_end = r_start + 2 + bg
            start_sq = r_start * r_start
            end_val = r_end * r_end - 1
            ans = r_end - r_start
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = (
                f"Evaluate the telescoping sum: 1/(sqrt({start_sq}) + sqrt({start_sq+1})) + 1/(sqrt({start_sq+1}) + sqrt({start_sq+2})) "
                f"+ ... + 1/(sqrt({end_val}) + sqrt({end_val+1}))"
            )
            items.append(make_q(
                "surds-indices", 0, stmt, opts, idx,
                f"Each 1/(sqrt(k)+sqrt(k+1)) = sqrt(k+1)-sqrt(k); telescoping gives sqrt({end_val+1}) - sqrt({start_sq}) = {ans}.",
                [f"First={start_sq}, Last={end_val+1}"],
                [
                    ("Rationalize general term", "1/(sqrt(k+1)+sqrt(k)) = sqrt(k+1) - sqrt(k)"),
                    ("Telescope bounds", f"sqrt({end_val+1}) - sqrt({start_sq}) = {ans}"),
                ],
                ["Telescoping conjugate sum = sqrt(last+1) - sqrt(first)"], ans_str, "HARD"
            ))
        else:  # a^x = b^y = c^z -> find relation or exponent (MEDIUM)
            pow_map = [(16, 4, 3, 8), (27, 3, 2, 9), (32, 5, 3, 8), (81, 4, 3, 27), (125, 3, 2, 25), (64, 6, 5, 32)]
            bA, dA, nA, vA = pow_map[s % len(pow_map)]
            bB, dB, nB, vB = pow_map[(s + 1) % len(pow_map)]
            k_m = 2 + s
            val = vA * k_m + vB
            ans_str = fmt_num(val)
            opts, idx = numeric_distractors(val, rng)
            stmt = f"Evaluate: {k_m} * ({bA})^({nA}/{dA}) + ({bB})^({nB}/{dB})"
            items.append(make_q(
                "surds-indices", 0, stmt, opts, idx,
                f"{bA}^({nA}/{dA}) = {vA} and {bB}^({nB}/{dB}) = {vB} -> {k_m}*{vA} + {vB} = {val}.",
                [f"Term1: {k_m}*{bA}^({nA}/{dA})", f"Term2: {bB}^({nB}/{dB})"],
                [
                    ("Evaluate fractional exponents", f"{vA} and {vB}"),
                    ("Compute weighted sum", f"{k_m}*{vA} + {vB} = {val}"),
                ],
                ["a^(p/q) = (a^(1/q))^p"], ans_str, "MEDIUM"
            ))
    return items


def gen_logarithm(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Telescoping change-of-base product (HARD)
            ag, bg = grid_idx(s, 5, 4)
            base_start = 2 + ag
            k_pow = 3 + bg
            end_val = base_start ** k_pow
            ans_str = fmt_num(k_pow)
            opts, idx = numeric_distractors(k_pow, rng)
            stmt = (
                f"Evaluate the product: log_{base_start}({base_start+1}) * log_{base_start+1}({base_start+2}) "
                f"* ... * log_{end_val-1}({end_val})"
            )
            items.append(make_q(
                "logarithm", 0, stmt, opts, idx,
                f"By change of base log_a(b) = ln(b)/ln(a), everything telescopes to log_{base_start}({end_val}) = {k_pow}.",
                [f"Base start={base_start}, Final arg={end_val} = {base_start}^{k_pow}"],
                [
                    ("Apply change of base", "ln(b)/ln(a) cancels adjacent terms"),
                    ("Evaluate surviving log", f"log_{base_start}({end_val}) = {k_pow}"),
                ],
                ["log_a(b) * log_b(c) = log_a(c)"], ans_str, "HARD"
            ))
        elif kind == 1:  # Number of digits in a^b given log10(2), log10(3), log10(5) (HARD)
            choices = [
                (2, 64, 0.3010), (3, 40, 0.4771), (5, 50, 0.6990), (6, 30, 0.7781),
                (12, 20, 1.0792), (15, 25, 1.1761), (18, 22, 1.2553), (24, 18, 1.3802),
            ]
            b, exp, l10 = choices[s % len(choices)]
            exp = exp + (s // len(choices)) * 5
            digits = int(exp * l10) + 1
            ans_str = fmt_num(digits)
            opts, idx = numeric_distractors(digits, rng)
            stmt = f"Given log10({b}) ≈ {l10:.4f}, how many digits are in {b}^{exp}?"
            items.append(make_q(
                "logarithm", 0, stmt, opts, idx,
                f"floor({exp} * {l10:.4f}) + 1 = floor({exp*l10:.3f}) + 1 = {digits} digits.",
                [f"Number = {b}^{exp}, log10({b}) = {l10:.4f}"],
                [
                    ("Compute log10(N)", f"{exp} * {l10:.4f} = {exp*l10:.4f}"),
                    ("Count digits", f"floor({exp*l10:.4f}) + 1 = {digits}"),
                ],
                ["Digits(N) = floor(log10(N)) + 1"], ans_str, "HARD"
            ))
        else:  # Log equation log_b(x + a) + log_b(x - a) = c (MEDIUM)
            base = 2 + (s // 4)
            p = 3 + (s % 4)
            x = 4 + s * 2
            a = 1 + (s % 3)
            # Clean log equation: log_base(2x + k) = p where 2x + k = base^p
            rhs = base ** p
            k_off = rhs - 2 * x
            sign_k = f"+ {k_off}" if k_off >= 0 else f"- {abs(k_off)}"
            ans_str = fmt_num(x)
            opts, idx = numeric_distractors(x, rng)
            stmt = f"Solve for x: log_{base}(2x {sign_k}) = {p}"
            items.append(make_q(
                "logarithm", 0, stmt, opts, idx,
                f"2x {sign_k} = {base}^{p} = {rhs} -> 2x = {2*x} -> x = {x}.",
                [f"Base={base}, Exponent={p}"],
                [
                    ("Convert to exponential form", f"2x {sign_k} = {rhs}"),
                    ("Solve for x", f"x = {x}"),
                ],
                ["log_b(M) = p <=> M = b^p"], ans_str, "MEDIUM"
            ))
    return items


def gen_progressions(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Sum of first n terms ratio given -> ratio of m-th terms in two APs (HARD)
            c1, c2 = 3 + (s % 4), 2 + (s % 5)
            d1, d2 = 5 + (s % 4), 7 + (s % 3)
            m = 6 + (s % 6)
            # S_n / S'_n = (c1*n + c2)/(d1*n + d2) -> substitute n = 2m - 1 for T_m / T'_m
            n_sub = 2 * m - 1
            num = c1 * n_sub + c2
            den = d1 * n_sub + d2
            ratio = Fraction(num, den)
            ans_str = f"{ratio.numerator}:{ratio.denominator}"
            cands = [f"{ratio.numerator+k}:{ratio.denominator}" for k in (-2, -1, 1, 2) if ratio.numerator + k > 0]
            opts, idx = unique_options(ans_str, cands, rng)
            stmt = (
                f"The ratio of the sum of the first n terms of two Arithmetic Progressions is ({c1}n + {c2}) : ({d1}n + {d2}). "
                f"What is the ratio of their {m}th terms?"
            )
            items.append(make_q(
                "progressions-ap-gp-hp", 0, stmt, opts, idx,
                f"Substitute n = 2*{m} - 1 = {n_sub}: ({c1}*{n_sub}+{c2}) : ({d1}*{n_sub}+{d2}) = {ans_str}.",
                [f"Sum ratio = ({c1}n+{c2})/({d1}n+{d2}), target term m={m}"],
                [
                    ("Apply n = 2m - 1 rule", f"n = 2({m}) - 1 = {n_sub}"),
                    ("Evaluate and simplify", f"{num}:{den} = {ans_str}"),
                ],
                ["T_m / T'_m = S_{2m-1} / S'_{2m-1}"], ans_str, "HARD"
            ))
        elif kind == 1:  # Infinite GP sum + second term -> find first term or sum of squares (HARD)
            r = Fraction(1, 2 + (s % 4))
            a = (6 + (s % 5)) * (r.denominator ** 2)
            S_inf = Fraction(a, 1 - r)
            S_sq_inf = Fraction(a * a, 1 - r * r)
            t2 = a * r
            ans_str = fmt_num(S_inf)
            opts, idx = numeric_distractors(S_inf, rng)
            stmt = (
                f"In an infinite Geometric Progression, the first term is {a} and the second term is {fmt_num(t2)}. "
                f"Find the sum to infinity of the series."
            )
            items.append(make_q(
                "progressions-ap-gp-hp", 0, stmt, opts, idx,
                f"Common ratio r = {fmt_num(t2)}/{a} = 1/{r.denominator}; S_inf = {a} / (1 - 1/{r.denominator}) = {ans_str}.",
                [f"a={a}, T2={fmt_num(t2)}"],
                [
                    ("Find common ratio r", f"r = {fmt_num(t2)}/{a} = {fmt_num(r)}"),
                    ("Infinite sum formula", f"S_inf = {a}/(1 - {fmt_num(r)}) = {ans_str}"),
                ],
                ["S_inf = a / (1 - r) for |r| < 1"], ans_str, "MEDIUM"
            ))
        else:  # Harmonic / Arithmetic-Geometric or number of terms in AP between bounds divisible by k (MEDIUM)
            a = 100 + (s % 5) * 10
            b = 450 + (s % 5) * 50
            k = 7 + (s % 4) * 2
            first = ((a + k - 1) // k) * k
            last = (b // k) * k
            cnt = (last - first) // k + 1
            total = cnt * (first + last) // 2
            ans_str = fmt_num(total)
            opts, idx = numeric_distractors(total, rng)
            stmt = f"Find the sum of all integers between {a} and {b} (inclusive) that are divisible by {k}."
            items.append(make_q(
                "progressions-ap-gp-hp", 0, stmt, opts, idx,
                f"First multiple = {first}, last = {last}, count = {cnt}, sum = ({cnt}/2)*({first}+{last}) = {total}.",
                [f"Range [{a}, {b}], divisor={k}"],
                [
                    ("Find endpoints & count", f"first={first}, last={last}, n={cnt}"),
                    ("Sum AP", f"{cnt}*({first}+{last})/2 = {total}"),
                ],
                ["S_n = (n/2)*(first + last)"], ans_str, "MEDIUM"
            ))
    return items


def gen_quadratic(need, rng):
    items = []
    for i in range(need):
        kind = i % 2
        s = i // 2
        if kind == 0:  # Alpha^3 + Beta^3 or alpha^2/beta + beta^2/alpha (HARD)
            r1 = 2 + s
            r2 = r1 + 1 + (s % 5)
            S = r1 + r2
            P = r1 * r2
            ans = r1 ** 3 + r2 ** 3
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = f"If alpha and beta are the roots of x^2 - {S}x + {P} = 0, find the value of alpha^3 + beta^3."
            items.append(make_q(
                "algebra-quadratic-equations", 0, stmt, opts, idx,
                f"alpha+beta={S}, alpha*beta={P}. alpha^3+beta^3 = {S}^3 - 3*{P}*{S} = {ans}.",
                [f"alpha + beta = {S}, alpha * beta = {P}"],
                [
                    ("Apply Newton/cube identity", f"(a+b)^3 - 3ab(a+b) = {S}^3 - 3*{P}*{S} = {ans}"),
                ],
                ["alpha^3 + beta^3 = (alpha+beta)^3 - 3*alpha*beta*(alpha+beta)"], ans_str, "HARD"
            ))
        else:  # Real/equal roots discriminant k value (MEDIUM)
            a = 1 + (s % 3)
            m = 2 + s
            k_pos = 2 * a * m
            c_val = a * m * m
            ans_str = fmt_num(k_pos)
            opts, idx = numeric_distractors(k_pos, rng)
            stmt = f"For what positive value of k does the quadratic equation {a}x^2 - kx + {c_val} = 0 have equal real roots?"
            items.append(make_q(
                "algebra-quadratic-equations", 0, stmt, opts, idx,
                f"Discriminant k^2 - 4*{a}*{c_val} = 0 -> k^2 = {k_pos*k_pos} -> k = {k_pos}.",
                [f"a={a}, b=-k, c={c_val}, D=0"],
                [
                    ("Set b^2 - 4ac = 0", f"k^2 = 4*{a}*{c_val} = {4*a*c_val}"),
                    ("Take positive root", f"k = {k_pos}"),
                ],
                ["b^2 - 4ac = 0"], ans_str, "MEDIUM"
            ))
    return items


def gen_pnc(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Distinct arrangements with vowels always together OR never together (HARD)
            words = ["PLACEMENT", "SOFTWARE", "DATABASE", "ALGORITHM", "COMPUTER", "ENGINEERING", "ANALYTICS", "COMPILER", "NETWORK", "SECURITY"]
            w = words[s % len(words)]
            # Let's use clean word permutation or committee with >=k women!
            # Actually multinomial word permutation with exact vowel-together or no-two-vowels-together is 100% deterministic in Python!
            from collections import Counter
            vowels = set("AEIOU")
            n = len(w)
            freq = Counter(w)
            v_cnt = sum(1 for c in w if c in vowels)
            c_cnt = n - v_cnt
            # Total distinct permutations
            def fact_denom(cnts):
                d = 1
                for v in cnts.values():
                    d *= math.factorial(v)
                return d
            # Vowels never adjacent (only if c_cnt + 1 >= v_cnt)
            c_freq = Counter(ch for ch in w if ch not in vowels)
            v_freq = Counter(ch for ch in w if ch in vowels)
            c_ways = math.factorial(c_cnt) // fact_denom(c_freq)
            v_ways = math.factorial(v_cnt) // fact_denom(v_freq)
            if (s // len(words)) % 2 == 0:
                ans = (math.factorial(c_cnt + 1) // fact_denom(c_freq)) * v_ways
                cond = "all vowels appear together"
                expl = f"Bundle {v_cnt} vowels into 1 block: {c_cnt+1} items give {math.factorial(c_cnt+1)//fact_denom(c_freq)} arrangements, times {v_ways} internal vowel arrangements = {ans}."
            else:
                ans = c_ways * math.perm(c_cnt + 1, v_cnt) // fact_denom(v_freq)
                cond = "no two vowels are adjacent"
                expl = f"Arrange {c_cnt} consonants ({c_ways} ways), then place {v_cnt} vowels in {c_cnt+1} gaps ({math.perm(c_cnt+1, v_cnt)//fact_denom(v_freq)} ways) -> {ans}."
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = f"In how many distinct ways can the letters of the word '{w}' be arranged such that {cond}?"
            items.append(make_q(
                "permutation-and-combination", 0, stmt, opts, idx, expl,
                [f"Word={w} (len={n}, vowels={v_cnt}, consonants={c_cnt})"],
                [("Apply grouping/gap method", expl)],
                ["Divide by k! for repeated letters"], ans_str, "HARD"
            ))
        elif kind == 1:  # Committee formation with "at least k" constraint (MEDIUM)
            men = 5 + s
            women = 4 + (s % 3)
            k_tot = 5
            min_w = 2 + (s % 2)
            ans = sum(math.comb(women, w_sel) * math.comb(men, k_tot - w_sel) for w_sel in range(min_w, min(women, k_tot) + 1))
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = (
                f"From {men} male engineers and {women} female engineers, a {k_tot}-member architecture review committee "
                f"must be formed with at least {min_w} female engineers. How many different committees are possible?"
            )
            items.append(make_q(
                "permutation-and-combination", 0, stmt, opts, idx,
                f"Sum C({women}, w) * C({men}, {k_tot}-w) for w >= {min_w} = {ans}.",
                [f"Men={men}, Women={women}, Size={k_tot}, Min women={min_w}"],
                [("Sum valid cases", f"w = {min_w}..{min(women, k_tot)} -> {ans}")],
                ["Sum C(W, i)*C(M, K-i)"], ans_str, "MEDIUM"
            ))
        else:  # Non-negative integer solutions / circular seating (HARD)
            n_sum = 8 + s
            k_vars = 3 + (s % 2)
            # Positive integer solutions to x1 + ... + xk = n_sum
            ans = math.comb(n_sum - 1, k_vars - 1)
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            vars_s = " + ".join(f"x{j+1}" for j in range(k_vars))
            stmt = f"How many positive integer solutions exist for the equation {vars_s} = {n_sum}?"
            items.append(make_q(
                "permutation-and-combination", 0, stmt, opts, idx,
                f"By Stars and Bars for positive integers, C({n_sum}-1, {k_vars}-1) = C({n_sum-1}, {k_vars-1}) = {ans}.",
                [f"{vars_s} = {n_sum}, x_i >= 1"],
                [("Apply Stars and Bars", f"C({n_sum}-1, {k_vars}-1) = {ans}")],
                ["C(n - 1, k - 1)"], ans_str, "HARD"
            ))
    return items


def gen_probability(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Draws without replacement from urn (HARD)
            red = 4 + s
            blue = 3 + (s % 3)
            green = 2 + (s % 3)
            tot = red + blue + green
            if i % 2 == 0:
                p = Fraction(red * blue * green, math.comb(tot, 3))
                cond = "one of each color (1 red, 1 blue, 1 green)"
                num_w = red * blue * green
            else:
                p = 1 - Fraction(math.comb(blue + green, 3), math.comb(tot, 3))
                cond = "at least one red ball"
                num_w = math.comb(tot, 3) - math.comb(blue + green, 3)
            ans_str = f"{p.numerator}/{p.denominator}"
            opts, idx = frac_distractors(p, rng, proper_unit=True)
            stmt = (
                f"An urn contains {red} red, {blue} blue, and {green} green balls. Three balls are drawn simultaneously at random. "
                f"What is the probability of drawing {cond}?"
            )
            items.append(make_q(
                "probability", 0, stmt, opts, idx,
                f"Favorable ways = {num_w} out of C({tot},3) = {math.comb(tot,3)}, giving {ans_str}.",
                [f"Red={red}, Blue={blue}, Green={green}, Draw=3"],
                [
                    ("Total outcomes", f"C({tot}, 3) = {math.comb(tot, 3)}"),
                    ("Favorable probability", f"{num_w}/{math.comb(tot,3)} = {ans_str}"),
                ],
                ["P(E) = Favorable / Total"], ans_str, "HARD"
            ))
        elif kind == 1:  # Bayes / Conditional independent shooters hitting target (MEDIUM)
            pA = Fraction(2 + (s % 3), 5 + (s // 3))
            pB = Fraction(1 + (s % 3), 4 + ((s // 3) % 3))
            p = 1 - (1 - pA) * (1 - pB)
            ans_str = f"{p.numerator}/{p.denominator}"
            opts, idx = frac_distractors(p, rng, proper_unit=True)
            stmt = (
                f"Two independent servers A and B handle a request; server A succeeds with probability {pA.numerator}/{pA.denominator} "
                f"and server B with probability {pB.numerator}/{pB.denominator}. What is the probability that at least one succeeds?"
            )
            items.append(make_q(
                "probability", 0, stmt, opts, idx,
                f"1 - (1 - {pA})*(1 - {pB}) = {ans_str}.",
                [f"P(A)={pA}, P(B)={pB}"],
                [
                    ("Complement (both fail)", f"({1-pA}) * ({1-pB}) = {(1-pA)*(1-pB)}"),
                    ("Subtract from 1", ans_str),
                ],
                ["P(A U B) = 1 - P(A')P(B')"], ans_str, "MEDIUM"
            ))
        else:  # Two dice sum condition (MEDIUM)
            target = 4 + (s % 9)  # 4..12
            if s < 9:
                fav = sum(1 for d1 in range(1, 7) for d2 in range(1, 7) if d1 + d2 >= target)
                cond_txt = f"the sum of the outcomes is at least {target}"
            else:
                prod_t = 12 + (s - 9) * 3
                fav = sum(1 for d1 in range(1, 7) for d2 in range(1, 7) if d1 * d2 >= prod_t)
                cond_txt = f"the product of the outcomes is at least {prod_t}"
            p = Fraction(fav, 36)
            ans_str = f"{p.numerator}/{p.denominator}" if p.denominator != 1 else str(p.numerator)
            opts, idx = frac_distractors(p, rng, proper_unit=True)
            stmt = f"Two fair six-sided dice are rolled together. What is the probability that {cond_txt}?"
            items.append(make_q(
                "probability", 0, stmt, opts, idx,
                f"Out of 36 pairs, {fav} pairs satisfy the condition, so P = {fav}/36 = {ans_str}.",
                [f"Two dice (36 outcomes), {cond_txt}"],
                [("Count favorable pairs", f"{fav} out of 36 -> {ans_str}")],
                ["P = Favorable / 36"], ans_str, "MEDIUM"
            ))
    return items


def gen_set_theory(need, rng):
    items = []
    for i in range(need):
        kind = i % 2
        s = i // 2
        if kind == 0:  # 3-set inclusion-exclusion survey (HARD)
            only_A = 15 + (s % 5) * 2
            only_B = 12 + (s % 4) * 3
            only_C = 18 + (s % 3) * 2
            ab_only = 6 + (s % 4)
            bc_only = 5 + (s % 3)
            ca_only = 4 + (s % 5)
            abc = 3 + (s % 4)
            none_cnt = 10 + (s % 5) * 2
            U = only_A + only_B + only_C + ab_only + bc_only + ca_only + abc + none_cnt
            nA = only_A + ab_only + ca_only + abc
            nB = only_B + ab_only + bc_only + abc
            nC = only_C + bc_only + ca_only + abc
            nAB = ab_only + abc
            nBC = bc_only + abc
            nCA = ca_only + abc
            # Ask for "none of the three" given nA, nB, nC, nAB, nBC, nCA, abc, U!
            ans_str = fmt_num(none_cnt)
            opts, idx = numeric_distractors(none_cnt, rng)
            stmt = (
                f"In a survey of {U} students: {nA} read Math, {nB} read Physics, and {nC} read Chemistry. "
                f"{nAB} read Math & Physics, {nBC} read Physics & Chemistry, {nCA} read Math & Chemistry, "
                f"and {abc} read all three. How many students read none of the three subjects?"
            )
            items.append(make_q(
                "set-theory", 0, stmt, opts, idx,
                f"|A U B U C| = {nA}+{nB}+{nC} - ({nAB}+{nBC}+{nCA}) + {abc} = {U - none_cnt}. None = {U} - {U-none_cnt} = {none_cnt}.",
                [f"U={U}, |A|={nA}, |B|={nB}, |C|={nC}, pairs=({nAB},{nBC},{nCA}), all3={abc}"],
                [
                    ("Inclusion-Exclusion union", f"{nA}+{nB}+{nC} - {nAB} - {nBC} - {nCA} + {abc} = {U - none_cnt}"),
                    ("Subtract from universal set", f"{U} - {U - none_cnt} = {none_cnt}"),
                ],
                ["|A U B U C| = sum|X| - sum|X∩Y| + |A∩B∩C|"], ans_str, "HARD"
            ))
        else:  # 2-set at least one / only one (MEDIUM)
            U = 100 + (s % 6) * 20
            both = 20 + (s % 4) * 5
            nA = 55 + (s % 4) * 5
            nB = 45 + (s % 5) * 5
            neither = U - (nA + nB - both)
            if neither < 0:
                U += 40
                neither = U - (nA + nB - both)
            exactly_one = (nA - both) + (nB - both)
            ans_str = fmt_num(exactly_one)
            opts, idx = numeric_distractors(exactly_one, rng)
            stmt = (
                f"In an engineering cohort of {U} students, {nA} know Python, {nB} know Java, and {both} know both languages. "
                f"How many students know exactly one of the two languages?"
            )
            items.append(make_q(
                "set-theory", 0, stmt, opts, idx,
                f"Exactly one = |A| + |B| - 2*|A ∩ B| = {nA} + {nB} - 2*{both} = {exactly_one}.",
                [f"|A|={nA}, |B|={nB}, |A∩B|={both}"],
                [("Exclude intersection twice", f"{nA} + {nB} - 2*{both} = {exactly_one}")],
                ["Exactly One = |A| + |B| - 2|A ∩ B|"], ans_str, "MEDIUM"
            ))
    return items


def gen_area(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Uniform path inside/outside rectangle (HARD)
            L = 30 + (s % 6) * 10
            W = 20 + (s % 5) * 5
            w = 2 + (s % 3)
            area_path = (L + 2 * w) * (W + 2 * w) - L * W
            ans_str = fmt_num(area_path, " sq m")
            opts, idx = numeric_distractors(area_path, rng, unit=" sq m")
            stmt = (
                f"A rectangular lawn measures {L} m by {W} m. A uniform gravel path of width {w} m is laid all around its outside perimeter. "
                f"What is the area of the gravel path?"
            )
            items.append(make_q(
                "area", 0, stmt, opts, idx,
                f"Outer area ({L+2*w}*{W+2*w}) - inner ({L}*{W}) = {ans_str}.",
                [f"L={L}m, W={W}m, path width={w}m"],
                [
                    ("Outer dimensions", f"{L+2*w} m by {W+2*w} m -> area = {(L+2*w)*(W+2*w)} sq m"),
                    ("Subtract inner lawn", f"{(L+2*w)*(W+2*w)} - {L*W} = {ans_str}"),
                ],
                ["Path Area = 2w(L + W + 2w)"], ans_str, "HARD"
            ))
        elif kind == 1:  # Rhombus perimeter & one diagonal -> find area (HARD)
            triples = [(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (9, 40, 41)]
            a, b, c = triples[s % len(triples)]
            k = 1 + (s // len(triples))
            side = c * k
            d1 = 2 * a * k
            d2 = 2 * b * k
            perim = 4 * side
            area = (d1 * d2) // 2
            ans_str = fmt_num(area, " sq cm")
            opts, idx = numeric_distractors(area, rng, unit=" sq cm")
            stmt = (
                f"The perimeter of a rhombus is {perim} cm and one of its diagonals measures {d1} cm. Find the area of the rhombus."
            )
            items.append(make_q(
                "area", 0, stmt, opts, idx,
                f"Side = {side} cm, half-d1 = {a*k} cm -> half-d2 = sqrt({side}^2 - {a*k}^2) = {b*k} cm -> d2 = {d2} cm -> Area = {area} sq cm.",
                [f"Perimeter={perim} cm, d1={d1} cm"],
                [
                    ("Find second diagonal", f"Side={side}, d1/2={a*k} => d2/2={b*k} => d2={d2} cm"),
                    ("Area of rhombus", f"(1/2) * {d1} * {d2} = {ans_str}"),
                ],
                ["Area = (d1 * d2)/2, (d1/2)^2 + (d2/2)^2 = side^2"], ans_str, "HARD"
            ))
        else:  # Percentage change in area when L +x% and B -y% (MEDIUM)
            x = 20 + (s % 5) * 10
            y = 10 + (s % 4) * 5
            net = Fraction((100 + x) * (100 - y), 100) - 100
            sign = "increase" if net >= 0 else "decrease"
            abs_net = abs(net)
            if abs_net == 0:
                x += 10
                net = Fraction((100 + x) * (100 - y), 100) - 100
                abs_net = abs(net)
            ans_str = fmt_num(net, "%")
            opts, idx = numeric_distractors(net, rng, unit="%", positive_only=False)
            stmt = (
                f"If the length of a rectangle increases by {x}% and its breadth decreases by {y}%, "
                f"what is the net percentage change in its area (positive for increase, negative for decrease)?"
            )
            items.append(make_q(
                "area", 0, stmt, opts, idx,
                f"Net % = {x} - {y} - ({x}*{y})/100 = {ans_str}.",
                [f"L: +{x}%, B: -{y}%"],
                [("Apply successive % formula", f"{x} + (-{y}) + ({x}*(-{y}))/100 = {ans_str}")],
                ["Net % = x + y + xy/100"], ans_str, "MEDIUM"
            ))
    return items


def main():
    deficits = load_deficits()
    rng = random.Random(20261129)
    generators = {
        "hcf-lcm": gen_hcf_lcm,
        "numbers": gen_numbers,
        "problems-on-numbers": gen_problems_on_numbers,
        "problems-on-ages": gen_problems_on_ages,
        "decimal-fraction": gen_decimal_fraction,
        "simplification": gen_simplification,
        "square-cube-root": gen_square_cube_root,
        "surds-indices": gen_surds_indices,
        "logarithm": gen_logarithm,
        "progressions-ap-gp-hp": gen_progressions,
        "algebra-quadratic-equations": gen_quadratic,
        "permutation-and-combination": gen_pnc,
        "probability": gen_probability,
        "set-theory": gen_set_theory,
        "area": gen_area,
    }
    for tid, fn in generators.items():
        items = fn(deficits[tid]["need"], rng)
        write_topic(tid, items, deficits)


if __name__ == "__main__":
    main()
