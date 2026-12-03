import json
import re
from pathlib import Path

src = Path('frontend/public/pyodide-worker.js').read_text(encoding='utf-8')
m = re.search(r'import json, re, sqlite3[\s\S]*?(?=\n`;)', src)
assert m, 'Could not extract SQL runner from pyodide-worker.js'

ns = {}
exec(m.group(0), ns)
fn = ns['_exec_sql_case']

setup = (
    "CREATE TABLE emp (id INT, name TEXT, sal REAL);\n"
    "INSERT INTO emp VALUES (1, 'Alice', 90000), (2, 'Bob', NULL), (3, 'DELETE', 75000);"
)
exp_unord = json.dumps({'columns': ['name', 'sal'], 'rows': [['DELETE', 75000], ['Alice', 90000]]})

r1 = fn("SELECT name, sal FROM emp WHERE sal IS NOT NULL", setup, exp_unord)
assert r1[4] is True, f"Unordered match failed: {r1}"

r2 = fn("SELECT name, sal FROM emp WHERE name = 'DELETE' OR sal = 90000", setup, exp_unord)
assert r2[4] is True, f"String literal DELETE guard false-positive: {r2}"

r3 = fn("DROP TABLE emp", setup, exp_unord)
assert r3[2] is True and r3[4] is False, f"DDL guard failed: {r3}"

r4 = fn("SELECT name, sal FROM emp; DROP TABLE emp;", setup, exp_unord)
assert r4[2] is True and r4[4] is False, f"Multi-stmt guard failed: {r4}"

r5 = fn("SELECT name AS employee, sal FROM emp WHERE sal IS NOT NULL", setup, exp_unord)
assert r5[4] is False and 'Column mismatch' in r5[1], f"Alias mismatch failed: {r5}"

setup_ord = '-- @ordered\n' + setup
exp_ord = json.dumps({'columns': ['name', 'sal'], 'rows': [['Alice', 90000], ['DELETE', 75000]], 'ordered': True})

r6 = fn("SELECT name, sal FROM emp WHERE sal IS NOT NULL ORDER BY sal ASC", setup_ord, exp_ord)
assert r6[4] is False and 'ordering matters' in r6[1], f"Ordered mismatch check failed: {r6}"

r7 = fn("SELECT name, sal FROM emp WHERE sal IS NOT NULL ORDER BY sal DESC", setup_ord, exp_ord)
assert r7[4] is True, f"Ordered pass failed: {r7}"

print("ALL 7 SQLITE RUNNER UNIT ASSERTIONS PASSED!")
