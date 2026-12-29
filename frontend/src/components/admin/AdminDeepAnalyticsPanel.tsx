import { useState, useMemo } from 'react';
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
  Clock,
  Users,
  MousePointerClick,
  Copy,
  Check,
} from 'lucide-react';
import { adminService } from '@/services/admin.service';
import type { AdminDeepAnalytics, CollegeHealthRow, GuestJobsFunnelAnalytics } from '@/types/analytics';

function formatGuestSeconds(sec: number): string {
  const s = Math.max(0, Math.round(sec || 0));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  if (m < 60) return rem > 0 ? `${m}m ${rem}s` : `${m}m`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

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
  const [funnelSource, setFunnelSource] = useState<'ALL' | 'instagram' | 'direct'>('ALL');
  const [copiedUtm, setCopiedUtm] = useState(false);

  const { data, isLoading, error, refetch, isFetching } = useQuery<AdminDeepAnalytics | null>({
    queryKey: ['admin-deep-analytics', daysBack],
    queryFn: () => adminService.getDeepAnalytics(daysBack),
    staleTime: 60 * 1000,
    retry: false,
  });

  const {
    data: guestFunnelData,
    refetch: refetchGuestFunnel,
    isFetching: isFetchingGuestFunnel,
  } = useQuery<GuestJobsFunnelAnalytics>({
    queryKey: ['admin-guest-jobs-funnel', daysBack],
    queryFn: () => adminService.getGuestJobsFunnelAnalytics(daysBack),
    staleTime: 60 * 1000,
    retry: false,
  });

  const guestFunnelStats = useMemo(() => {
    const allSessions = guestFunnelData?.sessions || [];
    const scoped = allSessions.filter((s) => {
      if (funnelSource === 'instagram') return s.channel === 'instagram';
      if (funnelSource === 'direct') return s.channel === 'direct';
      return true;
    });

    const guestOnly = scoped.filter((s) => s.is_guest);
    const openedListing = guestOnly.filter((s) => s.listings_opened > 0);
    const hitAuthGate = guestOnly.filter((s) => s.auth_gates_hit > 0);
    const converted = scoped.filter((s) => s.converted_signup);

    const totalGuestSeconds = guestOnly.reduce((sum, s) => sum + s.jobs_active_seconds, 0);
    const avgGuestSeconds = guestOnly.length > 0 ? Math.round(totalGuestSeconds / guestOnly.length) : 0;

    let bounceUnder10s = 0;
    let browsing10to60s = 0;
    let engaged60sPlus = 0;
    for (const s of guestOnly) {
      if (s.jobs_active_seconds < 10) bounceUnder10s += 1;
      else if (s.jobs_active_seconds < 60) browsing10to60s += 1;
      else engaged60sPlus += 1;
    }

    const totalListingOpens = guestOnly.reduce((sum, s) => sum + s.listings_opened, 0);
    const instaCount = allSessions.filter((s) => s.channel === 'instagram' && s.is_guest).length;
    const directCount = allSessions.filter((s) => s.channel === 'direct' && s.is_guest).length;

    return {
      scopedCount: scoped.length,
      guestCount: guestOnly.length,
      openedCount: openedListing.length,
      totalListingOpens,
      openRatePct: guestOnly.length > 0 ? Math.round((openedListing.length / guestOnly.length) * 100) : 0,
      gateHitCount: hitAuthGate.length,
      convertedCount: converted.length,
      totalGuestSeconds,
      avgGuestSeconds,
      bounceUnder10s,
      browsing10to60s,
      engaged60sPlus,
      instaCount,
      directCount,
      recentSessions: scoped.slice(0, 25),
    };
  }, [guestFunnelData, funnelSource]);

  const handleCopyInstaLink = () => {
    const link = 'https://mockfolder.com/jobs?utm_source=instagram';
    navigator.clipboard?.writeText(link).catch(() => {});
    setCopiedUtm(true);
    setTimeout(() => setCopiedUtm(false), 2000);
  };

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
            onClick={() => {
              void refetch();
              void refetchGuestFunnel();
            }}
            disabled={isFetching || isFetchingGuestFunnel}
            title="Refresh deep analytics"
            className="p-2 rounded-full bg-[#F8F9FA] dark:bg-[#141517] text-[#747878] hover:text-[#1f1b17] dark:hover:text-white transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetching || isFetchingGuestFunnel ? 'animate-spin' : ''}`} />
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

            {/* 3b. Instagram & Non-Login Guest Jobs Funnel */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h5 className="text-xs font-extrabold uppercase tracking-wider text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#FD4A32]" />
                    <span>Instagram &amp; Non-Login Guest Jobs Funnel ({daysBack}d)</span>
                  </h5>
                  <p className="text-[11px] text-[#747878] dark:text-[#a6adbb]">
                    Tracks unauthenticated link visitors on <code className="px-1 rounded bg-black/5 dark:bg-white/10">/jobs</code>, listing opens, time spent, and signup gate hits.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {([
                    { id: 'ALL', label: 'All Sources' },
                    { id: 'instagram', label: `Instagram (${guestFunnelStats.instaCount})` },
                    { id: 'direct', label: `Direct / IAB (${guestFunnelStats.directCount})` },
                  ] as const).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFunnelSource(tab.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer border ${
                        funnelSource === tab.id
                          ? 'bg-[#FD4A32] text-white border-[#FD4A32]'
                          : 'bg-white dark:bg-[#1e1f22] text-[#747878] dark:text-[#a6adbb] border-[#E9ECEF] dark:border-[#2b2d31] hover:text-[#1f1b17] dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleCopyInstaLink}
                    title="Copy tracked Instagram bio/story URL"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white dark:bg-[#1e1f22] text-blue-600 dark:text-blue-400 border border-[#E9ECEF] dark:border-[#2b2d31] hover:border-blue-400 transition-colors cursor-pointer"
                  >
                    {copiedUtm ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedUtm ? 'Copied IG Link' : 'Copy IG UTM Link'}</span>
                  </button>
                </div>
              </div>

              {/* Funnel KPIs */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                <div className="p-3 rounded-xl bg-white dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31]">
                  <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">Non-Login Guests</span>
                  <div className="font-display text-lg font-black text-[#1f1b17] dark:text-white mt-0.5">
                    {guestFunnelStats.guestCount}
                  </div>
                  <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
                    {guestFunnelStats.scopedCount} total actors
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31]">
                  <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb] flex items-center gap-1">
                    <MousePointerClick className="w-3 h-3 text-blue-500" /> Opened Listing
                  </span>
                  <div className="font-display text-lg font-black text-blue-600 dark:text-blue-400 mt-0.5">
                    {guestFunnelStats.openedCount}{' '}
                    <span className="text-xs font-bold text-[#747878]">({guestFunnelStats.openRatePct}%)</span>
                  </div>
                  <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
                    {guestFunnelStats.totalListingOpens} total opens
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31]">
                  <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-500" /> Avg Time Spent
                  </span>
                  <div className="font-display text-lg font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                    {formatGuestSeconds(guestFunnelStats.avgGuestSeconds)}
                  </div>
                  <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
                    {formatGuestSeconds(guestFunnelStats.totalGuestSeconds)} total guest time
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31]">
                  <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">Hit Apply/Save Gate</span>
                  <div className="font-display text-lg font-black text-amber-600 dark:text-amber-400 mt-0.5">
                    {guestFunnelStats.gateHitCount}
                  </div>
                  <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">prompted to login</span>
                </div>
                <div className="p-3 rounded-xl bg-white dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31]">
                  <span className="text-[10px] font-bold uppercase text-[#747878] dark:text-[#a6adbb]">Converted Signups</span>
                  <div className="font-display text-lg font-black text-purple-600 dark:text-purple-400 mt-0.5">
                    {guestFunnelStats.convertedCount}
                  </div>
                  <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">guest -&gt; logged in</span>
                </div>
              </div>

              {/* Guest Engagement Depth Buckets */}
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="font-bold uppercase tracking-wider text-[10px] text-[#747878] dark:text-[#a6adbb]">
                  Guest Time Depth:
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/25 font-semibold">
                  Bounce (&lt;10s): {guestFunnelStats.bounceUnder10s}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25 font-semibold">
                  Browsing (10s–60s): {guestFunnelStats.browsing10to60s}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 font-semibold">
                  Engaged (60s+): {guestFunnelStats.engaged60sPlus}
                </span>
              </div>

              {/* Recent Non-Login / Attributed Sessions Table */}
              {guestFunnelStats.recentSessions.length === 0 ? (
                <div className="p-4 rounded-xl bg-white dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] text-xs text-[#747878] dark:text-[#a6adbb]">
                  No non-login sessions recorded for this source in the last {daysBack} days. Share{' '}
                  <code className="px-1 py-0.5 rounded bg-black/5 dark:bg-white/10">https://mockfolder.com/jobs?utm_source=instagram</code>{' '}
                  in Instagram to separate Instagram traffic even when the in-app browser drops referrer headers.
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-[#E9ECEF] dark:border-[#2b2d31] bg-white dark:bg-[#1e1f22]">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-[#F8F9FA] dark:bg-[#18191c] text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb]">
                      <tr>
                        <th className="py-2 px-3">Source</th>
                        <th className="py-2 px-3">State</th>
                        <th className="py-2 px-3">Listings Opened</th>
                        <th className="py-2 px-3">Jobs Time</th>
                        <th className="py-2 px-3">Gate Hit</th>
                        <th className="py-2 px-3">Last Seen</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31]">
                      {guestFunnelStats.recentSessions.map((s) => (
                        <tr key={s.actor_key}>
                          <td className="py-2 px-3">
                            <div className="flex flex-col">
                              <span
                                className={`inline-flex w-fit px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                                  s.channel === 'instagram'
                                    ? 'bg-pink-500/15 text-pink-700 dark:text-pink-300 border border-pink-500/30'
                                    : 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20'
                                }`}
                              >
                                {s.channel}
                              </span>
                              <span className="text-[10px] text-[#747878] dark:text-[#a6adbb] truncate max-w-[160px] mt-0.5">
                                {s.referrer_host || s.utm_source || s.landing_path}
                              </span>
                            </div>
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap">
                            {s.is_guest ? (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300">
                                Guest (No Login)
                              </span>
                            ) : s.converted_signup ? (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                                Signed Up
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/15 text-blue-700 dark:text-blue-300">
                                Logged In
                              </span>
                            )}
                          </td>
                          <td className="py-2 px-3">
                            <div className="flex flex-col">
                              <span className="font-mono font-bold text-[#1f1b17] dark:text-white">
                                {s.listings_opened} opened
                              </span>
                              {s.last_job_title && (
                                <span className="text-[10px] text-[#747878] dark:text-[#a6adbb] truncate max-w-[210px]">
                                  {s.last_job_company ? `${s.last_job_company} — ` : ''}
                                  {s.last_job_title}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap">
                            <span
                              className={`font-mono font-bold ${
                                s.jobs_active_seconds >= 60
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : s.jobs_active_seconds >= 10
                                    ? 'text-amber-600 dark:text-amber-400'
                                    : 'text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {formatGuestSeconds(s.jobs_active_seconds)}
                            </span>
                            {s.total_active_seconds > s.jobs_active_seconds && (
                              <span className="block text-[10px] text-[#747878] dark:text-[#a6adbb]">
                                {formatGuestSeconds(s.total_active_seconds)} site total
                              </span>
                            )}
                          </td>
                          <td className="py-2 px-3 font-mono text-[11px]">
                            {s.auth_gates_hit > 0 ? (
                              <span className="text-amber-600 dark:text-amber-400 font-bold">{s.auth_gates_hit}x</span>
                            ) : (
                              <span className="text-[#747878]">—</span>
                            )}
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap text-[11px] text-[#747878] dark:text-[#a6adbb]">
                            {s.last_seen_at ? new Date(s.last_seen_at).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }) : '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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
