import json
import os
import re
import sqlite3
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).resolve().parent))

from bank_stage1_2 import STAGE_1_2_PROBLEMS
from bank_stage3_4 import STAGE_3_4_PROBLEMS
from bank_stage5_6 import STAGE_5_6_PROBLEMS

ALL_PROBLEMS = STAGE_1_2_PROBLEMS + STAGE_3_4_PROBLEMS + STAGE_5_6_PROBLEMS

SQL_TOPICS = [
    {
        "id": "sql-select-basics",
        "track": "SQL_PRACTICE",
        "category": "SQL_SELECT",
        "name": "Stage 1: SELECT, Filtering & Sorting",
        "cluster": "Stage 1: Foundations & Filtering",
        "description": "Master SELECT, WHERE predicates, IN/BETWEEN/LIKE filtering, DISTINCT deduplication, ORDER BY multi-column sorting, LIMIT/OFFSET, and CASE WHEN conditional logic.",
        "icon_name": "Database",
        "sort_order": 1,
        "is_hidden": False,
        "tips": [
            "Use COALESCE(col, default) when filtering or comparing nullable columns; NULL = NULL evaluates to UNKNOWN (use IS NULL / IS NOT NULL).",
            "CASE WHEN evaluates branches top-to-bottom and returns on the first matching condition.",
            "Order of SQL execution: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.",
        ],
    },
    {
        "id": "sql-aggregations-groupby",
        "track": "SQL_PRACTICE",
        "category": "SQL_AGGREGATION",
        "name": "Stage 2: Aggregations, GROUP BY & HAVING",
        "cluster": "Stage 2: Aggregation & Analytics",
        "description": "Solve placement KPI queries with COUNT(*), COUNT(DISTINCT col), SUM, AVG, MIN/MAX, conditional aggregation using SUM(CASE WHEN ...), GROUP BY, and HAVING filters.",
        "icon_name": "BarChart3",
        "sort_order": 2,
        "is_hidden": False,
        "tips": [
            "WHERE filters rows BEFORE grouping; HAVING filters aggregated groups AFTER GROUP BY.",
            "Conditional counts work cleanly inside SUM(CASE WHEN status = 'PAID' THEN 1 ELSE 0 END) or COUNT(DISTINCT ...).",
            "Watch integer division in SQLite/PostgreSQL: multiply by 1.0 or CAST(x AS REAL) before dividing for decimal rates/averages.",
        ],
    },
    {
        "id": "sql-joins-relationships",
        "track": "SQL_PRACTICE",
        "category": "SQL_JOINS",
        "name": "Stage 3: Joins, Self-Joins & Multi-Table Models",
        "cluster": "Stage 3: Relational Joins",
        "description": "Combine normalized schemas using INNER JOIN, LEFT JOIN anti-joins (finding missing records), multi-table joins across 3+ tables, range joins, and manager-employee self-joins.",
        "icon_name": "GitMerge",
        "sort_order": 3,
        "is_hidden": False,
        "tips": [
            "To preserve zero-count rows with LEFT JOIN, put optional right-table filters inside the JOIN ON clause — putting them in WHERE turns LEFT JOIN into INNER JOIN.",
            "COUNT(right.id) returns 0 for unmatched LEFT JOIN rows, whereas COUNT(*) returns 1.",
            "Self-joins alias the same table twice (e.g. Employees e JOIN Employees m ON e.manager_id = m.id) to compare rows cleanly.",
        ],
    },
    {
        "id": "sql-subqueries-ctes",
        "track": "SQL_PRACTICE",
        "category": "SQL_SUBQUERIES",
        "name": "Stage 4: Subqueries, EXISTS & CTEs (WITH)",
        "cluster": "Stage 4: Subqueries & CTEs",
        "description": "Break complex reporting questions into readable steps using Common Table Expressions (WITH cte AS ...), correlated subqueries, EXISTS/NOT EXISTS, and set comparisons.",
        "icon_name": "Layers",
        "sort_order": 4,
        "is_hidden": False,
        "tips": [
            "Prefer NOT EXISTS over NOT IN when subqueries can yield NULL values, because NOT IN returns zero rows if any NULL exists in the inner set.",
            "Use chained CTEs (WITH step1 AS (...), step2 AS (...)) to keep multi-stage aggregations clean and debuggable.",
            "Scalar subqueries work inline when returning a single guaranteed value (e.g., global average comparison).",
        ],
    },
    {
        "id": "sql-window-functions",
        "track": "SQL_PRACTICE",
        "category": "SQL_WINDOW_FUNCTIONS",
        "name": "Stage 5: Window Functions (RANK, LAG & Running Totals)",
        "cluster": "Stage 5: Analytical Window Functions",
        "description": "Tackle medium-to-hard interview classics: Top-N per group with DENSE_RANK()/ROW_NUMBER(), running totals, moving averages, and period-over-period comparisons via LAG/LEAD.",
        "icon_name": "TrendingUp",
        "sort_order": 5,
        "is_hidden": False,
        "tips": [
            "ROW_NUMBER() assigns 1,2,3 uniquely; RANK() leaves gaps on ties (1,1,3); DENSE_RANK() keeps consecutive ranks on ties (1,1,2) — ideal for Nth-highest salary.",
            "Wrap window functions in a CTE or subquery before filtering with WHERE rn <= 3, since window functions execute after WHERE.",
            "Running totals with duplicate order dates should use ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW when row-by-row accumulation is expected.",
        ],
    },
    {
        "id": "sql-string-date-nulls",
        "track": "SQL_PRACTICE",
        "category": "SQL_ADVANCED",
        "name": "Stage 6: Strings, Dates, NULL Edge Cases & Pivoting",
        "cluster": "Stage 6: Real-World SQL Edge Cases",
        "description": "Master tricky placement edge cases: ISO date arithmetic (strftime, date, julianday), consecutive streaks (islands & gaps), duplicate detection, pivoting, and NULL safety.",
        "icon_name": "Terminal",
        "sort_order": 6,
        "is_hidden": False,
        "tips": [
            "Islands-and-gaps / streak problems: subtract ROW_NUMBER() from an ordered sequence or date offset to group consecutive days into one cluster.",
            "Use strftime('%Y-%m', order_date) in SQLite for clean YYYY-MM monthly rollups.",
            "Always test empty tables, single-row groups, tied maximums, and NULL foreign keys.",
        ],
    },
]


def load_worker_sql_runner():
    src = (ROOT / "frontend/public/pyodide-worker.js").read_text(encoding="utf-8")
    m = re.search(r"import json, re, sqlite3[\s\S]*?(?=\n`;)", src)
    assert m, "Could not locate SQL runner in frontend/public/pyodide-worker.js"
    ns = {}
    exec(m.group(0), ns)
    return ns["_exec_sql_case"]


def load_env():
    for rel in [".env", "frontend/.env"]:
        p = ROOT / rel
        if not p.exists():
            continue
        for line in p.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k not in os.environ:
                os.environ[k] = v


def generate_and_verify():
    exec_sql_case = load_worker_sql_runner()
    seen_ids = set()
    total_cases = 0
    verified_rows = []
    ts_bundle = {}

    for idx, prob in enumerate(ALL_PROBLEMS, start=1):
        pid = prob["id"]
        assert pid not in seen_ids, f"Duplicate problem id: {pid}"
        seen_ids.add(pid)

        def eval_cases(case_tuples, is_hidden):
            out = []
            for c_idx, (setup_sql, expl) in enumerate(case_tuples, start=1):
                # 1. Execute reference SQL directly on fresh SQLite to build exact expected JSON
                conn = sqlite3.connect(":memory:")
                try:
                    conn.executescript(setup_sql)
                    clean_sol = prob["solution_sql"].strip()
                    if clean_sol.endswith(";"):
                        clean_sol = clean_sol[:-1]
                    cur = conn.execute(clean_sol)
                    cols = [d[0] for d in (cur.description or [])]
                    rows = [list(r) for r in cur.fetchall()]
                finally:
                    conn.close()

                exp_obj = {"columns": cols, "rows": rows}
                if prob.get("ordered"):
                    exp_obj["ordered"] = True
                expected_json = json.dumps(exp_obj)

                # 2. Cross-check against exact pyodide-worker _exec_sql_case comparator!
                res = exec_sql_case(prob["solution_sql"], setup_sql, expected_json)
                assert res[4] is True, (
                    f"Worker validation FAILED for {pid} case {'hidden' if is_hidden else 'sample'}#{c_idx}: {res}"
                )

                out.append({
                    "input": setup_sql,
                    "output": expected_json,
                    "explanation": expl,
                    "is_hidden": is_hidden,
                })
            return out

        sample_list = eval_cases(prob["sample_cases"], False)
        hidden_list = eval_cases(prob["hidden_cases"], True)
        total_cases += len(sample_list) + len(hidden_list)

        ts_bundle[pid] = {
            "sampleCases": sample_list,
            "hiddenCases": hidden_list,
        }

        verified_rows.append({
            "id": pid,
            "topic_id": prob["topic_id"],
            "track": "SQL_PRACTICE",
            "title": prob["title"],
            "slug": pid,
            "level": prob["level"],
            "category": prob["category"],
            "category_label": prob["category_label"],
            "description": prob["description"],
            "constraints": prob["constraints"],
            "test_cases": sample_list,
            "sample_cases": sample_list,
            "hidden_test_cases": hidden_list,
            "sample_input": sample_list[0]["input"],
            "sample_output": sample_list[0]["output"],
            "explanation": prob["explanation"],
            "solutions": {
                "sql": prob["solution_sql"],
                "pattern": prob["category_label"],
                "keyIntuition": prob["explanation"],
            },
            "time_complexity": "SQLite Query",
            "space_complexity": "Relational",
            "hints": prob["hints"],
            "company_tags": prob["company_tags"],
            "is_hidden": False,
            "is_deleted": False,
            "sort_order": idx,
        })

    by_level = {}
    by_topic = {}
    for r in verified_rows:
        by_level[r["level"]] = by_level.get(r["level"], 0) + 1
        by_topic[r["topic_id"]] = by_topic.get(r["topic_id"], 0) + 1

    print(f"Verified {len(verified_rows)} SQL problems across {total_cases} SQLite test cases (0 failures).")
    print("Difficulty distribution:", by_level)
    print("Topic distribution:", by_topic)
    return verified_rows, ts_bundle


def write_frontend_bundle(ts_bundle):
    target = ROOT / "frontend/src/services/sqlPracticeTestCases.ts"
    content = (
        "import type { TestCase } from '@/types/technical';\n\n"
        "export interface SqlProblemTestSuite {\n"
        "  sampleCases: TestCase[];\n"
        "  hiddenCases: TestCase[];\n"
        "}\n\n"
        f"export const SQL_PRACTICE_TEST_CASES: Record<string, SqlProblemTestSuite> = {json.dumps(ts_bundle, indent=2)};\n\n"
        "/**\n"
        " * Resolves full sample + hidden SQLite test suites for SQL_PRACTICE problems,\n"
        " * preserving client-side evaluation fidelity in practice mode even when Supabase RPC masks hidden cases.\n"
        " */\n"
        "export function getSqlPracticeTestCases(\n"
        "  problemId: string,\n"
        "  dbTestCases?: any[]\n"
        "): SqlProblemTestSuite | null {\n"
        "  const bundled = SQL_PRACTICE_TEST_CASES[problemId];\n"
        "  if (bundled) {\n"
        "    return bundled;\n"
        "  }\n"
        "  if (Array.isArray(dbTestCases) && dbTestCases.length > 0) {\n"
        "    const sample = dbTestCases.filter(tc => !tc?.is_hidden);\n"
        "    const hidden = dbTestCases.filter(tc => tc?.is_hidden);\n"
        "    return {\n"
        "      sampleCases: sample.length > 0 ? sample : dbTestCases.slice(0, 2),\n"
        "      hiddenCases: hidden.length > 0 ? hidden : dbTestCases.slice(2),\n"
        "    };\n"
        "  }\n"
        "  return null;\n"
        "}\n"
    )
    target.write_text(content, encoding="utf-8")
    print(f"Wrote frontend bundle: {target}")


def supabase_upsert(url, key, table, rows):
    endpoint = f"{url}/rest/v1/{table}?on_conflict=id"
    req = urllib.request.Request(
        endpoint,
        data=json.dumps(rows).encode("utf-8"),
        method="POST",
        headers={
            "apikey": key,
            "Authorization": f"Bearer {key}",
            "Content-Type": "application/json",
            "Prefer": "resolution=merge-duplicates,return=representation",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            body = json.loads(resp.read().decode("utf-8"))
            return len(body)
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Supabase upsert {table} failed ({e.code}): {err_body}") from e


def main():
    dry_run = "--dry-run" in sys.argv
    verified_rows, ts_bundle = generate_and_verify()

    if dry_run:
        print("Dry-run completed; skipped writing frontend bundle & seeding Supabase.")
        return

    write_frontend_bundle(ts_bundle)

    load_env()
    url = (os.environ.get("SUPABASE_URL") or os.environ.get("VITE_SUPABASE_URL") or "").strip()
    key = (os.environ.get("SUPABASE_SERVICE_ROLE_KEY") or os.environ.get("SUPABASE_SERVICE_KEY") or "").strip()
    assert url and key, "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment"

    t_cnt = supabase_upsert(url, key, "technical_topics", SQL_TOPICS)
    print(f"Upserted {t_cnt} technical_topics rows for SQL_PRACTICE.")

    p_cnt = 0
    for start in range(0, len(verified_rows), 20):
        chunk = verified_rows[start:start + 20]
        p_cnt += supabase_upsert(url, key, "technical_problems", chunk)
    print(f"Upserted {p_cnt} technical_problems rows for SQL_PRACTICE.")


if __name__ == "__main__":
    main()
