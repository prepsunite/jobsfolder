-- ============================================================================
-- PREPUNITE TARGET J HARDENING: AUDIT REMEDIATION & DEFENSE-IN-DEPTH
-- Migration Name: TARGET_J_AUDIT_SECURITY_HARDENING.sql
--
-- HIGH-STAKES CHECKPOINT SUMMARY:
--   Tables touched: contact_messages, mock_exam_secrets,
--     exam_passcode_attempts (new), support_attachment_owners (new),
--     storage.buckets (support_attachments), storage.objects,
--     topic_questions, technical_mcqs, technical_problems.
--   RPCs added/updated: record_exam_passcode_failure,
--     get_mock_exam_attempt_solutions.
--   Backward compatibility: Preserves all practice RPCs, admin table reads,
--     and service_role exam engine paths while closing public/unprivileged
--     bypass vectors.
-- ============================================================================

BEGIN;

-- ----------------------------------------------------------------------------
-- 1. S12: RESERVE INTERNAL SUBJECTS ON contact_messages & HARDEN PASSCODE STORAGE
-- ----------------------------------------------------------------------------
DROP POLICY IF EXISTS "contact_messages_insert_policy" ON public.contact_messages;
CREATE POLICY "contact_messages_insert_policy" ON public.contact_messages
  FOR INSERT
  WITH CHECK (
    length(trim(COALESCE(email, ''))) > 3
    AND length(trim(COALESCE(message, ''))) > 0
    AND (
      (SELECT public.is_admin())
      OR NOT (COALESCE(subject, '') ~* '^(B2B_|EXAM_|SYSTEM_)')
    )
  );

-- Purge any legacy plaintext passcodes stored alongside hashes in mock_exam_secrets
UPDATE public.mock_exam_secrets
SET access_passcode = NULL
WHERE access_passcode IS NOT NULL;

-- Shared cross-instance failed passcode attempt tracker (service_role only)
CREATE TABLE IF NOT EXISTS public.exam_passcode_attempts (
  exam_id TEXT NOT NULL,
  actor_key TEXT NOT NULL,
  failed_count INTEGER NOT NULL DEFAULT 1,
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (exam_id, actor_key)
);

ALTER TABLE public.exam_passcode_attempts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.exam_passcode_attempts FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.exam_passcode_attempts TO service_role;

DROP FUNCTION IF EXISTS public.record_exam_passcode_failure(TEXT, TEXT);
CREATE OR REPLACE FUNCTION public.record_exam_passcode_failure(
  p_exam_id TEXT,
  p_actor_key TEXT
)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_count INTEGER;
BEGIN
  INSERT INTO public.exam_passcode_attempts (
    exam_id,
    actor_key,
    failed_count,
    window_started_at,
    updated_at
  ) VALUES (
    p_exam_id,
    p_actor_key,
    1,
    NOW(),
    NOW()
  )
  ON CONFLICT (exam_id, actor_key) DO UPDATE SET
    failed_count = CASE
      WHEN exam_passcode_attempts.window_started_at < NOW() - INTERVAL '15 minutes' THEN 1
      ELSE exam_passcode_attempts.failed_count + 1
    END,
    window_started_at = CASE
      WHEN exam_passcode_attempts.window_started_at < NOW() - INTERVAL '15 minutes' THEN NOW()
      ELSE exam_passcode_attempts.window_started_at
    END,
    updated_at = NOW()
  RETURNING failed_count INTO v_count;

  RETURN v_count;
END;
$$;

REVOKE ALL ON FUNCTION public.record_exam_passcode_failure(TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_exam_passcode_failure(TEXT, TEXT) TO service_role;

-- ----------------------------------------------------------------------------
-- 2. S14: PRIVATE SUPPORT ATTACHMENTS BUCKET & OWNERSHIP TABLE
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'support_attachments',
  'support_attachments',
  false,
  5242880,
  ARRAY['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/gif'];

DROP POLICY IF EXISTS "Admins read support_attachments" ON storage.objects;
CREATE POLICY "Admins read support_attachments"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'support_attachments'
    AND (SELECT public.is_admin())
  );

CREATE TABLE IF NOT EXISTS public.support_attachment_owners (
  storage_path TEXT PRIMARY KEY,
  owner_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.support_attachment_owners ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.support_attachment_owners FROM PUBLIC, anon;
GRANT SELECT, INSERT ON TABLE public.support_attachment_owners TO authenticated;
GRANT ALL ON TABLE public.support_attachment_owners TO service_role;

DROP POLICY IF EXISTS "Read own or admin support_attachment_owners" ON public.support_attachment_owners;
CREATE POLICY "Read own or admin support_attachment_owners"
  ON public.support_attachment_owners
  FOR SELECT
  TO authenticated
  USING (
    owner_user_id = auth.uid()
    OR (SELECT public.is_admin())
  );

-- ----------------------------------------------------------------------------
-- 3. S10: REVOKE ANONYMOUS DIRECT READS ON RAW QUESTION BANK TABLES
--    (Practice users consume sanitized RPCs; Admins read via authenticated RLS)
-- ----------------------------------------------------------------------------
REVOKE SELECT ON TABLE public.topic_questions FROM anon;
REVOKE SELECT ON TABLE public.technical_mcqs FROM anon;
REVOKE SELECT ON TABLE public.technical_problems FROM anon;

-- ----------------------------------------------------------------------------
-- 4. S11 / CHECK 12: ENFORCE show_results_immediately & ASSIGNED SUBSET IN RPC
-- ----------------------------------------------------------------------------
DROP FUNCTION IF EXISTS public.get_mock_exam_attempt_solutions(TEXT);
CREATE OR REPLACE FUNCTION public.get_mock_exam_attempt_solutions(p_attempt_id TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_attempt RECORD;
  v_exam RECORD;
  v_is_privileged BOOLEAN := false;
  v_is_window_live BOOLEAN := false;
  v_withheld_by_flag BOOLEAN := false;
  v_assigned JSONB;
  v_section RECORD;
  v_q_id TEXT;
  v_questions JSONB := '[]'::jsonb;
  v_q RECORD;
BEGIN
  SELECT * INTO v_attempt
  FROM public.student_exam_attempts
  WHERE id::TEXT = p_attempt_id;

  IF v_attempt IS NULL THEN
    RAISE EXCEPTION 'Attempt not found';
  END IF;

  IF v_attempt.status NOT IN ('SUBMITTED', 'GRADED', 'TIMED_OUT', 'TERMINATED_MALPRACTICE') THEN
    RAISE EXCEPTION 'Solutions are only accessible after the exam has been submitted.';
  END IF;

  v_is_privileged := (
    COALESCE(auth.jwt()->>'role', '') = 'service_role'
    OR public.is_admin()
    OR public.is_tpo_for_college(v_attempt.college_id::TEXT)
  );

  IF NOT (
    v_is_privileged
    OR v_attempt.student_id::TEXT = COALESCE(auth.uid()::TEXT, '')
    OR v_attempt.student_id::TEXT = LOWER(COALESCE(auth.jwt()->>'email', ''))
    OR LOWER(COALESCE(v_attempt.student_email, '')) = LOWER(COALESCE(auth.jwt()->>'email', ''))
  ) THEN
    RAISE EXCEPTION 'Access denied to this attempt review';
  END IF;

  SELECT * INTO v_exam FROM public.mock_exams WHERE id::TEXT = v_attempt.mock_exam_id::TEXT;
  IF v_exam IS NOT NULL THEN
    v_is_window_live := (
      NOT v_is_privileged
      AND UPPER(COALESCE(v_exam.college_id::TEXT, '')) NOT IN ('SELF', 'INDIVIDUAL')
      AND (v_exam.start_time IS NOT NULL OR v_exam.end_time IS NOT NULL)
      AND (v_exam.end_time IS NULL OR NOW() < v_exam.end_time)
    );
    v_withheld_by_flag := (
      NOT v_is_privileged
      AND COALESCE(v_exam.show_results_immediately, TRUE) = FALSE
    );

    IF v_is_window_live OR v_withheld_by_flag THEN
      RETURN jsonb_build_object(
        'attempt_id', p_attempt_id,
        'isWindowLive', v_is_window_live,
        'solutionsWithheld', true,
        'examEndTime', v_exam.end_time,
        'status', v_attempt.status,
        'total_score', v_attempt.total_score,
        'max_possible_score', v_attempt.max_possible_score,
        'percentage', v_attempt.percentage,
        'passed', v_attempt.passed,
        'questions', '[]'::jsonb
      );
    END IF;

    v_assigned := CASE
      WHEN v_attempt.assigned_question_ids IS NOT NULL
           AND jsonb_typeof(v_attempt.assigned_question_ids) = 'array'
           AND jsonb_array_length(v_attempt.assigned_question_ids) > 0
      THEN v_attempt.assigned_question_ids
      ELSE NULL
    END;

    -- Fail closed for non-privileged callers when no persisted assignment exists
    IF NOT v_is_privileged AND v_assigned IS NULL THEN
      RETURN jsonb_build_object(
        'attempt_id', p_attempt_id,
        'mock_exam_id', v_attempt.mock_exam_id,
        'status', v_attempt.status,
        'isWindowLive', false,
        'solutionsWithheld', false,
        'questions', '[]'::jsonb
      );
    END IF;

    FOR v_section IN
      SELECT * FROM public.mock_exam_sections
      WHERE mock_exam_id::TEXT = v_exam.id::TEXT
      ORDER BY section_order ASC
    LOOP
      IF v_section.question_ids IS NOT NULL THEN
        FOREACH v_q_id IN ARRAY v_section.question_ids
        LOOP
          IF v_assigned IS NOT NULL AND NOT (v_assigned ? v_q_id) THEN
            CONTINUE;
          END IF;

          SELECT id::TEXT AS id, statement, options, difficulty, topic_id, question_number,
                 correct_answer, explanation, structured_explanation
          INTO v_q
          FROM public.topic_questions
          WHERE id::TEXT = v_q_id;

          IF v_q IS NOT NULL THEN
            v_questions := v_questions || jsonb_build_object(
              'id', v_q.id,
              'statement', v_q.statement,
              'options', v_q.options,
              'difficulty', v_q.difficulty,
              'topic_id', v_q.topic_id,
              'question_number', v_q.question_number,
              'correct_answer', v_q.correct_answer,
              'explanation', v_q.explanation,
              'structured_explanation', v_q.structured_explanation
            );
            CONTINUE;
          END IF;

          SELECT id::TEXT AS id, question, code_snippet, options, difficulty, topic_id, correct_option_index, explanation
          INTO v_q
          FROM public.technical_mcqs
          WHERE id::TEXT = v_q_id;

          IF v_q IS NOT NULL THEN
            v_questions := v_questions || jsonb_build_object(
              'id', v_q.id,
              'statement', v_q.question,
              'code_snippet', v_q.code_snippet,
              'options', v_q.options,
              'difficulty', v_q.difficulty,
              'topic_id', v_q.topic_id,
              'correct_answer', v_q.correct_option_index,
              'explanation', v_q.explanation,
              'isTechnicalMcq', true
            );
            CONTINUE;
          END IF;

          SELECT id::TEXT AS id, title, description, constraints, sample_input, sample_output,
                 explanation, test_cases, solutions, level, category
          INTO v_q
          FROM public.technical_problems
          WHERE id::TEXT = v_q_id;

          IF v_q IS NOT NULL THEN
            v_questions := v_questions || jsonb_build_object(
              'id', v_q.id,
              'title', v_q.title,
              'statement', v_q.description,
              'description', v_q.description,
              'options', '[]'::jsonb,
              'difficulty', COALESCE(v_q.level, 'MEDIUM'),
              'topic_id', v_q.category,
              'structured_explanation', v_q.explanation,
              'constraints', v_q.constraints,
              'sample_input', v_q.sample_input,
              'sample_output', v_q.sample_output,
              'test_cases', v_q.test_cases,
              'solutions', v_q.solutions,
              'isCodingProblem', true
            );
          END IF;
        END LOOP;
      END IF;
    END LOOP;
  END IF;

  RETURN jsonb_build_object(
    'attempt_id', p_attempt_id,
    'mock_exam_id', v_attempt.mock_exam_id,
    'student_id', v_attempt.student_id,
    'college_id', v_attempt.college_id,
    'status', v_attempt.status,
    'started_at', v_attempt.started_at,
    'submitted_at', v_attempt.submitted_at,
    'time_spent_seconds', v_attempt.time_spent_seconds,
    'total_score', v_attempt.total_score,
    'max_possible_score', v_attempt.max_possible_score,
    'percentage', v_attempt.percentage,
    'passed', v_attempt.passed,
    'tab_switch_count', v_attempt.tab_switch_count,
    'proctor_events', v_attempt.proctor_events,
    'responses', v_attempt.responses,
    'student_responses', v_attempt.responses,
    'questions', v_questions,
    'isWindowLive', false,
    'solutionsWithheld', false,
    'examEndTime', v_exam.end_time
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_mock_exam_attempt_solutions(TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_mock_exam_attempt_solutions(TEXT) TO authenticated, service_role;

COMMIT;
