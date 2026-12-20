-- ============================================================================
-- PREPUNITE TARGET L HARDENING: LIVE SMOKE-TEST REMEDIATION
-- Migration Name: TARGET_L_LIVE_SMOKE_FIXES.sql
--
-- Fixes the 2 live findings caught by the read-only Supabase smoke test:
--   1. public.profiles still allowed anon SELECT due to a leftover permissive
--      policy (e.g. "Public profile view"). Dynamically drops ALL SELECT
--      policies on public.profiles, revokes anon SELECT, and restores the
--      strict owner / admin / college TPO policy.
--   2. public.exams still allowed anon SELECT on paper_tabs because a
--      table-level GRANT SELECT overrides column-level REVOKE SELECT.
--      Revokes table-level SELECT and re-grants strictly non-paper_tabs columns.
-- ============================================================================

BEGIN;

-- ----------------------------------------------------------------------------
-- 1. S05: DROP ALL LEGACY SELECT POLICIES ON public.profiles & REVOKE anon
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
REVOKE SELECT ON TABLE public.profiles FROM anon;

DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN (
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'profiles'
      AND cmd = 'SELECT'
  ) LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.profiles;', pol.policyname);
  END LOOP;
END $$;

CREATE POLICY "profiles_select_policy" ON public.profiles
  FOR SELECT
  TO authenticated
  USING (
    id = (SELECT auth.uid())
    OR (SELECT public.is_admin())
    OR (
      college_id IS NOT NULL
      AND (SELECT public.is_tpo_for_college(college_id::TEXT))
    )
  );

-- ----------------------------------------------------------------------------
-- 2. S09: REPLACE TABLE-LEVEL SELECT ON public.exams WITH EXPLICIT COLUMN GRANT
--    (Excludes paper_tabs so clients must read paid tabs via /api/get-papers)
-- ----------------------------------------------------------------------------
DO $$
DECLARE
  safe_cols TEXT;
BEGIN
  SELECT string_agg(quote_ident(column_name), ', ' ORDER BY ordinal_position)
  INTO safe_cols
  FROM information_schema.columns
  WHERE table_schema = 'public'
    AND table_name = 'exams'
    AND column_name <> 'paper_tabs';

  IF safe_cols IS NULL OR safe_cols = '' THEN
    RAISE EXCEPTION 'Could not resolve safe columns for public.exams';
  END IF;

  EXECUTE 'REVOKE SELECT ON TABLE public.exams FROM PUBLIC, anon, authenticated;';
  EXECUTE format('GRANT SELECT (%s) ON TABLE public.exams TO anon, authenticated;', safe_cols);
END $$;

COMMIT;
