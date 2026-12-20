-- ============================================================================
-- PREPUNITE TARGET K HARDENING: DB GRANTS, PROFILES, PAPERS & LEGACY CLEANUP
-- Migration Name: TARGET_K_DB_PERMISSIONS_AND_POLICIES.sql
--
-- HIGH-STAKES CHECKPOINT SUMMARY:
--   Tables touched: profiles, paper_tab_nodes, exams, contact_messages,
--     payment_orders, transactions, user_paper_purchases, user_subscriptions.
--   RPCs updated/locked: fulfill_payment_order (terminal-state guard +
--     search_path), revoke_payment_entitlement, record_verified_coding_submission,
--     erase_user_learning_and_bookmark_data, erase_user_paper_purchases,
--     dpdp_delete_user_data, provision_campus_student_subscription,
--     dpdp_anonymise_inactive_profiles, dpdp_expire_subscriptions,
--     increment_experience_upvotes.
--   Triggers added: trg_prevent_profile_insert_privilege_escalation on profiles.
--   Backward compatibility: Preserves all backend service_role API paths and
--     legitimate user/TPO/admin reads while closing S03, S04, S05, S06 (DB),
--     S09, and S12 legacy data risks.
-- ============================================================================

BEGIN;

-- ----------------------------------------------------------------------------
-- 1. S06 (DB): HARDEN fulfill_payment_order WITH TERMINAL-STATE GUARD
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.fulfill_payment_order(
  p_order_id TEXT,
  p_payment_id TEXT,
  p_user_email TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_order RECORD;
  v_tx_status TEXT;
  v_normalized_email TEXT;
  v_days INTEGER := 30;
  v_plan_name TEXT := 'PrepUnite Pro (5 Mock Exams/mo)';
  v_existing_expiry TIMESTAMPTZ;
  v_new_expiry TIMESTAMPTZ;
BEGIN
  v_normalized_email := LOWER(TRIM(p_user_email));

  IF p_order_id IS NULL OR p_payment_id IS NULL OR v_normalized_email IS NULL THEN
    RAISE EXCEPTION 'Order ID, Payment ID, and User Email are required for fulfillment.';
  END IF;

  -- 1. Find and lock the pre-order record from ledger
  SELECT * INTO v_order
  FROM public.payment_orders
  WHERE order_id = p_order_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Order record % not found in server pre-order ledger.', p_order_id;
  END IF;

  -- Validate order ownership
  IF LOWER(TRIM(v_order.user_email)) != v_normalized_email THEN
    RAISE EXCEPTION 'Order ownership mismatch: Order % does not belong to %.', p_order_id, v_normalized_email;
  END IF;

  -- Validate currency
  IF v_order.currency IS NOT NULL AND UPPER(TRIM(v_order.currency)) != 'INR' THEN
    RAISE EXCEPTION 'Unsupported order currency: %.', v_order.currency;
  END IF;

  -- Terminal revocation guard [S06]: Never reactivate refunded/disputed/revoked orders
  IF UPPER(COALESCE(v_order.status, '')) IN ('REVOKED', 'REFUNDED', 'DISPUTED', 'CHARGEBACK', 'CANCELLED') THEN
    RAISE EXCEPTION 'Order % is in terminal state (%) and cannot be reactivated.', p_order_id, v_order.status;
  END IF;

  SELECT UPPER(COALESCE(status, '')) INTO v_tx_status
  FROM public.transactions
  WHERE payment_id = p_payment_id
  LIMIT 1;

  IF v_tx_status IN ('REVOKED', 'REFUNDED', 'DISPUTED', 'CHARGEBACK', 'CANCELLED') THEN
    RAISE EXCEPTION 'Payment % is in terminal state (%) and cannot restore access.', p_payment_id, v_tx_status;
  END IF;

  -- Idempotency check: already PAID with the same payment_id
  IF UPPER(COALESCE(v_order.status, '')) = 'PAID' AND v_order.payment_id = p_payment_id THEN
    RETURN jsonb_build_object(
      'success', true,
      'already_fulfilled', true,
      'item_type', v_order.item_type,
      'order_id', p_order_id,
      'payment_id', p_payment_id
    );
  END IF;

  IF UPPER(COALESCE(v_order.status, '')) = 'PAID' AND v_order.payment_id IS NOT NULL AND v_order.payment_id != p_payment_id THEN
    RAISE EXCEPTION 'Order % was already fulfilled with a different payment ID.', p_order_id;
  END IF;

  -- Mark ledger row as PAID
  UPDATE public.payment_orders
  SET status = 'PAID',
      payment_id = p_payment_id,
      updated_at = NOW()
  WHERE id = v_order.id;

  -- Upsert transaction record (do not overwrite terminal states)
  INSERT INTO public.transactions (
    user_email,
    payment_id,
    order_id,
    amount,
    currency,
    status,
    item_type,
    exam_id,
    created_at
  ) VALUES (
    v_normalized_email,
    p_payment_id,
    p_order_id,
    v_order.amount_inr,
    COALESCE(v_order.currency, 'INR'),
    'SUCCESS',
    v_order.item_type,
    v_order.exam_id,
    NOW()
  )
  ON CONFLICT (payment_id) DO UPDATE SET
    status = CASE
      WHEN UPPER(COALESCE(transactions.status, '')) IN ('REVOKED', 'REFUNDED', 'DISPUTED', 'CHARGEBACK', 'CANCELLED')
        THEN transactions.status
      ELSE 'SUCCESS'
    END,
    order_id = EXCLUDED.order_id,
    amount = EXCLUDED.amount,
    item_type = EXCLUDED.item_type;

  -- 2. Entitlement fulfillment based strictly on ledger's v_order.item_type
  IF v_order.item_type IN ('SINGLE_PAPER', 'SINGLE') THEN
    IF v_order.exam_id IS NULL THEN
      RAISE EXCEPTION 'Exam ID is required for single company paper purchases.';
    END IF;

    SELECT expires_at INTO v_existing_expiry
    FROM public.user_paper_purchases
    WHERE user_email = v_normalized_email AND exam_id = v_order.exam_id
    ORDER BY expires_at DESC
    LIMIT 1;

    IF v_existing_expiry IS NOT NULL AND v_existing_expiry > NOW() THEN
      v_new_expiry := v_existing_expiry + INTERVAL '30 days';
    ELSE
      v_new_expiry := NOW() + INTERVAL '30 days';
    END IF;

    INSERT INTO public.user_paper_purchases (
      user_email,
      exam_id,
      payment_id,
      amount_paid,
      expires_at,
      created_at
    ) VALUES (
      v_normalized_email,
      v_order.exam_id,
      p_payment_id,
      v_order.amount_inr,
      v_new_expiry,
      NOW()
    )
    ON CONFLICT (payment_id) DO UPDATE SET
      expires_at = EXCLUDED.expires_at,
      amount_paid = EXCLUDED.amount_paid;
  ELSE
    IF v_order.item_type LIKE 'ULTRA%' THEN
      IF v_order.item_type LIKE '%6M%' THEN
        v_days := 180;
        v_plan_name := 'PrepUnite Ultra 6-Month Pass (Unlimited)';
      ELSIF v_order.item_type LIKE '%1Y%' OR v_order.item_type LIKE '%YEARLY%' THEN
        v_days := 365;
        v_plan_name := 'PrepUnite Ultra 1-Year Pass (Unlimited)';
      ELSE
        v_days := 30;
        v_plan_name := 'PrepUnite Ultra (Unlimited)';
      END IF;
    ELSIF v_order.item_type LIKE 'PRO%' THEN
      IF v_order.item_type LIKE '%6M%' THEN
        v_days := 180;
        v_plan_name := 'PrepUnite Pro 6-Month Pass (5 Mock Exams/mo)';
      ELSIF v_order.item_type LIKE '%1Y%' OR v_order.item_type LIKE '%YEARLY%' THEN
        v_days := 365;
        v_plan_name := 'PrepUnite Pro 1-Year Pass (5 Mock Exams/mo)';
      ELSE
        v_days := 30;
        v_plan_name := 'PrepUnite Pro (5 Mock Exams/mo)';
      END IF;
    ELSIF v_order.item_type IN ('PLUS', 'PLUS_MONTHLY', 'MONTHLY', 'MONTHLY_PASS') THEN
      v_days := 30;
      v_plan_name := 'PrepUnite Pro (5 Mock Exams/mo)';
    ELSIF v_order.item_type = 'QUARTERLY' THEN
      v_days := 90;
      v_plan_name := 'PrepUnite Pro Quarterly Pass';
    ELSIF v_order.item_type = 'YEARLY' THEN
      v_days := 365;
      v_plan_name := 'PrepUnite Ultra 1-Year Pass (Unlimited)';
    ELSE
      v_days := 30;
      v_plan_name := 'PrepUnite Pro (5 Mock Exams/mo)';
    END IF;

    SELECT expires_at INTO v_existing_expiry
    FROM public.user_subscriptions
    WHERE user_email = v_normalized_email
      AND status = 'ACTIVE'
      AND expires_at > NOW()
    ORDER BY expires_at DESC
    LIMIT 1;

    IF v_existing_expiry IS NOT NULL AND v_existing_expiry > NOW() THEN
      v_new_expiry := v_existing_expiry + (v_days || ' days')::INTERVAL;
    ELSE
      v_new_expiry := NOW() + (v_days || ' days')::INTERVAL;
    END IF;

    INSERT INTO public.user_subscriptions (
      user_email,
      plan_name,
      payment_id,
      status,
      expires_at,
      created_at,
      updated_at
    ) VALUES (
      v_normalized_email,
      v_plan_name,
      p_payment_id,
      'ACTIVE',
      v_new_expiry,
      NOW(),
      NOW()
    )
    ON CONFLICT (payment_id) DO UPDATE SET
      plan_name = EXCLUDED.plan_name,
      status = CASE
        WHEN UPPER(COALESCE(user_subscriptions.status, '')) IN ('REVOKED', 'REFUNDED', 'DISPUTED', 'CANCELLED')
          THEN user_subscriptions.status
        ELSE 'ACTIVE'
      END,
      expires_at = EXCLUDED.expires_at,
      updated_at = NOW();
  END IF;

  RETURN jsonb_build_object(
    'success', true,
    'item_type', v_order.item_type,
    'plan_name', v_plan_name,
    'order_id', p_order_id,
    'payment_id', p_payment_id,
    'expires_at', v_new_expiry
  );
END;
$$;

-- ----------------------------------------------------------------------------
-- 2. S03 & S04: REVOKE CLIENT EXECUTE ON ALL PRIVILEGED RPC OVERLOADS
-- ----------------------------------------------------------------------------
DO $$
DECLARE
  r RECORD;
BEGIN
  FOR r IN (
    SELECT p.oid::regprocedure AS proc_sig
    FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public'
      AND p.proname IN (
        'fulfill_payment_order',
        'revoke_payment_entitlement',
        'record_verified_coding_submission',
        'record_exam_passcode_failure',
        'dpdp_delete_user_data',
        'erase_user_learning_and_bookmark_data',
        'erase_user_paper_purchases',
        'provision_campus_student_subscription',
        'protect_exam_attempt_score_columns',
        'dpdp_anonymise_inactive_profiles',
        'dpdp_expire_subscriptions',
        'increment_experience_upvotes'
      )
  ) LOOP
    EXECUTE 'REVOKE ALL ON FUNCTION ' || r.proc_sig || ' FROM PUBLIC, anon, authenticated;';
    EXECUTE 'GRANT EXECUTE ON FUNCTION ' || r.proc_sig || ' TO service_role;';
  END LOOP;
END $$;

-- ----------------------------------------------------------------------------
-- 3. S05: LOCK DOWN public.profiles VISIBILITY & INSERT PRIVILEGE ESCALATION
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles public read" ON public.profiles;
DROP POLICY IF EXISTS "Public read profiles" ON public.profiles;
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

DROP POLICY IF EXISTS "profiles_insert_policy" ON public.profiles;
CREATE POLICY "profiles_insert_policy" ON public.profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (
    (SELECT public.is_admin())
    OR (
      id = (SELECT auth.uid())
      AND LOWER(COALESCE(role, 'user')) = 'user'
      AND COALESCE(is_tpo_admin, false) = false
    )
  );

CREATE OR REPLACE FUNCTION public.prevent_profile_insert_privilege_escalation()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF COALESCE(auth.jwt()->>'role', '') = 'service_role' OR public.is_admin() THEN
    RETURN NEW;
  END IF;

  NEW.role := 'user';
  NEW.is_tpo_admin := false;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_prevent_profile_insert_privilege_escalation ON public.profiles;
CREATE TRIGGER trg_prevent_profile_insert_privilege_escalation
  BEFORE INSERT ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_profile_insert_privilege_escalation();

-- ----------------------------------------------------------------------------
-- 4. S09: REMOVE CONFLICTING PERMISSIVE POLICIES ON paper_tab_nodes & EXAMS
-- ----------------------------------------------------------------------------
REVOKE SELECT (paper_tabs) ON public.exams FROM PUBLIC, anon, authenticated;

ALTER TABLE public.paper_tab_nodes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "paper_tab_nodes_select_policy" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "Public read paper tab nodes" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "Public select paper nodes" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "Allow select" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "Allow public read access to paper_tab_nodes" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "Allow all operations paper_tab_nodes" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "Secure select paper nodes" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "Admin manage paper tab nodes" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "Admin write paper nodes" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "paper_tab_nodes_insert_policy" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "paper_tab_nodes_update_policy" ON public.paper_tab_nodes;
DROP POLICY IF EXISTS "paper_tab_nodes_delete_policy" ON public.paper_tab_nodes;

CREATE POLICY "paper_tab_nodes_select_policy" ON public.paper_tab_nodes
  FOR SELECT
  USING (
    COALESCE(is_deleted, false) = false
    AND (
      is_free = true
      OR (SELECT public.is_admin())
      OR (
        (SELECT auth.jwt()->>'email') IS NOT NULL
        AND public.check_user_paper_access(LOWER(auth.jwt()->>'email'), exam_id::TEXT)
      )
    )
  );

CREATE POLICY "paper_tab_nodes_insert_policy" ON public.paper_tab_nodes
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT public.is_admin()));

CREATE POLICY "paper_tab_nodes_update_policy" ON public.paper_tab_nodes
  FOR UPDATE TO authenticated
  USING ((SELECT public.is_admin()))
  WITH CHECK ((SELECT public.is_admin()));

CREATE POLICY "paper_tab_nodes_delete_policy" ON public.paper_tab_nodes
  FOR DELETE TO authenticated
  USING ((SELECT public.is_admin()));

-- ----------------------------------------------------------------------------
-- 5. S12 CLEANUP: PURGE LEGACY PASSCODE & EXAM BACKUPS FROM contact_messages
-- ----------------------------------------------------------------------------
DELETE FROM public.contact_messages
WHERE subject LIKE 'B2B_PASSCODE:%'
   OR subject LIKE 'B2B_EXAM:%';

COMMIT;
