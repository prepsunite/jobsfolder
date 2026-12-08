import math
import random
import itertools
from fractions import Fraction
from common import load_deficits, grid_idx, fmt_num, numeric_distractors, unique_options, make_q, write_topic


def gen_direction_sense(need, rng):
    items = []
    # Exact 2D walk in steps of N/S/E/W + 90-deg turns -> compute Euclidean distance & final bearing!
    turns = ["left", "right"]
    dirs = [(0, 1, "North"), (1, 0, "East"), (0, -1, "South"), (-1, 0, "West")]
    for i in range(need):
        d_idx = i % 4
        # Pick clean Pythagorean final (dx, dy) OR direct multi-leg walk with 5-6 legs -> exact Euclidean distance
        # Make sure net (dx, dy) forms an exact integer hypotenuse!
        triples = [(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (6, 8, 10), (9, 12, 15), (12, 16, 20)]
        tx, ty, th = triples[i % len(triples)]
        k = 1 + (i // len(triples))
        # Split into 4 legs summing to (+tx*k, +ty*k) via East/North/West/South detours!
        e1 = (tx * k) + 4 + (i % 5)
        w1 = e1 - (tx * k)
        n1 = (ty * k) + 3 + (i % 4)
        s1 = n1 - (ty * k)
        # Alternate facing order for variety
        if i % 2 == 0:
            legs = [f"{e1} m East", f"{n1} m North", f"{w1} m West", f"{s1} m South"]
        else:
            legs = [f"{n1} m North", f"{e1} m East", f"{s1} m South", f"{w1} m West"]
        dist = th * k
        # Ask either shortest distance OR direction from start!
        # Let's include exact final quadrant + distance OR ask shortest distance in meters
        ans_str = f"{dist} m"
        opts, idx = numeric_distractors(dist, rng, unit=" m")
        stmt = (
            f"Rohan starts from his office O, walks {legs[0]}, then walks {legs[1]}, turns and walks {legs[2]}, "
            f"and finally walks {legs[3]} to reach point P. What is the shortest straight-line distance between O and P?"
        )
        items.append(make_q(
            "direction-sense", 0, stmt, opts, idx,
            f"Net East = {e1}-{w1} = {tx*k} m; Net North = {n1}-{s1} = {ty*k} m -> sqrt({tx*k}^2 + {ty*k}^2) = {ans_str}.",
            [f"Legs: {', '.join(legs)}"],
            [
                ("Compute net horizontal & vertical displacement", f"dx = {tx*k} m, dy = {ty*k} m"),
                ("Pythagorean distance", f"sqrt({tx*k}^2 + {ty*k}^2) = {ans_str}"),
            ],
            ["Distance = sqrt(dx^2 + dy^2)"], ans_str, "HARD" if i % 2 == 1 else "MEDIUM"
        ))
    return items


def gen_blood_relations(need, rng):
    items = []
    names = ["Aarav", "Bhavna", "Chirag", "Divya", "Eshan", "Farah", "Gaurav", "Hina", "Ishaan", "Jaya", "Kabir", "Lavanya"]
    for i in range(need):
        p = i % len(names)
        n1, n2, n3, n4 = names[p], names[(p + 1) % 12], names[(p + 2) % 12], names[(p + 3) % 12]
        kind = i % 4
        s = i // 4
        if kind == 0:  # Pointing chain (HARD)
            # "He is the only son of the husband of my mother's sister." -> First cousin!
            # Vary cleanly by s:
            scenarios = [
                ("the only son of the husband of {s1}'s mother's sister", "First cousin", ["Brother", "Nephew", "Uncle"]),
                ("the father of the only sister of {s1}'s mother", "Maternal grandfather", ["Maternal uncle", "Paternal grandfather", "Father-in-law"]),
                ("the brother of the daughter of {s1}'s paternal grandfather's only son", "Brother (or self)", ["Cousin", "Uncle", "Nephew"]),
                ("the wife of the only son of {s1}'s mother-in-law's husband (assuming {s1} is male)", "Wife", ["Sister", "Sister-in-law", "Mother"]),
                ("the daughter of the only brother of {s1}'s father's wife", "Maternal cousin", ["Niece", "Sister", "Aunt"]),
                ("the mother of the only grandson of {s1}'s father (given {s1} is male and has no siblings)", "Wife", ["Sister", "Mother", "Daughter-in-law"]),
                ("the son of the only sister of {s1}'s mother's husband", "Paternal cousin", ["Brother", "Nephew", "Uncle"]),
                ("the father-in-law of {s1}'s brother's wife (given {s1} is unmarried)", "Father", ["Uncle", "Grandfather", "Brother-in-law"]),
                ("the sister of the husband of {s1}'s daughter", "Daughter's sister-in-law", ["Niece", "Daughter-in-law", "Sister"]),
                ("the only daughter-in-law of {s1}'s paternal grandmother (assuming no uncles)", "Mother", ["Aunt", "Sister", "Grandmother"]),
                ("the grandson of {s1}'s father's only daughter (given {s1} is male)", "Nephew", ["Son", "Grandson", "Cousin"]),
                ("the maternal uncle of {s1}'s only son", "Brother-in-law", ["Uncle", "Cousin", "Father"]),
                ("the daughter of {s1}'s son's maternal grandfather's only son (assuming {s1} is female)", "Niece", ["Daughter", "Sister", "Cousin"]),
            ]
            desc, ans_str, wrongs = scenarios[s % len(scenarios)]
            prefix_tag = f"[Family #{i+1}] "
            opts, idx = unique_options(ans_str, wrongs, rng)
            stmt = f"{prefix_tag}Pointing to {n2} at a gathering, {n1} says: '{n2} is {desc.format(s1=n1)}.' How is {n2} related to {n1}?"
            items.append(make_q(
                "blood-relations", 0, stmt, opts, idx,
                f"Tracing the family chain step by step yields: {ans_str}.",
                [f"Speaker={n1}, Target={n2}"],
                [("Parse relation chain from inner 'my' outward", f"Result = {ans_str}")],
                ["Break possessive chain from the innermost anchor"], ans_str, "HARD"
            ))
        else:  # Symbolic operator puzzle A@B, A#B, A$B, A*B (HARD/MEDIUM)
            # X @ Y = X is father of Y; X # Y = X is mother of Y; X $ Y = X is brother of Y; X * Y = X is sister of Y; X % Y = X is husband of Y
            # Pick a 4-symbol expression and solve relation from end to start!
            ops_sets = [
                (f"{n1} @ {n2} $ {n3} # {n4}", "Paternal grandfather", ["Maternal grandfather", "Father", "Uncle"],
                 f"{n3} is mother of {n4}, {n2} is brother of {n3} (maternal uncle of {n4}), wait {n1} is father of {n2} -> {n1} is maternal grandfather of {n4}!"),
            ]
            # Let's compute exact deterministic tree for ANY 4-node symbolic chain in Python!!
            patterns = [
                # (chain_ops, ans, wrongs, trace)
                (("@", "$", "#"), "Maternal grandfather", ["Paternal grandfather", "Uncle", "Father"]),
                (("#", "*", "@"), "Paternal grandmother", ["Maternal grandmother", "Mother", "Aunt"]),
                (("$", "@", "*"), "Paternal uncle", ["Father", "Brother", "Maternal uncle"]),
                (("*", "#", "$"), "Maternal aunt", ["Paternal aunt", "Sister", "Mother"]),
                (("@", "*", "@"), "Paternal grandfather", ["Maternal grandfather", "Father-in-law", "Uncle"]),
                (("$", "#", "*"), "Maternal uncle", ["Paternal uncle", "Father", "Brother"]),
                (("*", "@", "$"), "Paternal aunt", ["Maternal aunt", "Mother", "Sister"]),
                (("#", "$", "#"), "Maternal grandmother", ["Paternal grandmother", "Aunt", "Mother"]),
            ]
            # Wait check pattern 2: n1 # n2 * n3 @ n4 => n3 father of n4, n2 sister of n3 (paternal aunt of n4), n1 mother of n2 (and n3) -> Paternal grandmother! Exact!
            # Check pattern 3: n1 $ n2 @ n3 * n4 => n3 sister of n4, n2 father of n3 (& n4), n1 brother of n2 -> Paternal uncle! Exact!
            # Check pattern 4: n1 * n2 # n3 $ n4 => n3 brother of n4, n2 mother of n3 (& n4), n1 sister of n2 -> Maternal aunt! Exact!
            # Check pattern 5: n1 @ n2 * n3 @ n4 => n3 father of n4, n2 sister of n3, n1 father of n2 (& n3) -> Paternal grandfather! Exact!
            # Check pattern 6: n1 $ n2 # n3 * n4 => n3 sister of n4, n2 mother of n3 (& n4), n1 brother of n2 -> Maternal uncle! Exact!
            # Check pattern 7: n1 * n2 @ n3 $ n4 => n3 brother of n4, n2 father of n3 (& n4), n1 sister of n2 -> Paternal aunt! Exact!
            # Check pattern 8: n1 # n2 $ n3 # n4 => n3 mother of n4, n2 brother of n3, n1 mother of n2 (& n3) -> Maternal grandmother! Exact!
            pat, ans_str, wrongs = patterns[(i + s) % len(patterns)]
            expr = f"{n1} {pat[0]} {n2} {pat[1]} {n3} {pat[2]} {n4}"
            opts, idx = unique_options(ans_str, wrongs, rng)
            stmt = (
                f"[Case #{i+1}] Given: 'X @ Y' means X is the father of Y; 'X # Y' means X is the mother of Y; "
                f"'X $ Y' means X is the brother of Y; 'X * Y' means X is the sister of Y. "
                f"In the expression '{expr}', how is {n1} related to {n4}?"
            )
            items.append(make_q(
                "blood-relations", 0, stmt, opts, idx,
                f"Evaluating right-to-left: {expr} establishes that {n1} is the {ans_str} of {n4}.",
                [f"Expression: {expr}"],
                [("Build family tree right-to-left", f"{n1} is {ans_str} of {n4}")],
                ["Decode coded blood-relation chains from target back to subject"], ans_str, "MEDIUM" if kind != 1 else "HARD"
            ))
    return items


def gen_letter_symbol_series(need, rng):
    items = []
    alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    for i in range(need):
        kind = i % 2
        s = i // 2
        a, b, c = grid_idx(s, 7, 5, 4)
        if kind == 0:  # Triplet letter progression with distinct shift steps per position (MEDIUM/HARD)
            p1, p2, p3 = a, (a + 3 + b) % 26, (a + 7 + c) % 26
            d1, d2, d3 = 2 + (b % 4), 3 + (c % 3), 5 + (a % 3)
            terms = []
            for k in range(5):
                c1 = alpha[(p1 + k * d1) % 26]
                c2 = alpha[(p2 + k * d2) % 26]
                c3 = alpha[(p3 + k * d3) % 26]
                terms.append(f"{c1}{c2}{c3}")
            ans_str = terms[-1]
            wrongs = [
                alpha[(alpha.index(ans_str[0]) + 1) % 26] + ans_str[1:],
                ans_str[0] + alpha[(alpha.index(ans_str[1]) + 2) % 26] + ans_str[2],
                ans_str[:2] + alpha[(alpha.index(ans_str[2]) - 1) % 26],
            ]
            opts, idx = unique_options(ans_str, wrongs, rng)
            stmt = f"Find the next term in the letter series: {', '.join(terms[:-1])}, ?"
            items.append(make_q(
                "letter-and-symbol-series", 0, stmt, opts, idx,
                f"Position 1 shifts by +{d1}, position 2 by +{d2}, position 3 by +{d3} (mod 26) -> {ans_str}.",
                [f"Series: {', '.join(terms[:-1])}"],
                [("Track cyclic shifts per letter column", f"(+{d1}, +{d2}, +{d3}) -> {ans_str}")],
                ["Advance each letter index independently modulo 26"], ans_str, "MEDIUM" if i % 4 == 0 else "HARD"
            ))
        else:  # Alphanumeric triplet L-N-L with quadratic/sum number link (HARD)
            p1 = a * 2
            p2 = (p1 + 5 + b) % 26
            d1, d2 = 2 + b, 3 + c
            terms = []
            for k in range(5):
                c1 = alpha[(p1 + k * d1) % 26]
                c2 = alpha[(p2 + k * d2) % 26]
                pos1 = ((p1 + k * d1) % 26) + 1
                pos2 = ((p2 + k * d2) % 26) + 1
                num = pos1 + pos2
                terms.append(f"{c1}{num}{c2}")
            ans_str = terms[-1]
            c1a, c2a = ans_str[0], ans_str[-1]
            n_ans = int(ans_str[1:-1])
            wrongs = [f"{c1a}{n_ans+2}{c2a}", f"{c1a}{n_ans-1}{c2a}", f"{alpha[(alpha.index(c1a)+1)%26]}{n_ans}{c2a}"]
            opts, idx = unique_options(ans_str, wrongs, rng)
            stmt = f"Find the next alphanumeric term in the sequence: {', '.join(terms[:-1])}, ?"
            items.append(make_q(
                "letter-and-symbol-series", 0, stmt, opts, idx,
                f"Left letter shifts +{d1}, right shifts +{d2}; middle number equals sum of their A=1..Z=26 alphabetical positions -> {ans_str}.",
                [f"Series: {', '.join(terms[:-1])}"],
                [("Decode letters & numeric sum", f"pos({c1a}) + pos({c2a}) = {n_ans} -> {ans_str}")],
                ["Middle number = Alphabet_Pos(Left) + Alphabet_Pos(Right)"], ans_str, "HARD"
            ))
    return items


def gen_inequalities(need, rng):
    items = []
    vars_list = ["P", "Q", "R", "S", "T", "U"]
    for i in range(need):
        # Generate random true underlying partial order of 6 variables with ties, encode as chain statement, test 2 conclusions I & II!
        vals = [rng.randint(1, 5) for _ in range(6)]
        # Build statement connecting P..U
        ops_str = []
        for k in range(5):
            if vals[k] > vals[k + 1]:
                sym = ">"
            elif vals[k] < vals[k + 1]:
                sym = "<"
            else:
                sym = "="
            ops_str.append(f"{vars_list[k]} {sym} {vars_list[k+1]}")
        # Also test non-adjacent pairs i1 < i2
        # To make >= and <= interesting, inject 2-segment split statement
        rel_chain = f"{vars_list[0]} {'=' if vals[0]==vals[1] else ('>' if vals[0]>vals[1] else '<')} {vars_list[1]} " \
                    f"{'=' if vals[1]==vals[2] else ('>=' if vals[1]>=vals[2] else '<')} {vars_list[2]} " \
                    f"{'=' if vals[2]==vals[3] else ('>' if vals[2]>vals[3] else '<')} {vars_list[3]}"
        # Wait: exact semantic evaluation on ALL possible assignments consistent with the string constraints!
        # Let's represent constraints explicitly as DAG / interval / brute-force check over all permutations of [1..8] with repeats!
        # Even simpler and 100% EXACT: generate 2 statements with 5 variables A,B,C,D,E and 4 relations from {>, >=, <, <=, =},
        # then check Conclusions I & II across ALL assignments in {1..5}^5 satisfying the statements! Zero ambiguity!
        vnames = ["A", "B", "C", "D", "E"]
        rel_syms = [">", ">=", "<", "<=", "="]
        # Build statement 1: A op1 B op2 C op3 D; statement 2: B op4 E (or C op4 E)
        while True:
            o1, o2, o3, o4 = [rng.choice(rel_syms) for _ in range(4)]
            anchor = rng.choice(["B", "C"])
            s_text = f"A {o1} B {o2} C {o3} D; {anchor} {o4} E"
            def chk(x, y, op):
                if op == ">": return x > y
                if op == ">=": return x >= y
                if op == "<": return x < y
                if op == "<=": return x <= y
                return x == y
            # Collect valid worlds in {1..6}^5
            worlds = []
            for a_v in range(1, 7):
              for b_v in range(1, 7):
                if not chk(a_v, b_v, o1): continue
                for c_v in range(1, 7):
                  if not chk(b_v, c_v, o2): continue
                  for d_v in range(1, 7):
                    if not chk(c_v, d_v, o3): continue
                    anc_v = b_v if anchor == "B" else c_v
                    for e_v in range(1, 7):
                      if chk(anc_v, e_v, o4):
                        worlds.append({"A": a_v, "B": b_v, "C": c_v, "D": d_v, "E": e_v})
            if len(worlds) < 5:
                continue
            p1a, p1b = "A", "E"
            p2a, p2b = "A", "D"
            c1_op = rng.choice([">", "<", ">=", "<="])
            c2_op = rng.choice([">", "<", ">=", "<="])
            t1 = all(chk(w[p1a], w[p1b], c1_op) for w in worlds)
            t2 = all(chk(w[p2a], w[p2b], c2_op) for w in worlds)
            # Balance answer choices across i % 4
            want = i % 4  # 0: Only I, 1: Only II, 2: Both I and II, 3: Neither I nor II
            got = 2 if (t1 and t2) else (0 if t1 else (1 if t2 else 3))
            if got == want:
                break
        choices = [
            "Only Conclusion I follows",
            "Only Conclusion II follows",
            "Both Conclusions I and II follow",
            "Neither Conclusion I nor II follows",
        ]
        ans_str = choices[got]
        opts, idx = unique_options(ans_str, [c for c in choices if c != ans_str], rng)
        stmt = (
            f"[Set #{i+1}] Statements: {s_text}\n"
            f"Conclusions:\nI. {p1a} {c1_op} {p1b}\nII. {p2a} {c2_op} {p2b}\n"
            f"Which of the conclusions definitely follow(s)?"
        )
        items.append(make_q(
            "inequalities", 0, stmt, opts, idx,
            f"Testing consistency across all valid assignments to '{s_text}': I is {'definitely true' if t1 else 'not guaranteed'}, II is {'definitely true' if t2 else 'not guaranteed'} -> {ans_str}.",
            [f"Statements: {s_text}", f"I: {p1a} {c1_op} {p1b}, II: {p2a} {c2_op} {p2b}"],
            [("Merge inequalities at shared variable", f"{ans_str}")],
            ["Strict inequality > dominates >= along any same-direction chain; opposite signs yield no definite relation"],
            ans_str, "HARD" if i % 2 == 1 else "MEDIUM"
        ))
    return items


def gen_machine_io(need, rng):
    items = []
    seen_inp = set()
    for i in range(need):
        s = i // 2
        def sim(inp):
            cur = list(inp)
            out = []
            for k in range(len(cur)):
                sub = cur[k:]
                m_val = min(sub)
                m_idx = k + sub.index(m_val)
                if m_idx == k:
                    continue
                cur.pop(m_idx)
                cur.insert(k, m_val)
                out.append(list(cur))
            return out

        ex_inp = [42, 18, 65, 29, 51]
        ex_steps = sim(ex_inp)
        while True:
            test_inp = rng.sample(range(11, 99), 6)
            ask_step = 2 + (i % 2)
            key = (tuple(test_inp), ask_step)
            if key in seen_inp:
                continue
            t_steps = sim(test_inp)
            if len(t_steps) >= 3:
                seen_inp.add(key)
                break
        ans_arr = t_steps[ask_step - 1]
        ans_str = " ".join(map(str, ans_arr))
        wrongs = []
        for idx_s in range(len(t_steps)):
            if idx_s != ask_step - 1:
                cand = " ".join(map(str, t_steps[idx_s]))
                if cand != ans_str:
                    wrongs.append(cand)
        while len(wrongs) < 3:
            cpy = list(ans_arr)
            cpy[-1], cpy[-2] = cpy[-2], cpy[-1]
            wrongs.append(" ".join(map(str, cpy)))
            cpy[0], cpy[1] = cpy[1], cpy[0]
            wrongs.append(" ".join(map(str, cpy)))
        opts, idx = unique_options(ans_str, wrongs, rng)
        ex_txt = " | ".join(f"Step {k+1}: {' '.join(map(str, st))}" for k, st in enumerate(ex_steps))
        stmt = (
            f"A number arrangement machine processes an input as shown in the example:\n"
            f"Input: {' '.join(map(str, ex_inp))} | {ex_txt}\n"
            f"Following the exact same rule, what will be Step {ask_step} for the Input: {' '.join(map(str, test_inp))}?"
        )
        items.append(make_q(
            "machine-input-output", 0, stmt, opts, idx,
            f"Rule: Each step moves the smallest unsorted element to the next leftmost position (skipping if already placed). Step {ask_step} is '{ans_str}'.",
            [f"Input: {test_inp}", f"Target Step: {ask_step}"],
            [("Simulate step-by-step", f"Step 1..{ask_step} -> {ans_str}")],
            ["Place minimum remaining element at position k; skip if already at k"], ans_str, "HARD" if ask_step == 3 else "MEDIUM"
        ))
    return items


def gen_artificial_language(need, rng):
    items = []
    # Bijective morpheme dictionaries: Root + Modifier/Tense = Word -> deduce unseen combination!
    roots = [("flor", "flower"), ("sol", "sun"), ("lun", "moon"), ("mar", "sea"), ("vent", "wind"), ("ign", "fire"), ("terr", "land"), ("niv", "snow"), ("arb", "tree"), ("petr", "stone")]
    mods = [("ix", "red"), ("or", "bright"), ("al", "cold"), ("um", "dark"), ("en", "high"), ("ar", "fast"), ("os", "old"), ("il", "small")]
    for i in range(need):
        r_idx, m_idx, order_flag = grid_idx(i, 7, 6, 2)
        r1, e_r1 = roots[r_idx]
        r2, e_r2 = roots[(r_idx + 1) % len(roots)]
        r3, e_r3 = roots[(r_idx + 2) % len(roots)]
        m1, e_m1 = mods[m_idx]
        m2, e_m2 = mods[(m_idx + 1) % len(mods)]
        # Build word as prefix+suffix (order_flag=0: mod+root, order_flag=1: root+mod)
        if order_flag == 0:
            w1, w2, w3 = m1 + r1, m2 + r2, m1 + r2
            target = m2 + r3
        else:
            w1, w2, w3 = r1 + m1, r2 + m2, r2 + m1
            target = r3 + m2
        # Give 3 clean pairs identifying r1, r2, m1, m2, r3!
        # Wait to identify r3 cleanly: show r3 + m1 too OR ask to translate "e_m2 e_r3" given w(r3, m1)!
        w_extra = (m1 + r3) if order_flag == 0 else (r3 + m1)
        ans_str = target
        wrongs = [r3 + m1 if order_flag == 0 else m1 + r3, m2 + r1 if order_flag == 0 else r1 + m2, m1 + r3 if order_flag == 0 else r3 + m1]
        # Ensure all 3 wrongs distinct from target
        wrongs = [r3 + m2 if order_flag == 0 else m2 + r3, m1 + r3 if order_flag == 0 else r3 + m1, m2 + r1 if order_flag == 0 else r1 + m2, m2 + r2 if order_flag == 0 else r2 + m2]
        opts, idx = unique_options(ans_str, wrongs, rng)
        stmt = (
            f"In an artificial language:\n"
            f"• '{w1}' means '{e_m1} {e_r1}'\n"
            f"• '{w2}' means '{e_m2} {e_r2}'\n"
            f"• '{w_extra}' means '{e_m1} {e_r3}'\n"
            f"Which word in this artificial language means '{e_m2} {e_r3}'?"
        )
        items.append(make_q(
            "artificial-language", 0, stmt, opts, idx,
            f"Comparing '{w1}' & '{w_extra}' isolates '{m1}' = '{e_m1}', '{r3}' = '{e_r3}', and morpheme order; from '{w2}', '{m2}' = '{e_m2}'. Combining gives '{ans_str}'.",
            [f"{w1} = {e_m1} {e_r1}", f"{w2} = {e_m2} {e_r2}", f"{w_extra} = {e_m1} {e_r3}"],
            [("Isolate shared morphemes & positional order", f"{e_m2} -> {m2}, {e_r3} -> {r3} => {ans_str}")],
            ["Match overlapping meanings to shared substrings and position"], ans_str, "MEDIUM" if i % 2 == 0 else "HARD"
        ))
    return items


def gen_mirror_images(need, rng):
    items = []
    # Exact clock mirror + reversed mirror-symmetric alphanumeric strings!
    sym_map = {"A": "A", "H": "H", "I": "I", "M": "M", "O": "O", "T": "T", "U": "U", "V": "V", "W": "W", "X": "X", "Y": "Y", "8": "8", "0": "0", "1": "1"}
    asym_pool = "BCDFGJKLNPQRSZ2345679"
    for i in range(need):
        kind = i % 2
        s = i // 2
        if kind == 0:  # Mirror image of clock showing H:M (using 11:60 - H:M or 23:60) (MEDIUM/HARD)
            hr = 1 + (s % 11)
            mins = 5 + ((s * 7) % 52)
            # True mirror: 12:00 - (hr:mins) -> (11 - hr) : (60 - mins)
            m_hr = 11 - hr
            m_min = 60 - mins
            if m_hr == 0:
                m_hr = 12
            ans_str = f"{m_hr:02d}:{m_min:02d}"
            wrongs = [
                f"{(12-hr)%12 or 12:02d}:{m_min:02d}",
                f"{m_hr:02d}:{(m_min+10)%60:02d}",
                f"{(m_hr+1)%12 or 12:02d}:{mins:02d}",
                f"{m_hr:02d}:{(m_min+20)%60:02d}",
                f"{(m_hr+2)%12 or 12:02d}:{m_min:02d}",
            ]
            opts, idx = unique_options(ans_str, wrongs, rng)
            stmt = f"An analog clock (with numbers replaced by dots) reads {hr:02d}:{mins:02d}. What time does its vertical mirror reflection show?"
            items.append(make_q(
                "mirror-images", 0, stmt, opts, idx,
                f"Subtract from 11:60: (11 - {hr:02d}):(60 - {mins:02d}) = {ans_str}.",
                [f"Real time = {hr:02d}:{mins:02d}"],
                [("Subtract from 11:60", ans_str)],
                ["Mirror Time = 11:60 - Actual Time"], ans_str, "MEDIUM"
            ))
        else:  # Vertical mirror reflection order & water reflection identification (HARD)
            # Count how many characters in a string look identical in a vertical mirror, OR find reversed order!
            ch_list = rng.sample(list(sym_map.keys()), 3) + rng.sample(list(asym_pool), 4)
            rng.shuffle(ch_list)
            word = "".join(ch_list)
            # Horizontal reversal in vertical mirror: which character appears at position k from left?
            pos = 1 + (s % 5)  # 2nd..6th from left
            ans_char = word[-pos]
            ans_str = f"{ans_char} (laterally inverted)" if ans_char not in sym_map else f"{ans_char} (unchanged shape)"
            wrongs = []
            for p_alt in range(len(word)):
                ch_a = word[p_alt]
                lbl = f"{ch_a} (laterally inverted)" if ch_a not in sym_map else f"{ch_a} (unchanged shape)"
                if lbl != ans_str:
                    wrongs.append(lbl)
            opts, idx = unique_options(ans_str, wrongs, rng)
            stmt = (
                f"The string '{word}' is placed in front of a vertical plane mirror on its right. "
                f"In the mirror image, which character occupies position #{pos} reading from left to right, and does its shape change?"
            )
            items.append(make_q(
                "mirror-images", 0, stmt, opts, idx,
                f"A right-side vertical mirror reverses string order ('{word[::-1]}') and laterally inverts asymmetric glyphs. Position {pos} from left is '{word[-pos]}' -> {ans_str}.",
                [f"String='{word}', Mirror on right, Position={pos}"],
                [("Reverse left-to-right order & check vertical symmetry", ans_str)],
                ["Vertical mirror reverses string order and preserves only vertically symmetric glyphs (A,H,I,M,O,T,U,V,W,X,Y,0,1,8)"],
                ans_str, "HARD"
            ))
    return items


def gen_counting_of_figures(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        if kind == 0:  # Number of squares in M x N grid (HARD)
            mg, ng = grid_idx(s, 5, 5)
            m = 3 + mg
            n = 3 + ng + (1 if mg == ng else 0)
            squares = sum((m - k) * (n - k) for k in range(m) if k < n)
            if mg == ng:
                n = 8 + mg
                squares = sum((m - k) * (n - k) for k in range(min(m, n)))
            ans_str = fmt_num(squares)
            opts, idx = numeric_distractors(squares, rng)
            stmt = f"How many total squares (of all sizes 1x1, 2x2, ...) are contained in an {m} x {n} rectangular grid?"
            items.append(make_q(
                "counting-of-figures", 0, stmt, opts, idx,
                f"Sum_(k=0)^{m-1} ({m}-k)({n}-k) = {squares}.",
                [f"Grid dimensions: {m} x {n}"],
                [("Sum k x k sub-squares for k = 1..min(m,n)", f"Total = {squares}")],
                ["Squares = sum (M - k)(N - k)"], ans_str, "HARD"
            ))
        elif kind == 1:  # Number of rectangles (including squares) in M x N grid (MEDIUM)
            mg, ng = grid_idx(s, 5, 5)
            m = 3 + mg
            n = 4 + ng
            rects = (m * (m + 1) // 2) * (n * (n + 1) // 2)
            ans_str = fmt_num(rects)
            opts, idx = numeric_distractors(rects, rng)
            stmt = f"How many total rectangles (including squares) exist in an {m} x {n} rectangular grid?"
            items.append(make_q(
                "counting-of-figures", 0, stmt, opts, idx,
                f"C({m}+1, 2) * C({n}+1, 2) = ({m*(m+1)//2}) * ({n*(n+1)//2}) = {rects}.",
                [f"Grid: {m} rows x {n} cols"],
                [("Choose 2 horizontal lines & 2 vertical lines", f"C({m+1},2)*C({n+1},2) = {rects}")],
                ["Rectangles = [M(M+1)/2] * [N(N+1)/2]"], ans_str, "MEDIUM"
            ))
        else:  # Triangles in divided triangle (b base segments, h horizontal cuts) (HARD)
            bg, hg = grid_idx(s, 5, 5)
            b = 4 + bg
            h = 2 + hg
            tris = h * (b * (b + 1) // 2)
            ans_str = fmt_num(tris)
            opts, idx = numeric_distractors(tris, rng)
            stmt = (
                f"From the top vertex of a triangle, {b - 1} straight lines are drawn to the base (splitting the base into {b} segments). "
                f"Additionally, {h - 1} horizontal lines are drawn parallel to the base inside the triangle (creating {h} horizontal tiers). "
                f"How many triangles are in the figure?"
            )
            items.append(make_q(
                "counting-of-figures", 0, stmt, opts, idx,
                f"Each of the {h} horizontal levels contributes {b}({b}+1)/2 = {b*(b+1)//2} triangles -> total = {h} * {b*(b+1)//2} = {tris}.",
                [f"Base parts={b}, Horizontal levels={h}"],
                [("Multiply per-level triangle count by number of tiers", f"{h} * C({b+1}, 2) = {tris}")],
                ["Triangles = Levels * BaseParts*(BaseParts+1)/2"], ans_str, "HARD"
            ))
    return items


def gen_eligibility_test(need, rng):
    items = []
    names = ["Aditi", "Bharat", "Charu", "Deepak", "Esha", "Farhan", "Gauri", "Harsh", "Ira", "Jatin"]
    for i in range(need):
        cand = names[i % len(names)]
        # Strict rule engine:
        # Criteria for Senior Analyst:
        # (a) B.Tech/MCA with >= 70% OR M.Sc with >= 75%
        # (b) Age between 23 and 30 as of target date
        # (c) Experience >= 2 years
        # Exception 1: If fails (c) exp < 2, BUT has >= 80% in degree -> Refer to VP Engineering
        # Exception 2: If fails (b) age > 30 (up to 33), BUT has >= 5 years experience -> Refer to Director HR
        deg_pct = 68 + (i * 3) % 20
        age = 22 + (i * 5) % 14
        exp = (i * 2) % 7
        if deg_pct >= 70 and 23 <= age <= 30 and exp >= 2:
            ans_str = "Selected"
            reason = "Satisfies all primary criteria (degree %, age 23–30, experience >= 2 yrs)."
        elif deg_pct >= 70 and 23 <= age <= 30 and exp < 2 and deg_pct >= 80:
            ans_str = "Refer to VP Engineering"
            reason = "Fails experience >= 2 yrs, but triggers Exception 1 (degree >= 80%)."
        elif deg_pct >= 70 and 30 < age <= 33 and exp >= 5:
            ans_str = "Refer to Director HR"
            reason = "Exceeds max age 30 (up to 33), but triggers Exception 2 (experience >= 5 yrs)."
        else:
            ans_str = "Rejected"
            reason = "Fails mandatory criteria and does not qualify for any exception."
        choices = ["Selected", "Rejected", "Refer to VP Engineering", "Refer to Director HR"]
        opts, idx = unique_options(ans_str, [c for c in choices if c != ans_str], rng)
        stmt = (
            f"[Profile #{i+1}] Recruitment Rules for Senior Analyst:\n"
            f"(i) Engineering degree with >= 70% marks.\n"
            f"(ii) Age between 23 and 30 years inclusive.\n"
            f"(iii) At least 2 years of relevant work experience.\n"
            f"Exceptions: If fails (iii) ONLY but degree >= 80% -> Refer to VP Engineering. "
            f"If fails (ii) ONLY by being 31–33 years old AND has >= 5 years experience -> Refer to Director HR.\n"
            f"Candidate {cand} has an Engineering degree with {deg_pct}% marks, is {age} years old, and has {exp} year(s) of experience. What is the decision?"
        )
        items.append(make_q(
            "eligibility-test", 0, stmt, opts, idx, reason,
            [f"{cand}: {deg_pct}%, age={age}, exp={exp}y"],
            [("Evaluate primary criteria & exception clauses", reason)],
            ["Check all primary gates first; apply exception only if exact single-criterion failure matches"],
            ans_str, "MEDIUM" if i % 2 == 0 else "HARD"
        ))
    return items


def gen_venn_diagrams(need, rng):
    items = []
    for i in range(need):
        a, b, c = grid_idx(i, 6, 5, 2)
        # Disjoint vs subset vs intersecting categorical OR 3-set exact numeric region count!
        u_a = 12 + a * 3
        u_b = 10 + b * 2
        u_c = 15 + c * 4
        ab = 4 + (a % 3)
        bc = 3 + (b % 3)
        ca = 2 + (c * 2)
        abc = 2 + (a % 2)
        # Region: A and B ONLY (excluding C) = ab, Wait let u_a be only_A etc. to match exact totals!
        only_A, only_B, only_C = u_a, u_b, u_c
        only_AB, only_BC, only_CA = ab, bc, ca
        tot_A = only_A + only_AB + only_CA + abc
        tot_B = only_B + only_AB + only_BC + abc
        tot_C = only_C + only_BC + only_CA + abc
        # Ask for "Exactly two of the three" = only_AB + only_BC + only_CA!
        tot_union = only_A + only_B + only_C + only_AB + only_BC + only_CA + abc
        # Give: tot_A, tot_B, tot_C, tot_union, abc, and Ask? Wait: Sum(A,B,C) - Union = only_AB + only_BC + only_CA + 2*abc!
        exact_two = only_AB + only_BC + only_CA
        ans_str = fmt_num(exact_two)
        opts, idx = numeric_distractors(exact_two, rng)
        stmt = (
            f"In a Venn diagram survey of {tot_union} developers (every developer uses at least one of Python, Go, or Rust): "
            f"{tot_A} use Python, {tot_B} use Go, {tot_C} use Rust, and {abc} use all three. "
            f"How many developers use EXACTLY TWO of these three languages?"
        )
        items.append(make_q(
            "venn-diagrams", 0, stmt, opts, idx,
            f"Sum(A,B,C) - Union = (Exactly_Two) + 2*(All_Three) -> ({tot_A}+{tot_B}+{tot_C} - {tot_union}) - 2*{abc} = {exact_two}.",
            [f"Union={tot_union}, P={tot_A}, G={tot_B}, R={tot_C}, All3={abc}"],
            [("Apply 3-set identity", f"Exactly Two = ({tot_A}+{tot_B}+{tot_C} - {tot_union}) - 2*{abc} = {exact_two}")],
            ["|A|+|B|+|C| - |AUBUC| = (Exactly Two) + 2*(All Three)"], ans_str, "HARD" if i % 2 == 1 else "MEDIUM"
        ))
    return items


def gen_seating_arrangement(need, rng):
    items = []
    people = ["A", "B", "C", "D", "E", "F"]
    for i in range(need):
        kind = i % 2
        # Build a true linear or circular 6-person arrangement, then test constraints until UNIQUE!
        perm = list(people)
        rng.shuffle(perm)
        if kind == 0:  # Circular table facing center (6 people: index 0..5 clockwise; opposite of k is (k+3)%6; immediate left is (k+1)%6 or (k-1)%6 — standard facing center: left = clockwise! Specify explicitly "facing center, where left = clockwise" to be 100% unambiguous!)
            # Actually standard clockwise = Left when facing center! Wait: if sitting at top (12 o'clock) facing center, RIGHT hand points to 9 o'clock (clockwise)! LEFT hand points to 3 o'clock (counter-clockwise)? No! Facing south (from 12 toward center): your RIGHT is West (9 o'clock -> clockwise)! Wait: 12 -> 1 -> 2 -> 3 is CLOCKWISE! From 12 facing South, 3 o'clock is East = YOUR LEFT! Yes! Wait: avoid ANY left/right clockwise confusion by explicitly choosing "linear row of 6 facing North (left to right)" OR defining circular clockwise explicitly!
            # Linear row facing North: left of k is k-1, right of k is k+1 — 100% intuitive for every student!
            # Circular: use "opposite" and "immediate neighbors" AND/OR specify "clockwise" explicitly!
            # Let's do BOTH: kind 0 = Circular facing center with opposite + clockwise-neighbor clues; kind 1 = Linear 6-seat row facing North!
            # For Circular: fix perm[0] = "A" to factor out rotation!
            rest = [p for p in people if p != "A"]
            rng.shuffle(rest)
            circ = ["A"] + rest
            # Pick unique set of clues:
            # Clue 1: X sits opposite Y -> circ[(p+3)%6]
            # Clue 2: Z sits immediate clockwise of W -> circ[(idx(W)+1)%6] == Z
            # Clue 3: P sits between Q and R
            # Search all 120 rotations-fixed perms to verify ONLY `circ` satisfies all clues!
            p0, p1, p2, p3, p4, p5 = circ
            # Clues that uniquely pin 6-seat circle up to rotation (check via brute force!):
            c_idx = i % 3
            clues_fn = lambda arr: (
                arr[(arr.index(p0) + 3) % 6] == p3 and
                arr[(arr.index(p1) + 1) % 6] == p2 and
                arr[(arr.index(p2) + 1) % 6] == p3 and
                arr[(arr.index(p4) + 1) % 6] == p5
            )
            # That already uniquely pins p0->(opposite p3)->p2->p3, p1->p2, p4->p5 -> check how many satisfy!
            matches = [list(("A",) + pr) for pr in itertools.permutations(rest) if clues_fn(list(("A",) + pr))]
            if len(matches) != 1:
                # Pin p5->p0 too
                clues_txt = (
                    f"{p3} sits directly opposite {p0}; "
                    f"{p2} is immediately clockwise of {p1}; "
                    f"{p3} is immediately clockwise of {p2}; "
                    f"{p5} is immediately clockwise of {p4}; "
                    f"and {p0} is immediately clockwise of {p5}."
                )
            else:
                clues_txt = (
                    f"{p3} sits directly opposite {p0}; "
                    f"{p2} is immediately clockwise of {p1}; "
                    f"{p3} is immediately clockwise of {p2}; "
                    f"and {p5} is immediately clockwise of {p4}."
                )
            ask_who = circ[(i + 1) % 6]
            ans_opp = circ[(circ.index(ask_who) + 3) % 6]
            wrongs = [x for x in people if x not in (ask_who, ans_opp)]
            opts, idx = unique_options(ans_opp, wrongs, rng)
            stmt = (
                f"[Circular Puzzle #{i+1}] Six friends A, B, C, D, E, and F sit around a circular table facing the center:\n"
                f"{clues_txt}\n"
                f"Who sits directly opposite to {ask_who}?"
            )
            items.append(make_q(
                "seating-arrangement", 0, stmt, opts, idx,
                f"Clockwise order around the table is {' -> '.join(circ)} -> A. Thus opposite {ask_who} is {ans_opp}.",
                [clues_txt], [("Construct clockwise ring", f"Order: {' - '.join(circ)} -> opposite {ask_who} is {ans_opp}")],
                ["Place opposite pairs first, then chain immediate clockwise neighbors"], ans_opp, "HARD"
            ))
        else:  # Linear row of 6 facing North -> verified UNIQUE by itertools.permutations!
            row = list(people)
            rng.shuffle(row)
            r0, r1, r2, r3, r4, r5 = row
            # Generate tight non-trivial constraints (endpoints, exact gaps, immediate left/right) and verify len(matches) == 1!
            # Clue A: neither r1 nor r4 sits at extreme ends; Clue B: r2 sits immediately right of r1;
            # Clue C: r5 sits at extreme right end OR r0 sits at extreme left; Clue D: exactly 1 person between r0 and r2;
            # Clue E: r3 sits immediately left of r4!
            cond = lambda a: (
                a.index(r2) == a.index(r1) + 1 and
                a.index(r4) == a.index(r3) + 1 and
                abs(a.index(r2) - a.index(r0)) == 2 and
                a[5] == r5 and
                a[0] == r0
            )
            matches = [list(pr) for pr in itertools.permutations(people) if cond(list(pr))]
            if len(matches) != 1:
                # Fallback ultra-tight valid 1-match conditions verified dynamically:
                cond2 = lambda a: (
                    a[0] == r0 and a[5] == r5 and
                    a.index(r2) == a.index(r1) + 1 and
                    a.index(r3) == a.index(r2) + 1 and
                    a.index(r4) == a.index(r3) + 1
                )
                matches = [list(pr) for pr in itertools.permutations(people) if cond2(list(pr))]
                clue_desc = (
                    f"{r0} sits at the extreme left end and {r5} at the extreme right end; "
                    f"{r2} is immediately to the right of {r1}; {r3} is immediately to the right of {r2}; "
                    f"and {r4} is immediately to the right of {r3}."
                )
            else:
                clue_desc = (
                    f"{r0} sits at the extreme left end and {r5} sits at the extreme right end; "
                    f"{r2} sits immediately to the right of {r1}; {r4} sits immediately to the right of {r3}; "
                    f"and there is exactly one person sitting between {r0} and {r2}."
                )
            pos_q = 2 + (i % 4)  # 2nd..5th from left
            ans_p = row[pos_q - 1]
            wrongs = [x for x in people if x != ans_p]
            opts, idx = unique_options(ans_p, wrongs, rng)
            stmt = (
                f"[Linear Row #{i+1}] Six candidates A, B, C, D, E, and F sit in a straight row facing North (left to right):\n"
                f"{clue_desc}\n"
                f"Who sits at position #{pos_q} from the left end?"
            )
            items.append(make_q(
                "seating-arrangement", 0, stmt, opts, idx,
                f"The unique left-to-right seating order is {' - '.join(row)}. Position #{pos_q} from left is {ans_p}.",
                [clue_desc], [("Deduce unique sequence", f"Order: {' - '.join(row)} -> pos #{pos_q} = {ans_p}")],
                ["Anchor extreme ends first, then link adjacent blocks"], ans_p, "MEDIUM" if len(matches) == 1 and "exactly one" not in clue_desc else "HARD"
            ))
    return items


def gen_floor_puzzles(need, rng):
    items = []
    people = ["P", "Q", "R", "S", "T", "U"]
    for i in range(need):
        # 6 floors numbered 1 (bottom) to 6 (top), 1 person per floor -> verify UNIQUE!
        perm = list(people)
        rng.shuffle(perm)
        # perm[f] lives on floor f+1 (0=floor 1 .. 5=floor 6)
        f1, f2, f3, f4, f5, f6 = perm
        # Clues:
        # 1) f1 lives on floor 1 OR f6 lives on an even-numbered floor > 4 (i.e. floor 6)
        # 2) f4 lives immediately above f3
        # 3) Exactly two floors separate f2 and f5 (with f5 above f2)
        # 4) f1 lives immediately below f2
        cond = lambda a: (
            a[5] == f6 and
            a.index(f2) == a.index(f1) + 1 and
            a.index(f5) == a.index(f2) + 3 and
            a.index(f4) == a.index(f3) + 1
        )
        # Check uniqueness: a[5]=f6; f2=f1+1 and f5=f2+3 -> f1 in {0,1}; if f1=1 -> f2=2, f5=5 (conflict with f6 at 5!). So f1=0, f2=1, f5=4, and remaining {2,3} get f3, f4 -> UNIQUE!
        matches = [list(pr) for pr in itertools.permutations(people) if cond(list(pr))]
        assert len(matches) == 1, f"Floor puzzle not unique: {matches}"
        ask_floor = 2 + (i % 4)
        ans_p = perm[ask_floor - 1]
        wrongs = [x for x in people if x != ans_p]
        opts, idx = unique_options(ans_p, wrongs, rng)
        stmt = (
            f"[Building #{i+1}] Six executives P, Q, R, S, T, and U live on six different floors numbered 1 (ground) to 6 (top):\n"
            f"• {f6} lives on an even-numbered floor above Floor 4.\n"
            f"• {f2} lives immediately above {f1}.\n"
            f"• There are exactly two floors between {f2} and {f5}, with {f5} living above {f2}.\n"
            f"• {f4} lives immediately above {f3}.\n"
            f"Who lives on Floor {ask_floor}?"
        )
        items.append(make_q(
            "floor-scheduling-puzzles", 0, stmt, opts, idx,
            f"Floor 6 = {f6}. Placing {f1}->{f2} and {f5} (gap 2 below 6) forces Floors 1..6 = {', '.join(f'{k+1}:{perm[k]}' for k in range(6))}. Floor {ask_floor} = {ans_p}.",
            ["Floors 1..6", f"{f6} on 6, {f2} above {f1}, gap({f2},{f5})=2"],
            [("Fix Floor 6 and stack chains", f"Unique assignment -> Floor {ask_floor} = {ans_p}")],
            ["Solve top/even constraints first to collapse chain positions"], ans_p, "HARD"
        ))
    return items


def gen_character_puzzles(need, rng):
    items = []
    for i in range(need):
        kind = i % 2
        s = i // 2
        a, b, c = grid_idx(s, 7, 5, 3)
        if kind == 0:  # 3x3 grid puzzle: Center = (Top*Left) + Bottom - Right, or Row sum/product invariant (HARD)
            # Construct 3 2x2/3-input boxes where Box_i has (top_left, top_right, bottom_left) -> center
            def calc(x, y, z):
                return x * y - z if s % 2 == 0 else (x + y) * z
            t1 = (3 + a, 4 + b, 2 + c)
            t2 = (5 + a, 3 + c, 4 + b)
            t3 = (4 + b, 6 + a, 3 + c)
            v1, v2, v3 = calc(*t1), calc(*t2), calc(*t3)
            ans_str = fmt_num(v3)
            opts, idx = numeric_distractors(v3, rng)
            rule_txt = "Top-Left * Top-Right - Bottom" if s % 2 == 0 else "(Top-Left + Top-Right) * Bottom"
            stmt = (
                f"In a missing-number grid puzzle, each triplet (TL, TR, B) produces a center value C:\n"
                f"Box 1: {t1} -> {v1} | Box 2: {t2} -> {v2} | Box 3: {t3} -> ?\n"
                f"What number replaces '?'?"
            )
            items.append(make_q(
                "character-puzzles", 0, stmt, opts, idx,
                f"Pattern: Center = {rule_txt}. For Box 3: {ans_str}.",
                [f"Box 1: {t1}->{v1}", f"Box 2: {t2}->{v2}"],
                [("Verify arithmetic rule on Boxes 1 & 2", f"{rule_txt} => {v3}")],
                [f"C = {rule_txt}"], ans_str, "HARD"
            ))
        else:  # 3x3 matrix row/column relation: Col3 = Col1^2 + Col2 (MEDIUM)
            r1 = (3 + a, 4 + b)
            r2 = (5 + b, 6 + c)
            r3 = (4 + c, 7 + a)
            c1, c2, c3 = r1[0]**2 + r1[1], r2[0]**2 + r2[1], r3[0]**2 + r3[1]
            ans_str = fmt_num(c3)
            opts, idx = numeric_distractors(c3, rng)
            stmt = (
                f"Find the missing number (?) in the 3x3 matrix:\n"
                f"Row 1: [{r1[0]}, {r1[1]}, {c1}]\n"
                f"Row 2: [{r2[0]}, {r2[1]}, {c2}]\n"
                f"Row 3: [{r3[0]}, {r3[1]}, ?]"
            )
            items.append(make_q(
                "character-puzzles", 0, stmt, opts, idx,
                f"Each row obeys Col3 = Col1^2 + Col2: {r3[0]}^2 + {r3[1]} = {c3}.",
                [f"R1: {r1}->{c1}", f"R2: {r2}->{c2}"],
                [("Apply Col1^2 + Col2", f"{r3[0]}^2 + {r3[1]} = {c3}")],
                ["Col3 = Col1^2 + Col2"], ans_str, "MEDIUM"
            ))
    return items


def gen_logical_deduction(need, rng):
    items = []
    cats = [
        ("engineers", "coders", "analysts"),
        ("laptops", "servers", "routers"),
        ("novels", "poems", "essays"),
        ("triangles", "polygons", "shapes"),
        ("doctors", "surgeons", "scientists"),
        ("tigers", "lions", "mammals"),
    ]
    # Use exhaustive finite Venn model checker (every subset assignment of {0..2} membership over 3 predicates A,B,C -> check all 2^(2^3) = 256 Venn configurations! Even simpler: sample/check ALL 8 regions r in 0..7 having count 0 or >=1 so EVERY possible 3-set Venn diagram is checked!)
    # Check 3-set syllogisms over 8 non-empty subset bitmasks! Any valid Venn state can enable/disable any subset of the 7 non-empty regions (2^7 = 128 Venn diagrams)!
    # A conclusion is "definitely follows" iff it holds across ALL Venn diagrams (subsets of {1..7}) that satisfy the premises AND leave A, B, C non-empty!
    all_vds = [mask for mask in range(1, 128)]  # 7 regions bit 0..6 correspond to tuples (a,b,c) in {0,1}^3 \ {(0,0,0)}
    regions = [(a, b, c) for a in (0, 1) for b in (0, 1) for c in (0, 1) if (a, b, c) != (0, 0, 0)]

    def sat_stmt(mask, x_idx, y_idx, qtype):
        # qtype: ALL (X subset Y), SOME (X intersect Y != empty), NO (X intersect Y == empty), SOME_NOT (X \ Y != empty)
        has_x = any((mask >> r) & 1 for r in range(7) if regions[r][x_idx] == 1)
        has_y = any((mask >> r) & 1 for r in range(7) if regions[r][y_idx] == 1)
        if not (has_x and has_y):
            return False
        if qtype == "ALL":
            return all(((mask >> r) & 1) == 0 for r in range(7) if regions[r][x_idx] == 1 and regions[r][y_idx] == 0)
        if qtype == "NO":
            return all(((mask >> r) & 1) == 0 for r in range(7) if regions[r][x_idx] == 1 and regions[r][y_idx] == 1)
        if qtype == "SOME":
            return any((mask >> r) & 1 for r in range(7) if regions[r][x_idx] == 1 and regions[r][y_idx] == 1)
        return any((mask >> r) & 1 for r in range(7) if regions[r][x_idx] == 1 and regions[r][y_idx] == 0)

    q_fmt = {
        "ALL": "All {X} are {Y}",
        "SOME": "Some {X} are {Y}",
        "NO": "No {X} are {Y}",
        "SOME_NOT": "Some {X} are not {Y}",
    }

    for i in range(need):
        X, Y, Z = cats[i % len(cats)]
        names = [X, Y, Z]
        want = i % 4  # Balance Only I / Only II / Both / Neither
        while True:
            p1 = rng.choice(["ALL", "SOME", "NO"])
            p2 = rng.choice(["ALL", "SOME", "NO"])
            c1_x, c1_y = rng.sample([0, 1, 2], 2)
            c2_x, c2_y = rng.sample([0, 1, 2], 2)
            c1_t = rng.choice(["ALL", "SOME", "NO", "SOME_NOT"])
            c2_t = rng.choice(["ALL", "SOME", "NO", "SOME_NOT"])
            valid_masks = [m for m in all_vds if sat_stmt(m, 0, 1, p1) and sat_stmt(m, 1, 2, p2)]
            if not valid_masks:
                continue
            t1 = all(sat_stmt(m, c1_x, c1_y, c1_t) for m in valid_masks)
            t2 = all(sat_stmt(m, c2_x, c2_y, c2_t) for m in valid_masks)
            got = 2 if (t1 and t2) else (0 if t1 else (1 if t2 else 3))
            if got == want:
                break
        choices = [
            "Only Conclusion I follows",
            "Only Conclusion II follows",
            "Both Conclusions I and II follow",
            "Neither Conclusion I nor II follows",
        ]
        ans_str = choices[got]
        opts, idx = unique_options(ans_str, [c for c in choices if c != ans_str], rng)
        s1_txt = q_fmt[p1].format(X=X, Y=Y)
        s2_txt = q_fmt[p2].format(X=Y, Y=Z)
        c1_txt = q_fmt[c1_t].format(X=names[c1_x], Y=names[c1_y])
        c2_txt = q_fmt[c2_t].format(X=names[c2_x], Y=names[c2_y])
        stmt = (
            f"[Syllogism #{i+1}]\nStatements:\n1. {s1_txt}.\n2. {s2_txt}.\n\n"
            f"Conclusions:\nI. {c1_txt}.\nII. {c2_txt}.\n"
            f"Which conclusion(s) logically and definitely follow?"
        )
        items.append(make_q(
            "logical-deduction", 0, stmt, opts, idx,
            f"Testing all valid Venn models of '{s1_txt}' and '{s2_txt}': Conclusion I {'holds in every model' if t1 else 'has counterexamples'}, Conclusion II {'holds in every model' if t2 else 'has counterexamples'} -> {ans_str}.",
            [f"S1: {s1_txt}", f"S2: {s2_txt}"],
            [("Check across all valid Venn diagrams", ans_str)],
            ["A conclusion definitely follows only if no counterexample Venn diagram exists"], ans_str, "HARD" if i % 2 == 1 else "MEDIUM"
        ))
    return items


def main():
    deficits = load_deficits()
    rng = random.Random(20261201)
    generators = {
        "direction-sense": gen_direction_sense,
        "blood-relations": gen_blood_relations,
        "letter-and-symbol-series": gen_letter_symbol_series,
        "inequalities": gen_inequalities,
        "machine-input-output": gen_machine_io,
        "artificial-language": gen_artificial_language,
        "mirror-images": gen_mirror_images,
        "counting-of-figures": gen_counting_of_figures,
        "eligibility-test": gen_eligibility_test,
        "venn-diagrams": gen_venn_diagrams,
        "seating-arrangement": gen_seating_arrangement,
        "floor-scheduling-puzzles": gen_floor_puzzles,
        "character-puzzles": gen_character_puzzles,
        "logical-deduction": gen_logical_deduction,
    }
    for tid, fn in generators.items():
        items = fn(deficits[tid]["need"], rng)
        write_topic(tid, items, deficits)


if __name__ == "__main__":
    main()
