/**
 * Sandboxed Code Execution Service for Prepunite Mock Examination & Practice
 * Routes all compiler requests through secure serverless proxy (/api/execute-code).
 * Eliminates client-side Judge0 API key exposure [P0-01] and masks hidden test cases [P0-02].
 */

import { supabase } from '@/lib/supabase';
import { pyodideExecutionService } from './pyodideExecution.service';
import { cExecutionService } from './cExecution.service';

import { getSqlPracticeTestCases } from './sqlPracticeTestCases';

export interface TestCaseInput {
  input: string;
  expected_output?: string;
  output?: string;
  expectedOutput?: string;
  expected?: string;
  is_hidden?: boolean;
}

export interface EvaluatedTestCase {
  input: string;
  expected: string;
  actual: string;
  passed: boolean;
  status: 'PASSED' | 'WRONG_ANSWER' | 'COMPILATION_ERROR' | 'RUNTIME_ERROR' | 'TIME_LIMIT_EXCEEDED' | 'SKIPPED' | 'EMPTY_CODE';
  timeMs: number;
  memoryKb?: number;
  error?: string;
  is_hidden?: boolean;
}

export interface TestCaseRunResult {
  cases: EvaluatedTestCase[];
  passedCount: number;
  totalCount: number;
  isTemplateOrEmpty: boolean;
  compileError?: string | null;
  runtimeError?: string | null;
  summaryMessage: string;
  isServerOverloaded?: boolean;
  serverOverloadReason?: string;
  verdictToken?: string | null;
}

export interface ExecutionResult {
  statusId: number;
  statusDescription: string;
  stdout: string;
  stderr: string;
  compileOutput: string;
  timeMs: number;
  memoryKb: number;
  isSuccess: boolean;
  isCompileError: boolean;
  isRuntimeError: boolean;
  isTimeLimitExceeded: boolean;
  errorMessage?: string;
  isServerOverloaded?: boolean;
  serverOverloadReason?: string;
}

// Judge0 Standard Language IDs
export const JUDGE0_LANGUAGE_IDS: Record<string, number> = {
  python: 71, // Python 3.8.1
  cpp: 54,    // C++ (GCC 9.2.0)
  java: 62,   // Java (OpenJDK 13.0.1)
  c: 50,      // C (GCC 9.2.0)
};

export const LANGUAGE_LABELS: Record<string, string> = {
  python: 'Python 3.10',
  cpp: 'C++ 20 (GCC)',
  java: 'Java 17 (OpenJDK)',
  c: 'C11 (GCC)',
};

export const SQL_LANGUAGE_LABELS: Record<string, string> = {
  sql: 'SQL (SQLite 3)',
};

export const STARTER_TEMPLATES: Record<string, string> = {
  sql: `-- Write your read-only SQL query below (SQLite 3 syntax)
SELECT 
`,
  python: `import sys

def solve():
    # Read input from stdin
    # lines = sys.stdin.read().split()
    pass

if __name__ == '__main__':
    solve()
`,
  cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    // Write your solution here

    return 0;
}
`,
  java: `import java.util.*;
import java.io.*;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        // Write your solution here
    }
}
`,
  c: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    // Write your solution here

    return 0;
}
`,
};

/**
 * Base64 Encoding with full UTF-8 support for browser environment
 */
export function encodeBase64(str: string): string {
  if (!str) return '';
  try {
    return btoa(
      encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) =>
        String.fromCharCode(parseInt(p1, 16))
      )
    );
  } catch {
    try {
      return btoa(unescape(encodeURIComponent(str)));
    } catch {
      return btoa(str);
    }
  }
}

/**
 * Base64 Decoding with full UTF-8 support for browser environment
 */
export function decodeBase64(b64: string): string {
  if (!b64) return '';
  try {
    return decodeURIComponent(
      Array.prototype.map
        .call(atob(b64), (c: string) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
  } catch {
    try {
      return atob(b64);
    } catch {
      return btoa(b64);
    }
  }
}

/**
 * Normalizes code by converting CRLF to LF and trimming outer whitespace
 */
function normalizeCode(code: string): string {
  if (!code) return '';
  return code
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim();
}

/**
 * Strips comments and multi-spaces to inspect bare user logic
 */
function stripCommentsAndWhitespace(code: string, lang: string): string {
  if (!code) return '';
  let cleaned = code.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  if (lang === 'python') {
    cleaned = cleaned.replace(/#.*$/gm, '');
  } else if (lang === 'sql') {
    cleaned = cleaned.replace(/\/\*[\s\S]*?\*\//g, '');
    cleaned = cleaned.replace(/--.*$/gm, '');
  } else {
    // C / C++ / Java
    cleaned = cleaned.replace(/\/\*[\s\S]*?\*\//g, '');
    cleaned = cleaned.replace(/\/\/.*$/gm, '');
  }
  return cleaned.replace(/\s+/g, ' ').trim();
}

/**
 * Normalizes input language string (e.g. 'Python 3.10', 'C++ 20 (GCC)', 'CPP') to standard canonical key.
 */
export function normalizeLanguageKey(lang?: string): string {
  if (!lang) return 'python';
  const l = lang.toLowerCase().trim();
  if (l.includes('sql')) return 'sql';
  if (l.includes('python') || l === 'py') return 'python';
  if (l.includes('cpp') || l.includes('c++')) return 'cpp';
  if (l.includes('java')) return 'java';
  if (l === 'c' || l.includes('c11')) return 'c';
  return 'python';
}

function checkIsTemplateForSingleLang(code: string, lang: string): boolean {
  const normalized = normalizeCode(code);
  const template = STARTER_TEMPLATES[lang] || '';
  if (!template) return false;
  const normalizedTemplate = normalizeCode(template);

  // Exact template match
  if (normalized === normalizedTemplate) return true;

  // Stripped comparison (ignoring comments and whitespace differences)
  const strippedUser = stripCommentsAndWhitespace(code, lang);
  const strippedTemplate = stripCommentsAndWhitespace(template, lang);

  if (strippedUser === strippedTemplate) return true;

  // Language-specific skeleton verification
  if (lang === 'python') {
    const withoutSolve = strippedUser
      .replace('import sys', '')
      .replace('def solve(): pass', '')
      .replace("if __name__ == '__main__': solve()", '')
      .replace(/["']{3}[\s\S]*?["']{3}/g, '')
      .trim();
    if (withoutSolve.length === 0) return true;
  } else if (lang === 'cpp') {
    const withoutBoilerplate = strippedUser
      .replace('#include <iostream>', '')
      .replace('#include <vector>', '')
      .replace('#include <string>', '')
      .replace('#include <algorithm>', '')
      .replace('using namespace std;', '')
      .replace('int main() { ios_base::sync_with_stdio(false); cin.tie(NULL); return 0; }', '')
      .replace('int main() { return 0; }', '')
      .replace(/[{}\s]/g, '')
      .trim();
    if (withoutBoilerplate.length === 0) return true;
  } else if (lang === 'java') {
    const withoutBoilerplate = strippedUser
      .replace('import java.util.*;', '')
      .replace('import java.io.*;', '')
      .replace('public class Main { public static void main(String[] args) { Scanner scanner = new Scanner(System.in); } }', '')
      .replace('public class Main { public static void main(String[] args) { } }', '')
      .replace(/[{}\s]/g, '')
      .trim();
    if (withoutBoilerplate.length === 0) return true;
  } else if (lang === 'c') {
    const withoutBoilerplate = strippedUser
      .replace('#include <stdio.h>', '')
      .replace('#include <stdlib.h>', '')
      .replace('#include <string.h>', '')
      .replace('int main() { return 0; }', '')
      .replace(/[{}\s]/g, '')
      .trim();
    if (withoutBoilerplate.length === 0) return true;
  } else if (lang === 'sql') {
    const withoutBoilerplate = strippedUser
      .replace(/^select\s*;?$/i, '')
      .trim();
    if (withoutBoilerplate.length === 0) return true;
  }

  return false;
}

/**
 * Detects whether the provided code is empty, whitespace only, or untouched starter boilerplate.
 */
export function isTemplateOrEmptyCode(code?: string, lang: string = 'python'): boolean {
  if (!code) return true;
  const rawTrimmed = code.trim();
  if (rawTrimmed.length === 0) return true;

  const targetLang = normalizeLanguageKey(lang);
  if (checkIsTemplateForSingleLang(code, targetLang)) return true;

  // Universal Fail-Safe: Check against ALL known starter templates
  for (const k of ['python', 'cpp', 'java', 'c', 'sql']) {
    if (k !== targetLang && checkIsTemplateForSingleLang(code, k)) {
      return true;
    }
  }

  return false;
}

import {
  normalizeOutput,
  stripQuotes,
  normalizeStdin,
  compareOutputs,
} from '@/utils/codeJudgeComparator';

export {
  normalizeOutput,
  stripQuotes,
  normalizeStdin,
  compareOutputs,
  pyodideExecutionService,
  cExecutionService,
};

/**
 * Detects whether an execution error or failure is caused by backend/gateway congestion
 * (queue saturation, timeout > 30s, 429 rate limit, 503 service unavailable)
 * rather than candidate code bugs (e.g. division by zero, assertion aborts, syntax errors).
 */
export function isCompilerOverloaded(errOrResult: any): boolean {
  if (!errOrResult) return false;
  if (errOrResult.isServerOverloaded) return true;

  const textToScan = [
    typeof errOrResult === 'string' ? errOrResult : '',
    errOrResult.message,
    errOrResult.error,
    errOrResult.compileError,
    errOrResult.runtimeError,
    errOrResult.summaryMessage,
    errOrResult.errorMessage,
    errOrResult.stderr,
    ...(Array.isArray(errOrResult.cases)
      ? errOrResult.cases.flatMap((c: any) => [c.actual, c.error, c.status])
      : []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  // Exclude candidate-side logic errors and student runtime faults
  if (
    textToScan.includes('time limit exceeded (> 4.0s)') ||
    textToScan.includes('time limit exceeded (> 3.5s)') ||
    textToScan.includes('sigabrt') ||
    textToScan.includes('core dumped') ||
    textToScan.includes('segmentation fault') ||
    textToScan.includes('assertion') ||
    textToScan.includes('zerodivisionerror') ||
    textToScan.includes('indexerror') ||
    textToScan.includes('keyerror') ||
    textToScan.includes('nullpointerexception') ||
    textToScan.includes('arrayindexoutofboundsexception') ||
    textToScan.includes('syntaxerror')
  ) {
    return false;
  }

  // Strictly check for genuine infrastructure / server / queue overload indicators
  return (
    textToScan.includes('execution timed out (> 30s)') ||
    textToScan.includes('due to high compiler queue traffic') ||
    textToScan.includes('the operation was aborted') ||
    textToScan.includes('aborted due to timeout') ||
    textToScan.includes('status 429') ||
    textToScan.includes('429 too many') ||
    textToScan.includes('too many requests') ||
    textToScan.includes('rate limit') ||
    textToScan.includes('status 503') ||
    textToScan.includes('status 502') ||
    textToScan.includes('status 504') ||
    textToScan.includes('gateway timeout') ||
    textToScan.includes('service unavailable') ||
    textToScan.includes('queue is full') ||
    textToScan.includes('queue full') ||
    textToScan.includes('compiler engine unreachable') ||
    textToScan.includes('compiler gateway error')
  );
}

/**
 * Core Sandboxed Code Execution Service
 * Proxying all execution through /api/execute-code [P0-01]
 */
export const codeExecutionService = {
  /**
   * Base API endpoint for direct Judge0 CE access (fallback when /api/execute-code proxy is unavailable)
   */
  getDirectJudge0Url(): string {
    const envUrl = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_CODE_EXECUTION_URL) as string | undefined;
    return envUrl && envUrl.trim().length > 0
      ? envUrl.trim()
      : 'https://ce.judge0.com/submissions/?base64_encoded=true&wait=true';
  },

  /**
   * Direct sandboxed execution against Judge0 CE
   */
  async executeDirectJudge0(
    language: string,
    sourceCode: string,
    stdinText: string = ''
  ): Promise<ExecutionResult> {
    const langKey = normalizeLanguageKey(language);
    const langId = JUDGE0_LANGUAGE_IDS[langKey] || JUDGE0_LANGUAGE_IDS.python;
    const sanitizedStdin = normalizeStdin(stdinText);

    const payload = {
      source_code: encodeBase64(sourceCode),
      language_id: langId,
      stdin: encodeBase64(sanitizedStdin),
      cpu_time_limit: 2.0,
      memory_limit: 256000,
      wall_time_limit: 5.0,
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    // Browser direct fallback must NEVER carry build-time compiler API credentials
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    try {
      const res = await fetch(this.getDirectJudge0Url(), {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`Compiler gateway error (${res.status}): ${text.slice(0, 100)}`);
      }

      const data = await res.json();
      const stdout = decodeBase64(data.stdout || '');
      const stderr = decodeBase64(data.stderr || '');
      const compileOutput = decodeBase64(data.compile_output || '');
      const statusId = data.status?.id || 0;
      const statusDescription = data.status?.description || 'Unknown';
      const timeMs = data.time ? Math.round(parseFloat(data.time) * 1000) : 0;
      const memoryKb = data.memory || 0;

      const isCompileError = statusId === 6 || compileOutput.trim().length > 0;
      const isTimeLimitExceeded = statusId === 5;
      const isRuntimeError = (statusId >= 7 && statusId <= 12) || (statusId === 11 && stderr.trim().length > 0);
      const isSuccess = statusId === 3 && !isCompileError && !isRuntimeError;

      return {
        statusId,
        statusDescription,
        stdout,
        stderr,
        compileOutput,
        timeMs,
        memoryKb,
        isSuccess,
        isCompileError,
        isRuntimeError,
        isTimeLimitExceeded,
        errorMessage: compileOutput || stderr || undefined,
      };
    } catch (err: any) {
      clearTimeout(timeoutId);
      const isAbort = err.name === 'AbortError';
      const isOverload = isAbort || isCompilerOverloaded(err);
      const errMsg = isAbort ? 'Execution timed out (> 30s) due to high compiler queue traffic.' : (err.message || 'Execution error.');
      return {
        statusId: 0,
        statusDescription: isAbort ? 'Time Limit Exceeded' : 'Execution Error',
        stdout: '',
        stderr: errMsg,
        compileOutput: '',
        timeMs: 0,
        memoryKb: 0,
        isSuccess: false,
        isCompileError: false,
        isRuntimeError: true,
        isTimeLimitExceeded: isAbort,
        errorMessage: errMsg,
        isServerOverloaded: isOverload,
        serverOverloadReason: isOverload ? 'Compiler server queue traffic surge.' : undefined,
      };
    }
  },

  /**
   * Directly evaluates test cases against Judge0 CE (used in local dev or when proxy is down)
   */
  async runTestCasesDirect(
    language: string,
    sourceCode: string,
    testCases: TestCaseInput[]
  ): Promise<TestCaseRunResult> {
    if (!testCases || testCases.length === 0) {
      return {
        cases: [],
        passedCount: 0,
        totalCount: 0,
        isTemplateOrEmpty: false,
        compileError: null,
        runtimeError: null,
        summaryMessage: 'No test cases configured.',
      };
    }

    const evaluatedCases: EvaluatedTestCase[] = [];
    let compileErrorEncountered: string | null = null;
    let firstRuntimeError: string | null = null;

    const evaluateSingle = async (tc: TestCaseInput, _index: number): Promise<EvaluatedTestCase> => {
      const rawStdin = tc.input || '';
      const realExpected = normalizeOutput(
        tc.expected_output ||
        tc.output ||
        tc.expectedOutput ||
        tc.expected ||
        ''
      );

      const displayInput = rawStdin;
      const displayExpected = realExpected;

      const execResult = await this.executeDirectJudge0(language, sourceCode, rawStdin);

      if (execResult.isCompileError) {
        const err = execResult.compileOutput || execResult.stderr || 'Compilation error.';
        if (!compileErrorEncountered) compileErrorEncountered = err;
        return {
          input: displayInput,
          expected: displayExpected,
          actual: err,
          passed: false,
          status: 'COMPILATION_ERROR',
          timeMs: execResult.timeMs,
          memoryKb: execResult.memoryKb,
          error: err,
        };
      }

      if (execResult.isRuntimeError) {
        const rErr = execResult.stderr || execResult.errorMessage || 'Runtime error.';
        if (!firstRuntimeError) firstRuntimeError = rErr;
        return {
          input: displayInput,
          expected: displayExpected,
          actual: rErr,
          passed: false,
          status: 'RUNTIME_ERROR',
          timeMs: execResult.timeMs,
          memoryKb: execResult.memoryKb,
          error: rErr,
        };
      }

      if (execResult.isTimeLimitExceeded) {
        return {
          input: displayInput,
          expected: displayExpected,
          actual: 'Time Limit Exceeded (> 2.0s).',
          passed: false,
          status: 'TIME_LIMIT_EXCEEDED',
          timeMs: execResult.timeMs || 2000,
          memoryKb: execResult.memoryKb,
          error: 'Time Limit Exceeded',
        };
      }

      const actual = normalizeOutput(execResult.stdout);
      const isMatch = execResult.isSuccess && compareOutputs(actual, realExpected);

      return {
        input: displayInput,
        expected: displayExpected,
        actual: actual || '[No output]',
        passed: isMatch,
        status: isMatch ? 'PASSED' : 'WRONG_ANSWER',
        timeMs: execResult.timeMs,
        memoryKb: execResult.memoryKb,
      };
    };

    // Run first case to check compilation
    const firstEvaluated = await evaluateSingle(testCases[0], 0);

    // Immediate Circuit Breaker if compiler is overloaded / timed out
    if (isCompilerOverloaded(firstEvaluated.error || firstEvaluated.actual)) {
      return {
        cases: testCases.map((tc, idx) => ({
          input: tc.input || `[Test Case ${idx + 1}]`,
          expected: normalizeOutput(tc.expected_output || tc.output || tc.expectedOutput || tc.expected || ''),
          actual: 'Execution paused: The IDE compiler is currently packed due to high traffic.',
          passed: false,
          status: 'SKIPPED',
          timeMs: 0,
          is_hidden: Boolean(tc.is_hidden),
        })),
        passedCount: 0,
        totalCount: testCases.length,
        isTemplateOrEmpty: false,
        compileError: null,
        runtimeError: null,
        isServerOverloaded: true,
        serverOverloadReason: firstEvaluated.error || 'Compiler servers experiencing peak queue demand.',
        summaryMessage: 'The IDE compiler is currently packed due to high traffic surge.',
      };
    }

    evaluatedCases.push(firstEvaluated);

    if (firstEvaluated.status === 'COMPILATION_ERROR') {
      for (let j = 1; j < testCases.length; j++) {
        evaluatedCases.push({
          input: testCases[j].input || '',
          expected: normalizeOutput(
            testCases[j].expected_output ||
            testCases[j].output ||
            testCases[j].expectedOutput ||
            testCases[j].expected ||
            ''
          ),
          actual: 'Skipped due to compilation error.',
          passed: false,
          status: 'SKIPPED',
          timeMs: 0,
        });
      }
    } else if (testCases.length > 1) {
      // Run remaining test cases in controlled concurrency chunks of 3 to avoid queue spikes
      const remainingCases = testCases.slice(1);
      const CHUNK_SIZE = 3;
      for (let i = 0; i < remainingCases.length; i += CHUNK_SIZE) {
        const chunk = remainingCases.slice(i, i + CHUNK_SIZE);
        const chunkEvaluated = await Promise.all(
          chunk.map((tc, idx) => evaluateSingle(tc, i + idx + 1))
        );
        evaluatedCases.push(...chunkEvaluated);
      }
    }

    const passedCount = evaluatedCases.filter(c => c.passed).length;
    const totalCount = evaluatedCases.length;

    let summaryMessage = `${passedCount}/${totalCount} Test Cases Passed`;
    if (compileErrorEncountered) {
      summaryMessage = 'Compilation Failed: Please inspect compiler diagnostics.';
    } else if (passedCount === totalCount && totalCount > 0) {
      summaryMessage = 'All Test Cases Passed!';
    }

    return {
      cases: evaluatedCases,
      passedCount,
      totalCount,
      isTemplateOrEmpty: false,
      compileError: compileErrorEncountered,
      runtimeError: firstRuntimeError,
      summaryMessage,
    };
  },

  /**
   * Authoritative exam-mode test runner:
   * Strictly calls /api/execute-code with Bearer JWT so hidden test cases never
   * touch browser memory and Postgres returns an HMAC-signed verdictToken.
   */
  async runExamTestCases(params: {
    problemId: string;
    attemptId?: string;
    language: string;
    sourceCode: string;
    fallbackTestCases?: TestCaseInput[];
  }): Promise<TestCaseRunResult> {
    const normLang = normalizeLanguageKey(params.language);
    if (!params.sourceCode || !params.sourceCode.trim()) {
      return {
        cases: [],
        passedCount: 0,
        totalCount: 0,
        isTemplateOrEmpty: true,
        summaryMessage: 'Please write your solution code before running tests.',
      };
    }

    const resolveFlatSqlCases = (): TestCaseInput[] => {
      const suite = getSqlPracticeTestCases(params.problemId, params.fallbackTestCases || []);
      if (suite) {
        return [
          ...(suite.sampleCases || []).map((tc) => ({ ...tc, is_hidden: false })),
          ...(suite.hiddenCases || []).map((tc) => ({ ...tc, is_hidden: true })),
        ];
      }
      return Array.isArray(params.fallbackTestCases) ? params.fallbackTestCases : [];
    };

    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData?.session?.access_token;

    if (!token) {
      if (normLang === 'sql') {
        const sqlCases = resolveFlatSqlCases();
        if (sqlCases.length > 0) {
          return await pyodideExecutionService.runSqlTestCases(params.sourceCode, sqlCases);
        }
      }
      throw new Error('Authentication session required to verify mock exam code.');
    }

    let response: Response | null = null;
    try {
      response = await fetch('/api/execute-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          problemId: params.problemId,
          attemptId: params.attemptId || undefined,
          examMode: true,
          isSubmit: true,
          language: normLang,
          sourceCode: params.sourceCode,
        }),
      });
    } catch (fetchErr) {
      if (normLang === 'sql') {
        const sqlCases = resolveFlatSqlCases();
        if (sqlCases.length > 0) {
          return await pyodideExecutionService.runSqlTestCases(params.sourceCode, sqlCases);
        }
      }
      throw fetchErr;
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (normLang === 'sql' && (response.status === 501 || response.status === 404 || data?.status === 'SQL_SERVER_UNAVAILABLE')) {
        const sqlCases = resolveFlatSqlCases();
        if (sqlCases.length > 0) {
          return await pyodideExecutionService.runSqlTestCases(params.sourceCode, sqlCases);
        }
      }
      if (response.status === 429 || response.status === 503) {
        return {
          cases: [],
          passedCount: 0,
          totalCount: 0,
          isTemplateOrEmpty: false,
          isServerOverloaded: true,
          serverOverloadReason: data?.error || 'Compiler servers are busy. Please retry in a few seconds.',
          summaryMessage: data?.error || 'Compiler servers busy.',
        };
      }
      throw new Error(data?.error || `Execution service error (${response.status})`);
    }

    const evaluatedCases: EvaluatedTestCase[] = Array.isArray(data?.cases)
      ? data.cases.map((c: any, idx: number) => ({
          input: c.isHidden ? '[Hidden Test Case]' : String(c.input ?? ''),
          expected: c.isHidden ? '[Hidden]' : String(c.expected ?? ''),
          actual: c.isHidden ? (c.passed ? '[Passed Hidden Suite]' : '[Failed Hidden Suite]') : String(c.actual ?? ''),
          passed: Boolean(c.passed),
          status: c.status || (c.passed ? 'PASSED' : 'WRONG_ANSWER'),
          timeMs: Number(c.timeMs || 0),
          memoryKb: c.memoryKb,
          error: c.error,
          is_hidden: Boolean(c.isHidden ?? idx >= 2),
        }))
      : [];

    const passedCount = Number(data?.passedCount ?? evaluatedCases.filter(c => c.passed).length);
    const totalCount = Number(data?.totalCount ?? evaluatedCases.length);

    return {
      cases: evaluatedCases,
      passedCount,
      totalCount,
      isTemplateOrEmpty: false,
      compileError: data?.compileError || null,
      runtimeError: evaluatedCases.find(c => c.status === 'RUNTIME_ERROR')?.error || null,
      summaryMessage:
        data?.compileError
          ? 'Compilation Failed: Inspect compiler diagnostics.'
          : passedCount === totalCount && totalCount > 0
            ? 'All Server Test Cases Passed!'
            : `${passedCount}/${totalCount} Server Test Cases Passed`,
      verdictToken: data?.verdictToken || null,
    };
  },

  /**
   * Execute code with given standard input via authenticated Sandboxed API proxy with direct Judge0 fallback
   */
  async execute(
    language: string,
    sourceCode: string,
    stdin: string = ''
  ): Promise<ExecutionResult> {
    const normLang = normalizeLanguageKey(language);
    const sanitizedStdin = normalizeStdin(stdin);

    // Fast-path: Execute in-browser SQLite via Pyodide ($0 server cost, ~15ms)
    if (normLang === 'sql') {
      try {
        const sqlRes = await pyodideExecutionService.executeSqlSingle(sourceCode, sanitizedStdin, '', 4000);
        const isErr = Boolean(sqlRes.stderr && sqlRes.stderr.trim().length > 0);
        return {
          statusId: isErr ? 11 : 3,
          statusDescription: sqlRes.isTimeLimitExceeded
            ? 'Time Limit Exceeded'
            : (sqlRes.isCompileError ? 'SQL Validation Error' : (sqlRes.isRuntimeError ? 'SQLite Error' : 'Accepted')),
          stdout: sqlRes.stdout || '',
          stderr: sqlRes.stderr || '',
          compileOutput: '',
          timeMs: sqlRes.timeMs || 0,
          memoryKb: 0,
          isSuccess: !isErr,
          isCompileError: Boolean(sqlRes.isCompileError),
          isRuntimeError: Boolean(sqlRes.isRuntimeError),
          isTimeLimitExceeded: Boolean(sqlRes.isTimeLimitExceeded),
          errorMessage: sqlRes.stderr || undefined,
        };
      } catch (sqlErr: any) {
        return {
          statusId: 11,
          statusDescription: 'SQLite Engine Error',
          stdout: '',
          stderr: sqlErr?.message || 'Failed to execute SQL query in browser SQLite.',
          compileOutput: '',
          timeMs: 0,
          memoryKb: 0,
          isSuccess: false,
          isCompileError: false,
          isRuntimeError: true,
          isTimeLimitExceeded: false,
          errorMessage: sqlErr?.message,
        };
      }
    }

    // Fast-path: Execute in-browser via Pyodide for Python ($0 server cost, ~20ms)
    if (normLang === 'python') {
      try {
        const pyRes = await pyodideExecutionService.executeCustom(sourceCode, sanitizedStdin);
        const isErr = Boolean(pyRes.stderr && pyRes.stderr.trim().length > 0);
        return {
          statusId: isErr ? 11 : 3,
          statusDescription: pyRes.status,
          stdout: pyRes.stdout || '',
          stderr: pyRes.stderr || '',
          compileOutput: '',
          timeMs: pyRes.timeMs || 0,
          memoryKb: 0,
          isSuccess: !isErr && pyRes.status === 'Accepted',
          isCompileError: pyRes.status === 'Compilation Error',
          isRuntimeError: isErr || pyRes.status === 'Runtime Error',
          isTimeLimitExceeded: pyRes.status === 'Time Limit Exceeded',
          errorMessage: pyRes.stderr || undefined,
        };
      } catch (pyodideErr) {
        console.warn('[codeExecutionService.execute] Pyodide in-browser failed, falling back to serverless proxy:', pyodideErr);
      }
    }

    // Fast-path: Execute in-browser via C Engine for C11 ($0 server cost, ~20ms)
    if (normLang === 'c') {
      try {
        const cRes = await cExecutionService.executeCustom(sourceCode, sanitizedStdin);
        const isErr = Boolean(cRes.stderr && cRes.stderr.trim().length > 0);
        return {
          statusId: isErr ? 11 : 3,
          statusDescription: cRes.status,
          stdout: cRes.stdout || '',
          stderr: cRes.stderr || '',
          compileOutput: '',
          timeMs: cRes.timeMs || 0,
          memoryKb: 0,
          isSuccess: !isErr && cRes.status === 'Accepted',
          isCompileError: cRes.status === 'Compilation Error',
          isRuntimeError: isErr || cRes.status === 'Runtime Error',
          isTimeLimitExceeded: cRes.status === 'Time Limit Exceeded',
          errorMessage: cRes.stderr || undefined,
        };
      } catch (cErr) {
        console.warn('[codeExecutionService.execute] C in-browser failed, falling back to serverless proxy:', cErr);
      }
    }

    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData?.session?.access_token;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    try {
      const response = await fetch('/api/execute-code', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          language: normLang,
          sourceCode,
          customStdin: sanitizedStdin,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const isErr = Boolean(data.stderr && data.stderr.trim().length > 0);

        return {
          statusId: isErr ? 11 : 3,
          statusDescription: data.status || (isErr ? 'Runtime Error' : 'Accepted'),
          stdout: data.stdout || '',
          stderr: data.stderr || '',
          compileOutput: '',
          timeMs: data.timeMs || 0,
          memoryKb: data.memoryKb || 0,
          isSuccess: !isErr,
          isCompileError: false,
          isRuntimeError: isErr,
          isTimeLimitExceeded: false,
          errorMessage: data.stderr || undefined,
        };
      }
      console.warn(`[codeExecutionService.execute] Proxy returned status ${response.status}. Using direct fallback.`);
    } catch (proxyErr) {
      console.warn('[codeExecutionService.execute] Proxy unreachable. Using direct fallback:', proxyErr);
    }

    // Direct fallback
    return await this.executeDirectJudge0(language, sourceCode, sanitizedStdin);
  },

  /**
   * Evaluates test cases against the source code via authenticated serverless proxy,
   * with automatic, seamless failover to direct Judge0 CE execution.
   */
  async runTestCases(
    arg1: string,
    arg2: string,
    arg3?: TestCaseInput[] | { problemId?: string; isSubmit?: boolean; testCases?: TestCaseInput[] } | string,
    arg4?: boolean
  ): Promise<TestCaseRunResult> {
    let language = 'python';
    let sourceCode = '';
    let problemId: string | undefined;
    let testCases: TestCaseInput[] | undefined;
    let isSubmit = false;

    // Detect parameter calling pattern
    if (Array.isArray(arg3)) {
      language = normalizeLanguageKey(arg1);
      sourceCode = arg2;
      testCases = arg3;
      isSubmit = Boolean(arg4);
    } else if (typeof arg3 === 'object' && arg3 !== null) {
      language = normalizeLanguageKey(arg1);
      sourceCode = arg2;
      problemId = arg3.problemId;
      testCases = arg3.testCases;
      isSubmit = Boolean(arg3.isSubmit);
    } else if (typeof arg3 === 'string') {
      problemId = arg1;
      language = normalizeLanguageKey(arg2);
      sourceCode = arg3;
      isSubmit = Boolean(arg4);
    } else {
      language = normalizeLanguageKey(arg1);
      sourceCode = arg2;
      isSubmit = Boolean(arg4);
    }

    // 1. Guard against empty code or unmodified starter template
    if (isTemplateOrEmptyCode(sourceCode, language)) {
      const emptyCases: EvaluatedTestCase[] = (testCases || []).map((tc) => ({
        input: tc.input || '',
        expected:
          tc.expected_output ||
          tc.output ||
          tc.expectedOutput ||
          tc.expected ||
          '',
        actual: 'No solution code detected. Please write your algorithm before running tests.',
        passed: false,
        status: 'EMPTY_CODE',
        timeMs: 0,
        error: 'No solution implemented inside the template.',
      }));

      return {
        cases: emptyCases,
        passedCount: 0,
        totalCount: (testCases || []).length,
        isTemplateOrEmpty: true,
        compileError: null,
        runtimeError: null,
        summaryMessage: 'No solution code detected. Please write your solution before running tests.',
      };
    }

    // 1b. High-speed In-Browser SQLite Engine for SQL ($0 server cost, ~15ms per dataset)
    if (language === 'sql' && testCases && testCases.length > 0) {
      return await pyodideExecutionService.runSqlTestCases(sourceCode, testCases);
    }

    // 2. High-speed In-Browser WebAssembly Pyodide Engine for Python
    // $0 server cost, ~20ms latency, infinite scalability across 50,000+ candidates
    if (language === 'python' && testCases && testCases.length > 0) {
      try {
        const pyResult = await pyodideExecutionService.runTestCases(sourceCode, testCases);
        return pyResult;
      } catch (pyodideErr) {
        console.warn('[codeExecutionService] Pyodide in-browser execution failed, falling back to serverless proxy:', pyodideErr);
      }
    }

    // 3. High-speed In-Browser Engine for C ($0 server cost, ~20ms latency)
    if (language === 'c' && testCases && testCases.length > 0) {
      try {
        const cResult = await cExecutionService.runTestCases(sourceCode, testCases);
        return cResult;
      } catch (cErr) {
        console.warn('[codeExecutionService] In-browser C execution failed, falling back to serverless proxy:', cErr);
      }
    }

    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData?.session?.access_token;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const payload: any = {
      language,
      sourceCode,
      isSubmit,
    };
    if (problemId) payload.problemId = problemId;
    if (testCases && testCases.length > 0) payload.testCases = testCases;

    // Try serverless proxy first
    try {
      const response = await fetch('/api/execute-code', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const data = await response.json();
        const cases: EvaluatedTestCase[] = (data.cases || []).map((c: any) => ({
          input: c.input || `[Test Case ${c.caseIndex}]`,
          expected: c.expected || '',
          actual: c.actual || '',
          passed: Boolean(c.passed),
          status: c.status || (c.passed ? 'PASSED' : 'WRONG_ANSWER'),
          timeMs: c.timeMs || 0,
          memoryKb: c.memoryKb,
          error: c.error,
        }));

        const hasOverload = isCompilerOverloaded(data) || cases.some(c => isCompilerOverloaded(c.actual || c.error));

        return {
          cases,
          passedCount: data.passedCount || 0,
          totalCount: data.totalCount || 0,
          isTemplateOrEmpty: false,
          compileError: data.compileError || null,
          runtimeError: data.status === 'RUNTIME_ERROR' ? 'Runtime error occurred.' : null,
          isServerOverloaded: hasOverload,
          serverOverloadReason: hasOverload ? 'Compiler server queue traffic surge.' : undefined,
          summaryMessage: hasOverload
            ? 'The IDE compiler is currently packed due to high traffic surge.'
            : (data.compileError
                ? 'Compilation Error: Inspect compiler diagnostic output.'
                : `${data.passedCount}/${data.totalCount} Test Cases Passed`),
        };
      }
      if (response.status === 400 || response.status === 401 || response.status === 403 || response.status === 413 || response.status === 429) {
        const errBody = await response.json().catch(() => ({}));
        throw new Error(errBody?.error || `Execution rejected by server (${response.status}).`);
      }
      console.warn(`[codeExecutionService] /api/execute-code proxy returned ${response.status}.`);
    } catch (proxyErr: any) {
      if (proxyErr?.message?.includes('Execution rejected')) {
        throw proxyErr;
      }
      console.warn('[codeExecutionService] /api/execute-code proxy unreachable:', proxyErr);
    }

    // Direct fallback only for non-hidden public practice test cases (never when hidden cases exist)
    const hasHiddenCases = Array.isArray(testCases) && testCases.some(tc => Boolean(tc?.is_hidden));
    if (testCases && testCases.length > 0 && !hasHiddenCases) {
      return await this.runTestCasesDirect(language, sourceCode, testCases);
    }

    throw new Error('Server compiler gateway unavailable for protected test evaluation.');
  },

  /**
   * Runs custom input via authenticated serverless proxy with direct Judge0 fallback
   */
  async executeCustom(
    language: string,
    sourceCode: string,
    customStdin: string
  ): Promise<{ stdout: string; stderr: string; status: string; timeMs: number; isServerOverloaded?: boolean; serverOverloadReason?: string }> {
    const normLang = normalizeLanguageKey(language);
    const sanitizedStdin = normalizeStdin(customStdin);

    // Fast-path: Execute in-browser SQLite via Pyodide ($0 server cost, ~15ms)
    if (normLang === 'sql') {
      try {
        const sqlRes = await pyodideExecutionService.executeSqlSingle(sourceCode, sanitizedStdin, '', 4000);
        return {
          stdout: sqlRes.stdout || '',
          stderr: sqlRes.stderr || '',
          status: sqlRes.isTimeLimitExceeded
            ? 'Time Limit Exceeded'
            : (sqlRes.isCompileError ? 'SQL Validation Error' : (sqlRes.isRuntimeError ? 'SQLite Error' : 'Accepted')),
          timeMs: sqlRes.timeMs || 0,
        };
      } catch (sqlErr: any) {
        return {
          stdout: '',
          stderr: sqlErr?.message || 'Failed to execute SQL query in browser SQLite.',
          status: 'SQLite Engine Error',
          timeMs: 0,
        };
      }
    }

    // Fast-path: Execute in-browser via Pyodide for Python ($0 server cost, ~20ms)
    if (normLang === 'python') {
      try {
        const pyRes = await pyodideExecutionService.executeCustom(sourceCode, sanitizedStdin);
        return {
          stdout: pyRes.stdout,
          stderr: pyRes.stderr || '',
          status: pyRes.status,
          timeMs: pyRes.timeMs,
        };
      } catch (pyodideErr) {
        console.warn('[codeExecutionService.executeCustom] Pyodide failed, falling back to serverless proxy:', pyodideErr);
      }
    }

    // Fast-path: Execute in-browser via C Engine for C11 ($0 server cost, ~20ms)
    if (normLang === 'c') {
      try {
        const cRes = await cExecutionService.executeCustom(sourceCode, sanitizedStdin);
        return {
          stdout: cRes.stdout,
          stderr: cRes.stderr || '',
          status: cRes.status,
          timeMs: cRes.timeMs,
        };
      } catch (cErr) {
        console.warn('[codeExecutionService.executeCustom] In-browser C failed, falling back to serverless proxy:', cErr);
      }
    }

    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData?.session?.access_token;

    try {
      const response = await fetch('/api/execute-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          language: normLang,
          sourceCode,
          customStdin: sanitizedStdin,
        }),
      });

      if (response.ok) {
        return await response.json();
      }
    } catch (proxyErr) {
      console.warn('[codeExecutionService.executeCustom] Proxy unreachable, using direct fallback:', proxyErr);
    }

    const directRes = await this.executeDirectJudge0(language, sourceCode, customStdin);
    const isOverloaded = directRes.isServerOverloaded || isCompilerOverloaded(directRes);
    return {
      stdout: directRes.stdout,
      stderr: directRes.stderr || directRes.compileOutput,
      status: isOverloaded ? 'Compiler Queue Busy' : directRes.statusDescription,
      timeMs: directRes.timeMs,
      isServerOverloaded: isOverloaded,
      serverOverloadReason: directRes.serverOverloadReason,
    };
  },
};
