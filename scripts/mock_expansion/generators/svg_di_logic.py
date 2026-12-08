import json
import math
import os
import random
from fractions import Fraction
from common import load_deficits, grid_idx, fmt_num, numeric_distractors, unique_options, make_q, write_topic


def svg_wrap(w, h, body, extra_style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px;"):
    return (
        f'<svg viewBox="0 0 {w} {h}" width="100%" height="{min(h, 260)}" '
        f'xmlns="http://www.w3.org/2000/svg" style="{extra_style}">{body}</svg>'
    )


# ===================== SVG RENDERERS FOR 8 DI TOPICS =====================
def render_line_chart_svg(years, rev, exp):
    w, h = 560, 250
    pl, pr, pt, pb = 55, 30, 42, 42
    cw, ch = w - pl - pr, h - pt - pb
    max_v = max(max(rev), max(exp))
    min_v = max(0, min(min(rev), min(exp)) - 20)
    span = max(1, max_v - min_v)
    pts_r, pts_e = [], []
    body = ['<text x="280" y="20" font-family="Arial,sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0F172A">Company X: Revenue vs Expenditure (Rs. Cr)</text>']
    # Legend
    body.append('<rect x="175" y="26" width="10" height="10" fill="#2563EB" rx="2"/><text x="190" y="35" font-family="Arial,sans-serif" font-size="11" fill="#1E293B">Revenue</text>')
    body.append('<rect x="275" y="26" width="10" height="10" fill="#DC2626" rx="2"/><text x="290" y="35" font-family="Arial,sans-serif" font-size="11" fill="#1E293B">Expenditure</text>')
    # Horizontal gridlines
    for g in range(5):
        gy = pt + ch - (g / 4.0) * ch
        gv = int(round(min_v + (g / 4.0) * span))
        body.append(f'<line x1="{pl}" y1="{gy:.1f}" x2="{w-pr}" y2="{gy:.1f}" stroke="#E2E8F0" stroke-width="1"/>')
        body.append(f'<text x="{pl-8}" y="{gy+4:.1f}" font-family="Arial,sans-serif" font-size="10" text-anchor="end" fill="#64748B">{gv}</text>')
    body.append(f'<line x1="{pl}" y1="{pt}" x2="{pl}" y2="{pt+ch}" stroke="#94A3B8" stroke-width="1.5"/>')
    body.append(f'<line x1="{pl}" y1="{pt+ch}" x2="{w-pr}" y2="{pt+ch}" stroke="#94A3B8" stroke-width="1.5"/>')
    for k, yr in enumerate(years):
        x = pl + (k / (len(years) - 1)) * cw
        yr_r = pt + ch - ((rev[k] - min_v) / span) * ch
        yr_e = pt + ch - ((exp[k] - min_v) / span) * ch
        pts_r.append((x, yr_r, rev[k]))
        pts_e.append((x, yr_e, exp[k]))
        body.append(f'<text x="{x:.1f}" y="{pt+ch+18}" font-family="Arial,sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#334155">{yr}</text>')
    pr_str = " ".join(f"{x:.1f},{y:.1f}" for x, y, _ in pts_r)
    pe_str = " ".join(f"{x:.1f},{y:.1f}" for x, y, _ in pts_e)
    body.append(f'<polyline points="{pr_str}" fill="none" stroke="#2563EB" stroke-width="2.5"/>')
    body.append(f'<polyline points="{pe_str}" fill="none" stroke="#DC2626" stroke-width="2.5"/>')
    for x, y, v in pts_r:
        body.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.5"/>')
        body.append(f'<text x="{x:.1f}" y="{y-8:.1f}" font-family="Arial,sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#1D4ED8">{v}</text>')
    for x, y, v in pts_e:
        body.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>')
        body.append(f'<text x="{x:.1f}" y="{y+14:.1f}" font-family="Arial,sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#B91C1C">{v}</text>')
    return svg_wrap(w, h, "".join(body))


def render_bar_chart_svg(years, rev, exp):
    w, h = 560, 250
    pl, pr, pt, pb = 50, 25, 42, 38
    cw, ch = w - pl - pr, h - pt - pb
    max_v = max(max(rev), max(exp)) * 1.12
    body = ['<text x="280" y="20" font-family="Arial,sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0F172A">Company X: Annual Revenue vs Expenditure (Rs. Cr)</text>']
    body.append('<rect x="175" y="26" width="10" height="10" fill="#2563EB" rx="2"/><text x="190" y="35" font-family="Arial,sans-serif" font-size="11" fill="#1E293B">Revenue</text>')
    body.append('<rect x="275" y="26" width="10" height="10" fill="#F59E0B" rx="2"/><text x="290" y="35" font-family="Arial,sans-serif" font-size="11" fill="#1E293B">Expenditure</text>')
    body.append(f'<line x1="{pl}" y1="{pt}" x2="{pl}" y2="{pt+ch}" stroke="#94A3B8" stroke-width="1.5"/>')
    body.append(f'<line x1="{pl}" y1="{pt+ch}" x2="{w-pr}" y2="{pt+ch}" stroke="#94A3B8" stroke-width="1.5"/>')
    grp_w = cw / len(years)
    bw = 26
    for k, yr in enumerate(years):
        cx = pl + grp_w * (k + 0.5)
        hr = (rev[k] / max_v) * ch
        he = (exp[k] / max_v) * ch
        yr_y = pt + ch - hr
        ye_y = pt + ch - he
        body.append(f'<rect x="{cx - bw - 2:.1f}" y="{yr_y:.1f}" width="{bw}" height="{hr:.1f}" fill="#2563EB" rx="2"/>')
        body.append(f'<text x="{cx - bw/2 - 2:.1f}" y="{yr_y-4:.1f}" font-family="Arial,sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#1E3A8A">{rev[k]}</text>')
        body.append(f'<rect x="{cx + 2:.1f}" y="{ye_y:.1f}" width="{bw}" height="{he:.1f}" fill="#F59E0B" rx="2"/>')
        body.append(f'<text x="{cx + bw/2 + 2:.1f}" y="{ye_y-4:.1f}" font-family="Arial,sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#B45309">{exp[k]}</text>')
        body.append(f'<text x="{cx:.1f}" y="{pt+ch+16}" font-family="Arial,sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#334155">{yr}</text>')
    return svg_wrap(w, h, "".join(body))


def render_pie_chart_svg(depts, pcts, total_budget):
    w, h = 520, 230
    cx, cy, r = 120, 125, 82
    colors = ["#2563EB", "#10B981", "#F59E0B", "#8B5CF6", "#EF4444"]
    body = [f'<text x="260" y="20" font-family="Arial,sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0F172A">Annual Budget Allocation (Total: Rs. {total_budget} Lakhs)</text>']
    ang = -math.pi / 2
    for k, p in enumerate(pcts):
        sweep = (p / 100.0) * 2 * math.pi
        end_ang = ang + sweep
        x1, y1 = cx + r * math.cos(ang), cy + r * math.sin(ang)
        x2, y2 = cx + r * math.cos(end_ang), cy + r * math.sin(end_ang)
        large = 1 if sweep > math.pi else 0
        body.append(
            f'<path d="M {cx} {cy} L {x1:.2f} {y1:.2f} A {r} {r} 0 {large} 1 {x2:.2f} {y2:.2f} Z" '
            f'fill="{colors[k]}" stroke="#FFFFFF" stroke-width="2"/>'
        )
        mid = ang + sweep / 2
        lx, ly = cx + r * 0.62 * math.cos(mid), cy + r * 0.62 * math.sin(mid)
        body.append(f'<text x="{lx:.1f}" y="{ly+4:.1f}" font-family="Arial,sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#FFFFFF">{p}%</text>')
        ly_leg = 60 + k * 30
        body.append(f'<rect x="245" y="{ly_leg}" width="13" height="13" fill="{colors[k]}" rx="2"/>')
        body.append(f'<text x="266" y="{ly_leg+11}" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#1E293B">{depts[k]}: {p}%</text>')
        ang = end_ang
    return svg_wrap(w, h, "".join(body))


def render_table_chart_svg(entities, rows):
    w, h = 520, 175
    cols = ["Company", "Q1 Units", "Q2 Units", "Q3 Units"]
    col_x = [20, 170, 290, 410]
    body = ['<text x="260" y="20" font-family="Arial,sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0F172A">Quarterly Sales Performance (Units)</text>']
    body.append('<rect x="15" y="32" width="490" height="32" fill="#1E293B" rx="4"/>')
    for c_i, col in enumerate(cols):
        body.append(f'<text x="{col_x[c_i]+10}" y="53" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#FFFFFF">{col}</text>')
    for r_i, ent in enumerate(entities[:3]):
        ry = 64 + r_i * 34
        bg = "#F8FAFC" if r_i % 2 == 0 else "#FFFFFF"
        body.append(f'<rect x="15" y="{ry}" width="490" height="34" fill="{bg}" stroke="#E2E8F0" stroke-width="1"/>')
        body.append(f'<text x="{col_x[0]+10}" y="{ry+22}" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#0F172A">{ent}</text>')
        for k in range(3):
            body.append(f'<text x="{col_x[k+1]+22}" y="{ry+22}" font-family="Arial,sans-serif" font-size="12" fill="#334155">{rows[r_i][k]}</text>')
    return svg_wrap(w, h, "".join(body))


def render_missing_di_svg(vals, row_avg_str):
    w, h = 540, 145
    regions = ["North", "South", "East", "West", "Overall Avg"]
    cells = [str(vals[0]), str(vals[1]), "?", str(vals[3]), row_avg_str]
    cw = 100
    body = ['<text x="270" y="22" font-family="Arial,sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0F172A">Regional Sales Table (Missing Entry)</text>']
    for k, reg in enumerate(regions):
        x = 20 + k * cw
        body.append(f'<rect x="{x}" y="36" width="{cw}" height="34" fill="#1E293B" stroke="#FFFFFF" stroke-width="1"/>')
        body.append(f'<text x="{x+cw/2}" y="57" font-family="Arial,sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#FFFFFF">{reg}</text>')
        bg = "#FEF3C7" if cells[k] == "?" else "#F8FAFC"
        fg = "#B45309" if cells[k] == "?" else "#0F172A"
        body.append(f'<rect x="{x}" y="70" width="{cw}" height="40" fill="{bg}" stroke="#CBD5E1" stroke-width="1"/>')
        body.append(f'<text x="{x+cw/2}" y="95" font-family="Arial,sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="{fg}">{cells[k]}</text>')
    return svg_wrap(w, h, "".join(body))


def render_caselet_di_svg(tot, hr_p, tech_p, ops_p):
    w, h = 520, 165
    body = [f'<text x="260" y="20" font-family="Arial,sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0F172A">Departmental Workforce Breakdown (Total = {tot})</text>']
    rows = [("HR", hr_p, 60, "#2563EB"), ("Tech", tech_p, 40, "#10B981"), ("Ops", ops_p, 50, "#F59E0B")]
    for k, (name, share, wom, col) in enumerate(rows):
        y = 38 + k * 38
        bar_w = share * 3.6
        wom_w = bar_w * (wom / 100.0)
        body.append(f'<text x="20" y="{y+18}" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#1E293B">{name} ({share}%)</text>')
        body.append(f'<rect x="110" y="{y+2}" width="{bar_w:.1f}" height="24" fill="#E2E8F0" stroke="{col}" stroke-width="1.5" rx="3"/>')
        body.append(f'<rect x="110" y="{y+2}" width="{wom_w:.1f}" height="24" fill="{col}" rx="3"/>')
        body.append(f'<text x="{118+bar_w:.1f}" y="{y+18}" font-family="Arial,sans-serif" font-size="11" fill="#334155">{wom}% Women</text>')
    return svg_wrap(w, h, "".join(body))


def render_radar_svg(axes, sA, sB):
    w, h = 520, 260
    cx, cy, max_r = 210, 145, 92
    body = ['<text x="260" y="20" font-family="Arial,sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0F172A">5-Axis Performance Radar (out of 100)</text>']
    body.append('<rect x="380" y="45" width="12" height="12" fill="#2563EB" rx="2"/><text x="398" y="55" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="#1E293B">Product A</text>')
    body.append('<rect x="380" y="68" width="12" height="12" fill="#EA580C" rx="2"/><text x="398" y="78" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="#1E293B">Product B</text>')
    n = 5
    angs = [-math.pi / 2 + 2 * math.pi * k / n for k in range(n)]
    for ring in (0.4, 0.7, 1.0):
        pts = " ".join(f"{cx + max_r*ring*math.cos(a):.1f},{cy + max_r*ring*math.sin(a):.1f}" for a in angs)
        body.append(f'<polygon points="{pts}" fill="none" stroke="#CBD5E1" stroke-width="1"/>')
    for k, a in enumerate(angs):
        ax, ay = cx + max_r * math.cos(a), cy + max_r * math.sin(a)
        body.append(f'<line x1="{cx}" y1="{cy}" x2="{ax:.1f}" y2="{ay:.1f}" stroke="#CBD5E1" stroke-width="1"/>')
        lx, ly = cx + (max_r + 22) * math.cos(a), cy + (max_r + 18) * math.sin(a)
        body.append(f'<text x="{lx:.1f}" y="{ly+4:.1f}" font-family="Arial,sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#0F172A">{axes[k]} ({sA[k]}/{sB[k]})</text>')
    pts_a = " ".join(f"{cx + max_r*(sA[k]/100)*math.cos(angs[k]):.1f},{cy + max_r*(sA[k]/100)*math.sin(angs[k]):.1f}" for k in range(n))
    pts_b = " ".join(f"{cx + max_r*(sB[k]/100)*math.cos(angs[k]):.1f},{cy + max_r*(sB[k]/100)*math.sin(angs[k]):.1f}" for k in range(n))
    body.append(f'<polygon points="{pts_a}" fill="rgba(37,99,235,0.2)" stroke="#2563EB" stroke-width="2"/>')
    body.append(f'<polygon points="{pts_b}" fill="rgba(234,88,12,0.2)" stroke="#EA580C" stroke-width="2"/>')
    return svg_wrap(w, h, "".join(body))


def render_scatter_bubble_svg(prods):
    w, h = 540, 240
    pl, pr, pt, pb = 60, 40, 38, 42
    cw, ch = w - pl - pr, h - pt - pb
    max_p = max(p for _, p, _ in prods) + 10
    max_u = max(u for _, _, u in prods) + 20
    cols = ["#2563EB", "#10B981", "#F59E0B"]
    body = ['<text x="270" y="20" font-family="Arial,sans-serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0F172A">Product Scatter-Bubble Plot (Price vs Units Sold)</text>']
    body.append(f'<line x1="{pl}" y1="{pt}" x2="{pl}" y2="{pt+ch}" stroke="#64748B" stroke-width="1.5"/>')
    body.append(f'<line x1="{pl}" y1="{pt+ch}" x2="{w-pr}" y2="{pt+ch}" stroke="#64748B" stroke-width="1.5"/>')
    body.append(f'<text x="{pl+cw/2}" y="{h-8}" font-family="Arial,sans-serif" font-size="11" text-anchor="middle" fill="#475569">Price (Rs.)</text>')
    body.append(f'<text x="16" y="{pt+ch/2}" font-family="Arial,sans-serif" font-size="11" text-anchor="middle" fill="#475569" transform="rotate(-90 16 {pt+ch/2})">Units</text>')
    for k, (name, p, u) in enumerate(prods):
        bx = pl + (p / max_p) * cw
        by = pt + ch - (u / max_u) * ch
        rad = 14 + ((p * u) / 4000) * 8
        rad = min(28, max(12, rad))
        body.append(f'<circle cx="{bx:.1f}" cy="{by:.1f}" r="{rad:.1f}" fill="{cols[k]}" fill-opacity="0.28" stroke="{cols[k]}" stroke-width="2"/>')
        body.append(f'<text x="{bx:.1f}" y="{by-2:.1f}" font-family="Arial,sans-serif" font-size="10" font-weight="bold" text-anchor="middle" fill="#0F172A">{name}</text>')
        body.append(f'<text x="{bx:.1f}" y="{by+10:.1f}" font-family="Arial,sans-serif" font-size="9" text-anchor="middle" fill="#334155">({p}, {u})</text>')
    return svg_wrap(w, h, "".join(body))


# ===================== SVG RENDERERS FOR 5 VISUAL LOGIC TOPICS =====================
def render_dice_pair_svg(v1, v2):
    # v1 = (top, front, right), v2 = (top, front, right)
    def one_die(ox, top, front, right, label):
        return (
            f'<g transform="translate({ox}, 18)">'
            f'<polygon points="50,8 92,28 50,48 8,28" fill="#FEF2F2" stroke="#1E293B" stroke-width="2"/>'
            f'<text x="50" y="33" font-family="Arial,sans-serif" font-size="15" font-weight="bold" text-anchor="middle" fill="#1E293B">{top}</text>'
            f'<polygon points="8,28 50,48 50,96 8,76" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>'
            f'<text x="29" y="68" font-family="Arial,sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="#2563EB">{front}</text>'
            f'<polygon points="50,48 92,28 92,76 50,96" fill="#F1F5F9" stroke="#1E293B" stroke-width="2"/>'
            f'<text x="71" y="68" font-family="Arial,sans-serif" font-size="16" font-weight="bold" text-anchor="middle" fill="#0F172A">{right}</text>'
            f'<text x="50" y="116" font-family="Arial,sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#475569">{label}</text>'
            f'</g>'
        )
    return svg_wrap(300, 145, one_die(25, *v1, "View 1") + one_die(175, *v2, "View 2"))


def render_painted_cube_svg(n):
    # Isometric n x n x n red painted cube grid
    s = 72
    step = s / min(n, 6)
    lines = []
    # Top face: (90,18)->(90+s,18+s*0.4)->(90,18+s*0.8)->(90-s,18+s*0.4)
    ox, oy = 150, 20
    dx, dy = 60, 26
    dy_v = 74
    body = [
        f'<polygon points="{ox},{oy} {ox+dx},{oy+dy} {ox},{oy+2*dy} {ox-dx},{oy+dy}" fill="#FCA5A5" stroke="#7F1D1D" stroke-width="2"/>',
        f'<polygon points="{ox-dx},{oy+dy} {ox},{oy+2*dy} {ox},{oy+2*dy+dy_v} {ox-dx},{oy+dy+dy_v}" fill="#EF4444" stroke="#7F1D1D" stroke-width="2"/>',
        f'<polygon points="{ox},{oy+2*dy} {ox+dx},{oy+dy} {ox+dx},{oy+dy+dy_v} {ox},{oy+2*dy+dy_v}" fill="#DC2626" stroke="#7F1D1D" stroke-width="2"/>',
    ]
    cuts = min(n, 6)
    for k in range(1, cuts):
        t = k / cuts
        # Top gridlines
        body.append(f'<line x1="{ox-dx*t:.1f}" y1="{oy+dy*t:.1f}" x2="{ox+dx-dx*t:.1f}" y2="{oy+dy+dy*t:.1f}" stroke="#7F1D1D" stroke-width="1"/>')
        body.append(f'<line x1="{ox+dx*t:.1f}" y1="{oy+dy*t:.1f}" x2="{ox-dx+dx*t:.1f}" y2="{oy+dy+dy*t:.1f}" stroke="#7F1D1D" stroke-width="1"/>')
        # Front-left vertical & horiz
        body.append(f'<line x1="{ox-dx+dx*t:.1f}" y1="{oy+dy+dy*t:.1f}" x2="{ox-dx+dx*t:.1f}" y2="{oy+dy+dy*t+dy_v:.1f}" stroke="#7F1D1D" stroke-width="1"/>')
        body.append(f'<line x1="{ox-dx:.1f}" y1="{oy+dy+dy_v*t:.1f}" x2="{ox:.1f}" y2="{oy+2*dy+dy_v*t:.1f}" stroke="#7F1D1D" stroke-width="1"/>')
        # Front-right vertical & horiz
        body.append(f'<line x1="{ox+dx*t:.1f}" y1="{oy+2*dy-dy*t:.1f}" x2="{ox+dx*t:.1f}" y2="{oy+2*dy-dy*t+dy_v:.1f}" stroke="#7F1D1D" stroke-width="1"/>')
        body.append(f'<line x1="{ox:.1f}" y1="{oy+2*dy+dy_v*t:.1f}" x2="{ox+dx:.1f}" y2="{oy+dy+dy_v*t:.1f}" stroke="#7F1D1D" stroke-width="1"/>')
    body.append(f'<text x="150" y="164" font-family="Arial,sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">Painted Cube: {n} × {n} × {n} ({n**3} unit cubes)</text>')
    return svg_wrap(300, 175, "".join(body))


def render_character_box_svg(b1, v1, b2, v2, b3):
    def box(ox, tl, tr, bot, val, col):
        return (
            f'<g transform="translate({ox}, 20)">'
            f'<rect x="18" y="25" width="76" height="58" rx="6" fill="#F8FAFC" stroke="#334155" stroke-width="2"/>'
            f'<circle cx="18" cy="25" r="14" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/><text x="18" y="30" font-family="Arial,sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#1E40AF">{tl}</text>'
            f'<circle cx="94" cy="25" r="14" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/><text x="94" y="30" font-family="Arial,sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#1E40AF">{tr}</text>'
            f'<circle cx="56" cy="96" r="14" fill="#ECFDF5" stroke="#059669" stroke-width="1.5"/><text x="56" y="101" font-family="Arial,sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#065F46">{bot}</text>'
            f'<text x="56" y="61" font-family="Arial,sans-serif" font-size="17" font-weight="bold" text-anchor="middle" fill="{col}">{val}</text>'
            f'</g>'
        )
    return svg_wrap(420, 150, box(15, *b1, str(v1), "#0F172A") + box(150, *b2, str(v2), "#0F172A") + box(285, *b3, "?", "#DC2626"))


def render_character_matrix_svg(r1, c1, r2, c2, r3):
    w, h = 210, 210
    body = [f'<rect x="15" y="15" width="180" height="180" rx="6" fill="#F8FAFC" stroke="#334155" stroke-width="2"/>']
    for k in (1, 2):
        p = 15 + k * 60
        body.append(f'<line x1="15" y1="{p}" x2="195" y2="{p}" stroke="#94A3B8" stroke-width="1.5"/>')
        body.append(f'<line x1="{p}" y1="15" x2="{p}" y2="195" stroke="#94A3B8" stroke-width="1.5"/>')
    grid = [[r1[0], r1[1], c1], [r2[0], r2[1], c2], [r3[0], r3[1], "?"]]
    for r in range(3):
        for col in range(3):
            x = 15 + col * 60 + 30
            y = 15 + r * 60 + 36
            fill = "#DC2626" if grid[r][col] == "?" else "#0F172A"
            body.append(f'<text x="{x}" y="{y}" font-family="Arial,sans-serif" font-size="18" font-weight="bold" text-anchor="middle" fill="{fill}">{grid[r][col]}</text>')
    return svg_wrap(w, h, "".join(body))


def render_venn_svg(tot_A, tot_B, tot_C, abc, tot_union):
    w, h = 420, 260
    body = [
        f'<text x="210" y="20" font-family="Arial,sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#0F172A">Survey Universe: {tot_union} Developers (All 3 languages = {abc})</text>',
        '<circle cx="170" cy="115" r="65" fill="rgba(37,99,235,0.16)" stroke="#2563EB" stroke-width="2.5"/>',
        f'<text x="105" y="55" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#1E40AF">Python ({tot_A})</text>',
        '<circle cx="250" cy="115" r="65" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="2.5"/>',
        f'<text x="315" y="55" font-family="Arial,sans-serif" font-size="12" font-weight="bold" text-anchor="end" fill="#065F46">Go ({tot_B})</text>',
        '<circle cx="210" cy="175" r="65" fill="rgba(220,38,38,0.16)" stroke="#DC2626" stroke-width="2.5"/>',
        f'<text x="210" y="254" font-family="Arial,sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#991B1B">Rust ({tot_C})</text>',
        f'<text x="210" y="142" font-family="Arial,sans-serif" font-size="15" font-weight="bold" text-anchor="middle" fill="#B91C1C">{abc}</text>',
    ]
    return svg_wrap(w, h, "".join(body))


def render_grid_count_svg(m, n):
    cell = min(28, 220 // max(m, n))
    gw, gh = n * cell, m * cell
    w, h = gw + 60, gh + 50
    ox, oy = 30, 25
    body = [f'<rect x="{ox}" y="{oy}" width="{gw}" height="{gh}" fill="#EFF6FF" stroke="#1E293B" stroke-width="2.5"/>']
    for r in range(1, m):
        body.append(f'<line x1="{ox}" y1="{oy + r*cell}" x2="{ox+gw}" y2="{oy + r*cell}" stroke="#2563EB" stroke-width="1.5"/>')
    for c in range(1, n):
        body.append(f'<line x1="{ox + c*cell}" y1="{oy}" x2="{ox + c*cell}" y2="{oy+gh}" stroke="#2563EB" stroke-width="1.5"/>')
    body.append(f'<text x="{w/2}" y="{h-8}" font-family="Arial,sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#334155">{m} rows × {n} columns grid</text>')
    return svg_wrap(w, h, "".join(body))


def render_triangle_count_svg(b, h_tiers):
    w, h = 320, 210
    top_x, top_y = 160, 20
    bl_x, br_x, by = 40, 280, 185
    body = [f'<polygon points="{top_x},{top_y} {bl_x},{by} {br_x},{by}" fill="#EFF6FF" stroke="#1E293B" stroke-width="2.5"/>']
    for k in range(1, b):
        bx = bl_x + (br_x - bl_x) * k / b
        body.append(f'<line x1="{top_x}" y1="{top_y}" x2="{bx:.1f}" y2="{by}" stroke="#2563EB" stroke-width="1.8"/>')
    for t in range(1, h_tiers):
        frac = t / h_tiers
        ly = top_y + (by - top_y) * frac
        lx = top_x + (bl_x - top_x) * frac
        rx = top_x + (br_x - top_x) * frac
        body.append(f'<line x1="{lx:.1f}" y1="{ly:.1f}" x2="{rx:.1f}" y2="{ly:.1f}" stroke="#DC2626" stroke-width="1.8"/>')
    return svg_wrap(w, h, "".join(body))


def render_grouping_svg(traits_by_fig):
    # traits_by_fig[1..9] = "Circle ..." | "Square ..." | "Triangle ..."
    w, h = 300, 300
    body = [
        '<g stroke="#CBD5E1" stroke-width="1"><line x1="100" y1="0" x2="100" y2="300"/><line x1="200" y1="0" x2="200" y2="300"/>'
        '<line x1="0" y1="100" x2="300" y2="100"/><line x1="0" y1="200" x2="300" y2="200"/></g>'
    ]
    for fig_num in range(1, 10):
        idx0 = fig_num - 1
        col, row = idx0 % 3, idx0 // 3
        cx, cy = col * 100 + 50, row * 100 + 48
        desc = traits_by_fig[fig_num].lower()
        shape_svg = ""
        if "circle" in desc:
            shape_svg = '<circle cx="0" cy="0" r="26" fill="none" stroke="#1E293B" stroke-width="2.2"/>'
        elif "ellipse" in desc or "oval" in desc:
            shape_svg = '<ellipse cx="0" cy="0" rx="32" ry="18" fill="none" stroke="#1E293B" stroke-width="2.2"/>'
        elif "semicircle" in desc:
            shape_svg = '<path d="M -28,12 A 28,28 0 0,1 28,12 Z" fill="none" stroke="#1E293B" stroke-width="2.2"/>'
        elif "square" in desc:
            shape_svg = '<rect x="-22" y="-22" width="44" height="44" fill="none" stroke="#1E293B" stroke-width="2.2"/>'
        elif "rectangle" in desc:
            shape_svg = '<rect x="-30" y="-17" width="60" height="34" fill="none" stroke="#1E293B" stroke-width="2.2"/>'
        elif "rhombus" in desc:
            shape_svg = '<polygon points="0,-26 26,0 0,26 -26,0" fill="none" stroke="#1E293B" stroke-width="2.2"/>'
        elif "parallelogram" in desc:
            shape_svg = '<polygon points="-18,-18 28,-18 18,18 -28,18" fill="none" stroke="#1E293B" stroke-width="2.2"/>'
        elif "right" in desc:
            shape_svg = '<polygon points="-24,-22 -24,22 26,22" fill="none" stroke="#1E293B" stroke-width="2.2"/>'
        elif "scalene" in desc:
            shape_svg = '<polygon points="-12,-24 -28,22 30,16" fill="none" stroke="#1E293B" stroke-width="2.2"/>'
        else:  # Equilateral / Isosceles
            shape_svg = '<polygon points="0,-26 -26,22 26,22" fill="none" stroke="#1E293B" stroke-width="2.2"/>'
        body.append(
            f'<g transform="translate({cx},{cy})">{shape_svg}'
            f'<text x="-38" y="-30" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="#475569">{fig_num}</text></g>'
        )
    return svg_wrap(w, h, "".join(body))


# ===================== REGENERATE ALL 13 WITH EMBEDDED SVGs =====================
def upgrade_13_topics():
    import gen_quant_c_di as C
    import gen_logic_exact as L
    deficits = load_deficits()

    # 1. Regenerate 8 DI topics + cubes-and-dice with real SVGs matching every calculation!
    rng = random.Random(20261130)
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
                chart_svg = render_line_chart_svg(years, rev, exp) if tid == "line-charts" else render_bar_chart_svg(years, rev, exp)
                qtype = i % 3
                if qtype == 0:
                    tot_r, tot_e = sum(rev), sum(exp)
                    pct = Fraction((tot_r - tot_e) * 100, tot_e)
                    ans_str = fmt_num(pct, "%")
                    opts, idx = numeric_distractors(pct, rng, unit="%")
                    stmt = f"Study the chart below and answer the question:\n\n{chart_svg}\n\nWhat is the overall percentage profit (on total expenditure) across all 5 years combined?"
                    items.append(make_q(tid, 0, stmt, opts, idx, f"Total Rev={tot_r}, Exp={tot_e} -> Profit% = {ans_str}.", [f"Sum Rev={tot_r}, Exp={tot_e}"], [("Aggregate and compute profit%", ans_str)], ["(Sum Rev - Sum Exp)/Sum Exp * 100"], ans_str, "HARD"))
                elif qtype == 1:
                    pct = Fraction((rev[4] - rev[0]) * 100, rev[0])
                    ans_str = fmt_num(pct, "%")
                    opts, idx = numeric_distractors(pct, rng, unit="%")
                    stmt = f"Study the chart below:\n\n{chart_svg}\n\nFind the percentage growth in Revenue from 2021 to 2025."
                    items.append(make_q(tid, 0, stmt, opts, idx, f"({rev[4]}-{rev[0]})/{rev[0]} * 100 = {ans_str}.", [f"2021={rev[0]}, 2025={rev[4]}"], [("Compute % growth", ans_str)], ["(Final - Initial)/Initial * 100"], ans_str, "MEDIUM"))
                else:
                    p_first = (rev[0] - exp[0]) + (rev[1] - exp[1])
                    p_last = (rev[3] - exp[3]) + (rev[4] - exp[4])
                    r = Fraction(p_first, p_last)
                    ans_str = f"{r.numerator}:{r.denominator}"
                    cands = [f"{r.denominator}:{r.numerator}", f"{r.numerator+1}:{r.denominator}", f"{r.numerator}:{r.denominator+2}", f"{r.numerator+2}:{r.denominator+1}"]
                    opts, idx = unique_options(ans_str, cands, rng)
                    stmt = f"Study the chart below:\n\n{chart_svg}\n\nFind the ratio of total profit in 2021–2022 combined to total profit in 2024–2025 combined."
                    items.append(make_q(tid, 0, stmt, opts, idx, f"Profit(21+22)={p_first}, Profit(24+25)={p_last} -> {ans_str}.", [f"{p_first}:{p_last}"], [("Reduce profit ratio", ans_str)], ["Profit = Rev - Exp"], ans_str, "HARD"))
            elif tid == "pie-charts":
                pcts = [25 + (a % 3) * 5, 20 + (b % 3) * 2, 15 + (c * 3), 22 - (a % 3) * 5, 0]
                pcts[4] = 100 - sum(pcts[:4])
                total_budget = (40 + a * 5 + b * 2) * 100 + i * 10
                pie_svg = render_pie_chart_svg(depts, pcts, total_budget)
                if i % 2 == 0:
                    deg_diff = Fraction(abs((pcts[0] + pcts[1]) - (pcts[3] + pcts[4])) * 360, 100)
                    if deg_diff == 0:
                        deg_diff = Fraction(pcts[0] * 360, 100)
                        q_desc = f"central angle corresponding to {depts[0]}"
                    else:
                        q_desc = f"positive difference in central angles between ({depts[0]}+{depts[1]}) and ({depts[3]}+{depts[4]})"
                    ans_str = fmt_num(deg_diff, " deg")
                    opts, idx = numeric_distractors(deg_diff, rng, unit=" deg")
                    stmt = f"Refer to the budget pie chart below:\n\n{pie_svg}\n\nFind the {q_desc}."
                    items.append(make_q(tid, 0, stmt, opts, idx, f"1% = 3.6 deg -> {ans_str}.", [f"Budget={total_budget}L"], [("Convert % diff to degrees", ans_str)], ["Degrees = Percentage * 3.6"], ans_str, "MEDIUM"))
                else:
                    eng_amt = Fraction(total_budget * pcts[0], 100)
                    sales_amt = Fraction(total_budget * pcts[1], 100)
                    new_comb = eng_amt * Fraction(120, 100) + sales_amt * Fraction(90, 100)
                    ans_str = fmt_num(new_comb, " Lakhs", "Rs. ")
                    opts, idx = numeric_distractors(new_comb, rng, unit=" Lakhs", prefix="Rs. ")
                    stmt = f"Refer to the budget pie chart below:\n\n{pie_svg}\n\nNext year, {depts[0]} rises by 20% while {depts[1]} is cut by 10%. What is their new combined allocation?"
                    items.append(make_q(tid, 0, stmt, opts, idx, f"1.2*{fmt_num(eng_amt)} + 0.9*{fmt_num(sales_amt)} = {ans_str}.", [f"Budget={total_budget}L"], [("Apply +20% and -10% shifts", ans_str)], ["1.2*E + 0.9*S"], ans_str, "HARD"))
            elif tid == "table-charts":
                rows = [[80 + i * 3 + b * 7 + k * 7 + r * 3 for k in range(3)] for r in range(3)]
                tbl_svg = render_table_chart_svg(entities, rows)
                if i % 2 == 0:
                    avg_q2 = Fraction(sum(rows[r][1] for r in range(3)), 3)
                    ans_str = fmt_num(avg_q2)
                    opts, idx = numeric_distractors(avg_q2, rng)
                    stmt = f"Study the quarterly sales table below:\n\n{tbl_svg}\n\nWhat is the average Q2 sales across all three companies?"
                    items.append(make_q(tid, 0, stmt, opts, idx, f"Average Q2 = {ans_str}.", ["Sum Q2 / 3"], [("Compute mean of Q2 column", ans_str)], ["Mean = Sum/3"], ans_str, "MEDIUM"))
                else:
                    s0, s2 = sum(rows[0]), sum(rows[2])
                    pct = Fraction((s2 - s0) * 100, s0)
                    ans_str = fmt_num(pct, "%")
                    opts, idx = numeric_distractors(pct, rng, unit="%")
                    stmt = f"Study the quarterly sales table below:\n\n{tbl_svg}\n\nBy what percentage does {entities[2]}'s 3-quarter total exceed {entities[0]}'s total?"
                    items.append(make_q(tid, 0, stmt, opts, idx, f"({s2}-{s0})/{s0} * 100 = {ans_str}.", [f"Totals: {s0}, {s2}"], [("Compute % excess", ans_str)], ["(T3-T1)/T1 * 100"], ans_str, "HARD"))
            elif tid == "caselet-di":
                tot = 400 + i * 20
                hr_p = 20 + b * 2
                tech_p = 45 - b
                ops_p = 100 - hr_p - tech_p
                c_svg = render_caselet_di_svg(tot, hr_p, tech_p, ops_p)
                hr_f = Fraction(tot * hr_p * 60, 10000)
                tech_f = Fraction(tot * tech_p * 40, 10000)
                ops_f = Fraction(tot * ops_p * 50, 10000)
                tot_f = hr_f + tech_f + ops_f
                ans_str = fmt_num(tot_f)
                opts, idx = numeric_distractors(tot_f, rng)
                stmt = f"Study the workforce caselet & chart below:\n\n{c_svg}\n\nA firm has {tot} employees across HR ({hr_p}%), Tech ({tech_p}%), and Ops ({ops_p}%). How many women work at the firm in total?"
                items.append(make_q(tid, 0, stmt, opts, idx, f"{fmt_num(hr_f)} + {fmt_num(tech_f)} + {fmt_num(ops_f)} = {ans_str}.", [f"Total={tot}"], [("Sum women across departments", ans_str)], ["Sum(Dept * Female%)"], ans_str, "HARD" if i % 2 == 0 else "MEDIUM"))
            elif tid == "missing-di":
                vals = [120 + a * 10 + i * 2, 150 + b * 15, 0, 180 + c * 20]
                true_x = 140 + i * 3 + b * 5
                vals[2] = true_x
                row_avg = Fraction(sum(vals), 4)
                m_svg = render_missing_di_svg(vals, fmt_num(row_avg))
                ans_str = fmt_num(true_x)
                opts, idx = numeric_distractors(true_x, rng)
                stmt = f"Study the missing data table below:\n\n{m_svg}\n\nFind the missing sales figure for the East region."
                items.append(make_q(tid, 0, stmt, opts, idx, f"4 * {fmt_num(row_avg)} - ({vals[0]}+{vals[1]}+{vals[3]}) = {true_x}.", [f"Avg={fmt_num(row_avg)}"], [("Subtract known entries from 4*Avg", ans_str)], ["Missing = 4*Avg - Known Sum"], ans_str, "MEDIUM" if i % 2 == 0 else "HARD"))
            elif tid == "radar-web-charts":
                axes = ["Speed", "Reliability", "Cost", "Security", "UX"]
                sA = [60 + i + k * 2 for k in range(5)]
                sB = [55 + i + b * 2 + k for k in range(5)]
                diff_tot = abs(sum(sA) - sum(sB))
                if diff_tot == 0:
                    sA[0] += 5
                    diff_tot = abs(sum(sA) - sum(sB))
                r_svg = render_radar_svg(axes, sA, sB)
                ans_str = fmt_num(diff_tot)
                opts, idx = numeric_distractors(diff_tot, rng)
                stmt = f"Study the radar chart comparing Product A and Product B:\n\n{r_svg}\n\nWhat is the absolute difference between their total aggregate scores across all 5 metrics?"
                items.append(make_q(tid, 0, stmt, opts, idx, f"|{sum(sA)} - {sum(sB)}| = {diff_tot}.", ["Sum A vs Sum B"], [("Subtract total scores", ans_str)], ["|Sum(A) - Sum(B)|"], ans_str, "MEDIUM" if i % 2 == 0 else "HARD"))
            else:  # scatter-bubble-charts
                prods = [("P1", 20 + i + a, 50 + b * 10), ("P2", 30 + b * 3, 40 + a * 5 + i), ("P3", 25 + c * 5, 60 + a * 5)]
                tot_rev = sum(p * u for _, p, u in prods)
                sb_svg = render_scatter_bubble_svg(prods)
                ans_str = fmt_num(tot_rev, prefix="Rs. ")
                opts, idx = numeric_distractors(tot_rev, rng, prefix="Rs. ")
                stmt = f"Refer to the scatter-bubble plot showing Price (X) and Units Sold (Y):\n\n{sb_svg}\n\nWhat is the combined revenue (Price × Units) across all three products?"
                items.append(make_q(tid, 0, stmt, opts, idx, f"Sum(Price*Units) = {ans_str}.", ["Sum P_i * U_i"], [("Multiply coordinates and sum", ans_str)], ["Revenue = Price * Units"], ans_str, "MEDIUM" if i % 2 == 0 else "HARD"))
        write_topic(tid, items, deficits)

    # 2. Cubes and Dice with real SVGs!
    need_cd = deficits["cubes-and-dice"]["need"]
    cd_items = []
    seen_cd_dice = set()
    for i in range(need_cd):
        kind = i % 2
        s = i // 2
        if kind == 0:
            face_q, n_off = grid_idx(s, 4, 10)
            n = 4 + n_off
            if face_q == 0:
                ans, ask, formula = (n - 2) ** 3, "no painted faces (0 faces painted)", "(n - 2)^3"
            elif face_q == 1:
                ans, ask, formula = 6 * ((n - 2) ** 2), "exactly 1 painted face", "6*(n - 2)^2"
            elif face_q == 2:
                ans, ask, formula = 12 * (n - 2), "exactly 2 painted faces", "12*(n - 2)"
            else:
                ans, ask, formula = 12 * (n - 2) + 8, "at least 2 painted faces", "12(n - 2) + 8"
            svg = render_painted_cube_svg(n)
            ans_str = fmt_num(ans)
            opts, idx = numeric_distractors(ans, rng)
            stmt = f"The solid cube shown below is painted red on all six faces and sliced into {n**3} equal smaller cubes:\n\n{svg}\n\nHow many smaller cubes have {ask}?"
            cd_items.append(make_q("cubes-and-dice", 0, stmt, opts, idx, f"n={n}: {formula} = {ans}.", [f"n={n}"], [("Apply cube-slicing formula", ans_str)], [formula], ans_str, "HARD"))
        else:
            faces = [1, 2, 3, 4, 5, 6]
            while True:
                perm = list(faces)
                rng.shuffle(perm)
                key = (perm[0], perm[1], perm[2], perm[5])
                if key not in seen_cd_dice:
                    seen_cd_dice.add(key)
                    break
            common, adj1, adj2, opp_common = key
            svg = render_dice_pair_svg((adj1, common, adj2), (adj1, opp_common, adj2))
            ans_str = str(opp_common)
            wrongs = [str(f) for f in faces if f != opp_common]
            rng.shuffle(wrongs)
            opts, idx = unique_options(ans_str, wrongs, rng)
            stmt = f"Two views of a single six-sided die are shown below:\n\n{svg}\n\nWhich number lies on the face opposite to {common}?"
            cd_items.append(make_q("cubes-and-dice", 0, stmt, opts, idx, f"Faces {adj1} and {adj2} are common to both views, so {common} and {opp_common} must be opposite.", ["2 common faces rule"], [("Match common faces", ans_str)], ["Two shared faces force remaining faces opposite"], ans_str, "MEDIUM"))
    write_topic("cubes-and-dice", cd_items, deficits)

    # 3. Character Puzzles, Venn Diagrams, Counting of Figures, Grouping of Images with real SVGs!
    # Character Puzzles
    cp_need = deficits["character-puzzles"]["need"]
    cp_items = []
    for i in range(cp_need):
        s = i // 2
        a, b, c = grid_idx(s, 7, 5, 3)
        if i % 2 == 0:
            calc = lambda x, y, z: (x * y - z) if s % 2 == 0 else ((x + y) * z)
            t1, t2, t3 = (3 + a, 4 + b, 2 + c), (5 + a, 3 + c, 4 + b), (4 + b, 6 + a, 3 + c)
            v1, v2, v3 = calc(*t1), calc(*t2), calc(*t3)
            svg = render_character_box_svg(t1, v1, t2, v2, t3)
            ans_str = fmt_num(v3)
            opts, idx = numeric_distractors(v3, rng)
            rule_txt = "TL * TR - Bottom" if s % 2 == 0 else "(TL + TR) * Bottom"
            stmt = f"Identify the rule connecting the outer nodes to the center value and find '?':\n\n{svg}"
            cp_items.append(make_q("character-puzzles", 0, stmt, opts, idx, f"Center = {rule_txt} -> {v3}.", [f"Rule: {rule_txt}"], [("Compute box 3 center", ans_str)], [rule_txt], ans_str, "HARD"))
        else:
            r1, r2, r3 = (3 + a, 4 + b), (5 + b, 6 + c), (4 + c, 7 + a)
            c1, c2, c3 = r1[0]**2 + r1[1], r2[0]**2 + r2[1], r3[0]**2 + r3[1]
            svg = render_character_matrix_svg(r1, c1, r2, c2, r3)
            ans_str = fmt_num(c3)
            opts, idx = numeric_distractors(c3, rng)
            stmt = f"Find the missing number (?) in the 3x3 number matrix:\n\n{svg}"
            cp_items.append(make_q("character-puzzles", 0, stmt, opts, idx, f"Col3 = Col1^2 + Col2 = {r3[0]}^2 + {r3[1]} = {c3}.", ["Col1^2 + Col2"], [("Apply row formula", ans_str)], ["Col3 = Col1^2 + Col2"], ans_str, "MEDIUM"))
    write_topic("character-puzzles", cp_items, deficits)

    # Venn Diagrams
    vd_need = deficits["venn-diagrams"]["need"]
    vd_items = []
    for i in range(vd_need):
        a, b, c = grid_idx(i, 6, 5, 2)
        only_A, only_B, only_C = 12 + a * 3, 10 + b * 2, 15 + c * 4
        only_AB, only_BC, only_CA = 4 + (a % 3), 3 + (b % 3), 2 + (c * 2)
        abc = 2 + (a % 2)
        tot_A = only_A + only_AB + only_CA + abc
        tot_B = only_B + only_AB + only_BC + abc
        tot_C = only_C + only_BC + only_CA + abc
        tot_union = only_A + only_B + only_C + only_AB + only_BC + only_CA + abc
        exact_two = only_AB + only_BC + only_CA
        svg = render_venn_svg(tot_A, tot_B, tot_C, abc, tot_union)
        ans_str = fmt_num(exact_two)
        opts, idx = numeric_distractors(exact_two, rng)
        stmt = (
            f"Study the 3-set Venn diagram below covering {tot_union} developers (everyone uses at least one of Python, Go, or Rust):\n\n"
            f"{svg}\n\nHow many developers use EXACTLY TWO of these three languages?"
        )
        vd_items.append(make_q("venn-diagrams", 0, stmt, opts, idx, f"({tot_A}+{tot_B}+{tot_C} - {tot_union}) - 2*{abc} = {exact_two}.", [f"Union={tot_union}, All3={abc}"], [("Sum - Union - 2*All3", ans_str)], ["|A|+|B|+|C|-|AUBUC| = Exact2 + 2*All3"], ans_str, "HARD" if i % 2 else "MEDIUM"))
    write_topic("venn-diagrams", vd_items, deficits)

    # Counting of Figures
    cf_need = deficits["counting-of-figures"]["need"]
    cf_items = []
    for i in range(cf_need):
        kind = i % 3
        s = i // 3
        mg, ng = grid_idx(s, 5, 5)
        if kind == 0:
            m, n = 3 + mg, 3 + ng + (1 if mg == ng else 0)
            if mg == ng: n = 8 + mg
            squares = sum((m - k) * (n - k) for k in range(min(m, n)))
            svg = render_grid_count_svg(m, n)
            ans_str = fmt_num(squares)
            opts, idx = numeric_distractors(squares, rng)
            stmt = f"How many total squares (of all sizes) are present in the {m} × {n} grid shown below?\n\n{svg}"
            cf_items.append(make_q("counting-of-figures", 0, stmt, opts, idx, f"Sum (M-k)(N-k) = {squares}.", [f"{m}x{n} grid"], [("Sum k x k squares", ans_str)], ["Squares = sum (M-k)(N-k)"], ans_str, "HARD"))
        elif kind == 1:
            m, n = 3 + mg, 4 + ng
            rects = (m * (m + 1) // 2) * (n * (n + 1) // 2)
            svg = render_grid_count_svg(m, n)
            ans_str = fmt_num(rects)
            opts, idx = numeric_distractors(rects, rng)
            stmt = f"How many total rectangles (including squares) exist in the {m} × {n} grid shown below?\n\n{svg}"
            cf_items.append(make_q("counting-of-figures", 0, stmt, opts, idx, f"C({m+1},2)*C({n+1},2) = {rects}.", [f"{m}x{n} grid"], [("Multiply pairs of grid lines", ans_str)], ["[M(M+1)/2]*[N(N+1)/2]"], ans_str, "MEDIUM"))
        else:
            b, h_tiers = 4 + mg, 2 + ng
            tris = h_tiers * (b * (b + 1) // 2)
            svg = render_triangle_count_svg(b, h_tiers)
            ans_str = fmt_num(tris)
            opts, idx = numeric_distractors(tris, rng)
            stmt = f"Count the total number of triangles in the partitioned triangle below:\n\n{svg}"
            cf_items.append(make_q("counting-of-figures", 0, stmt, opts, idx, f"{h_tiers} tiers * ({b}*{b+1}/2) = {tris}.", [f"Segments={b}, Tiers={h_tiers}"], [("Multiply per-tier count by tiers", ans_str)], ["Levels * b*(b+1)/2"], ans_str, "HARD"))
    write_topic("counting-of-figures", cf_items, deficits)

    # Grouping of Images
    gi_need = deficits["grouping-of-images"]["need"]
    gi_items = []
    for i in range(gi_need):
        nums = list(range(1, 10))
        rng.shuffle(nums)
        g1, g2, g3 = sorted(nums[0:3]), sorted(nums[3:6]), sorted(nums[6:9])
        traits = {}
        c_names = rng.sample(["Circle", "Ellipse", "Oval", "Semicircle"], 3)
        q_names = rng.sample(["Square", "Rhombus", "Rectangle", "Parallelogram"], 3)
        t_names = rng.sample(["Equilateral triangle", "Isosceles triangle", "Right triangle", "Scalene triangle"], 3)
        for k, fnum in enumerate(g1): traits[fnum] = c_names[k]
        for k, fnum in enumerate(g2): traits[fnum] = q_names[k]
        for k, fnum in enumerate(g3): traits[fnum] = t_names[k]
        svg = render_grouping_svg(traits)
        ans = f"({', '.join(map(str, g1))}); ({', '.join(map(str, g2))}); ({', '.join(map(str, g3))})"
        w1 = f"({g1[0]}, {g2[0]}, {g3[0]}); ({g1[1]}, {g1[2]}, {g2[1]}); ({g2[2]}, {g3[1]}, {g3[2]})"
        w2 = f"({g1[0]}, {g1[1]}, {g2[0]}); ({g1[2]}, {g2[1]}, {g2[2]}); ({g3[0]}, {g3[1]}, {g3[2]})"
        w3 = f"({g2[0]}, {g2[1]}, {g3[0]}); ({g1[0]}, {g1[1]}, {g1[2]}); ({g2[2]}, {g3[1]}, {g3[2]})"
        opts, idx = unique_options(ans, [w1, w2, w3], rng)
        stmt = f"Group the nine figures shown below into three classes based on identical geometric properties:\n\n{svg}"
        gi_items.append(make_q("grouping-of-images", 0, stmt, opts, idx, f"Curved shapes={g1}, Quadrilaterals (4 sides)={g2}, Triangles (3 sides)={g3}.", ["Partition 9 figures by shape family"], [("Group curved vs 4-sided vs 3-sided", ans)], ["Match straight-side / corner count invariants"], ans, "MEDIUM" if i % 2 == 0 else "HARD"))
    write_topic("grouping-of-images", gi_items, deficits)


if __name__ == "__main__":
    upgrade_13_topics()
