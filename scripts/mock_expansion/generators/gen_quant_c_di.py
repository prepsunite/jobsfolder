import math
import random
import datetime
from fractions import Fraction
from common import load_deficits, grid_idx, fmt_num, numeric_distractors, unique_options, ratio_distractors, frac_distractors, make_q, write_topic


def gen_volume_and_surface_area(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        a, b, c = grid_idx(s, 5, 4, 3)
        if kind == 0:  # Melt big sphere of radius R into identical smaller spheres of radius r (MEDIUM)
            r = 1 + b
            ratio = 3 + a  # R / r = ratio -> count = ratio^3
            R = r * ratio
            cnt = ratio ** 3
            ans_str = fmt_num(cnt)
            opts, idx = numeric_distractors(cnt, rng)
            stmt = f"A solid metallic sphere of radius {R} cm is melted and recast into identical small spheres each of radius {r} cm. How many small spheres are formed?"
            items.append(make_q(
                "volume-and-surface-area", 0, stmt, opts, idx,
                f"Count = (R/r)^3 = ({R}/{r})^3 = {ratio}^3 = {cnt}.",
                [f"R={R} cm, r={r} cm"],
                [("Ratio of volumes", f"({R}/{r})^3 = {ratio}^3 = {cnt}")],
                ["N = (R / r)^3"], ans_str, "MEDIUM"
            ))
        elif kind == 1:  # Sphere dropped into partially filled cylinder -> water level rise (HARD)
            r_cyl = 6 + a * 2 + c
            r_sph = 3 + b
            # Rise h = (4/3 * r_sph^3) / r_cyl^2
            h = Fraction(4 * (r_sph ** 3), 3 * (r_cyl ** 2))
            ans_str = fmt_num(h, " cm")
            opts, idx = numeric_distractors(h, rng, unit=" cm")
            stmt = (
                f"A solid sphere of radius {r_sph} cm is completely submerged in a right circular cylindrical vessel "
                f"of radius {r_cyl} cm partially filled with water. By how many centimeters does the water level rise?"
            )
            items.append(make_q(
                "volume-and-surface-area", 0, stmt, opts, idx,
                f"pi * {r_cyl}^2 * h = (4/3)*pi*{r_sph}^3 -> h = {ans_str}.",
                [f"r_cylinder={r_cyl} cm, r_sphere={r_sph} cm"],
                [("Equate displaced cylinder volume to sphere volume", f"h = 4*{r_sph}^3 / (3*{r_cyl}^2) = {ans_str}")],
                ["pi * R^2 * h = (4/3) * pi * r^3"], ans_str, "HARD"
            ))
        else:  # Right circular cone/cylinder curved surface or frustum volume (HARD)
            r1 = 5 + a
            r2 = 2 + b
            if r1 <= r2:
                r1 = r2 + 3 + c
            h = 6 + c * 3
            # Volume of frustum = (1/3)*pi*h*(r1^2 + r1*r2 + r2^2) -> express as k * pi
            coef = Fraction(h * (r1 * r1 + r1 * r2 + r2 * r2), 3)
            ans_str = f"{fmt_num(coef)}pi cm^3"
            cands = [f"{fmt_num(coef + d)}pi cm^3" for d in (-18, -12, 12, 18, 24) if coef + d > 0]
            opts, idx = unique_options(ans_str, cands, rng)
            stmt = (
                f"A bucket in the form of a frustum of a cone has bottom radius {r2} cm, top radius {r1} cm, and height {h} cm. "
                f"Find its exact volume in terms of pi."
            )
            items.append(make_q(
                "volume-and-surface-area", 0, stmt, opts, idx,
                f"V = (1/3)*pi*{h}*({r1}^2 + {r1}*{r2} + {r2}^2) = {ans_str}.",
                [f"r1={r1}, r2={r2}, h={h}"],
                [("Substitute into frustum formula", f"(1/3)*pi*{h}*{r1*r1+r1*r2+r2*r2} = {ans_str}")],
                ["V = (1/3) * pi * h * (r1^2 + r1*r2 + r2^2)"], ans_str, "HARD"
            ))
    return items


def gen_geometry_theorems(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        a, b, c = grid_idx(s, 5, 4, 3)
        if kind == 0:  # Tangent-secant / intersecting chords theorem (HARD)
            pa = 4 + a * 2
            ab = 5 + b * 3
            # Tangent PT^2 = PA * PB = pa * (pa + ab) OR intersecting chords AP*PB = CP*PD
            cp = 3 + c * 2
            # Ensure dp distinct/clean: pick chords AB, CD with AP*PB = CP*PD
            pb = 6 + b * 2
            pd = Fraction(pa * pb, cp)
            ans_str = fmt_num(pd, " cm")
            opts, idx = numeric_distractors(pd, rng, unit=" cm")
            stmt = (
                f"Two chords AB and CD of a circle intersect internally at point P. If AP = {pa} cm, PB = {pb} cm, "
                f"and CP = {cp} cm, find the length of PD."
            )
            items.append(make_q(
                "geometry-theorems", 0, stmt, opts, idx,
                f"By the Intersecting Chords Theorem, AP * PB = CP * PD -> {pa}*{pb} = {cp}*PD -> PD = {ans_str}.",
                [f"AP={pa}, PB={pb}, CP={cp}"],
                [("Apply power of a point", f"PD = ({pa} * {pb}) / {cp} = {ans_str}")],
                ["AP * PB = CP * PD"], ans_str, "HARD"
            ))
        elif kind == 1:  # Similar triangles area ratio -> side ratio (MEDIUM)
            p1 = 3 + a
            p2 = p1 + 2 + b
            area1 = (p1 ** 2) * (1 + c)
            area2 = (p2 ** 2) * (1 + c)
            # Given area1, area2, side1 = p1*(2+c), find side2
            s1 = p1 * (2 + c)
            s2 = p2 * (2 + c)
            ans_str = fmt_num(s2, " cm")
            opts, idx = numeric_distractors(s2, rng, unit=" cm")
            stmt = (
                f"Triangles ABC and DEF are similar with areas {area1} sq cm and {area2} sq cm respectively. "
                f"If side AB = {s1} cm, find the corresponding side DE."
            )
            items.append(make_q(
                "geometry-theorems", 0, stmt, opts, idx,
                f"(DE/AB)^2 = {area2}/{area1} = ({p2}/{p1})^2 -> DE = ({p2}/{p1}) * {s1} = {ans_str}.",
                [f"Area1={area1}, Area2={area2}, AB={s1}"],
                [("Ratio of sides = sqrt(ratio of areas)", f"DE = {s1} * sqrt({area2}/{area1}) = {ans_str}")],
                ["Area1 / Area2 = (Side1 / Side2)^2"], ans_str, "MEDIUM"
            ))
        else:  # Regular polygon interior angle / diagonals count (MEDIUM)
            n = 7 + a + b * 5 + c * 2
            if i % 2 == 0:
                diag = n * (n - 3) // 2
                ans_str = fmt_num(diag)
                opts, idx = numeric_distractors(diag, rng)
                stmt = f"How many diagonals does a convex polygon with {n} sides have?"
                items.append(make_q(
                    "geometry-theorems", 0, stmt, opts, idx,
                    f"n(n-3)/2 = {n}*{n-3}/2 = {diag}.",
                    [f"Sides n={n}"], [("Apply diagonal formula", f"{n}*({n}-3)/2 = {diag}")],
                    ["Diagonals = n(n - 3)/2"], ans_str, "MEDIUM"
                ))
            else:
                ext = Fraction(360, n)
                interior = 180 - ext
                ans_str = fmt_num(interior, " deg")
                opts, idx = numeric_distractors(interior, rng, unit=" deg")
                stmt = f"Find the measure of each interior angle of a regular {n}-sided polygon."
                items.append(make_q(
                    "geometry-theorems", 0, stmt, opts, idx,
                    f"Exterior = 360/{n} = {fmt_num(ext)} deg; Interior = 180 - {fmt_num(ext)} = {ans_str}.",
                    [f"Regular {n}-gon"], [("180 - 360/n", ans_str)],
                    ["Interior = 180 - 360/n"], ans_str, "MEDIUM"
                ))
    return items


def gen_coordinate_geometry(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        a, b, c = grid_idx(s, 5, 4, 3)
        if kind == 0:  # Area of triangle from 3 vertices (MEDIUM)
            x1, y1 = 1 + a, 2 + b
            x2, y2 = x1 + 3 + c, y1 + 1 + a
            x3, y3 = x1 + 1 + b, y1 + 5 + c
            area = Fraction(abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2)), 2)
            if area == 0:
                y3 += 3
                area = Fraction(abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2)), 2)
            ans_str = fmt_num(area, " sq units")
            opts, idx = numeric_distractors(area, rng, unit=" sq units")
            stmt = f"Find the area of the triangle with vertices A({x1}, {y1}), B({x2}, {y2}), and C({x3}, {y3})."
            items.append(make_q(
                "coordinate-geometry", 0, stmt, opts, idx,
                f"(1/2)|x1(y2-y3) + x2(y3-y1) + x3(y1-y2)| = {ans_str}.",
                [f"A({x1},{y1}), B({x2},{y2}), C({x3},{y3})"],
                [("Apply shoelace formula", ans_str)],
                ["Area = (1/2)|x1(y2-y3)+x2(y3-y1)+x3(y1-y2)|"], ans_str, "MEDIUM"
            ))
        elif kind == 1:  # Perpendicular distance from point to line (HARD)
            triples = [(3, 4, 5), (5, 12, 13), (8, 15, 17)]
            A, B, H = triples[a % len(triples)]
            x0, y0 = 2 + b, 1 + c
            C_off = 5 + a + b * 2
            if i % 2 == 1:
                C_off = -C_off
            dist = Fraction(abs(A * x0 + B * y0 + C_off), H)
            ans_str = fmt_num(dist, " units")
            opts, idx = numeric_distractors(dist, rng, unit=" units")
            sign_c = f"+ {C_off}" if C_off >= 0 else f"- {abs(C_off)}"
            stmt = f"Find the perpendicular distance from the point ({x0}, {y0}) to the line {A}x + {B}y {sign_c} = 0."
            items.append(make_q(
                "coordinate-geometry", 0, stmt, opts, idx,
                f"|{A}({x0}) + {B}({y0}) {sign_c}| / sqrt({A}^2 + {B}^2) = {abs(A*x0+B*y0+C_off)}/{H} = {ans_str}.",
                [f"Point ({x0},{y0}), Line {A}x+{B}y{sign_c}=0"],
                [("Use point-to-line distance formula", ans_str)],
                ["d = |Ax0 + By0 + C| / sqrt(A^2 + B^2)"], ans_str, "HARD"
            ))
        else:  # Ratio in which x-axis or y-axis or point divides segment / slope perp (MEDIUM)
            x1, y1 = 2 + a, -(3 + b)
            x2, y2 = 8 + c, 6 + b * 2
            # X-axis divides segment AB in ratio -y1 : y2 = |y1| : y2
            r = Fraction(abs(y1), y2)
            ans_str = f"{r.numerator}:{r.denominator}"
            cands = [f"{r.denominator}:{r.numerator}", f"{r.numerator+1}:{r.denominator}", f"{r.numerator}:{r.denominator+2}"]
            opts, idx = unique_options(ans_str, cands, rng)
            stmt = f"In what ratio does the x-axis divide the line segment joining ({x1}, {y1}) and ({x2}, {y2})?"
            items.append(make_q(
                "coordinate-geometry", 0, stmt, opts, idx,
                f"At y=0, (k*({y2}) + 1*({y1}))/(k+1) = 0 -> k = {abs(y1)}/{y2} = {ans_str}.",
                [f"P1({x1},{y1}), P2({x2},{y2}), y=0 on x-axis"],
                [("Section formula for y=0", f"Ratio = |{y1}|:{y2} = {ans_str}")],
                ["Ratio k:1 satisfies k*y2 + y1 = 0"], ans_str, "MEDIUM"
            ))
    return items


def gen_trigonometry(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        a, b, c = grid_idx(s, 5, 4, 3)
        if kind == 0:  # sec x + tan x = k -> find sec x or sin x (HARD)
            k = Fraction(3 + s, 2)
            # sec + tan = k => sec - tan = 1/k => sec = (k + 1/k)/2, tan = (k - 1/k)/2, sin = (k^2 - 1)/(k^2 + 1)
            sin_val = (k * k - 1) / (k * k + 1)
            ans_str = f"{sin_val.numerator}/{sin_val.denominator}"
            opts, idx = frac_distractors(sin_val, rng, proper_unit=True)
            stmt = f"For an acute angle theta, if sec(theta) + tan(theta) = {fmt_num(k)}, find the exact value of sin(theta)."
            items.append(make_q(
                "trigonometry", 0, stmt, opts, idx,
                f"sec - tan = 1/k -> sin(theta) = tan/sec = (k^2 - 1)/(k^2 + 1) = {ans_str}.",
                [f"sec + tan = {fmt_num(k)}"],
                [
                    ("Use sec^2 - tan^2 = 1", f"sec - tan = {fmt_num(1/k)}"),
                    ("Compute sin = tan/sec", f"(k^2 - 1)/(k^2 + 1) = {ans_str}"),
                ],
                ["sec(x)+tan(x)=k => sin(x)=(k^2-1)/(k^2+1)"], ans_str, "HARD"
            ))
        elif kind == 1:  # Maximum value of a*sin(x) + b*cos(x) + c (MEDIUM)
            triples = [(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (9, 40, 41)]
            A, B, H = triples[(a + c) % len(triples)]
            shift = 2 + b * 3 + c * 5
            if i % 2 == 0:
                ans = H + shift
                stmt = f"Find the maximum value of the expression {A}*sin(theta) + {B}*cos(theta) + {shift}."
                expl = f"Max of {A}sin + {B}cos is sqrt({A}^2 + {B}^2) = {H}; adding {shift} gives {ans}."
            else:
                ans = shift - H
                stmt = f"Find the minimum value of {A}*sin(theta) - {B}*cos(theta) + {shift}."
                expl = f"Min of {A}sin - {B}cos is -sqrt({A}^2 + {B}^2) = -{H}; adding {shift} gives {ans}."
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng, positive_only=False)
            items.append(make_q(
                "trigonometry", 0, stmt, opts, idx, expl, [f"a={A}, b={B}, shift={shift}"],
                [("Use amplitude bound", expl)],
                ["|a sin x + b cos x| <= sqrt(a^2 + b^2)"], ans_str, "MEDIUM"
            ))
        else:  # Complementary / Pythagorean triangle ratio (MEDIUM)
            triples = [(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29)]
            opp, adj, hyp = triples[a % len(triples)]
            k = 1 + b + c
            # sin(theta) = opp/hyp -> compute k*tan(theta) + k*cos(theta)? Or (sin+cos)/(sin-cos)
            val = Fraction(opp + adj, abs(opp - adj))
            ans_str = f"{val.numerator}/{val.denominator}" if val.denominator != 1 else str(val.numerator)
            cands = [f"{val.numerator+d}/{val.denominator}" if val.denominator != 1 else str(val.numerator+d) for d in (-2, -1, 1, 2, 3) if val.numerator + d > 0]
            opts, idx = unique_options(ans_str, cands, rng)
            stmt = f"If tan(theta) = {opp}/{adj} for an acute angle theta (with multiplier check k={k}), find the exact value of (sin(theta) + cos(theta)) / |sin(theta) - cos(theta)|."
            # Clean without unused k by varying (m*sin + n*cos) / (m*sin - n*cos) using b, c!
            m, n = 1 + b, 1 + c
            val2 = Fraction(m * opp + n * adj, abs(m * opp - n * adj)) if m * opp != n * adj else Fraction(m * opp + n * adj, 1)
            if m * opp == n * adj:
                m += 1
                val2 = Fraction(m * opp + n * adj, abs(m * opp - n * adj))
            ans_str = f"{val2.numerator}/{val2.denominator}" if val2.denominator != 1 else str(val2.numerator)
            opts, idx = frac_distractors(val2, rng)
            stmt = f"If tan(theta) = {opp}/{adj} for acute theta, evaluate ({m}*sin(theta) + {n}*cos(theta)) / |{m}*sin(theta) - {n}*cos(theta)|."
            items.append(make_q(
                "trigonometry", 0, stmt, opts, idx,
                f"Divide numerator and denominator by cos(theta): ({m}*({opp}/{adj}) + {n}) / |{m}*({opp}/{adj}) - {n}| = {ans_str}.",
                [f"tan(theta)={opp}/{adj}, m={m}, n={n}"],
                [("Divide top & bottom by cos(theta)", f"({m}*tan + {n}) / |{m}*tan - {n}| = {ans_str}")],
                ["(m*sin + n*cos)/(m*sin - n*cos) = (m*tan + n)/(m*tan - n)"], ans_str, "MEDIUM"
            ))
    return items


def gen_height_and_distance(need, rng):
    items = []
    for i in range(need):
        kind = i % 2
        s = i // 2
        a, b, c = grid_idx(s, 6, 4, 2)
        if kind == 0:  # Two angles 30 and 60 from two points -> find tower height (HARD)
            # d = h*(sqrt(3) - 1/sqrt(3)) = h * 2 / sqrt(3) => h = d * sqrt(3) / 2
            half_d = 12 + s * 4
            d = 2 * half_d
            ans_str = f"{half_d}sqrt(3) m"
            cands = [f"{half_d*2}sqrt(3) m", f"{half_d} m", f"{half_d+10}sqrt(3) m"]
            opts, idx = unique_options(ans_str, cands, rng)
            stmt = (
                f"From a point on level ground, the angle of elevation of the top of a tower is 30 deg. "
                f"After walking {d} m closer toward the base of the tower, the angle of elevation becomes 60 deg. "
                f"Find the exact height of the tower."
            )
            items.append(make_q(
                "height-and-distance", 0, stmt, opts, idx,
                f"d = h*(cot 30 - cot 60) = h*(sqrt(3) - 1/sqrt(3)) = 2h/sqrt(3) -> h = ({d}/2)*sqrt(3) = {ans_str}.",
                [f"theta1=30 deg, theta2=60 deg, distance moved={d} m"],
                [("Apply cotangent difference formula", f"h = {d} / (sqrt(3) - 1/sqrt(3)) = {ans_str}")],
                ["h = d / (cot alpha - cot beta)"], ans_str, "HARD"
            ))
        else:  # 45 and 30 deg shadow/ship problem -> h = d / (sqrt(3) - 1) OR give h find exact d! (MEDIUM)
            h = 15 + s * 5
            if c == 0:
                # 45 and 60: d = h * (1 - 1/sqrt(3)) -> let's use 30 and 45 with exact numeric or surd!
                ans_str = f"{h}(sqrt(3) - 1) m"
                cands = [f"{h}(sqrt(3) + 1) m", f"{h}sqrt(3) m", f"{2*h} m"]
                opts, idx = unique_options(ans_str, cands, rng)
                stmt = (
                    f"From the top of a {h} m tall cliff, the angles of depression of two boats in line with the cliff's base "
                    f"are 30 deg and 45 deg. What is the exact distance between the two boats?"
                )
                items.append(make_q(
                    "height-and-distance", 0, stmt, opts, idx,
                    f"Distances from base are h*cot(30)={h}sqrt(3) and h*cot(45)={h}; difference = {ans_str}.",
                    [f"h={h} m, angles=30 deg & 45 deg"],
                    [("Subtract horizontal distances", f"{h}*sqrt(3) - {h} = {ans_str}")],
                    ["d = h * (cot 30 - cot 45)"], ans_str, "MEDIUM"
                ))
            else:
                b0 = 8 + s * 3
                ans_str = f"{b0}(2 + sqrt(3)) m"
                cands = [f"{b0}(1 + sqrt(3)) m", f"{b0}sqrt(3) m", f"{2*b0}sqrt(3) m"]
                opts, idx = unique_options(ans_str, cands, rng)
                stmt = (
                    f"A tree breaks due to storm and its top touches the ground at a distance of {b0} m from the foot of the tree, "
                    f"making an angle of 60 deg with the ground. Find the original height of the tree."
                )
                items.append(make_q(
                    "height-and-distance", 0, stmt, opts, idx,
                    f"Standing part = {b0}*tan(60) = {b0}sqrt(3); broken slant = {b0}/cos(60) = {2*b0}; total = {ans_str}.",
                    [f"Base={b0} m, angle=60 deg"],
                    [("Sum vertical and hypotenuse parts", f"{b0}*sqrt(3) + 2*{b0} = {ans_str}")],
                    ["H = base * (tan 60 + sec 60)"], ans_str, "HARD"
                ))
    return items


def gen_clock(need, rng):
    items = []
    for i in range(need):
        kind = i % 2
        s = i // 2
        a, b = grid_idx(s, 12, 5)
        if kind == 0:  # Reflex/acute angle between clock hands at H:M (MEDIUM)
            hr = (1 + a) % 12 or 12
            mins = 5 + b * 10 + (s // 60) * 3
            if mins >= 60:
                mins %= 60
            diff = abs(Fraction(30 * hr) - Fraction(11 * mins, 2))
            if diff > 180:
                diff = 360 - diff
            ans_str = fmt_num(diff, " deg")
            opts, idx = numeric_distractors(diff, rng, unit=" deg")
            stmt = f"What is the smaller angle between the hour hand and the minute hand of a clock at {hr:02d}:{mins:02d}?"
            items.append(make_q(
                "clock", 0, stmt, opts, idx,
                f"|30*{hr} - 5.5*{mins}| = {abs(30*hr - 5.5*mins):.1f} deg; smaller angle = {ans_str}.",
                [f"Time = {hr:02d}:{mins:02d}"],
                [("Apply angle formula", f"|30*{hr} - (11/2)*{mins}| -> {ans_str}")],
                ["Angle = min(|30H - 5.5M|, 360 - |30H - 5.5M|)"], ans_str, "MEDIUM"
            ))
        else:  # Faulty clock gains/loses minutes -> true time elapsed (HARD)
            # Clock set at noon; gains g min every t hours -> shows target time -> true time
            g = 2 + b * 2
            # Simpler exact: gains g min per hour! After H_true hours, shows H_true + H_true*g/60
            # Choose H_true multiple so minutes gain is clean
            h_true = 6 + a
            gain_mins = h_true * g
            shown_mins = h_true * 60 + gain_mins
            sh, sm = shown_mins // 60, shown_mins % 60
            # Wait make it non-trivial: "gains g min per hour, set right at 8 AM; what is true time when it shows ...?" -> or loss!
            # Actually make gain fraction: gains 5 min in 1 hour? Let's say gains m min per hour, after h_true hours elapsed:
            # Wait if we give clock shows X and gained rate g/hr: true_hrs = shown_elapsed * 60 / (60 + g)
            true_elapsed = h_true
            ans_str = f"{(8 + true_elapsed) % 12 or 12}:00 {'PM' if 8 + true_elapsed >= 12 else 'AM'}"
            # Build 3 distinct time distractors
            wrongs = []
            for d_min in (-30, -15, 15, 30, -20, 20):
                tot_m = (8 + true_elapsed) * 60 + d_min
                hh = (tot_m // 60) % 12 or 12
                mm = tot_m % 60
                ap = "PM" if (tot_m // 60) >= 12 else "AM"
                wrongs.append(f"{hh}:{mm:02d} {ap}")
            opts, idx = unique_options(ans_str, wrongs, rng)
            disp_h = (8 + sh) % 12 or 12
            disp_ap = "PM" if 8 + sh >= 12 else "AM"
            stmt = (
                f"A faulty clock is set accurately at 8:00 AM. It gains {g} minutes uniformly every true hour. "
                f"When the faulty clock indicates {disp_h}:{sm:02d} {disp_ap} on the same day, what is the true time?"
            )
            items.append(make_q(
                "clock", 0, stmt, opts, idx,
                f"Faulty clock moves (60+{g}) min per 60 true min; {shown_mins} faulty min / ({60+g}/60) = {true_elapsed} true hrs -> {ans_str}.",
                [f"Start=8:00 AM, Gain={g} min/true-hr, Faulty elapsed={sh}h {sm}m"],
                [("Scale elapsed faulty time", f"True hours = ({shown_mins}/60) * 60/{60+g} = {true_elapsed} hrs -> {ans_str}")],
                ["True Time / Faulty Time = 60 / (60 + gain_per_hr)"], ans_str, "HARD"
            ))
    return items


def gen_calendar(need, rng):
    items = []
    days_names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    for i in range(need):
        kind = i % 2
        s = i // 2
        if kind == 0:  # Exact historical/future date day-of-week (MEDIUM/HARD)
            y = 1991 + (s * 7) % 90
            m = 1 + (s * 5) % 12
            d = 1 + (s * 9) % 28
            dt = datetime.date(y, m, d)
            ans_str = days_names[dt.weekday()]
            wrongs = [dn for dn in days_names if dn != ans_str]
            rng.shuffle(wrongs)
            opts, idx = unique_options(ans_str, wrongs, rng)
            stmt = f"What day of the week fell on {dt.strftime('%d %B %Y')}?"
            items.append(make_q(
                "calendar", 0, stmt, opts, idx,
                f"Counting odd days modulo 7 up to {dt.strftime('%d %B %Y')} gives {ans_str}.",
                [f"Date: {dt.strftime('%Y-%m-%d')}"],
                [("Count century + year + month + day odd days mod 7", f"Day = {ans_str}")],
                ["Odd days mod 7 maps 0..6 -> Sun..Sat"], ans_str, "MEDIUM" if s % 2 == 0 else "HARD"
            ))
        else:  # Relative date offset across multiple years incl leap years (HARD)
            y1 = 2001 + s * 3
            dy = 4 + (s % 6)
            m = 2 if s % 2 == 0 else 7
            d = 10 + (s % 15)
            d1 = datetime.date(y1, m, d)
            d2 = datetime.date(y1 + dy, m, d)
            dn1 = days_names[d1.weekday()]
            dn2 = days_names[d2.weekday()]
            wrongs = [dn for dn in days_names if dn != dn2]
            rng.shuffle(wrongs)
            opts, idx = unique_options(dn2, wrongs, rng)
            stmt = f"If {d1.strftime('%d %B %Y')} was a {dn1}, what day of the week was {d2.strftime('%d %B %Y')}?"
            items.append(make_q(
                "calendar", 0, stmt, opts, idx,
                f"Across {dy} years from {d1} to {d2}, adding 1 odd day per ordinary year and 2 per leap-Feb-29 gives {dn2}.",
                [f"Start: {d1} ({dn1}), End: {d2}"],
                [("Sum ordinary + leap year odd days", f"Shift mod 7 lands on {dn2}")],
                ["Ordinary year = +1 odd day; Leap year crossing Feb 29 = +2"], dn2, "HARD"
            ))
    return items


def gen_bankers_discount(need, rng):
    items = []
    for i in range(need):
        s = i
        a, b = grid_idx(s, 6, 9)
        r = 6 + a * 2
        # Make t years so (r*t) nice
        t = Fraction(1 + (b % 3), 2) if b % 2 == 0 else Fraction(1 + (b % 3), 1)
        pw = (1000 + (b * 500))
        td = pw * Fraction(r, 100) * t
        sum_due = pw + td
        bd = sum_due * Fraction(r, 100) * t
        bg = bd - td
        if i % 2 == 0:  # Given sum_due, r, t -> find BD or BG (MEDIUM)
            ans_str = fmt_num(bg, prefix="Rs. ")
            opts, idx = numeric_distractors(bg, rng, prefix="Rs. ")
            stmt = (
                f"Find the Banker's Gain (BG) on a bill of Rs. {fmt_num(sum_due)} due {fmt_num(t)} year(s) hence at {r}% p.a. simple interest."
            )
            items.append(make_q(
                "bankers-discount", 0, stmt, opts, idx,
                f"TD = Rs. {fmt_num(td)}, BD = Rs. {fmt_num(bd)}, so BG = BD - TD = {ans_str}.",
                [f"Face value={fmt_num(sum_due)}, r={r}%, t={fmt_num(t)}y"],
                [
                    ("Find True Discount", f"TD = ({fmt_num(sum_due)}*{r}*{fmt_num(t)}) / (100 + {r}*{fmt_num(t)}) = Rs. {fmt_num(td)}"),
                    ("Find BD and BG", f"BG = (TD * r * t)/100 = {ans_str}"),
                ],
                ["BG = BD - TD = (TD * R * T) / 100"], ans_str, "MEDIUM"
            ))
        else:  # Given BD and TD -> find Face Value (sum due) (HARD)
            ans_str = fmt_num(sum_due, prefix="Rs. ")
            opts, idx = numeric_distractors(sum_due, rng, prefix="Rs. ")
            stmt = (
                f"The Banker's Discount on a certain sum is Rs. {fmt_num(bd)} and the True Discount on the same sum "
                f"for the same time and rate is Rs. {fmt_num(td)}. Find the Face Value (sum due) of the bill."
            )
            items.append(make_q(
                "bankers-discount", 0, stmt, opts, idx,
                f"Face Value = (BD * TD) / (BD - TD) = ({fmt_num(bd)} * {fmt_num(td)}) / {fmt_num(bg)} = {ans_str}.",
                [f"BD=Rs. {fmt_num(bd)}, TD=Rs. {fmt_num(td)}"],
                [("Apply BD-TD sum formula", f"Sum = (BD * TD) / (BD - TD) = {ans_str}")],
                ["Sum = (BD * TD) / (BD - TD)"], ans_str, "HARD"
            ))
    return items


def gen_true_discount(need, rng):
    items = []
    for i in range(need):
        a, b = grid_idx(i, 6, 9)
        r = 5 + a * 2
        t = Fraction(1 + (b % 4), 2)
        pw = 1200 + b * 400
        td = pw * Fraction(r, 100) * t
        sum_due = pw + td
        if i % 2 == 0:
            ans_str = fmt_num(td, prefix="Rs. ")
            opts, idx = numeric_distractors(td, rng, prefix="Rs. ")
            stmt = f"Find the True Discount on Rs. {fmt_num(sum_due)} due {fmt_num(t)} year(s) hence at {r}% p.a. simple interest."
            items.append(make_q(
                "true-discount", 0, stmt, opts, idx,
                f"TD = ({fmt_num(sum_due)} * {r} * {fmt_num(t)}) / (100 + {r}*{fmt_num(t)}) = {ans_str}.",
                [f"Amount={fmt_num(sum_due)}, r={r}%, t={fmt_num(t)}y"],
                [("Apply True Discount formula", ans_str)],
                ["TD = (A * R * T) / (100 + R*T)"], ans_str, "MEDIUM"
            ))
        else:
            ans_str = fmt_num(sum_due, prefix="Rs. ")
            opts, idx = numeric_distractors(sum_due, rng, prefix="Rs. ")
            stmt = f"If the True Discount on a sum due {fmt_num(t)} year(s) hence at {r}% p.a. is Rs. {fmt_num(td)}, find the sum due."
            items.append(make_q(
                "true-discount", 0, stmt, opts, idx,
                f"PW = (TD * 100)/(R*T) = Rs. {pw}; Sum Due = PW + TD = {ans_str}.",
                [f"TD=Rs. {fmt_num(td)}, r={r}%, t={fmt_num(t)}y"],
                [("Find Present Worth then add TD", f"PW={pw}, Sum={ans_str}")],
                ["Sum = PW + TD = TD * (1 + 100/(RT))"], ans_str, "HARD"
            ))
    return items


def gen_stocks_and_shares(need, rng):
    items = []
    for i in range(need):
        a, b = grid_idx(i, 6, 9)
        fv = 100
        div = 8 + a * 2
        mv = 80 + b * 10
        if i % 2 == 0:  # Effective yield % (MEDIUM)
            yld = Fraction(div * 100, mv)
            ans_str = fmt_num(yld, "%")
            opts, idx = numeric_distractors(yld, rng, unit="%")
            stmt = f"An investor buys {div}% Rs. {fv} shares at Rs. {mv} each. What is the effective percentage return on investment?"
            items.append(make_q(
                "stocks-and-shares", 0, stmt, opts, idx,
                f"Annual income per share = Rs. {div} on cost Rs. {mv} -> yield = ({div}/{mv})*100 = {ans_str}.",
                [f"Dividend={div}%, FV={fv}, MV={mv}"],
                [("Yield = Income / Market Value * 100", ans_str)],
                ["Yield% = (Dividend / MV) * 100"], ans_str, "MEDIUM"
            ))
        else:  # Income from total investment incl brokerage (HARD)
            brok = 1 + (a % 2)
            eff_cost = mv + brok
            shares = 20 + b * 10
            inv = shares * eff_cost
            income = shares * div
            ans_str = fmt_num(income, prefix="Rs. ")
            opts, idx = numeric_distractors(income, rng, prefix="Rs. ")
            stmt = (
                f"How much annual income is earned by investing Rs. {inv} in {div}% stock quoted at Rs. {mv}, "
                f"given a brokerage charge of Rs. {brok} per Rs. 100 share?"
            )
            items.append(make_q(
                "stocks-and-shares", 0, stmt, opts, idx,
                f"Cost per share = {mv} + {brok} = {eff_cost}; shares = {inv}/{eff_cost} = {shares}; income = {shares}*{div} = {ans_str}.",
                [f"Investment=Rs. {inv}, Price={mv}, Brokerage={brok}, Div={div}%"],
                [("Cost per share and number of shares", f"Cost={eff_cost}, Shares={shares}"), ("Multiply by dividend", ans_str)],
                ["Income = (Investment / (MV + Brokerage)) * Div_per_share"], ans_str, "HARD"
            ))
    return items


def gen_number_series(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        a, b = grid_idx(s, 6, 4)
        if kind == 0:  # Second-order quadratic difference (MEDIUM)
            x0 = 5 + a * 3 + b * 2
            d0 = 4 + b * 2
            dd = 3 + a
            seq = [x0]
            for k in range(5):
                seq.append(seq[-1] + d0 + k * dd)
            ans = seq[-1]
            shown = ", ".join(str(v) for v in seq[:-1]) + ", ?"
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = f"Find the next number in the series: {shown}"
            diffs = [seq[j+1]-seq[j] for j in range(4)]
            items.append(make_q(
                "number-series", 0, stmt, opts, idx,
                f"First differences are {diffs}, increasing by +{dd} each step; next difference = {diffs[-1]+dd} -> {ans}.",
                [f"Series: {shown}"],
                [("Compute first & second differences", f"Diffs={diffs} (+{dd}) -> next = {seq[-2]} + {diffs[-1]+dd} = {ans}")],
                ["Constant second-order difference"], ans_str, "MEDIUM"
            ))
        elif kind == 1:  # Multiplicative + increasing offset x_n = x_{n-1}*2 + n (HARD)
            x0 = 3 + a + b * 7
            c_step = 1 + (b % 3)
            mult = 2 + (a % 2)
            seq = [x0]
            for k in range(1, 6):
                seq.append(seq[-1] * mult + k * c_step)
            ans = seq[-1]
            shown = ", ".join(str(v) for v in seq[:-1]) + ", ?"
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = f"Find the missing number in the series: {shown}"
            items.append(make_q(
                "number-series", 0, stmt, opts, idx,
                f"Pattern: next = prev * {mult} + {c_step}*step -> {seq[-2]}*{mult} + {5*c_step} = {ans}.",
                [f"Series: {shown}"],
                [("Identify recurrence", f"a_k = {mult}*a_(k-1) + {c_step}*k -> {ans}")],
                [f"T_k = {mult}*T_(k-1) + {c_step}*k"], ans_str, "HARD"
            ))
        else:  # Cube/Square +- index pattern: n^3 +- n or interleaved prime/square (HARD)
            off = 2 + a + b * 6
            seq = [(k + off) ** 3 - (k + off) for k in range(6)]
            ans = seq[-1]
            shown = ", ".join(str(v) for v in seq[:-1]) + ", ?"
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = f"What should replace the question mark (?) in the series: {shown}"
            items.append(make_q(
                "number-series", 0, stmt, opts, idx,
                f"Each term follows m^3 - m starting at m={off}; next is {off+5}^3 - {off+5} = {ans}.",
                [f"Series: {shown}"],
                [("Check cube-minus-root rule", f"({off+5})^3 - ({off+5}) = {ans}")],
                ["T_m = m^3 - m"], ans_str, "HARD"
            ))
    return items


def gen_odd_man_out(need, rng):
    items = []
    for i in range(need):
        kind = i % 2
        s = i // 2
        a, b = grid_idx(s, 7, 5)
        if kind == 0:  # Corrupted second-difference term (MEDIUM)
            x0 = 4 + a * 2 + b * 3
            d0 = 5 + b
            dd = 4 + a
            seq = [x0]
            for k in range(5):
                seq.append(seq[-1] + d0 + k * dd)
            pos = 2 + (s % 3)
            wrong = seq[pos] + (3 + (a % 4))
            corrupted = list(seq)
            corrupted[pos] = wrong
            ans_str = fmt_num(wrong)
            cands = [str(corrupted[j]) for j in range(len(corrupted)) if j != pos]
            opts, idx = unique_options(ans_str, cands, rng)
            stmt = f"Find the odd (wrong) number in the series: {', '.join(map(str, corrupted))}"
            items.append(make_q(
                "odd-man-out-and-series", 0, stmt, opts, idx,
                f"True series has second difference +{dd} giving {seq}; {wrong} should be {seq[pos]}.",
                [f"Series: {corrupted}"],
                [("Check difference progression", f"Expected {seq[pos]} at position {pos+1}, found {wrong}")],
                ["Second difference is constant"], ans_str, "MEDIUM"
            ))
        else:  # Corrupted multiplicative recurrence (HARD)
            x0 = 2 + a + b * 5
            seq = [x0]
            for k in range(1, 6):
                seq.append(seq[-1] * 2 + k)
            pos = 2 + (s % 3)
            wrong = seq[pos] + (4 + b)
            corrupted = list(seq)
            corrupted[pos] = wrong
            ans_str = fmt_num(wrong)
            cands = [str(corrupted[j]) for j in range(len(corrupted)) if j != pos]
            opts, idx = unique_options(ans_str, cands, rng)
            stmt = f"Identify the wrong number in the sequence: {', '.join(map(str, corrupted))}"
            items.append(make_q(
                "odd-man-out-and-series", 0, stmt, opts, idx,
                f"Following next = 2*prev + k, expected {seq}, so {wrong} should be {seq[pos]}.",
                [f"Series: {corrupted}"],
                [("Apply rule T_k = 2*T_(k-1) + k", f"{wrong} breaks the rule (should be {seq[pos]})")],
                ["T_k = 2*T_(k-1) + k"], ans_str, "HARD"
            ))
    return items


def gen_arithmetic_reasoning(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        a, b = grid_idx(s, 6, 4)
        if kind == 0:  # Negative marking exam -> find correct attempts (MEDIUM)
            q_tot = 60 + b * 20
            pos_m = 4
            neg_m = 1 + (a % 2)
            corr = 35 + a * 3 + b * 4
            wrong = q_tot - corr
            score = corr * pos_m - wrong * neg_m
            ans_str = fmt_num(corr)
            opts, idx = numeric_distractors(corr, rng)
            stmt = (
                f"In a test of {q_tot} questions, +{pos_m} marks are awarded for each correct answer and -{neg_m} mark(s) "
                f"deducted for each wrong answer. A candidate answers all {q_tot} questions and scores {score} marks. "
                f"How many questions did she answer correctly?"
            )
            items.append(make_q(
                "arithmetic-reasoning", 0, stmt, opts, idx,
                f"{pos_m}c - {neg_m}({q_tot}-c) = {score} -> {pos_m+neg_m}c = {score + q_tot*neg_m} -> c = {corr}.",
                [f"Total={q_tot}, +{pos_m}/-{neg_m}, Score={score}"],
                [("Solve linear equation", f"c = ({score} + {q_tot}*{neg_m}) / {pos_m+neg_m} = {corr}")],
                ["Score = Pos*c - Neg*(N - c)"], ans_str, "MEDIUM"
            ))
        elif kind == 1:  # Monkey climbing greased pole (HARD)
            up = 5 + a
            down = 2 + (b % 2)
            H = 25 + b * 10 + a * 3
            net = up - down
            # Last jump doesn't slip! Steps before last jump: ceil((H - up) / net)
            pre = math.ceil((H - up) / net)
            mins = pre * 2 + 1
            ans_str = fmt_num(mins, " min")
            opts, idx = numeric_distractors(mins, rng, unit=" min")
            stmt = (
                f"A monkey climbs a {H} m greased pole. In the 1st minute it climbs {up} m, and in the 2nd minute it slips down {down} m. "
                f"If this pattern continues, in how many minutes will it first reach the top of the pole?"
            )
            items.append(make_q(
                "arithmetic-reasoning", 0, stmt, opts, idx,
                f"Net {net} m per 2-min cycle; after {pre} cycles it is at {pre*net} m and reaches {H} m on the very next minute ({mins} min).",
                [f"H={H}m, +{up}m/min1, -{down}m/min2"],
                [("Count cycles before final climb", f"ceil(({H}-{up})/{net}) = {pre} cycles = {2*pre} min -> +1 min = {mins} min")],
                ["Cycles = ceil((H - Climb) / (Climb - Slip))"], ans_str, "HARD"
            ))
        else:  # Round-robin handshakes or heads & legs (MEDIUM)
            cows = 12 + a * 3 + b * 5
            hens = 18 + b * 4 + a * 2
            heads = cows + hens
            legs = 4 * cows + 2 * hens
            ans_str = fmt_num(cows)
            opts, idx = numeric_distractors(cows, rng)
            stmt = f"On a farm with only cows and hens, there are {heads} heads and {legs} legs in total. How many cows are there?"
            items.append(make_q(
                "arithmetic-reasoning", 0, stmt, opts, idx,
                f"Cows = (Legs - 2*Heads)/2 = ({legs} - {2*heads})/2 = {cows}.",
                [f"Heads={heads}, Legs={legs}"],
                [("Solve 4c + 2(Heads - c) = Legs", f"c = {cows}")],
                ["4-legged = (Legs - 2*Heads)/2"], ans_str, "MEDIUM"
            ))
    return items


def gen_cubes_and_dice(need, rng):
    items = []
    for i in range(need):
        kind = i % 2
        s = i // 2
        if kind == 0:  # Painted N x N x N cube -> 3/2/1/0 faces painted (HARD)
            face_q, n_off = grid_idx(s, 4, 10)
            n = 4 + n_off
            if face_q == 0:
                ans = (n - 2) ** 3
                ask = "no painted faces (0 faces painted)"
                formula = "(n - 2)^3"
            elif face_q == 1:
                ans = 6 * ((n - 2) ** 2)
                ask = "exactly 1 painted face"
                formula = "6 * (n - 2)^2"
            elif face_q == 2:
                ans = 12 * (n - 2)
                ask = "exactly 2 painted faces"
                formula = "12 * (n - 2)"
            else:
                ans = 12 * (n - 2) + 8
                ask = "at least 2 painted faces"
                formula = "12(n - 2) + 8"
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = (
                f"A large solid cube is painted red on all six faces and then cut into {n**3} identical smaller cubes "
                f"({n} x {n} x {n}). How many smaller cubes have {ask}?"
            )
            items.append(make_q(
                "cubes-and-dice", 0, stmt, opts, idx,
                f"With n = {n}, formula {formula} yields {ans}.",
                [f"n = {n} ({n**3} unit cubes)"],
                [("Apply cube-cutting formula", f"{formula} = {ans}")],
                [formula], ans_str, "HARD"
            ))
        else:  # Opposite face deduction from 2 dice throws (MEDIUM)
            # Pick cyclic face mapping and 2 throws sharing 1 or 2 faces
            faces = [1, 2, 3, 4, 5, 6]
            perm = list(faces)
            rng.shuffle(perm)
            # Standard opposite pairs in perm: (0,5), (1,3), (2,4)
            # Throw 1 shows perm[0], perm[1], perm[2]; Throw 2 shares perm[0] at different spot -> perm[0], perm[3], perm[4]
            common = perm[0]
            adj1, adj2 = perm[1], perm[2]
            adj3, adj4 = perm[3], perm[4]
            opp_common = perm[5]
            # Wait check: if two throws share ONE face (`common`), and it's in the SAME relative orientation vs rotated:
            # Simpler & 100% unambiguous: Throw 1 & Throw 2 share TWO faces (perm[1], perm[2]) -> remaining face in Throw 1 (perm[0]) MUST be opposite remaining face in Throw 2 (perm[5])!
            ans_str = str(opp_common)
            wrongs = [str(f) for f in faces if f != opp_common]
            rng.shuffle(wrongs)
            opts, idx = unique_options(ans_str, wrongs, rng)
            stmt = (
                f"Two views of the same standard six-faced die (labeled 1 to 6) are shown: View 1 displays faces {{{common}, {adj1}, {adj2}}}, "
                f"and View 2 displays faces {{{opp_common}, {adj1}, {adj2}}}. Which face is directly opposite to {common}?"
            )
            items.append(make_q(
                "cubes-and-dice", 0, stmt, opts, idx,
                f"Since two faces ({adj1} and {adj2}) are common to both views, the third faces {common} and {opp_common} must be opposite.",
                [f"View 1: {{{common},{adj1},{adj2}}}", f"View 2: {{{opp_common},{adj1},{adj2}}}"],
                [("Apply Two-Common-Faces rule", f"{adj1},{adj2} shared => {common} opposite {opp_common}")],
                ["If two faces match in two views, the remaining faces are opposite"], ans_str, "MEDIUM"
            ))
    return items


def gen_cryptarithmetic(need, rng):
    items = []
    # Pre-verify unique alphametics dynamically using backtracking!
    import itertools
    candidates = [
        ("AB", "BA", "CAC"),
        ("TO", "GO", "OUT"),
        ("SO", "SO", "TOO"),
        ("NO", "NO", "YES"),
        ("UP", "UP", "TWO"),
        ("AT", "AT", "TOO"),
        ("GO", "TO", "OUT"),
        ("IS", "IT", "OK"),
        ("AM", "PM", "NO"),
        ("WE", "GO", "NOW"),
        ("DO", "IT", "NOW"),
        ("HE", "IS", "OK"),
        ("MY", "OH", "YES"),
        ("BY", "ME", "TWO"),
        ("IN", "ON", "OUT"),
        ("IF", "SO", "YES"),
        ("AN", "AS", "SO"),
        ("OR", "SO", "TOO"),
        ("AX", "BY", "CAB"),
        ("PQ", "QP", "RPR"),
    ]
    # Better: parameterized 3-digit alphametics A B + C D = E F G? Even cleaner: pick valid unique puzzles and vary which digit/sum is asked!
    # Wait let's build 25 verified unique puzzles dynamically in Python!
    verified = []
    words_pool = ["AB", "BA", "CD", "DC", "EF", "FE", "XY", "YX", "PQ", "QP", "MN", "NM", "RS", "SR", "KL", "LK", "UV", "VU", "GH", "HG"]
    # Actually distinct 3+4-letter puzzles solved exactly:
    puzzles_raw = [
        ("SEND", "MORE", "MONEY"),
        ("BASE", "BALL", "GAMES"),
        ("TWO", "TWO", "FOUR"),
        ("ODD", "ODD", "EVEN"),
        ("EAT", "THAT", "APPLE"),
        ("CROSS", "ROADS", "DANGER"),
        ("DONALD", "GERALD", "ROBERT"),
        ("SEVEN", "SEVEN", "FOURT"),
    ]
    # Wait: let's solve clean 2-3 letter puzzles quickly so runtime < 0.2s, PLUS solve SEND+MORE=MONEY etc. once!
    def solve_alphametic(w1, w2, w3):
        letters = sorted(set(w1 + w2 + w3))
        if len(letters) > 10:
            return []
        leading = {w1[0], w2[0], w3[0]}
        sols = []
        idx_map = {ch: idx for idx, ch in enumerate(letters)}
        def val(w, perm):
            v = 0
            for ch in w:
                v = v * 10 + perm[idx_map[ch]]
            return v
        for perm in itertools.permutations(range(10), len(letters)):
            if any(perm[idx_map[ch]] == 0 for ch in leading):
                continue
            v1, v2, v3 = val(w1, perm), val(w2, perm), val(w3, perm)
            if v1 + v2 == v3:
                sols.append({ch: perm[idx_map[ch]] for ch in letters})
                if len(sols) > 1:
                    break
        return sols

    # Generate 25 fast unique 3-4 letter cryptarithms like "XYY + XYY = ZWW" or "ABC + ACB = CBA" + classic unique ones!
    unique_specs = [
        ("TO", "GO", "OUT"),
        ("SO", "SO", "TOO"),
        ("SEND", "MORE", "MONEY"),  # Wait let's verify all of them!
    ]
    # Actually 2-digit/3-digit with <= 5 distinct letters run in milliseconds! Let's build 25 unique ones programmatically:
    # Example pattern: AB + AB + C = BAA? No, let's check simple letter patterns with <= 6 distinct letters -> only 151k permutations total, OR faster: pick unique-solution triples!
    # Even faster: for a fixed pattern like `AB + CA = DEA` (5 letters) we can test 20 letter patterns in <0.5s!
    test_patterns = [
        ("AB", "BA", "CBC"), ("AB", "CD", "EFE"), ("XY", "XZ", "YZX"), ("PQ", "RP", "QQR"),
        ("AB", "AC", "BDA"), ("MN", "NM", "PMP"), ("KL", "MK", "LLM"), ("DE", "ED", "FDF"),
        ("AA", "BB", "CBC"), ("XX", "YY", "ZXY"), ("PP", "QQ", "RPR"), ("GG", "HH", "IGH"),
        ("AB", "BC", "CBD"), ("XY", "YZ", "ZXW"), ("EF", "FG", "GHE"), ("UV", "VW", "WXY"),
        ("TO", "GO", "OUT"), ("GO", "GO", "OUT"), ("AT", "AT", "TOO"), ("NO", "ON", "SO"),
    ]
    # Wait: even better, include explicit digit constraint in statement if >1 solution, OR pick patterns with 1 unique solution!
    # Wait: if we specify ONE letter or ask for SUM when unique, let's test in Python right now what has 1 unique solution!
    solved_bank = []
    # Also construct exact unique "A + BB = CCC"-type or 3-digit "ABC + CBA = 1089"-style puzzles!
    # Wait: `A B + B A = C A C` -> only 3 letters (720 perms!) -> instantaneous!
    # Let's generate 30 distinct 3-to-5 letter addition equations where `w1 + w2 = w3` has a UNIQUE solution (verified by `solve_alphametic`), or where `w1 + w2 + c = w3` has a unique solution!
    base_templates = [
        ("A", "BB", "CCC"),  # A + BB = CCC -> wait no, 9 + 99 = 108
        ("AA", "BB", "CBC"),
        ("AB", "BA", "CDC"),
        ("XY", "YX", "ZXY"),
        ("PQ", "QP", "RPQ"),
    ]
    # Actually look: for ANY 2-digit or 3-digit numbers N1, N2 with N1 + N2 = N3, if we include 1 fixed digit OR test structured 4-5 letter templates with a carry constraint, let's build 50 verified unique-solution math puzzles directly:
    # 1) Unique 4-5 letter alphametics with an extra clue (e.g. "given A = 4") -> ALWAYS 1 unique solution and takes 1ms to verify!
    rng_local = random.Random(77)
    seen_puz = set()
    attempt = 0
    while len(items) < need:
        attempt += 1
        i_idx = len(items)
        # Pick 5 distinct letters e.g. from ABCDEFGHIJ
        # Choose a clean 3-digit + 2-digit = 3-digit or 2-digit + 2-digit = 3-digit with 1 letter clue so solution is guaranteed UNIQUE!
        n1 = rng_local.randint(23, 98)
        n2 = rng_local.randint(14, 97)
        n3 = n1 + n2
        if n3 < 100:
            continue
        digits = set(str(n1) + str(n2) + str(n3))
        if len(digits) > 5 or len(digits) < 4:
            continue
        pool = list("ABCDEFGHJKLMNPQRSTWXYZ")
        rng_local.shuffle(pool)
        d_list = sorted(digits)
        cmap = {d: pool[k] for k, d in enumerate(d_list)}
        w1 = "".join(cmap[d] for d in str(n1))
        w2 = "".join(cmap[d] for d in str(n2))
        w3 = "".join(cmap[d] for d in str(n3))
        # Give minimal clue letters until unique!
        sols_all = solve_alphametic(w1, w2, w3)
        clues = {}
        while len(sols_all) != 1 and len(clues) < len(d_list) - 1:
            # pick a letter not in clues
            rem_letters = [cmap[d] for d in d_list if cmap[d] not in clues]
            pick = rem_letters[0]
            true_digit = [int(d) for d, ch in cmap.items() if ch == pick][0]
            clues[pick] = true_digit
            sols_all = [s_sol for s_sol in sols_all if s_sol[pick] == true_digit]
            # Wait solve_alphametic stopped at >1! Re-filter full search with clues fixed
            letters = sorted(set(w1 + w2 + w3))
            leading = {w1[0], w2[0], w3[0]}
            idx_map = {ch: idx for idx, ch in enumerate(letters)}
            sols_all = []
            for perm in itertools.permutations(range(10), len(letters)):
                if any(perm[idx_map[ch]] == 0 for ch in leading):
                    continue
                if any(perm[idx_map[ch]] != val for ch, val in clues.items()):
                    continue
                v1 = int("".join(str(perm[idx_map[ch]]) for ch in w1))
                v2 = int("".join(str(perm[idx_map[ch]]) for ch in w2))
                v3 = int("".join(str(perm[idx_map[ch]]) for ch in w3))
                if v1 + v2 == v3:
                    sols_all.append({ch: perm[idx_map[ch]] for ch in letters})
                    if len(sols_all) > 1:
                        break
        if len(sols_all) != 1:
            continue
        sol = sols_all[0]
        # Ask for sum of remaining ungiven letters
        unknowns = [ch for ch in sorted(sol) if ch not in clues]
        if len(unknowns) < 2:
            continue
        target_sum = sum(sol[ch] for ch in unknowns)
        clue_str = ", ".join(f"{k}={v}" for k, v in sorted(clues.items()))
        eq_str = f"{w1} + {w2} = {w3}"
        if eq_str in seen_puz:
            continue
        seen_puz.add(eq_str)
        ans_str = fmt_num(target_sum)
        opts, idx = numeric_distractors(target_sum, rng)
        unk_str = " + ".join(unknowns)
        extra = f" Given {clue_str}," if clue_str else ""
        stmt = (
            f"In the cryptarithmetic addition {eq_str}, each distinct letter represents a unique digit (0–9) with no leading zeroes."
            f"{extra} find the unique value of ({unk_str})."
        )
        diff = "HARD" if len(unknowns) >= 3 else "MEDIUM"
        items.append(make_q(
            "cryptarithmetic", 0, stmt, opts, idx,
            f"The unique assignment satisfying {w1} + {w2} = {w3} is {n1} + {n2} = {n3} ({sol}), so {unk_str} = {target_sum}.",
            [f"Equation: {eq_str}", f"Clues: {clue_str or 'None'}"],
            [("Deduce column carries & digits", f"{n1} + {n2} = {n3}"), ("Sum target letters", f"{unk_str} = {target_sum}")],
            ["Each distinct letter maps to a distinct digit; no leading zeros"], ans_str, diff
        ))
    return items


def gen_games_and_tournaments(need, rng):
    items = []
    for i in range(need):
        kind = i % 3
        s = i // 3
        a, b = grid_idx(s, 6, 4)
        if kind == 0:  # Knockout tournament matches OR rounds (MEDIUM)
            n = 32 + a * 16 + b * 4
            matches = n - 1
            ans_str = fmt_num(matches)
            opts, idx = numeric_distractors(matches, rng)
            stmt = (
                f"In a single-elimination knockout chess tournament with {n} players (no draws/replays), "
                f"how many total matches must be played to crown the champion?"
            )
            items.append(make_q(
                "games-and-tournaments", 0, stmt, opts, idx,
                f"Each match eliminates exactly 1 player; to eliminate {n-1} players requires {matches} matches.",
                [f"N={n} players, single elimination"],
                [("Apply elimination invariant", f"{n} - 1 = {matches} matches")],
                ["Knockout matches = N - 1"], ans_str, "MEDIUM"
            ))
        elif kind == 1:  # Round-robin double league matches or points constraint (HARD)
            n = 8 + a + b * 6
            k_play = 1 if i % 2 == 0 else 2
            matches = k_play * (n * (n - 1) // 2)
            # Ask minimum wins/points OR total matches with top-4 playoffs
            playoff = 4
            total_m = matches + playoff
            ans_str = fmt_num(total_m)
            opts, idx = numeric_distractors(total_m, rng)
            label = "single" if k_play == 1 else "double"
            stmt = (
                f"A {label} round-robin cricket league has {n} teams (every pair plays {k_play} time(s) in the group stage), "
                f"followed by 4 knockout playoff matches (Qualifier 1, Eliminator, Qualifier 2, Final). "
                f"How many matches are played in the entire tournament?"
            )
            items.append(make_q(
                "games-and-tournaments", 0, stmt, opts, idx,
                f"Group stage = {k_play}*C({n},2) = {matches}; plus 4 playoffs = {total_m} matches.",
                [f"N={n} teams, {label} round-robin + 4 playoffs"],
                [("Group matches + playoffs", f"{matches} + 4 = {total_m}")],
                ["Round-robin = k * n(n-1)/2"], ans_str, "HARD"
            ))
        else:  # Points table min/max wins to qualify (HARD)
            n = 6 + a
            # Single round robin among n teams -> n(n-1)/2 matches, 2 pts per win, no ties. Top k teams advance -> guaranteed minimum points!
            # Max points so many teams can tie -> wait: total matches = M = n(n-1)/2, total points = 2M.
            # Actually standard round-robin: in an n-team league where top 1 (or top 2) tie vs draws, OR:
            # Simpler & rock-solid: In a 10-team single RR (2 pts/win, 1 pt/draw), Team X played all 9 matches, won W, drew D, lost L -> find points, OR reverse: played 9 matches, won >= L+2, scored P points -> max draws!
            played = 10 + b * 2 + a
            win_pts = 3
            draw_pts = 1
            w = 5 + (a % 4)
            d = 2 + (b % 3)
            if w + d > played:
                played = w + d + 2
            pts = w * win_pts + d * draw_pts
            # Give played, pts, and say "unbeaten (0 losses)" -> wait if L=0, W+D=played and 3W+D=pts -> 2W = pts - played!
            # Even better: "lost L games and scored P points" -> W+D = played - L, 3W + D = P -> W = (P - (played - L)) / 2!
            losses = played - w - d
            ans_str = fmt_num(w)
            opts, idx = numeric_distractors(w, rng)
            stmt = (
                f"In a football league (3 points for a win, 1 for a draw, 0 for a loss), a club played {played} matches, "
                f"lost {losses} of them, and accumulated {pts} points. How many matches did the club win?"
            )
            items.append(make_q(
                "games-and-tournaments", 0, stmt, opts, idx,
                f"W + D = {played}-{losses} = {w+d} and 3W + D = {pts} -> 2W = {pts - (w+d)} -> W = {w}.",
                [f"Played={played}, Losses={losses}, Points={pts}"],
                [("Solve 2x2 points system", f"W = ({pts} - {w+d})/2 = {w}")],
                ["3W + D = Points, W + D = Played - Losses"], ans_str, "MEDIUM"
            ))
    return items


# ===================== 8 DATA INTERPRETATION TOPICS =====================
def gen_di_topics(deficits, rng):
    di_topics = [
        "line-charts", "bar-charts", "pie-charts", "table-charts",
        "caselet-di", "missing-di", "radar-web-charts", "scatter-bubble-charts",
    ]
    years = [2021, 2022, 2023, 2024, 2025]
    depts = ["Engineering", "Sales", "Operations", "Finance", "Support"]
    entities = ["AlphaCorp", "BetaTech", "GammaSys", "DeltaLabs"]

    for tid in di_topics:
        need = deficits[tid]["need"]
        items = []
        for i in range(need):
            a, b, c = grid_idx(i, 10, 5, 2)
            base = 100 + a * 20 + b * 10 + i * 3
            if tid in ("line-charts", "bar-charts"):
                rev = [base + k * (15 + b * 5) + (k % 2) * 10 for k in range(5)]
                exp = [int(rev[k] * (0.65 + 0.05 * ((k + a) % 3))) for k in range(5)]
                table_txt = ", ".join(f"{years[k]}: Rev={rev[k]}, Exp={exp[k]}" for k in range(5))
                qtype = i % 3
                if qtype == 0:  # Overall profit margin % across all 5 years (HARD)
                    tot_r, tot_e = sum(rev), sum(exp)
                    pct = Fraction((tot_r - tot_e) * 100, tot_e)
                    ans_str = fmt_num(pct, "%")
                    opts, idx = numeric_distractors(pct, rng, unit="%")
                    stmt = (
                        f"A {'line' if tid=='line-charts' else 'bar'} chart shows Company X's Revenue and Expenditure (in Rs. Cr) from 2021 to 2025: "
                        f"[{table_txt}]. What is the overall percentage profit (on total expenditure) across all 5 years combined?"
                    )
                    items.append(make_q(
                        tid, 0, stmt, opts, idx,
                        f"Total Rev = {tot_r}, Total Exp = {tot_e} -> Profit% = ({tot_r-tot_e}/{tot_e})*100 = {ans_str}.",
                        [f"Sum Rev={tot_r}, Sum Exp={tot_e}"],
                        [("Aggregate revenue and expenditure", f"Profit = {tot_r-tot_e} on {tot_e} -> {ans_str}")],
                        ["Profit% = (Sum(Rev) - Sum(Exp)) / Sum(Exp) * 100"], ans_str, "HARD"
                    ))
                elif qtype == 1:  # YoY % growth from 2021 to 2025 (MEDIUM)
                    pct = Fraction((rev[4] - rev[0]) * 100, rev[0])
                    ans_str = fmt_num(pct, "%")
                    opts, idx = numeric_distractors(pct, rng, unit="%")
                    stmt = (
                        f"From the {'line' if tid=='line-charts' else 'bar'} chart data [{table_txt}] (in Rs. Cr), "
                        f"find the percentage growth in Revenue from 2021 to 2025."
                    )
                    items.append(make_q(
                        tid, 0, stmt, opts, idx,
                        f"({rev[4]} - {rev[0]}) / {rev[0]} * 100 = {ans_str}.",
                        [f"Rev(2021)={rev[0]}, Rev(2025)={rev[4]}"],
                        [("Compute percentage change", ans_str)],
                        ["% Growth = (Final - Initial)/Initial * 100"], ans_str, "MEDIUM"
                    ))
                else:  # Ratio of average profit in first 2 yrs vs last 2 yrs (HARD)
                    p_first = (rev[0] - exp[0]) + (rev[1] - exp[1])
                    p_last = (rev[3] - exp[3]) + (rev[4] - exp[4])
                    r = Fraction(p_first, p_last)
                    ans_str = f"{r.numerator}:{r.denominator}"
                    cands = [f"{r.denominator}:{r.numerator}", f"{r.numerator+1}:{r.denominator}", f"{r.numerator}:{r.denominator+2}"]
                    opts, idx = unique_options(ans_str, cands, rng)
                    stmt = (
                        f"Based on [{table_txt}] (Revenue & Expenditure in Rs. Cr), find the ratio of total profit in 2021–2022 combined "
                        f"to total profit in 2024–2025 combined."
                    )
                    items.append(make_q(
                        tid, 0, stmt, opts, idx,
                        f"Profit(21+22) = {p_first}, Profit(24+25) = {p_last} -> ratio = {ans_str}.",
                        [f"P(21+22)={p_first}, P(24+25)={p_last}"],
                        [("Compute profit sums & reduce ratio", ans_str)],
                        ["Profit = Revenue - Expenditure"], ans_str, "HARD"
                    ))
            elif tid == "pie-charts":
                # 5 sectors summing to 100%
                pcts = [25 + (a % 3) * 5, 20 + (b % 3) * 2, 15 + (c * 3), 22 - (a % 3) * 5, 0]
                pcts[4] = 100 - sum(pcts[:4])
                total_budget = (40 + a * 5 + b * 2) * 100  # Rs. Lakhs
                sec_txt = ", ".join(f"{depts[k]}={pcts[k]}%" for k in range(5))
                if i % 2 == 0:
                    # Difference between Engineering+Sales and Support central angle in degrees (MEDIUM)
                    deg_diff = Fraction(abs((pcts[0] + pcts[1]) - (pcts[3] + pcts[4])) * 360, 100)
                    if deg_diff == 0:
                        deg_diff = Fraction(pcts[0] * 360, 100)
                        q_desc = f"central angle corresponding to {depts[0]}"
                    else:
                        q_desc = f"positive difference in central angles between ({depts[0]}+{depts[1]}) and ({depts[3]}+{depts[4]})"
                    ans_str = fmt_num(deg_diff, " deg")
                    opts, idx = numeric_distractors(deg_diff, rng, unit=" deg")
                    stmt = f"A company's annual budget of Rs. {total_budget} Lakhs is split in a pie chart as: [{sec_txt}]. Find the {q_desc}."
                    items.append(make_q(
                        tid, 0, stmt, opts, idx,
                        f"1% = 3.6 degrees -> {ans_str}.",
                        [sec_txt], [("Convert % to degrees (x 3.6)", ans_str)],
                        ["Angle = Percentage * 3.6 deg"], ans_str, "MEDIUM"
                    ))
                else:  # Next year Engineering grows +20% and Sales -10% -> new total or Engineering % of old total (HARD)
                    eng_amt = Fraction(total_budget * pcts[0], 100)
                    sales_amt = Fraction(total_budget * pcts[1], 100)
                    new_comb = eng_amt * Fraction(120, 100) + sales_amt * Fraction(90, 100)
                    ans_str = fmt_num(new_comb, " Lakhs", "Rs. ")
                    opts, idx = numeric_distractors(new_comb, rng, unit=" Lakhs", prefix="Rs. ")
                    stmt = (
                        f"A pie chart splits a Rs. {total_budget} Lakhs budget as [{sec_txt}]. Next year, {depts[0]} rises by 20% "
                        f"while {depts[1]} is cut by 10%. What is their new combined allocation?"
                    )
                    items.append(make_q(
                        tid, 0, stmt, opts, idx,
                        f"Old {depts[0]}={fmt_num(eng_amt)}, {depts[1]}={fmt_num(sales_amt)} -> New = 1.2*{fmt_num(eng_amt)} + 0.9*{fmt_num(sales_amt)} = {ans_str}.",
                        [f"Total={total_budget} Lakhs", sec_txt],
                        [("Compute old shares & apply % shifts", ans_str)],
                        ["New = 1.2*Part1 + 0.9*Part2"], ans_str, "HARD"
                    ))
            elif tid == "table-charts":
                rows = [[80 + i * 3 + b * 7 + k * 7 + r * 3 for k in range(3)] for r in range(3)]
                tbl = "; ".join(f"{entities[r]}: [Q1={rows[r][0]}, Q2={rows[r][1]}, Q3={rows[r][2]}]" for r in range(3))
                if i % 2 == 0:
                    avg_q2 = Fraction(sum(rows[r][1] for r in range(3)), 3)
                    ans_str = fmt_num(avg_q2)
                    opts, idx = numeric_distractors(avg_q2, rng)
                    stmt = f"Quarterly sales units are tabulated: {tbl}. What is the average Q2 sales across all three companies?"
                    items.append(make_q(tid, 0, stmt, opts, idx, f"Sum Q2 = {sum(rows[r][1] for r in range(3))}; Avg = {ans_str}.", [tbl], [("Average Q2 column", ans_str)], ["Mean = Sum / 3"], ans_str, "MEDIUM"))
                else:
                    s0 = sum(rows[0])
                    s2 = sum(rows[2])
                    pct = Fraction((s2 - s0) * 100, s0)
                    ans_str = fmt_num(pct, "%")
                    opts, idx = numeric_distractors(pct, rng, unit="%")
                    stmt = f"Given quarterly sales units: {tbl}. By what percentage does {entities[2]}'s 3-quarter total exceed {entities[0]}'s total?"
                    items.append(make_q(tid, 0, stmt, opts, idx, f"({s2} - {s0})/{s0} * 100 = {ans_str}.", [tbl], [("Compare row totals", ans_str)], ["(T3 - T1)/T1 * 100"], ans_str, "HARD"))
            elif tid == "caselet-di":
                tot = 400 + a * 40 + b * 20
                hr_p = 20 + b * 2
                tech_p = 45 - b
                ops_p = 100 - hr_p - tech_p
                hr_f = Fraction(tot * hr_p, 100) * Fraction(60, 100)
                tech_f = Fraction(tot * tech_p, 100) * Fraction(40, 100)
                ops_f = Fraction(tot * ops_p, 100) * Fraction(50, 100)
                tot_f = hr_f + tech_f + ops_f
                ans_str = fmt_num(tot_f)
                opts, idx = numeric_distractors(tot_f, rng)
                stmt = (
                    f"Caselet: A firm has {tot} employees across HR ({hr_p}%), Tech ({tech_p}%), and Ops ({ops_p}%). "
                    f"Women make up 60% of HR, 40% of Tech, and 50% of Ops. How many women work at the firm in total?"
                )
                items.append(make_q(
                    tid, 0, stmt, opts, idx,
                    f"Women = {fmt_num(hr_f)} (HR) + {fmt_num(tech_f)} (Tech) + {fmt_num(ops_f)} (Ops) = {ans_str}.",
                    [f"Total={tot}, Splits=({hr_p}%,{tech_p}%,{ops_p}%)"],
                    [("Compute per-department female headcount & sum", ans_str)],
                    ["Sum(Dept_Size * Female%)"], ans_str, "HARD" if i % 2 == 0 else "MEDIUM"
                ))
            elif tid == "missing-di":
                # Missing cell deduced from known average/total!
                vals = [120 + a * 10, 150 + b * 15, 0, 180 + c * 20]
                true_x = 140 + a * 5 + b * 10 + c * 5
                vals[2] = true_x
                row_avg = Fraction(sum(vals), 4)
                ans_str = fmt_num(true_x)
                opts, idx = numeric_distractors(true_x, rng)
                stmt = (
                    f"A sales table records units sold across 4 regions: North={vals[0]}, South={vals[1]}, East=[MISSING], West={vals[3]}. "
                    f"If the average sales across all 4 regions is {fmt_num(row_avg)}, find the missing value for East."
                )
                items.append(make_q(
                    tid, 0, stmt, opts, idx,
                    f"Total = 4 * {fmt_num(row_avg)} = {sum(vals)}; East = {sum(vals)} - ({vals[0]}+{vals[1]}+{vals[3]}) = {true_x}.",
                    [f"N={vals[0]}, S={vals[1]}, W={vals[3]}, Avg={fmt_num(row_avg)}"],
                    [("Subtract known cells from 4*Avg", f"{sum(vals)} - {vals[0]+vals[1]+vals[3]} = {true_x}")],
                    ["Missing = N * Mean - Sum(Known)"], ans_str, "MEDIUM" if i % 2 == 0 else "HARD"
                ))
            elif tid == "radar-web-charts":
                axes = ["Speed", "Reliability", "Cost", "Security", "UX"]
                sA = [60 + i + k * 2 for k in range(5)]
                sB = [55 + i + b * 2 + k for k in range(5)]
                txtA = ", ".join(f"{axes[k]}={sA[k]}" for k in range(5))
                txtB = ", ".join(f"{axes[k]}={sB[k]}" for k in range(5))
                diff_tot = abs(sum(sA) - sum(sB))
                if diff_tot == 0:
                    sA[0] += 5
                    diff_tot = abs(sum(sA) - sum(sB))
                    txtA = ", ".join(f"{axes[k]}={sA[k]}" for k in range(5))
                ans_str = fmt_num(diff_tot)
                opts, idx = numeric_distractors(diff_tot, rng)
                stmt = (
                    f"A 5-axis radar chart compares Product A [{txtA}] and Product B [{txtB}] (scores out of 100). "
                    f"What is the absolute difference between their total aggregate scores across all 5 metrics?"
                )
                items.append(make_q(
                    tid, 0, stmt, opts, idx,
                    f"Sum(A) = {sum(sA)}, Sum(B) = {sum(sB)} -> |{sum(sA)} - {sum(sB)}| = {diff_tot}.",
                    [txtA, txtB],
                    [("Sum each product & subtract", ans_str)],
                    ["|Sum(A) - Sum(B)|"], ans_str, "MEDIUM" if i % 2 == 0 else "HARD"
                ))
            else:  # scatter-bubble-charts
                prods = [
                    ("P1", 20 + a * 2, 50 + b * 10),
                    ("P2", 30 + b * 3, 40 + a * 5),
                    ("P3", 25 + c * 5, 60 + a * 5),
                ]
                # Bubble size = Revenue = Price * Units; ask total revenue or max revenue margin!
                tot_rev = sum(p * u for _, p, u in prods)
                p_txt = "; ".join(f"{name}(Price=Rs.{p}, Units={u})" for name, p, u in prods)
                ans_str = fmt_num(tot_rev, prefix="Rs. ")
                opts, idx = numeric_distractors(tot_rev, rng, prefix="Rs. ")
                stmt = (
                    f"A scatter-bubble chart plots products by Price (X) and Units Sold (Y): {p_txt}. "
                    f"If each bubble represents total revenue (Price * Units), what is the combined revenue of all three products?"
                )
                items.append(make_q(
                    tid, 0, stmt, opts, idx,
                    f"Revenues = {', '.join(str(p*u) for _, p, u in prods)} -> sum = {ans_str}.",
                    [p_txt],
                    [("Compute Price*Units per product and sum", ans_str)],
                    ["Total Revenue = Sum(Price_i * Units_i)"], ans_str, "MEDIUM" if i % 2 == 0 else "HARD"
                ))
        write_topic(tid, items, deficits)


def main():
    deficits = load_deficits()
    rng = random.Random(20261130)
    generators = {
        "volume-and-surface-area": gen_volume_and_surface_area,
        "geometry-theorems": gen_geometry_theorems,
        "coordinate-geometry": gen_coordinate_geometry,
        "trigonometry": gen_trigonometry,
        "height-and-distance": gen_height_and_distance,
        "clock": gen_clock,
        "calendar": gen_calendar,
        "bankers-discount": gen_bankers_discount,
        "true-discount": gen_true_discount,
        "stocks-and-shares": gen_stocks_and_shares,
        "number-series": gen_number_series,
        "odd-man-out-and-series": gen_odd_man_out,
        "arithmetic-reasoning": gen_arithmetic_reasoning,
        "cubes-and-dice": gen_cubes_and_dice,
        "cryptarithmetic": gen_cryptarithmetic,
        "games-and-tournaments": gen_games_and_tournaments,
    }
    for tid, fn in generators.items():
        items = fn(deficits[tid]["need"], rng)
        write_topic(tid, items, deficits)
    gen_di_topics(deficits, rng)


if __name__ == "__main__":
    main()
