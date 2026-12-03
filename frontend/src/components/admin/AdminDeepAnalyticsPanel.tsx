import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Globe,
  ShieldAlert,
  Building2,
  Briefcase,
  Terminal,
  RefreshCw,
  AlertCircle,
  SearchX,
  Repeat,
} from 'lucide-react';
import { adminService } from '@/services/admin.service';
import type { AdminDeepAnalytics, CollegeHealthRow } from '@/types/analytics';

function getCollegeRiskBadge(c: CollegeHealthRow): { label: string; cls: string } {
  if (c.contract_status === 'EXPIRED' || (c.days_to_expiry !== null && c.days_to_expiry < 0)) {
    return {
      label: 'Expired',
      cls: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    };
  }
  if (c.days_to_expiry !== null && c.days_to_expiry <= 30) {
    return {
      label: `Expiring (${c.days_to_expiry}d)`,
      cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    };
  }
  if (c.enrolled_students > 0 && c.active_students === 0) {
    return {
      label: 'Low Usage Risk',
      cls: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30',
    };
  }
  return {
    label: 'Healthy',
    cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  };
}

export default function AdminDeepAnalyticsPanel() {
  const [daysBack, setDaysBack] = useState<7 | 30 | 90>(30);

  const { data, isLoading, error, refetch, isFetching } = useQuery<AdminDeepAnalytics | null>({
    queryKey: ['admin-deep-analytics', daysBack],
    queryFn: () => adminService.getDeepAnalytics(daysBack),
    staleTime: 60 * 1000,
    retry: false,
  });

  return (
    <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 space-y-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
        <div className="space-y-0.5">
          <h3 className="font-display text-base font-bold text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Acquisition, Payment Health/LTV, B2B College Risk, Jobs &amp; Compiler Friction</span>
          </h3>
          <p className="text-xs text-[#747878] dark:text-[#a6adbb]">
            Full-funnel intelligence across traffic sources, buyer lifetime value, institutional seat activity, job search gaps, and IDE health.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {([7, 30, 90] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDaysBack(d)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                daysBack === d
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-[#F8F9FA] dark:bg-[#141517] text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-white'
              }`}
            >
              {d}d
            </button>
          ))}
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            title="Refresh deep analytics"
            className="p-2 rounded-full bg-[#F8F9FA] dark:bg-[#141517] text-[#747878] hover:text-[#1f1b17] dark:hover:text-white transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="py-10 text-center text-xs text-[#747878] dark:text-[#a6adbb]">
          Loading attribution, college health, and friction telemetry...
        </div>
      ) : error || !data ? (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs">
            <p className="font-bold text-[#1f1b17] dark:text-[#e3e3e3]">
              Deep Analytics RPC unavailable in Supabase
            </p>
            {(error as any)?.message && (
              <p className="font-mono text-[11px] text-rose-700 dark:text-rose-300 bg-rose-500/10 px-2 py-1 rounded">
                Error: {String((error as any).message)}
              </p>
            )}
            <p className="text-[#747878] dark:text-[#a6adbb]">
              Run the latest <code className="px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10">database/migrations/ADD_USAGE_AND_RETENTION_ANALYTICS.sql</code> in the Supabase SQL Editor and click Refresh.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* 1. Payment Health & Buyer LTV */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
              <Repeat className="w-3.5 h-3.5 text-emerald-500" />
              <span>Buyer LTV &amp; Payment Health ({daysBack}d)</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">Unique Buyers</span>
                <div className="font-display text-xl font-black text-[#1f1b17] dark:text-[#e3e3e3] mt-1">
                  {data.payment_health.total_unique_buyers}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">Repeat Buyers (2+)</span>
                <div className="font-display text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                  {data.payment_health.repeat_buyers}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">₹59 -&gt; Pass Upgrades</span>
                <div className="font-display text-xl font-black text-purple-600 dark:text-purple-400 mt-1">
                  {data.payment_health.paper_to_pass_upgrades}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">Median Days to Buy</span>
                <div className="font-display text-xl font-black text-blue-600 dark:text-blue-400 mt-1">
                  {data.payment_health.median_days_to_purchase}d
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">Abandoned (&gt;1h)</span>
                <div className="font-display text-xl font-black text-amber-600 dark:text-amber-400 mt-1">
                  {data.payment_health.abandoned_orders}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">Failed / Refund / Dispute</span>
                <div className="font-display text-xl font-black text-rose-600 dark:text-rose-400 mt-1">
                  {data.payment_health.failed_orders} / {data.payment_health.refunded_orders} / {data.payment_health.disputed_orders}
                </div>
              </div>
            </div>
          </div>

          {/* 2. Acquisition Attribution + Compiler Friction */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Acquisition Channels */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-500" />
                <span>Acquisition Channels (Traffic -&gt; Signups -&gt; Revenue)</span>
              </h4>
              {data.acquisition.length === 0 ? (
                <div className="p-5 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] text-xs text-[#747878] dark:text-[#a6adbb]">
                  No first-touch attribution rows captured yet.
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-[#E9ECEF] dark:border-[#2b2d31]">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-[#F8F9FA] dark:bg-[#141517] text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb]">
                      <tr>
                        <th className="py-2.5 px-3">Channel</th>
                        <th className="py-2.5 px-3 text-right">Visitors</th>
                        <th className="py-2.5 px-3 text-right">Signups</th>
                        <th className="py-2.5 px-3 text-right">Orders</th>
                        <th className="py-2.5 px-3 text-right">Revenue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31]">
                      {data.acquisition.map((row) => (
                        <tr key={row.channel}>
                          <td className="py-2.5 px-3 font-bold text-[#1f1b17] dark:text-[#e3e3e3] uppercase">
                            {row.channel}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">{row.visitors}</td>
                          <td className="py-2.5 px-3 text-right font-mono text-blue-600 dark:text-blue-400">{row.signups}</td>
                          <td className="py-2.5 px-3 text-right font-mono">{row.paid_orders}</td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                            ₹{Number(row.revenue || 0).toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Compiler Health & Language Split */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#FD4A32]" />
                <span>Compiler Health, Language Split &amp; Learning Friction</span>
              </h4>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                  <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb] flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3 text-rose-500" /> Overloads
                  </span>
                  <div className="font-display text-lg font-black text-rose-600 dark:text-rose-400 mt-0.5">
                    {data.tech_friction.compiler_overloads}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                  <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">Code Runs/Pass</span>
                  <div className="font-display text-lg font-black text-[#1f1b17] dark:text-[#e3e3e3] mt-0.5">
                    {data.tech_friction.code_runs} / {data.tech_friction.code_accepts}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                  <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">Aptitude Reveals</span>
                  <div className="font-display text-lg font-black text-amber-600 dark:text-amber-400 mt-0.5">
                    {data.tech_friction.aptitude_reveals}
                  </div>
                </div>
              </div>

              {data.tech_friction.language_split.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {data.tech_friction.language_split.map((lang) => (
                    <div
                      key={lang.language}
                      className="px-3 py-1.5 rounded-xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31] text-xs font-semibold flex items-center gap-2"
                    >
                      <span className="uppercase font-bold text-[#1f1b17] dark:text-white">{lang.language}</span>
                      <span className="font-mono text-[#747878] dark:text-[#a6adbb]">
                        {lang.runs} runs · {lang.passes} passed
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 3. Jobs Demand & Zero-Result Searches */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-amber-500" />
              <span>Jobs Board Demand, Auth Gates &amp; Zero-Result Searches ({daysBack}d)</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { label: 'Job Views', val: data.jobs_intel.job_views },
                { label: 'Apply Clicks', val: data.jobs_intel.job_applies },
                { label: 'Jobs Saved', val: data.jobs_intel.job_saves },
                { label: 'Auth Gates Hit', val: data.jobs_intel.auth_gates_shown },
                { label: 'Zero-Result Searches', val: data.jobs_intel.zero_result_count },
              ].map((m) => (
                <div key={m.label} className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                  <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">{m.label}</span>
                  <div className="font-display text-lg font-black text-[#1f1b17] dark:text-[#e3e3e3] mt-0.5">{m.val}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {data.jobs_intel.top_jobs.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31] space-y-2">
                  <span className="text-[11px] font-bold uppercase text-[#747878] dark:text-[#a6adbb] block">
                    Top Viewed / Applied Jobs
                  </span>
                  <div className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31] text-xs">
                    {data.jobs_intel.top_jobs.slice(0, 6).map((j, idx) => (
                      <div key={`${j.company}-${j.title}-${idx}`} className="py-2 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="font-bold text-[#1f1b17] dark:text-[#e3e3e3] truncate block">{j.title}</span>
                          <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">{j.company}</span>
                        </div>
                        <span className="font-mono text-[11px] shrink-0 text-emerald-600 dark:text-emerald-400 font-bold">
                          {j.views}v / {j.applies}a
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {data.jobs_intel.zero_result_queries.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31] space-y-2">
                  <span className="text-[11px] font-bold uppercase text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                    <SearchX className="w-3.5 h-3.5" /> Unfulfilled Job Searches (0 Results)
                  </span>
                  <div className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31] text-xs">
                    {data.jobs_intel.zero_result_queries.slice(0, 6).map((zq, idx) => (
                      <div key={`${zq.query_text}-${zq.location_text}-${idx}`} className="py-2 flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#1f1b17] dark:text-[#e3e3e3]">
                          "{zq.query_text}" <span className="text-[#747878]">in {zq.location_text}</span>
                        </span>
                        <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{zq.hits}x</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 4. B2B College Engagement & Churn Risk */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#FD4A32]" />
              <span>B2B College Engagement &amp; Renewal Health ({daysBack}d)</span>
            </h4>
            {data.colleges.length === 0 ? (
              <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] text-xs text-[#747878] dark:text-[#a6adbb]">
                No institutional colleges onboarded yet.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-[#E9ECEF] dark:border-[#2b2d31]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-[#F8F9FA] dark:bg-[#141517] text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb]">
                    <tr>
                      <th className="py-2.5 px-3">College</th>
                      <th className="py-2.5 px-3 text-right">Seats Used</th>
                      <th className="py-2.5 px-3 text-right">Active ({daysBack}d)</th>
                      <th className="py-2.5 px-3 text-right">Study Hrs</th>
                      <th className="py-2.5 px-3 text-right">Mock Exams / Submits</th>
                      <th className="py-2.5 px-3 text-right">Health</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31]">
                    {data.colleges.map((col) => {
                      const badge = getCollegeRiskBadge(col);
                      return (
                        <tr key={col.college_id}>
                          <td className="py-2.5 px-3">
                            <span className="font-bold text-[#1f1b17] dark:text-[#e3e3e3] block">{col.college_name}</span>
                            <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">{col.code}</span>
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">
                            {col.enrolled_students} / {col.max_licenses}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono font-bold text-blue-600 dark:text-blue-400">
                            {col.active_students}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono">{col.study_hours}h</td>
                          <td className="py-2.5 px-3 text-right font-mono">
                            {col.exams_conducted} / {col.exam_submissions}
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <span className={`px-2 py-0.5 rounded-md border text-[10px] font-bold ${badge.cls}`}>
                              {badge.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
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
