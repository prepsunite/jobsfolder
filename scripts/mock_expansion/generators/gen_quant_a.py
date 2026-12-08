import math
import random
from fractions import Fraction
from common import load_deficits, fmt_num, numeric_distractors, unique_options, make_q, write_topic


def gen_time_and_work(need, rng):
    items = []
    # Mix of 5 distinct MEDIUM/HARD families
    pairs = [
        (12, 18, 24), (15, 20, 30), (10, 15, 30), (16, 24, 48), (18, 27, 54),
        (14, 21, 42), (20, 30, 60), (12, 15, 20), (24, 36, 72), (10, 12, 15),
    ]
    for i in range(need):
        kind = i % 5
        a, b, c = pairs[i % len(pairs)]
        shift = (i // len(pairs)) + 1
        if kind == 0:  # Join & leave mid-way (HARD)
            a1, b1, c1 = a + shift * 2, b + shift * 3, c + shift * 4
            # Work together for k days, A leaves, B+C work for m days, C alone finishes
            k = 2 + (i % 3)
            m = 2 + ((i + 1) % 3)
            # Make exact fractional days left for C
            work_ab = Fraction(k, a1) + Fraction(k, b1) + Fraction(k, c1)
            work_bc = Fraction(m, b1) + Fraction(m, c1)
            rem = 1 - work_ab - work_bc
            if rem <= 0:
                a1, b1, c1 = 24 + shift * 2, 30 + shift * 2, 40 + shift * 2
                work_ab = Fraction(k, a1) + Fraction(k, b1) + Fraction(k, c1)
                work_bc = Fraction(m, b1) + Fraction(m, c1)
                rem = 1 - work_ab - work_bc
            c_days = rem * c1
            total_days = Fraction(k + m) + c_days
            ans_str = fmt_num(total_days, " days")
            opts, idx = numeric_distractors(total_days, rng, unit=" days")
            stmt = (
                f"A, B, and C can individually complete a software migration in {a1}, {b1}, and {c1} days respectively. "
                f"All three start together, but A leaves after {k} days, and B leaves {m} days later. "
                f"If C completes the remaining work alone, in how many total days is the entire migration finished?"
            )
            items.append(make_q(
                "time-and-work", 0, stmt, opts, idx,
                f"Work in first {k} days + next {m} days leaves {fmt_num(rem)} fraction for C, taking {ans_str} total.",
                [f"Rates: A=1/{a1}, B=1/{b1}, C=1/{c1}", f"A+B+C work {k}d, B+C work {m}d"],
                [
                    ("Work done with all 3", f"{k}*(1/{a1}+1/{b1}+1/{c1}) = {fmt_num(work_ab)}"),
                    ("Work done by B+C", f"{m}*(1/{b1}+1/{c1}) = {fmt_num(work_bc)}"),
                    ("Remaining by C", f"({fmt_num(rem)}) * {c1} = {fmt_num(c_days)} days; Total = {k}+{m}+{fmt_num(c_days)} = {ans_str}"),
                ],
                ["Total Time = k + m + Remaining_Work * C_days"], ans_str, "HARD"
            ))
        elif kind == 1:  # Men-Women efficiency & replacement (HARD)
            m1, w1, d1 = 4 + (i % 3), 6 + (i % 4), 10 + shift * 2
            ratio_num = 3 + (i % 2)  # 1 man = ratio_num/2 women
            # Say 1 man's work = k * 1 woman's work (or give second equation)
            k_mw = Fraction(ratio_num, 2)
            # Wait make second group distinct linear combo
            m2, w2 = m1 + 2, w1 - 2
            eff1 = m1 * k_mw + w1
            eff2 = m2 * k_mw + w2
            total_w_days = eff1 * d1
            d2 = total_w_days / eff2
            ans_str = fmt_num(d2, " days")
            opts, idx = numeric_distractors(d2, rng, unit=" days")
            stmt = (
                f"If {m1} senior engineers and {w1} junior engineers finish a sprint in {d1} days, and a senior engineer is "
                f"{fmt_num(k_mw)} times as efficient as a junior engineer, how many days will {m2} senior engineers and {w2} junior engineers take?"
            )
            items.append(make_q(
                "time-and-work", 0, stmt, opts, idx,
                f"Total work = {fmt_num(total_w_days)} junior-days; combined rate = {fmt_num(eff2)} -> {ans_str}.",
                [f"1 senior = {fmt_num(k_mw)} juniors", f"Group 1 finishes in {d1} days"],
                [
                    ("Express Group 1 in junior-equivalents", f"{m1}*{fmt_num(k_mw)} + {w1} = {fmt_num(eff1)} units/day"),
                    ("Total work", f"{fmt_num(eff1)} * {d1} = {fmt_num(total_w_days)} units"),
                    ("Divide by Group 2 rate", f"{fmt_num(total_w_days)} / ({m2}*{fmt_num(k_mw)} + {w2}) = {ans_str}"),
                ],
                ["Total Work = Equivalent Units * Days"], ans_str, "HARD"
            ))
        elif kind == 2:  # Alternate days (MEDIUM)
            s2 = i // 5
            x = 10 + s2 * 2
            y = x + 4 + (s2 % 3) * 2
            two_day = Fraction(1, x) + Fraction(1, y)
            cycles = int(1 / two_day)
            done = cycles * two_day
            days = Fraction(2 * cycles)
            rem = 1 - done
            if rem > 0:
                if rem <= Fraction(1, x):
                    days += rem * x
                else:
                    days += 1 + (rem - Fraction(1, x)) * y
            ans_str = fmt_num(days, " days")
            opts, idx = numeric_distractors(days, rng, unit=" days")
            stmt = (
                f"A can build a module in {x} days and B can build it in {y} days. Working on alternate days starting with A on Day 1, "
                f"in how many days will the module be completed?"
            )
            items.append(make_q(
                "time-and-work", 0, stmt, opts, idx,
                f"2-day cycle work = 1/{x} + 1/{y} = {fmt_num(two_day)}; after {cycles} cycles, remaining is finished to reach {ans_str}.",
                [f"A = {x} days, B = {y} days, A starts"],
                [
                    ("2-day cycle output", f"1/{x} + 1/{y} = {fmt_num(two_day)}"),
                    ("Full cycles completed", f"{cycles} cycles = {2*cycles} days, work = {fmt_num(done)}"),
                    ("Finish remaining work", f"Remaining = {fmt_num(rem)} -> total = {ans_str}"),
                ],
                ["2-day cycle = 1/A + 1/B"], ans_str, "MEDIUM"
            ))
        elif kind == 3:  # Leave X days before completion (MEDIUM)
            x, y, z = 12 + shift, 15 + shift, 20 + shift
            leave_a = 2 + (i % 3)
            # T/x - leave_a/x + T/y + T/z = 1 => T*(1/x + 1/y + 1/z) = 1 + leave_a/x
            rate = Fraction(1, x) + Fraction(1, y) + Fraction(1, z)
            T = (1 + Fraction(leave_a, x)) / rate
            ans_str = fmt_num(T, " days")
            opts, idx = numeric_distractors(T, rng, unit=" days")
            stmt = (
                f"P, Q, and R can finish a task alone in {x}, {y}, and {z} days respectively. "
                f"All three start together, but P leaves {leave_a} days before the task is completed. Find the total time taken."
            )
            items.append(make_q(
                "time-and-work", 0, stmt, opts, idx,
                f"T*(1/{x}+1/{y}+1/{z}) = 1 + {leave_a}/{x} gives T = {ans_str}.",
                [f"P={x}d, Q={y}d, R={z}d; P stops {leave_a} days early"],
                [
                    ("Add hypothetical work for P", f"1 + {leave_a}/{x} = {fmt_num(1 + Fraction(leave_a, x))}"),
                    ("Divide by combined rate", f"Rate = {fmt_num(rate)}/day -> T = {ans_str}"),
                ],
                ["(T - d)/A + T/B + T/C = 1"], ans_str, "MEDIUM"
            ))
        else:  # Wage distribution (MEDIUM)
            s2 = i // 5
            x, y = 12 + s2 * 3, 18 + s2 * 3
            with_c = 4 + (s2 % 4)
            # Make sure 1/with_c > 1/x + 1/y
            while Fraction(1, with_c) <= Fraction(1, x) + Fraction(1, y):
                x += 3
                y += 3
            c_rate = Fraction(1, with_c) - Fraction(1, x) - Fraction(1, y)
            wage = 1200 * (2 + (s2 % 7))
            c_share = Fraction(wage) * c_rate * with_c
            ans_str = fmt_num(c_share, prefix="Rs. ")
            opts, idx = numeric_distractors(c_share, rng, prefix="Rs. ")
            stmt = (
                f"A and B alone can do a job in {x} days and {y} days respectively. They undertake the job for Rs. {wage} "
                f"and, with the help of C, finish it in {with_c} days. What is C's share of the payment?"
            )
            items.append(make_q(
                "time-and-work", 0, stmt, opts, idx,
                f"C does 1 - {with_c}*(1/{x} + 1/{y}) fraction of the work, earning {ans_str}.",
                [f"A={x}d, B={y}d, A+B+C={with_c}d, Total=Rs. {wage}"],
                [
                    ("C's work fraction", f"1 - {with_c}*(1/{x}+1/{y}) = {fmt_num(c_rate * with_c)}"),
                    ("Multiply by total wage", f"{wage} * {fmt_num(c_rate * with_c)} = {ans_str}"),
                ],
                ["Share = Total Wage * Fraction of Work Done"], ans_str, "MEDIUM"
            ))
    return items


def gen_pipes_and_cistern(need, rng):
    items = []
    for i in range(need):
        kind = i % 4
        s = i // 4
        if kind == 0:  # Two inlets + unknown leak empties full tank (HARD)
            a = 12 + (s % 5) * 3
            b = 15 + (s % 4) * 5
            combined_no_leak = Fraction(1, a) + Fraction(1, b)
            # Net rate smaller than combined_no_leak
            extra_min_ratio = Fraction(4, 5) - Fraction(s % 3, 10)
            net_rate = combined_no_leak * extra_min_ratio
            leak_rate = combined_no_leak - net_rate
            leak_time = 1 / leak_rate
            ans_str = fmt_num(leak_time, " hrs")
            opts, idx = numeric_distractors(leak_time, rng, unit=" hrs")
            net_t = fmt_num(1 / net_rate, " hrs")
            stmt = (
                f"Pipes A and B can fill a tank in {a} hours and {b} hours respectively. Because of a leak at the bottom, "
                f"together they take {net_t} to fill the tank. How long will the leak alone take to empty a full tank?"
            )
            items.append(make_q(
                "pipes-and-cistern", 0, stmt, opts, idx,
                f"Leak rate = 1/{a} + 1/{b} - 1/{fmt_num(1/net_rate)} = {fmt_num(leak_rate)}, so empty time = {ans_str}.",
                [f"A={a}h, B={b}h, Net fill={net_t}"],
                [
                    ("Fill rate without leak", f"1/{a} + 1/{b} = {fmt_num(combined_no_leak)}"),
                    ("Subtract net fill rate", f"Leak rate = {fmt_num(combined_no_leak)} - {fmt_num(net_rate)} = {fmt_num(leak_rate)}"),
                    ("Invert for empty time", f"1 / ({fmt_num(leak_rate)}) = {ans_str}"),
                ],
                ["1/Leak = 1/A + 1/B - 1/Net"], ans_str, "HARD"
            ))
        elif kind == 1:  # Both opened, one closed after t mins, total time given -> find capacity or time (MEDIUM)
            a = 18 + (s % 6) * 6
            b = 24 + (s % 5) * 6
            t_close = 4 + (s % 5) * 2
            done = Fraction(t_close, a) + Fraction(t_close, b)
            if done >= 1:
                a, b, t_close = 36, 48, 6
                done = Fraction(t_close, a) + Fraction(t_close, b)
            rem_time_b = (1 - done) * b
            total = Fraction(t_close) + rem_time_b
            ans_str = fmt_num(total, " min")
            opts, idx = numeric_distractors(total, rng, unit=" min")
            stmt = (
                f"Pipes P and Q can fill a cistern in {a} minutes and {b} minutes respectively. Both are opened together, "
                f"but P is turned off after {t_close} minutes. What is the total time taken to fill the cistern?"
            )
            items.append(make_q(
                "pipes-and-cistern", 0, stmt, opts, idx,
                f"In {t_close} min both fill {fmt_num(done)}; Q fills remaining {fmt_num(1-done)} in {fmt_num(rem_time_b)} min -> total {ans_str}.",
                [f"P={a}m, Q={b}m, P closed after {t_close}m"],
                [
                    ("Combined work in initial phase", f"{t_close}*(1/{a}+1/{b}) = {fmt_num(done)}"),
                    ("Remaining by Q", f"{fmt_num(1-done)} * {b} = {fmt_num(rem_time_b)} min; Total = {ans_str}"),
                ],
                ["Total = t + (1 - t*(1/P + 1/Q)) * Q"], ans_str, "MEDIUM"
            ))
        elif kind == 2:  # Leak rate in liters/min given -> find tank capacity (HARD)
            fill_h = 8 + (s % 5) * 2
            leak_extra = 2 + (s % 4)
            net_h = fill_h + leak_extra
            leak_rate = Fraction(1, fill_h) - Fraction(1, net_h)
            empty_h = 1 / leak_rate
            lpm = 6 + (s % 5) * 3
            cap = empty_h * 60 * lpm
            ans_str = fmt_num(cap, " liters")
            opts, idx = numeric_distractors(cap, rng, unit=" liters")
            stmt = (
                f"An inlet pipe fills a reservoir in {fill_h} hours, but due to an outlet leak draining {lpm} liters/min, "
                f"it takes {net_h} hours to fill. Find the total capacity of the reservoir."
            )
            items.append(make_q(
                "pipes-and-cistern", 0, stmt, opts, idx,
                f"Leak empties the reservoir in {fmt_num(empty_h)} hrs; at {lpm} L/min, capacity = {ans_str}.",
                [f"Fill={fill_h}h, Net={net_h}h, Drain={lpm} L/min"],
                [
                    ("Leak empty time", f"1/(1/{fill_h} - 1/{net_h}) = {fmt_num(empty_h)} hrs"),
                    ("Capacity", f"{fmt_num(empty_h)} * 60 * {lpm} = {ans_str}"),
                ],
                ["Capacity = Empty_Hours * 60 * Flow_per_min"], ans_str, "HARD"
            ))
        else:  # 3 pipes: 2 fill, 1 empties, alternate/partial (MEDIUM)
            a, b, c = 10 + (s % 4) * 2, 15 + (s % 3) * 5, 20 + (s % 4) * 5
            k = 3 + (s % 3)
            initial = k * (Fraction(1, a) + Fraction(1, b))
            if initial >= 1:
                a, b, c, k = 16, 24, 30, 3
                initial = k * (Fraction(1, a) + Fraction(1, b))
            net = Fraction(1, a) + Fraction(1, b) - Fraction(1, c)
            rem_t = (1 - initial) / net
            total = k + rem_t
            ans_str = fmt_num(total, " hrs")
            opts, idx = numeric_distractors(total, rng, unit=" hrs")
            stmt = (
                f"Two inlets fill a tank in {a} hrs and {b} hrs, while an outlet empties it in {c} hrs. "
                f"Initially only the two inlets run for {k} hrs, after which the outlet is also opened. "
                f"In how many total hours is the tank full?"
            )
            items.append(make_q(
                "pipes-and-cistern", 0, stmt, opts, idx,
                f"First {k}h fill {fmt_num(initial)}; remaining {fmt_num(1-initial)} fills at net {fmt_num(net)}/h -> total {ans_str}.",
                [f"Inlets={a}h,{b}h; Outlet={c}h; Phase 1={k}h"],
                [
                    ("Phase 1 filled", f"{k}*(1/{a}+1/{b}) = {fmt_num(initial)}"),
                    ("Net rate all 3 open", f"1/{a}+1/{b}-1/{c} = {fmt_num(net)}/hr"),
                    ("Total time", f"{k} + {fmt_num(rem_t)} = {ans_str}"),
                ],
                ["Total = t1 + (1 - done1) / net_rate"], ans_str, "MEDIUM"
            ))
    return items


def gen_chain_rule(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Men, days, hours, fraction of work with efficiency increase (HARD)
            m1 = 16 + s * 4
            d1 = 12 + (s % 4) * 3
            h1 = 8 + (s % 2) * 2
            m2 = m1 + 8
            h2 = h1 - 2
            work_mult = 2 + (s % 2)
            # M1*D1*H1 / 1 = M2*D2*H2 / work_mult
            d2 = Fraction(m1 * d1 * h1 * work_mult, m2 * h2)
            ans_str = fmt_num(d2, " days")
            opts, idx = numeric_distractors(d2, rng, unit=" days")
            stmt = (
                f"{m1} workers working {h1} hours a day build 1 warehouse in {d1} days. How many days will {m2} workers "
                f"working {h2} hours a day take to build {work_mult} identical warehouses?"
            )
            items.append(make_q(
                "chain-rule", 0, stmt, opts, idx,
                f"D2 = ({m1}*{d1}*{h1}*{work_mult}) / ({m2}*{h2}) = {ans_str}.",
                [f"M1={m1}, D1={d1}, H1={h1}, W1=1", f"M2={m2}, H2={h2}, W2={work_mult}"],
                [
                    ("Apply chain rule M1*D1*H1/W1 = M2*D2*H2/W2", f"{m1*d1*h1}/1 = {m2*h2}*D2/{work_mult}"),
                    ("Solve for D2", f"D2 = {ans_str}"),
                ],
                ["M1*D1*H1*W2 = M2*D2*H2*W1"], ans_str, "HARD"
            ))
        elif kind == 1:  # Fort/camp provisions with reinforcement or desertion (MEDIUM)
            men1 = 200 + s * 40
            days_tot = 30 + (s % 4) * 10
            after_d = 10 + (s % 3) * 5
            added = 50 + (s % 4) * 50
            rem_days = Fraction(men1 * (days_tot - after_d), men1 + added)
            ans_str = fmt_num(rem_days, " days")
            opts, idx = numeric_distractors(rem_days, rng, unit=" days")
            stmt = (
                f"A hostel has provisions for {men1} students for {days_tot} days. After {after_d} days, {added} more students join. "
                f"How many more days will the remaining provisions last?"
            )
            items.append(make_q(
                "chain-rule", 0, stmt, opts, idx,
                f"Remaining man-days = {men1}*{days_tot-after_d}; divided among {men1+added} students = {ans_str}.",
                [f"Initial={men1} for {days_tot}d; +{added} after {after_d}d"],
                [
                    ("Remaining student-days", f"{men1} * ({days_tot} - {after_d}) = {men1*(days_tot-after_d)}"),
                    ("Divide by new headcount", f"{men1*(days_tot-after_d)} / {men1+added} = {ans_str}"),
                ],
                ["Remaining Days = M1*(D - d) / (M1 + M_added)"], ans_str, "MEDIUM"
            ))
        else:  # Contractor deadline + extra men needed (HARD)
            total_days = 40 + s * 4
            m1 = 30 + s * 5
            elapsed = 15 + (s % 3) * 5
            frac_done = Fraction(1, 3)
            needed_total = Fraction(m1 * elapsed, frac_done) * (1 - frac_done) / (total_days - elapsed)
            extra = needed_total - m1
            ans_str = fmt_num(extra, " men")
            opts, idx = numeric_distractors(extra, rng, unit=" men")
            stmt = (
                f"A contractor undertook to finish a highway in {total_days} days and employed {m1} men. After {elapsed} days, "
                f"only {fmt_num(frac_done)} of the work was completed. How many additional men must he hire to finish on time?"
            )
            items.append(make_q(
                "chain-rule", 0, stmt, opts, idx,
                f"Remaining work ({fmt_num(1-frac_done)}) in {total_days-elapsed} days requires {fmt_num(needed_total)} men -> {ans_str} extra.",
                [f"Deadline={total_days}d, M1={m1}, Elapsed={elapsed}d, Done={fmt_num(frac_done)}"],
                [
                    ("Equate work rate", f"({m1}*{elapsed})/{fmt_num(frac_done)} = M2*{total_days-elapsed}/{fmt_num(1-frac_done)}"),
                    ("Solve for extra men", f"M2 = {fmt_num(needed_total)}, Extra = {ans_str}"),
                ],
                ["M2 = M1 * d1 * (1 - w1) / (w1 * d_rem)"], ans_str, "HARD"
            ))
    return items


def gen_time_and_distance(need, rng):
    items = []
    for i in range(need):
        kind = i % 4
        s = i // 4
        if kind == 0:  # Speed fraction -> late/early distance (MEDIUM)
            v1 = 30 + s * 4
            v2 = v1 + 10 + (s % 2) * 5
            t_diff = Fraction(15 + (s % 4) * 5, 60)  # sum of late + early in hrs
            # d/v1 - d/v2 = t_diff => d = t_diff * v1*v2 / (v2 - v1)
            dist = t_diff * v1 * v2 / (v2 - v1)
            late_m = int(round(float(t_diff) * 60 * 0.6))
            early_m = int(round(float(t_diff) * 60)) - late_m
            ans_str = fmt_num(dist, " km")
            opts, idx = numeric_distractors(dist, rng, unit=" km")
            stmt = (
                f"Traveling at {v1} km/h, a commuter reaches office {late_m} minutes late. Increasing speed to {v2} km/h "
                f"gets them there {early_m} minutes early. What is the distance to the office?"
            )
            items.append(make_q(
                "time-and-distance", 0, stmt, opts, idx,
                f"d = ({v1}*{v2}/({v2}-{v1})) * ({late_m+early_m}/60) = {ans_str}.",
                [f"v1={v1}, v2={v2}, delta_t={late_m+early_m} min"],
                [
                    ("Time difference", f"{late_m} + {early_m} = {late_m+early_m} min = {fmt_num(t_diff)} hr"),
                    ("Distance formula", f"d = ({v1}*{v2}/{v2-v1}) * {fmt_num(t_diff)} = {ans_str}"),
                ],
                ["D = (S1 * S2 / |S1 - S2|) * Delta_t"], ans_str, "MEDIUM"
            ))
        elif kind == 1:  # Meeting & post-meeting travel times (HARD)
            t1 = 4 + (s % 5) * 2
            t2 = 9 if s % 3 == 0 else (16 if s % 3 == 1 else 25)
            # Speed ratio = sqrt(t2 / t1); pick t1 as square so sqrt is exact!
            sq1 = [4, 9, 16][s % 3]
            sq2 = [25, 36, 49, 64][s % 4]
            va = 24 + s * 6
            vb = Fraction(va) * Fraction(int(math.isqrt(sq1)), int(math.isqrt(sq2)))
            ans_str = fmt_num(vb, " km/h")
            opts, idx = numeric_distractors(vb, rng, unit=" km/h")
            stmt = (
                f"Cars A and B start simultaneously from X toward Y and Y toward X. After crossing each other, "
                f"A takes {sq1} hours to reach Y and B takes {sq2} hours to reach X. If A's speed is {va} km/h, find B's speed."
            )
            items.append(make_q(
                "time-and-distance", 0, stmt, opts, idx,
                f"vA / vB = sqrt({sq2}/{sq1}) = {int(math.isqrt(sq2))}/{int(math.isqrt(sq1))} -> vB = {ans_str}.",
                [f"tA={sq1}h, tB={sq2}h, vA={va} km/h"],
                [
                    ("Use meeting ratio law", f"vA / vB = sqrt(tB / tA) = sqrt({sq2}/{sq1})"),
                    ("Solve for vB", f"vB = {va} * {int(math.isqrt(sq1))}/{int(math.isqrt(sq2))} = {ans_str}"),
                ],
                ["vA / vB = sqrt(tB / tA)"], ans_str, "HARD"
            ))
        elif kind == 2:  # Stoppage time per hour (MEDIUM)
            v_no_stop = 48 + s * 4
            v_stop = v_no_stop - 9 - (s % 3) * 3
            mins = Fraction(v_no_stop - v_stop, v_no_stop) * 60
            ans_str = fmt_num(mins, " min/hr")
            opts, idx = numeric_distractors(mins, rng, unit=" min/hr")
            stmt = (
                f"Excluding stoppages, a bus averages {v_no_stop} km/h; including stoppages, its average speed drops to {v_stop} km/h. "
                f"For how many minutes does the bus stop per hour?"
            )
            items.append(make_q(
                "time-and-distance", 0, stmt, opts, idx,
                f"Stoppage time = (({v_no_stop}-{v_stop})/{v_no_stop}) * 60 = {ans_str}.",
                [f"Speed_excl={v_no_stop}, Speed_incl={v_stop}"],
                [
                    ("Km lost per hour", f"{v_no_stop} - {v_stop} = {v_no_stop-v_stop} km"),
                    ("Time to travel lost km", f"({v_no_stop-v_stop}/{v_no_stop}) * 60 = {ans_str}"),
                ],
                ["Stop min/hr = ((S1 - S2)/S1) * 60"], ans_str, "MEDIUM"
            ))
        else:  # Thief-police or 3-segment harmonic average speed (HARD)
            d1, v1 = 60 + s * 15, 30 + (s % 3) * 10
            d2, v2 = 80 + (s % 3) * 40, 40 + (s % 3) * 10
            d3, v3 = 120, 60
            tot_d = d1 + d2 + d3
            tot_t = Fraction(d1, v1) + Fraction(d2, v2) + Fraction(d3, v3)
            avg = Fraction(tot_d) / tot_t
            ans_str = fmt_num(avg, " km/h")
            opts, idx = numeric_distractors(avg, rng, unit=" km/h")
            stmt = (
                f"A truck travels {d1} km at {v1} km/h, then {d2} km at {v2} km/h, and finally {d3} km at {v3} km/h. "
                f"What is its overall average speed for the journey?"
            )
            items.append(make_q(
                "time-and-distance", 0, stmt, opts, idx,
                f"Total distance = {tot_d} km; total time = {fmt_num(tot_t)} hrs -> avg = {ans_str}.",
                [f"Segments: ({d1}km@{v1}), ({d2}km@{v2}), ({d3}km@{v3})"],
                [
                    ("Sum distances and times", f"D={tot_d} km, T={d1}/{v1}+{d2}/{v2}+{d3}/{v3} = {fmt_num(tot_t)} h"),
                    ("Average speed", f"{tot_d} / ({fmt_num(tot_t)}) = {ans_str}"),
                ],
                ["Avg Speed = Total Distance / Total Time"], ans_str, "HARD"
            ))
    return items


def gen_problems_on_trains(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Two trains opposite direction crossing (MEDIUM)
            l1 = 150 + (s % 6) * 25
            l2 = 175 + (s % 5) * 25
            v1_kmh = 54 + (s % 4) * 9
            v2_kmh = 36 + (s % 5) * 9
            rel_ms = Fraction((v1_kmh + v2_kmh) * 5, 18)
            t = Fraction(l1 + l2) / rel_ms
            ans_str = fmt_num(t, " sec")
            opts, idx = numeric_distractors(t, rng, unit=" sec")
            stmt = (
                f"Two trains of lengths {l1} m and {l2} m run on parallel tracks in opposite directions at {v1_kmh} km/h "
                f"and {v2_kmh} km/h. How long will they take to completely cross each other?"
            )
            items.append(make_q(
                "problems-on-trains", 0, stmt, opts, idx,
                f"Total length = {l1+l2} m, relative speed = {v1_kmh+v2_kmh} km/h = {fmt_num(rel_ms)} m/s -> time = {ans_str}.",
                [f"L1={l1}m, L2={l2}m, v1={v1_kmh} km/h, v2={v2_kmh} km/h"],
                [
                    ("Relative speed in m/s", f"({v1_kmh}+{v2_kmh}) * 5/18 = {fmt_num(rel_ms)} m/s"),
                    ("Crossing time", f"({l1}+{l2}) / ({fmt_num(rel_ms)}) = {ans_str}"),
                ],
                ["t = (L1 + L2) / (v1 + v2)"], ans_str, "MEDIUM"
            ))
        elif kind == 1:  # Crosses pole in t1 and platform in t2 -> find length or speed (HARD)
            v_ms = 15 + (s % 5) * 3  # exact m/s
            v_kmh = Fraction(v_ms * 18, 5)
            t_pole = 8 + (s % 6) * 2
            l_train = v_ms * t_pole
            l_plat = 180 + (s % 5) * 40
            t_plat = Fraction(l_train + l_plat, v_ms)
            ans_str = fmt_num(l_train, " m")
            opts, idx = numeric_distractors(l_train, rng, unit=" m")
            stmt = (
                f"A train passes a signal post in {t_pole} seconds and a {l_plat} m long bridge in {fmt_num(t_plat)} seconds "
                f"at constant speed. Find the length of the train."
            )
            items.append(make_q(
                "problems-on-trains", 0, stmt, opts, idx,
                f"Speed = {l_plat} / ({fmt_num(t_plat)} - {t_pole}) = {v_ms} m/s; train length = {v_ms} * {t_pole} = {ans_str}.",
                [f"t_pole={t_pole}s, bridge={l_plat}m, t_bridge={fmt_num(t_plat)}s"],
                [
                    ("Extra time covers bridge only", f"Speed = {l_plat} / ({fmt_num(t_plat - t_pole)}) = {v_ms} m/s"),
                    ("Train length", f"{v_ms} * {t_pole} = {ans_str}"),
                ],
                ["L_train = (L_bridge / (t_bridge - t_pole)) * t_pole"], ans_str, "HARD"
            ))
        else:  # Train overtakes runner moving same direction (HARD)
            v_man = 6 + (s % 4) * 3
            l_train = 200 + (s % 5) * 50
            t_sec = 10 + (s % 5) * 5
            rel_ms = Fraction(l_train, t_sec)
            rel_kmh = rel_ms * Fraction(18, 5)
            v_train = rel_kmh + v_man
            ans_str = fmt_num(v_train, " km/h")
            opts, idx = numeric_distractors(v_train, rng, unit=" km/h")
            stmt = (
                f"A {l_train} m long train overtakes a jogger running at {v_man} km/h in the same direction in {t_sec} seconds. "
                f"What is the speed of the train?"
            )
            items.append(make_q(
                "problems-on-trains", 0, stmt, opts, idx,
                f"Relative speed = ({l_train}/{t_sec}) * 18/5 = {fmt_num(rel_kmh)} km/h; train = +{v_man} = {ans_str}.",
                [f"L={l_train}m, t={t_sec}s, v_man={v_man} km/h"],
                [
                    ("Relative speed", f"({l_train}/{t_sec})*(18/5) = {fmt_num(rel_kmh)} km/h"),
                    ("Add jogger speed", f"{fmt_num(rel_kmh)} + {v_man} = {ans_str}"),
                ],
                ["v_train - v_man = (L/t) * 18/5"], ans_str, "HARD"
            ))
    return items


def gen_boats_and_streams(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        u = 10 + s * 2  # still water
        v = 2 + (s % 4)       # stream
        down, up = u + v, u - v
        if kind == 0:  # Round trip distance given total time (MEDIUM)
            t_round = Fraction(2 + (s % 4), 1)
            dist = t_round * down * up / (2 * u)
            ans_str = fmt_num(dist, " km")
            opts, idx = numeric_distractors(dist, rng, unit=" km")
            stmt = (
                f"A boat rows at {u} km/h in still water against a river flowing at {v} km/h. "
                f"If a round trip to a jetty and back takes {t_round} hours, how far is the jetty?"
            )
            items.append(make_q(
                "boats-and-streams", 0, stmt, opts, idx,
                f"Down={down}, Up={up}. d/{down} + d/{up} = {t_round} -> d = {ans_str}.",
                [f"u={u}, v={v}, T={t_round}h"],
                [
                    ("Compute downstream & upstream speeds", f"Down={down} km/h, Up={up} km/h"),
                    ("Solve round-trip equation", f"d*(1/{down}+1/{up}) = {t_round} -> d = {ans_str}"),
                ],
                ["d = T * (u^2 - v^2) / (2u)"], ans_str, "MEDIUM"
            ))
        elif kind == 1:  # Simultaneous upstream/downstream equations -> find stream speed (HARD)
            k1 = 2 + (s % 3)
            k2 = 1 + (s % 2)
            d_up1 = up * k1
            d_dn1 = down * k2
            d_up2 = up * (k1 + 1)
            d_dn2 = down * (k2 + 1)
            t1 = k1 + k2
            t2 = k1 + k2 + 2
            ans_str = fmt_num(v, " km/h")
            opts, idx = numeric_distractors(v, rng, unit=" km/h")
            stmt = (
                f"A motorboat covers {d_up1} km upstream and {d_dn1} km downstream in {t1} hours, "
                f"and {d_up2} km upstream and {d_dn2} km downstream in {t2} hours. Find the speed of the current."
            )
            items.append(make_q(
                "boats-and-streams", 0, stmt, opts, idx,
                f"Solving linear system in 1/Up and 1/Down gives Up={up}, Down={down}, so current = ({down}-{up})/2 = {ans_str}.",
                [f"({d_up1}/U + {d_dn1}/D = {t1})", f"({d_up2}/U + {d_dn2}/D = {t2})"],
                [
                    ("Solve simultaneous equations for U and D", f"U = {up} km/h, D = {down} km/h"),
                    ("Stream speed", f"v = (D - U)/2 = ({down} - {up})/2 = {ans_str}"),
                ],
                ["v = (Downstream - Upstream)/2"], ans_str, "HARD"
            ))
        else:  # Downstream time half/fraction of upstream + extra condition (MEDIUM)
            ratio_t = 2 + (s % 3)
            v_exact = Fraction((ratio_t - 1) * (1 + s), 1)
            u_exact = Fraction((ratio_t + 1) * (1 + s), 1)
            ans_str = fmt_num(u_exact, " km/h")
            opts, idx = numeric_distractors(u_exact, rng, unit=" km/h")
            stmt = (
                f"A swimmer takes {ratio_t} times as long to swim upstream as to swim the same distance downstream. "
                f"If the river flows at {fmt_num(v_exact)} km/h, find the swimmer's speed in still water."
            )
            items.append(make_q(
                "boats-and-streams", 0, stmt, opts, idx,
                f"(u+v)/(u-v) = {ratio_t} gives u = {ans_str}.",
                [f"t_up = {ratio_t} * t_down, v = {fmt_num(v_exact)}"],
                [
                    ("Equate speed ratio", f"(u + {fmt_num(v_exact)}) / (u - {fmt_num(v_exact)}) = {ratio_t}"),
                    ("Solve for u", f"u = {fmt_num(v_exact)} * ({ratio_t}+1)/({ratio_t}-1) = {ans_str}"),
                ],
                ["u = v * (k + 1) / (k - 1)"], ans_str, "MEDIUM"
            ))
    return items


def gen_races_and_games(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Transitive 3-runner race: A beats B by x, B beats C by y (HARD)
            L = 1000
            x = 40 + s * 15
            y = 30 + (s % 4) * 20
            # When A runs 1000, B runs (1000 - x). When B runs 1000, C runs (1000 - y).
            c_dist = Fraction((L - x) * (L - y), L)
            lead = L - c_dist
            ans_str = fmt_num(lead, " m")
            opts, idx = numeric_distractors(lead, rng, unit=" m")
            stmt = (
                f"In a {L} m race, A beats B by {x} m, and B beats C by {y} m (at constant speeds). "
                f"By how many meters does A beat C?"
            )
            items.append(make_q(
                "races-and-games", 0, stmt, opts, idx,
                f"A:B = 1000:{L-x} and B:C = 1000:{L-y} -> C runs {fmt_num(c_dist)} m when A finishes -> lead = {ans_str}.",
                [f"L={L}m, A-B={x}m, B-C={y}m"],
                [
                    ("Compose speed ratios", f"C/A = ({L-x}/{L}) * ({L-y}/{L}) = {fmt_num(c_dist)}/{L}"),
                    ("Compute margin", f"{L} - {fmt_num(c_dist)} = {ans_str}"),
                ],
                ["Margin(A,C) = L - (L-x)(L-y)/L"], ans_str, "HARD"
            ))
        elif kind == 1:  # A gives B head start of x meters and still beats by t seconds (MEDIUM)
            L = 1000
            t_b_total = 180 + s * 20  # B covers 1000m in t_b_total sec
            head_start = 40 + (s % 4) * 20
            beat_sec = 10 + (s % 3) * 5
            t_b_runs = Fraction((L - head_start) * t_b_total, L)
            t_a = t_b_runs - beat_sec
            ans_str = fmt_num(t_a, " sec")
            opts, idx = numeric_distractors(t_a, rng, unit=" sec")
            stmt = (
                f"In a 1000 m race, A gives B a head start of {head_start} m and still beats B by {beat_sec} seconds. "
                f"If B takes {t_b_total} seconds to run 1000 m, how long does A take to run 1000 m?"
            )
            items.append(make_q(
                "races-and-games", 0, stmt, opts, idx,
                f"B takes {fmt_num(t_b_runs)} s for {L-head_start} m; A finishes {beat_sec} s earlier in {ans_str}.",
                [f"Head start={head_start}m, B time(1km)={t_b_total}s, A wins by {beat_sec}s"],
                [
                    ("B's time for remaining distance", f"({L-head_start}/{L}) * {t_b_total} = {fmt_num(t_b_runs)} s"),
                    ("Subtract winning margin", f"{fmt_num(t_b_runs)} - {beat_sec} = {ans_str}"),
                ],
                ["T_A = T_B*(L - head_start)/L - margin_sec"], ans_str, "MEDIUM"
            ))
        else:  # Points game: A gives B p1 points, B gives C p2 points in N-point game (HARD)
            N = 100
            p1 = 8 + s * 3
            p2 = 10 + ((s + 1) % 4) * 5
            # A scores 100 -> B scores 100-p1; B scores 100 -> C scores 100-p2
            c_score = Fraction((N - p1) * (N - p2), N)
            give = N - c_score
            ans_str = fmt_num(give, " points")
            opts, idx = numeric_distractors(give, rng, unit=" points")
            stmt = (
                f"In a 100-point game of billiards, A can give B {p1} points, and B can give C {p2} points. "
                f"How many points can A give C in a 100-point game?"
            )
            items.append(make_q(
                "races-and-games", 0, stmt, opts, idx,
                f"When A scores 100, C scores ({100-p1}*{100-p2})/100 = {fmt_num(c_score)}, so A gives C {ans_str}.",
                [f"Game=100, A:B=100:{100-p1}, B:C=100:{100-p2}"],
                [
                    ("Ratio A:C", f"({100-p1}/100)*({100-p2}/100) -> C scores {fmt_num(c_score)}"),
                    ("Points given", f"100 - {fmt_num(c_score)} = {ans_str}"),
                ],
                ["Points = 100 - (100-p1)(100-p2)/100"], ans_str, "HARD"
            ))
    return items


def gen_percentage(need, rng):
    items = []
    for i in range(need):
        kind = i % 4
        s = i // 4
        if kind == 0:  # Successive % + price/consumption expenditure constraint (HARD)
            inc = 15 + s * 5
            exp_cap = 5 + (s % 3) * 5
            # (1 + inc/100) * (1 - r) = (1 + exp_cap/100)
            red = (1 - Fraction(100 + exp_cap, 100 + inc)) * 100
            ans_str = fmt_num(red, "%")
            opts, idx = numeric_distractors(red, rng, unit="%")
            stmt = (
                f"The price of diesel rises by {inc}%, but a logistics firm wants its monthly fuel expenditure to increase "
                f"by at most {exp_cap}%. By what percentage must it reduce its diesel consumption?"
            )
            items.append(make_q(
                "percentage", 0, stmt, opts, idx,
                f"Reduction = ({inc} - {exp_cap}) / ({100+inc}) * 100 = {ans_str}.",
                [f"Price +{inc}%, Target Spend +{exp_cap}%"],
                [
                    ("Set expenditure ratio", f"(1.{inc:02d}) * C_new = 1.{exp_cap:02d}"),
                    ("% decrease in C", f"(1 - {100+exp_cap}/{100+inc}) * 100 = {ans_str}"),
                ],
                ["% Reduction = (Price% - Spend%) / (100 + Price%) * 100"], ans_str, "HARD"
            ))
        elif kind == 1:  # Election invalid votes + winner margin (HARD)
            invalid_p = 10 + (s % 2) * 10
            win_p = 54 + (s % 5) * 2
            lose_p = 100 - win_p
            diff_p = win_p - lose_p  # % of valid votes
            did_not_vote = 10 + (s % 3) * 5
            # Make roll exact integer
            roll = 1000 * (s + 2) * 5
            valid_votes = Fraction(roll * (100 - did_not_vote) * (100 - invalid_p), 10000)
            margin = valid_votes * Fraction(diff_p, 100)
            # Ask for total roll given margin!
            ans_str = fmt_num(roll)
            opts, idx = numeric_distractors(roll, rng)
            stmt = (
                f"In a municipal election, {did_not_vote}% of voters did not cast their votes, and {invalid_p}% of cast votes were declared invalid. "
                f"The winner received {win_p}% of valid votes and won by {fmt_num(margin)} votes. Find the total voters on the electoral roll."
            )
            items.append(make_q(
                "percentage", 0, stmt, opts, idx,
                f"Roll * {100-did_not_vote}% * {100-invalid_p}% * ({win_p}-{lose_p})% = {fmt_num(margin)} -> Roll = {ans_str}.",
                [f"Abstain={did_not_vote}%, Invalid={invalid_p}%, Winner={win_p}% of valid, Margin={fmt_num(margin)}"],
                [
                    ("Margin fraction of roll", f"{(100-did_not_vote)/100} * {(100-invalid_p)/100} * {diff_p/100}"),
                    ("Divide margin by fraction", f"Total roll = {ans_str}"),
                ],
                ["Margin = Roll * Cast% * Valid% * (Winner% - Loser%)"], ans_str, "HARD"
            ))
        elif kind == 2:  # Exam passing % threshold (MEDIUM)
            p1 = 25 + (s % 4) * 5
            p2 = 40 + (s % 4) * 5
            if p1 >= p2:
                p2 = p1 + 15
            max_marks = 200 + s * 100
            pass_p = 35 + (s % 3) * 5
            if not (p1 < pass_p < p2):
                pass_p = (p1 + p2) // 2
            fail_by = int(round(max_marks * (pass_p - p1) / 100))
            pass_by = int(round(max_marks * (p2 - pass_p) / 100))
            pass_marks = max_marks * pass_p // 100
            ans_str = fmt_num(pass_marks)
            opts, idx = numeric_distractors(pass_marks, rng)
            stmt = (
                f"A candidate scoring {p1}% fails by {fail_by} marks, while another scoring {p2}% gets {pass_by} marks "
                f"more than the minimum passing score. What is the minimum passing score?"
            )
            items.append(make_q(
                "percentage", 0, stmt, opts, idx,
                f"({p2}-{p1})% = {fail_by+pass_by} -> Max = {max_marks}; Passing = {p1}%*{max_marks} + {fail_by} = {ans_str}.",
                [f"s1={p1}% (-{fail_by}), s2={p2}% (+{pass_by})"],
                [
                    ("Find max marks", f"{p2-p1}% = {fail_by+pass_by} => Max = {max_marks}"),
                    ("Passing marks", f"{p1}% of {max_marks} + {fail_by} = {ans_str}"),
                ],
                ["(P2 - P1)% * Max = Fail_gap + Excess_gap"], ans_str, "MEDIUM"
            ))
        else:  # Tax / fresh vs dry fruit water content (MEDIUM)
            fresh_w = 80 + (s % 2) * 5
            dry_w = 15 + (s % 3) * 5
            fresh_kg = 30 + s * 10
            pulp = Fraction(fresh_kg * (100 - fresh_w), 100)
            dry_kg = pulp / Fraction(100 - dry_w, 100)
            ans_str = fmt_num(dry_kg, " kg")
            opts, idx = numeric_distractors(dry_kg, rng, unit=" kg")
            stmt = (
                f"Fresh grapes contain {fresh_w}% water by weight, whereas dried raisins contain {dry_w}% water. "
                f"How many kg of dried raisins can be obtained from {fresh_kg} kg of fresh grapes?"
            )
            items.append(make_q(
                "percentage", 0, stmt, opts, idx,
                f"Non-water pulp = {100-fresh_w}% of {fresh_kg} = {fmt_num(pulp)} kg = {100-dry_w}% of dry weight -> {ans_str}.",
                [f"Fresh={fresh_kg}kg ({100-fresh_w}% pulp), Dry=({100-dry_w}% pulp)"],
                [
                    ("Equate solid pulp mass", f"{fresh_kg} * {100-fresh_w}/100 = Dry * {100-dry_w}/100"),
                    ("Solve for Dry weight", f"Dry = {ans_str}"),
                ],
                ["Fresh * Pulp%_fresh = Dry * Pulp%_dry"], ans_str, "MEDIUM"
            ))
    return items


def gen_profit_and_loss(need, rng):
    items = []
    for i in range(need):
        kind = i % 4
        s = i // 4
        if kind == 0:  # Dishonest dealer markup + false weight (HARD)
            markup = 10 + s * 5
            wt_used = 800 + (s % 3) * 50  # out of 1000g
            gain = (Fraction(100 + markup, wt_used) * 1000 - 100)
            ans_str = fmt_num(gain, "%")
            opts, idx = numeric_distractors(gain, rng, unit="%")
            stmt = (
                f"A trader marks up his goods by {markup}% above cost price and simultaneously uses a faulty weight of {wt_used} g "
                f"instead of 1 kg. What is his actual net profit percentage?"
            )
            items.append(make_q(
                "profit-and-loss", 0, stmt, opts, idx,
                f"Factor = ({100+markup}/100)*(1000/{wt_used}) = {fmt_num(Fraction(100+markup,100)*Fraction(1000,wt_used))} -> Profit = {ans_str}.",
                [f"Markup=+{markup}%, Faulty weight={wt_used}g/1000g"],
                [
                    ("Effective SP/CP ratio", f"({100+markup}/100) * (1000/{wt_used})"),
                    ("Net profit %", f"(Ratio - 1) * 100 = {ans_str}"),
                ],
                ["Net Factor = (1 + m%) * (True_Wt / Used_Wt)"], ans_str, "HARD"
            ))
        elif kind == 1:  # Marked price with discount yielding desired profit -> find CP (MEDIUM)
            disc = 10 + (s % 4) * 5
            prof = 20 + (s % 3) * 5
            mp = 500 + s * 150
            sp = Fraction(mp * (100 - disc), 100)
            cp = sp * Fraction(100, 100 + prof)
            ans_str = fmt_num(cp, prefix="Rs. ")
            opts, idx = numeric_distractors(cp, rng, prefix="Rs. ")
            stmt = (
                f"A retailer lists a router at Rs. {mp}. After allowing a {disc}% discount, she still makes a {prof}% profit. "
                f"Find the cost price of the router."
            )
            items.append(make_q(
                "profit-and-loss", 0, stmt, opts, idx,
                f"SP = {mp}*(1-{disc}%) = {fmt_num(sp)}; CP = {fmt_num(sp)} / (1+{prof}%) = {ans_str}.",
                [f"MP=Rs. {mp}, Discount={disc}%, Profit={prof}%"],
                [
                    ("Compute SP", f"{mp} * {100-disc}/100 = Rs. {fmt_num(sp)}"),
                    ("Back-calculate CP", f"{fmt_num(sp)} * 100/{100+prof} = {ans_str}"),
                ],
                ["CP / MP = (100 - D%) / (100 + P%)"], ans_str, "MEDIUM"
            ))
        elif kind == 2:  # Two items sold at same SP, one +p% one -p% -> net loss (MEDIUM)
            p = 10 + (s % 4) * 5
            sp_each = 1000 + s * 250
            cp1 = Fraction(sp_each * 100, 100 + p)
            cp2 = Fraction(sp_each * 100, 100 - p)
            net_loss = cp1 + cp2 - 2 * sp_each
            ans_str = fmt_num(net_loss, prefix="Rs. ")
            opts, idx = numeric_distractors(net_loss, rng, prefix="Rs. ")
            stmt = (
                f"A dealer sells two laptops at Rs. {sp_each} each. On one he gains {p}% and on the other he loses {p}%. "
                f"What is his total absolute loss across the two transactions?"
            )
            items.append(make_q(
                "profit-and-loss", 0, stmt, opts, idx,
                f"CP1={fmt_num(cp1)}, CP2={fmt_num(cp2)}, Total SP={2*sp_each} -> Loss = {ans_str}.",
                [f"SP1=SP2=Rs. {sp_each}, Gain/Loss=+-{p}%"],
                [
                    ("Find total CP", f"{sp_each}*100/{100+p} + {sp_each}*100/{100-p} = {fmt_num(cp1+cp2)}"),
                    ("Subtract total SP", f"{fmt_num(cp1+cp2)} - {2*sp_each} = {ans_str}"),
                ],
                ["Net Loss% = (x/10)^2 %; Total SP = 2*SP"], ans_str, "MEDIUM"
            ))
        else:  # CP of m items = SP of n items + successive discount (HARD)
            m = 20 + s * 3
            n = 15 + (s % 4) * 2
            gain_p = Fraction(m - n, n) * 100
            ans_str = fmt_num(gain_p, "%")
            opts, idx = numeric_distractors(gain_p, rng, unit="%")
            stmt = (
                f"The cost price of {m} articles equals the selling price of {n} articles. Find the profit percentage."
            )
            items.append(make_q(
                "profit-and-loss", 0, stmt, opts, idx,
                f"SP/CP = {m}/{n} -> Profit% = (({m}-{n})/{n}) * 100 = {ans_str}.",
                [f"{m}*CP = {n}*SP"],
                [
                    ("Ratio SP/CP", f"SP/CP = {m}/{n}"),
                    ("Profit %", f"({m-n}/{n})*100 = {ans_str}"),
                ],
                ["Profit% = ((CP_qty - SP_qty)/SP_qty)*100"], ans_str, "HARD"
            ))
    return items


def gen_simple_interest(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Sum split at two rates -> find larger part (HARD)
            r1 = 6 + (s % 4) * 2
            r2 = r1 + 4 + (s % 2) * 2
            t = 2 + (s % 3)
            p1 = 2000 + s * 500
            p2 = 3000 + (s % 4) * 1000
            tot_p = p1 + p2
            si = Fraction(p1 * r1 * t + p2 * r2 * t, 100)
            ans_str = fmt_num(p2, prefix="Rs. ")
            opts, idx = numeric_distractors(p2, rng, prefix="Rs. ")
            stmt = (
                f"A sum of Rs. {tot_p} is lent in two parts: one at {r1}% p.a. and the rest at {r2}% p.a. simple interest. "
                f"After {t} years, the total interest collected is Rs. {fmt_num(si)}. How much was lent at {r2}% p.a.?"
            )
            items.append(make_q(
                "simple-interest", 0, stmt, opts, idx,
                f"Let P2 at {r2}%: {t}*(({tot_p}-P2)*{r1} + P2*{r2})/100 = {fmt_num(si)} -> P2 = {ans_str}.",
                [f"Total=Rs. {tot_p}, r1={r1}%, r2={r2}%, t={t}y, SI=Rs. {fmt_num(si)}"],
                [
                    ("Compute annual SI", f"Annual SI = {fmt_num(si)}/{t} = {fmt_num(si/t)}"),
                    ("Solve alligation/linear eq", f"({r2}-{r1})% * P2 = {fmt_num(si/t)} - {r1}%*{tot_p} -> P2 = {ans_str}"),
                ],
                ["P2 = (Annual_SI - r1%*P) / (r2% - r1%)"], ans_str, "HARD"
            ))
        elif kind == 1:  # Rate hike delta gives extra interest -> find Principal (MEDIUM)
            p = 2000 + s * 1000
            t = 3 + (s % 4)
            dr = 2 + (s % 4)
            extra = p * dr * t // 100
            ans_str = fmt_num(p, prefix="Rs. ")
            opts, idx = numeric_distractors(p, rng, prefix="Rs. ")
            stmt = (
                f"A sum deposited at simple interest for {t} years would have yielded Rs. {extra} more interest had the "
                f"rate been {dr}% p.a. higher. Find the principal sum."
            )
            items.append(make_q(
                "simple-interest", 0, stmt, opts, idx,
                f"Extra SI = P * {dr}% * {t} = {extra} -> P = {ans_str}.",
                [f"t={t}y, delta_r={dr}%, delta_SI=Rs. {extra}"],
                [
                    ("Set delta formula", f"P * {dr} * {t} / 100 = {extra}"),
                    ("Solve for P", f"P = {extra}*100/{dr*t} = {ans_str}"),
                ],
                ["P = (Extra_SI * 100) / (Delta_R * T)"], ans_str, "MEDIUM"
            ))
        else:  # Sum becomes m times in t1 years -> how long to become n times (MEDIUM)
            m = 2 + (s % 3)
            n = m + 2 + (s % 3)
            t1 = (m - 1) * (3 + s)
            t2 = Fraction(n - 1, m - 1) * t1
            ans_str = fmt_num(t2, " years")
            opts, idx = numeric_distractors(t2, rng, unit=" years")
            stmt = (
                f"A principal becomes {m} times itself in {t1} years at simple interest. "
                f"In how many years will it become {n} times itself at the same rate?"
            )
            items.append(make_q(
                "simple-interest", 0, stmt, opts, idx,
                f"SI grows linearly: (n-1)/(m-1) * t1 = ({n-1}/{m-1}) * {t1} = {ans_str}.",
                [f"m={m} in t1={t1}y, target multiple={n}"],
                [
                    ("Use linear SI rule", f"(T2 / {t1}) = ({n}-1)/({m}-1)"),
                    ("Solve", f"T2 = {ans_str}"),
                ],
                ["T2 = T1 * (n - 1) / (m - 1)"], ans_str, "MEDIUM"
            ))
    return items


def gen_compound_interest(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # CI - SI difference for 3 years -> find P (HARD)
            r = [5, 10, 20][s % 3]
            p = 4000 * (s + 1)
            # 3-year CI - SI = P * (r/100)^2 * (3 + r/100)
            rf = Fraction(r, 100)
            diff = p * rf * rf * (3 + rf)
            ans_str = fmt_num(p, prefix="Rs. ")
            opts, idx = numeric_distractors(p, rng, prefix="Rs. ")
            stmt = (
                f"The difference between compound interest and simple interest on a certain sum for 3 years at {r}% p.a. "
                f"compounded annually is Rs. {fmt_num(diff)}. Find the principal sum."
            )
            items.append(make_q(
                "compound-interest", 0, stmt, opts, idx,
                f"CI - SI (3 yr) = P*(r/100)^2*(3 + r/100) = {fmt_num(diff)} -> P = {ans_str}.",
                [f"r={r}%, t=3y, CI-SI=Rs. {fmt_num(diff)}"],
                [
                    ("3-year formula", f"P * ({r}/100)^2 * (300 + {r})/100 = {fmt_num(diff)}"),
                    ("Solve for P", f"P = {ans_str}"),
                ],
                ["Diff_3yr = P * (r/100)^2 * (3 + r/100)"], ans_str, "HARD"
            ))
        elif kind == 1:  # Doubles/triples in t1 years -> becomes k^m times (MEDIUM)
            base_mult = 2 if s % 2 == 0 else 3
            pow_m = 3 + (s % 3)
            target = base_mult ** pow_m
            t1 = 3 + s
            t2 = t1 * pow_m
            ans_str = fmt_num(t2, " years")
            opts, idx = numeric_distractors(t2, rng, unit=" years")
            stmt = (
                f"A sum of money at compound interest becomes {base_mult} times itself in {t1} years. "
                f"In how many years will it become {target} times itself at the same rate?"
            )
            items.append(make_q(
                "compound-interest", 0, stmt, opts, idx,
                f"{target} = {base_mult}^{pow_m}, so time = {pow_m} * {t1} = {ans_str}.",
                [f"Multiple={base_mult} in {t1}y, target={target}"],
                [
                    ("Express target as power", f"{target} = {base_mult}^{pow_m}"),
                    ("Multiply years", f"{pow_m} * {t1} = {ans_str}"),
                ],
                ["If A = P*k^1 in t years, then P*k^m in m*t years"], ans_str, "MEDIUM"
            ))
        else:  # Equal annual installments CI repayment (HARD)
            r = [5, 10, 20][s % 3]
            inst = 1210 if r == 10 else (441 if r == 5 else 1440)
            inst *= (1 + s)
            rf = Fraction(100, 100 + r)
            loan = inst * rf + inst * rf * rf
            ans_str = fmt_num(loan, prefix="Rs. ")
            opts, idx = numeric_distractors(loan, rng, prefix="Rs. ")
            stmt = (
                f"A loan is repaid in two equal annual installments of Rs. {inst} each at {r}% p.a. compound interest. "
                f"What was the principal amount borrowed?"
            )
            items.append(make_q(
                "compound-interest", 0, stmt, opts, idx,
                f"P = {inst}/(1+{r}/100) + {inst}/(1+{r}/100)^2 = {ans_str}.",
                [f"Installment=Rs. {inst}, r={r}%, n=2"],
                [
                    ("Present value of 1st installment", f"{inst} * 100/{100+r} = Rs. {fmt_num(inst*rf)}"),
                    ("Present value of 2nd installment", f"{inst} * (100/{100+r})^2 = Rs. {fmt_num(inst*rf*rf)}"),
                    ("Sum PVs", f"P = {ans_str}"),
                ],
                ["P = X/(1+r) + X/(1+r)^2"], ans_str, "HARD"
            ))
    return items


def gen_partnership(need, rng):
    items = []
    for i in range(need):
        kind = i % 2
        s = i // 2
        a = (4 + s) * 10000
        b = (5 + (s % 4)) * 10000
        c = (6 + (s % 3)) * 10000
        if kind == 0:  # Dynamic capital addition/withdrawal after m months (HARD)
            m = 4 + (s % 4)
            delta_a = 10000
            wa = a * m + (a + delta_a) * (12 - m)
            wb = b * m + (b - delta_a) * (12 - m)
            wc = c * 12
            tot_w = wa + wb + wc
            g = math.gcd(math.gcd(wa, wb), wc)
            unit_profit = 1000 * (2 + (s % 4))
            profit = unit_profit * (tot_w // g)
            b_share = Fraction(profit * wb, tot_w)
            ans_str = fmt_num(b_share, prefix="Rs. ")
            opts, idx = numeric_distractors(b_share, rng, prefix="Rs. ")
            stmt = (
                f"A, B, and C start a venture with Rs. {a}, Rs. {b}, and Rs. {c}. After {m} months, A invests Rs. {delta_a} more "
                f"while B withdraws Rs. {delta_a}. At year end, total profit is Rs. {profit}. Find B's share."
            )
            items.append(make_q(
                "partnership", 0, stmt, opts, idx,
                f"Capital-months: A={wa}, B={wb}, C={wc} -> B's share = {ans_str}.",
                [f"A:{a}->+{delta_a}@{m}m, B:{b}->-{delta_a}@{m}m, C:{c}@12m"],
                [
                    ("Compute capital-month weights", f"A={wa}, B={wb}, C={wc}"),
                    ("B's share", f"{profit} * ({wb}/{tot_w}) = {ans_str}"),
                ],
                ["Profit Share = Investment * Time"], ans_str, "HARD"
            ))
        else:  # Active partner management fee % + remainder split (MEDIUM)
            mgmt = 10 + (s % 3) * 5
            wa, wb = (3 + (s % 3)), (4 + (s % 3))
            tot_p = (wa + wb) * (1500 + s * 500)
            fee = Fraction(tot_p * mgmt, 100)
            rem = tot_p - fee
            a_total = fee + Fraction(rem * wa, wa + wb)
            ans_str = fmt_num(a_total, prefix="Rs. ")
            opts, idx = numeric_distractors(a_total, rng, prefix="Rs. ")
            stmt = (
                f"A and B invest in ratio {wa}:{wb}. As managing partner, A receives {mgmt}% of total profit as salary, "
                f"and the rest is split in their investment ratio. Out of Rs. {tot_p} total profit, what does A receive?"
            )
            items.append(make_q(
                "partnership", 0, stmt, opts, idx,
                f"A gets {mgmt}% salary (Rs. {fmt_num(fee)}) + {wa}/{wa+wb} of remaining Rs. {fmt_num(rem)} = {ans_str}.",
                [f"Ratio={wa}:{wb}, Fee={mgmt}%, Profit=Rs. {tot_p}"],
                [
                    ("A's salary", f"{mgmt}% of {tot_p} = Rs. {fmt_num(fee)}"),
                    ("A's share of remainder", f"{wa}/{wa+wb} * {fmt_num(rem)} = Rs. {fmt_num(rem*wa/(wa+wb))}; Total = {ans_str}"),
                ],
                ["Active Share = Fee + Ratio_Share * (Profit - Fee)"], ans_str, "MEDIUM"
            ))
    return items


def gen_ratio_and_proportion(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Income-Expenditure unequal savings cross-mult (HARD)
            inc_a, inc_b = 5 + (s % 3), 3 + (s % 2)
            exp_a, exp_b = 9 + (s % 2), 5
            if inc_a * exp_b == inc_b * exp_a:
                exp_a += 2
            sav_a = 1400 + s * 300
            sav_b = 800 + (s % 3) * 300
            den = inc_a * exp_b - inc_b * exp_a
            num = sav_a * exp_b - sav_b * exp_a
            if den * num <= 0:
                sav_a = inc_a * 600 + s * 100
                sav_b = inc_b * 300
                den = inc_a * exp_b - inc_b * exp_a
                num = sav_a * exp_b - sav_b * exp_a
            x = Fraction(num, den)
            ans_a = inc_a * x
            ans_str = fmt_num(ans_a, prefix="Rs. ")
            opts, idx = numeric_distractors(ans_a, rng, prefix="Rs. ")
            stmt = (
                f"The monthly incomes of A and B are in the ratio {inc_a}:{inc_b}, and their expenditures are in the ratio {exp_a}:{exp_b}. "
                f"If A saves Rs. {sav_a} and B saves Rs. {sav_b} per month, find A's monthly income."
            )
            items.append(make_q(
                "ratio-and-proportion", 0, stmt, opts, idx,
                f"({inc_a}x - {sav_a}) / ({inc_b}x - {sav_b}) = {exp_a}/{exp_b} gives x = {fmt_num(x)}, so A's income = {ans_str}.",
                [f"Inc={inc_a}:{inc_b}, Exp={exp_a}:{exp_b}, Sav=({sav_a},{sav_b})"],
                [
                    ("Cross multiply", f"{exp_b}({inc_a}x - {sav_a}) = {exp_a}({inc_b}x - {sav_b})"),
                    ("Solve for x and A", f"x = {fmt_num(x)} -> A = {ans_str}"),
                ],
                ["(Inc_A - Sav_A) / (Inc_B - Sav_B) = Exp_A / Exp_B"], ans_str, "HARD"
            ))
        elif kind == 1:  # Coin denomination ratios (MEDIUM)
            r1, r2, r3 = 2 + (s % 3), 3 + (s % 4), 5 + (s % 3)
            # Rs. 1, 50p, 25p coins
            unit_val = Fraction(r1 * 100 + r2 * 50 + r3 * 25, 100)
            k = 8 + s * 4
            total_rs = unit_val * k
            coins_25p = r3 * k
            ans_str = fmt_num(coins_25p)
            opts, idx = numeric_distractors(coins_25p, rng)
            stmt = (
                f"A bag contains Rs. 1, 50-paisa, and 25-paisa coins in the ratio {r1}:{r2}:{r3}, amounting to Rs. {fmt_num(total_rs)}. "
                f"How many 25-paisa coins are in the bag?"
            )
            items.append(make_q(
                "ratio-and-proportion", 0, stmt, opts, idx,
                f"Value per ratio bundle = Rs. {fmt_num(unit_val)}; multiplier k = {k} -> 25p coins = {r3}*{k} = {ans_str}.",
                [f"Ratios={r1}:{r2}:{r3} for Rs.1, 50p, 25p; Total=Rs. {fmt_num(total_rs)}"],
                [
                    ("Bundle value", f"1*{r1} + 0.5*{r2} + 0.25*{r3} = Rs. {fmt_num(unit_val)}"),
                    ("Find 25p coins", f"k = {fmt_num(total_rs)}/{fmt_num(unit_val)} = {k}; count = {ans_str}"),
                ],
                ["Total Value = k * Sum(ratio_i * coin_value_i)"], ans_str, "MEDIUM"
            ))
        else:  # Mean/third proportional algebraic shift (MEDIUM)
            a = 4 + (s % 5) * 2
            b = 9 + (s % 4) * 3
            # What number x added to a, b, c, d makes proportion? Pick 4 numbers with known x
            x = 3 + (s % 5)
            p1, p2, p3, p4 = 6 - x, 10 - x, 14 - x, 22 - x
            # Check (p1+x)/(p2+x) = 6/10 = 3/5, (p3+x)/(p4+x) = 14/22 != 3/5; make exact: 6, 10, 12, 20!
            p1, p2, p3, p4 = 6 - x + s, 10 - x + s, 12 - x + 2*s, 20 - x + 2*s
            # Recalculate: let base a=6+s, b=10+s? Wait (6+s)/(10+s) != (12+2s)/(20+2s) works!
            a0, b0 = 6 + s, 10 + s
            c0, d0 = 2 * a0, 2 * b0
            q1, q2, q3, q4 = a0 - x, b0 - x, c0 - x, d0 - x
            ans_str = fmt_num(x)
            opts, idx = numeric_distractors(x, rng)
            stmt = (
                f"What number must be added to each of {q1}, {q2}, {q3}, and {q4} so that the resulting numbers are in proportion?"
            )
            items.append(make_q(
                "ratio-and-proportion", 0, stmt, opts, idx,
                f"({q1}+x)/({q2}+x) = ({q3}+x)/({q4}+x) resolves to x = {ans_str} (yielding {a0}:{b0} = {c0}:{d0}).",
                [f"Numbers: {q1}, {q2}, {q3}, {q4}"],
                [
                    ("Set proportion", f"({q1}+x)/({q2}+x) = ({q3}+x)/({q4}+x)"),
                    ("Solve for x", f"x = {ans_str}"),
                ],
                ["(a+x)(d+x) = (b+x)(c+x)"], ans_str, "MEDIUM"
            ))
    return items


def gen_alligation_or_mixture(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Repeated draw-and-replace n times (HARD)
            V = 40 + s * 10
            draw = 4 + (s % 3) * 2
            n = 3 if s % 2 == 0 else 2
            rem_milk = V * (Fraction(V - draw, V) ** n)
            ans_str = fmt_num(rem_milk, " L")
            opts, idx = numeric_distractors(rem_milk, rng, unit=" L")
            stmt = (
                f"A cask contains {V} liters of pure milk. {draw} liters of milk are drawn out and replaced with water. "
                f"This process is repeated {n - 1} more time(s) (for {n} operations total). How much milk remains?"
            )
            items.append(make_q(
                "alligation-or-mixture", 0, stmt, opts, idx,
                f"Milk left = {V} * (1 - {draw}/{V})^{n} = {ans_str}.",
                [f"Initial={V}L, Draw={draw}L, Steps={n}"],
                [
                    ("Apply dilution formula", f"{V} * ({V-draw}/{V})^{n}"),
                    ("Compute remaining milk", f"{ans_str}"),
                ],
                ["Final = V * (1 - x/V)^n"], ans_str, "HARD"
            ))
        elif kind == 1:  # Vessel ratio mixing -> target concentration (HARD)
            # Vessel A: a:b milk:water, Vessel B: c:d milk:water -> target e:f
            ma = Fraction(5, 7)
            mb = Fraction(2, 7)
            target = Fraction(1, 2)
            # Vary proportions cleanly
            a, b = 5 + s, 2 + (s % 2)
            c, d = 2 + (s % 2), 5 + (s % 3)
            fa = Fraction(a, a + b)
            fb = Fraction(c, c + d)
            ft = Fraction(1, 2)
            ratio = (ft - fb) / (fa - ft)
            ans_str = f"{ratio.numerator}:{ratio.denominator}"
            r_cands = [f"{ratio.denominator}:{ratio.numerator}", f"{ratio.numerator+1}:{ratio.denominator}", f"{ratio.numerator}:{ratio.denominator+2}", f"{ratio.numerator+2}:{ratio.denominator+1}", f"{ratio.numerator+1}:{ratio.denominator+3}"]
            opts, idx = unique_options(ans_str, r_cands, rng)
            stmt = (
                f"Vessel P contains milk and water in ratio {a}:{b}, and Vessel Q contains them in ratio {c}:{d}. "
                f"In what ratio should liquids from P and Q be mixed to obtain a new mixture with equal milk and water?"
            )
            items.append(make_q(
                "alligation-or-mixture", 0, stmt, opts, idx,
                f"By alligation on milk fraction ({a}/{a+b}, {c}/{c+d} -> 1/2): ratio = {ans_str}.",
                [f"P milk={a}/{a+b}, Q milk={c}/{c+d}, Target=1/2"],
                [
                    ("Apply rule of alligation", f"(1/2 - {c}/{c+d}) : ({a}/{a+b} - 1/2)"),
                    ("Simplify ratio", ans_str),
                ],
                ["Ratio = (Mean - Low) : (High - Mean)"], ans_str, "HARD"
            ))
        else:  # Mixing water with milk to gain p% at CP (MEDIUM)
            gain = 20 + (s % 5) * 5
            tot = 40 + s * 12
            water = Fraction(tot * gain, 100 + gain)
            ans_str = fmt_num(water, " L")
            opts, idx = numeric_distractors(water, rng, unit=" L")
            stmt = (
                f"A milkman mixes water with pure milk and sells {fmt_num(tot)} liters of the mixture at the cost price of pure milk, "
                f"making a {gain}% profit. How many liters of water are in the mixture?"
            )
            items.append(make_q(
                "alligation-or-mixture", 0, stmt, opts, idx,
                f"Water:Milk = {gain}:100 -> Water = {tot} * ({gain}/{100+gain}) = {ans_str}.",
                [f"Total mixture={tot}L, Profit={gain}%"],
                [
                    ("Water to milk ratio", f"Water : Milk = {gain} : 100"),
                    ("Calculate water volume", f"{tot} * {gain}/{100+gain} = {ans_str}"),
                ],
                ["Water/Milk = Profit% / 100"], ans_str, "MEDIUM"
            ))
    return items


def gen_average(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Batsman k-th innings raises average (MEDIUM)
            n = 11 + (s % 6) * 2
            score = 80 + (s % 5) * 15
            inc = 3 + (s % 4)
            # (n-1)*old + score = n*(old + inc) -> old = score - n*inc -> new = old + inc
            old_avg = score - n * inc
            if old_avg <= 10:
                score = 120 + (s % 4) * 10
                old_avg = score - n * inc
            new_avg = old_avg + inc
            ans_str = fmt_num(new_avg)
            opts, idx = numeric_distractors(new_avg, rng)
            stmt = (
                f"A cricketer scores {score} runs in his {n}th innings, raising his batting average by {inc} runs. "
                f"What is his new average after the {n}th innings?"
            )
            items.append(make_q(
                "average", 0, stmt, opts, idx,
                f"Old average = {score} - {n}*{inc} = {old_avg}; New average = {old_avg} + {inc} = {ans_str}.",
                [f"Innings={n}, Score={score}, Delta avg=+{inc}"],
                [
                    ("Runs needed to raise prior innings", f"({n}-1)*{inc} = {(n-1)*inc}"),
                    ("New average", f"{score} - {(n-1)*inc} = {ans_str}"),
                ],
                ["New Avg = Score - (n - 1)*Delta_Avg"], ans_str, "MEDIUM"
            ))
        elif kind == 1:  # Weighted average + misread error correction (HARD)
            n = 20 + (s % 5) * 5
            given_avg = 50 + (s % 4) * 5
            w1, c1 = 38 + (s % 5), 68 + (s % 5)
            w2, c2 = 42, 62
            corr_avg = Fraction(n * given_avg + (c1 - w1) + (c2 - w2), n)
            ans_str = fmt_num(corr_avg)
            opts, idx = numeric_distractors(corr_avg, rng)
            stmt = (
                f"The mean marks of {n} students was computed as {given_avg}. Later it was found that two scores were misread "
                f"as {w1} and {w2} instead of the actual {c1} and {c2}. Find the correct mean."
            )
            items.append(make_q(
                "average", 0, stmt, opts, idx,
                f"Net sum adjustment = ({c1}-{w1}) + ({c2}-{w2}) = {(c1-w1)+(c2-w2)}; Correct mean = {ans_str}.",
                [f"N={n}, Old mean={given_avg}, Wrong=({w1},{w2}), True=({c1},{c2})"],
                [
                    ("Compute sum correction", f"({c1}+{c2}) - ({w1}+{w2}) = {(c1+c2)-(w1+w2)}"),
                    ("Adjust mean", f"{given_avg} + {(c1+c2)-(w1+w2)}/{n} = {ans_str}"),
                ],
                ["New Mean = Old Mean + (True Sum - Wrong Sum)/N"], ans_str, "HARD"
            ))
        else:  # Overlapping groups (first k + last m = N + 1) -> find middle term (HARD)
            total_n = 11 + (s % 4) * 2
            half = (total_n + 1) // 2
            avg_all = 40 + (s % 5) * 4
            avg_first = avg_all - 4 - (s % 3)
            avg_last = avg_all + 6 + (s % 3)
            mid_val = half * avg_first + half * avg_last - total_n * avg_all
            ans_str = fmt_num(mid_val)
            opts, idx = numeric_distractors(mid_val, rng)
            stmt = (
                f"The average of {total_n} observations is {avg_all}. If the average of the first {half} observations is {avg_first} "
                f"and that of the last {half} observations is {avg_last}, find the value of the {half}th observation."
            )
            items.append(make_q(
                "average", 0, stmt, opts, idx,
                f"Middle = {half}*{avg_first} + {half}*{avg_last} - {total_n}*{avg_all} = {ans_str}.",
                [f"N={total_n}, Avg={avg_all}, First {half}={avg_first}, Last {half}={avg_last}"],
                [
                    ("Sum of overlapping halves", f"{half}*{avg_first} + {half}*{avg_last} = {half*(avg_first+avg_last)}"),
                    ("Subtract total sum", f"{half*(avg_first+avg_last)} - {total_n*avg_all} = {ans_str}"),
                ],
                ["Middle = Sum(First k) + Sum(Last m) - Sum(All)"], ans_str, "HARD"
            ))
    return items


def main():
    deficits = load_deficits()
    rng = random.Random(20261128)
    generators = {
        "time-and-work": gen_time_and_work,
        "pipes-and-cistern": gen_pipes_and_cistern,
        "chain-rule": gen_chain_rule,
        "time-and-distance": gen_time_and_distance,
        "problems-on-trains": gen_problems_on_trains,
        "boats-and-streams": gen_boats_and_streams,
        "races-and-games": gen_races_and_games,
        "percentage": gen_percentage,
        "profit-and-loss": gen_profit_and_loss,
        "simple-interest": gen_simple_interest,
        "compound-interest": gen_compound_interest,
        "partnership": gen_partnership,
        "ratio-and-proportion": gen_ratio_and_proportion,
        "alligation-or-mixture": gen_alligation_or_mixture,
        "average": gen_average,
    }
    for tid, fn in generators.items():
        items = fn(deficits[tid]["need"], rng)
        write_topic(tid, items, deficits)


if __name__ == "__main__":
    main()
