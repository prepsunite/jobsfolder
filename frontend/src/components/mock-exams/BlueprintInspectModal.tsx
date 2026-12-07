import { Layers, X, ShieldCheck, ArrowRight } from 'lucide-react';
import { getBlueprintSectionDomain } from '@/services/mockExamBlueprint.service';
import type { MockExamTemplate } from '@/types/tpo';

interface BlueprintInspectModalProps {
  blueprint: MockExamTemplate | null;
  onClose: () => void;
  primaryActionLabel?: string;
  onPrimaryAction?: (bp: MockExamTemplate) => void;
}

export default function BlueprintInspectModal({
  blueprint,
  onClose,
  primaryActionLabel,
  onPrimaryAction,
}: BlueprintInspectModalProps) {
  if (!blueprint) return null;

  const totalQuestions = blueprint.sections.reduce((acc, s) => acc + (s.question_count || 0), 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-3xl my-6 p-5 sm:p-7 rounded-2xl bg-white dark:bg-[#141414] border border-slate-300 dark:border-[#27292e] shadow-2xl space-y-5">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200 dark:border-[#252830]">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FD4A32]/10 text-[#FD4A32]">
                {blueprint.target_company}
              </span>
              {blueprint.badge && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-[#22242a] text-gray-600 dark:text-gray-300">
                  {blueprint.badge}
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white font-display mt-1">
              {blueprint.name}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {blueprint.description}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close pattern breakdown"
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-[#202228] text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-[#18191c] border border-slate-300 dark:border-[#27292e] text-center text-xs shadow-2xs">
          <div>
            <div className="text-[10px] uppercase font-bold text-gray-400">Total Sections</div>
            <div className="font-bold text-sm text-gray-900 dark:text-white font-mono mt-0.5">
              {blueprint.sections.length}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-gray-400">Total Questions</div>
            <div className="font-bold text-sm text-gray-900 dark:text-white font-mono mt-0.5">
              {totalQuestions} Qs
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-gray-400">Total Duration</div>
            <div className="font-bold text-sm text-[#FD4A32] font-mono mt-0.5">
              {blueprint.duration_minutes} Mins
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-gray-400">Passing Cutoff</div>
            <div className="font-bold text-sm text-emerald-500 font-mono mt-0.5">
              {blueprint.passing_percentage}%
            </div>
          </div>
        </div>

        {/* Sections Detailed Breakdown */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#FD4A32]" />
            Section-by-Section Examination Rules
          </h4>

          <div className="space-y-2.5 max-h-[42vh] overflow-y-auto pr-1 custom-scrollbar">
            {blueprint.sections.map((sec, idx) => {
              const domain = getBlueprintSectionDomain(sec);
              const isCoding = domain === 'CODING' || domain === 'SQL';
              const isEssay = domain === 'ESSAY';
              const isTech = domain === 'TECHNICAL_MCQ';

              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#18191c]/70 border border-slate-300 dark:border-[#282a32] space-y-2 shadow-2xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 ${
                          isCoding
                            ? 'bg-blue-600'
                            : isEssay
                            ? 'bg-indigo-600'
                            : isTech
                            ? 'bg-violet-600'
                            : 'bg-amber-600'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-gray-900 dark:text-white">
                        {sec.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] font-mono text-gray-500 flex-wrap">
                      <span className="font-bold text-gray-900 dark:text-gray-200">
                        {sec.question_count} Questions
                      </span>
                      <span>•</span>
                      <span>{sec.duration_minutes} mins</span>
                      <span>•</span>
                      <span>{sec.marks_per_correct} mark(s)</span>
                      {sec.negative_marking > 0 && (
                        <span className="text-red-500">(-{sec.negative_marking})</span>
                      )}
                    </div>
                  </div>

                  {sec.topic_ids && sec.topic_ids.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-1 pt-1">
                      <span className="text-[10px] text-gray-400 font-bold uppercase">Topics:</span>
                      {sec.topic_ids.map(tid => (
                        <span
                          key={tid}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-white dark:bg-[#202228] border border-slate-300 dark:border-[#2f323c] text-gray-700 dark:text-gray-300 font-mono shadow-2xs"
                        >
                          {tid}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[10px] text-gray-400 italic">
                      Auto-samples questions across the full domain pool.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Anti-Cheat & Proctoring Rules */}
        <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#18191c]/50 border border-slate-300 dark:border-[#282a32] space-y-1.5 shadow-2xs">
          <h5 className="text-[11px] font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            Anti-Cheat &amp; Examination Security Rules
          </h5>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-gray-600 dark:text-gray-400 font-mono">
            <div>
              Fullscreen:{' '}
              <strong className="text-gray-900 dark:text-white">
                {blueprint.enable_fullscreen_lock ? 'Enforced' : 'Off'}
              </strong>
            </div>
            <div>
              Tab Switches:{' '}
              <strong className="text-gray-900 dark:text-white">
                {blueprint.max_tab_switches_allowed || 3} Max
              </strong>
            </div>
            <div>
              Random Sampling:{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">Dynamic Bank</strong>
            </div>
            <div>
              Shuffled:{' '}
              <strong className="text-gray-900 dark:text-white">
                {blueprint.shuffle_questions ? 'Yes' : 'No'}
              </strong>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-slate-200 dark:border-[#252830] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-[#2c2f38] hover:bg-slate-100 dark:hover:bg-[#1c1d22] text-gray-700 dark:text-gray-300 text-xs font-bold transition-colors cursor-pointer"
          >
            Close
          </button>
          {primaryActionLabel && onPrimaryAction && (
            <button
              type="button"
              onClick={() => onPrimaryAction(blueprint)}
              className="px-4 py-2 rounded-xl bg-[#FD4A32] hover:bg-[#e03e28] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <span>{primaryActionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
