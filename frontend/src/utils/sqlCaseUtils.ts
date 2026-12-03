export interface SqlTableData {
  columns: string[];
  rows: (string | number | boolean | null)[][];
  ordered?: boolean;
}

export interface SqlNamedTable extends SqlTableData {
  tableName: string;
}

/**
 * Parses a JSON-serialized SQL query result `{ columns, rows }` into structured data.
 */
export function parseSqlTableResult(raw?: string | null): SqlTableData | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('{')) return null;
  try {
    const parsed = JSON.parse(trimmed);
    if (parsed && Array.isArray(parsed.columns) && Array.isArray(parsed.rows)) {
      return {
        columns: parsed.columns.map((c: any) => String(c)),
        rows: parsed.rows,
        ordered: Boolean(parsed.ordered),
      };
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Splits comma-separated SQL expressions while respecting single-quoted string literals and nested parentheses.
 */
function splitSqlTuple(inner: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let inQuote = false;
  let depth = 0;

  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (inQuote) {
      cur += ch;
      if (ch === "'") {
        if (inner[i + 1] === "'") {
          cur += "'";
          i++;
        } else {
          inQuote = false;
        }
      }
      continue;
    }
    if (ch === "'") {
      inQuote = true;
      cur += ch;
      continue;
    }
    if (ch === '(') {
      depth++;
      cur += ch;
      continue;
    }
    if (ch === ')') {
      depth = Math.max(0, depth - 1);
      cur += ch;
      continue;
    }
    if (ch === ',' && depth === 0) {
      parts.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.trim().length > 0) {
    parts.push(cur.trim());
  }
  return parts;
}

function parseSqlLiteral(token: string): string | number | null {
  const t = token.trim();
  if (/^null$/i.test(t)) return null;
  if (t.startsWith("'") && t.endsWith("'") && t.length >= 2) {
    return t.slice(1, -1).replace(/''/g, "'");
  }
  if (/^-?\d+(\.\d+)?$/.test(t)) {
    return Number(t);
  }
  return t;
}

/**
 * Parses tuple groups `(a, b), (c, d)` from an INSERT VALUES clause.
 */
function parseInsertTuples(valuesClause: string): (string | number | null)[][] {
  const rows: (string | number | null)[][] = [];
  let i = 0;
  const n = valuesClause.length;

  while (i < n) {
    if (valuesClause[i] !== '(') {
      i++;
      continue;
    }
    let inQuote = false;
    let depth = 0;
    const start = i + 1;
    i++;
    while (i < n) {
      const ch = valuesClause[i];
      if (inQuote) {
        if (ch === "'") {
          if (valuesClause[i + 1] === "'") {
            i += 2;
            continue;
          }
          inQuote = false;
        }
        i++;
        continue;
      }
      if (ch === "'") {
        inQuote = true;
        i++;
        continue;
      }
      if (ch === '(') depth++;
      else if (ch === ')') {
        if (depth === 0) {
          const inner = valuesClause.slice(start, i);
          rows.push(splitSqlTuple(inner).map(parseSqlLiteral));
          i++;
          break;
        }
        depth--;
      }
      i++;
    }
  }
  return rows;
}

/**
 * Splits a SQL script into top-level semicolon statements (ignoring semicolons inside quotes).
 */
function splitSqlStatements(script: string): string[] {
  const statements: string[] = [];
  let cur = '';
  let inQuote = false;

  for (let i = 0; i < script.length; i++) {
    const ch = script[i];
    if (inQuote) {
      cur += ch;
      if (ch === "'") {
        if (script[i + 1] === "'") {
          cur += "'";
          i++;
        } else {
          inQuote = false;
        }
      }
      continue;
    }
    if (ch === "'") {
      inQuote = true;
      cur += ch;
      continue;
    }
    if (ch === ';') {
      if (cur.trim()) statements.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) statements.push(cur.trim());
  return statements;
}

/**
 * Extracts table schemas and sample rows from setup DDL + INSERT statements for display.
 */
export function parseSqlSetupTables(setupSql?: string | null): SqlNamedTable[] {
  if (!setupSql || typeof setupSql !== 'string') return [];

  const noComments = setupSql
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/--[^\n]*/g, '');

  const tableMap = new Map<string, SqlNamedTable>();
  const statements = splitSqlStatements(noComments);

  for (const stmt of statements) {
    const createMatch = stmt.match(
      /^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?["`[]?([A-Za-z0-9_]+)["`\]]?\s*\(([\s\S]+)\)$/i
    );
    if (createMatch) {
      const tableName = createMatch[1];
      const colsRaw = splitSqlTuple(createMatch[2]);
      const cols: string[] = [];
      for (const colDef of colsRaw) {
        if (/^(PRIMARY\s+KEY|FOREIGN\s+KEY|UNIQUE|CHECK|CONSTRAINT)\b/i.test(colDef)) {
          continue;
        }
        const colNameMatch = colDef.match(/^["`[]?([A-Za-z0-9_]+)["`\]]?/);
        if (colNameMatch) cols.push(colNameMatch[1]);
      }
      tableMap.set(tableName.toLowerCase(), {
        tableName,
        columns: cols,
        rows: [],
      });
      continue;
    }

    const insertMatch = stmt.match(
      /^INSERT\s+(?:OR\s+\w+\s+)?INTO\s+["`[]?([A-Za-z0-9_]+)["`\]]?(?:\s*\(([^)]+)\))?\s*VALUES\s*([\s\S]+)$/i
    );
    if (insertMatch) {
      const tableName = insertMatch[1];
      const key = tableName.toLowerCase();
      const explicitCols = insertMatch[2]
        ? insertMatch[2].split(',').map(c => c.trim().replace(/^["`[]|["`\]]$/g, ''))
        : null;
      const newRows = parseInsertTuples(insertMatch[3]);
      let tbl = tableMap.get(key);
      if (!tbl) {
        tbl = {
          tableName,
          columns: explicitCols || (newRows[0] ? newRows[0].map((_, idx) => `col_${idx + 1}`) : []),
          rows: [],
        };
        tableMap.set(key, tbl);
      }

      if (explicitCols && tbl.columns.length > 0 && explicitCols.length < tbl.columns.length) {
        for (const r of newRows) {
          const fullRow = new Array(tbl.columns.length).fill(null);
          explicitCols.forEach((colName, cIdx) => {
            const targetIdx = tbl!.columns.findIndex(c => c.toLowerCase() === colName.toLowerCase());
            if (targetIdx >= 0 && cIdx < r.length) {
              fullRow[targetIdx] = r[cIdx];
            }
          });
          tbl.rows.push(fullRow);
        }
      } else {
        tbl.rows.push(...newRows);
      }
    }
  }

  return Array.from(tableMap.values());
}
