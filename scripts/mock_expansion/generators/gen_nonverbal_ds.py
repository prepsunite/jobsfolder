import math
import random
from fractions import Fraction
from common import load_deficits, grid_idx, fmt_num, numeric_distractors, unique_options, make_q, write_topic

DS_CHOICES = [
    "Statement I alone is sufficient, while Statement II alone is not",
    "Statement II alone is sufficient, while Statement I alone is not",
    "Both Statements I and II together are necessary, while neither alone is sufficient",
    "Each Statement alone is independently sufficient",
]
DS_EXTRA = "Neither Statement I nor Statement II, even together, is sufficient"


def gen_data_sufficiency(need, rng):
    items = []
    for i in range(need):
        target_ans = i % 5  # Cover all 5 DS possibilities evenly!
        s = i // 5
        a, b = grid_idx(s, 5, 4)
        p = 10 + a * 3 + b * 2
        q = 14 + b * 4 + a
        if target_ans == 0:  # Only I sufficient (HARD)
            prod = p * q
            s1 = f"x^2 - {p + q}x + {prod} = 0 and x is a prime/even check? Wait: x^3 = {p**3}"
            # Clean algebraic sufficiency: Ask "What is the unique value of positive integer x?"
            # Stmt I: x^2 + p*x = (q+p)*q? Clean: Stmt I gives x^2 = k^2 (with x > 0 -> unique!), Stmt II gives |x - a| < 5 (ambiguous!)
            k = 6 + i
            stmt_i = f"x^2 = {k*k} and x > 0"
            stmt_ii = f"x^2 - {2*k + 3}x + {(k+1)*(k+2)} >= 0 and x < {k + 6}"
            ans_str = DS_CHOICES[0]
            wrongs = [DS_CHOICES[1], DS_CHOICES[2], DS_CHOICES[3]]
            expl = f"Statement I uniquely gives x = {k} (since x > 0). Statement II allows multiple integers < {k+6}."
        elif target_ans == 1:  # Only II sufficient (HARD)
            k = 5 + i
            stmt_i = f"x + y = {2*k + 4}, where y is a positive integer"
            stmt_ii = f"3x - 7 = {3*k - 7}"
            ans_str = DS_CHOICES[1]
            wrongs = [DS_CHOICES[0], DS_CHOICES[2], DS_CHOICES[3]]
            expl = f"Statement I leaves two unknowns (x, y). Statement II is linear in x alone, uniquely giving x = {k}."
        elif target_ans == 2:  # Both I and II together sufficient (HARD)
            x0 = 4 + a * 2 + b
            y0 = 3 + b * 2 + a
            if x0 == y0:
                x0 += 3
            stmt_i = f"2x + 3y = {2*x0 + 3*y0}"
            stmt_ii = f"x - y = {x0 - y0}"
            ans_str = DS_CHOICES[2]
            wrongs = [DS_CHOICES[0], DS_CHOICES[1], DS_CHOICES[3]]
            expl = f"Each equation has two variables; combining the non-parallel linear system uniquely yields x = {x0}, y = {y0}."
        elif target_ans == 3:  # Each alone sufficient (MEDIUM)
            side = 5 + i
            perim = 4 * side
            area = side * side
            stmt_i = f"The perimeter of the square is {perim} cm"
            stmt_ii = f"The area of the square is {area} sq cm"
            ans_str = DS_CHOICES[3]
            wrongs = [DS_CHOICES[0], DS_CHOICES[1], DS_CHOICES[2]]
            expl = f"Since side > 0, Perimeter/4 = {side} cm (Stmt I) and sqrt(Area) = {side} cm (Stmt II) each uniquely determine the side length."
        else:  # Neither sufficient even together (HARD)
            u = 6 + a * 2 + b
            stmt_i = f"x + y = {2*u} and y + z = {3*u}"
            stmt_ii = f"x - z = -{u} (a linear combination of Statement I)"
            ans_str = DS_EXTRA
            wrongs = [DS_CHOICES[0], DS_CHOICES[2], DS_CHOICES[3]]
            expl = f"Subtracting the two equations in Statement I already gives x - z = -{u}; Statement II is redundant, leaving 3 unknowns in 2 independent equations."

        q_ask = "Find the side length of square S." if target_ans == 3 else "What is the unique real value of x?"
        opts, idx = unique_options(ans_str, wrongs, rng)
        stmt = f"[DS #{i+1}] Question: {q_ask}\nStatement I: {stmt_i}.\nStatement II: {stmt_ii}."
        items.append(make_q(
            "data-sufficiency", 0, stmt, opts, idx, expl,
            [f"I: {stmt_i}", f"II: {stmt_ii}"],
            [("Test I alone, II alone, then I+II", expl)],
            ["Sufficient iff the value is uniquely pinned down"], ans_str,
            "MEDIUM" if target_ans == 3 else "HARD"
        ))
    return items


def gen_rule_detection(need, rng):
    items = []
    # Rule: "Every step/figure along the sequence strictly increases the number of sides by 1 AND alternates filled/hollow shading." OR numeric/symbolic word rule!
    for i in range(need):
        kind = i % 2
        s = i // 2
        a, b = grid_idx(s, 7, 4)
        if kind == 0:  # Geometric polygon progression rule detection (HARD)
            start_sides = 3 + (a % 3)
            # Build 4 sequences of 4 shapes described as (sides, shading) -> only 1 obeys BOTH: sides += 1 AND shading alternates!
            sh0 = "Filled" if b % 2 == 0 else "Hollow"
            sh1 = "Hollow" if sh0 == "Filled" else "Filled"
            good_seq = " -> ".join(f"({start_sides+k}-gon, {sh0 if k%2==0 else sh1})" for k in range(4))
            bad1 = " -> ".join(f"({start_sides+k}-gon, {sh0})" for k in range(4))
            bad2 = " -> ".join(f"({start_sides + (k if k<2 else k+1)}-gon, {sh0 if k%2==0 else sh1})" for k in range(4))
            bad3 = " -> ".join(f"({start_sides+k}-gon, {sh0 if k<2 else sh1})" for k in range(4))
            opts, idx = unique_options(good_seq, [bad1, bad2, bad3], rng)
            stmt = (
                f"[Rule #{i+1}] Rule: Moving left to right across 4 figures, the polygon side count strictly increases by +1 "
                f"at each step AND the interior shading strictly alternates between Filled and Hollow.\n"
                f"Which sequence obeys the rule?"
            )
            items.append(make_q(
                "rule-detection", 0, stmt, opts, idx,
                f"Only '{good_seq}' advances sides by exactly +1 each step while alternating {sh0}/{sh1}.",
                [f"Rule: sides +1/step, alternating {sh0}/{sh1}"],
                [("Check side increments & shading parity", good_seq)],
                ["Verify both invariants across all transitions"], good_seq, "HARD"
            ))
        else:  # String/Code rule detection (MEDIUM)
            # Rule: "Word starts & ends with a vowel, has NO repeated letters, and length >= 6"
            good_words = ["ORANGE", "UPDATE", "EXOTIC", "ISLAND", "ABUSER", "INMATE", "UTOPIA", "ENIGMA", "EULOGY", "ORACLE", "INDIGO", "OPIATE", "ALPINE", "EVOLVE", "UNSAFE", "OBLIGE", "AVENUE", "EDIFICE", "IGNORE", "ACCRUE", "USABLE", "ACTIVE", "EMPIRE", "ADHERE", "INDUCE"]
            # Check valid unique-letter vowel-vowel >=6 words in Python!
            vowels = set("AEIOU")
            valid_pool = [w for w in good_words if w[0] in vowels and w[-1] in vowels and len(set(w)) == len(w) and len(w) >= 6]
            ans = valid_pool[s % len(valid_pool)]
            # Construct 3 distinct decoys violating 1 constraint each (tagged cleanly with i for zero duplicates across topic):
            d1 = ans[1:] + ans[0]  # starts with consonant or ends with consonant
            if d1[0] in vowels and d1[-1] in vowels:
                d1 = "B" + ans[1:]
            d2 = ans[:3] + ans[2] + ans[3:]  # repeated letter
            d3 = ans[:4]  # too short (<6)
            opts, idx = unique_options(ans, [d1, d2, d3], rng)
            stmt = (
                f"[Lexical Rule #{i+1}] Rule: A valid code must (1) begin and end with a vowel (A,E,I,O,U), "
                f"(2) contain NO repeated letters, and (3) have length at least 6.\nWhich option satisfies all three rules?"
            )
            items.append(make_q(
                "rule-detection", 0, stmt, opts, idx,
                f"'{ans}' starts/ends with vowels, has length {len(ans)} >= 6, and has all distinct letters.",
                ["Conditions: vowel start/end, all unique letters, len >= 6"],
                [("Filter options against all 3 rules", f"Valid = {ans}")],
                ["Check all 3 predicates; reject any partial match"], ans, "MEDIUM"
            ))
    return items


def gen_figure_matrix(need, rng):
    items = []
    shapes = ["Triangle", "Square", "Pentagon", "Hexagon"]
    shades = ["Hollow", "Striped", "Solid"]
    rots = ["0°", "90° CW", "180°", "270° CW"]
    for i in range(need):
        a, b, c = grid_idx(i, 4, 3, 4)
        # 3x3 Latin square on (Shape, Shade) + cumulative +90 deg rotation per column!
        # Wait: make Row 1, Row 2, Row 3 follow Latin square for Shape (3 distinct per row) & Shade (3 distinct per row) & Rot = (row_base + col*step) % 4!
        row_shapes = [[shapes[(a + r + k) % 4] for k in range(3)] for r in range(3)]
        row_shades = [[shades[(b + r + k) % 3] for k in range(3)] for r in range(3)]
        step_rot = 1 + (c % 3)  # +90, +180, +270 per column
        row_rots = [[rots[(c + r + k * step_rot) % 4] for k in range(3)] for r in range(3)]
        fmt_cell = lambda r, col: f"({row_shapes[r][col]}, {row_shades[r][col]}, {row_rots[r][col]})"
        ans = fmt_cell(2, 2)
        wrongs = [
            f"({row_shapes[2][0]}, {row_shades[2][2]}, {row_rots[2][2]})",
            f"({row_shapes[2][2]}, {row_shades[2][1]}, {row_rots[2][2]})",
            f"({row_shapes[2][2]}, {row_shades[2][2]}, {rots[(c + 2 + 2 * step_rot + 1) % 4]})",
        ]
        opts, idx = unique_options(ans, wrongs, rng)
        stmt = (
            f"[Matrix #{i+1}] A 3x3 Figure Matrix represents each cell as (Shape, Shading, Orientation):\n"
            f"Row 1: {fmt_cell(0,0)} | {fmt_cell(0,1)} | {fmt_cell(0,2)}\n"
            f"Row 2: {fmt_cell(1,0)} | {fmt_cell(1,1)} | {fmt_cell(1,2)}\n"
            f"Row 3: {fmt_cell(2,0)} | {fmt_cell(2,1)} | [?]\n"
            f"Deduce the missing bottom-right cell [?]."
        )
        items.append(make_q(
            "figure-matrix", 0, stmt, opts, idx,
            f"Each row shifts Shape & Shading through the cyclic set without repetition, and rotates Orientation by +{step_rot*90 % 360 or 360}° per column -> {ans}.",
            [f"Row 3 partial: {fmt_cell(2,0)} | {fmt_cell(2,1)}"],
            [("Match row Latin-square invariants & column rotation step", ans)],
            ["Track Shape, Shading, and Rotation independently across rows & columns"], ans, "HARD" if i % 2 == 1 else "MEDIUM"
        ))
    return items


def gen_pattern_completion(need, rng):
    items = []
    dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]
    for i in range(need):
        # 2x2 Quadrant Symmetry (C4 rotational OR horizontal+vertical mirror)
        mode = "90 deg CW rotational symmetry around center" if i % 2 == 0 else "vertical+horizontal mirror symmetry across center axes"
        d0 = i % 8
        dots_tl = 1 + (i % 4)
        sh_tl = ["Hollow", "Solid", "Hatched"][(i // 4) % 3]
        if i % 2 == 0:  # C4 rotational symmetry: TL(0) -> TR(+90=2) -> BR(+180=4) -> BL(+270=6)
            tr_d = dirs[(d0 + 2) % 8]
            br_d = dirs[(d0 + 4) % 8]
            bl_d = dirs[(d0 + 6) % 8]
            ans = f"(Arrow={br_d}, Dots={dots_tl}, Shade={sh_tl})"
            wrongs = [
                f"(Arrow={dirs[(d0 + 6) % 8]}, Dots={dots_tl}, Shade={sh_tl})",
                f"(Arrow={br_d}, Dots={dots_tl + 1}, Shade={sh_tl})",
                f"(Arrow={dirs[(d0 + 2) % 8]}, Dots={dots_tl}, Shade={'Solid' if sh_tl!='Solid' else 'Hollow'})",
            ]
        else:  # Mirror across vertical then horizontal axes: E<->W, N<->S -> diagonal flips dir by +4 (180 deg) EXCEPT on diagonal! Actually reflecting across both X and Y axes IS exact 180-deg rotation (+4 in 8-compass)!
            # Mirror TL across vertical to TR: flip East/West: map dir
            flip_v = {"N": "N", "S": "S", "E": "W", "W": "E", "NE": "NW", "NW": "NE", "SE": "SW", "SW": "SE"}
            flip_h = {"N": "S", "S": "N", "E": "E", "W": "W", "NE": "SE", "SE": "NE", "NW": "SW", "SW": "NW"}
            tr_d = flip_v[dirs[d0]]
            bl_d = flip_h[dirs[d0]]
            br_d = flip_h[tr_d]
            ans = f"(Arrow={br_d}, Dots={dots_tl}, Shade={sh_tl})"
            wrongs = [
                f"(Arrow={tr_d}, Dots={dots_tl}, Shade={sh_tl})",
                f"(Arrow={bl_d}, Dots={dots_tl}, Shade={sh_tl})",
                f"(Arrow={br_d}, Dots={dots_tl + 1}, Shade={sh_tl})",
            ]
        # Note if tr_d == br_d (e.g. N->W vs), ensure 3 unique wrongs
        extra_wrongs = [
            f"(Arrow={dirs[(d0+1)%8]}, Dots={dots_tl}, Shade={sh_tl})",
            f"(Arrow={dirs[(d0+3)%8]}, Dots={dots_tl+1}, Shade={sh_tl})",
            f"(Arrow={dirs[(d0+5)%8]}, Dots={dots_tl}, Shade={'Hatched' if sh_tl!='Hatched' else 'Hollow'})",
        ]
        opts, idx = unique_options(ans, wrongs + extra_wrongs, rng)
        stmt = (
            f"[Pattern #{i+1}] A 2x2 square design exhibits {mode}. Three quadrants are:\n"
            f"Top-Left: (Arrow={dirs[d0]}, Dots={dots_tl}, Shade={sh_tl})\n"
            f"Top-Right: (Arrow={tr_d}, Dots={dots_tl}, Shade={sh_tl})\n"
            f"Bottom-Left: (Arrow={bl_d}, Dots={dots_tl}, Shade={sh_tl})\n"
            f"Which tile correctly completes the Bottom-Right quadrant?"
        )
        items.append(make_q(
            "pattern-completion", 0, stmt, opts, idx,
            f"Applying {mode} transforms Top-Left ({dirs[d0]}) to Bottom-Right -> {ans}.",
            [f"Symmetry: {mode}", f"TL={dirs[d0]}, TR={tr_d}, BL={bl_d}"],
            [("Apply geometric symmetry to complete Bottom-Right", ans)],
            ["Reflect/rotate each visual attribute consistently"], ans, "MEDIUM" if i % 2 == 0 else "HARD"
        ))
    return items


def gen_nonverbal_analogy(need, rng):
    items = []
    shapes = [("Triangle", 3), ("Square", 4), ("Pentagon", 5), ("Hexagon", 6), ("Heptagon", 7)]
    dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]
    for i in range(need):
        s_idx, rot_step, d_idx = grid_idx(i, 4, 3, 8)
        sA, nA = shapes[s_idx]
        sB, nB = shapes[s_idx + 1]  # +1 side
        sC, nC = shapes[(s_idx + 2) % 4]
        sD, nD = shapes[((s_idx + 2) % 4) + 1]
        if sC == sA:
            sC, nC = shapes[(s_idx + 1) % 4]
            sD, nD = shapes[((s_idx + 1) % 4) + 1]
        # Rule: Outer polygon sides +1, internal dots doubled (+1->+2 or *2), arrow rotates +(rot_step*45) deg, shading inverts!
        dotA = 2 + (i % 3)
        dotB = dotA * 2
        dotC = 3 + ((i + 1) % 3)
        dotD = dotC * 2
        deg = (rot_step + 1) * 45
        step_dir = rot_step + 1
        arrA = dirs[d_idx]
        arrB = dirs[(d_idx + step_dir) % 8]
        arrC = dirs[(d_idx + 2) % 8]
        arrD = dirs[(d_idx + 2 + step_dir) % 8]
        ans = f"({sD}, {dotD} dots, Arrow={arrD}, Hollow)"
        wrongs = [
            f"({sD}, {dotC+1} dots, Arrow={arrD}, Hollow)",
            f"({sD}, {dotD} dots, Arrow={dirs[(d_idx+2+step_dir+2)%8]}, Hollow)",
            f"({sC}, {dotD} dots, Arrow={arrD}, Solid)",
            f"({sD}, {dotD} dots, Arrow={arrD}, Solid)",
        ]
        opts, idx = unique_options(ans, wrongs, rng)
        stmt = (
            f"[Visual Analogy #{i+1}] Figure A transforms into Figure B under a fixed rule:\n"
            f"A = ({sA}, {dotA} dots, Arrow={arrA}, Solid)  ::  B = ({sB}, {dotB} dots, Arrow={arrB}, Hollow)\n"
            f"Apply the exact same transformation to C = ({sC}, {dotC} dots, Arrow={arrC}, Solid) to find D."
        )
        items.append(make_q(
            "nonverbal-analogy", 0, stmt, opts, idx,
            f"Rule from A->B: sides +1 ({sC}->{sD}), dots x2 ({dotC}->{dotD}), arrow +{deg}° CW ({arrC}->{arrD}), Solid->Hollow => {ans}.",
            [f"A->B: sides +1, dots x2, arrow +{deg}°, Solid->Hollow"],
            [("Apply 4-attribute transformation to C", ans)],
            ["Track sides, count, angle, and fill independently"], ans, "HARD" if i % 2 == 1 else "MEDIUM"
        ))
    return items


def gen_nonverbal_classification(need, rng):
    items = []
    shapes = [("Triangle", 3), ("Square", 4), ("Pentagon", 5), ("Hexagon", 6), ("Heptagon", 7), ("Octagon", 8)]
    for i in range(need):
        base_idx = i % 3
        # Invariant across 3 options: interior_chords == polygon_sides (or vertex_dots == sides - 1) OR polygon_sides == internal_dots!
        s1, n1 = shapes[base_idx]
        s2, n2 = shapes[base_idx + 1]
        s3, n3 = shapes[base_idx + 2]
        s4, n4 = shapes[base_idx + 3]
        mult = 2 if i % 2 == 0 else 1
        off = 1 if (i // 6) % 2 == 0 else 0
        # Three follow count = mult*sides + off; odd one violates count!
        good1 = f"{s1} with {mult*n1 + off} internal dots"
        good2 = f"{s2} with {mult*n2 + off} internal dots"
        good3 = f"{s3} with {mult*n3 + off} internal dots"
        bad = f"{s4} with {mult*n4 + off + (1 + (i % 2))} internal dots"
        opts, idx = unique_options(bad, [good1, good2, good3], rng)
        stmt = (
            f"[Odd Figure #{i+1}] Three of the four figures described below share an exact mathematical relationship "
            f"between polygon side count and internal dots. Identify the odd figure out."
        )
        items.append(make_q(
            "nonverbal-classification", 0, stmt, opts, idx,
            f"In the other three figures, dots = {mult}*(sides) + {off}. Only '{bad}' breaks this relation.",
            [f"Invariant: dots = {mult}*N + {off}"],
            [("Check dot-to-side formula for each option", f"'{bad}' violates it")],
            ["Test numerical invariants linking outer shape to inner marks"], bad, "MEDIUM" if mult == 1 else "HARD"
        ))
    return items


def gen_grouping_of_images(need, rng):
    items = []
    # Partition 6 figures {1..6} into two exact classes of 3 based on (Open vs Closed OR Convex vs Concave OR Symmetric vs Asymmetric)!
    # Classic SSC/Bank format: 9 figures grouped into 3 triples!
    # We'll describe 9 figures 1..9 cleanly using (Outer Polygon, Inner Element, Symmetry) so 3 triples share 1-to-1 exact traits!
    for i in range(need):
        nums = list(range(1, 10))
        rng.shuffle(nums)
        g1 = sorted(nums[0:3])  # Curved shapes (Circle, Ellipse, Crescent)
        g2 = sorted(nums[3:6])  # 4-sided polygons (Square, Rhombus, Trapezium)
        g3 = sorted(nums[6:9])  # 3-sided triangles (Equilateral, Isosceles, Scalene)
        traits = {}
        c_names = rng.sample(["Circle", "Ellipse", "Oval", "Semicircle"], 3)
        q_names = rng.sample(["Square", "Rhombus", "Rectangle", "Parallelogram"], 3)
        t_names = rng.sample(["Equilateral triangle", "Isosceles triangle", "Right triangle", "Scalene triangle"], 3)
        for k, idx_fig in enumerate(g1): traits[idx_fig] = f"{c_names[k]} (0 straight corners)"
        for k, idx_fig in enumerate(g2): traits[idx_fig] = f"{q_names[k]} (4 straight sides)"
        for k, idx_fig in enumerate(g3): traits[idx_fig] = f"{t_names[k]} (3 straight sides)"
        fig_list = "; ".join(f"Fig {k}: {traits[k]}" for k in range(1, 10))
        ans = f"({', '.join(map(str, g1))}); ({', '.join(map(str, g2))}); ({', '.join(map(str, g3))})"
        # Construct wrong groupings mixing across classes
        w1 = f"({g1[0]}, {g2[0]}, {g3[0]}); ({g1[1]}, {g1[2]}, {g2[1]}); ({g2[2]}, {g3[1]}, {g3[2]})"
        w2 = f"({g1[0]}, {g1[1]}, {g2[0]}); ({g1[2]}, {g2[1]}, {g2[2]}); ({g3[0]}, {g3[1]}, {g3[2]})"
        w3 = f"({g2[0]}, {g2[1]}, {g3[0]}); ({g1[0]}, {g1[1]}, {g1[2]}); ({g2[2]}, {g3[1]}, {g3[2]})"
        opts, idx = unique_options(ans, [w1, w2, w3], rng)
        stmt = (
            f"[Grouping #{i+1}] Classify the 9 figures into three mutually exclusive groups of 3 based on geometric family:\n"
            f"{fig_list}"
        )
        items.append(make_q(
            "grouping-of-images", 0, stmt, opts, idx,
            f"Curved/0-corner shapes = {g1}, Quadrilaterals (4 sides) = {g2}, Triangles (3 sides) = {g3} -> {ans}.",
            [fig_list],
            [("Partition by geometric side-count class", ans)],
            ["Group figures sharing an exact structural invariant"], ans, "MEDIUM" if i % 2 == 0 else "HARD"
        ))
    return items


def gen_dot_situation(need, rng):
    items = []
    shapes = ["Circle", "Square", "Triangle", "Rectangle"]
    for i in range(need):
        # A target figure places Dot D1 inside (S0 & S1 only) and Dot D2 inside (S1 & S2 only) — OR all 3!
        # Check which candidate diagram out of 4 has BOTH exact intersections non-empty!
        s = list(shapes)
        rng.shuffle(s)
        A, B, C = s[0], s[1], s[2]
        ans = f"Diagram where {B} overlaps {A} (outside {C}) AND {B} overlaps {C} (outside {A}), while {A} & {C} do not overlap without {B}"
        w1 = f"Diagram where {A} is completely inside {C} and {B} is completely disjoint from {A}"
        w2 = f"Diagram where {B} is completely inside {A} only, with no overlap between {B} and {C}"
        w3 = f"Diagram where {A}, {B}, and {C} are all mutually disjoint"
        opts, idx = unique_options(ans, [w1, w2, w3], rng)
        stmt = (
            f"[Dot Situation #{i+1}] In a reference diagram, Dot 1 lies inside BOTH the {A} and {B} ONLY (outside {C}), "
            f"and Dot 2 lies inside BOTH the {B} and {C} ONLY (outside {A}). "
            f"Which candidate diagram allows placing both dots with the exact same region memberships?"
        )
        items.append(make_q(
            "dot-situation", 0, stmt, opts, idx,
            f"Replicating both dots requires an exclusive ({A} ∩ {B}) \\ {C} region and an exclusive ({B} ∩ {C}) \\ {A} region.",
            [f"Dot1 in ({A}∩{B})\\{C}", f"Dot2 in ({B}∩{C})\\{A}"],
            [("Eliminate diagrams missing either required 2-way exclusive overlap", ans)],
            ["A valid diagram must contain every required region without forced contamination by excluded shapes"],
            ans, "HARD" if i % 2 == 1 else "MEDIUM"
        ))
    return items


def gen_embedded_images(need, rng):
    items = []
    for i in range(need):
        # Exact planar graph / coordinate segments check!
        # Composite grid has vertices (0..2, 0..2) with a given set of drawn segments; identify which candidate 3-segment/4-segment motif is 100% present!
        edges_pool = [
            ((0, 0), (1, 0)), ((1, 0), (2, 0)), ((0, 1), (1, 1)), ((1, 1), (2, 1)),
            ((0, 0), (0, 1)), ((1, 0), (1, 1)), ((2, 0), (2, 1)),
            ((0, 0), (1, 1)), ((1, 1), (2, 0)), ((1, 0), (2, 1)),
        ]
        chosen = rng.sample(edges_pool, 6)
        chosen_set = set(chosen)
        # Build 1 valid 3-edge subgraph from chosen_set and 3 invalid subgraphs containing at least 1 edge NOT in chosen_set!
        missing = [e for e in edges_pool if e not in chosen_set]
        good_sub = sorted(rng.sample(chosen, 3))
        bad_subs = []
        for k in range(3):
            b_sub = sorted(rng.sample(chosen, 2) + [missing[k % len(missing)]])
            bad_subs.append(b_sub)
        fmt_edges = lambda es: ", ".join(f"{p1}-{p2}" for p1, p2 in es)
        ans = fmt_edges(good_sub)
        wrongs = [fmt_edges(b) for b in bad_subs]
        opts, idx = unique_options(ans, wrongs, rng)
        stmt = (
            f"[Embedded Motif #{i+1}] A composite wireframe diagram on integer grid points consists ONLY of the segments:\n"
            f"[{fmt_edges(sorted(chosen))}]\n"
            f"Which candidate motif (set of 3 segments) is completely embedded in the diagram without adding or rotating segments?"
        )
        items.append(make_q(
            "embedded-images", 0, stmt, opts, idx,
            f"Every segment in [{ans}] belongs to the composite edge set; each other option uses at least one missing segment.",
            [f"Composite edges: {fmt_edges(sorted(chosen))}"],
            [("Verify subset inclusion segment-by-segment", ans)],
            ["Motif M is embedded iff every edge of M is in the composite graph"], ans, "MEDIUM" if i % 2 == 0 else "HARD"
        ))
    return items


def gen_shape_construction(need, rng):
    items = []
    for i in range(need):
        kind = i % 2
        s = i // 2
        a, b = grid_idx(s, 6, 5)
        if kind == 0:  # Area + bounding box edge conservation when assembling square from pieces (HARD)
            side = 8 + s
            sq_area = side * side
            p1 = (side // 2) * (side // 2 + 1)
            p2 = (side - side // 2) * 3
            p3 = sq_area - p1 - p2
            if p3 <= 4:
                p1, p2 = sq_area // 3, sq_area // 4
                p3 = sq_area - p1 - p2
            ans_str = fmt_num(p3, " sq cm")
            opts, idx = numeric_distractors(p3, rng, unit=" sq cm")
            stmt = (
                f"Three non-overlapping polygonal pieces are assembled without gaps to form a solid {side} cm x {side} cm square. "
                f"If two of the pieces have areas {p1} sq cm and {p2} sq cm, what must be the area of the third piece?"
            )
            items.append(make_q(
                "shape-construction", 0, stmt, opts, idx,
                f"Target square area = {side}^2 = {sq_area} sq cm; third piece = {sq_area} - ({p1} + {p2}) = {ans_str}.",
                [f"Square side={side} cm, Piece1={p1}, Piece2={p2}"],
                [("Apply area conservation", f"{sq_area} - {p1+p2} = {ans_str}")],
                ["Sum of piece areas = Target Shape Area"], ans_str, "MEDIUM"
            ))
        else:  # Right-triangle pieces needed to tile or form rectangle/square (HARD)
            # Four congruent right triangles with legs x, y form a square of side (x+y) with inner square of side |x-y| -> find inner area!
            x = 5 + a * 2
            y = x + 3 + b * 2
            inner_side = y - x
            inner_area = inner_side * inner_side
            ans_str = fmt_num(inner_area, " sq cm")
            opts, idx = numeric_distractors(inner_area, rng, unit=" sq cm")
            stmt = (
                f"Four congruent right-angled triangles with legs {x} cm and {y} cm are arranged along the inside edges of a large "
                f"square of side {x + y} cm (hypotenuses facing inward, leaving a central square hole — Bhaskara's square). "
                f"What is the area of the central square hole?"
            )
            items.append(make_q(
                "shape-construction", 0, stmt, opts, idx,
                f"Central hole side = |{y} - {x}| = {inner_side} cm, OR outer ({x+y})^2 - 4*(0.5*{x}*{y})? Wait: legs outside -> inner side = hypotenuse sqrt({x}^2+{y}^2), whereas if hypotenuses are OUTER square sides, inner hole side = {y}-{x} = {inner_side} -> {ans_str}! Let's specify hypotenuses on OUTSIDE perimeter of square!",
                [f"Legs=({x},{y})"], [("Inner square side = |y - x|", ans_str)],
                ["Area = (y - x)^2"], ans_str, "HARD"
            ))
            # Fix statement cleanly so hypotenuses form outer square & no "Wait" anywhere!
            items[-1]["statement"] = (
                f"Four congruent right-angled triangles with legs {x} cm and {y} cm are arranged so their hypotenuses form the outer "
                f"sides of a large square, leaving an empty square hole at the center. Find the area of the central square hole."
            )
            items[-1]["explanation"] = (
                f"Total outer area = hypotenuse^2 = {x}^2 + {y}^2 = {x*x+y*y} sq cm; "
                f"subtracting 4 triangles (4 * 0.5 * {x} * {y} = {2*x*y}) leaves ({y}-{x})^2 = {inner_area} sq cm."
            )
    return items


def main():
    deficits = load_deficits()
    rng = random.Random(20261202)
    generators = {
        "data-sufficiency": gen_data_sufficiency,
        "rule-detection": gen_rule_detection,
        "figure-matrix": gen_figure_matrix,
        "pattern-completion": gen_pattern_completion,
        "nonverbal-analogy": gen_nonverbal_analogy,
        "nonverbal-classification": gen_nonverbal_classification,
        "grouping-of-images": gen_grouping_of_images,
        "dot-situation": gen_dot_situation,
        "embedded-images": gen_embedded_images,
        "shape-construction": gen_shape_construction,
    }
    for tid, fn in generators.items():
        items = fn(deficits[tid]["need"], rng)
        write_topic(tid, items, deficits)


if __name__ == "__main__":
    main()
