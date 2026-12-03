import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Activity,
  Clock,
  Users,
  TrendingUp,
  Layers,
  Target,
  BarChart3,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';
import { adminService } from '@/services/admin.service';
import { getModuleLabel } from '@/utils/moduleTaxonomy';
import type { AdminRetentionMetrics } from '@/types/analytics';

function pctBadgeClass(pct: number | null | undefined): string {
  const val = Number(pct || 0);
  if (val >= 35) return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
  if (val >= 15) return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
  if (val > 0) return 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30';
  return 'bg-[#F8F9FA] dark:bg-[#141517] text-[#747878] dark:text-[#a6adbb] border-[#E9ECEF] dark:border-[#2b2d31]';
}

export default function AdminRetentionPanel() {
  const [daysBack, setDaysBack] = useState<7 | 30 | 90>(30);

  const { data, isLoading, error, refetch, isFetching } = useQuery<AdminRetentionMetrics | null>({
    queryKey: ['admin-retention-metrics', daysBack],
    queryFn: () => adminService.getRetentionMetrics(daysBack),
    staleTime: 60 * 1000,
    retry: false,
  });

  const maxModuleHours = Math.max(
    0.1,
    ...(data?.modules || []).map((m) => Number(m.total_hours) || 0)
  );

  const examCompletionPct =
    data && data.funnels.exam_started > 0
      ? Math.round((data.funnels.exam_submitted / data.funnels.exam_started) * 100)
      : 0;

  const checkoutConversionPct =
    data && data.funnels.paywall_viewed > 0
      ? Math.round((data.funnels.checkout_started / data.funnels.paywall_viewed) * 100)
      : 0;

  return (
    <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 space-y-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
        <div className="space-y-0.5">
          <h3 className="font-display text-base font-bold text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#FD4A32]" />
            <span>User Retention, Feature Popularity &amp; Active Time Spent</span>
          </h3>
          <p className="text-xs text-[#747878] dark:text-[#a6adbb]">
            Measures real active focus time (idle &amp; hidden tabs paused), D1/D7/D30 cohorts, and module funnels.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {([7, 30, 90] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDaysBack(d)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                daysBack === d
                  ? 'bg-[#FD4A32] text-white shadow-xs'
                  : 'bg-[#F8F9FA] dark:bg-[#141517] text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-white'
              }`}
            >
              {d}d
            </button>
          ))}
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            title="Refresh metrics"
            className="p-2 rounded-full bg-[#F8F9FA] dark:bg-[#141517] text-[#747878] hover:text-[#1f1b17] dark:hover:text-white transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="py-10 text-center text-xs text-[#747878] dark:text-[#a6adbb]">
          Loading usage &amp; retention intelligence...
        </div>
      ) : error || !data ? (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs">
            <p className="font-bold text-[#1f1b17] dark:text-[#e3e3e3]">
              Retention RPC unavailable in Supabase
            </p>
            {(error as any)?.message && (
              <p className="font-mono text-[11px] text-rose-700 dark:text-rose-300 bg-rose-500/10 px-2 py-1 rounded">
                Error: {String((error as any).message)}
              </p>
            )}
            <p className="text-[#747878] dark:text-[#a6adbb]">
              Run the latest <code className="px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">database/migrations/ADD_USAGE_AND_RETENTION_ANALYTICS.sql</code> in your Supabase SQL Editor (includes <code className="px-1 py-0.5 rounded bg-black/5 dark:bg-white/10">NOTIFY pgrst, &apos;reload schema&apos;;</code> and updated <code className="px-1 py-0.5 rounded bg-black/5 dark:bg-white/10">is_admin()</code>) and click Refresh.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Top KPI Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1">
                <Users className="w-3 h-3 text-[#FD4A32]" /> DAU
              </span>
              <div className="font-display text-2xl font-black text-[#1f1b17] dark:text-[#e3e3e3] mt-1">{data.dau}</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] block">
                WAU (7d)
              </span>
              <div className="font-display text-2xl font-black text-[#1f1b17] dark:text-[#e3e3e3] mt-1">{data.wau}</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] block">
                MAU (30d)
              </span>
              <div className="font-display text-2xl font-black text-[#1f1b17] dark:text-[#e3e3e3] mt-1">{data.mau}</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-emerald-500" /> Stickiness
              </span>
              <div className="font-display text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                {data.stickiness_pct}%
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1">
                <Clock className="w-3 h-3 text-blue-500" /> Avg Time / Day
              </span>
              <div className="font-display text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">
                {data.avg_daily_minutes}m
              </div>
              <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">{data.total_hours}h total</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1">
                <Target className="w-3 h-3 text-purple-500" /> 24h Activation
              </span>
              <div className="font-display text-2xl font-black text-purple-600 dark:text-purple-400 mt-1">
                {data.activation_rate_pct}%
              </div>
            </div>
          </div>

          {/* Module Popularity & Time Spent + Funnels */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Module Breakdown (2 cols) */}
            <div className="lg:col-span-2 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#FD4A32]" />
                  <span>Most Used Modules &amp; Time Spent ({daysBack}d)</span>
                </h4>
              </div>

              {data.modules.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] text-center text-xs text-[#747878] dark:text-[#a6adbb]">
                  No active session telemetry recorded in the last {daysBack} days yet.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {data.modules.map((m) => {
                    const widthPct = Math.max(4, Math.min(100, (Number(m.total_hours) / maxModuleHours) * 100));
                    return (
                      <div
                        key={m.module_id}
                        className="p-3.5 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31] space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#1f1b17] dark:text-[#e3e3e3]">
                            {getModuleLabel(m.module_id)}
                          </span>
                          <div className="flex items-center gap-3 text-[11px] font-semibold text-[#747878] dark:text-[#a6adbb]">
                            <span>{m.unique_users} users</span>
                            <span>{m.total_visits} visits</span>
                            <span>{m.avg_minutes_per_visit ?? 0}m avg/visit</span>
                            <span className="font-mono font-bold text-[#FD4A32]">{m.total_hours}h</span>
                          </div>
                        </div>
                        <div className="h-2 rounded-full bg-[#E9ECEF] dark:bg-[#2b2d31] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#FD4A32] to-amber-500"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Milestone Funnels (1 col) */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-purple-500" />
                <span>Key Action Funnels ({daysBack}d)</span>
              </h4>
              <div className="space-y-2">
                {[
                  { label: 'Aptitude Qs Solved', val: data.funnels.aptitude_solved },
                  { label: 'Coding Problems Accepted', val: data.funnels.code_accepted },
                  { label: 'SQL Queries Passed', val: data.funnels.sql_passed },
                  { label: 'Interview Qs Mastered', val: data.funnels.interview_mastered },
                  {
                    label: 'Mock Exams Started -> Submitted',
                    val: `${data.funnels.exam_started} -> ${data.funnels.exam_submitted} (${examCompletionPct}%)`,
                  },
                  { label: 'Job Apply Clicks', val: data.funnels.job_apply_clicked },
                  {
                    label: 'Paywall -> Checkout Started',
                    val: `${data.funnels.paywall_viewed} -> ${data.funnels.checkout_started} (${checkoutConversionPct}%)`,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31] flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-semibold text-[#444748] dark:text-[#a6adbb]">{item.label}</span>
                    <span className="font-mono text-xs font-black text-[#1f1b17] dark:text-[#e3e3e3]">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Weekly Cohort Retention Table */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb]">
              Weekly Signup Retention Cohorts (D1 / D7 / D30)
            </h4>
            {data.cohorts.length === 0 ? (
              <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] text-xs text-[#747878] dark:text-[#a6adbb]">
                Cohort percentages will populate automatically as new signups return on Days 1, 7, and 30.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E9ECEF] dark:border-[#2b2d31] text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb]">
                      <th className="py-2 pr-4">Cohort Week</th>
                      <th className="py-2 px-3">Signups</th>
                      <th className="py-2 px-3">Day 1</th>
                      <th className="py-2 px-3">Day 7</th>
                      <th className="py-2 px-3">Day 30</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31] text-xs">
                    {data.cohorts.map((row) => (
                      <tr key={row.cohort_week}>
                        <td className="py-2.5 pr-4 font-mono font-bold text-[#1f1b17] dark:text-[#e3e3e3]">
                          {row.cohort_week}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-[#444748] dark:text-[#a6adbb]">
                          {row.cohort_size}
                        </td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded-md border font-mono text-[11px] font-bold ${pctBadgeClass(row.d1_pct)}`}>
                            {row.d1_pct ?? 0}%
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded-md border font-mono text-[11px] font-bold ${pctBadgeClass(row.d7_pct)}`}>
                            {row.d7_pct ?? 0}%
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded-md border font-mono text-[11px] font-bold ${pctBadgeClass(row.d30_pct)}`}>
                            {row.d30_pct ?? 0}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
