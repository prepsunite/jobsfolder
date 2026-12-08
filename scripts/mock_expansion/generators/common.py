import json
import os
import random
from fractions import Fraction

DEFICITS_PATH = os.path.join("scripts", "mock_expansion", "topic_deficits.json")
OUT_DIR = os.path.join("scripts", "mock_expansion", "topic_qbank")


def grid_idx(s, *dims):
    """Return tuple of indices into Cartesian product of dimensions without period collisions."""
    out = []
    cur = s
    for d in dims:
        out.append(cur % d)
        cur //= d
    return tuple(out)


def load_deficits():
    with open(DEFICITS_PATH, "r", encoding="utf-8") as f:
        return {d["topic_id"]: d for d in json.load(f)}


def fmt_num(val, unit="", prefix="", decimals=2):
    if isinstance(val, Fraction):
        if val.denominator == 1:
            s = str(val.numerator)
        else:
            fval = float(val)
            if abs(fval - round(fval, decimals)) < 1e-9:
                s = f"{fval:.{decimals}f}".rstrip("0").rstrip(".")
            else:
                s = f"{val.numerator}/{val.denominator}"
    elif isinstance(val, float):
        if abs(val - round(val)) < 1e-9:
            s = str(int(round(val)))
        else:
            s = f"{val:.{decimals}f}".rstrip("0").rstrip(".")
    else:
        s = str(val)
    return f"{prefix}{s}{unit}"


def unique_options(correct_text, candidates, rng):
    seen = {correct_text}
    wrongs = []
    for c in candidates:
        if c not in seen:
            seen.add(c)
            wrongs.append(c)
        if len(wrongs) == 3:
            break
    if len(wrongs) < 3:
        raise ValueError(f"Not enough unique distractors for {correct_text}: {candidates}")
    opts = [correct_text] + wrongs
    rng.shuffle(opts)
    correct_idx = opts.index(correct_text)
    keys = ["A", "B", "C", "D"]
    opt_objs = [{"key": keys[i], "text": opts[i]} for i in range(4)]
    return json.dumps(opt_objs, ensure_ascii=False), correct_idx


def ratio_distractors(num, den, rng):
    cands = [
        f"{den}:{num}",
        f"{num + 1}:{den}",
        f"{num}:{den + 1}",
        f"{num + 2}:{den + 1}",
        f"{max(1, num - 1)}:{den + 2}",
        f"{num + 1}:{den + 2}",
    ]
    return unique_options(f"{num}:{den}", cands, rng)


def frac_distractors(val, rng, proper_unit=False):
    f = Fraction(val)
    ans_str = f"{f.numerator}/{f.denominator}" if f.denominator != 1 else str(f.numerator)
    cands = []
    for dn in (-2, -1, 1, 2, 3, -3, 4):
        for dd in (0, 1, 2, -1):
            nn = f.numerator + dn
            nd = f.denominator + dd
            if nn <= 0 or nd <= 1:
                continue
            if proper_unit and nn >= nd:
                continue
            fr = Fraction(nn, nd)
            s = f"{fr.numerator}/{fr.denominator}" if fr.denominator != 1 else str(fr.numerator)
            cands.append(s)
    return unique_options(ans_str, cands, rng)


def numeric_distractors(ans, rng, deltas=None, unit="", prefix="", decimals=2, positive_only=True):
    correct_text = fmt_num(ans, unit=unit, prefix=prefix, decimals=decimals)
    cands = []
    if deltas is None:
        base = float(ans) if isinstance(ans, Fraction) else float(ans)
        if abs(base) >= 20:
            deltas = [-0.25 * base, -0.15 * base, 0.15 * base, 0.25 * base, -10, 10, -5, 5, -2, 2, 1, -1]
        elif abs(base) >= 3:
            deltas = [-3, -2, -1, 1, 2, 3, 4, -4, 1.5, -1.5]
        else:
            deltas = [-0.5, 0.5, 1, -1, 1.5, 2, 0.25, -0.25]
    for d in deltas:
        cand_val = ans + d if isinstance(ans, (int, float)) else Fraction(ans) + Fraction(str(round(d, 4)))
        if positive_only and cand_val <= 0:
            continue
        cands.append(fmt_num(cand_val, unit=unit, prefix=prefix, decimals=decimals))
    # Fallback offsets if needed
    step = 1
    while len(set(cands) - {correct_text}) < 4:
        cand_val = (float(ans) if isinstance(ans, Fraction) else ans) + step * (1 if step % 2 else -1)
        if not positive_only or cand_val > 0:
            cands.append(fmt_num(cand_val, unit=unit, prefix=prefix, decimals=decimals))
        step += 1
    return unique_options(correct_text, cands, rng)


def make_q(
    topic_id,
    qnum,
    statement,
    options_json,
    correct_idx,
    explanation,
    given,
    steps,
    formula_used,
    final_answer,
    difficulty="MEDIUM",
    shortcut="",
):
    structured = {
        "given": given,
        "steps": [{"title": t, "content": c} for t, c in steps],
        "shortcut": shortcut or steps[-1][1],
        "formulaUsed": formula_used,
        "finalAnswer": final_answer,
    }
    return {
        "topic_id": topic_id,
        "company_slug": "general",
        "statement": statement,
        "options": options_json,
        "correct_answer": correct_idx,
        "explanation": explanation,
        "structured_explanation": json.dumps(structured, ensure_ascii=False),
        "difficulty": difficulty,
        "difficulty_level": 3 if difficulty == "HARD" else 2,
        "question_number": qnum,
        "is_hidden": False,
        "is_deleted": False,
    }


def write_topic(topic_id, items, deficits):
    os.makedirs(OUT_DIR, exist_ok=True)
    need = deficits[topic_id]["need"]
    start_q = deficits[topic_id]["start_qnum"]
    assert len(items) == need, f"{topic_id}: generated {len(items)} != need {need}"
    # Validate every item cleanly
    seen_stmts = set()
    for i, q in enumerate(items):
        q["question_number"] = start_q + i
        assert q["statement"] not in seen_stmts, f"{topic_id}: duplicate statement at {i}"
        seen_stmts.add(q["statement"])
        opts = json.loads(q["options"])
        assert len(opts) == 4
        assert len({o["text"] for o in opts}) == 4
        assert 0 <= q["correct_answer"] <= 3
    path = os.path.join(OUT_DIR, f"{topic_id}.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(items, f, indent=2, ensure_ascii=False)
    print(f"Wrote {len(items)} verified Qs -> {path}")
