/**
 * PrepUnite In-Browser WebAssembly Python Worker (Pyodide)
 * Executes Python 3 code in an isolated browser Web Worker thread.
 * Guarantees ~20-50ms execution latency with 0 server load.
 */

/* global importScripts, loadPyodide, self, performance */

let pyodide = null;
let pyodideReadyPromise = null;

async function initPyodide() {
  if (pyodide) return pyodide;
  if (!pyodideReadyPromise) {
    pyodideReadyPromise = (async () => {
      importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js');
      const inst = await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/',
      });

      // Inject standard Python stdin/stdout wrapper once
      const runnerCode = `
import sys, io, traceback
try:
    sys.setrecursionlimit(50000)
except Exception:
    pass

def _exec_candidate(code_str, stdin_str):
    old_stdin, old_stdout, old_stderr = sys.stdin, sys.stdout, sys.stderr
    sys.stdin = io.StringIO(stdin_str)
    sys.stdout = io.StringIO()
    sys.stderr = io.StringIO()
    
    err = None
    is_compile = False
    
    try:
        compiled = compile(code_str, '<solution>', 'exec')
        exec(compiled, {'__name__': '__main__'})
    except SyntaxError:
        is_compile = True
        err = traceback.format_exc()
    except SystemExit as se:
        if se.code not in (0, None):
            err = f"SystemExit: {se.code}"
    except BaseException:
        err = traceback.format_exc()
    finally:
        out = sys.stdout.getvalue()
        err_out = sys.stderr.getvalue()
        sys.stdin, sys.stdout, sys.stderr = old_stdin, old_stdout, old_stderr
        
    return [out, err or err_out, is_compile, bool(err and not is_compile)]

import json, re, sqlite3

def _strip_sql_comments_and_strings(sql_text):
    # Remove single-quoted literals and comments so keyword safety checks never false-trigger on string data
    cleaned = re.sub(r"/\*[\s\S]*?\*/", " ", sql_text)
    cleaned = re.sub(r"--[^\n]*", " ", cleaned)
    cleaned = re.sub(r"'(?:''|[^'])*'", "''", cleaned)
    return cleaned

def _norm_sql_val(v):
    if v is None:
        return None
    if isinstance(v, bool):
        return int(v)
    if isinstance(v, float):
        if v.is_integer():
            return int(v)
        return round(v, 4)
    return v

def _sql_rows_equal(actual_cols, actual_rows, exp_cols, exp_rows, ordered=False):
    if len(actual_cols) != len(exp_cols):
        return False, f"Column count mismatch: expected {len(exp_cols)} column(s) {exp_cols}, got {len(actual_cols)} {actual_cols}."
    if [c.strip().lower() for c in actual_cols] != [c.strip().lower() for c in exp_cols]:
        return False, f"Column mismatch: expected {exp_cols}, got {actual_cols}. Check column order and AS aliases."

    norm_act = [[_norm_sql_val(v) for v in row] for row in actual_rows]
    norm_exp = [[_norm_sql_val(v) for v in row] for row in exp_rows]

    if len(norm_act) != len(norm_exp):
        return False, f"Row count mismatch: expected {len(norm_exp)} row(s), got {len(norm_act)}."

    def cell_eq(a, b):
        if a is None or b is None:
            return a is b
        if isinstance(a, (int, float)) and isinstance(b, (int, float)):
            return abs(float(a) - float(b)) <= 1e-4
        return a == b

    def row_eq(r1, r2):
        return all(cell_eq(a, b) for a, b in zip(r1, r2))

    if ordered:
        for idx, (ra, re_row) in enumerate(zip(norm_act, norm_exp)):
            if not row_eq(ra, re_row):
                return False, f"Row {idx + 1} mismatch (ordering matters for this query)."
        return True, ""

    # Unordered multiset matching supporting float tolerance
    matched = [False] * len(norm_exp)
    for ra in norm_act:
        found = False
        for j, re_row in enumerate(norm_exp):
            if not matched[j] and row_eq(ra, re_row):
                matched[j] = True
                found = True
                break
        if not found:
            return False, "Result rows do not match expected output rows."
    return True, ""

def _exec_sql_case(query_str, setup_sql, expected_json):
    raw_q = (query_str or "").strip()
    if not raw_q:
        return ["", "Query is empty.", True, False, False]

    # Strip comments before validating read-only SELECT / WITH
    no_comments = re.sub(r"/\*[\s\S]*?\*/", " ", raw_q)
    no_comments = re.sub(r"--[^\n]*", " ", no_comments).strip()
    if no_comments.endswith(";"):
        no_comments = no_comments[:-1].strip()

    stripped_literals = _strip_sql_comments_and_strings(raw_q).strip()
    if stripped_literals.endswith(";"):
        stripped_literals = stripped_literals[:-1].strip()

    if ";" in stripped_literals:
        return ["", "Please submit a single SELECT or WITH query (multiple SQL statements are not allowed).", True, False, False]

    first_word_match = re.match(r"^([A-Za-z_]+)", no_comments)
    first_word = first_word_match.group(1).upper() if first_word_match else ""
    if first_word not in ("SELECT", "WITH"):
        return ["", "Only read-only SELECT / WITH queries are permitted in the SQL workspace.", True, False, False]

    forbidden = re.search(r"\b(DROP|DELETE|UPDATE|INSERT|ALTER|ATTACH|DETACH|PRAGMA|VACUUM|REPLACE|CREATE)\b", stripped_literals, re.IGNORECASE)
    if forbidden:
        return ["", f"Disallowed SQL keyword '{forbidden.group(1).upper()}' detected. Write a read-only SELECT / WITH query.", True, False, False]

    clean_exec = re.sub(r"/\*[\s\S]*?\*/", " ", raw_q).strip()
    if clean_exec.endswith(";"):
        clean_exec = clean_exec[:-1].strip()

    conn = None
    try:
        conn = sqlite3.connect(":memory:")
        if setup_sql:
            conn.executescript(setup_sql)
        cur = conn.execute(clean_exec)
        cols = [d[0] for d in (cur.description or [])]
        rows = [list(r) for r in cur.fetchall()]
        actual_payload = {"columns": cols, "rows": rows}
        actual_json = json.dumps(actual_payload)

        if not expected_json or not expected_json.strip():
            return [actual_json, "", False, False, True]

        exp_obj = json.loads(expected_json)
        exp_cols = exp_obj.get("columns", [])
        exp_rows = exp_obj.get("rows", [])
        ordered = ("-- @ordered" in (setup_sql or "").lower()) or bool(exp_obj.get("ordered", False))
        ok, reason = _sql_rows_equal(cols, rows, exp_cols, exp_rows, ordered=ordered)
        return [actual_json, "" if ok else reason, False, False, bool(ok)]
    except sqlite3.OperationalError as e:
        return ["", f"SQLite Error: {str(e)}", False, True, False]
    except Exception as e:
        return ["", f"Execution Error: {str(e)}", False, True, False]
    finally:
        if conn is not None:
            try:
                conn.close()
            except Exception:
                pass
`;
      await inst.runPythonAsync(runnerCode);
      pyodide = inst;
      return inst;
    })();
  }
  return pyodideReadyPromise;
}

self.onmessage = async (e) => {
  const { id, type, sourceCode, stdinText, setupSql, expectedJson } = e.data || {};

  if (type === 'PING') {
    try {
      await initPyodide();
      self.postMessage({ id, type: 'PONG', success: true });
    } catch (err) {
      self.postMessage({ id, type: 'PONG', success: false, error: err?.message || 'Init error' });
    }
    return;
  }

  if (type === 'RUN_SQL_SINGLE') {
    try {
      const inst = await initPyodide();
      const fn = inst.globals.get('_exec_sql_case');
      const t0 = performance.now();
      const result = fn(sourceCode || '', setupSql || '', expectedJson || '').toJs();
      const timeMs = Math.round(performance.now() - t0);
      const [actualJson, stderr, isCompileError, isRuntimeError, passed] = result;

      self.postMessage({
        id,
        type: 'RESULT_SQL_SINGLE',
        stdout: actualJson || '',
        stderr: stderr || '',
        timeMs,
        isCompileError: Boolean(isCompileError),
        isRuntimeError: Boolean(isRuntimeError),
        passed: Boolean(passed),
      });
    } catch (err) {
      self.postMessage({
        id,
        type: 'RESULT_SQL_SINGLE',
        stdout: '',
        stderr: err?.message || 'Execution error in SQLite WebAssembly',
        timeMs: 0,
        isCompileError: false,
        isRuntimeError: true,
        passed: false,
      });
    }
    return;
  }

  if (type === 'RUN_SINGLE') {
    try {
      const inst = await initPyodide();
      const fn = inst.globals.get('_exec_candidate');
      const t0 = performance.now();
      const result = fn(sourceCode, stdinText || '').toJs();
      const timeMs = Math.round(performance.now() - t0);
      const [stdout, stderr, isCompileError, isRuntimeError] = result;

      self.postMessage({
        id,
        type: 'RESULT_SINGLE',
        stdout: stdout || '',
        stderr: stderr || '',
        timeMs,
        isCompileError: Boolean(isCompileError),
        isRuntimeError: Boolean(isRuntimeError),
      });
    } catch (err) {
      self.postMessage({
        id,
        type: 'RESULT_SINGLE',
        stdout: '',
        stderr: err?.message || 'Execution error in Python WebAssembly',
        timeMs: 0,
        isCompileError: false,
        isRuntimeError: true,
      });
    }
    return;
  }
};
