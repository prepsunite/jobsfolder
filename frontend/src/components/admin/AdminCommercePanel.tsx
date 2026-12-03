import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  IndianRupee,
  TrendingUp,
  TrendingDown,
  FileText,
  Clock,
  ShoppingBag,
  Sparkles,
  CreditCard,
  RefreshCw,
} from 'lucide-react';
import { adminService } from '@/services/admin.service';
import {
  computeCommerceAnalyticsFallback,
  formatPlanLabel,
} from '@/utils/commerceAnalytics';
import type { AdminCommerceAnalytics } from '@/types/analytics';

interface AdminCommercePanelProps {
  transactions: Record<string, any>[];
  purchases: Record<string, any>[];
  subscriptions: Record<string, any>[];
  exams: { id: string; name?: string; companySlug?: string; companyName?: string }[];
  companies: { slug: string; name: string }[];
}

function formatHourIst(hour: number): string {
  const h = ((hour % 24) + 24) % 24;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:00 ${suffix} IST`;
}

export default function AdminCommercePanel({
  transactions,
  purchases,
  subscriptions,
  exams,
  companies,
}: AdminCommercePanelProps) {
  const [daysBack, setDaysBack] = useState<7 | 30 | 90>(30);

  const {
    data: rpcData,
    error: rpcError,
    refetch,
    isFetching,
  } = useQuery<AdminCommerceAnalytics | null>({
    queryKey: ['admin-commerce-analytics', daysBack],
    queryFn: () => adminService.getCommerceAnalytics(daysBack),
    staleTime: 60 * 1000,
    retry: false,
  });

  const fallbackData = useMemo(
    () =>
      computeCommerceAnalyticsFallback({
        daysBack,
        transactions,
        purchases,
        subscriptions,
        exams,
        companies,
      }),
    [daysBack, transactions, purchases, subscriptions, exams, companies]
  );

  const analytics = rpcData && !rpcError ? rpcData : fallbackData;
  const isUsingRpc = Boolean(rpcData && !rpcError);

  const maxDailyRev = Math.max(
    1,
    ...(analytics.daily_trend || []).map((d) => Number(d.revenue) || 0)
  );
  const maxPlanRev = Math.max(
    1,
    ...(analytics.plan_mix || []).map((p) => Number(p.revenue) || 0)
  );

  const peakDay = useMemo(() => {
    const sorted = [...(analytics.daily_trend || [])].sort(
      (a, b) => (Number(b.revenue) || 0) - (Number(a.revenue) || 0) || (Number(b.orders) || 0) - (Number(a.orders) || 0)
    );
    return sorted[0] && (sorted[0].revenue > 0 || sorted[0].orders > 0) ? sorted[0] : null;
  }, [analytics.daily_trend]);

  const peakHour = analytics.hourly_distribution?.[0] || null;
  const isPositiveGrowth = analytics.revenue_growth_pct >= 0;

  return (
    <div className="bg-[#ffffff] dark:bg-[#1e1f22] border border-[#E9ECEF] dark:border-[#2b2d31] rounded-[28px] p-6 space-y-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9ECEF] dark:border-[#2b2d31]">
        <div className="space-y-0.5">
          <h3 className="font-display text-base font-bold text-[#1f1b17] dark:text-[#e3e3e3] flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Old Paper Sales, Purchase Velocity &amp; Revenue Intelligence</span>
          </h3>
          <p className="text-xs text-[#747878] dark:text-[#a6adbb]">
            Tracks which exact Old Papers are selling most, when purchases spike, plan mix, and checkout conversion.
            {!isUsingRpc && ` (Live ledger mode${(rpcError as any)?.message ? ` — RPC notice: ${String((rpcError as any).message)}` : ''})`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {([7, 30, 90] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDaysBack(d)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                daysBack === d
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-[#F8F9FA] dark:bg-[#141517] text-[#444748] dark:text-[#a6adbb] hover:text-[#1f1b17] dark:hover:text-white'
              }`}
            >
              {d}d
            </button>
          ))}
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            title="Refresh commerce analytics"
            className="p-2 rounded-full bg-[#F8F9FA] dark:bg-[#141517] text-[#747878] hover:text-[#1f1b17] dark:hover:text-white transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Top Velocity KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] block">
            {daysBack}d Revenue
          </span>
          <div className="font-display text-2xl font-black text-[#1f1b17] dark:text-[#e3e3e3] mt-1">
            ₹{Number(analytics.window_revenue || 0).toLocaleString('en-IN')}
          </div>
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-bold mt-0.5 ${
              isPositiveGrowth ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {isPositiveGrowth ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {isPositiveGrowth ? '+' : ''}
            {analytics.revenue_growth_pct}% vs prior {daysBack}d
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] block">
            Today (IST)
          </span>
          <div className="font-display text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            ₹{Number(analytics.today_revenue || 0).toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
            {analytics.today_orders} order{analytics.today_orders === 1 ? '' : 's'} today
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] block">
            {daysBack}d Orders
          </span>
          <div className="font-display text-2xl font-black text-[#1f1b17] dark:text-[#e3e3e3] mt-1">
            {analytics.window_orders}
          </div>
          <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
            All-time: ₹{Number(analytics.gross_revenue_all_time || 0).toLocaleString('en-IN')}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] block">
            Active Passes
          </span>
          <div className="font-display text-2xl font-black text-purple-600 dark:text-purple-400 mt-1">
            {analytics.active_subscriptions + analytics.active_paper_passes}
          </div>
          <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
            {analytics.active_subscriptions} Pro/Ultra · {analytics.active_paper_passes} Papers
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1">
            <Clock className="w-3 h-3 text-blue-500" /> Peak Time
          </span>
          <div className="font-display text-sm font-black text-blue-600 dark:text-blue-400 mt-1.5">
            {peakHour ? formatHourIst(peakHour.hour_ist) : 'No orders yet'}
          </div>
          <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
            {peakDay ? `Best day: ${peakDay.date} (₹${peakDay.revenue})` : 'Waiting for sales'}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] block">
            Checkout Rate
          </span>
          <div className="font-display text-2xl font-black text-[#FD4A32] mt-1">
            {analytics.checkout_completion_pct}%
          </div>
          <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
            {analytics.orders_paid}/{analytics.orders_created} orders paid
          </span>
        </div>
      </div>

      {/* Daily Revenue & Orders Velocity Chart */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            <span>Daily Purchase &amp; Revenue Trend ({daysBack}d)</span>
          </h4>
          {peakDay && (
            <span className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
              Peak: {peakDay.date} · ₹{Number(peakDay.revenue).toLocaleString('en-IN')} ({peakDay.orders} orders)
            </span>
          )}
        </div>

        <div className="p-4 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
          <div className="flex items-end gap-1 h-28">
            {(analytics.daily_trend || []).map((pt) => {
              const rev = Number(pt.revenue) || 0;
              const heightPct = rev > 0 ? Math.max(8, Math.round((rev / maxDailyRev) * 100)) : 3;
              return (
                <div
                  key={pt.date}
                  title={`${pt.date}: ₹${rev.toLocaleString('en-IN')} (${pt.orders} orders: ${pt.single_paper_orders} papers, ${pt.pass_orders} passes)`}
                  className="flex-1 flex flex-col items-center justify-end h-full group"
                >
                  <div
                    className={`w-full rounded-t-md transition-all ${
                      rev > 0
                        ? 'bg-gradient-to-t from-emerald-600 to-emerald-400 group-hover:from-[#FD4A32] group-hover:to-amber-400'
                        : 'bg-[#E9ECEF] dark:bg-[#2b2d31]'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-[#747878] dark:text-[#a6adbb] mt-2">
            <span>{analytics.daily_trend?.[0]?.date || ''}</span>
            <span>Hover bars for daily order &amp; ₹ revenue breakdown</span>
            <span>{analytics.daily_trend?.[analytics.daily_trend.length - 1]?.date || ''}</span>
          </div>
        </div>
      </div>

      {/* Most Purchased Old Papers + Plan Mix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Purchased Old Papers Leaderboard (2 cols) */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-[#FD4A32]" />
            <span>Most Purchased Old Papers (Exact Exam + Company)</span>
          </h4>

          {analytics.top_papers.length === 0 ? (
            <div className="p-6 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] text-center text-xs text-[#747878] dark:text-[#a6adbb]">
              No individual Old Paper purchases recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[#E9ECEF] dark:border-[#2b2d31]">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-[#F8F9FA] dark:bg-[#141517] text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb]">
                  <tr>
                    <th className="py-2.5 px-3">Company &amp; Old Paper</th>
                    <th className="py-2.5 px-3 text-right">Unlocks</th>
                    <th className="py-2.5 px-3 text-right">{daysBack}d</th>
                    <th className="py-2.5 px-3 text-right">Active</th>
                    <th className="py-2.5 px-3 text-right">Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31]">
                  {analytics.top_papers.map((paper) => (
                    <tr key={paper.exam_id} className="hover:bg-[#F8F9FA]/60 dark:hover:bg-[#141517]/60">
                      <td className="py-2.5 px-3">
                        <span className="font-bold text-[#1f1b17] dark:text-[#e3e3e3] block">
                          {paper.exam_name}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#FD4A32]">
                          {paper.company_name}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-black text-[#1f1b17] dark:text-white">
                        {paper.total_unlocks}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-blue-600 dark:text-blue-400">
                        {paper.window_unlocks}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        {paper.active_unlocks}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-[#1f1b17] dark:text-[#e3e3e3]">
                        ₹{Number(paper.total_revenue || 0).toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Plan / Tier Revenue Mix (1 col) */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-purple-500" />
            <span>Revenue by Plan Tier ({daysBack}d)</span>
          </h4>

          {analytics.plan_mix.length === 0 ? (
            <div className="p-6 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] text-center text-xs text-[#747878] dark:text-[#a6adbb]">
              No completed transactions in the last {daysBack} days.
            </div>
          ) : (
            <div className="space-y-2.5">
              {analytics.plan_mix.map((pm) => {
                const widthPct = Math.max(6, Math.min(100, (Number(pm.revenue) / maxPlanRev) * 100));
                return (
                  <div
                    key={pm.plan_code}
                    className="p-3.5 rounded-2xl bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#1f1b17] dark:text-[#e3e3e3]">
                        {formatPlanLabel(pm.plan_code)}
                      </span>
                      <span className="font-mono font-black text-emerald-600 dark:text-emerald-400">
                        ₹{Number(pm.revenue || 0).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#E9ECEF] dark:bg-[#2b2d31] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-purple-600 dark:bg-purple-400"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-[#747878] dark:text-[#a6adbb] block">
                      {pm.orders} order{pm.orders === 1 ? '' : 's'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* High-Demand Old Papers: Paywall Views vs Actual Purchases */}
      {analytics.paper_demand && analytics.paper_demand.length > 0 && (
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb] flex items-center gap-1.5">
            <ShoppingBag className="w-3.5 h-3.5 text-amber-500" />
            <span>Old Paper Demand vs Conversion ({daysBack}d — Paywall Views -&gt; Checkouts -&gt; Paid)</span>
          </h4>
          <div className="overflow-x-auto rounded-2xl border border-[#E9ECEF] dark:border-[#2b2d31]">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#F8F9FA] dark:bg-[#141517] text-[10px] font-bold uppercase tracking-wider text-[#747878] dark:text-[#a6adbb]">
                <tr>
                  <th className="py-2.5 px-3">Paper / Company</th>
                  <th className="py-2.5 px-3 text-right">Paper Views</th>
                  <th className="py-2.5 px-3 text-right">Paywall Hits</th>
                  <th className="py-2.5 px-3 text-right">Checkouts</th>
                  <th className="py-2.5 px-3 text-right">Paid</th>
                  <th className="py-2.5 px-3 text-right">Conv %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9ECEF] dark:divide-[#2b2d31]">
                {analytics.paper_demand.map((row) => {
                  const convPct =
                    row.paywall_views > 0
                      ? Math.round((row.paid_orders / row.paywall_views) * 100)
                      : 0;
                  return (
                    <tr key={row.exam_id}>
                      <td className="py-2.5 px-3">
                        <span className="font-bold text-[#1f1b17] dark:text-[#e3e3e3] block">
                          {row.exam_name}
                        </span>
                        <span className="text-[10px] text-[#747878] dark:text-[#a6adbb]">
                          {row.company_name}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono">{row.paper_views}</td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-amber-600 dark:text-amber-400">
                        {row.paywall_views}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono">{row.checkouts_started}</td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {row.paid_orders}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F8F9FA] dark:bg-[#141517] border border-[#E9ECEF] dark:border-[#2b2d31]">
                          <Sparkles className="w-3 h-3 text-[#FD4A32]" />
                          {convPct}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
