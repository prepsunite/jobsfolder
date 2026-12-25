-- ============================================================================
-- PUBLIC PRACTICE ANSWERS & PAGINATION MIGRATION
-- File: database/migrations/PUBLIC_PRACTICE_ANSWERS_AND_PAGINATION.sql
--
-- Purpose:
--   1. Allow cold organic/SEO visitors (anon) to verify single practice MCQ
--      answers and view step-by-step explanations in Practice Mode without
--      forcing signup first.
--   2. Preserve anti-cheat integrity: _is_question_locked_for_caller(p_question_id)
--      still blocks verification whenever a question belongs to a currently LIVE
--      scheduled campus/public exam window (or an authenticated user's IN_PROGRESS
--      attempt). Hidden/deleted questions are also excluded for non-admins.
--   3. Raise get_practice_topic_questions per-call ceiling from 100 -> 200 so
--      frontend pagination can traverse entire topics beyond 60 questions.
-- ============================================================================

BEGIN;

-- 1. Update get_practice_topic_questions per-call ceiling (200 max per page)
DROP FUNCTION IF EXISTS public.get_practice_topic_questions(TEXT[], TEXT, INT, INT);
CREATE OR REPLACE FUNCTION public.get_practice_topic_questions(
  p_topic_ids TEXT[],
  p_difficulty TEXT DEFAULT 'ALL',
  p_limit INT DEFAULT 100,
  p_offset INT DEFAULT 0
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_items JSONB;
BEGIN
  SELECT COALESCE(jsonb_agg(row_obj), '[]'::jsonb)
  INTO v_items
  FROM (
    SELECT jsonb_build_object(
      'id', tq.id::TEXT,
      'topic_id', tq.topic_id,
      'question_number', tq.question_number,
      'statement', tq.statement,
      'options', tq.options,
      'difficulty', COALESCE(tq.difficulty, 'MEDIUM'),
      'difficulty_level', COALESCE(tq.difficulty_level, 2),
      'is_hidden', COALESCE(tq.is_hidden, false),
      'created_at', tq.created_at,
      'sample_input', (to_jsonb(tq) ->> 'sample_input'),
      'sample_output', (to_jsonb(tq) ->> 'sample_output'),
      'passage', CASE
        WHEN tq.structured_explanation IS NOT NULL AND jsonb_typeof(to_jsonb(tq.structured_explanation)) = 'object'
          THEN (to_jsonb(tq.structured_explanation) ->> 'passage')
        ELSE NULL END,
      'passageTitle', CASE
        WHEN tq.structured_explanation IS NOT NULL AND jsonb_typeof(to_jsonb(tq.structured_explanation)) = 'object'
          THEN (to_jsonb(tq.structured_explanation) ->> 'passageTitle')
        ELSE NULL END,
      'answer_locked', public._is_question_locked_for_caller(tq.id::TEXT)
    ) AS row_obj
    FROM public.topic_questions tq
    WHERE tq.topic_id = ANY(p_topic_ids)
      AND COALESCE(tq.is_deleted, false) = false
      AND COALESCE(tq.is_hidden, false) = false
      AND (p_difficulty IS NULL OR UPPER(p_difficulty) = 'ALL' OR UPPER(COALESCE(tq.difficulty, 'MEDIUM')) = UPPER(p_difficulty))
    ORDER BY tq.question_number ASC NULLS LAST, tq.created_at ASC
    LIMIT LEAST(GREATEST(COALESCE(p_limit, 100), 1), 200)
    OFFSET GREATEST(COALESCE(p_offset, 0), 0)
  ) sub;

  RETURN v_items;
END;
$$;

REVOKE ALL ON FUNCTION public.get_practice_topic_questions(TEXT[], TEXT, INT, INT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_practice_topic_questions(TEXT[], TEXT, INT, INT) TO anon, authenticated, service_role;

-- 2. Allow anon + authenticated practice verification while enforcing live exam locks
DROP FUNCTION IF EXISTS public.verify_practice_question_answer(TEXT, TEXT, BOOLEAN);
CREATE OR REPLACE FUNCTION public.verify_practice_question_answer(
  p_question_id TEXT,
  p_selected_option TEXT DEFAULT NULL,
  p_reveal BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_q RECORD;
  v_raw TEXT;
  v_correct_letter TEXT;
  v_sel TEXT;
  v_is_correct BOOLEAN := FALSE;
BEGIN
  IF public._is_question_locked_for_caller(p_question_id) THEN
    RETURN jsonb_build_object(
      'locked', true,
      'is_correct', false,
      'message', 'Answer verification is disabled while this question is part of an active examination window.'
    );
  END IF;

  SELECT id::TEXT AS id, correct_answer, explanation, structured_explanation
  INTO v_q
  FROM public.topic_questions
  WHERE id::TEXT = p_question_id
    AND COALESCE(is_deleted, false) = false
    AND (COALESCE(is_hidden, false) = false OR public.is_admin());

  IF v_q IS NULL THEN
    RAISE EXCEPTION 'Question not found.';
  END IF;

  v_raw := UPPER(TRIM(COALESCE(v_q.correct_answer::TEXT, '0')));
  IF v_raw ~ '^\d+$' THEN
    v_correct_letter := CHR(65 + LEAST(GREATEST(v_raw::INT, 0), 5));
  ELSIF v_raw ~ '^[A-F]$' THEN
    v_correct_letter := v_raw;
  ELSE
    v_correct_letter := 'A';
  END IF;

  IF p_selected_option IS NOT NULL AND TRIM(p_selected_option) != '' THEN
    v_sel := UPPER(TRIM(p_selected_option));
    IF v_sel ~ '^\d+$' THEN
      v_sel := CHR(65 + LEAST(GREATEST(v_sel::INT, 0), 5));
    END IF;
    v_is_correct := (v_sel = v_correct_letter);
  END IF;

  RETURN jsonb_build_object(
    'locked', false,
    'is_correct', v_is_correct,
    'correct_answer', CASE WHEN v_is_correct OR COALESCE(p_reveal, false) THEN v_correct_letter ELSE NULL END,
    'explanation', CASE WHEN v_is_correct OR COALESCE(p_reveal, false) THEN COALESCE(v_q.explanation, '') ELSE NULL END,
    'structured_explanation', CASE WHEN v_is_correct OR COALESCE(p_reveal, false) THEN v_q.structured_explanation ELSE NULL END
  );
END;
$$;

REVOKE ALL ON FUNCTION public.verify_practice_question_answer(TEXT, TEXT, BOOLEAN) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.verify_practice_question_answer(TEXT, TEXT, BOOLEAN) TO anon, authenticated, service_role;

COMMIT;
