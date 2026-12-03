import React, { useState } from 'react';
import { Code2, Database, Table2 } from 'lucide-react';
import { parseSqlSetupTables, parseSqlTableResult } from '@/utils/sqlCaseUtils';

interface SqlResultTableProps {
  raw?: string | null;
  emptyText?: string;
  accent?: 'emerald' | 'rose' | 'neutral';
  darkSurface?: boolean;
}

export function SqlResultTable({
  raw,
  emptyText = 'No rows returned.',
  accent = 'neutral',
  darkSurface = false,
}: SqlResultTableProps) {
  const parsed = parseSqlTableResult(raw);

  if (!parsed) {
    return (
      <pre
        className={`p-2.5 rounded-lg border whitespace-pre-wrap text-xs font-mono overflow-x-auto ${
          darkSurface
            ? 'bg-[#0d1117] border-[#21262d] text-gray-200'
            : 'bg-white dark:bg-[#0d1117] border-gray-200 dark:border-[#21262d] text-gray-800 dark:text-gray-200'
        }`}
      >
        {raw || emptyText}
      </pre>
    );
  }

  const borderCls =
    accent === 'emerald'
      ? 'border-emerald-500/35'
      : accent === 'rose'
      ? 'border-rose-500/35'
      : darkSurface
      ? 'border-[#30363d]'
      : 'border-gray-200 dark:border-[#2d3036]';

  const headerBgCls = darkSurface
    ? 'bg-[#161b22] text-gray-300 border-[#30363d]'
    : 'bg-gray-100 dark:bg-[#161b22] text-gray-700 dark:text-gray-300 border-gray-200 dark:border-[#2d3036]';

  const cellTextCls =
    accent === 'emerald'
      ? darkSurface
        ? 'text-emerald-300'
        : 'text-emerald-700 dark:text-emerald-300'
      : accent === 'rose'
      ? darkSurface
        ? 'text-rose-300'
        : 'text-rose-700 dark:text-rose-300'
      : darkSurface
      ? 'text-gray-200'
      : 'text-gray-800 dark:text-gray-200';

  return (
    <div className={`rounded-lg border ${borderCls} overflow-hidden`}>
      <div className="overflow-x-auto max-h-56 custom-scrollbar">
        <table className="w-full text-left border-collapse text-xs font-mono">
          <thead>
            <tr className={`border-b ${headerBgCls}`}>
              {parsed.columns.map((col, idx) => (
                <th key={idx} className="px-3 py-1.5 font-bold whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody
            className={
              darkSurface
                ? 'bg-[#0d1117] divide-y divide-[#21262d]'
                : 'bg-white dark:bg-[#0d1117] divide-y divide-gray-100 dark:divide-[#21262d]'
            }
          >
            {parsed.rows.length === 0 ? (
              <tr>
                <td
                  colSpan={Math.max(1, parsed.columns.length)}
                  className="px-3 py-2 text-center italic text-gray-500"
                >
                  0 rows returned
                </td>
              </tr>
            ) : (
              parsed.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                  {row.map((val, cIdx) => (
                    <td key={cIdx} className={`px-3 py-1.5 whitespace-nowrap ${cellTextCls}`}>
                      {val === null ? (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-500/15 text-gray-400 italic">
                          NULL
                        </span>
                      ) : (
                        String(val)
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div
        className={`px-3 py-1 text-[10px] font-mono flex items-center justify-between border-t ${
          darkSurface
            ? 'bg-[#161b22] border-[#21262d] text-[#8b949e]'
            : 'bg-gray-50 dark:bg-[#14161a] border-gray-100 dark:border-[#21262d] text-gray-500'
        }`}
      >
        <span>
          {parsed.rows.length} row{parsed.rows.length === 1 ? '' : 's'} × {parsed.columns.length} column
          {parsed.columns.length === 1 ? '' : 's'}
        </span>
        {parsed.ordered && <span className="text-amber-500 font-bold">Order Sensitive</span>}
      </div>
    </div>
  );
}

interface SqlSetupTablesViewProps {
  setupSql?: string | null;
  darkSurface?: boolean;
}

export function SqlSetupTablesView({ setupSql, darkSurface = false }: SqlSetupTablesViewProps) {
  const [showRawSql, setShowRawSql] = useState(false);
  const tables = parseSqlSetupTables(setupSql);

  if (tables.length === 0) {
    return (
      <pre
        className={`p-2.5 rounded-lg border whitespace-pre-wrap text-xs font-mono overflow-x-auto ${
          darkSurface
            ? 'bg-[#0d1117] border-[#21262d] text-gray-200'
            : 'bg-white dark:bg-[#0d1117] border-gray-200 dark:border-[#21262d] text-gray-800 dark:text-gray-200'
        }`}
      >
        {setupSql || '<No schema defined>'}
      </pre>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
          <Database className="w-3.5 h-3.5 text-[#FD4A32]" />
          <span>Input Database Tables ({tables.length})</span>
        </span>
        <button
          type="button"
          onClick={() => setShowRawSql(prev => !prev)}
          className="inline-flex items-center gap-1 text-[11px] font-sans font-semibold text-sky-500 hover:text-sky-400 cursor-pointer"
        >
          <Code2 className="w-3 h-3" />
          <span>{showRawSql ? 'Show Tables' : 'View Setup SQL'}</span>
        </button>
      </div>

      {showRawSql ? (
        <pre
          className={`p-2.5 rounded-lg border whitespace-pre-wrap text-[11px] font-mono overflow-x-auto max-h-60 custom-scrollbar ${
            darkSurface
              ? 'bg-[#0d1117] border-[#21262d] text-gray-200'
              : 'bg-white dark:bg-[#0d1117] border-gray-200 dark:border-[#21262d] text-gray-800 dark:text-gray-200'
          }`}
        >
          {setupSql}
        </pre>
      ) : (
        <div className="space-y-2.5">
          {tables.map((tbl, tIdx) => (
            <div
              key={tIdx}
              className={`rounded-lg border overflow-hidden ${
                darkSurface
                  ? 'border-[#30363d] bg-[#0d1117]'
                  : 'border-gray-200 dark:border-[#2d3036] bg-white dark:bg-[#0d1117]'
              }`}
            >
              <div
                className={`px-3 py-1.5 text-[11px] font-mono font-bold flex items-center justify-between border-b ${
                  darkSurface
                    ? 'bg-[#161b22] border-[#30363d] text-white'
                    : 'bg-gray-100 dark:bg-[#161b22] border-gray-200 dark:border-[#2d3036] text-gray-900 dark:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Table2 className="w-3 h-3 text-[#FD4A32]" />
                  <span>{tbl.tableName}</span>
                </span>
                <span className="text-[10px] font-normal text-gray-500">
                  {tbl.rows.length} row{tbl.rows.length === 1 ? '' : 's'}
                </span>
              </div>
              <div className="overflow-x-auto max-h-48 custom-scrollbar">
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr
                      className={`border-b ${
                        darkSurface
                          ? 'bg-[#12161c] text-gray-300 border-[#21262d]'
                          : 'bg-gray-50 dark:bg-[#12161c] text-gray-600 dark:text-gray-300 border-gray-200 dark:border-[#21262d]'
                      }`}
                    >
                      {tbl.columns.map((col, cIdx) => (
                        <th key={cIdx} className="px-3 py-1 font-bold whitespace-nowrap">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody
                    className={
                      darkSurface
                        ? 'divide-y divide-[#21262d]'
                        : 'divide-y divide-gray-100 dark:divide-[#21262d]'
                    }
                  >
                    {tbl.rows.length === 0 ? (
                      <tr>
                        <td
                          colSpan={Math.max(1, tbl.columns.length)}
                          className="px-3 py-1.5 text-center italic text-gray-500"
                        >
                          Empty table
                        </td>
                      </tr>
                    ) : (
                      tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((val, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3 py-1 whitespace-nowrap ${
                                darkSurface ? 'text-gray-200' : 'text-gray-800 dark:text-gray-200'
                              }`}
                            >
                              {val === null ? (
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-500/15 text-gray-400 italic">
                                  NULL
                                </span>
                              ) : (
                                String(val)
                              )}
                            </td>
                          ))}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
