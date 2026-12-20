import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FileText,
  Mail,
  Flag,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import QuestionRichContent from '@/components/QuestionRichContent';
import type { StudentExamResponse } from '@/types/tpo';
import { countEssayWords } from '@/services/essayPromptsData';

interface MockExamEssayWorkspaceProps {
  question: {
    id: string;
    title?: string;
    statement: string;
    prompt?: string;
    category?: string;
    difficulty?: string;
    min_words?: number;
    max_words?: number;
    recommended_minutes?: number;
  };
  sectionName?: string;
  questionIndex: number;
  totalQuestions: number;
  marksPerCorrect: number;
  negativeMarking: number;
  savedResponse?: StudentExamResponse;
  onUpdateEssay: (essayText: string, wordCount: number) => void;
  onClearEssay: () => void;
  onToggleReview: () => void;
  isMarkedReview: boolean;
  onPrev: () => void;
  onNext: () => void;
  isFirstQuestion: boolean;
  isLastQuestion: boolean;
  isLastSection: boolean;
  nextSectionName?: string;
  onSubmitExam?: () => void;
  disableContextMenu?: boolean;
  disableExternalPaste?: boolean;
  disableQuestionCopy?: boolean;
  onExternalPasteBlocked?: () => void;
}

export default function MockExamEssayWorkspace({
  question,
  sectionName,
  questionIndex,
  totalQuestions,
  marksPerCorrect,
  negativeMarking,
  savedResponse,
  onUpdateEssay,
  onClearEssay,
  onToggleReview,
  isMarkedReview,
  onPrev,
  onNext,
  isFirstQuestion,
  isLastQuestion,
  isLastSection,
  nextSectionName,
  onSubmitExam,
  disableContextMenu = true,
  disableExternalPaste = true,
  disableQuestionCopy = true,
  onExternalPasteBlocked,
}: MockExamEssayWorkspaceProps) {
  const [text, setText] = useState<string>(savedResponse?.essay_text || '');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setText(savedResponse?.essay_text || '');
  }, [question.id]);

  const minWords = Math.max(80, Number(question.min_words || 150));
  const maxWords = Math.max(minWords + 80, Number(question.max_words || 350));
  const isEmailScenario = question.category === 'EMAIL_WRITING' || /email/i.test(question.title || '');

  const wordCount = useMemo(() => countEssayWords(text), [text]);
  const charCount = text.length;
  const paragraphCount = useMemo(
    () => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).length,
    [text]
  );

  const lengthProgressPct = Math.min(100, Math.round((wordCount / minWords) * 100));
  const isInTargetBand = wordCount >= minWords && wordCount <= maxWords;
  const isOverLimit = wordCount > maxWords;

  const handleChange = (val: string) => {
    setText(val);
    onUpdateEssay(val, countEssayWords(val));
  };

  const handleClear = () => {
    setText('');
    onClearEssay();
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    if (!disableExternalPaste) return;
    e.preventDefault();
    e.stopPropagation();
    onExternalPasteBlocked?.();
  };

  return (
    <div className="h-full flex-1 flex flex-col min-h-0 bg-white dark:bg-[#151618] rounded-xl sm:rounded-2xl border border-gray-200 dark:border-[#25262a] shadow-sm overflow-hidden animate-fadeIn">
      {/* Header Bar */}
      <div className="px-4 sm:px-5 py-2.5 sm:py-3 border-b border-gray-200 dark:border-[#25262a] flex items-center justify-between bg-gray-50/70 dark:bg-[#18191c] shrink-0">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            {isEmailScenario ? <Mail className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
            {isEmailScenario ? `Email Writing ${questionIndex + 1}` : `Essay Writing ${questionIndex + 1}`}
            {totalQuestions > 1 ? ` / ${totalQuestions}` : ''}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400 font-bold hidden sm:inline">
            {sectionName || 'Written Communication Assessment'}
          </span>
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

      {/* Main Split Body */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-[#25262a]">
        {/* Left Pane: Topic Prompt & Evaluation Guidelines */}
        <div className="md:col-span-5 h-full overflow-y-auto space-y-4 p-4 sm:p-5 custom-scrollbar bg-white dark:bg-[#151618]">
          {question.title && (
            <h3 className="font-display text-lg font-black text-gray-900 dark:text-white leading-snug">
              {question.title}
            </h3>
          )}

          <div className="space-y-2">
            <h4 className="text-[11px] font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
              {isEmailScenario ? 'Scenario & Instructions' : 'Topic Prompt'}
            </h4>
            <div className="p-4 rounded-xl bg-gray-50 dark:bg-[#1b1c20] border border-gray-200 dark:border-[#2a2c32] text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
              <QuestionRichContent content={question.statement || question.prompt || ''} disableCopy={disableQuestionCopy} />
            </div>
          </div>

          {/* Rubric Expectations */}
          <div className="p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/20 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Evaluation Criteria</span>
            </div>
            <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-1.5 list-disc pl-4">
              <li>
                <strong>Target Length:</strong> {minWords} – {maxWords} words
              </li>
              {isEmailScenario ? (
                <>
                  <li>Include a concise <strong>Subject:</strong> line, greeting, clear action items, and sign-off.</li>
                  <li>Maintain courteous, precise business tone throughout.</li>
                </>
              ) : (
                <>
                  <li>Structure clearly with Introduction, 1–2 Body paragraphs, and Conclusion.</li>
                  <li>Support claims with concrete reasoning and balanced viewpoints.</li>
                </>
              )}
              <li>Avoid repetitive filler phrasing; use clear transitions and varied vocabulary.</li>
            </ul>
          </div>

          {/* Live Readout Card */}
          <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-[#1c1d20] border border-gray-200 dark:border-[#2b2d31] space-y-2 text-xs">
            <div className="flex items-center justify-between font-bold">
              <span className="text-gray-500">Length Readiness</span>
              <span
                className={`font-mono font-black ${
                  isOverLimit
                    ? 'text-amber-600 dark:text-amber-400'
                    : isInTargetBand
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-indigo-600 dark:text-indigo-400'
                }`}
              >
                {wordCount} / {minWords}+ words
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-[#2a2c32] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  isInTargetBand ? 'bg-emerald-500' : isOverLimit ? 'bg-amber-500' : 'bg-indigo-500'
                }`}
                style={{ width: `${lengthProgressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
              <span>{paragraphCount} paragraph{paragraphCount === 1 ? '' : 's'}</span>
              <span>{charCount} characters</span>
            </div>
          </div>
        </div>

        {/* Right Pane: Clean Distraction-Free Writing Pad */}
        <div className="md:col-span-7 h-full flex flex-col min-h-0 bg-gray-50/50 dark:bg-[#111214]">
          <div className="px-4 py-2.5 bg-white dark:bg-[#18191c] border-b border-gray-200 dark:border-[#25262a] flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 text-xs">
              {isInTargetBand ? (
                <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Target range achieved ({wordCount} words)
                </span>
              ) : isOverLimit ? (
                <span className="inline-flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                  <AlertCircle className="w-3.5 h-3.5" /> Exceeds recommended {maxWords} words ({wordCount})
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 font-semibold text-gray-500 dark:text-gray-400">
                  <FileText className="w-3.5 h-3.5" /> {Math.max(0, minWords - wordCount)} more words to reach minimum target
                </span>
              )}
            </div>

            <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Auto-Saved</span>
            </div>
          </div>

          <div className="flex-1 p-4 flex flex-col min-h-0">
            <textarea
              ref={textareaRef}
              data-exam-authorized-editor="true"
              value={text}
              onChange={(e) => handleChange(e.target.value)}
              onPaste={handlePaste}
              onContextMenu={(e) => {
                if (disableContextMenu) e.preventDefault();
              }}
              spellCheck={false}
              placeholder={
                isEmailScenario
                  ? 'Subject: ...\n\nDear [Name],\n\nWrite your professional response clearly...\n\nBest regards,\n[Your Name]'
                  : 'Write your structured response here. Separate your Introduction, Body paragraphs, and Conclusion with blank lines...'
              }
              className="flex-1 w-full h-full resize-none rounded-xl border border-gray-200 dark:border-[#2a2c32] bg-white dark:bg-[#16171a] text-gray-900 dark:text-gray-100 p-4 text-sm leading-7 font-sans focus:outline-none focus:ring-2 focus:ring-indigo-500/40 custom-scrollbar"
            />
          </div>
        </div>
      </div>

      {/* Bottom Control Toolbar */}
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
            onClick={handleClear}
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
    </div>
  );
}
