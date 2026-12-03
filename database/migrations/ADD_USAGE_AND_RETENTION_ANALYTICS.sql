-- ============================================================================
-- PrepUnite / MockFolder: Usage Telemetry, Active Time-Spent, Retention & Streaks
-- Safe, Idempotent, Additive Migration
--
-- Tables:
--   1. public.user_module_daily_usage  (Daily per-actor, per-module rollup)
--   2. public.product_milestone_events (High-value funnel & completion milestones)
--   3. public.user_daily_streaks       (Universal daily practice streak ledger)
--
-- Security:
--   - RLS enabled on every table
--   - Direct client writes blocked; ingestion goes through /api/track-usage
--     (service_role) or authenticated SECURITY DEFINER RPCs
--   - Admin analytics RPC gated by public.is_admin()
-- ============================================================================

-- ============================================================================
-- 0. Ensure public.is_admin() includes all primary Super Admin emails + JWT fallback
-- ============================================================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_jwt_email TEXT := LOWER(TRIM(COALESCE(auth.jwt() ->> 'email', '')));
BEGIN
  IF v_uid IS NULL THEN
    RETURN FALSE;
  END IF;

  IF v_jwt_email IN (
    'mockfolder@gmail.com',
    'venkatmukala9@gmail.com',
    'venkat.mukala9@gmail.com',
    'venkatmukala3@gmail.com',
    'venkat.mukala3@gmail.com',
    'prepsunite@gmail.com'
  ) THEN
    RETURN TRUE;
  END IF;

  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = v_uid
      AND (
        LOWER(COALESCE(role, '')) = 'admin'
        OR LOWER(COALESCE(email, '')) IN (
          'mockfolder@gmail.com',
          'venkatmukala9@gmail.com',
          'venkat.mukala9@gmail.com',
          'venkatmukala3@gmail.com',
          'venkat.mukala3@gmail.com',
          'prepsunite@gmail.com'
        )
      )
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated, service_role;

-- 1. Daily Module Usage Rollup (1 row per actor per module per UTC/IST day)
CREATE TABLE IF NOT EXISTS public.user_module_daily_usage (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usage_date DATE NOT NULL DEFAULT ((NOW() AT TIME ZONE 'Asia/Kolkata')::DATE),
  actor_key TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  user_email TEXT,
  college_id TEXT,
  is_authenticated BOOLEAN NOT NULL DEFAULT FALSE,
  module_id TEXT NOT NULL,
  active_seconds INTEGER NOT NULL DEFAULT 0 CHECK (active_seconds >= 0),
  visit_count INTEGER NOT NULL DEFAULT 0 CHECK (visit_count >= 0),
  action_count INTEGER NOT NULL DEFAULT 0 CHECK (action_count >= 0),
  last_path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_user_module_daily_usage UNIQUE (usage_date, actor_key, module_id)
);

-- Ensure all columns & unique constraint exist even if table pre-existed with an older schema
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS usage_date DATE NOT NULL DEFAULT ((NOW() AT TIME ZONE 'Asia/Kolkata')::DATE);
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS actor_key TEXT;
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS user_email TEXT;
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS college_id TEXT;
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS is_authenticated BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS module_id TEXT;
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS active_seconds INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS visit_count INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS action_count INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS last_path TEXT;
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
ALTER TABLE public.user_module_daily_usage ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- Ensure college_id is TEXT and unique constraint exists on (usage_date, actor_key, module_id)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'user_module_daily_usage'
      AND column_name = 'college_id'
      AND data_type = 'uuid'
  ) THEN
    ALTER TABLE public.user_module_daily_usage
      ALTER COLUMN college_id TYPE TEXT USING college_id::TEXT;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'uq_user_module_daily_usage'
      AND conrelid = 'public.user_module_daily_usage'::regclass
  ) THEN
    CREATE UNIQUE INDEX IF NOT EXISTS uq_user_module_daily_usage_idx
      ON public.user_module_daily_usage (usage_date, actor_key, module_id);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_umdu_usage_date_module
  ON public.user_module_daily_usage (usage_date DESC, module_id);

CREATE INDEX IF NOT EXISTS idx_umdu_user_date
  ON public.user_module_daily_usage (user_id, usage_date DESC)
  WHERE user_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_umdu_actor_updated
  ON public.user_module_daily_usage (actor_key, updated_at DESC);

ALTER TABLE public.user_module_daily_usage ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users read own module usage" ON public.user_module_daily_usage;
CREATE POLICY "Users read own module usage"
  ON public.user_module_daily_usage
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id OR public.is_admin());

-- 2. Product Milestone Events (Funnels & High-Signal Value Actions)
CREATE TABLE IF NOT EXISTS public.product_milestone_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  actor_key TEXT NOT NULL,
  event_name TEXT NOT NULL,
  module_id TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.product_milestone_events ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.product_milestone_events ADD COLUMN IF NOT EXISTS actor_key TEXT;
ALTER TABLE public.product_milestone_events ADD COLUMN IF NOT EXISTS event_name TEXT;
ALTER TABLE public.product_milestone_events ADD COLUMN IF NOT EXISTS module_id TEXT;
ALTER TABLE public.product_milestone_events ADD COLUMN IF NOT EXISTS metadata JSONB NOT NULL DEFAULT '{}'::JSONB;
ALTER TABLE public.product_milestone_events ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE INDEX IF NOT EXISTS idx_pme_created_at
  ON public.product_milestone_events (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_pme_event_module_created
  ON public.product_milestone_events (event_name, module_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_pme_user_created
  ON public.product_milestone_events (user_id, created_at DESC)
  WHERE user_id IS NOT NULL;

ALTER TABLE public.product_milestone_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins read milestone events" ON public.product_milestone_events;
CREATE POLICY "Admins read milestone events"
  ON public.product_milestone_events
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- 3. Universal Daily Practice Streaks
CREATE TABLE IF NOT EXISTS public.user_daily_streaks (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  user_email TEXT NOT NULL,
  current_streak INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  total_active_days INTEGER NOT NULL DEFAULT 0,
  last_active_date DATE,
  active_dates DATE[] NOT NULL DEFAULT ARRAY[]::DATE[],
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_uds_email
  ON public.user_daily_streaks (LOWER(user_email));

ALTER TABLE public.user_daily_streaks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users read own streak" ON public.user_daily_streaks;
CREATE POLICY "Users read own streak"
  ON public.user_daily_streaks
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id OR public.is_admin());

-- 4. Atomic Module Usage Upsert RPC (Called by /api/track-usage via service_role)
DROP FUNCTION IF EXISTS public.upsert_module_usage(DATE, TEXT, UUID, TEXT, UUID, BOOLEAN, TEXT, INTEGER, INTEGER, INTEGER, TEXT);
CREATE OR REPLACE FUNCTION public.upsert_module_usage(
  p_usage_date DATE,
  p_actor_key TEXT,
  p_user_id UUID,
  p_user_email TEXT,
  p_college_id TEXT,
  p_is_authenticated BOOLEAN,
  p_module_id TEXT,
  p_active_seconds INTEGER,
  p_visit_increment INTEGER,
  p_action_increment INTEGER,
  p_last_path TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_clamped_seconds INTEGER := GREATEST(0, LEAST(COALESCE(p_active_seconds, 0), 300));
  v_clamped_visits INTEGER := GREATEST(0, LEAST(COALESCE(p_visit_increment, 0), 20));
  v_clamped_actions INTEGER := GREATEST(0, LEAST(COALESCE(p_action_increment, 0), 100));
BEGIN
  IF p_actor_key IS NULL OR LENGTH(TRIM(p_actor_key)) = 0 THEN
    RETURN;
  END IF;
  IF p_module_id IS NULL OR LENGTH(TRIM(p_module_id)) = 0 THEN
    RETURN;
  END IF;

  INSERT INTO public.user_module_daily_usage (
    usage_date,
    actor_key,
    user_id,
    user_email,
    college_id,
    is_authenticated,
    module_id,
    active_seconds,
    visit_count,
    action_count,
    last_path,
    updated_at
  )
  VALUES (
    COALESCE(p_usage_date, (NOW() AT TIME ZONE 'Asia/Kolkata')::DATE),
    TRIM(p_actor_key),
    p_user_id,
    NULLIF(LOWER(TRIM(COALESCE(p_user_email, ''))), ''),
    NULLIF(TRIM(COALESCE(p_college_id, '')), ''),
    COALESCE(p_is_authenticated, FALSE),
    TRIM(p_module_id),
    v_clamped_seconds,
    v_clamped_visits,
    v_clamped_actions,
    NULLIF(LEFT(COALESCE(p_last_path, ''), 300), ''),
    NOW()
  )
  ON CONFLICT (usage_date, actor_key, module_id)
  DO UPDATE SET
    user_id = COALESCE(public.user_module_daily_usage.user_id, EXCLUDED.user_id),
    user_email = COALESCE(public.user_module_daily_usage.user_email, EXCLUDED.user_email),
    college_id = COALESCE(public.user_module_daily_usage.college_id, EXCLUDED.college_id),
    is_authenticated = public.user_module_daily_usage.is_authenticated OR EXCLUDED.is_authenticated,
    active_seconds = LEAST(86400, public.user_module_daily_usage.active_seconds + v_clamped_seconds),
    visit_count = public.user_module_daily_usage.visit_count + v_clamped_visits,
    action_count = public.user_module_daily_usage.action_count + v_clamped_actions,
    last_path = COALESCE(EXCLUDED.last_path, public.user_module_daily_usage.last_path),
    updated_at = NOW();
END;
$$;

REVOKE ALL ON FUNCTION public.upsert_module_usage(DATE, TEXT, UUID, TEXT, TEXT, BOOLEAN, TEXT, INTEGER, INTEGER, INTEGER, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.upsert_module_usage(DATE, TEXT, UUID, TEXT, TEXT, BOOLEAN, TEXT, INTEGER, INTEGER, INTEGER, TEXT) TO service_role;

-- 5. Record Daily Practice Streak RPC (Authenticated user or service_role)
CREATE OR REPLACE FUNCTION public.record_daily_practice_streak(
  p_local_date DATE DEFAULT ((NOW() AT TIME ZONE 'Asia/Kolkata')::DATE)
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_email TEXT;
  v_existing RECORD;
  v_dates DATE[];
  v_new_current INTEGER := 1;
  v_new_longest INTEGER := 1;
  v_today DATE := COALESCE(p_local_date, (NOW() AT TIME ZONE 'Asia/Kolkata')::DATE);
BEGIN
  IF v_uid IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'unauthenticated');
  END IF;

  SELECT LOWER(email) INTO v_email FROM public.profiles WHERE id = v_uid;
  IF v_email IS NULL THEN
    SELECT LOWER(email) INTO v_email FROM auth.users WHERE id = v_uid;
  END IF;

  SELECT * INTO v_existing FROM public.user_daily_streaks WHERE user_id = v_uid FOR UPDATE;

  IF NOT FOUND THEN
    v_dates := ARRAY[v_today];
    INSERT INTO public.user_daily_streaks (
      user_id, user_email, current_streak, longest_streak, total_active_days, last_active_date, active_dates, updated_at
    ) VALUES (
      v_uid, COALESCE(v_email, ''), 1, 1, 1, v_today, v_dates, NOW()
    );

    RETURN jsonb_build_object(
      'ok', true,
      'current_streak', 1,
      'longest_streak', 1,
      'total_active_days', 1,
      'last_active_date', v_today,
      'extended_today', true
    );
  END IF;

  IF v_existing.last_active_date = v_today THEN
    RETURN jsonb_build_object(
      'ok', true,
      'current_streak', v_existing.current_streak,
      'longest_streak', v_existing.longest_streak,
      'total_active_days', v_existing.total_active_days,
      'last_active_date', v_existing.last_active_date,
      'extended_today', false
    );
  END IF;

  IF v_existing.last_active_date = (v_today - INTERVAL '1 day')::DATE THEN
    v_new_current := v_existing.current_streak + 1;
  ELSE
    v_new_current := 1;
  END IF;

  v_new_longest := GREATEST(v_existing.longest_streak, v_new_current);
  -- Keep last 90 distinct dates to prevent unbounded array growth
  SELECT ARRAY(
    SELECT DISTINCT d
    FROM unnest(COALESCE(v_existing.active_dates, ARRAY[]::DATE[]) || v_today) AS d
    ORDER BY d DESC
    LIMIT 90
  ) INTO v_dates;

  UPDATE public.user_daily_streaks
  SET
    user_email = COALESCE(v_email, user_email),
    current_streak = v_new_current,
    longest_streak = v_new_longest,
    total_active_days = v_existing.total_active_days + 1,
    last_active_date = v_today,
    active_dates = v_dates,
    updated_at = NOW()
  WHERE user_id = v_uid;

  RETURN jsonb_build_object(
    'ok', true,
    'current_streak', v_new_current,
    'longest_streak', v_new_longest,
    'total_active_days', v_existing.total_active_days + 1,
    'last_active_date', v_today,
    'extended_today', true
  );
END;
$$;

REVOKE ALL ON FUNCTION public.record_daily_practice_streak(DATE) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_daily_practice_streak(DATE) TO authenticated;

-- 6. Student Resume Target RPC ("Continue Where You Left Off")
CREATE OR REPLACE FUNCTION public.get_student_resume_target()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_row RECORD;
  v_total_minutes INTEGER := 0;
BEGIN
  IF v_uid IS NULL THEN
    RETURN NULL;
  END IF;

  SELECT module_id, last_path, active_seconds, usage_date, updated_at
  INTO v_row
  FROM public.user_module_daily_usage
  WHERE user_id = v_uid
    AND last_path IS NOT NULL
    AND module_id NOT IN ('landing', 'auth', 'dashboard', 'profile', 'settings', 'admin', 'tpo_portal')
  ORDER BY updated_at DESC
  LIMIT 1;

  SELECT COALESCE(SUM(active_seconds) / 60, 0)::INTEGER
  INTO v_total_minutes
  FROM public.user_module_daily_usage
  WHERE user_id = v_uid
    AND usage_date >= ((NOW() AT TIME ZONE 'Asia/Kolkata')::DATE - 7);

  IF NOT FOUND THEN
    RETURN jsonb_build_object(
      'module_id', NULL,
      'last_path', NULL,
      'weekly_active_minutes', v_total_minutes
    );
  END IF;

  RETURN jsonb_build_object(
    'module_id', v_row.module_id,
    'last_path', v_row.last_path,
    'last_active_seconds', v_row.active_seconds,
    'last_usage_date', v_row.usage_date,
    'updated_at', v_row.updated_at,
    'weekly_active_minutes', v_total_minutes
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_student_resume_target() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_student_resume_target() TO authenticated;

-- 7. Admin Retention & Usage Intelligence RPC (Strict public.is_admin() Guard)
CREATE OR REPLACE FUNCTION public.get_admin_retention_metrics(p_days_back INTEGER DEFAULT 30)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_days INTEGER := GREATEST(1, LEAST(COALESCE(p_days_back, 30), 180));
  v_today DATE := (NOW() AT TIME ZONE 'Asia/Kolkata')::DATE;
  v_start_date DATE := ((NOW() AT TIME ZONE 'Asia/Kolkata')::DATE - (v_days - 1));
  v_dau INTEGER := 0;
  v_wau INTEGER := 0;
  v_mau INTEGER := 0;
  v_avg_daily_minutes NUMERIC := 0;
  v_total_hours NUMERIC := 0;
  v_activation_rate NUMERIC := 0;
  v_modules JSONB;
  v_daily_trend JSONB;
  v_cohorts JSONB;
  v_funnels JSONB;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Forbidden: Admin access required';
  END IF;

  -- Active users (authenticated + distinct tracked actors)
  SELECT COUNT(DISTINCT actor_key) INTO v_dau
  FROM public.user_module_daily_usage
  WHERE usage_date = v_today;

  SELECT COUNT(DISTINCT actor_key) INTO v_wau
  FROM public.user_module_daily_usage
  WHERE usage_date >= (v_today - 6);

  SELECT COUNT(DISTINCT actor_key) INTO v_mau
  FROM public.user_module_daily_usage
  WHERE usage_date >= (v_today - 29);

  -- Total hours & average daily minutes per active user in window
  SELECT
    COALESCE(ROUND(SUM(active_seconds) / 3600.0, 2), 0),
    COALESCE(ROUND(AVG(user_day_sec) / 60.0, 1), 0)
  INTO v_total_hours, v_avg_daily_minutes
  FROM (
    SELECT usage_date, actor_key, SUM(active_seconds) AS user_day_sec
    FROM public.user_module_daily_usage
    WHERE usage_date >= v_start_date
    GROUP BY usage_date, actor_key
  ) sub;

  -- 24h Activation rate for users registered in window (did >=1 meaningful milestone or >=60s study)
  SELECT COALESCE(
    ROUND(
      100.0 * COUNT(*) FILTER (
        WHERE EXISTS (
          SELECT 1 FROM public.product_milestone_events e
          WHERE e.user_id = p.id
            AND e.created_at <= (p.created_at + INTERVAL '24 hours')
        ) OR EXISTS (
          SELECT 1 FROM public.user_module_daily_usage u
          WHERE u.user_id = p.id
            AND u.usage_date <= ((p.created_at AT TIME ZONE 'Asia/Kolkata')::DATE + 1)
            AND u.active_seconds >= 60
            AND u.module_id NOT IN ('landing', 'auth')
        )
      ) / NULLIF(COUNT(*), 0),
      1
    ),
    0
  )
  INTO v_activation_rate
  FROM public.profiles p
  WHERE p.created_at >= (NOW() - (v_days || ' days')::INTERVAL);

  -- Module popularity & time spent leaderboard
  SELECT COALESCE(jsonb_agg(row_to_json(m)), '[]'::JSONB)
  INTO v_modules
  FROM (
    SELECT
      module_id,
      COUNT(DISTINCT actor_key) AS unique_users,
      COUNT(DISTINCT user_id) FILTER (WHERE user_id IS NOT NULL) AS signed_in_users,
      COALESCE(SUM(visit_count), 0) AS total_visits,
      COALESCE(SUM(action_count), 0) AS total_actions,
      ROUND(COALESCE(SUM(active_seconds), 0) / 3600.0, 2) AS total_hours,
      ROUND(COALESCE(SUM(active_seconds), 0) / 60.0 / NULLIF(SUM(visit_count), 0), 1) AS avg_minutes_per_visit
    FROM public.user_module_daily_usage
    WHERE usage_date >= v_start_date
    GROUP BY module_id
    ORDER BY SUM(active_seconds) DESC, COUNT(DISTINCT actor_key) DESC
  ) m;

  -- Daily active trend
  SELECT COALESCE(jsonb_agg(row_to_json(t)), '[]'::JSONB)
  INTO v_daily_trend
  FROM (
    SELECT
      usage_date,
      COUNT(DISTINCT actor_key) AS active_users,
      ROUND(COALESCE(SUM(active_seconds), 0) / 3600.0, 2) AS total_hours
    FROM public.user_module_daily_usage
    WHERE usage_date >= v_start_date
    GROUP BY usage_date
    ORDER BY usage_date ASC
  ) t;

  -- Weekly signup cohorts (D1, D7, D30 retention %)
  SELECT COALESCE(jsonb_agg(row_to_json(c)), '[]'::JSONB)
  INTO v_cohorts
  FROM (
    WITH user_cohorts AS (
      SELECT
        p.id AS user_id,
        date_trunc('week', p.created_at AT TIME ZONE 'Asia/Kolkata')::DATE AS cohort_week,
        (p.created_at AT TIME ZONE 'Asia/Kolkata')::DATE AS signup_date
      FROM public.profiles p
      WHERE p.created_at >= (NOW() - INTERVAL '12 weeks')
    ),
    user_activity AS (
      SELECT DISTINCT user_id, usage_date
      FROM public.user_module_daily_usage
      WHERE user_id IS NOT NULL
    )
    SELECT
      uc.cohort_week,
      COUNT(DISTINCT uc.user_id) AS cohort_size,
      ROUND(100.0 * COUNT(DISTINCT uc.user_id) FILTER (
        WHERE EXISTS (SELECT 1 FROM user_activity ua WHERE ua.user_id = uc.user_id AND ua.usage_date = uc.signup_date + 1)
      ) / NULLIF(COUNT(DISTINCT uc.user_id), 0), 1) AS d1_pct,
      ROUND(100.0 * COUNT(DISTINCT uc.user_id) FILTER (
        WHERE EXISTS (SELECT 1 FROM user_activity ua WHERE ua.user_id = uc.user_id AND ua.usage_date BETWEEN uc.signup_date + 6 AND uc.signup_date + 8)
      ) / NULLIF(COUNT(DISTINCT uc.user_id), 0), 1) AS d7_pct,
      ROUND(100.0 * COUNT(DISTINCT uc.user_id) FILTER (
        WHERE EXISTS (SELECT 1 FROM user_activity ua WHERE ua.user_id = uc.user_id AND ua.usage_date BETWEEN uc.signup_date + 28 AND uc.signup_date + 32)
      ) / NULLIF(COUNT(DISTINCT uc.user_id), 0), 1) AS d30_pct
    FROM user_cohorts uc
    GROUP BY uc.cohort_week
    ORDER BY uc.cohort_week DESC
    LIMIT 8
  ) c;

  -- Key product milestone funnels
  SELECT jsonb_build_object(
    'aptitude_solved', COUNT(*) FILTER (WHERE event_name = 'aptitude_solved'),
    'code_accepted', COUNT(*) FILTER (WHERE event_name = 'code_accepted'),
    'sql_passed', COUNT(*) FILTER (WHERE event_name = 'sql_passed'),
    'interview_mastered', COUNT(*) FILTER (WHERE event_name = 'interview_mastered'),
    'exam_started', COUNT(*) FILTER (WHERE event_name = 'exam_started'),
    'exam_submitted', COUNT(*) FILTER (WHERE event_name = 'exam_submitted'),
    'job_apply_clicked', COUNT(*) FILTER (WHERE event_name = 'job_apply_clicked'),
    'paywall_viewed', COUNT(*) FILTER (WHERE event_name = 'paywall_viewed'),
    'checkout_started', COUNT(*) FILTER (WHERE event_name = 'checkout_started')
  )
  INTO v_funnels
  FROM public.product_milestone_events
  WHERE created_at >= (NOW() - (v_days || ' days')::INTERVAL);

  RETURN jsonb_build_object(
    'window_days', v_days,
    'dau', v_dau,
    'wau', v_wau,
    'mau', v_mau,
    'stickiness_pct', CASE WHEN v_mau > 0 THEN ROUND(100.0 * v_dau / v_mau, 1) ELSE 0 END,
    'avg_daily_minutes', v_avg_daily_minutes,
    'total_hours', v_total_hours,
    'activation_rate_pct', v_activation_rate,
    'modules', v_modules,
    'daily_trend', v_daily_trend,
    'cohorts', v_cohorts,
    'funnels', v_funnels
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_admin_retention_metrics(INTEGER) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_admin_retention_metrics(INTEGER) TO authenticated;

-- 8. Admin Commerce, Old Paper Sales & Purchase Velocity RPC (Strict public.is_admin() Guard)
CREATE OR REPLACE FUNCTION public.get_admin_commerce_analytics(p_days_back INTEGER DEFAULT 30)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_days INTEGER := GREATEST(1, LEAST(COALESCE(p_days_back, 30), 365));
  v_today DATE := (NOW() AT TIME ZONE 'Asia/Kolkata')::DATE;
  v_start_ts TIMESTAMPTZ := (v_today - (v_days - 1))::TIMESTAMP AT TIME ZONE 'Asia/Kolkata';
  v_prev_start_ts TIMESTAMPTZ := (v_today - (v_days * 2 - 1))::TIMESTAMP AT TIME ZONE 'Asia/Kolkata';
  v_gross_all NUMERIC := 0;
  v_rev_window NUMERIC := 0;
  v_rev_prev NUMERIC := 0;
  v_today_rev NUMERIC := 0;
  v_today_orders INTEGER := 0;
  v_window_orders INTEGER := 0;
  v_orders_created INTEGER := 0;
  v_orders_paid INTEGER := 0;
  v_active_subs INTEGER := 0;
  v_active_papers INTEGER := 0;
  v_daily_trend JSONB;
  v_hourly_dist JSONB;
  v_top_papers JSONB;
  v_plan_mix JSONB;
  v_paper_demand JSONB;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Forbidden: Admin access required';
  END IF;

  -- Successful transactions summary
  SELECT
    COALESCE(SUM(amount), 0),
    COALESCE(SUM(amount) FILTER (WHERE created_at >= v_start_ts), 0),
    COALESCE(SUM(amount) FILTER (WHERE created_at >= v_prev_start_ts AND created_at < v_start_ts), 0),
    COALESCE(SUM(amount) FILTER (WHERE (created_at AT TIME ZONE 'Asia/Kolkata')::DATE = v_today), 0),
    COUNT(*) FILTER (WHERE (created_at AT TIME ZONE 'Asia/Kolkata')::DATE = v_today),
    COUNT(*) FILTER (WHERE created_at >= v_start_ts)
  INTO v_gross_all, v_rev_window, v_rev_prev, v_today_rev, v_today_orders, v_window_orders
  FROM public.transactions
  WHERE UPPER(COALESCE(status, '')) IN ('SUCCESS', 'CAPTURED');

  -- Checkout conversion from server pre-order ledger (payment_orders)
  SELECT
    COUNT(*),
    COUNT(*) FILTER (WHERE UPPER(COALESCE(status, '')) = 'PAID')
  INTO v_orders_created, v_orders_paid
  FROM public.payment_orders
  WHERE created_at >= v_start_ts;

  SELECT COUNT(*) INTO v_active_subs
  FROM public.user_subscriptions
  WHERE UPPER(COALESCE(status, '')) = 'ACTIVE'
    AND expires_at > NOW();

  SELECT COUNT(*) INTO v_active_papers
  FROM public.user_paper_purchases
  WHERE expires_at > NOW();

  -- Daily revenue & orders trend
  SELECT COALESCE(jsonb_agg(row_to_json(d)), '[]'::JSONB)
  INTO v_daily_trend
  FROM (
    WITH days AS (
      SELECT generate_series(v_today - (v_days - 1), v_today, '1 day'::INTERVAL)::DATE AS day_date
    ),
    tx AS (
      SELECT
        (t.created_at AT TIME ZONE 'Asia/Kolkata')::DATE AS tx_date,
        COALESCE(t.amount, 0) AS amount,
        UPPER(COALESCE(NULLIF(to_jsonb(t)->>'item_type', ''), NULLIF(to_jsonb(t)->>'plan_type', ''), 'OTHER')) AS plan_code
      FROM public.transactions t
      WHERE UPPER(COALESCE(t.status, '')) IN ('SUCCESS', 'CAPTURED')
        AND t.created_at >= v_start_ts
    )
    SELECT
      days.day_date AS date,
      COALESCE(SUM(tx.amount), 0) AS revenue,
      COUNT(tx.amount) AS orders,
      COUNT(tx.amount) FILTER (WHERE tx.plan_code IN ('SINGLE_PAPER', 'SINGLE')) AS single_paper_orders,
      COUNT(tx.amount) FILTER (WHERE tx.plan_code NOT IN ('SINGLE_PAPER', 'SINGLE')) AS pass_orders
    FROM days
    LEFT JOIN tx ON tx.tx_date = days.day_date
    GROUP BY days.day_date
    ORDER BY days.day_date ASC
  ) d;

  -- Peak buying hours (IST 00..23)
  SELECT COALESCE(jsonb_agg(row_to_json(h)), '[]'::JSONB)
  INTO v_hourly_dist
  FROM (
    SELECT
      EXTRACT(HOUR FROM (created_at AT TIME ZONE 'Asia/Kolkata'))::INTEGER AS hour_ist,
      COUNT(*) AS orders,
      COALESCE(SUM(amount), 0) AS revenue
    FROM public.transactions
    WHERE UPPER(COALESCE(status, '')) IN ('SUCCESS', 'CAPTURED')
      AND created_at >= v_start_ts
    GROUP BY 1
    ORDER BY orders DESC, revenue DESC
  ) h;

  -- Most purchased Old Papers (joined with exams & companies)
  SELECT COALESCE(jsonb_agg(row_to_json(p)), '[]'::JSONB)
  INTO v_top_papers
  FROM (
    WITH paper_rows AS (
      SELECT
        upp.exam_id,
        COALESCE(upp.amount_paid, 59) AS amount_paid,
        upp.expires_at,
        COALESCE(
          NULLIF(to_jsonb(upp)->>'purchased_at', '')::TIMESTAMPTZ,
          NULLIF(to_jsonb(upp)->>'created_at', '')::TIMESTAMPTZ,
          NOW()
        ) AS bought_at
      FROM public.user_paper_purchases upp
      WHERE upp.exam_id IS NOT NULL
    )
    SELECT
      pr.exam_id,
      COALESCE(e.name, pr.exam_id) AS exam_name,
      LOWER(COALESCE(e.company_slug, split_part(pr.exam_id, '-', 1), 'other')) AS company_slug,
      COALESCE(c.name, UPPER(COALESCE(e.company_slug, split_part(pr.exam_id, '-', 1), 'Other'))) AS company_name,
      COUNT(*) AS total_unlocks,
      COUNT(*) FILTER (WHERE pr.expires_at > NOW()) AS active_unlocks,
      COUNT(*) FILTER (WHERE pr.bought_at >= v_start_ts) AS window_unlocks,
      COALESCE(SUM(pr.amount_paid), 0) AS total_revenue,
      MAX(pr.bought_at) AS last_purchased_at
    FROM paper_rows pr
    LEFT JOIN public.exams e ON e.id::TEXT = pr.exam_id
    LEFT JOIN public.companies c ON LOWER(c.slug) = LOWER(e.company_slug)
    GROUP BY pr.exam_id, e.name, e.company_slug, c.name
    ORDER BY total_unlocks DESC, total_revenue DESC
    LIMIT 20
  ) p;

  -- Plan / Tier mix
  SELECT COALESCE(jsonb_agg(row_to_json(pm)), '[]'::JSONB)
  INTO v_plan_mix
  FROM (
    SELECT
      UPPER(COALESCE(NULLIF(to_jsonb(t)->>'item_type', ''), NULLIF(to_jsonb(t)->>'plan_type', ''), 'OTHER')) AS plan_code,
      COUNT(*) AS orders,
      COALESCE(SUM(t.amount), 0) AS revenue
    FROM public.transactions t
    WHERE UPPER(COALESCE(t.status, '')) IN ('SUCCESS', 'CAPTURED')
      AND t.created_at >= v_start_ts
    GROUP BY 1
    ORDER BY revenue DESC, orders DESC
  ) pm;

  -- High-demand papers: Paywall views & checkouts vs actual paid orders
  SELECT COALESCE(jsonb_agg(row_to_json(pd)), '[]'::JSONB)
  INTO v_paper_demand
  FROM (
    WITH evts AS (
      SELECT
        COALESCE(NULLIF(metadata->>'examId', ''), 'unknown') AS exam_id,
        MAX(NULLIF(metadata->>'companyName', '')) AS company_name,
        COUNT(*) FILTER (WHERE event_name = 'paper_viewed') AS paper_views,
        COUNT(*) FILTER (WHERE event_name = 'paywall_viewed') AS paywall_views,
        COUNT(*) FILTER (WHERE event_name = 'checkout_started') AS checkouts_started
      FROM public.product_milestone_events
      WHERE created_at >= v_start_ts
        AND event_name IN ('paper_viewed', 'paywall_viewed', 'checkout_started')
      GROUP BY 1
    ),
    paid AS (
      SELECT
        COALESCE(exam_id, 'all_pass') AS exam_id,
        COUNT(*) AS paid_orders,
        COALESCE(SUM(amount_inr), 0) AS paid_revenue
      FROM public.payment_orders
      WHERE created_at >= v_start_ts
        AND UPPER(COALESCE(status, '')) = 'PAID'
        AND exam_id IS NOT NULL
      GROUP BY 1
    )
    SELECT
      evts.exam_id,
      COALESCE(e.name, evts.exam_id) AS exam_name,
      COALESCE(c.name, evts.company_name, UPPER(COALESCE(e.company_slug, 'Unknown'))) AS company_name,
      evts.paper_views,
      evts.paywall_views,
      evts.checkouts_started,
      COALESCE(paid.paid_orders, 0) AS paid_orders,
      COALESCE(paid.paid_revenue, 0) AS paid_revenue
    FROM evts
    LEFT JOIN paid ON paid.exam_id = evts.exam_id
    LEFT JOIN public.exams e ON e.id::TEXT = evts.exam_id
    LEFT JOIN public.companies c ON LOWER(c.slug) = LOWER(e.company_slug)
    WHERE evts.exam_id != 'unknown'
    ORDER BY evts.paywall_views DESC, evts.paper_views DESC
    LIMIT 15
  ) pd;

  RETURN jsonb_build_object(
    'window_days', v_days,
    'gross_revenue_all_time', v_gross_all,
    'window_revenue', v_rev_window,
    'prev_window_revenue', v_rev_prev,
    'revenue_growth_pct', CASE
      WHEN v_rev_prev > 0 THEN ROUND(100.0 * (v_rev_window - v_rev_prev) / v_rev_prev, 1)
      WHEN v_rev_window > 0 THEN 100.0
      ELSE 0
    END,
    'today_revenue', v_today_rev,
    'today_orders', v_today_orders,
    'window_orders', v_window_orders,
    'orders_created', v_orders_created,
    'orders_paid', v_orders_paid,
    'checkout_completion_pct', CASE
      WHEN v_orders_created > 0 THEN ROUND(100.0 * v_orders_paid / v_orders_created, 1)
      ELSE 0
    END,
    'active_subscriptions', v_active_subs,
    'active_paper_passes', v_active_papers,
    'daily_trend', v_daily_trend,
    'hourly_distribution', v_hourly_dist,
    'top_papers', v_top_papers,
    'plan_mix', v_plan_mix,
    'paper_demand', v_paper_demand
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_admin_commerce_analytics(INTEGER) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_admin_commerce_analytics(INTEGER) TO authenticated;

-- 9. First-Touch Acquisition Attribution Ledger
CREATE TABLE IF NOT EXISTS public.user_acquisition_attribution (
  actor_key TEXT PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  user_email TEXT,
  channel TEXT NOT NULL DEFAULT 'direct',
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  referrer_host TEXT,
  landing_path TEXT,
  first_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_uaa_user_id ON public.user_acquisition_attribution(user_id) WHERE user_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_uaa_channel_first_seen ON public.user_acquisition_attribution(channel, first_seen_at DESC);

ALTER TABLE public.user_acquisition_attribution ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins read acquisition attribution" ON public.user_acquisition_attribution;
CREATE POLICY "Admins read acquisition attribution"
  ON public.user_acquisition_attribution
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE OR REPLACE FUNCTION public.upsert_acquisition_attribution(
  p_actor_key TEXT,
  p_user_id UUID,
  p_user_email TEXT,
  p_channel TEXT,
  p_utm_source TEXT,
  p_utm_medium TEXT,
  p_utm_campaign TEXT,
  p_referrer_host TEXT,
  p_landing_path TEXT
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF p_actor_key IS NULL OR LENGTH(TRIM(p_actor_key)) = 0 THEN
    RETURN;
  END IF;

  INSERT INTO public.user_acquisition_attribution (
    actor_key,
    user_id,
    user_email,
    channel,
    utm_source,
    utm_medium,
    utm_campaign,
    referrer_host,
    landing_path,
    first_seen_at,
    updated_at
  ) VALUES (
    TRIM(p_actor_key),
    p_user_id,
    NULLIF(LOWER(TRIM(COALESCE(p_user_email, ''))), ''),
    COALESCE(NULLIF(LOWER(TRIM(COALESCE(p_channel, ''))), ''), 'direct'),
    NULLIF(LEFT(TRIM(COALESCE(p_utm_source, '')), 100), ''),
    NULLIF(LEFT(TRIM(COALESCE(p_utm_medium, '')), 100), ''),
    NULLIF(LEFT(TRIM(COALESCE(p_utm_campaign, '')), 150), ''),
    NULLIF(LEFT(LOWER(TRIM(COALESCE(p_referrer_host, ''))), 150), ''),
    NULLIF(LEFT(COALESCE(p_landing_path, ''), 300), ''),
    NOW(),
    NOW()
  )
  ON CONFLICT (actor_key)
  DO UPDATE SET
    user_id = COALESCE(public.user_acquisition_attribution.user_id, EXCLUDED.user_id),
    user_email = COALESCE(public.user_acquisition_attribution.user_email, EXCLUDED.user_email),
    updated_at = NOW();
END;
$$;

REVOKE ALL ON FUNCTION public.upsert_acquisition_attribution(TEXT, UUID, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.upsert_acquisition_attribution(TEXT, UUID, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO service_role;

-- 10. Deep Product Intelligence RPC: Attribution, Payment Health/LTV, B2B College Health, Jobs & Compiler Friction
CREATE OR REPLACE FUNCTION public.get_admin_deep_analytics(p_days_back INTEGER DEFAULT 30)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_days INTEGER := GREATEST(1, LEAST(COALESCE(p_days_back, 30), 365));
  v_today DATE := (NOW() AT TIME ZONE 'Asia/Kolkata')::DATE;
  v_start_ts TIMESTAMPTZ := (v_today - (v_days - 1))::TIMESTAMP AT TIME ZONE 'Asia/Kolkata';
  v_start_date DATE := (v_today - (v_days - 1));
  v_acquisition JSONB;
  v_payment_health JSONB;
  v_colleges JSONB;
  v_jobs_intel JSONB;
  v_tech_friction JSONB;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Forbidden: Admin access required';
  END IF;

  -- A. Acquisition Attribution Channels (Visitors, Signups, Paid Orders, Revenue)
  SELECT COALESCE(jsonb_agg(row_to_json(a)), '[]'::JSONB)
  INTO v_acquisition
  FROM (
    WITH attr AS (
      SELECT
        channel,
        COUNT(*) AS visitors,
        COUNT(DISTINCT user_id) FILTER (WHERE user_id IS NOT NULL) AS signups,
        ARRAY_AGG(LOWER(user_email)) FILTER (WHERE user_email IS NOT NULL) AS emails
      FROM public.user_acquisition_attribution
      WHERE first_seen_at >= v_start_ts
      GROUP BY channel
    ),
    tx_by_channel AS (
      SELECT
        COALESCE(uaa.channel, 'direct') AS channel,
        COUNT(DISTINCT t.id) AS paid_orders,
        COALESCE(SUM(t.amount), 0) AS revenue
      FROM public.transactions t
      LEFT JOIN public.profiles p ON LOWER(p.email) = LOWER(t.user_email)
      LEFT JOIN public.user_acquisition_attribution uaa
        ON uaa.user_id = p.id OR LOWER(uaa.user_email) = LOWER(t.user_email)
      WHERE UPPER(COALESCE(t.status, '')) IN ('SUCCESS', 'CAPTURED')
        AND t.created_at >= v_start_ts
      GROUP BY 1
    )
    SELECT
      COALESCE(attr.channel, tx.channel) AS channel,
      COALESCE(attr.visitors, 0) AS visitors,
      COALESCE(attr.signups, 0) AS signups,
      COALESCE(tx.paid_orders, 0) AS paid_orders,
      COALESCE(tx.revenue, 0) AS revenue
    FROM attr
    FULL OUTER JOIN tx_by_channel tx ON tx.channel = attr.channel
    ORDER BY revenue DESC, visitors DESC
    LIMIT 15
  ) a;

  -- B. Payment Health, Failed/Refunded Orders & Buyer LTV Metrics
  WITH order_counts AS (
    SELECT
      COUNT(*) FILTER (WHERE UPPER(COALESCE(status, '')) = 'FAILED') AS failed_orders,
      COUNT(*) FILTER (WHERE UPPER(COALESCE(status, '')) = 'REFUNDED') AS refunded_orders,
      COUNT(*) FILTER (WHERE UPPER(COALESCE(status, '')) = 'DISPUTED') AS disputed_orders,
      COUNT(*) FILTER (WHERE UPPER(COALESCE(status, '')) = 'CREATED' AND created_at < NOW() - INTERVAL '1 hour') AS abandoned_orders
    FROM public.payment_orders
    WHERE created_at >= v_start_ts
  ),
  buyer_stats AS (
    SELECT
      LOWER(t.user_email) AS email,
      COUNT(*) AS tx_count,
      MIN(t.created_at) AS first_purchase_at,
      BOOL_OR(UPPER(COALESCE(NULLIF(to_jsonb(t)->>'item_type', ''), NULLIF(to_jsonb(t)->>'plan_type', ''), '')) IN ('SINGLE_PAPER', 'SINGLE')) AS bought_single,
      BOOL_OR(UPPER(COALESCE(NULLIF(to_jsonb(t)->>'item_type', ''), NULLIF(to_jsonb(t)->>'plan_type', ''), '')) NOT IN ('SINGLE_PAPER', 'SINGLE')) AS bought_pass
    FROM public.transactions t
    WHERE UPPER(COALESCE(t.status, '')) IN ('SUCCESS', 'CAPTURED')
    GROUP BY 1
  ),
  ltv_summary AS (
    SELECT
      COUNT(*) FILTER (WHERE tx_count >= 2) AS repeat_buyers,
      COUNT(*) FILTER (WHERE bought_single AND bought_pass) AS paper_to_pass_upgrades,
      COUNT(*) AS total_unique_buyers,
      COALESCE(
        ROUND(
          PERCENTILE_CONT(0.5) WITHIN GROUP (
            ORDER BY GREATEST(0, EXTRACT(EPOCH FROM (bs.first_purchase_at - p.created_at)) / 86400.0)
          )::NUMERIC,
          1
        ),
        0
      ) AS median_days_to_purchase
    FROM buyer_stats bs
    LEFT JOIN public.profiles p ON LOWER(p.email) = bs.email
    WHERE p.created_at IS NULL OR bs.first_purchase_at >= p.created_at
  )
  SELECT jsonb_build_object(
    'failed_orders', oc.failed_orders,
    'refunded_orders', oc.refunded_orders,
    'disputed_orders', oc.disputed_orders,
    'abandoned_orders', oc.abandoned_orders,
    'repeat_buyers', ls.repeat_buyers,
    'paper_to_pass_upgrades', ls.paper_to_pass_upgrades,
    'total_unique_buyers', ls.total_unique_buyers,
    'median_days_to_purchase', ls.median_days_to_purchase
  )
  INTO v_payment_health
  FROM order_counts oc, ltv_summary ls;

  -- C. B2B College Health, Utilization & Churn Risk
  SELECT COALESCE(jsonb_agg(row_to_json(c)), '[]'::JSONB)
  INTO v_colleges
  FROM (
    WITH active_usage AS (
      SELECT
        college_id::TEXT AS college_id,
        COUNT(DISTINCT user_id) FILTER (WHERE user_id IS NOT NULL) AS active_students,
        ROUND(COALESCE(SUM(active_seconds), 0) / 3600.0, 1) AS study_hours
      FROM public.user_module_daily_usage
      WHERE college_id IS NOT NULL
        AND usage_date >= v_start_date
      GROUP BY college_id::TEXT
    ),
    enrolled AS (
      SELECT
        cs.college_id::TEXT AS college_id,
        COUNT(*) FILTER (WHERE COALESCE((to_jsonb(cs)->>'is_deleted')::BOOLEAN, FALSE) = FALSE) AS enrolled_count
      FROM public.college_students cs
      GROUP BY cs.college_id::TEXT
    ),
    exams AS (
      SELECT
        me.college_id::TEXT AS college_id,
        COUNT(*) FILTER (WHERE COALESCE((to_jsonb(me)->>'is_deleted')::BOOLEAN, FALSE) = FALSE) AS exams_count
      FROM public.mock_exams me
      WHERE me.college_id IS NOT NULL
      GROUP BY me.college_id::TEXT
    ),
    attempts AS (
      SELECT
        a.college_id::TEXT AS college_id,
        COUNT(*) FILTER (WHERE a.status IN ('SUBMITTED', 'GRADED', 'TIMED_OUT', 'TERMINATED_MALPRACTICE')) AS submitted_attempts
      FROM public.student_exam_attempts a
      WHERE a.college_id IS NOT NULL
        AND COALESCE(
          NULLIF(to_jsonb(a)->>'submitted_at', '')::TIMESTAMPTZ,
          NULLIF(to_jsonb(a)->>'started_at', '')::TIMESTAMPTZ,
          NULLIF(to_jsonb(a)->>'created_at', '')::TIMESTAMPTZ,
          NOW()
        ) >= v_start_ts
      GROUP BY a.college_id::TEXT
    )
    SELECT
      col.id::TEXT AS college_id,
      col.name AS college_name,
      COALESCE(to_jsonb(col)->>'code', '') AS code,
      COALESCE(NULLIF(to_jsonb(col)->>'contract_status', ''), 'ACTIVE') AS contract_status,
      COALESCE(NULLIF(to_jsonb(col)->>'max_licenses', '')::INTEGER, 0) AS max_licenses,
      COALESCE(en.enrolled_count, 0) AS enrolled_students,
      COALESCE(au.active_students, 0) AS active_students,
      COALESCE(au.study_hours, 0) AS study_hours,
      COALESCE(ex.exams_count, 0) AS exams_conducted,
      COALESCE(att.submitted_attempts, 0) AS exam_submissions,
      CASE
        WHEN NULLIF(to_jsonb(col)->>'valid_until', '') IS NOT NULL
          THEN EXTRACT(DAY FROM (NULLIF(to_jsonb(col)->>'valid_until', '')::TIMESTAMPTZ - NOW()))::INTEGER
        ELSE NULL
      END AS days_to_expiry
    FROM public.colleges col
    LEFT JOIN enrolled en ON en.college_id = col.id::TEXT
    LEFT JOIN active_usage au ON au.college_id = col.id::TEXT
    LEFT JOIN exams ex ON ex.college_id = col.id::TEXT
    LEFT JOIN attempts att ON att.college_id = col.id::TEXT
    WHERE COALESCE((to_jsonb(col)->>'is_deleted')::BOOLEAN, FALSE) = FALSE
    ORDER BY active_students DESC, enrolled_students DESC
    LIMIT 30
  ) c;

  -- D. Jobs Board Demand & Zero-Result Searches
  WITH job_counts AS (
    SELECT
      COUNT(*) FILTER (WHERE event_name = 'job_viewed') AS job_views,
      COUNT(*) FILTER (WHERE event_name = 'job_apply_clicked') AS job_applies,
      COUNT(*) FILTER (WHERE event_name = 'job_saved') AS job_saves,
      COUNT(*) FILTER (WHERE event_name = 'jobs_auth_gate_shown') AS auth_gates_shown,
      COUNT(*) FILTER (WHERE event_name = 'jobs_zero_results') AS zero_result_count
    FROM public.product_milestone_events
    WHERE created_at >= v_start_ts
      AND event_name IN ('job_viewed', 'job_apply_clicked', 'job_saved', 'jobs_auth_gate_shown', 'jobs_zero_results')
  ),
  top_jobs AS (
    SELECT COALESCE(jsonb_agg(row_to_json(tj)), '[]'::JSONB) AS list
    FROM (
      SELECT
        COALESCE(NULLIF(metadata->>'company', ''), 'Unknown') AS company,
        COALESCE(NULLIF(metadata->>'title', ''), 'Role') AS title,
        COUNT(*) FILTER (WHERE event_name = 'job_viewed') AS views,
        COUNT(*) FILTER (WHERE event_name = 'job_apply_clicked') AS applies
      FROM public.product_milestone_events
      WHERE created_at >= v_start_ts
        AND event_name IN ('job_viewed', 'job_apply_clicked')
      GROUP BY 1, 2
      ORDER BY applies DESC, views DESC
      LIMIT 10
    ) tj
  ),
  zero_queries AS (
    SELECT COALESCE(jsonb_agg(row_to_json(zq)), '[]'::JSONB) AS list
    FROM (
      SELECT
        COALESCE(NULLIF(LOWER(TRIM(metadata->>'query')), ''), '(filter only)') AS query_text,
        COALESCE(NULLIF(LOWER(TRIM(metadata->>'location')), ''), 'any') AS location_text,
        COUNT(*) AS hits
      FROM public.product_milestone_events
      WHERE created_at >= v_start_ts
        AND event_name = 'jobs_zero_results'
      GROUP BY 1, 2
      ORDER BY hits DESC
      LIMIT 10
    ) zq
  )
  SELECT jsonb_build_object(
    'job_views', jc.job_views,
    'job_applies', jc.job_applies,
    'job_saves', jc.job_saves,
    'auth_gates_shown', jc.auth_gates_shown,
    'zero_result_count', jc.zero_result_count,
    'top_jobs', tj.list,
    'zero_result_queries', zq.list
  )
  INTO v_jobs_intel
  FROM job_counts jc, top_jobs tj, zero_queries zq;

  -- E. Compiler Overload, Language Split & Learning Friction
  WITH tech_counts AS (
    SELECT
      COUNT(*) FILTER (WHERE event_name = 'compiler_overloaded') AS compiler_overloads,
      COUNT(*) FILTER (WHERE event_name = 'aptitude_revealed') AS aptitude_reveals,
      COUNT(*) FILTER (WHERE event_name = 'code_run') AS code_runs,
      COUNT(*) FILTER (WHERE event_name = 'code_accepted') AS code_accepts,
      COUNT(*) FILTER (WHERE event_name = 'sql_run') AS sql_runs,
      COUNT(*) FILTER (WHERE event_name = 'sql_passed') AS sql_passes
    FROM public.product_milestone_events
    WHERE created_at >= v_start_ts
  ),
  lang_split AS (
    SELECT COALESCE(jsonb_agg(row_to_json(ls)), '[]'::JSONB) AS list
    FROM (
      SELECT
        LOWER(COALESCE(NULLIF(metadata->>'language', ''), 'unknown')) AS language,
        COUNT(*) AS runs,
        COUNT(*) FILTER (WHERE event_name IN ('code_accepted', 'sql_passed')) AS passes
      FROM public.product_milestone_events
      WHERE created_at >= v_start_ts
        AND event_name IN ('code_run', 'code_accepted', 'sql_run', 'sql_passed')
      GROUP BY 1
      ORDER BY runs DESC
    ) ls
  )
  SELECT jsonb_build_object(
    'compiler_overloads', tc.compiler_overloads,
    'aptitude_reveals', tc.aptitude_reveals,
    'code_runs', tc.code_runs,
    'code_accepts', tc.code_accepts,
    'sql_runs', tc.sql_runs,
    'sql_passes', tc.sql_passes,
    'language_split', ls.list
  )
  INTO v_tech_friction
  FROM tech_counts tc, lang_split ls;

  RETURN jsonb_build_object(
    'window_days', v_days,
    'acquisition', v_acquisition,
    'payment_health', v_payment_health,
    'colleges', v_colleges,
    'jobs_intel', v_jobs_intel,
    'tech_friction', v_tech_friction
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_admin_deep_analytics(INTEGER) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_admin_deep_analytics(INTEGER) TO authenticated;

-- Reload PostgREST schema cache so new RPCs are immediately callable via /rest/v1/rpc/
NOTIFY pgrst, 'reload schema';
