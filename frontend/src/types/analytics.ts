export interface ModuleUsageMetric {
  module_id: string;
  unique_users: number;
  signed_in_users: number;
  total_visits: number;
  total_actions: number;
  total_hours: number;
  avg_minutes_per_visit: number | null;
}

export interface DailyUsageTrendPoint {
  usage_date: string;
  active_users: number;
  total_hours: number;
}

export interface RetentionCohortRow {
  cohort_week: string;
  cohort_size: number;
  d1_pct: number | null;
  d7_pct: number | null;
  d30_pct: number | null;
}

export interface ProductFunnelCounts {
  aptitude_solved: number;
  code_accepted: number;
  sql_passed: number;
  interview_mastered: number;
  exam_started: number;
  exam_submitted: number;
  job_apply_clicked: number;
  paywall_viewed: number;
  checkout_started: number;
}

export interface AdminRetentionMetrics {
  window_days: number;
  dau: number;
  wau: number;
  mau: number;
  stickiness_pct: number;
  avg_daily_minutes: number;
  total_hours: number;
  activation_rate_pct: number;
  modules: ModuleUsageMetric[];
  daily_trend: DailyUsageTrendPoint[];
  cohorts: RetentionCohortRow[];
  funnels: ProductFunnelCounts;
}

export interface CommerceDailyTrendPoint {
  date: string;
  revenue: number;
  orders: number;
  single_paper_orders: number;
  pass_orders: number;
}

export interface CommerceHourlyPoint {
  hour_ist: number;
  orders: number;
  revenue: number;
}

export interface TopPurchasedPaperRow {
  exam_id: string;
  exam_name: string;
  company_slug: string;
  company_name: string;
  total_unlocks: number;
  active_unlocks: number;
  window_unlocks: number;
  total_revenue: number;
  last_purchased_at: string | null;
}

export interface PlanMixRow {
  plan_code: string;
  orders: number;
  revenue: number;
}

export interface PaperDemandConversionRow {
  exam_id: string;
  exam_name: string;
  company_name: string;
  paper_views: number;
  paywall_views: number;
  checkouts_started: number;
  paid_orders: number;
  paid_revenue: number;
}

export interface AdminCommerceAnalytics {
  window_days: number;
  gross_revenue_all_time: number;
  window_revenue: number;
  prev_window_revenue: number;
  revenue_growth_pct: number;
  today_revenue: number;
  today_orders: number;
  window_orders: number;
  orders_created: number;
  orders_paid: number;
  checkout_completion_pct: number;
  active_subscriptions: number;
  active_paper_passes: number;
  daily_trend: CommerceDailyTrendPoint[];
  hourly_distribution: CommerceHourlyPoint[];
  top_papers: TopPurchasedPaperRow[];
  plan_mix: PlanMixRow[];
  paper_demand: PaperDemandConversionRow[];
}

export interface AcquisitionChannelRow {
  channel: string;
  visitors: number;
  signups: number;
  paid_orders: number;
  revenue: number;
}

export interface PaymentHealthAndLtv {
  failed_orders: number;
  refunded_orders: number;
  disputed_orders: number;
  abandoned_orders: number;
  repeat_buyers: number;
  paper_to_pass_upgrades: number;
  total_unique_buyers: number;
  median_days_to_purchase: number;
}

export interface CollegeHealthRow {
  college_id: string;
  college_name: string;
  code: string;
  contract_status: string;
  max_licenses: number;
  enrolled_students: number;
  active_students: number;
  study_hours: number;
  exams_conducted: number;
  exam_submissions: number;
  days_to_expiry: number | null;
}

export interface JobsDemandIntel {
  job_views: number;
  job_applies: number;
  job_saves: number;
  auth_gates_shown: number;
  zero_result_count: number;
  top_jobs: { company: string; title: string; views: number; applies: number }[];
  zero_result_queries: { query_text: string; location_text: string; hits: number }[];
}

export interface TechFrictionIntel {
  compiler_overloads: number;
  aptitude_reveals: number;
  code_runs: number;
  code_accepts: number;
  sql_runs: number;
  sql_passes: number;
  language_split: { language: string; runs: number; passes: number }[];
}

export interface AdminDeepAnalytics {
  window_days: number;
  acquisition: AcquisitionChannelRow[];
  payment_health: PaymentHealthAndLtv;
  colleges: CollegeHealthRow[];
  jobs_intel: JobsDemandIntel;
  tech_friction: TechFrictionIntel;
}

export interface GuestJobSessionRow {
  actor_key: string;
  channel: string;
  utm_source: string | null;
  utm_campaign: string | null;
  referrer_host: string | null;
  landing_path: string;
  is_guest: boolean;
  converted_signup: boolean;
  jobs_active_seconds: number;
  total_active_seconds: number;
  jobs_visits: number;
  listings_opened: number;
  auth_gates_hit: number;
  last_job_company: string | null;
  last_job_title: string | null;
  last_seen_at: string;
}

export interface GuestJobsFunnelAnalytics {
  window_days: number;
  sessions: GuestJobSessionRow[];
}
