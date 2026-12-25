import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Code2,
  Database,
  Terminal,
  Play,
  RotateCcw,
  Check,
  Copy,
  ChevronDown,
  CheckCircle2,
  XCircle,
  Clock,
  Flag,
  ArrowLeft,
  ArrowRight,
  Send,
  Loader2,
  Sparkles,
  AlertCircle,
  FileCode,
} from 'lucide-react';
import QuestionRichContent from '@/components/QuestionRichContent';
import { SqlResultTable, SqlSetupTablesView } from '@/components/SqlTableView';
import CompilerOverloadedModal from '@/components/technical/CompilerOverloadedModal';
import type { StudentExamResponse } from '@/types/tpo';
import {
  codeExecutionService,
  isTemplateOrEmptyCode,
  isCompilerOverloaded,
  normalizeStdin,
  STARTER_TEMPLATES,
  LANGUAGE_LABELS,
  SQL_LANGUAGE_LABELS,
  type TestCaseRunResult,
  type EvaluatedTestCase,
} from '@/services/codeExecution.service';
import Editor from '@monaco-editor/react';
import { getCampusDsaExamProblem } from '@/services/campusDsaExamDataset';
import { getSqlPracticeTestCases } from '@/services/sqlPracticeTestCases';

const MONACO_LANGUAGE_MAP: Record<string, string> = {
  python: 'python',
  cpp: 'cpp',
  java: 'java',
  c: 'c',
  sql: 'sql',
};

interface TestCaseItem {
  input: string;
  expected_output?: string;
  output?: string;
  is_hidden?: boolean;
  explanation?: string;
}

interface MockExamCodingWorkspaceProps {
  question: {
    id: string;
    title?: string;
    statement: string;
    passage?: string;
    constraints?: string | string[];
    sample_input?: string;
    sample_output?: string;
    sampleInput?: string;
    sampleOutput?: string;
    input_format?: string;
    output_format?: string;
    inputFormat?: string;
    outputFormat?: string;
    explanation?: string;
    test_cases?: TestCaseItem[];
    testCases?: TestCaseItem[];
    solutions?: Record<string, string>;
    difficulty?: string;
    track?: string | null;
    topic_id?: string;
    isSqlProblem?: boolean;
  };
  sectionName?: string;
  questionIndex: number;
  totalQuestions: number;
  marksPerCorrect: number;
  negativeMarking: number;
  savedResponse?: StudentExamResponse;
  attemptId?: string;
  onUpdateCode: (code: string, language: string, testCasesPassed?: number, totalTestCases?: number, verdictToken?: string | null, targetQuestionId?: string) => void;
  onClearCode: () => void;
  onToggleReview: () => void;
  isMarkedReview: boolean;
  onPrev: () => void;
  onNext: () => void;
  isFirstQuestion: boolean;
  isLastQuestion: boolean;
  isLastSection: boolean;
  nextSectionName?: string;
  onRunningStateChange?: (isRunning: boolean) => void;
  onSubmitExam?: () => void;
  isPaletteOpen?: boolean;
  disableContextMenu?: boolean;
  disableExternalPaste?: boolean;
  disableQuestionCopy?: boolean;
  onExternalPasteBlocked?: () => void;
}

export default function MockExamCodingWorkspace({
  question,
  sectionName,
  questionIndex,
  totalQuestions,
  marksPerCorrect,
  negativeMarking,
  savedResponse,
  attemptId,
  onUpdateCode,
  onClearCode,
  onToggleReview,
  isMarkedReview,
  onPrev,
  onNext,
  isFirstQuestion,
  isLastQuestion,
  isLastSection,
  nextSectionName,
  onRunningStateChange,
  onSubmitExam,
  isPaletteOpen,
  disableContextMenu = true,
  disableExternalPaste = true,
  disableQuestionCopy = true,
  onExternalPasteBlocked,
}: MockExamCodingWorkspaceProps) {
  const isSqlProblem = Boolean(
    question.isSqlProblem ||
    question.track === 'SQL_PRACTICE' ||
    String(question.id || '').startsWith('sql-') ||
    String(question.topic_id || '').toUpperCase().startsWith('SQL_') ||
    sectionName?.toLowerCase().includes('sql')
  );
  const initialLang = isSqlProblem
    ? 'sql'
    : (savedResponse?.code_language === 'sql' ? 'python' : savedResponse?.code_language || 'python');
  const [selectedLanguage, setSelectedLanguage] = useState<string>(initialLang);
  const [code, setCode] = useState<string>(
    savedResponse?.code_solution || STARTER_TEMPLATES[initialLang] || STARTER_TEMPLATES.python
  );

  const [isRunningTests, setIsRunningTests] = useState(false);
  const [mobileTab, setMobileTab] = useState<'problem' | 'code'>('problem');

  useEffect(() => {
    onRunningStateChange?.(isRunningTests);
  }, [isRunningTests, onRunningStateChange]);
  const [activeTestTab, setActiveTestTab] = useState<number>(0);
  const [copiedInput, setCopiedInput] = useState(false);
  const [copiedOutput, setCopiedOutput] = useState(false);
  const [testResults, setTestResults] = useState<TestCaseRunResult | null>(null);
  const [isCompilerPackedModalOpen, setIsCompilerPackedModalOpen] = useState(false);
  const [compilerPackedReason, setCompilerPackedReason] = useState<string | undefined>(undefined);

  const editorRef = useRef<any>(null);
  const editorContainerRef = useRef<HTMLDivElement>(null);
  // Session-only internal clipboard record: permits copy/paste of candidate's own code
  // while blocking externally copied AI/browser snippets during mock exams.
  const internalCopyRef = useRef<string>('');
  // Run revision tracker to invalidate in-flight async results if candidate edits code or changes language
  const runRevisionRef = useRef(0);
  const isProgrammaticUpdateRef = useRef(false);
  const selectedLanguageRef = useRef(selectedLanguage);
  selectedLanguageRef.current = selectedLanguage;

  useEffect(() => {
    const container = editorContainerRef.current;
    if (!container || !disableExternalPaste) return;

    const recordInternalCopy = () => {
      try {
        const model = editorRef.current?.getModel?.();
        const selection = editorRef.current?.getSelection?.();
        const monacoSelected =
          model && selection ? model.getValueInRange(selection) : '';
        const selected = monacoSelected || window.getSelection?.()?.toString() || '';
        if (selected) {
          internalCopyRef.current = selected.replace(/\r\n/g, '\n');
        }
      } catch {}
    };

    const handleContainerPaste = (e: ClipboardEvent) => {
      if (!disableExternalPaste) return;
      const pastedRaw = e.clipboardData?.getData('text/plain') || '';
      const pasted = pastedRaw.replace(/\r\n/g, '\n');
      if (!pasted) return;

      // Allow pasting only if it matches text copied internally from this editor session
      if (internalCopyRef.current && pasted === internalCopyRef.current) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      onExternalPasteBlocked?.();
    };

    const handleDrop = (e: DragEvent) => {
      if (!disableExternalPaste) return;
      e.preventDefault();
      e.stopPropagation();
      onExternalPasteBlocked?.();
    };

    container.addEventListener('copy', recordInternalCopy, true);
    container.addEventListener('cut', recordInternalCopy, true);
    container.addEventListener('paste', handleContainerPaste, true);
    container.addEventListener('drop', handleDrop, true);

    return () => {
      container.removeEventListener('copy', recordInternalCopy, true);
      container.removeEventListener('cut', recordInternalCopy, true);
      container.removeEventListener('paste', handleContainerPaste, true);
      container.removeEventListener('drop', handleDrop, true);
    };
  }, [disableExternalPaste, onExternalPasteBlocked]);

  // Re-layout Monaco Editor smoothly whenever question palette collapses/expands or container resizes
  useEffect(() => {
    if (!editorRef.current) return;
    const relayout = () => {
      try {
        editorRef.current?.layout();
      } catch (e) {
        // ignore
      }
    };
    relayout();
    const t1 = setTimeout(relayout, 60);
    const t2 = setTimeout(relayout, 200);

    let ro: ResizeObserver | null = null;
    if (editorContainerRef.current && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        relayout();
      });
      ro.observe(editorContainerRef.current);
    }

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      ro?.disconnect();
    };
  }, [isPaletteOpen, mobileTab]);

  // Sync state if savedResponse or question changes (e.g. Navigating between questions)
  useEffect(() => {
    runRevisionRef.current += 1;
    const lang = isSqlProblem
      ? 'sql'
      : (savedResponse?.code_language === 'sql' ? 'python' : savedResponse?.code_language || 'python');
    selectedLanguageRef.current = lang;
    setSelectedLanguage(lang);
    const initialCode = savedResponse?.code_solution || STARTER_TEMPLATES[lang] || STARTER_TEMPLATES.python;
    setCode(initialCode);
    if (editorRef.current && editorRef.current.getValue() !== initialCode) {
      isProgrammaticUpdateRef.current = true;
      editorRef.current.setValue(initialCode);
      isProgrammaticUpdateRef.current = false;
    }
    setTestResults(null);
    setActiveTestTab(0);
  }, [question.id, isSqlProblem]);

  // Handle language switch
  const handleLanguageChange = (newLang: string) => {
    if (isSqlProblem && newLang !== 'sql') return;
    runRevisionRef.current += 1;
    const prevLang = selectedLanguageRef.current;
    selectedLanguageRef.current = newLang;
    setSelectedLanguage(newLang);
    setTestResults(null); // Clear displayed test results on language change

    // If candidate hasn't modified the default code for old language, switch to new template
    const isOldUntouched = !code || isTemplateOrEmptyCode(code, prevLang);
    if (isOldUntouched) {
      const newCode = STARTER_TEMPLATES[newLang] || '';
      setCode(newCode);
      if (editorRef.current) {
        isProgrammaticUpdateRef.current = true;
        editorRef.current.setValue(newCode);
        isProgrammaticUpdateRef.current = false;
      }
      onUpdateCode(newCode, newLang, undefined, undefined, null, question.id);
    } else {
      onUpdateCode(code, newLang, undefined, undefined, null, question.id);
    }
  };

  // Reset to starter template
  const handleResetTemplate = () => {
    runRevisionRef.current += 1;
    const currentLang = selectedLanguageRef.current;
    const template = STARTER_TEMPLATES[currentLang] || '';
    setCode(template);
    if (editorRef.current) {
      isProgrammaticUpdateRef.current = true;
      editorRef.current.setValue(template);
      isProgrammaticUpdateRef.current = false;
    }
    onUpdateCode(template, currentLang, 0, 0, null, question.id);
    setTestResults(null);
  };

  // Parse test cases (preserving raw SQL DDL/INSERT schemas untouched for SQL_PRACTICE)
  const testCases = useMemo<TestCaseItem[]>(() => {
    const explicitCases = (question.test_cases && question.test_cases.length > 0)
      ? question.test_cases
      : (question.testCases && question.testCases.length > 0)
        ? question.testCases
        : null;

    if (isSqlProblem) {
      const sqlSuite = getSqlPracticeTestCases(question.id, explicitCases || []);
      if (sqlSuite) {
        // S10: Live exam UI only displays sample cases; hidden SQL grading runs strictly on server
        const samples = (sqlSuite.sampleCases || []).map((tc: any) => ({ ...tc, is_hidden: false }));
        if (samples.length > 0) {
          return samples.map((tc: any) => ({
            ...tc,
            input: String(tc.input || ''),
            expected_output: String(tc.expected_output || tc.output || ''),
            output: String(tc.output || tc.expected_output || ''),
          }));
        }
      }
      if (explicitCases && explicitCases.length > 0) {
        return explicitCases
          .filter((tc: any) => !tc?.is_hidden)
          .map((tc: any) => ({
            ...tc,
            input: String(tc.input || ''),
            expected_output: String(tc.expected_output || tc.output || ''),
            output: String(tc.output || tc.expected_output || ''),
          }));
      }
      const sIn = question.sample_input || question.sampleInput;
      const sOut = question.sample_output || question.sampleOutput;
      return sIn || sOut
        ? [{ input: String(sIn || ''), expected_output: String(sOut || ''), output: String(sOut || ''), is_hidden: false }]
        : [];
    }

    if (explicitCases && explicitCases.length > 0) {
      return explicitCases
        .filter((tc: any) => !tc?.is_hidden)
        .map((tc: any) => ({
          ...tc,
          input: normalizeStdin(tc.input),
          expected_output: tc.expected_output || tc.output || '',
          output: tc.output || tc.expected_output || '',
        }));
    }

    // S10: Only use visible sample cases from curated dataset in exam workspace (never hidden cases)
    if (question.id) {
      const fallback = getCampusDsaExamProblem(question.id, question);
      if (fallback && fallback.testCases && fallback.testCases.length > 0) {
        return fallback.testCases
          .filter((tc: any) => !tc?.is_hidden)
          .map((tc: any) => ({
            ...tc,
            input: normalizeStdin(tc.input),
            expected_output: tc.expected_output || tc.output || '',
            output: tc.output || tc.expected_output || '',
          }));
      }
    }

    const sampleCases: TestCaseItem[] = [];
    const sIn = question.sample_input || question.sampleInput;
    const sOut = question.sample_output || question.sampleOutput;
    if (sIn || sOut) {
      sampleCases.push({
        input: normalizeStdin(sIn || ''),
        expected_output: sOut || '',
        output: sOut || '',
      });
    }

    return sampleCases;
  }, [question, isSqlProblem]);

  const displayConstraints = useMemo(() => {
    const raw = question.constraints || question.passage;
    if (!raw) return null;
    if (Array.isArray(raw)) {
      const filtered = raw.filter(
        (c: any) => typeof c === 'string' && !c.startsWith('LC_URL:') && !c.startsWith('LC_NUM:')
      );
      return filtered.length > 0 ? filtered.join('\n') : null;
    }
    if (typeof raw === 'string') {
      const lines = raw
        .split('\n')
        .map(l => l.trim())
        .filter(l => l && !l.startsWith('LC_URL:') && !l.startsWith('LC_NUM:'));
      return lines.length > 0 ? lines.join('\n') : null;
    }
    return null;
  }, [question.constraints, question.passage]);

  const displaySampleInput = useMemo(() => {
    const raw = question.sample_input || question.sampleInput;
    if (raw) return normalizeStdin(raw);
    if (testCases.length > 0) return normalizeStdin(testCases[0].input);
    return '';
  }, [question.sample_input, question.sampleInput, testCases]);

  const displaySampleOutput = useMemo(() => {
    const raw = question.sample_output || question.sampleOutput;
    if (raw) return raw;
    if (testCases.length > 0) return testCases[0].expected_output || testCases[0].output || '';
    return '';
  }, [question.sample_output, question.sampleOutput, testCases]);

  const handleCodeChange = (newCode: string) => {
    if (isProgrammaticUpdateRef.current) return;
    runRevisionRef.current += 1;
    setCode(newCode);
    setTestResults(null); // Clear displayed test verdicts immediately on source modification
    onUpdateCode(newCode, selectedLanguageRef.current, undefined, undefined, null, question.id);
  };

  const handleClearCode = () => {
    runRevisionRef.current += 1;
    const currentLang = selectedLanguageRef.current;
    const template = STARTER_TEMPLATES[currentLang] || '';
    setCode(template);
    if (editorRef.current) {
      isProgrammaticUpdateRef.current = true;
      editorRef.current.setValue(template);
      isProgrammaticUpdateRef.current = false;
    }
    setTestResults(null);
    onClearCode();
  };

  // Copy helpers
  const copyToClipboard = (text: string, type: 'input' | 'output') => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    if (type === 'input') {
      setCopiedInput(true);
      setTimeout(() => setCopiedInput(false), 2000);
    } else {
      setCopiedOutput(true);
      setTimeout(() => setCopiedOutput(false), 2000);
    }
  };

  // Run Real Sandboxed Tests via Authoritative Server Execution API (/api/execute-code)
  const handleRunTests = async () => {
    if (isRunningTests) return;

    if (!code || code.trim().length === 0) {
      alert('Please write your solution code before running tests.');
      return;
    }

    const currentRevision = ++runRevisionRef.current;
    const capturedCode = code;
    const capturedLang = isSqlProblem ? 'sql' : selectedLanguage;
    const capturedQId = question.id;

    setIsRunningTests(true);

    try {
      const result = await codeExecutionService.runExamTestCases({
        problemId: capturedQId,
        attemptId,
        language: capturedLang,
        sourceCode: capturedCode,
        fallbackTestCases: testCases,
      });

      // Discard async results if code, language, or question changed while tests were running
      if (runRevisionRef.current !== currentRevision || question.id !== capturedQId) {
        return;
      }

      // Circuit Breaker: If compiler is overloaded / queue packed, show popup instead of errors
      if (result.isServerOverloaded || isCompilerOverloaded(result)) {
        setCompilerPackedReason(result.serverOverloadReason || result.summaryMessage || 'Compiler server queue capacity reached.');
        setIsCompilerPackedModalOpen(true);
        return;
      }

      setTestResults(result);
      setActiveTestTab(0);

      // Persist test pass count AND HMAC verdictToken to student response record
      onUpdateCode(
        capturedCode,
        capturedLang,
        result.passedCount,
        result.totalCount,
        result.verdictToken || null,
        capturedQId
      );
    } catch (err: any) {
      console.error('Failed to run code tests:', err);
      if (runRevisionRef.current !== currentRevision || question.id !== capturedQId) {
        return;
      }
      if (isCompilerOverloaded(err)) {
        setCompilerPackedReason(err?.message || 'High compiler queue congestion');
        setIsCompilerPackedModalOpen(true);
        return;
      }
      setTestResults({
        cases: (testCases || []).map((tc, idx) => ({
          input: tc.is_hidden ? `[Hidden Test Case ${idx + 1}]` : (tc.input || ''),
          expected: tc.is_hidden ? '[Hidden Expected Output]' : (tc.expected_output || tc.output || ''),
          actual: 'Execution failed: Unable to reach compiler engine.',
          passed: false,
          status: 'RUNTIME_ERROR',
          timeMs: 0,
          error: err?.message || 'Compiler gateway error',
        })),
        passedCount: 0,
        totalCount: testCases.length,
        isTemplateOrEmpty: false,
        compileError: null,
        runtimeError: err?.message || 'Compiler gateway error',
        summaryMessage: 'Execution failed: Compiler engine unreachable. Please retry.',
      });
      setActiveTestTab(0);
    } finally {
      if (runRevisionRef.current === currentRevision && question.id === capturedQId) {
        setIsRunningTests(false);
      }
    }
  };

  const displaySectionName = useMemo(() => {
    if (!sectionName) return 'Hands-on Coding Assessment';
    const lower = sectionName.toLowerCase();
    if (
      lower.includes('verbal') ||
      lower.includes('reading') ||
      lower.includes('aptitude') ||
      lower.includes('reasoning') ||
      lower.includes('numerical') ||
      lower.includes('quant')
    ) {
      return 'Hands-on Coding Assessment';
    }
    return sectionName;
  }, [sectionName]);

  return (
    <div className="h-full flex-1 flex flex-col min-h-0 bg-white dark:bg-[#151618] rounded-xl sm:rounded-2xl border border-gray-200 dark:border-[#25262a] shadow-sm overflow-hidden animate-fadeIn">
      {/* Question Header */}
      <div className="px-4 sm:px-5 py-2.5 sm:py-3 border-b border-gray-200 dark:border-[#25262a] flex items-center justify-between bg-gray-50/70 dark:bg-[#18191c] shrink-0">
        <div className="flex items-center gap-2 sm:gap-3">
          {isSqlProblem ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
              <Database className="w-3.5 h-3.5" />
              SQL Query Challenge {questionIndex + 1}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
              <Code2 className="w-3.5 h-3.5" />
              Coding Challenge {questionIndex + 1}
            </span>
          )}
          <span className="text-xs text-gray-500 dark:text-gray-400 font-bold hidden sm:inline">
            {displaySectionName}
          </span>
        </div>

        {/* Mobile View Switcher Tab (Problem vs Code) */}
        <div className="flex md:hidden items-center bg-gray-200 dark:bg-[#202225] p-0.5 rounded-lg text-xs font-bold">
          <button
            type="button"
            onClick={() => setMobileTab('problem')}
            className={`px-2.5 py-1 rounded-md transition-all ${
              mobileTab === 'problem'
                ? 'bg-white dark:bg-[#121417] text-gray-900 dark:text-white shadow-xs'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Problem
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('code')}
            className={`px-2.5 py-1 rounded-md transition-all ${
              mobileTab === 'code'
                ? 'bg-white dark:bg-[#121417] text-[#FD4A32] shadow-xs'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Code &amp; Run
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 font-black">
            +{marksPerCorrect || 10} Marks
          </span>
          {negativeMarking > 0 && (
            <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 font-black">
              -{negativeMarking} Penalty
            </span>
          )}
        </div>
      </div>

      {/* Main Workspace Body: Two-Pane Split Layout (or Tab on Mobile) */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-[#25262a]">
        
        {/* ============================================================ */}
        {/* LEFT COLUMN: Problem Statement, Constraints, Sample I/O     */}
        {/* ============================================================ */}
        <div className={`md:col-span-5 h-full overflow-y-auto space-y-5 p-4 sm:p-5 custom-scrollbar bg-white dark:bg-[#151618] ${
          mobileTab === 'problem' ? 'flex flex-col' : 'hidden md:flex md:flex-col'
        }`}>
          {/* Title */}
          {question.title && (
            <h3 className="font-display text-lg font-black text-gray-900 dark:text-white">
              {question.title}
            </h3>
          )}

          {/* Problem Statement */}
          <div className="space-y-2">
            <h4 className="text-[11px] font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
              Problem Description & Specifications
            </h4>
            <div className="text-xs sm:text-sm text-gray-800 dark:text-gray-200 leading-relaxed font-sans">
              <QuestionRichContent content={question.statement} disableCopy={disableQuestionCopy} />
            </div>
          </div>

          {/* Constraints */}
          {displayConstraints && (
            <div className="p-3.5 rounded-xl bg-amber-500/5 dark:bg-amber-500/5 border border-amber-500/20 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>Constraints</span>
              </div>
              <div className="text-xs font-mono text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                {displayConstraints}
              </div>
            </div>
          )}

          {/* Sample Input / Output (Structured SQL Tables for SQL_PRACTICE) */}
          {(displaySampleInput || displaySampleOutput) && (
            <div className="space-y-3">
              <h4 className="text-[11px] font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
                {isSqlProblem ? 'Sample Schema & Expected Result' : 'Sample Test Case'}
              </h4>

              {displaySampleInput && (
                isSqlProblem ? (
                  <div className="rounded-xl border border-gray-200 dark:border-[#2d3036] p-3 bg-gray-50/70 dark:bg-[#121315]">
                    <SqlSetupTablesView setupSql={displaySampleInput} />
                  </div>
                ) : (
                  <div className="rounded-xl border border-gray-200 dark:border-[#2d3036] overflow-hidden">
                    <div className="px-3 py-1.5 bg-gray-100 dark:bg-[#1f2125] flex items-center justify-between text-[11px] font-bold text-gray-600 dark:text-gray-300">
                      <span>Sample Input</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(displaySampleInput, 'input')}
                        className="inline-flex items-center gap-1 text-[10px] text-gray-500 hover:text-gray-900 dark:hover:text-white"
                      >
                        {copiedInput ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedInput ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-3 bg-gray-50 dark:bg-[#121315] font-mono text-xs text-gray-800 dark:text-gray-200 overflow-x-auto whitespace-pre-wrap">
                      {displaySampleInput}
                    </pre>
                  </div>
                )
              )}

              {displaySampleOutput && (
                isSqlProblem ? (
                  <div className="rounded-xl border border-gray-200 dark:border-[#2d3036] overflow-hidden p-3 bg-gray-50/70 dark:bg-[#121315] space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Expected Result Table
                    </div>
                    <SqlResultTable raw={displaySampleOutput} accent="emerald" />
                  </div>
                ) : (
                  <div className="rounded-xl border border-gray-200 dark:border-[#2d3036] overflow-hidden">
                    <div className="px-3 py-1.5 bg-gray-100 dark:bg-[#1f2125] flex items-center justify-between text-[11px] font-bold text-gray-600 dark:text-gray-300">
                      <span>Sample Output</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(displaySampleOutput, 'output')}
                        className="inline-flex items-center gap-1 text-[10px] text-gray-500 hover:text-gray-900 dark:hover:text-white"
                      >
                        {copiedOutput ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedOutput ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-3 bg-gray-50 dark:bg-[#121315] font-mono text-xs text-emerald-600 dark:text-emerald-400 overflow-x-auto whitespace-pre-wrap">
                      {displaySampleOutput}
                    </pre>
                  </div>
                )
              )}

              {question.explanation && (
                <div className="p-3 bg-blue-50/60 dark:bg-blue-950/20 rounded-xl border border-blue-200 dark:border-blue-900/40 text-xs text-blue-900 dark:text-blue-300 space-y-1">
                  <span className="font-bold block">Explanation:</span>
                  <p className="leading-relaxed">{question.explanation}</p>
                </div>
              )}
            </div>
          )}

          {/* Test Cases Count Preview */}
          <div className="p-3 rounded-xl bg-gray-50 dark:bg-[#1c1d20] border border-gray-200 dark:border-[#2b2d31] flex items-center justify-between text-xs">
            <span className="text-gray-500">Evaluation Test Cases:</span>
            <span className="font-mono font-black text-gray-800 dark:text-gray-200">
              {testCases.length} Visible &amp; Hidden Test Cases
            </span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* RIGHT COLUMN: Code Editor & Execution Test Runner Console     */}
        {/* ============================================================ */}
        <div className={`md:col-span-7 h-full flex flex-col min-h-0 overflow-hidden bg-[#0d1117] text-[#e6edf3] ${
          mobileTab === 'code' ? 'flex' : 'hidden md:flex'
        }`}>
          
          {/* Editor Header Bar */}
          <div className="px-3.5 sm:px-4 py-2 bg-[#161b22] border-b border-[#30363d] flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-[#8b949e] uppercase">Language:</span>
              <select
                value={selectedLanguage}
                onChange={(e) => handleLanguageChange(e.target.value)}
                disabled={isSqlProblem}
                className="bg-[#21262d] border border-[#30363d] text-white text-xs font-bold rounded-lg px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-[#FD4A32] cursor-pointer disabled:opacity-90 disabled:cursor-default"
              >
                {Object.entries(isSqlProblem ? SQL_LANGUAGE_LABELS : LANGUAGE_LABELS).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetTemplate}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8b949e] hover:text-white px-2 py-1 rounded hover:bg-[#21262d] transition-colors cursor-pointer"
                title="Reset code to standard starter template"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>

              <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Auto-Saved</span>
              </div>
            </div>
          </div>

          {/* Monaco Professional Code Editor */}
          <div ref={editorContainerRef} className="flex-1 relative flex flex-col overflow-hidden min-h-[140px] sm:min-h-[180px] bg-[#1e1e1e]">
            <Editor
              height="100%"
              language={MONACO_LANGUAGE_MAP[selectedLanguage] || 'python'}
              value={code}
              theme="vs-dark"
              onChange={(val) => handleCodeChange(val || '')}
              onMount={(editor, monaco) => {
                editorRef.current = editor;
                editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
                  handleRunTests();
                });
              }}
              options={{
                fontSize: 14,
                fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', 'Courier New', monospace",
                fontLigatures: true,
                tabSize: 4,
                automaticLayout: true,
                contextmenu: !disableContextMenu,
                dragAndDrop: !disableExternalPaste,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                autoClosingBrackets: 'always',
                autoClosingQuotes: 'always',
                autoClosingOvertype: 'always',
                autoSurround: 'languageDefined',
                formatOnPaste: true,
                formatOnType: true,
                lineNumbers: 'on',
                renderLineHighlight: 'all',
                bracketPairColorization: { enabled: true },
                folding: true,
                foldingHighlight: true,
                showFoldingControls: 'always',
                cursorBlinking: 'smooth',
                smoothScrolling: true,
                wordWrap: 'on',
                lineHeight: 22,
                padding: { top: 12, bottom: 12 },
              }}
              loading={
                <div className="flex-1 flex flex-col items-center justify-center bg-[#1e1e1e] text-[#8b949e] gap-2 p-8 min-h-[300px]">
                  <Loader2 className="w-6 h-6 animate-spin text-[#FD4A32]" />
                  <span className="text-xs font-mono">Initializing Code Studio...</span>
                </div>
              }
            />
          </div>

          {/* Test Runner & Execution Console */}
          <div className="border-t border-[#30363d] bg-[#161b22] shrink-0 flex flex-col">
            
            {/* Runner Action Toolbar */}
            <div className="px-3.5 sm:px-4 py-2 flex items-center justify-between border-b border-[#21262d] bg-[#161b22] shrink-0">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={handleRunTests}
                  disabled={isRunningTests}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-black uppercase tracking-wider transition-all shadow-md cursor-pointer disabled:opacity-50 shrink-0"
                >
                  {isRunningTests ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Compiling &amp; Testing...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Run Sample Tests</span>
                    </>
                  )}
                </button>

                {testResults && (
                  <span
                    className={`text-xs font-bold font-mono px-2.5 py-1 rounded-lg ${
                      testResults.passedCount === testResults.totalCount
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800'
                        : 'bg-rose-950/80 text-rose-400 border border-rose-800'
                    }`}
                  >
                    {testResults.passedCount}/{testResults.totalCount} Test Cases Passed
                  </span>
                )}
              </div>

              <div className="text-[11px] text-[#8b949e] font-mono hidden sm:inline">
                Ctrl/Cmd + Enter to run
              </div>
            </div>

            {/* Test Results Output Tabs & Viewer */}
            {testResults && (
              <div className="p-3 bg-[#0d1117] space-y-2.5 max-h-40 sm:max-h-52 overflow-y-auto custom-scrollbar shrink-0">
                
                {/* 1. Empty Code / Unmodified Boilerplate Warning */}
                {testResults.isTemplateOrEmpty && (
                  <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-800/80 text-amber-200 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-amber-400 uppercase tracking-wider text-[11px]">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>No Solution Code Implemented</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-amber-200/90 font-sans">
                      You ran tests on unmodified template code.{' '}
                      {isSqlProblem ? (
                        <>Please write a valid read-only <code className="px-1.5 py-0.5 rounded bg-black/40 text-amber-300 font-mono">SELECT</code> / <code className="px-1.5 py-0.5 rounded bg-black/40 text-amber-300 font-mono">WITH</code> SQL query before checking datasets.</>
                      ) : (
                        <>
                          Please write your algorithm logic inside{' '}
                          <code className="px-1.5 py-0.5 rounded bg-black/40 text-amber-300 font-mono">solve()</code> or{' '}
                          <code className="px-1.5 py-0.5 rounded bg-black/40 text-amber-300 font-mono">main()</code> before checking test cases.
                        </>
                      )}
                    </p>
                  </div>
                )}

                {/* 2. Real Compilation Error Diagnostic Console */}
                {testResults.compileError && (
                  <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-800/80 text-rose-200 font-mono text-xs space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold text-rose-400 uppercase tracking-wider text-[11px]">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      <span>Compilation Error Diagnostics</span>
                    </div>
                    <pre className="whitespace-pre-wrap overflow-x-auto text-[11px] leading-relaxed p-2.5 bg-[#080b0f] rounded-lg border border-rose-900/60 text-rose-300 custom-scrollbar max-h-36 font-mono">
                      {testResults.compileError}
                    </pre>
                  </div>
                )}

                {/* 3. Test Case Selectors */}
                {testResults.cases.length > 0 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {testResults.cases.map((c, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveTestTab(idx)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                          activeTestTab === idx
                            ? 'bg-[#21262d] text-white border border-[#388bfd]'
                            : 'bg-[#161b22] text-[#8b949e] hover:text-white'
                        }`}
                      >
                        {c.passed ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        )}
                        <span>Case {idx + 1}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* 4. Active Case Details */}
                {testResults.cases[activeTestTab] && (
                  <div className="p-3 rounded-xl bg-[#161b22] border border-[#30363d] space-y-2.5 text-xs font-mono">
                    <div className="flex items-center justify-between text-[11px] flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[#8b949e]">Status:</span>
                        <span
                          className={`font-black px-2 py-0.5 rounded text-[10px] tracking-wider uppercase ${
                            testResults.cases[activeTestTab].passed
                              ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800'
                              : testResults.cases[activeTestTab].status === 'COMPILATION_ERROR'
                              ? 'bg-rose-950/80 text-rose-400 border border-rose-800'
                              : testResults.cases[activeTestTab].status === 'RUNTIME_ERROR'
                              ? 'bg-amber-950/80 text-amber-400 border border-amber-800'
                              : testResults.cases[activeTestTab].status === 'TIME_LIMIT_EXCEEDED'
                              ? 'bg-purple-950/80 text-purple-400 border border-purple-800'
                              : testResults.cases[activeTestTab].status === 'EMPTY_CODE'
                              ? 'bg-yellow-950/80 text-yellow-400 border border-yellow-800'
                              : 'bg-rose-950/80 text-rose-400 border border-rose-800'
                          }`}
                        >
                          {testResults.cases[activeTestTab].status.replace(/_/g, ' ')}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[#8b949e] text-[10px]">
                        <span>Time: {testResults.cases[activeTestTab].timeMs} ms</span>
                        {testResults.cases[activeTestTab].memoryKb ? (
                          <span>• Mem: {Math.round(testResults.cases[activeTestTab].memoryKb! / 1024 * 10) / 10} MB</span>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <span className="text-[#8b949e] block text-[10px] uppercase font-bold">
                        {isSqlProblem ? 'Input Database Schema:' : 'Standard Input (stdin):'}
                      </span>
                      {isSqlProblem && !testResults.cases[activeTestTab].is_hidden ? (
                        <div className="mt-1">
                          <SqlSetupTablesView setupSql={testResults.cases[activeTestTab].input} darkSurface />
                        </div>
                      ) : (
                        <div className="p-2 rounded bg-[#0d1117] text-[#e6edf3] whitespace-pre-wrap mt-0.5 border border-[#21262d]">
                          {testResults.cases[activeTestTab].input || '<No input provided>'}
                        </div>
                      )}
                    </div>

                    <div>
                      <span className="text-[#8b949e] block text-[10px] uppercase font-bold">
                        {isSqlProblem ? 'Expected Query Result:' : 'Expected Output:'}
                      </span>
                      {isSqlProblem && !testResults.cases[activeTestTab].is_hidden ? (
                        <div className="mt-1">
                          <SqlResultTable raw={testResults.cases[activeTestTab].expected} accent="emerald" darkSurface />
                        </div>
                      ) : (
                        <div className="p-2 rounded bg-[#0d1117] text-emerald-400 whitespace-pre-wrap mt-0.5 border border-[#21262d]">
                          {testResults.cases[activeTestTab].expected || '<Empty>'}
                        </div>
                      )}
                    </div>

                    <div>
                      <span className="text-[#8b949e] block text-[10px] uppercase font-bold">
                        {isSqlProblem ? 'Your Query Result:' : 'Your Program Output:'}
                      </span>
                      {isSqlProblem && !testResults.cases[activeTestTab].is_hidden ? (
                        <div className="mt-1">
                          <SqlResultTable
                            raw={testResults.cases[activeTestTab].actual}
                            accent={testResults.cases[activeTestTab].passed ? 'emerald' : 'rose'}
                            darkSurface
                          />
                        </div>
                      ) : (
                        <div
                          className={`p-2 rounded bg-[#0d1117] whitespace-pre-wrap mt-0.5 border ${
                            testResults.cases[activeTestTab].passed
                              ? 'text-emerald-400 border-emerald-950'
                              : 'text-rose-400 border-rose-950'
                          }`}
                        >
                          {testResults.cases[activeTestTab].actual}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>

      {/* ============================================================ */}
      {/* BOTTOM CONTROL TOOLBAR (Sync with Examination Navigation)    */}
      {/* ============================================================ */}
      <div className="px-4 sm:px-5 py-2.5 sm:py-3 border-t border-gray-200 dark:border-[#25262a] bg-white dark:bg-[#151618] flex items-center justify-between gap-2 sm:gap-3 shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleReview}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
              isMarkedReview
                ? 'bg-purple-600 text-white'
                : 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">{isMarkedReview ? 'Marked' : 'Mark for Review'}</span>
          </button>

          <button
            type="button"
            onClick={handleClearCode}
            className="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden xs:inline">Clear</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            disabled={isFirstQuestion}
            className="px-3 sm:px-3.5 py-1.5 rounded-lg border border-gray-300 dark:border-[#383a40] disabled:opacity-40 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#202225] transition-all cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-3.5 h-3.5 inline mr-1" />
            Prev
          </button>

          {/* Quick Submit Exam button available on every question */}
          {onSubmitExam && (!isLastQuestion || !isLastSection) && (
            <button
              type="button"
              onClick={onSubmitExam}
              className="px-3 py-1.5 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-black hover:opacity-90 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shadow-xs"
              title="Submit entire examination"
            >
              <Send className="w-3 h-3" />
              <span>Submit</span>
            </button>
          )}

          <button
            type="button"
            onClick={onNext}
            className="px-3.5 sm:px-4 py-1.5 rounded-lg bg-[#FD4A32] hover:bg-[#e03f29] text-white text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shadow-sm"
          >
            {isLastQuestion && !isLastSection ? (
              <>
                Next Section: {nextSectionName || 'Next'}
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </>
            ) : isLastQuestion && isLastSection ? (
              <>
                Review &amp; Submit Exam
                <Send className="w-3.5 h-3.5 ml-1" />
              </>
            ) : (
              <>
                Next Question
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Compiler Queue Overload / High Traffic Modal */}
      <CompilerOverloadedModal
        isOpen={isCompilerPackedModalOpen}
        onClose={() => setIsCompilerPackedModalOpen(false)}
        onRetry={() => handleRunTests()}
        onSwitchLanguage={(lang) => handleLanguageChange(lang)}
        currentLanguage={selectedLanguage}
        reason={compilerPackedReason}
      />
    </div>
  );
}
