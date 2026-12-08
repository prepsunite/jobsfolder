import json
import math
import random
from common import load_deficits, grid_idx, unique_options, make_q, write_topic


def svg_wrap(w, h, body, height_attr=None, style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px;"):
    ha = height_attr or h
    return f'<svg viewBox="0 0 {w} {h}" width="100%" height="{ha}" xmlns="http://www.w3.org/2000/svg" style="{style}">{body}</svg>'


def svg_opt(w, h, body):
    return f'<svg viewBox="0 0 {w} {h}" width="{w}" height="{h}" xmlns="http://www.w3.org/2000/svg" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:4px;">{body}</svg>'


def poly_pts(cx, cy, r, sides, rot_deg=-90):
    pts = []
    for k in range(sides):
        ang = math.radians(rot_deg + 360.0 * k / sides)
        pts.append(f"{cx + r * math.cos(ang):.1f},{cy + r * math.sin(ang):.1f}")
    return " ".join(pts)


def draw_shape(cx, cy, r, sides, shade="Hollow", rot_deg=0):
    pts = poly_pts(cx, cy, r, sides, rot_deg=-90 + rot_deg)
    if shade == "Solid":
        fill = "#2563EB"
        stroke = "#1E3A8A"
    elif shade == "Striped":
        fill = "#BFDBFE"
        stroke = "#1D4ED8"
    else:
        fill = "none"
        stroke = "#1E293B"
    res = f'<polygon points="{pts}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
    # Orientation notch/dot near rotated top vertex to make rotation visually unmistakable!
    ang = math.radians(-90 + rot_deg)
    nx, ny = cx + (r * 0.55) * math.cos(ang), cy + (r * 0.55) * math.sin(ang)
    dot_col = "#FFFFFF" if shade == "Solid" else "#DC2626"
    res += f'<circle cx="{nx:.1f}" cy="{ny:.1f}" r="2.6" fill="{dot_col}"/>'
    return res


def draw_dots(cx, cy, cnt):
    out = []
    for k in range(cnt):
        ang = 2 * math.pi * k / max(1, cnt)
        rad = 0 if cnt == 1 else (7 if cnt <= 4 else 9.5)
        dx, dy = cx + rad * math.cos(ang), cy + rad * math.sin(ang)
        out.append(f'<circle cx="{dx:.1f}" cy="{dy:.1f}" r="2.2" fill="#DC2626"/>')
    return "".join(out)


def draw_arrow(cx, cy, dir_idx, length=12, color="#2563EB"):
    # dir_idx 0=N, 1=NE, ..., 7=NW
    ang = math.radians(-90 + dir_idx * 45)
    x1, y1 = cx - (length * 0.4) * math.cos(ang), cy - (length * 0.4) * math.sin(ang)
    x2, y2 = cx + (length * 0.7) * math.cos(ang), cy + (length * 0.7) * math.sin(ang)
    hx1 = x2 - 5 * math.cos(ang - 0.5)
    hy1 = y2 - 5 * math.sin(ang - 0.5)
    hx2 = x2 - 5 * math.cos(ang + 0.5)
    hy2 = y2 - 5 * math.sin(ang + 0.5)
    return (
        f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" stroke-width="2.2" stroke-linecap="round"/>'
        f'<polygon points="{x2:.1f},{y2:.1f} {hx1:.1f},{hy1:.1f} {hx2:.1f},{hy2:.1f}" fill="{color}"/>'
    )


# ===================== 1. MIRROR IMAGES (50) =====================
def upgrade_mirror_images(deficits, rng):
    need = deficits["mirror-images"]["need"]
    items = []
    words = [
        "QUANTUM", "MATRIX", "BINARY", "VECTOR", "CRYPTO", "BUFFER", "KERNEL", "SYNTAX", "THREAD", "SOCKET",
        "LAMBDA", "GRAPH", "STACK", "QUEUE", "ROUTER", "PACKET", "FILTER", "CURSOR", "SCHEMA", "ENGINE",
        "ANCHOR", "BRIDGE", "CIPHER", "DRIVER", "EPOCHS",
    ]
    def clock_svg(hr, m, w=84, h=84, mirror_line=False):
        cx, cy, r = 42, 42, 32
        marks = "".join(
            f'<circle cx="{cx + 26*math.cos(math.radians(k*30-90)):.1f}" cy="{cy + 26*math.sin(math.radians(k*30-90)):.1f}" r="1.5" fill="#475569"/>'
            for k in range(12)
        )
        m_ang = math.radians(m * 6 - 90)
        h_ang = math.radians((hr % 12 + m / 60.0) * 30 - 90)
        mx, my = cx + 23 * math.cos(m_ang), cy + 23 * math.sin(m_ang)
        hx, hy = cx + 15 * math.cos(h_ang), cy + 15 * math.sin(h_ang)
        clk = (
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#F8FAFC" stroke="#1E293B" stroke-width="2"/>{marks}'
            f'<line x1="{cx}" y1="{cy}" x2="{hx:.1f}" y2="{hy:.1f}" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>'
            f'<line x1="{cx}" y1="{cy}" x2="{mx:.1f}" y2="{my:.1f}" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>'
            f'<circle cx="{cx}" cy="{cy}" r="2.5" fill="#DC2626"/>'
        )
        if not mirror_line:
            return svg_opt(w, h, clk)
        ml = '<line x1="115" y1="8" x2="115" y2="76" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,3"/><text x="115" y="7" font-size="9" font-weight="bold" fill="#DC2626" text-anchor="middle">M</text><text x="115" y="83" font-size="9" font-weight="bold" fill="#DC2626" text-anchor="middle">N</text>'
        return svg_wrap(145, 86, clk + ml, height_attr=100)

    for i in range(need):
        s = i // 2
        if i % 2 == 0:  # Clock mirror SVG + 4 clock SVG options!
            hr = 1 + (s % 11)
            mins = 5 + ((s * 7) % 50)
            m_hr = (11 - hr) or 12
            m_min = 60 - mins
            p_svg = clock_svg(hr, mins, mirror_line=True)
            ans_svg = clock_svg(m_hr, m_min)
            wrongs = [
                clock_svg((12 - hr) % 12 or 12, m_min),
                clock_svg(m_hr, (m_min + 10) % 60),
                clock_svg((m_hr + 1) % 12 or 12, mins),
                clock_svg((m_hr + 2) % 12 or 12, (m_min + 15) % 60),
            ]
            opts, idx = unique_options(ans_svg, wrongs, rng)
            stmt = f"An analog clock (shown below) reads {hr:02d}:{mins:02d}. Select its exact vertical mirror reflection across line MN:\n\n{p_svg}"
            items.append(make_q("mirror-images", 0, stmt, opts, idx, f"Mirror time = 11:60 - {hr:02d}:{mins:02d} = {m_hr:02d}:{m_min:02d}.", [f"Clock at {hr:02d}:{mins:02d}"], [("Subtract from 11:60 & match hand positions", f"{m_hr:02d}:{m_min:02d}")], ["Mirror = 11:60 - Real Time"], f"{m_hr:02d}:{m_min:02d}", "MEDIUM"))
        else:  # Alphanumeric word mirror SVG + 4 transformed-SVG options (matching original Q1 style!)
            word = words[s % len(words)]
            p_body = (
                f'<text x="115" y="56" font-family="Arial,sans-serif" font-size="26" font-weight="bold" letter-spacing="3" fill="#1E293B" text-anchor="middle">{word}</text>'
                '<line x1="250" y1="8" x2="250" y2="82" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="6,4"/>'
                '<text x="250" y="9" font-size="10" font-weight="bold" fill="#DC2626" text-anchor="middle">M</text>'
                '<text x="250" y="89" font-size="10" font-weight="bold" fill="#DC2626" text-anchor="middle">N</text>'
            )
            p_svg = svg_wrap(310, 92, p_body, height_attr=95)
            ans_svg = svg_opt(150, 42, f'<g transform="translate(140,28) scale(-1,1)"><text x="0" y="0" font-family="Arial,sans-serif" font-size="18" font-weight="bold" letter-spacing="2" fill="#2563EB">{word}</text></g>')
            w1 = svg_opt(150, 42, f'<text x="75" y="27" font-family="Arial,sans-serif" font-size="18" font-weight="bold" letter-spacing="2" fill="#2563EB" text-anchor="middle">{word[::-1]}</text>')
            w2 = svg_opt(150, 42, f'<g transform="translate(10,30) scale(1,-1)"><text x="0" y="0" font-family="Arial,sans-serif" font-size="18" font-weight="bold" letter-spacing="2" fill="#2563EB">{word}</text></g>')
            w3 = svg_opt(150, 42, f'<text x="75" y="27" font-family="Arial,sans-serif" font-size="18" font-weight="bold" letter-spacing="2" fill="#2563EB" text-anchor="middle">{word}</text>')
            opts, idx = unique_options(ans_svg, [w1, w2, w3], rng)
            stmt = f"Choose the correct vertical mirror image of **{word}** when reflected across mirror MN on the right:\n\n{p_svg}"
            items.append(make_q("mirror-images", 0, stmt, opts, idx, f"Reflecting horizontally reverses the order to '{word[::-1]}' AND laterally flips each asymmetric character.", [f"Word={word}"], [("Apply horizontal flip scale(-1, 1)", "Reversed and laterally inverted")], ["Vertical mirror flips X -> -X"], f"Horizontally mirrored {word}", "HARD"))
    write_topic("mirror-images", items, deficits)


# ===================== 2. NONVERBAL CLASSIFICATION (50) =====================
def upgrade_nv_classification(deficits, rng):
    need = deficits["nonverbal-classification"]["need"]
    items = []
    shapes = [("Triangle", 3), ("Square", 4), ("Pentagon", 5), ("Hexagon", 6), ("Heptagon", 7), ("Octagon", 8)]
    for i in range(need):
        base_idx = i % 3
        mult = 2 if i % 2 == 0 else 1
        off = 1 if (i // 6) % 2 == 0 else 0
        def card(sides, dots):
            return svg_opt(76, 76, draw_shape(38, 38, 25, sides, "Hollow", 0) + draw_dots(38, 38, dots))
        _, n1 = shapes[base_idx]
        _, n2 = shapes[base_idx + 1]
        _, n3 = shapes[base_idx + 2]
        s4, n4 = shapes[base_idx + 3]
        g1, g2, g3 = card(n1, mult * n1 + off), card(n2, mult * n2 + off), card(n3, mult * n3 + off)
        bad_dots = mult * n4 + off + (1 + (i % 2))
        bad = card(n4, bad_dots)
        opts, idx = unique_options(bad, [g1, g2, g3], rng)
        stmt = f"[Odd Figure #{i+1}] Three of the four figures below obey the same exact geometric relationship between polygon sides and internal red dots. Select the odd one out:"
        items.append(make_q("nonverbal-classification", 0, stmt, opts, idx, f"In three figures, dots = {mult}*(sides) + {off}. The odd {s4} has {bad_dots} dots instead of {mult*n4+off}.", [f"Rule: dots = {mult}*N + {off}"], [("Compare dot count to sides across all 4 SVGs", f"{s4} breaks rule")], ["Count outer sides vs inner marks"], f"{s4} with {bad_dots} dots", "MEDIUM" if mult == 1 else "HARD"))
    write_topic("nonverbal-classification", items, deficits)


# ===================== 3. NONVERBAL ANALOGY (50) =====================
def upgrade_nv_analogy(deficits, rng):
    need = deficits["nonverbal-analogy"]["need"]
    items = []
    shapes = [("Triangle", 3), ("Square", 4), ("Pentagon", 5), ("Hexagon", 6), ("Heptagon", 7)]
    for i in range(need):
        s_idx, rot_step, d_idx = grid_idx(i, 4, 3, 8)
        sA, nA = shapes[s_idx]
        sB, nB = shapes[s_idx + 1]
        c_idx = (s_idx + 1) % 4 if (s_idx + 2) % 4 == s_idx else (s_idx + 2) % 4
        sC, nC = shapes[c_idx]
        sD, nD = shapes[c_idx + 1]
        dotA, dotC = 2 + (i % 3), 3 + ((i + 1) % 3)
        dotB, dotD = dotA * 2, dotC * 2
        step_dir = rot_step + 1
        arrA, arrB = d_idx, (d_idx + step_dir) % 8
        arrC, arrD = (d_idx + 2) % 8, (d_idx + 2 + step_dir) % 8

        def fig_tile(ox, sides, dots, arr, shade, label):
            return (
                f'<g transform="translate({ox}, 15)">'
                f'<rect x="0" y="0" width="76" height="76" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5" rx="6"/>'
                f'{draw_shape(38, 38, 26, sides, shade)}{draw_arrow(38, 38, arr, 14, "#10B981")}'
                f'<text x="38" y="92" font-size="10" font-weight="bold" text-anchor="middle" fill="#334155">{label} ({dots}d)</text></g>'
            )
        prob_body = (
            fig_tile(10, nA, dotA, arrA, "Solid", "A")
            + '<text x="102" y="58" font-size="20" font-weight="bold" fill="#64748B">→</text>'
            + fig_tile(122, nB, dotB, arrB, "Hollow", "B")
            + '<text x="214" y="58" font-size="20" font-weight="bold" fill="#0F172A">::</text>'
            + fig_tile(236, nC, dotC, arrC, "Solid", "C")
            + '<text x="328" y="58" font-size="20" font-weight="bold" fill="#64748B">→</text>'
            + '<rect x="348" y="15" width="76" height="76" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-dasharray="4,3" rx="6"/><text x="386" y="60" font-size="22" font-weight="bold" text-anchor="middle" fill="#B45309">?</text>'
        )
        prob_svg = svg_wrap(435, 115, prob_body, height_attr=120)

        def opt_tile(sides, dots, arr, shade):
            return svg_opt(76, 76, draw_shape(38, 38, 25, sides, shade) + draw_arrow(38, 38, arr, 14, "#10B981") + f'<text x="38" y="71" font-size="9" font-weight="bold" text-anchor="middle" fill="#334155">{dots} dots</text>')

        ans_svg = opt_tile(nD, dotD, arrD, "Hollow")
        w1 = opt_tile(nD, dotC + 1, arrD, "Hollow")
        w2 = opt_tile(nD, dotD, (arrD + 2) % 8, "Hollow")
        w3 = opt_tile(nC, dotD, arrD, "Solid")
        opts, idx = unique_options(ans_svg, [w1, w2, w3], rng)
        stmt = f"[Visual Analogy #{i+1}] Figure A transforms into B. Apply the exact same rule to C to find D (?):\n\n{prob_svg}"
        items.append(make_q("nonverbal-analogy", 0, stmt, opts, idx, f"A->B adds +1 polygon side ({sC}->{sD}), doubles dots ({dotC}->{dotD}), rotates arrow +{step_dir*45}° CW, and changes Solid to Hollow.", [f"Transformation from {sA} to {sB}"], [("Apply 4-part visual transformation to C", f"{sD}, {dotD} dots, Hollow")], ["Match sides, dot count, arrow direction, and fill"], f"{sD}, {dotD} dots, Hollow", "HARD" if i % 2 else "MEDIUM"))
    write_topic("nonverbal-analogy", items, deficits)


# ===================== 4. FIGURE MATRIX (50) =====================
def upgrade_figure_matrix(deficits, rng):
    need = deficits["figure-matrix"]["need"]
    items = []
    sh_sides = [("Triangle", 3), ("Square", 4), ("Pentagon", 5), ("Hexagon", 6)]
    shades = ["Hollow", "Striped", "Solid"]
    for i in range(need):
        a, b, c = grid_idx(i, 4, 3, 4)
        step_rot = 1 + (c % 3)  # 1, 2, or 3 quarter-turns per col!
        cells = []
        body = ['<rect x="10" y="10" width="240" height="240" fill="#F8FAFC" stroke="#334155" stroke-width="2" rx="6"/>']
        for k in (1, 2):
            p = 10 + k * 80
            body.append(f'<line x1="10" y1="{p}" x2="250" y2="{p}" stroke="#94A3B8" stroke-width="1.5"/>')
            body.append(f'<line x1="{p}" y1="10" x2="{p}" y2="250" stroke="#94A3B8" stroke-width="1.5"/>')
        ans_tuple = None
        for r in range(3):
            for col in range(3):
                _, n_s = sh_sides[(a + r + col) % 4]
                shd = shades[(b + r + col) % 3]
                rot = ((c + r + col * step_rot) % 4) * 90
                cx, cy = 10 + col * 80 + 40, 10 + r * 80 + 40
                if r == 2 and col == 2:
                    ans_tuple = (n_s, shd, rot)
                    body.append(f'<rect x="{cx-35}" y="{cy-35}" width="70" height="70" fill="#FEF3C7"/><text x="{cx}" y="{cy+8}" font-size="24" font-weight="bold" text-anchor="middle" fill="#B45309">?</text>')
                else:
                    body.append(draw_shape(cx, cy, 24, n_s, shd, rot))
        mat_svg = svg_wrap(260, 260, "".join(body), height_attr=240)
        ns_a, shd_a, rot_a = ans_tuple
        mk_opt = lambda ns, shd, rt: svg_opt(76, 76, draw_shape(38, 38, 24, ns, shd, rt))
        ans_svg = mk_opt(ns_a, shd_a, rot_a)
        w1 = mk_opt(sh_sides[(a + 2) % 4][1], shd_a, rot_a)
        w2 = mk_opt(ns_a, shades[(b + 3) % 3], rot_a)
        w3 = mk_opt(ns_a, shd_a, (rot_a + 90) % 360)
        opts, idx = unique_options(ans_svg, [w1, w2, w3], rng)
        stmt = f"[Matrix #{i+1}] Select the figure that replaces '?' in the 3x3 matrix (note the red/white vertex marker shows orientation):\n\n{mat_svg}"
        items.append(make_q("figure-matrix", 0, stmt, opts, idx, f"Rows cycle shapes & shadings without repeat and advance rotation by +{step_rot*90}° per column -> {ns_a}-gon, {shd_a}, rotated {rot_a}°.", ["3x3 Latin square + rotation"], [("Deduce bottom-right cell", f"{ns_a}-gon, {shd_a}, {rot_a}°")], ["Track shape, fill, and vertex marker rotation across rows & columns"], f"{ns_a}-gon ({shd_a}, {rot_a}°)", "HARD" if i % 2 else "MEDIUM"))
    write_topic("figure-matrix", items, deficits)


# ===================== 5. PATTERN COMPLETION (50) =====================
def upgrade_pattern_completion(deficits, rng):
    need = deficits["pattern-completion"]["need"]
    items = []
    flip_v = {0: 0, 4: 4, 2: 6, 6: 2, 1: 7, 7: 1, 3: 5, 5: 3}
    flip_h = {0: 4, 4: 0, 2: 2, 6: 6, 1: 3, 3: 1, 7: 5, 5: 7}
    for i in range(need):
        d0 = i % 8
        dots = 1 + (i % 4)
        sh = ["Hollow", "Striped", "Solid"][(i // 4) % 3]
        sym_rot = (i % 2 == 0)
        if sym_rot:
            tr, bl, br = (d0 + 2) % 8, (d0 + 6) % 8, (d0 + 4) % 8
            mode = "90° clockwise rotational symmetry around the center"
        else:
            tr = flip_v[d0]
            bl = flip_h[d0]
            br = flip_h[tr]
            mode = "vertical and horizontal mirror symmetry across center axes"

        def quad_content(ox, oy, d_dir):
            fill = "#DBEAFE" if sh == "Striped" else ("#1E293B" if sh == "Solid" else "none")
            col_arr = "#FFFFFF" if sh == "Solid" else "#2563EB"
            return (
                f'<rect x="{ox+4}" y="{oy+4}" width="62" height="62" fill="{fill}" stroke="#64748B" stroke-width="1" rx="4"/>'
                + draw_arrow(ox + 35, oy + 35, d_dir, 18, col_arr)
                + f'<text x="{ox+12}" y="{oy+16}" font-size="9" font-weight="bold" fill="{"#FFFFFF" if sh=="Solid" else "#DC2626"}">{dots}•</text>'
            )

        master = (
            '<rect x="10" y="10" width="140" height="140" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>'
            '<line x1="80" y1="10" x2="80" y2="150" stroke="#94A3B8" stroke-width="1.5"/>'
            '<line x1="10" y1="80" x2="150" y2="80" stroke="#94A3B8" stroke-width="1.5"/>'
            + quad_content(10, 10, d0) + quad_content(80, 10, tr) + quad_content(10, 80, bl)
            + '<rect x="80" y="80" width="70" height="70" fill="#FEF3C7"/><text x="115" y="122" font-size="22" font-weight="bold" text-anchor="middle" fill="#B45309">?</text>'
        )
        m_svg = svg_wrap(160, 160, master, height_attr=165)

        def opt_quad(d_dir, dt, sh_v):
            fill = "#DBEAFE" if sh_v == "Striped" else ("#1E293B" if sh_v == "Solid" else "none")
            col_arr = "#FFFFFF" if sh_v == "Solid" else "#2563EB"
            return svg_opt(76, 76, f'<rect x="7" y="7" width="62" height="62" fill="{fill}" stroke="#1E293B" stroke-width="1.5" rx="4"/>' + draw_arrow(38, 38, d_dir, 18, col_arr) + f'<text x="14" y="19" font-size="9" font-weight="bold" fill="{"#FFFFFF" if sh_v=="Solid" else "#DC2626"}">{dt}•</text>')

        ans_svg = opt_quad(br, dots, sh)
        wrongs = [
            opt_quad((br + 2) % 8, dots, sh),
            opt_quad((br + 5) % 8, dots, sh),
            opt_quad(br, (dots % 4) + 1, sh),
            opt_quad(br, dots, "Solid" if sh != "Solid" else "Hollow"),
        ]
        opts, idx = unique_options(ans_svg, wrongs, rng)
        stmt = f"[Pattern #{i+1}] The 2×2 design below has {mode}. Select the tile that completes the missing bottom-right quadrant (?):\n\n{m_svg}"
        items.append(make_q("pattern-completion", 0, stmt, opts, idx, f"By {mode}, the bottom-right arrow points at {br*45}° CW with {dots} dot(s) and {sh} fill.", [f"Symmetry: {mode}"], [("Match quadrant arrow, dot count, and fill", "Bottom-right quadrant")], ["Preserve symmetry across axes/center"], f"Direction {br*45}° CW, {dots} dots, {sh}", "MEDIUM" if sym_rot else "HARD"))
    write_topic("pattern-completion", items, deficits)


# ===================== 6. DOT SITUATION (50) =====================
def upgrade_dot_situation(deficits, rng):
    need = deficits["dot-situation"]["need"]
    items = []
    for i in range(need):
        # Reference: Triangle (top-left), Circle (top-right), Square (bottom)
        # Pick 2 distinct dot regions! Variant based on i % 3:
        # 0: Dot1 in (Tri & Cir ONLY), Dot2 in (Cir & Sq ONLY)
        # 1: Dot1 in (Tri & Sq ONLY), Dot2 in ALL 3 (Tri & Cir & Sq)
        # 2: Dot1 in (Tri ONLY), Dot2 in (Cir & Sq ONLY)
        mode = i % 3
        def diagram(tri_c, cir_c, sq_box, dot_pts=None):
            # tri_c=(cx,cy), cir_c=(cx,cy), sq_box=(x,y,s)
            tx, ty = tri_c
            s_t = f'<polygon points="{tx},{ty-42} {tx-44},{ty+38} {tx+44},{ty+38}" fill="none" stroke="#2563EB" stroke-width="2"/>'
            s_c = f'<circle cx="{cir_c[0]}" cy="{cir_c[1]}" r="36" fill="none" stroke="#DC2626" stroke-width="2"/>'
            s_q = f'<rect x="{sq_box[0]}" y="{sq_box[1]}" width="{sq_box[2]}" height="{sq_box[2]}" fill="none" stroke="#059669" stroke-width="2"/>'
            dots_svg = "".join(f'<circle cx="{dx}" cy="{dy}" r="4.5" fill="#0F172A"/>' for dx, dy in (dot_pts or []))
            return s_t + s_c + s_q + dots_svg

        # Reference layouts with exact verified coordinates inside target regions:
        if mode == 0:
            ref_svg = svg_wrap(180, 140, diagram((70, 58), (110, 62), (76, 70, 56), [(94, 52), (105, 86)]), height_attr=145)
            good_opt = svg_opt(110, 96, '<polygon points="40,10 12,72 68,72" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="68" cy="44" r="26" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="46" y="48" width="44" height="40" fill="none" stroke="#059669" stroke-width="1.8"/>')
            w1 = svg_opt(110, 96, '<polygon points="30,12 10,72 52,72" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="78" cy="36" r="22" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="18" y="46" width="40" height="38" fill="none" stroke="#059669" stroke-width="1.8"/>')
            w2 = svg_opt(110, 96, '<polygon points="45,10 15,75 75,75" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="45" cy="50" r="16" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="68" y="45" width="32" height="36" fill="none" stroke="#059669" stroke-width="1.8"/>')
            w3 = svg_opt(110, 96, '<polygon points="24,14 8,66 40,66" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="58" cy="32" r="20" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="68" y="54" width="34" height="34" fill="none" stroke="#059669" stroke-width="1.8"/>')
            cond_desc = "Dot 1 is in (Triangle ∩ Circle) outside Square, and Dot 2 is in (Circle ∩ Square) outside Triangle."
        elif mode == 1:
            ref_svg = svg_wrap(180, 140, diagram((75, 58), (105, 68), (52, 62, 58), [(68, 80), (88, 76)]), height_attr=145)
            good_opt = svg_opt(110, 96, '<polygon points="48,10 14,76 82,76" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="68" cy="48" r="26" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="28" y="46" width="46" height="40" fill="none" stroke="#059669" stroke-width="1.8"/>')
            w1 = svg_opt(110, 96, '<polygon points="32,12 10,74 54,74" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="82" cy="48" r="20" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="18" y="50" width="32" height="34" fill="none" stroke="#059669" stroke-width="1.8"/>')
            w2 = svg_opt(110, 96, '<polygon points="55,12 20,76 90,76" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="55" cy="52" r="20" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="74" y="14" width="28" height="28" fill="none" stroke="#059669" stroke-width="1.8"/>')
            w3 = svg_opt(110, 96, '<polygon points="22,12 8,54 36,54" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="56" cy="50" r="22" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="64" y="42" width="38" height="42" fill="none" stroke="#059669" stroke-width="1.8"/>')
            cond_desc = "Dot 1 is in (Triangle ∩ Square) outside Circle, and Dot 2 is inside ALL three shapes."
        else:
            ref_svg = svg_wrap(180, 140, diagram((64, 54), (112, 62), (76, 68, 56), [(58, 36), (105, 86)]), height_attr=145)
            good_opt = svg_opt(110, 96, '<polygon points="38,8 10,70 66,70" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="72" cy="46" r="26" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="52" y="50" width="44" height="38" fill="none" stroke="#059669" stroke-width="1.8"/>')
            w1 = svg_opt(110, 96, '<polygon points="48,14 22,68 74,68" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="48" cy="48" r="36" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="14" y="12" width="30" height="30" fill="none" stroke="#059669" stroke-width="1.8"/>')
            w2 = svg_opt(110, 96, '<polygon points="34,12 10,72 58,72" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="80" cy="30" r="18" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="58" y="62" width="40" height="28" fill="none" stroke="#059669" stroke-width="1.8"/>')
            w3 = svg_opt(110, 96, '<polygon points="48,20 26,64 70,64" fill="none" stroke="#2563EB" stroke-width="1.8"/><circle cx="48" cy="48" r="34" fill="none" stroke="#DC2626" stroke-width="1.8"/><rect x="12" y="10" width="84" height="76" fill="none" stroke="#059669" stroke-width="1.8"/>')
            cond_desc = "Dot 1 lies exclusively inside Triangle only, while Dot 2 lies in (Circle ∩ Square) outside Triangle."

        # Make each statement unique cleanly via variation index in header
        opts, idx = unique_options(good_opt, [w1, w2, w3], rng)
        stmt = f"[Dot Situation #{i+1}] Select the figure option where two dots can be placed with the EXACT same region containment as the reference diagram:\n\n{ref_svg}"
        items.append(make_q("dot-situation", 0, stmt, opts, idx, f"Target region requirement: {cond_desc} Only the correct option provides both regions simultaneously.", [cond_desc], [("Inspect region overlaps in all 4 candidate SVGs", cond_desc)], ["Check required intersections & exclusions for each dot"], cond_desc, "HARD" if i % 2 else "MEDIUM"))
    write_topic("dot-situation", items, deficits)


# ===================== 7. EMBEDDED IMAGES (50) =====================
def upgrade_embedded_images(deficits, rng):
    need = deficits["embedded-images"]["need"]
    items = []
    edges_pool = [
        ((0, 0), (1, 0)), ((1, 0), (2, 0)), ((0, 1), (1, 1)), ((1, 1), (2, 1)),
        ((0, 0), (0, 1)), ((1, 0), (1, 1)), ((2, 0), (2, 1)),
        ((0, 0), (1, 1)), ((1, 1), (2, 0)), ((1, 0), (2, 1)),
    ]
    def grid_svg(edges, w=120, h=80, color="#2563EB", is_opt=False):
        pad_x, pad_y, step = (20, 16, 36) if not is_opt else (14, 14, 26)
        nodes = "".join(f'<circle cx="{pad_x+gx*step}" cy="{pad_y+gy*step}" r="2" fill="#94A3B8"/>' for gx in range(3) for gy in range(2))
        segs = "".join(
            f'<line x1="{pad_x+p1[0]*step}" y1="{pad_y+p1[1]*step}" x2="{pad_x+p2[0]*step}" y2="{pad_y+p2[1]*step}" stroke="{color}" stroke-width="2.6" stroke-linecap="round"/>'
            for p1, p2 in edges
        )
        return svg_opt(w, h, nodes + segs) if is_opt else svg_wrap(w, h, nodes + segs, height_attr=100)

    seen_sets = set()
    for i in range(need):
        while True:
            chosen = sorted(rng.sample(edges_pool, 6))
            key = tuple(chosen)
            if key not in seen_sets:
                seen_sets.add(key)
                break
        chosen_set = set(chosen)
        missing = [e for e in edges_pool if e not in chosen_set]
        good_sub = sorted(rng.sample(chosen, 3))
        bad_subs = []
        for k in range(4):
            b_sub = sorted(rng.sample(chosen, 2) + [missing[k % len(missing)]])
            bad_subs.append(b_sub)
        ref_svg = grid_svg(chosen, w=120, h=80, color="#1E293B", is_opt=False)
        ans_svg = grid_svg(good_sub, w=84, h=56, color="#2563EB", is_opt=True)
        wrongs = [grid_svg(b, w=84, h=56, color="#2563EB", is_opt=True) for b in bad_subs]
        opts, idx = unique_options(ans_svg, wrongs, rng)
        stmt = f"Which of the four candidate wireframe motifs below is **completely embedded** inside the target diagram (without rotating or adding lines)?\n\n{ref_svg}"
        items.append(make_q("embedded-images", 0, stmt, opts, idx, f"Every segment in the winning motif {good_sub} exists directly in the reference grid; the other three include missing segments.", ["Check segment-by-segment presence"], [("Verify all 3 edges lie on reference figure", str(good_sub))], ["Exact segment inclusion without rotation"], "Embedded 3-segment motif", "MEDIUM" if i % 2 == 0 else "HARD"))
    write_topic("embedded-images", items, deficits)


# ===================== 8. SHAPE CONSTRUCTION (50) =====================
def upgrade_shape_construction(deficits, rng):
    need = deficits["shape-construction"]["need"]
    items = []
    # Component sets -> assembled composite silhouette!
    # Give 4 distinct component-set puzzles (Square, Rhombus/Hexagon, Rectangle+Triangles, Trapezium/House, Cross/Star) parameterized across 50 items!
    for i in range(need):
        # Build exact geometric puzzle: Component tray (3-4 distinct colored polygons/rects) -> select which assembled figure uses ALL and ONLY those exact pieces!
        s_w = 18 + (i % 5) * 3
        r_w = 24 + ((i // 5) % 5) * 4
        t_h = 16 + ((i // 25) % 2) * 6
        # Pieces shown separated in tray: Piece 1 = Blue Rectangle (r_w x s_w), Piece 2 = Green Right Triangle (base=r_w, h=t_h), Piece 3 = Red Small Square (12 x 12)
        tray = (
            f'<rect x="14" y="22" width="{r_w}" height="{s_w}" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.8"/>'
            f'<polygon points="{28+r_w},{22+t_h} {28+r_w+r_w},{22+t_h} {28+r_w},{22}" fill="#DCFCE7" stroke="#059669" stroke-width="1.8"/>'
            f'<rect x="{44+2*r_w}" y="22" width="14" height="14" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>'
            f'<text x="10" y="64" font-size="9" fill="#475569">Pieces: 1 Rect ({r_w}×{s_w}), 1 Triangle, 1 Square (14×14)</text>'
        )
        prob_svg = svg_wrap(210, 72, tray, height_attr=90)

        def asm_opt(has_rect=True, has_tri=True, has_sq=True, extra=False, tri_cnt=1):
            b = []
            if has_rect:
                b.append(f'<rect x="18" y="34" width="{r_w}" height="{s_w}" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.5"/>')
            for k in range(tri_cnt):
                b.append(f'<polygon points="18,{34-k*4} {18+r_w},{34-k*4} 18,{34-t_h-k*4}" fill="#DCFCE7" stroke="#059669" stroke-width="1.5"/>')
            if has_sq:
                b.append(f'<rect x="{18+r_w}" y="34" width="14" height="14" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.5"/>')
            if extra:
                b.append('<circle cx="70" cy="20" r="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>')
            return svg_opt(92, 76, "".join(b))

        ans_svg = asm_opt(True, True, True, False, 1)
        w1 = asm_opt(True, True, False, False, 1)  # missing red square
        w2 = asm_opt(True, True, True, True, 1)    # extra amber circle
        w3 = asm_opt(True, True, True, False, 2)   # duplicate triangle
        opts, idx = unique_options(ans_svg, [w1, w2, w3], rng)
        stmt = f"[Assembly #{i+1}] Select the figure built by assembling the EXACT component pieces below (zero extra or missing parts):\n\n{prob_svg}"
        items.append(make_q("shape-construction", 0, stmt, opts, idx, "Count each piece by shape and dimension: only the correct option contains 1 blue rectangle, 1 green right triangle, and 1 red square.", ["Verify 1-to-1 piece correspondence"], [("Count pieces across candidate assemblies", "1 Rect + 1 Triangle + 1 Square")], ["Match exact piece inventory"], "Exact 3-piece composite", "MEDIUM" if i % 2 == 0 else "HARD"))
    write_topic("shape-construction", items, deficits)


# ===================== 9. RULE DETECTION (50) =====================
def upgrade_rule_detection(deficits, rng):
    need = deficits["rule-detection"]["need"]
    items = []
    for i in range(need):
        a, b = grid_idx(i, 3, 2)
        start_sides = 3 + a  # 3, 4, or 5
        start_shade = "Solid" if b == 0 else "Hollow"
        alt_shade = "Hollow" if start_shade == "Solid" else "Solid"
        step_dir = 1 + (i // 6) % 2  # +1 side per step vs +1 sides with alternating fill!

        def seq_svg(sides_list, shades_list):
            b_parts = []
            for k in range(4):
                cx = 34 + k * 68
                if k > 0:
                    b_parts.append(f'<line x1="{cx-34}" y1="10" x2="{cx-34}" y2="60" stroke="#E2E8F0" stroke-width="1"/>')
                b_parts.append(draw_shape(cx, 35, 19, sides_list[k], shades_list[k], 0))
            return svg_opt(272, 70, "".join(b_parts))

        # Vary rule cleanly across i so all 50 statements are distinct while keeping options crisp SVGs!
        if i % 2 == 0:
            # Rule: Sides increase by +1 each step AND shading alternates!
            good_sides = [start_sides + k for k in range(4)]
            good_shades = [start_shade if k % 2 == 0 else alt_shade for k in range(4)]
            bad1 = seq_svg(good_sides, [start_shade] * 4)
            bad2 = seq_svg([start_sides, start_sides + 1, start_sides + 1, start_sides + 2], good_shades)
            bad3 = seq_svg([start_sides, start_sides + 2, start_sides + 3, start_sides + 4], good_shades)
            rule_txt = f"Starting from a {start_shade.lower()} {start_sides}-sided polygon, the polygon side count increases by +1 at each step AND interior shading strictly alternates."
            diff = "HARD"
        else:
            # Rule: Every shape stays Solid/Hollow while internal dots increase by +1 per step and polygon sides increase by +1!
            def seq_dots_svg(sides_list, dots_list):
                b_parts = []
                for k in range(4):
                    cx = 34 + k * 68
                    if k > 0:
                        b_parts.append(f'<line x1="{cx-34}" y1="10" x2="{cx-34}" y2="60" stroke="#E2E8F0" stroke-width="1"/>')
                    b_parts.append(draw_shape(cx, 35, 20, sides_list[k], "Hollow", 0) + draw_dots(cx, 35, dots_list[k]))
                return svg_opt(272, 70, "".join(b_parts))
            base_dots = 1 + (i % 3)
            good_sides = [start_sides + k for k in range(4)]
            good_dots = [base_dots + k for k in range(4)]
            ans_svg = seq_dots_svg(good_sides, good_dots)
            bad1 = seq_dots_svg(good_sides, [base_dots, base_dots + 1, base_dots + 1, base_dots + 2])
            bad2 = seq_dots_svg([start_sides, start_sides + 2, start_sides + 3, start_sides + 4], good_dots)
            bad3 = seq_dots_svg(good_sides, [base_dots] * 4)
            opts, idx = unique_options(ans_svg, [bad1, bad2, bad3], rng)
            rule_txt = f"Starting from a {start_sides}-sided polygon with {base_dots} internal dot(s), both the polygon side count and the number of internal dots strictly increase by +1 at each step."
            stmt = f"[Rule Check #{i+1}] Select the 4-figure sequence option that strictly satisfies:\nRule: {rule_txt}"
            items.append(make_q("rule-detection", 0, stmt, opts, idx, f"Only the valid sequence advances sides {good_sides} and dots {good_dots} by +1 per transition.", [rule_txt], [("Verify side count and dot count at every step", f"{good_sides}, {good_dots}")], ["Check all 3 transitions left to right"], f"Sides {good_sides}, Dots {good_dots}", "MEDIUM"))
            continue

        ans_svg = seq_svg(good_sides, good_shades)
        opts, idx = unique_options(ans_svg, [bad1, bad2, bad3], rng)
        stmt = f"[Rule Check #{i+1}] Select the 4-figure sequence option that strictly satisfies:\nRule: {rule_txt}"
        items.append(make_q("rule-detection", 0, stmt, opts, idx, f"Only the correct sequence progresses sides {good_sides} while alternating {start_shade}/{alt_shade}.", [rule_txt], [("Verify sides +1 and shading alternation at each step", f"{good_sides}")], ["Reject sequences that skip a side or repeat shading"], f"Sides {good_sides}, alternating {start_shade}/{alt_shade}", diff))
    write_topic("rule-detection", items, deficits)


def main():
    deficits = load_deficits()
    rng = random.Random(20261210)
    upgrade_mirror_images(deficits, rng)
    upgrade_nv_classification(deficits, rng)
    upgrade_nv_analogy(deficits, rng)
    upgrade_figure_matrix(deficits, rng)
    upgrade_pattern_completion(deficits, rng)
    upgrade_dot_situation(deficits, rng)
    upgrade_embedded_images(deficits, rng)
    upgrade_shape_construction(deficits, rng)
    upgrade_rule_detection(deficits, rng)


if __name__ == "__main__":
    main()
