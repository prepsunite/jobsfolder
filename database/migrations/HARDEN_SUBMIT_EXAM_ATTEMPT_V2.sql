-- ============================================================================
-- Migration: Harden submit_exam_attempt_v2 Grading & Deadline Authority
-- Changes:
--   1. Requires 100% passed test cases (v_test_cases_passed >= v_total_test_cases
--      and v_total_test_cases > 0) for coding v_is_correct accuracy metrics,
--      while preserving proportional partial marks (v_coding_marks).
--   2. Enforces server deadline response authority: past deadline + 2 min grace
--      (for non-admin/non-service callers), grades strictly from server-autosaved
--      v_attempt.responses rather than late client p_responses.
--   3. Preserves __server_meta on student_exam_attempts.responses when present.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.submit_exam_attempt_v2(
  p_attempt_id TEXT,
  p_responses JSONB,
  p_time_spent_seconds INT,
  p_proctor_events JSONB DEFAULT '[]'::jsonb,
  p_tab_switch_count INT DEFAULT 0,
  p_status_override TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_attempt RECORD;
  v_exam RECORD;
  v_section RECORD;
  v_q_id TEXT;
  v_correct_ans INT;
  v_student_selected INT;
  v_is_correct BOOLEAN;
  v_marks_per_q NUMERIC;
  v_neg_mark NUMERIC;
  v_total_score NUMERIC := 0.00;
  v_max_possible_score NUMERIC := 0.00;
  v_percentage NUMERIC := 0.00;
  v_passed BOOLEAN := false;
  v_status TEXT;
  v_graded_responses JSONB := '{}'::jsonb;
  v_authoritative_responses JSONB := '{}'::jsonb;
  v_item_resp JSONB;
  v_marked_review BOOLEAN;
  v_time_spent INT;
  v_raw_correct TEXT;
  v_effective_tab_switches INT;
  v_is_service BOOLEAN := (COALESCE((SELECT auth.jwt()->>'role'), '') = 'service_role');
  v_owner_email TEXT;
  v_actual_elapsed INT;
  v_deadline TIMESTAMPTZ;
  v_is_late_past_grace BOOLEAN := false;

  v_sec_q_count INT;
  v_sec_attempted INT;
  v_sec_correct INT;
  v_sec_incorrect INT;
  v_sec_score NUMERIC;
  v_sec_max NUMERIC;
  v_clamped_sec_score NUMERIC;

  v_total_questions INT := 0;
  v_total_attempted INT := 0;
  v_total_correct INT := 0;
  v_total_incorrect INT := 0;
  v_sections_summary JSONB := '[]'::jsonb;
  v_result_summary JSONB;

  v_test_cases_passed INT;
  v_total_test_cases INT;
  v_pass_ratio NUMERIC;
  v_coding_marks NUMERIC;
  v_assigned_subset JSONB;
  v_sub_rec RECORD;
  v_code_sol TEXT;
BEGIN
  SELECT * INTO v_attempt
  FROM public.student_exam_attempts
  WHERE id::TEXT = p_attempt_id::TEXT
  FOR UPDATE;

  IF v_attempt IS NULL THEN
    RAISE EXCEPTION 'Attempt % not found.', p_attempt_id;
  END IF;

  IF NOT (
    v_is_service
    OR public.is_admin()
    OR public.is_tpo_for_college(v_attempt.college_id::TEXT)
    OR v_attempt.student_id::TEXT = COALESCE(auth.uid()::TEXT, '')
    OR v_attempt.student_id::TEXT = LOWER(COALESCE(auth.jwt()->>'email', ''))
    OR LOWER(COALESCE(v_attempt.student_email, '')) = LOWER(COALESCE(auth.jwt()->>'email', ''))
  ) THEN
    RAISE EXCEPTION 'Unauthorized: You do not own this exam attempt.';
  END IF;

  IF v_attempt.status IN ('SUBMITTED', 'GRADED', 'TIMED_OUT', 'TERMINATED_MALPRACTICE') AND NOT public.is_admin() AND NOT v_is_service THEN
    RETURN jsonb_build_object(
      'id', v_attempt.id,
      'status', v_attempt.status,
      'total_score', v_attempt.total_score,
      'max_possible_score', v_attempt.max_possible_score,
      'percentage', v_attempt.percentage,
      'passed', v_attempt.passed,
      'already_finalized', true
    );
  END IF;

  SELECT * INTO v_exam FROM public.mock_exams WHERE id::TEXT = v_attempt.mock_exam_id::TEXT;
  IF v_exam IS NULL THEN
    RAISE EXCEPTION 'Associated mock exam not found.';
  END IF;

  -- Compute server elapsed time & deadline from started_at + duration_minutes and exam end_time
  v_actual_elapsed := GREATEST(0, COALESCE(EXTRACT(EPOCH FROM (NOW() - COALESCE(v_attempt.started_at, NOW())))::INT, p_time_spent_seconds, 0));
  v_deadline := COALESCE(
    v_attempt.server_deadline_at,
    LEAST(
      COALESCE(v_attempt.started_at, NOW()) + (COALESCE(v_exam.duration_minutes, 90) * INTERVAL '1 minute'),
      COALESCE(v_exam.end_time, 'infinity'::timestamptz)
    )
  );

  v_is_late_past_grace := (NOW() > (v_deadline + INTERVAL '2 minutes')) AND NOT public.is_admin() AND NOT v_is_service;
  IF v_is_late_past_grace THEN
    v_status := 'TIMED_OUT';
  END IF;

  -- Enforce deadline authority: past deadline + grace, ignore late client payload and grade server-autosaved responses
  IF v_is_late_past_grace THEN
    v_authoritative_responses := COALESCE(v_attempt.responses, '{}'::jsonb);
  ELSE
    v_authoritative_responses := COALESCE(v_attempt.responses, '{}'::jsonb) || COALESCE(p_responses, '{}'::jsonb);
  END IF;

  v_effective_tab_switches := GREATEST(
    COALESCE(p_tab_switch_count, 0),
    COALESCE(v_attempt.tab_switch_count, 0),
    CASE WHEN jsonb_typeof(p_proctor_events) = 'array' THEN jsonb_array_length(p_proctor_events) ELSE 0 END
  );

  IF v_status IS NULL THEN
    IF p_status_override = 'TERMINATED_MALPRACTICE'
       OR (COALESCE(v_exam.enable_tab_switch_detection, true) AND v_effective_tab_switches >= COALESCE(v_exam.max_tab_switches_allowed, 3)) THEN
      v_status := 'TERMINATED_MALPRACTICE';
    ELSIF p_status_override = 'TIMED_OUT' THEN
      v_status := 'TIMED_OUT';
    ELSIF (v_is_service OR public.is_admin()) AND p_status_override IS NOT NULL AND p_status_override != '' THEN
      v_status := p_status_override;
    ELSE
      v_status := 'SUBMITTED';
    END IF;
  END IF;

  -- Always prefer server-stored assigned_question_ids; NEVER trust client __assigned_question_ids
  IF v_attempt.assigned_question_ids IS NOT NULL
     AND jsonb_typeof(v_attempt.assigned_question_ids) = 'array'
     AND jsonb_array_length(v_attempt.assigned_question_ids) > 0 THEN
    v_assigned_subset := v_attempt.assigned_question_ids;
  ELSE
    v_assigned_subset := NULL;
  END IF;

  v_owner_email := LOWER(TRIM(COALESCE(v_attempt.student_email, auth.jwt()->>'email', '')));

  FOR v_section IN
    SELECT * FROM public.mock_exam_sections
    WHERE mock_exam_id::TEXT = v_exam.id::TEXT
    ORDER BY section_order ASC
  LOOP
    v_marks_per_q := COALESCE(v_section.marks_per_correct, 1.00);
    v_neg_mark := COALESCE(v_section.negative_marking, 0.00);
    v_sec_q_count := 0;
    v_sec_attempted := 0;
    v_sec_correct := 0;
    v_sec_incorrect := 0;
    v_sec_score := 0.00;
    v_sec_max := 0.00;

    IF v_section.question_ids IS NOT NULL THEN
      FOREACH v_q_id IN ARRAY v_section.question_ids
      LOOP
        IF v_assigned_subset IS NOT NULL AND NOT (v_assigned_subset ? v_q_id) THEN
          CONTINUE;
        END IF;

        v_sec_max := v_sec_max + v_marks_per_q;
        v_max_possible_score := v_max_possible_score + v_marks_per_q;
        v_total_questions := v_total_questions + 1;
        v_sec_q_count := v_sec_q_count + 1;

        v_item_resp := v_authoritative_responses -> v_q_id;
        v_marked_review := COALESCE((v_item_resp->>'marked_for_review')::BOOLEAN, (v_item_resp->>'marked_review')::BOOLEAN, false);
        v_time_spent := COALESCE((v_item_resp->>'time_spent_seconds')::INT, (v_item_resp->>'time_spent_sec')::INT, 0);

        IF COALESCE(v_section.section_type, '') = 'CODING'
           OR COALESCE(v_section.section_type, '') = 'SQL'
           OR COALESCE(v_section.category, '') = 'coding'
           OR COALESCE(v_section.category, '') = 'sql'
           OR v_q_id LIKE 'lc-%'
           OR v_q_id LIKE 'p150-%'
           OR v_q_id LIKE 'sql-%'
           OR v_q_id LIKE 'custom-p150-%'
           OR v_q_id LIKE 'custom-programming_%'
           OR EXISTS (SELECT 1 FROM public.technical_problems tp WHERE tp.id::TEXT = v_q_id) THEN
          v_code_sol := COALESCE(v_item_resp->>'code_solution', '');
          IF v_item_resp IS NOT NULL AND TRIM(v_code_sol) != '' THEN
            v_sec_attempted := v_sec_attempted + 1;
            v_total_attempted := v_total_attempted + 1;

            IF v_is_service THEN
              v_test_cases_passed := GREATEST(0, COALESCE((v_item_resp->>'test_cases_passed')::INT, 0));
              v_total_test_cases := GREATEST(1, COALESCE((v_item_resp->>'total_test_cases')::INT, 1));
            ELSE
              SELECT passed_cases, total_cases INTO v_sub_rec
              FROM public.user_technical_submissions
              WHERE LOWER(user_email) = v_owner_email
                AND problem_id = v_q_id
                AND source_code = v_code_sol
                AND created_at >= COALESCE(v_attempt.started_at, NOW() - INTERVAL '6 hours')
              ORDER BY created_at DESC
              LIMIT 1;
              v_test_cases_passed := COALESCE(v_sub_rec.passed_cases, 0);
              v_total_test_cases := GREATEST(1, COALESCE(v_sub_rec.total_cases, 1));
            END IF;

            v_pass_ratio := LEAST(1.00, GREATEST(0.00, v_test_cases_passed::NUMERIC / v_total_test_cases::NUMERIC));
            v_coding_marks := ROUND(v_marks_per_q * v_pass_ratio, 2);
            v_sec_score := v_sec_score + v_coding_marks;

            IF v_total_test_cases > 0 AND v_test_cases_passed >= v_total_test_cases THEN
              v_sec_correct := v_sec_correct + 1;
              v_total_correct := v_total_correct + 1;
              v_is_correct := true;
            ELSE
              v_sec_incorrect := v_sec_incorrect + 1;
              v_total_incorrect := v_total_incorrect + 1;
              v_is_correct := false;
            END IF;

            v_graded_responses := v_graded_responses || jsonb_build_object(
              v_q_id,
              jsonb_build_object(
                'code_solution', v_code_sol,
                'code_language', COALESCE(v_item_resp->>'code_language', 'python'),
                'test_cases_passed', v_test_cases_passed,
                'total_test_cases', v_total_test_cases,
                'is_correct', v_is_correct,
                'marks_earned', v_coding_marks,
                'marked_review', v_marked_review,
                'time_spent_sec', v_time_spent
              )
            );
          END IF;
        ELSE
          v_raw_correct := NULL;
          SELECT COALESCE(tq.correct_answer::TEXT, tm.correct_option_index::TEXT)
          INTO v_raw_correct
          FROM (SELECT 1) _
          LEFT JOIN public.topic_questions tq ON tq.id::TEXT = v_q_id
          LEFT JOIN public.technical_mcqs tm ON tm.id::TEXT = v_q_id;

          IF v_raw_correct IS NOT NULL THEN
            v_raw_correct := UPPER(TRIM(v_raw_correct));
            IF v_raw_correct ~ '^\d+$' THEN
              v_correct_ans := v_raw_correct::INT;
            ELSIF v_raw_correct ~ '^[A-F]$' THEN
              v_correct_ans := ASCII(v_raw_correct) - 65;
            ELSE
              v_correct_ans := -1;
            END IF;
          ELSE
            v_correct_ans := -1;
          END IF;

          IF v_item_resp IS NOT NULL
             AND (v_item_resp->>'selected_option') IS NOT NULL
             AND (v_item_resp->>'selected_option') != 'null'
             AND (v_item_resp->>'selected_option') ~ '^-?\d+$' THEN
            v_student_selected := (v_item_resp->>'selected_option')::INT;
            v_sec_attempted := v_sec_attempted + 1;
            v_total_attempted := v_total_attempted + 1;

            IF v_correct_ans >= 0 AND v_student_selected = v_correct_ans THEN
              v_is_correct := true;
              v_sec_score := v_sec_score + v_marks_per_q;
              v_sec_correct := v_sec_correct + 1;
              v_total_correct := v_total_correct + 1;
            ELSE
              v_is_correct := false;
              v_sec_score := v_sec_score - v_neg_mark;
              v_sec_incorrect := v_sec_incorrect + 1;
              v_total_incorrect := v_total_incorrect + 1;
            END IF;

            v_graded_responses := v_graded_responses || jsonb_build_object(
              v_q_id,
              jsonb_build_object(
                'selected_option', v_student_selected,
                'selected_label', v_item_resp->>'selected_label',
                'is_correct', v_is_correct,
                'marked_review', v_marked_review,
                'time_spent_sec', v_time_spent
              )
            );
          END IF;
        END IF;
      END LOOP;
    END IF;

    v_clamped_sec_score := GREATEST(0.00, v_sec_score);
    v_total_score := v_total_score + v_clamped_sec_score;

    v_sections_summary := v_sections_summary || jsonb_build_object(
      'section_id', v_section.id,
      'section_name', v_section.name,
      'total_questions', v_sec_q_count,
      'attempted', v_sec_attempted,
      'correct', v_sec_correct,
      'incorrect', v_sec_incorrect,
      'unattempted', GREATEST(0, v_sec_q_count - v_sec_attempted),
      'score', v_clamped_sec_score,
      'max_score', v_sec_max,
      'percentage', CASE WHEN v_sec_max > 0 THEN ROUND((v_clamped_sec_score / v_sec_max) * 100.0, 1) ELSE 0 END,
      'accuracy', CASE WHEN v_sec_attempted > 0 THEN ROUND((v_sec_correct::NUMERIC / v_sec_attempted::NUMERIC) * 100.0, 1) ELSE 0 END
    );
  END LOOP;

  IF v_max_possible_score > 0 THEN
    v_percentage := ROUND((v_total_score / v_max_possible_score) * 100.0, 2);
    v_passed := (v_status != 'TERMINATED_MALPRACTICE') AND (v_percentage >= COALESCE(v_exam.passing_percentage, 40.00));
  ELSE
    v_max_possible_score := COALESCE(v_exam.total_marks, 100.00);
    v_percentage := 0.00;
    v_passed := false;
  END IF;

  v_result_summary := jsonb_build_object(
    'total_score', v_total_score,
    'max_score', v_max_possible_score,
    'percentage', v_percentage,
    'passed', v_passed,
    'tier', CASE
      WHEN v_status = 'TERMINATED_MALPRACTICE' THEN 'MALPRACTICE'
      WHEN v_percentage >= 70 THEN 'TIER_1'
      WHEN v_percentage >= 50 THEN 'TIER_2'
      ELSE 'TIER_3'
    END,
    'tier_label', CASE
      WHEN v_status = 'TERMINATED_MALPRACTICE' THEN 'Disqualified (Proctor Violation)'
      WHEN v_percentage >= 70 THEN 'Tier-1 Industry Ready'
      WHEN v_percentage >= 50 THEN 'Tier-2 Campus Ready'
      ELSE 'Tier-3 Needs Upskilling'
    END,
    'total_questions', v_total_questions,
    'total_attempted', v_total_attempted,
    'total_correct', v_total_correct,
    'total_incorrect', v_total_incorrect,
    'total_unattempted', GREATEST(0, v_total_questions - v_total_attempted),
    'overall_accuracy', CASE WHEN v_total_attempted > 0 THEN ROUND((v_total_correct::NUMERIC / v_total_attempted::NUMERIC) * 100.0, 1) ELSE 0 END,
    'time_spent_seconds', v_actual_elapsed,
    'tab_switch_count', v_effective_tab_switches,
    'proctor_status', CASE WHEN v_status = 'TERMINATED_MALPRACTICE' THEN 'MALPRACTICE_TERMINATED' WHEN v_effective_tab_switches > 0 THEN 'WARNING' ELSE 'CLEAN' END,
    'sections', v_sections_summary
  );

  SET LOCAL prepunite.trusted_rpc = 'on';

  UPDATE public.student_exam_attempts
  SET
    status = v_status,
    total_score = v_total_score,
    max_possible_score = v_max_possible_score,
    percentage = v_percentage,
    passed = v_passed,
    tab_switch_count = v_effective_tab_switches,
    proctor_events = COALESCE(p_proctor_events, '[]'::jsonb),
    time_spent_seconds = v_actual_elapsed,
    responses = v_graded_responses
      || jsonb_build_object('__result_summary', v_result_summary)
      || CASE
           WHEN v_attempt.responses IS NOT NULL AND v_attempt.responses ? '__server_meta'
             THEN jsonb_build_object('__server_meta', v_attempt.responses -> '__server_meta')
           ELSE '{}'::jsonb
         END,
    result_summary = v_result_summary,
    submitted_at = NOW(),
    updated_at = NOW()
  WHERE id::TEXT = p_attempt_id::TEXT;

  RETURN jsonb_build_object(
    'id', p_attempt_id,
    'status', v_status,
    'total_score', v_total_score,
    'max_possible_score', v_max_possible_score,
    'percentage', v_percentage,
    'passed', v_passed,
    'time_spent_seconds', v_actual_elapsed,
    'responses', v_graded_responses,
    'result_summary', v_result_summary
  );
END;
$$;

REVOKE ALL ON FUNCTION public.submit_exam_attempt_v2(TEXT, JSONB, INT, JSONB, INT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_exam_attempt_v2(TEXT, JSONB, INT, JSONB, INT, TEXT) TO authenticated, service_role;
