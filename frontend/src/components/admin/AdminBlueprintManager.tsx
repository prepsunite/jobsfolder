import React, { useState, useMemo } from 'react';
import { Link, useLocation } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Layers,
  Copy,
  Clock,
  Code2,
  BookOpen,
  Search,
  RotateCcw,
  Sparkles,
  Cpu,
  Trash2,
  ShieldCheck,
  Eye,
  ChevronRight,
} from 'lucide-react';
import {
  mockExamBlueprintService,
  getBlueprintSectionDomain,
} from '@/services/mockExamBlueprint.service';
import BlueprintInspectModal from '@/components/mock-exams/BlueprintInspectModal';
import type { MockExamTemplate } from '@/types/tpo';
import { useToast } from '@/contexts/ToastContext';

export default function AdminBlueprintManager() {
  const queryClient = useQueryClient();
  const { toast, confirmModal } = useToast();
  const location = useLocation();
  const isStandaloneRoute = location.pathname.startsWith('/admin/blueprints');

  const [searchFilter, setSearchFilter] = useState('');
  const [inspectingBlueprint, setInspectingBlueprint] = useState<MockExamTemplate | null>(null);

  // Load all blueprints
  const { data: blueprints = [], isLoading } = useQuery<MockExamTemplate[]>({
    queryKey: ['admin-blueprints'],
    queryFn: () => mockExamBlueprintService.getAllBlueprints(),
  });

  // Filtered blueprints
  const filteredBlueprints = useMemo(() => {
    if (!searchFilter.trim()) return blueprints;
    const q = searchFilter.toLowerCase();
    return blueprints.filter(
      b =>
        b.name.toLowerCase().includes(q) ||
        b.target_company.toLowerCase().includes(q) ||
        (b.badge && b.badge.toLowerCase().includes(q))
    );
  }, [blueprints, searchFilter]);

  const handleDuplicate = async (bp: MockExamTemplate) => {
    const clone: MockExamTemplate = {
      ...JSON.parse(JSON.stringify(bp)),
      id: `bp-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      name: `${bp.name} (Copy)`,
      is_default: false,
    };
    try {
      await mockExamBlueprintService.saveBlueprint(clone);
      queryClient.invalidateQueries({ queryKey: ['admin-blueprints'] });
      toast.success(`Duplicated "${bp.name}" successfully.`);
    } catch (e: any) {
      toast.error(e.message || 'Failed to duplicate blueprint.');
    }
  };

  const handleDelete = async (bp: MockExamTemplate) => {
    if (bp.is_default) {
      toast.error('Official enterprise blueprints are protected and cannot be deleted.');
      return;
    }
    const confirmed = await confirmModal({
      title: 'Delete Blueprint Pattern',
      message: `Are you sure you want to delete "${bp.name}"? Students will no longer see this blueprint when generating mock exams.`,
      confirmText: 'Delete Blueprint',
      isDanger: true,
    });
    if (!confirmed) return;
    try {
      await mockExamBlueprintService.deleteBlueprint(bp.id);
      queryClient.invalidateQueries({ queryKey: ['admin-blueprints'] });
      toast.success(`Deleted "${bp.name}".`);
    } catch (e: any) {
      toast.error(e.message || 'Failed to delete blueprint.');
    }
  };

  const handleResetDefaults = async () => {
    const confirmed = await confirmModal({
      title: 'Restore Default Blueprints',
      message: 'Reset all blueprints to official defaults (Aptitude-Only, Technical-Only, TCS NQT New Pattern)?',
      confirmText: 'Reset to Defaults',
      isDanger: false,
    });
    if (!confirmed) return;
    try {
      await mockExamBlueprintService.resetToDefaults();
      queryClient.invalidateQueries({ queryKey: ['admin-blueprints'] });
      toast.success('Restored all blueprints to official industry defaults.');
    } catch (e: any) {
      toast.error(e.message || 'Failed to reset blueprints.');
    }
  };

  const getSectionDomain = getBlueprintSectionDomain;

  return (
    <div className="space-y-6">
      {isStandaloneRoute && (
        <div className="flex items-center gap-2 text-xs text-[#747878] dark:text-[#a6adbb] pt-2">
          <Link
            to="/admin"
            className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors font-semibold flex items-center gap-1"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>Admin Console</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="text-[#1f1b17] dark:text-[#e3e3e3] font-bold">Mock Exam Blueprints</span>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#141414] border border-slate-300 dark:border-[#27292e] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FD4A32]/10 text-[#FD4A32] text-[10px] font-display font-bold uppercase tracking-wider mb-1">
            <Layers className="w-3 h-3" />
            <span>Official Industry Blueprint Catalog</span>
          </div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white font-display">
            Mock Exam Blueprints & Company Patterns
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Standardized, battle-tested company drive patterns. Active blueprints determine test generation for students with zero client-side lag.
          </p>
          <div className="mt-2 text-[11px] text-amber-700 dark:text-amber-300/90 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 px-3 py-1.5 rounded-xl inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>
              <strong>Need a new pattern?</strong> Share the questions/sections pattern with Antigravity AI to calibrate and add new blueprints directly with zero website bloat.
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-[#2c2f38] bg-slate-50 hover:bg-slate-100 dark:bg-transparent dark:hover:bg-[#1c1d22] text-xs font-semibold text-gray-700 dark:text-gray-300 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>
        </div>
      </div>

      {/* Filter / Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search blueprints by company or pattern name..."
            value={searchFilter}
            onChange={e => setSearchFilter(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-[#141414] border border-slate-300 dark:border-[#27292e] shadow-2xs text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-hidden focus:border-[#FD4A32]"
          />
        </div>
        <span className="text-xs text-gray-500">
          Showing {filteredBlueprints.length} pattern(s)
        </span>
      </div>

      {/* Blueprints Grid */}
      {isLoading ? (
        <div className="py-12 text-center text-xs text-gray-400">Loading blueprints...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBlueprints.map(bp => {
            const totalQuestions = bp.sections.reduce((acc, s) => acc + (Number(s.question_count) || 0), 0);
            const totalMarks = bp.sections.reduce(
              (acc, s) => acc + (Number(s.question_count) || 0) * (Number(s.marks_per_correct) || 1),
              0
            );
            const hasCoding = bp.sections.some(s => s.section_type === 'CODING' || s.section_type === 'SQL' || s.category === 'coding' || s.category === 'sql');
            const hasEssay = bp.sections.some(s => s.section_type === 'ESSAY' || s.category === 'essay');
            const hasTechnicalMcq = bp.sections.some(
              s =>
                s.section_type === 'TECHNICAL_MCQ' ||
                s.category === 'technical-mcqs' ||
                s.category?.startsWith('mcq-') ||
                (s.topic_ids && s.topic_ids.some(t => t.startsWith('mcq-')))
            );

            return (
              <div
                key={bp.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#141414] border border-slate-300 dark:border-[#27292e] flex flex-col justify-between gap-4 hover:border-slate-400 dark:hover:border-[#353840] transition-colors shadow-xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-[#202228] text-gray-700 dark:text-gray-300">
                          {bp.target_company}
                        </span>
                        {bp.badge && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#FD4A32]/10 text-[#FD4A32]">
                            {bp.badge}
                          </span>
                        )}
                        {hasTechnicalMcq && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-500 flex items-center gap-1">
                            <Cpu className="w-2.5 h-2.5" /> Tech MCQs
                          </span>
                        )}
                        {hasCoding && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500 flex items-center gap-1">
                            <Code2 className="w-2.5 h-2.5" /> Coding / SQL
                          </span>
                        )}
                        {hasEssay && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center gap-1">
                            <BookOpen className="w-2.5 h-2.5" /> Essay
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-sm text-gray-900 dark:text-white font-display">
                        {bp.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                    {bp.description || 'Standard multi-section pattern.'}
                  </p>

                  {/* Section Breakdown Chips */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-[#222428]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Sections ({bp.sections.length})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {bp.sections.map((sec, sIdx) => {
                        const d = getSectionDomain(sec);
                        const isCoding = d === 'CODING' || d === 'SQL';
                        const isEssay = d === 'ESSAY';
                        const isTechnical = d === 'TECHNICAL_MCQ';
                        return (
                          <span
                            key={sIdx}
                            className={`text-[10px] font-medium px-2 py-0.5 rounded-md border flex items-center gap-1 ${
                              isCoding
                                ? 'bg-blue-500/5 text-blue-600 dark:text-blue-400 border-blue-500/20'
                                : isEssay
                                ? 'bg-indigo-500/5 text-indigo-600 dark:text-indigo-400 border-indigo-500/20'
                                : isTechnical
                                ? 'bg-violet-500/5 text-violet-600 dark:text-violet-400 border-violet-500/20'
                                : 'bg-slate-50 dark:bg-[#1c1d22] text-gray-700 dark:text-gray-300 border-slate-300 dark:border-[#2c2f38]'
                            }`}
                          >
                            {isCoding ? (
                              <Code2 className="w-2.5 h-2.5" />
                            ) : isTechnical ? (
                              <Cpu className="w-2.5 h-2.5" />
                            ) : (
                              <BookOpen className="w-2.5 h-2.5" />
                            )}
                            {sec.name.split(':')[0].substring(0, 18)} ({sec.question_count} Qs
                            {sec.difficulty && sec.difficulty !== 'ALL' ? ` • ${sec.difficulty}` : ''})
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Footer Metrics & Actions */}
                <div className="pt-3 border-t border-slate-200 dark:border-[#222428] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-[11px] font-mono text-gray-500">
                    <span className="flex items-center gap-1 font-bold text-[#FD4A32]">
                      <Clock className="w-3 h-3" />
                      {bp.duration_minutes}m
                    </span>
                    <span>{totalQuestions} Qs</span>
                    <span>{totalMarks}m</span>
                    <span>Pass {bp.passing_percentage}%</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setInspectingBlueprint(bp)}
                      title="Inspect Pattern Breakdown"
                      className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-[#202228] hover:bg-[#FD4A32] hover:text-white text-gray-700 dark:text-gray-200 text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDuplicate(bp)}
                      title="Duplicate Blueprint"
                      className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-[#202228] text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    {!bp.is_default && (
                      <button
                        type="button"
                        onClick={() => handleDelete(bp)}
                        title="Delete Custom Blueprint"
                        className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lightweight Blueprint Inspection Modal */}
      <BlueprintInspectModal
        blueprint={inspectingBlueprint}
        onClose={() => setInspectingBlueprint(null)}
      />
    </div>
  );
}
