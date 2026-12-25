import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { analyticsService } from '@/services/analytics.service';
import { streakService } from '@/services/streak.service';
import {
  Clock,
  AlertTriangle,
  CheckCircle2,
  Maximize2,
  Flag,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Send,
  Loader2,
  ShieldAlert,
  Award,
  Building2,
  BookOpen,
  BarChart3,
  X,
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
  Layers,
  Calendar,
  Lock,
  Wifi,
  WifiOff,
  KeyRound,
  ShieldCheck,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { useAuth, isSuperAdminEmail } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import LoadingScreen from '@/components/LoadingScreen';
import { tpoService, getExamTimingStatus, isAttemptCompleted, canReviewSolutions } from '@/services/tpo.service';
import { normalizeQuestionOptions } from '@/utils/questionParser';
import QuestionRichContent from '@/components/QuestionRichContent';
import MockExamCodingWorkspace from '@/components/mock-exams/MockExamCodingWorkspace';
import MockExamEssayWorkspace from '@/components/mock-exams/MockExamEssayWorkspace';
import { isTemplateOrEmptyCode, codeExecutionService } from '@/services/codeExecution.service';
import { enrichCodingProblemForExam } from '@/services/campusDsaExamDataset';
import type {
  MockExam,
  MockExamSection,
  StudentExamAttempt,
  StudentExamResponse,
  ProctorEvent,
} from '@/types/tpo';
import { useToast } from '@/contexts/ToastContext';
import { getServerNowMs, setServerNowMs, syncServerClock } from '@/utils/serverClock';
import {
  classifyForeignElement,
  neutralizeForeignElement,
  isWithinAuthorizedExamEditor,
  evaluateExamKeyDown,
  EXAM_AI_SCANNER_SELECTOR,
  EXAM_DOM_SHIELD_CSS,
} from '@/utils/examBrowserShield';

function getExamStorageKey(prefix: string, eId: string, userKey?: string): string {
  const safeUser = (userKey || 'anon').trim().toLowerCase().replace(/[^a-z0-9@._-]/g, '_');
  return `${prefix}_${eId}_${safeUser}`;
}

/**
 * 🛡️ High-Entropy Deterministic Pseudo-Random Seeded Shuffle (Mulberry32 + FNV-1a Avalanche Mixer)
 * Shuffles items reproducibly for a candidate based on (examId + studentIdentifier + context).
 * Ensures refreshing or navigating between questions does NOT change question or option positions,
 * while ensuring maximum dispersion across students (even with similar emails/IDs like student1 vs student2).
 */
function seededShuffle<T>(items: T[], seedStr: string): T[] {
  if (!items || items.length <= 1) return items;

  // 1. 32-bit FNV-1a Hash with bitwise avalanche mixing
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 16777619);
  }

  // 2. Mulberry32 PRNG Generator with state step
  const random = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };

  // 3. Fisher-Yates Shuffle
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Dynamically samples and shuffles section questions for a candidate:
 * 1. Checks localStorage cache for frozen assigned sequence.
 * 2. If pool size > serve target count (e.g. 40 pooled for 20 served),
 *    groups into atomic passage blocks and standalone questions.
 * 3. Preserves passage integrity (all questions of a passage stay intact and consecutive).
 * 4. Deterministically samples required passages and fills remaining count with standalone questions.
 * 5. Freezes sequence into localStorage and returns targetServeCount questions.
 */
export function getSampledSectionQuestionIds(
  section: any,
  sectionIndex: number,
  questionsMap: Record<string, any>,
  examId: string,
  studentShuffleSeed: string,
  shuffleQuestions: boolean = true,
  serverAssignedSet?: Set<string> | null
): string[] {
  const poolIds: string[] = section?.question_ids || [];
  if (poolIds.length === 0) return [];

  // Restrict to server-assigned question subset when present
  const matchedAssigned =
    serverAssignedSet && serverAssignedSet.size > 0
      ? poolIds.filter(id => serverAssignedSet.has(id))
      : [];
  const rawIds = matchedAssigned.length > 0 ? matchedAssigned : poolIds;

  const targetServeCount =
    matchedAssigned.length > 0
      ? matchedAssigned.length
      : Math.min(rawIds.length, section?.serve_count || section?.question_count || rawIds.length);

  const rawSet = new Set(rawIds);
  const seedTag = (studentShuffleSeed || 'default').replace(/[^a-zA-Z0-9_-]/g, '_').slice(-32);
  const cacheKey = `prepunite_sec_qids_${examId}_${sectionIndex}_${seedTag}`;

  // 🛡️ Check persistent user-scoped cache first (prevents re-sampling or re-shuffling on reload/tab switch)
  if (typeof window !== 'undefined' && examId) {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (
          Array.isArray(parsed) &&
          (parsed.length === targetServeCount || parsed.length === rawIds.length) &&
          parsed.every((id: string) => rawSet.has(id))
        ) {
          return parsed.slice(0, targetServeCount);
        }
      }
    } catch {}
  }

  // If no shuffle requested and target matches rawIds:
  if (!shuffleQuestions && targetServeCount === rawIds.length) {
    return rawIds;
  }

  const hasQuestionsLoaded = rawIds.some(qId => Boolean(questionsMap[qId]));
  if (!hasQuestionsLoaded) {
    // If questions aren't loaded yet, do deterministic slice with seeded shuffle
    const shuffledRaw = seededShuffle([...rawIds], `${studentShuffleSeed}_sec_${sectionIndex}_pre`);
    return shuffledRaw.slice(0, targetServeCount);
  }

  // Group questions into cohesive blocks
  const passageBlocks: Array<{ key: string; qIds: string[]; isPassage: boolean }> = [];
  const soloBlocks: Array<{ key: string; qIds: string[]; isPassage: boolean }> = [];
  const keyToPassageIdx = new Map<string, number>();

  for (const qId of rawIds) {
    const q = questionsMap[qId];
    const passageKey =
      q?.passageTitle ||
      q?.contextTitle ||
      q?.structured_explanation?.passageTitle ||
      (q?.passage ? `passage-${q.passage.slice(0, 40)}` : null) ||
      (q?.topic_id && q?.question_number
        ? (['reading-comprehension', 'cloze-test'].includes(q.topic_id)
            ? `${q.topic_id}-block-${Math.floor(((q.question_number || 1) - 1) / 5)}`
            : null)
        : null);

    if (passageKey) {
      if (keyToPassageIdx.has(passageKey)) {
        const idx = keyToPassageIdx.get(passageKey)!;
        passageBlocks[idx].qIds.push(qId);
      } else {
        const newIdx = passageBlocks.length;
        passageBlocks.push({ key: passageKey, qIds: [qId], isPassage: true });
        keyToPassageIdx.set(passageKey, newIdx);
      }
    } else {
      soloBlocks.push({ key: `solo-${qId}`, qIds: [qId], isPassage: false });
    }
  }

  // Sort questions within each passage block by question_number so Q1..N are in exact stimulus order
  passageBlocks.forEach(b => {
    if (b.qIds.length > 1) {
      b.qIds.sort((aId, bId) => {
        const qA = questionsMap[aId]?.question_number || 0;
        const qB = questionsMap[bId]?.question_number || 0;
        return qA - qB;
      });
    }
  });

  // Seeded shuffle on passage blocks (atomic units)
  const shuffledPassageBlocks = seededShuffle(passageBlocks, `${studentShuffleSeed}_sec_${sectionIndex}_passages`);

  // Assemble blocks up to targetServeCount
  const selectedBlocks: Array<{ key: string; qIds: string[]; isPassage: boolean }> = [];
  let currentCount = 0;

  if (shuffledPassageBlocks.length > 0) {
    for (const pb of shuffledPassageBlocks) {
      if (currentCount === 0 || currentCount + pb.qIds.length <= targetServeCount) {
        selectedBlocks.push(pb);
        currentCount += pb.qIds.length;
      }
      if (currentCount >= targetServeCount) break;
    }
  }

  // 🛡️ STRATIFIED EQUI-DIFFICULTY DISTRIBUTION:
  // Categorize standalone questions into Easy, Medium, and Hard buckets so that EVERY candidate
  // receives the exact same difficulty quota (e.g. 25% Easy, 50% Medium, 25% Hard).
  // Eliminates score variance caused by one student randomly getting easier questions than another.
  const remainingSlots = Math.max(0, targetServeCount - currentCount);

  if (remainingSlots > 0 && soloBlocks.length > 0) {
    const easySolo: Array<{ key: string; qIds: string[]; isPassage: boolean }> = [];
    const medSolo: Array<{ key: string; qIds: string[]; isPassage: boolean }> = [];
    const hardSolo: Array<{ key: string; qIds: string[]; isPassage: boolean }> = [];

    soloBlocks.forEach(sb => {
      const q = questionsMap[sb.qIds[0]];
      const diff = (q?.difficulty || q?.level || 'MEDIUM').toUpperCase();
      if (diff === 'EASY') {
        easySolo.push(sb);
      } else if (diff === 'HARD') {
        hardSolo.push(sb);
      } else {
        medSolo.push(sb);
      }
    });

    const totalSolo = soloBlocks.length;
    // Calculate deterministic quota for each difficulty tier based on pool ratio
    let quotaEasy = Math.round(remainingSlots * (easySolo.length / totalSolo));
    let quotaHard = Math.round(remainingSlots * (hardSolo.length / totalSolo));
    let quotaMed = Math.max(0, remainingSlots - quotaEasy - quotaHard);

    // Bound quotas by available counts
    if (quotaEasy > easySolo.length) {
      quotaMed += (quotaEasy - easySolo.length);
      quotaEasy = easySolo.length;
    }
    if (quotaHard > hardSolo.length) {
      quotaMed += (quotaHard - hardSolo.length);
      quotaHard = hardSolo.length;
    }
    if (quotaMed > medSolo.length) {
      quotaMed = medSolo.length;
    }

    // Seeded shuffle each difficulty bucket independently
    const shuffledEasy = seededShuffle(easySolo, `${studentShuffleSeed}_sec_${sectionIndex}_easy`);
    const shuffledMed = seededShuffle(medSolo, `${studentShuffleSeed}_sec_${sectionIndex}_med`);
    const shuffledHard = seededShuffle(hardSolo, `${studentShuffleSeed}_sec_${sectionIndex}_hard`);

    // Pick exact stratified quota for this student
    const pickedEasy = shuffledEasy.slice(0, quotaEasy);
    const pickedMed = shuffledMed.slice(0, quotaMed);
    const pickedHard = shuffledHard.slice(0, quotaHard);

    const stratifiedPicks = [...pickedEasy, ...pickedMed, ...pickedHard];
    stratifiedPicks.forEach(sb => {
      selectedBlocks.push(sb);
      currentCount += sb.qIds.length;
    });

    // If still have remaining slots due to rounding/bounds, fill from leftovers
    if (currentCount < targetServeCount) {
      const pickedKeys = new Set(stratifiedPicks.map(b => b.key));
      const leftovers = [...shuffledEasy, ...shuffledMed, ...shuffledHard].filter(b => !pickedKeys.has(b.key));
      for (const sb of leftovers) {
        selectedBlocks.push(sb);
        currentCount += sb.qIds.length;
        if (currentCount >= targetServeCount) break;
      }
    }
  }

  // Fallback: if slots remain and unused passage blocks exist
  if (currentCount < targetServeCount && shuffledPassageBlocks.length > 0) {
    for (const pb of shuffledPassageBlocks) {
      if (!selectedBlocks.includes(pb)) {
        selectedBlocks.push(pb);
        currentCount += pb.qIds.length;
        if (currentCount >= targetServeCount) break;
      }
    }
  }

  // Shuffle selected blocks as atomic units (keeping questions within each passage block consecutive)
  const finalBlocks = seededShuffle(selectedBlocks, `${studentShuffleSeed}_sec_${sectionIndex}_blocks`);
  let finalOrder = finalBlocks.flatMap(b => b.qIds);

  if (finalOrder.length > targetServeCount) {
    finalOrder = finalOrder.slice(0, targetServeCount);
  }

  // Freeze into user-scoped localStorage so reload/re-render preserves identical sequence
  if (typeof window !== 'undefined' && examId && hasQuestionsLoaded && finalOrder.length > 0) {
    try {
      const seedTag = (studentShuffleSeed || 'default').replace(/[^a-zA-Z0-9_-]/g, '_').slice(-32);
      localStorage.setItem(`prepunite_sec_qids_${examId}_${sectionIndex}_${seedTag}`, JSON.stringify(finalOrder));
    } catch {}
  }

  return finalOrder;
}

export default function MockExamTestPage() {
  const { examId } = useParams<{ examId: string }>();
  const { user, isAdmin, isTpoAdmin } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Test Lifecycle: 'INSTRUCTIONS' | 'IN_PROGRESS' | 'SUBMITTED'
  const [testPhase, setTestPhase] = useState<'INSTRUCTIONS' | 'IN_PROGRESS' | 'SUBMITTED'>('INSTRUCTIONS');
  const [isStimulusExpanded, setIsStimulusExpanded] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(true);

  // 🛡️ Pillar 4: Offline Network Drop Shield State
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [justReconnected, setJustReconnected] = useState(false);

  // 🛡️ Pillar 4: Physical Lab Invigilator Passcode Lock State
  const [enteredPasscode, setEnteredPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState<string | null>(null);
  const [isPasscodeUnlocked, setIsPasscodeUnlocked] = useState(false);

  // Fetch Exam configuration
  const { data: exam, isLoading: examLoading } = useQuery<MockExam | null>({
    queryKey: ['candidate-mock-exam', examId],
    queryFn: () => (examId ? tpoService.getMockExamById(examId) : null),
    enabled: !!examId,
  });

  // 🛡️ 3-Tier Exam Architecture & Classification
  const isPublicAdminExam = exam?.college_id === 'PUBLIC' || exam?.college_id === 'OPEN';
  const isStudentPracticeExam = exam?.college_id === 'SELF' || exam?.college_id === 'INDIVIDUAL';
  const isCollegeTpoExam = Boolean(exam?.college_id && !isPublicAdminExam && !isStudentPracticeExam);

  // Fetch College Details if exam belongs to an institution
  const { data: examCollege } = useQuery({
    queryKey: ['candidate-exam-college', exam?.college_id],
    queryFn: () => (isCollegeTpoExam && exam?.college_id ? tpoService.getCollegeDetails(exam.college_id) : null),
    enabled: isCollegeTpoExam,
  });

  // 🛡️ Candidate Institutional Enrollment Verification
  const isSuperAdmin = isAdmin || isSuperAdminEmail(user?.email);
  const studentEntitlement = tpoService.getStudentEntitlementInfo(user?.email);
  const userCollegeId =
    user?.collegeId ||
    studentEntitlement?.collegeId ||
    (typeof window !== 'undefined' ? localStorage.getItem('prepunite_college_id') : '') ||
    '';
  const tpoAuth = tpoService.findTpoAuthByEmail(user?.email);

  // Canonical College Identifier List across UUID, code, and slug
  const examTargetCollegeIds = useMemo(() => {
    if (!exam?.college_id) return [];
    const ids = [exam.college_id];
    if (examCollege?.id && !ids.includes(examCollege.id)) ids.push(examCollege.id);
    if (examCollege?.code && !ids.includes(examCollege.code)) ids.push(examCollege.code);
    if (examCollege?.slug && !ids.includes(examCollege.slug)) ids.push(examCollege.slug);
    return ids;
  }, [exam?.college_id, examCollege]);

  // Live cloud enrollment verification query if local state has not hydrated
  const { data: dbEnrollmentVerified = false } = useQuery({
    queryKey: ['candidate-enrollment-check', user?.email, exam?.college_id, examTargetCollegeIds],
    queryFn: async () => {
      if (!user?.email || !exam?.college_id) return false;
      const cleanEmail = user.email.trim().toLowerCase();
      const targetCids = [...examTargetCollegeIds];
      if (!targetCids.includes(exam.college_id)) targetCids.push(exam.college_id);
      try {
        const col = await tpoService.getCollegeDetails(exam.college_id);
        if (col?.id && !targetCids.includes(col.id)) targetCids.push(col.id);
        if (col?.code && !targetCids.includes(col.code)) targetCids.push(col.code);
        if (col?.slug && !targetCids.includes(col.slug)) targetCids.push(col.slug);
      } catch {}

      try {
        const { data: sub } = await supabase
          .from('user_subscriptions')
          .select('id')
          .eq('user_email', cleanEmail)
          .eq('status', 'ACTIVE')
          .gt('expires_at', new Date().toISOString())
          .or(targetCids.map(id => `payment_id.ilike.B2B_CAMPUS_${id}%`).join(','))
          .limit(1)
          .maybeSingle();
        if (sub) return true;
      } catch {}

      try {
        const { data: cs } = await supabase
          .from('college_students')
          .select('id')
          .eq('email', cleanEmail)
          .in('college_id', targetCids)
          .limit(1)
          .maybeSingle();
        if (cs) return true;
      } catch {}

      return false;
    },
    enabled: !!user?.email && isCollegeTpoExam,
    staleTime: 60 * 1000,
  });

  // Query candidate's student profile (department and cohort batch)
  const { data: candidateStudentRecord } = useQuery({
    queryKey: ['candidate-student-record', user?.email, exam?.college_id],
    queryFn: async () => {
      if (!user?.email || !isCollegeTpoExam || !exam?.college_id) return null;
      return await tpoService.getStudentRecordForStudent(user.email, exam.college_id);
    },
    enabled: !!user?.email && isCollegeTpoExam,
    staleTime: 60 * 1000,
  });

  const isCollegeTpo = isTpoAdmin && (
    examTargetCollegeIds.some(id =>
      (user?.collegeId && id.toLowerCase() === user.collegeId.toLowerCase()) ||
      (tpoAuth?.college_id && id.toLowerCase() === tpoAuth.college_id.toLowerCase())
    ) ||
    user?.collegeId === exam?.college_id ||
    tpoAuth?.college_id === exam?.college_id
  );
  const isAdminOrTpo = isSuperAdmin || isCollegeTpo;

  // 🛡️ Strict Creator Verification for Student Self-Practice Exams:
  // A practice exam generated by a Pro/Ultra student can ONLY be taken by its creator.
  // Even if shared via link, non-creators are strictly locked out.
  const isCreatorOfPracticeExam = Boolean(
    user && (
      (exam?.created_by && (exam.created_by === user.id || exam.created_by === user.email)) ||
      (exam?.target_departments && exam.target_departments.some(d => d.trim().toLowerCase() === user.email?.trim().toLowerCase())) ||
      (exam?.instructions && user.email && exam.instructions.toLowerCase().includes(`<!--student:${user.email.trim().toLowerCase()}-->`))
    )
  );

  const isCollegePassActive = useMemo(() => {
    if (!isCollegeTpoExam || isSuperAdmin) return true;
    if (!examCollege) return true; // wait until college details load; server start-attempt enforces authoritatively
    if (examCollege.is_deleted) return false;
    const statusOk = examCollege.contract_status === 'ACTIVE' || examCollege.contract_status === 'PILOT';
    const notExpired = !examCollege.valid_until || new Date(examCollege.valid_until).getTime() > getServerNowMs();
    return Boolean(statusOk && notExpired);
  }, [isCollegeTpoExam, isSuperAdmin, examCollege]);

  const isEnrolledStudent = Boolean(
    isCollegePassActive &&
    exam?.college_id && (
      dbEnrollmentVerified ||
      (userCollegeId && examTargetCollegeIds.some(id => id.toLowerCase() === userCollegeId.toLowerCase()))
    )
  );

  // Fetch Existing Candidate Attempt
  const { data: existingAttempt } = useQuery<StudentExamAttempt | null>({
    queryKey: ['candidate-existing-attempt', examId, user?.email || user?.id],
    queryFn: () =>
      examId && (user?.email || user?.id)
        ? tpoService.getStudentAttemptForExam(examId, user?.email || user?.id || '')
        : null,
    enabled: !!examId && !!(user?.email || user?.id),
    staleTime: 0,
    refetchOnMount: 'always',
  });

  // Cohort Batch & Stream Eligibility
  const isBatchEligible = useMemo(() => {
    if (isAdminOrTpo || isPublicAdminExam || isStudentPracticeExam || !!existingAttempt) return true;
    if (!exam) return true;
    return tpoService.isStudentEligibleForExam(
      { ...exam, target_departments: [] },
      candidateStudentRecord,
      { isSuperAdmin, isCollegeTpo, hasAttempt: Boolean(existingAttempt) }
    );
  }, [isAdminOrTpo, isPublicAdminExam, isStudentPracticeExam, exam, candidateStudentRecord, existingAttempt, isSuperAdmin, isCollegeTpo]);

  const isDeptEligible = useMemo(() => {
    if (isAdminOrTpo || isPublicAdminExam || isStudentPracticeExam || !!existingAttempt) return true;
    if (!exam) return true;
    return tpoService.isStudentEligibleForExam(
      { ...exam, target_batches: [] },
      candidateStudentRecord,
      { isSuperAdmin, isCollegeTpo, hasAttempt: Boolean(existingAttempt) }
    );
  }, [isAdminOrTpo, isPublicAdminExam, isStudentPracticeExam, exam, candidateStudentRecord, existingAttempt, isSuperAdmin, isCollegeTpo]);

  // 🛡️ Comprehensive 3-Tier Access Evaluation:
  // 1. Super Admin: Always authorized for oversight & audits
  // 2. Public Admin Exam: Authorized for ANY authenticated user (Nationwide open challenge)
  // 3. Student Self Practice: STRICTLY AUTHORIZED ONLY FOR THE CREATOR
  // 4. College TPO Exam: Authorized ONLY for enrolled students of that institution who meet batch & department criteria, or authorized TPO
  const isAuthorizedCandidate = Boolean(
    examLoading ||
    !exam?.college_id ||
    isSuperAdmin ||
    isPublicAdminExam ||
    (isStudentPracticeExam && isCreatorOfPracticeExam) ||
    (isCollegeTpoExam && (isAdminOrTpo || (isEnrolledStudent && isBatchEligible && isDeptEligible)))
  );

  // State
  const userStorageKey = user?.email?.trim().toLowerCase() || user?.id || 'anon';
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionsMap, setQuestionsMap] = useState<Record<string, any>>({});
  const [questionsLoading, setQuestionsLoading] = useState(false);

  // Authoritative server-issued shuffle seed and subset when an attempt starts/resumes
  const [serverShuffleSeed, setServerShuffleSeed] = useState<string>('');
  const [serverAssignedIds, setServerAssignedIds] = useState<string[] | null>(null);

  // Responses Map: { [questionId]: { selected_option: number | null, marked_review: boolean, time_spent_sec: number } }
  const [responses, setResponses] = useState<Record<string, StudentExamResponse>>({});

  // Visited Question IDs tracking (TCS / GATE competitive exam standard)
  const [visitedQuestionIds, setVisitedQuestionIds] = useState<Set<string>>(() => {
    if (typeof window !== 'undefined' && examId) {
      try {
        const saved = localStorage.getItem(getExamStorageKey('prepunite_visited', examId, user?.email || user?.id || 'anon'));
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return new Set(parsed);
        }
      } catch {}
    }
    return new Set<string>();
  });

  const [attemptId, setAttemptId] = useState<string>('');
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number>(0);
  const [timeSpentSeconds, setTimeSpentSeconds] = useState<number>(0);

  // Anti-Cheat Proctoring State
  const [tabSwitchCount, setTabSwitchCount] = useState<number>(0);
  const tabSwitchCountRef = useRef<number>(0);
  const lastViolationTimeRef = useRef<number>(0);
  const startedAtMsRef = useRef<number>(0);
  const serverDeadlineMsRef = useRef<number>(0);
  const autoExpiredTriggeredRef = useRef<boolean>(false);
  const perfStartMsRef = useRef<number>(0);
  const initialElapsedSecRef = useRef<number>(0);
  const [showWarningModal, setShowWarningModal] = useState<boolean>(false);
  const [warningMessage, setWarningMessage] = useState<string>('');
  const [proctorEvents, setProctorEvents] = useState<ProctorEvent[]>([]);
  const blurTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blurBurstTimestampsRef = useRef<number[]>([]);
  const lastAiExtensionStrikeRef = useRef<number>(0);
  const [isFullscreenActive, setIsFullscreenActive] = useState<boolean>(() =>
    Boolean(typeof document !== 'undefined' && document.fullscreenElement)
  );
  const [privacyCurtainReason, setPrivacyCurtainReason] = useState<string | null>(null);
  const [extensionViolationReason, setExtensionViolationReason] = useState<string | null>(null);

  const requestExamFullscreen = useCallback(async () => {
    try {
      const el = document.documentElement;
      if (el.requestFullscreen && !document.fullscreenElement) {
        await el.requestFullscreen();
      }
      const active = Boolean(document.fullscreenElement);
      setIsFullscreenActive(active);
      return active;
    } catch {
      return false;
    }
  }, []);

  // Submission Modal & Final Result
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCodeExecuting, setIsCodeExecuting] = useState(false);
  const [finalGradedAttempt, setFinalGradedAttempt] = useState<StudentExamAttempt | null>(null);

  // Sectional Timer & Lockout State (Issue 5)
  const [sectionTimeSpent, setSectionTimeSpent] = useState<Record<number, number>>({});
  const sectionTimeSpentRef = useRef<Record<number, number>>({});
  const currentSectionIndexRef = useRef<number>(0);
  currentSectionIndexRef.current = currentSectionIndex;

  // Sync ref to avoid stale closures in interval
  const syncRef = useRef<{
    attemptId: string;
    responses: Record<string, StudentExamResponse>;
    timeSpent: number;
    tabSwitches: number;
    events: ProctorEvent[];
  }>({
    attemptId: '',
    responses: {},
    timeSpent: 0,
    tabSwitches: 0,
    events: [],
  });

  syncRef.current = {
    attemptId,
    responses,
    timeSpent: timeSpentSeconds,
    tabSwitches: tabSwitchCountRef.current,
    events: proctorEvents,
  };

  // Automatically restore completed attempt or in-progress session on load
  useEffect(() => {
    if (!existingAttempt) return;

    if (isAttemptCompleted(existingAttempt)) {
      setAttemptId(existingAttempt.id);
      setFinalGradedAttempt(existingAttempt);
      setResponses(existingAttempt.responses || {});
      const count = existingAttempt.tab_switch_count || 0;
      tabSwitchCountRef.current = count;
      setTabSwitchCount(count);
      setTestPhase('SUBMITTED');
      if (typeof window !== 'undefined' && examId) {
        try {
          localStorage.removeItem(getExamStorageKey('prepunite_active_responses', examId, userStorageKey));
          localStorage.removeItem(getExamStorageKey('prepunite_visited', examId, userStorageKey));
          localStorage.removeItem(getExamStorageKey('prepunite_exam_session', examId, userStorageKey));
        } catch {}
      }
    } else if (existingAttempt.status === 'IN_PROGRESS' && testPhase === 'INSTRUCTIONS') {
      setAttemptId(existingAttempt.id);
      if (existingAttempt.shuffle_seed) setServerShuffleSeed(existingAttempt.shuffle_seed);
      const restoredAssigned = existingAttempt.assigned_question_ids || (existingAttempt.responses as any)?.__assigned_question_ids;
      if (Array.isArray(restoredAssigned) && restoredAssigned.length > 0) {
        setServerAssignedIds(restoredAssigned);
      }
      const rawServerDeadline =
        existingAttempt.server_deadline_at ||
        (existingAttempt.responses as any)?.__server_meta?.server_deadline_at;
      if (rawServerDeadline) {
        const dl = new Date(rawServerDeadline).getTime();
        if (Number.isFinite(dl) && dl > 0) serverDeadlineMsRef.current = dl;
      }

      let recoveredResponses = existingAttempt.responses || {};
      if (typeof window !== 'undefined' && examId) {
        try {
          const cached = localStorage.getItem(getExamStorageKey('prepunite_active_responses', examId, userStorageKey));
          if (cached) {
            recoveredResponses = { ...recoveredResponses, ...JSON.parse(cached) };
          }
        } catch {}
      }
      setResponses(recoveredResponses);
      if (recoveredResponses) {
        setVisitedQuestionIds(prev => {
          const next = new Set(prev);
          Object.keys(recoveredResponses).forEach(k => {
            if (!k.startsWith('__')) next.add(k);
          });
          return next;
        });
      }

      // 🛡️ P1-02 & P2-01: Restore Sectional Progress, Time Spent, and Strike Counter
      let storedSession: any = null;
      if (typeof window !== 'undefined' && examId) {
        try {
          const raw = localStorage.getItem(getExamStorageKey('prepunite_exam_session', examId, userStorageKey));
          if (raw) storedSession = JSON.parse(raw);
        } catch {}
      }

      if (storedSession) {
        if (typeof storedSession.currentSectionIndex === 'number' && storedSession.currentSectionIndex < (exam?.sections?.length || 1)) {
          setCurrentSectionIndex(storedSession.currentSectionIndex);
          currentSectionIndexRef.current = storedSession.currentSectionIndex;
        }
        if (typeof storedSession.currentQuestionIndex === 'number') {
          setCurrentQuestionIndex(storedSession.currentQuestionIndex);
        }
        if (storedSession.sectionTimeSpent && typeof storedSession.sectionTimeSpent === 'object') {
          setSectionTimeSpent(storedSession.sectionTimeSpent);
          sectionTimeSpentRef.current = storedSession.sectionTimeSpent;
        }
      }

      const serverCount = existingAttempt.tab_switch_count || 0;
      const localCount = storedSession?.tabSwitchCount || 0;
      const count = Math.max(serverCount, localCount);
      tabSwitchCountRef.current = count;
      setTabSwitchCount(count);
      setProctorEvents(existingAttempt.proctor_events || storedSession?.proctorEvents || []);
      const sumSectionMinutes = exam?.sections?.reduce((acc, s) => acc + (s.duration_minutes || 0), 0) || 0;
      const effectiveMinutes = sumSectionMinutes > 0 && (exam?.duration_minutes === 90 || !exam?.duration_minutes) ? sumSectionMinutes : (exam?.duration_minutes || 90);
      const totalSec = effectiveMinutes * 60;
      const nowMs = getServerNowMs();
      const startedAtMs = existingAttempt.started_at
        ? new Date(existingAttempt.started_at).getTime()
        : nowMs - (existingAttempt.time_spent_seconds || 0) * 1000;
      startedAtMsRef.current = Number.isFinite(startedAtMs) && startedAtMs > 0 ? startedAtMs : nowMs;
      const elapsedSec = Math.max(existingAttempt.time_spent_seconds || 0, Math.floor((nowMs - startedAtMsRef.current) / 1000));
      setTimeSpentSeconds(elapsedSec);
      const remainingFromDeadline = serverDeadlineMsRef.current > 0
        ? Math.max(0, Math.ceil((serverDeadlineMsRef.current - nowMs) / 1000))
        : Math.max(0, totalSec - elapsedSec);
      setTimeRemainingSeconds(remainingFromDeadline);
    }
  }, [existingAttempt, exam, testPhase, examId, userStorageKey]);

  // 🛡️ P1-06: Synchronize monotonic clock with authoritative server clock
  useEffect(() => {
    syncServerClock(supabase).catch(() => {});
    const clockInterval = setInterval(() => {
      syncServerClock(supabase).catch(() => {});
    }, 60_000);
    return () => clearInterval(clockInterval);
  }, []);

  // 🛡️ P1-07: Offline Auto-Submit Replay Queue on Network Reconnect
  useEffect(() => {
    const handleOnline = async () => {
      if (!exam?.id || typeof window === 'undefined') return;
      try {
        const pendingKey = getExamStorageKey('prepunite_pending_submission', exam.id, userStorageKey);
        const pendingRaw = localStorage.getItem(pendingKey);
        if (pendingRaw) {
          toast.info('Network connection restored. Auto-submitting queued assessment...');
          const pending = JSON.parse(pendingRaw);
          const graded = await tpoService.submitAttempt(
            pending.attemptId,
            pending.exam,
            pending.responses,
            pending.timeSpentSeconds,
            pending.proctorEvents,
            pending.tabSwitchCount,
            pending.statusOverride
          );
          localStorage.removeItem(pendingKey);
          setResponses(graded.responses || pending.responses);
          setFinalGradedAttempt(graded);
          setTestPhase('SUBMITTED');
          toast.success('Queued examination successfully submitted!');
        }
      } catch (e: any) {
        console.warn('[AutoRetry] Online replay notice:', e);
      }
    };

    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [exam?.id, userStorageKey]);

  // 🛡️ P1-02: Persist active session on section/question transitions
  useEffect(() => {
    if (!examId || testPhase !== 'IN_PROGRESS') return;
    try {
      const sessionData = {
        currentSectionIndex,
        currentQuestionIndex,
        sectionTimeSpent: sectionTimeSpentRef.current,
        tabSwitchCount: tabSwitchCountRef.current,
        proctorEvents: syncRef.current.events,
        updatedAt: getServerNowMs(),
      };
      localStorage.setItem(getExamStorageKey('prepunite_exam_session', examId, userStorageKey), JSON.stringify(sessionData));
    } catch {}
  }, [examId, testPhase, currentSectionIndex, currentQuestionIndex, userStorageKey]);

  // Deterministically sort sections by section_order ASC
  const sections = useMemo(() => {
    return [...(exam?.sections || [])].sort((a, b) => (a.section_order || 0) - (b.section_order || 0));
  }, [exam?.sections]);

  // Effective exam duration in minutes (auto-synced to section duration sum if exam duration was left at default)
  const effectiveExamMinutes = useMemo(() => {
    const sumSectionMinutes = exam?.sections?.reduce((acc, s) => acc + (s.duration_minutes || 0), 0) || 0;
    if (sumSectionMinutes > 0 && (exam?.duration_minutes === 90 || !exam?.duration_minutes)) {
      return sumSectionMinutes;
    }
    return exam?.duration_minutes || 90;
  }, [exam?.duration_minutes, exam?.sections]);

  // Sanitize section names for display (overriding legacy verbal/aptitude titles on coding sections)
  const getSanitizedSectionName = useCallback((sec?: MockExamSection | null) => {
    if (!sec) return '';
    if (sec.section_type === 'CODING' || sec.category === 'coding') {
      const lower = (sec.name || '').toLowerCase();
      if (
        lower.includes('verbal') ||
        lower.includes('reading') ||
        lower.includes('aptitude') ||
        lower.includes('reasoning') ||
        lower.includes('numerical') ||
        lower.includes('quant')
      ) {
        return 'Hands-on Coding Assessment';
      }
    }
    return sec.name || '';
  }, []);

  // 1. Fetch Questions for this Exam
  useEffect(() => {
    if (!exam || sections.length === 0) return;
    const allQIds = sections.flatMap(s => s.question_ids || []);
    if (allQIds.length === 0) {
      tpoService.hydrateExamSections(exam).then(hydrated => {
        if (hydrated && hydrated.sections) {
          queryClient.setQueryData(['candidate-mock-exam', examId], hydrated);
        }
      });
      return;
    }

    setQuestionsLoading(true);
    tpoService
      .getQuestionsForExam(allQIds, exam?.id)
      .then(questions => {
        const map: Record<string, any> = {};
        (questions || []).forEach(q => {
          const rawEnriched = q.isCodingProblem || q.id?.startsWith('lc-') ? enrichCodingProblemForExam(q) : q;
          // S10: Live exam UI must NEVER retain hidden test cases from client-bundled seed datasets
          const visibleSamplesOnly = Array.isArray(rawEnriched.test_cases)
            ? rawEnriched.test_cases.filter((tc: any) => !tc?.is_hidden)
            : [];
          const enriched = rawEnriched.isCodingProblem
            ? { ...rawEnriched, test_cases: visibleSamplesOnly, testCases: visibleSamplesOnly }
            : rawEnriched;
          let se = enriched.structured_explanation;
          if (typeof se === 'string') {
            try { se = JSON.parse(se); } catch {}
          }
          let stmt = enriched.statement || enriched.question || '';
          const snippet = enriched.code_snippet || enriched.codeSnippet;
          if (snippet && typeof snippet === 'string' && snippet.trim() && !stmt.includes('```') && !stmt.includes(snippet.trim())) {
            const tId = (enriched.topic_id || enriched.topicId || '').toLowerCase();
            const lang = tId.includes('python') ? 'python' : tId.includes('cpp') || tId.includes('c++') ? 'cpp' : tId.includes('java') ? 'java' : tId.includes('pseudo') ? 'pseudocode' : tId.includes('sql') ? 'sql' : 'c';
            stmt = `${stmt}\n\n\`\`\`${lang}\n${snippet.trim()}\n\`\`\``;
          }
          map[q.id] = {
            ...enriched,
            statement: stmt,
            passage: enriched.passage || se?.passage || null,
            passageTitle: enriched.passageTitle || se?.passageTitle || null,
            options: normalizeQuestionOptions(enriched.options),
          };
        });
        setQuestionsMap(map);
      })
      .catch(err => {
        console.error('Failed to load questions:', err);
      })
      .finally(() => {
        setQuestionsLoading(false);
      });
  }, [exam, sections, examId, queryClient]);

  // 1b. Fetch Graded Results & (if window concluded) Full Solutions post-submission
  // Anti-Cheat: If the exam is still LIVE across campus, solutions are locked by the backend,
  // returning only the student's graded score without leaking question keys/explanations.
  useEffect(() => {
    if (testPhase !== 'SUBMITTED' || !attemptId) return;

    tpoService.getAttemptResultWithReview(attemptId).then(res => {
      if (res && res.questions && res.questions.length > 0) {
        setQuestionsMap(prev => {
          const updated = { ...prev };
          res.questions.forEach((q: any) => {
            updated[q.id] = {
              ...(updated[q.id] || {}),
              ...q,
              options: normalizeQuestionOptions(q.options),
            };
          });
          return updated;
        });
      }
      if (res && res.attempt) {
        setFinalGradedAttempt(prev => {
          if (!prev) return res.attempt;
          const merged = {
            ...(responses || {}),
            ...(prev.responses || {}),
            ...(res.attempt.responses || {}),
          };
          return {
            ...prev,
            ...res.attempt,
            responses: Object.keys(merged).length > 0 ? merged : (prev.responses || responses),
            total_score: res.attempt.total_score || prev.total_score,
            percentage: res.attempt.percentage || prev.percentage,
            result_summary: res.attempt.result_summary || prev.result_summary,
          };
        });
      }
    });
  }, [testPhase, attemptId, exam]);

  // Current Section & its Questions
  const currentSection: MockExamSection | undefined = sections[currentSectionIndex];

  // 🛡️ Candidate-specific deterministic seed for question & option shuffling
  // Prioritizes opaque server-issued shuffle_seed so question order cannot be inferred from email
  const studentShuffleSeed = useMemo(() => {
    if (serverShuffleSeed) return serverShuffleSeed;
    if (existingAttempt?.shuffle_seed) return existingAttempt.shuffle_seed;
    const userIdentifier = user?.email?.trim().toLowerCase() || user?.id;
    if (userIdentifier) {
      return `${exam?.id || examId || 'exam'}_usr_${userIdentifier}`;
    }
    if (attemptId) {
      return `${exam?.id || examId || 'exam'}_att_${attemptId}`;
    }
    const sessionKey = `prepunite_exam_seed_${exam?.id || examId || 'default'}`;
    let sessionSeed = sessionStorage.getItem(sessionKey);
    if (!sessionSeed) {
      sessionSeed = `cand_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 9)}`;
      sessionStorage.setItem(sessionKey, sessionSeed);
    }
    return `${exam?.id || examId || 'exam'}_${sessionSeed}`;
  }, [serverShuffleSeed, existingAttempt?.shuffle_seed, exam?.id, examId, user?.email, user?.id, attemptId]);

  const serverAssignedSet = useMemo(() => {
    const raw =
      serverAssignedIds ||
      existingAttempt?.assigned_question_ids ||
      (existingAttempt?.responses as any)?.__assigned_question_ids;
    return Array.isArray(raw) && raw.length > 0 ? new Set<string>(raw) : null;
  }, [serverAssignedIds, existingAttempt?.assigned_question_ids, existingAttempt?.responses]);

  // 🛡️ Precompute deterministic assigned question IDs for all sections
  const sectionAssignedMap = useMemo(() => {
    const map: Record<number, string[]> = {};
    (sections || []).forEach((sec, sIdx) => {
      map[sIdx] = getSampledSectionQuestionIds(
        sec,
        sIdx,
        questionsMap,
        exam?.id || examId || '',
        studentShuffleSeed,
        exam?.shuffle_questions !== false,
        serverAssignedSet
      );
    });
    return map;
  }, [sections, questionsMap, exam?.id, examId, studentShuffleSeed, exam?.shuffle_questions, serverAssignedSet]);

  // Deterministically sampled questions within the current section
  const currentSectionQIds = useMemo(() => {
    return sectionAssignedMap[currentSectionIndex] || currentSection?.question_ids || [];
  }, [sectionAssignedMap, currentSectionIndex, currentSection?.question_ids]);

  const currentQuestionId = currentSectionQIds[currentQuestionIndex];
  const currentQuestion = questionsMap[currentQuestionId];

  // Automatically record current question as visited
  useEffect(() => {
    if (!currentQuestionId || testPhase !== 'IN_PROGRESS') return;
    setVisitedQuestionIds(prev => {
      if (prev.has(currentQuestionId)) return prev;
      const next = new Set(prev);
      next.add(currentQuestionId);
      if (typeof window !== 'undefined' && examId) {
        try {
          localStorage.setItem(getExamStorageKey('prepunite_visited', examId, userStorageKey), JSON.stringify(Array.from(next)));
        } catch {}
      }
      return next;
    });
  }, [currentQuestionId, testPhase, examId, userStorageKey]);

  // Helper to get passage question progress (e.g. "Question 2 of 5" for current passage)
  const passageInfo = useMemo(() => {
    if (!currentQuestion?.passage && !currentQuestion?.contextData && !currentQuestion?.passageTitle) {
      return null;
    }
    const currentPassageKey =
      currentQuestion?.passageTitle ||
      currentQuestion?.contextTitle ||
      (currentQuestion?.passage ? `passage-${currentQuestion.passage.slice(0, 40)}` : null) ||
      (currentQuestion?.topic_id && currentQuestion?.question_number
        ? `${currentQuestion.topic_id}-block-${Math.floor(((currentQuestion.question_number || 1) - 1) / 5)}`
        : null);

    if (!currentPassageKey) return null;

    const passageQIds = currentSectionQIds.filter(id => {
      const q = questionsMap[id];
      const pKey =
        q?.passageTitle ||
        q?.contextTitle ||
        (q?.passage ? `passage-${q.passage.slice(0, 40)}` : null) ||
        (q?.topic_id && q?.question_number
          ? `${q.topic_id}-block-${Math.floor(((q.question_number || 1) - 1) / 5)}`
          : null);
      return pKey === currentPassageKey;
    });

    const indexInPassage = passageQIds.indexOf(currentQuestionId) + 1;
    return {
      indexInPassage: indexInPassage > 0 ? indexInPassage : 1,
      totalInPassage: passageQIds.length || 5,
    };
  }, [currentQuestion, currentSectionQIds, questionsMap, currentQuestionId]);

  // Deterministically shuffle MCQ options for the current question (default: enabled)
  const displayOptions = useMemo(() => {
    const normOpts = normalizeQuestionOptions(currentQuestion?.options);
    const withOriginalIndex = normOpts.map((opt, origIdx) => ({
      ...opt,
      originalIndex: origIdx,
    }));
    const shouldShuffleOpts = exam?.shuffle_options !== false;
    if (!shouldShuffleOpts || !currentQuestionId || withOriginalIndex.length <= 1) {
      return withOriginalIndex;
    }
    return seededShuffle(withOriginalIndex, `${studentShuffleSeed}_opt_${currentQuestionId}`);
  }, [currentQuestion?.options, exam?.shuffle_options, studentShuffleSeed, currentQuestionId]);

  // Sectional Timer & Lockout computations (Issue 5)
  const currentSectionDurationMinutes = currentSection?.duration_minutes || 0;
  const isSectionalLockActive = Boolean(exam?.enable_sectional_lock && currentSectionDurationMinutes > 0);
  const currentSectionElapsedSec = sectionTimeSpent[currentSectionIndex] || 0;
  const currentSectionRemainingSec = Math.max(0, currentSectionDurationMinutes * 60 - currentSectionElapsedSec);

  // 2. Start Exam Handler
  const handleStartExam = async () => {
    if (!exam || !user) return;

    if (isStudentPracticeExam && !isCreatorOfPracticeExam && !isSuperAdmin) {
      toast.error('Access Restricted: This is a private practice session created by another candidate. Only the creator can take this assessment.');
      return;
    }

    if (!isAuthorizedCandidate) {
      toast.error(`Access Restricted: This assessment is reserved exclusively for students of ${examCollege?.name || exam.college_id}.`);
      return;
    }

    // 🔒 STRICT SECURITY: Completed exams can never be retaken
    if (existingAttempt && isAttemptCompleted(existingAttempt)) {
      toast.error('This assessment has already been completed and submitted. Under campus placement drive regulations, re-attempts are strictly disabled.');
      setFinalGradedAttempt(existingAttempt);
      setTestPhase('SUBMITTED');
      return;
    }

    const timing = getExamTimingStatus(exam);
    if (timing === 'CONCLUDED' && (!existingAttempt || !isAttemptCompleted(existingAttempt))) {
      toast.error('This mock assessment window has concluded. Submissions and new attempts are no longer accepted.');
      return;
    }
    if (timing === 'UPCOMING' && (!existingAttempt || !isAttemptCompleted(existingAttempt))) {
      toast.error(`This mock exam is scheduled to open on ${exam.start_time ? new Date(exam.start_time).toLocaleString() : 'a later date'}.`);
      return;
    }

    // 🛡️ Pillar 4: Verify Physical Lab Invigilator Passcode on server if enabled
    const requiresPasscode = Boolean(
      exam.enable_passcode_lock &&
      existingAttempt?.status !== 'IN_PROGRESS'
    );
    const cleanEnteredPasscode = enteredPasscode.trim().toUpperCase();

    if (requiresPasscode && !isPasscodeUnlocked) {
      if (!cleanEnteredPasscode) {
        setPasscodeError('Please enter the lab access PIN provided by your invigilator.');
        toast.error('Passcode required. Please enter the lab access PIN to begin.');
        return;
      }

      const verifyRes = await tpoService.verifyExamPasscode(exam.id, cleanEnteredPasscode);
      if (!verifyRes.valid) {
        const msg = verifyRes.error || 'Invalid passcode PIN. Please check with your lab faculty or invigilator.';
        setPasscodeError(msg);
        toast.error(msg);
        return;
      }
      setIsPasscodeUnlocked(true);
      setPasscodeError(null);
    }

    if (questionsLoading) {
      toast.info('Preparing question paper and security environment, please wait a moment...');
      return;
    }

    try {
      // Enter Fullscreen if required (enforced strictly for non-admin proctored candidates)
      if (exam.enable_fullscreen_lock && !isAdminOrTpo && document.documentElement.requestFullscreen) {
        try {
          await document.documentElement.requestFullscreen();
          setIsFullscreenActive(Boolean(document.fullscreenElement));
        } catch {
          toast.error('Fullscreen mode is required to start this proctored examination. Please allow fullscreen permission and retry.');
          return;
        }
      } else {
        setIsFullscreenActive(Boolean(document.fullscreenElement));
      }

      isSubmittingRef.current = false;

      // Initialize or resume attempt in authoritative backend & Supabase
      const candidateIdentifier = user.email || user.id;
      const effectiveCollegeId = isPublicAdminExam
        ? (user.collegeId || 'PUBLIC')
        : exam.college_id;
      const attempt = await tpoService.startOrResumeAttempt(
        exam.id,
        candidateIdentifier,
        effectiveCollegeId,
        user.email || undefined,
        cleanEnteredPasscode || undefined
      );

      // Guard against already completed attempt returned by service
      if (isAttemptCompleted(attempt)) {
        setFinalGradedAttempt(attempt);
        setAttemptId(attempt.id);
        setTestPhase('SUBMITTED');
        return;
      }

      setAttemptId(attempt.id);
      if (attempt.shuffle_seed) setServerShuffleSeed(attempt.shuffle_seed);
      const assigned = attempt.assigned_question_ids || (attempt.responses as any)?.__assigned_question_ids;
      if (Array.isArray(assigned) && assigned.length > 0) {
        setServerAssignedIds(assigned);
      }
      if (attempt.server_deadline_at) {
        const dl = new Date(attempt.server_deadline_at).getTime();
        if (Number.isFinite(dl) && dl > 0) serverDeadlineMsRef.current = dl;
      }

      const nowMs = getServerNowMs();
      const startedAtMs = attempt.started_at
        ? new Date(attempt.started_at).getTime()
        : nowMs - (attempt.time_spent_seconds || 0) * 1000;
      startedAtMsRef.current = Number.isFinite(startedAtMs) && startedAtMs > 0 ? startedAtMs : nowMs;
      const totalSec = effectiveExamMinutes * 60;
      const elapsedSec = Math.max(attempt.time_spent_seconds || 0, Math.floor((nowMs - startedAtMsRef.current) / 1000));
      setTimeSpentSeconds(elapsedSec);
      const remainingFromDeadline = serverDeadlineMsRef.current > 0
        ? Math.max(0, Math.ceil((serverDeadlineMsRef.current - nowMs) / 1000))
        : Math.max(0, totalSec - elapsedSec);
      setTimeRemainingSeconds(remainingFromDeadline);
      if (attempt.responses) setResponses(attempt.responses);
      analyticsService.trackMilestone('exam_started', { examId: exam.id, attemptId: attempt.id }, 'mock_exams');
      setTestPhase('IN_PROGRESS');
    } catch (err: any) {
      toast.error(`Could not start exam: ${err.message}`);
    }
  };

  // 3. Finalize & Submit Attempt
  const isSubmittingRef = useRef(false);
  const handleFinalSubmit = useCallback(
    async (statusOverride?: 'SUBMITTED' | 'TERMINATED_MALPRACTICE' | 'TIMED_OUT') => {
      // 🛡️ FIX Issue 9: Self-heal attemptId if it failed to hydrate due to a network blip at exam start.
      // Without this, the countdown hits 00:00, handleFinalSubmit silently returns, and the page
      // freezes permanently with no way to submit.
      let aId = syncRef.current.attemptId;
      if (!aId && exam?.id) {
        const candidateSlug = (user?.email?.split('@')[0] || user?.id?.slice(0, 8) || 'candidate').replace(/[^a-zA-Z0-9_-]/g, '_');
        aId = `att-${exam.id}-${candidateSlug}`;
        setAttemptId(aId);
        syncRef.current = { ...syncRef.current, attemptId: aId };
      }

      // 🛡️ FIX Issue 4: Guard against submitting while Judge0 tests are actively in-flight
      if (isCodeExecuting && statusOverride !== 'TIMED_OUT' && statusOverride !== 'TERMINATED_MALPRACTICE') {
        toast.warning('Code execution is currently in progress. Please wait for test results before submitting.');
        return;
      }

      if (!exam || !aId || isSubmittingRef.current) return;

      isSubmittingRef.current = true;
      setIsSubmitting(true);
      try {
        const {
          responses: currentResponses,
          timeSpent: currentTimeSpent,
          tabSwitches: currentTabSwitches,
          events: currentEvents,
        } = syncRef.current;

        // Auto-evaluate unverified coding submissions via authoritative backend (/api/execute-code)
        // which loads server test cases directly by problemId and signs an HMAC verdictToken.
        const autoEvaluatedResponses = { ...currentResponses };

        if (statusOverride !== 'TERMINATED_MALPRACTICE') {
          const codingQIds = Object.keys(autoEvaluatedResponses).filter(qId => {
            if (qId.startsWith('__')) return false;
            const resp = autoEvaluatedResponses[qId];
            const qData = questionsMap[qId];
            if (!resp || !qData) return false;
            const hasCode = resp.code_solution && !isTemplateOrEmptyCode(resp.code_solution, resp.code_language);
            const needsVerdict = !resp.verdictToken;
            return hasCode && needsVerdict;
          });

          for (const qId of codingQIds) {
            const resp = autoEvaluatedResponses[qId];
            const qData = questionsMap[qId];
            try {
              const effectiveLang =
                qData?.isSqlProblem ||
                qData?.track === 'SQL_PRACTICE' ||
                String(qId).startsWith('sql-')
                  ? 'sql'
                  : (resp.code_language || 'python');
              const runResult = await codeExecutionService.runExamTestCases({
                problemId: qId,
                attemptId: aId,
                language: effectiveLang,
                sourceCode: resp.code_solution!,
                fallbackTestCases: qData?.test_cases || qData?.testCases,
              });
              autoEvaluatedResponses[qId] = {
                ...resp,
                test_cases_passed: runResult.passedCount,
                total_test_cases: runResult.totalCount,
                verdictToken: runResult.verdictToken || undefined,
              };
            } catch (runErr) {
              console.warn(`[AutoEval] Server coding verdict failed for ${qId}:`, runErr);
            }
          }
        }

        const graded = await tpoService.submitAttempt(
          aId,
          exam,
          autoEvaluatedResponses,
          currentTimeSpent,
          currentEvents,
          currentTabSwitches,
          statusOverride
        );

        if (document.fullscreenElement && document.exitFullscreen) {
          try {
            await document.exitFullscreen();
          } catch {}
        }

        if (typeof window !== 'undefined' && exam?.id) {
          try {
            localStorage.removeItem(getExamStorageKey('prepunite_active_responses', exam.id, userStorageKey));
            localStorage.removeItem(getExamStorageKey('prepunite_visited', exam.id, userStorageKey));
            localStorage.removeItem(getExamStorageKey('prepunite_exam_session', exam.id, userStorageKey));
          } catch {}
        }

        // Merge graded responses with autoEvaluatedResponses so no answer is ever wiped
        const mergedResponses = {
          ...autoEvaluatedResponses,
          ...(graded.responses || {}),
        };
        graded.responses = mergedResponses;
        setResponses(mergedResponses);
        setFinalGradedAttempt(graded);
        setTestPhase('SUBMITTED');
        analyticsService.trackMilestone(
          'exam_submitted',
          { examId: exam.id, attemptId: graded.id, status: graded.status, scorePct: graded.percentage },
          'mock_exams'
        );
        void streakService.recordDailyActivity(user?.email);

        // Invalidate queries so that student portal and TPO views reflect the attempt immediately
        queryClient.invalidateQueries({ queryKey: ['candidate-existing-attempt', exam?.id] });
        queryClient.invalidateQueries({ queryKey: ['student-campus-mock-exams'] });
        queryClient.invalidateQueries({ queryKey: ['tpo-exam-attempts'] });
        queryClient.invalidateQueries({ queryKey: ['tpo-stats'] });
      } catch (err: any) {
        console.error('[MockExamTestPage] Submission failed:', err);
        if (typeof window !== 'undefined' && exam?.id) {
          try {
            const pendingPayload = {
              attemptId: aId,
              exam,
              responses: syncRef.current.responses,
              timeSpentSeconds: syncRef.current.timeSpent,
              proctorEvents: syncRef.current.events,
              tabSwitchCount: syncRef.current.tabSwitches,
              statusOverride,
              failedAt: new Date(getServerNowMs()).toISOString(),
            };
            localStorage.setItem(getExamStorageKey('prepunite_pending_submission', exam.id, userStorageKey), JSON.stringify(pendingPayload));
          } catch {}
        }
        toast.error(`Network disconnected during submission. Responses are safely cached locally. Click Submit to retry.`);
        isSubmittingRef.current = false;
      } finally {
        setIsSubmitting(false);
        setShowSubmitConfirm(false);
      }
    },
    [exam, questionsMap, user, userStorageKey, isCodeExecuting]
  );

  const handleFinalSubmitRef = useRef(handleFinalSubmit);
  handleFinalSubmitRef.current = handleFinalSubmit;

  // Auto-finalize an IN_PROGRESS attempt if its personal countdown expired while the student was away
  useEffect(() => {
    if (
      testPhase === 'INSTRUCTIONS' &&
      existingAttempt?.status === 'IN_PROGRESS' &&
      timeRemainingSeconds <= 0 &&
      (serverDeadlineMsRef.current > 0 || existingAttempt.started_at) &&
      !autoExpiredTriggeredRef.current
    ) {
      autoExpiredTriggeredRef.current = true;
      toast.info('Your assessment countdown has ended. Finalizing your scorecard...');
      handleFinalSubmitRef.current('TIMED_OUT');
    }
  }, [testPhase, existingAttempt?.status, existingAttempt?.started_at, timeRemainingSeconds]);


  // 4. Timer Countdown & Auto-Sync Hook (Strict Monotonic Server Clock & Server Deadline Anchored)
  useEffect(() => {
    if (testPhase !== 'IN_PROGRESS') return;

    const durationSec = effectiveExamMinutes * 60;
    const startedAtMs = startedAtMsRef.current || getServerNowMs();
    const durationDeadlineMs = startedAtMs + durationSec * 1000;
    const parsedEndTime = exam?.end_time ? new Date(exam.end_time).getTime() : Infinity;
    const endTimeDeadlineMs = Number.isFinite(parsedEndTime) ? parsedEndTime : Infinity;
    const serverDeadMs = serverDeadlineMsRef.current > 0 ? serverDeadlineMsRef.current : Infinity;
    const deadlineMs = Math.min(serverDeadMs, durationDeadlineMs, endTimeDeadlineMs);

    perfStartMsRef.current = performance.now();
    initialElapsedSecRef.current = timeSpentSeconds;

    const interval = setInterval(() => {
      const now = getServerNowMs();
      const effectiveDeadMs = serverDeadlineMsRef.current > 0
        ? Math.min(serverDeadlineMsRef.current, deadlineMs)
        : deadlineMs;
      const remainingSec = Math.max(0, Math.ceil((effectiveDeadMs - now) / 1000));
      // Monotonic elapsed: cannot be reduced by changing local system clock
      const monotonicElapsedSec =
        initialElapsedSecRef.current + Math.floor((performance.now() - perfStartMsRef.current) / 1000);
      const wallElapsedSec = Math.max(0, Math.floor((now - startedAtMs) / 1000));
      const elapsedSec = Math.max(wallElapsedSec, monotonicElapsedSec);

      setTimeSpentSeconds(elapsedSec);
      setTimeRemainingSeconds(remainingSec);

      // 🛡️ FIX Issue 5: Track and enforce sectional time limits when enable_sectional_lock is active
      const secIdx = currentSectionIndexRef.current;
      const prevSpent = sectionTimeSpentRef.current[secIdx] || 0;
      const nextSpent = prevSpent + 1;
      sectionTimeSpentRef.current[secIdx] = nextSpent;
      setSectionTimeSpent({ ...sectionTimeSpentRef.current });

      // Persist section progress periodically
      if (nextSpent % 5 === 0 && typeof window !== 'undefined' && exam?.id) {
        try {
          localStorage.setItem(getExamStorageKey('prepunite_exam_session', exam.id, userStorageKey), JSON.stringify({
            currentSectionIndex: secIdx,
            currentQuestionIndex,
            sectionTimeSpent: sectionTimeSpentRef.current,
            tabSwitchCount: tabSwitchCountRef.current,
            proctorEvents: syncRef.current.events,
            updatedAt: getServerNowMs(),
          }));
        } catch {}
      }

      const curSec = sections[secIdx];
      const secDurationMinutes = curSec?.duration_minutes || 0;
      if (exam?.enable_sectional_lock && secDurationMinutes > 0) {
        if (nextSpent >= secDurationMinutes * 60) {
          if (secIdx < sections.length - 1) {
            toast.warning(`Time limit for ${getSanitizedSectionName(curSec)} has ended. Advancing to next section.`);
            setCurrentSectionIndex(secIdx + 1);
            setCurrentQuestionIndex(0);
          } else {
            clearInterval(interval);
            setTimeout(() => {
              handleFinalSubmit('TIMED_OUT');
            }, 0);
          }
        }
      }

      if (remainingSec <= 0) {
        clearInterval(interval);
        setTimeout(() => {
          handleFinalSubmit('TIMED_OUT');
        }, 0);
      }
    }, 1000);

    // Auto-save & server heartbeat every 15 seconds
    const syncInterval = setInterval(async () => {
      const { attemptId: aId, responses: resp, timeSpent, tabSwitches, events } = syncRef.current;
      if (aId) {
        const hb = await tpoService.syncAttemptProgress(aId, {
          responses: resp,
          timeSpentSeconds: timeSpent,
          tabSwitchCount: tabSwitches,
          proctorEvents: events,
        });
        if (hb && typeof hb === 'object') {
          if (hb.serverNowMs) setServerNowMs(hb.serverNowMs);
          if (hb.serverDeadlineMs && hb.serverDeadlineMs > 0) {
            serverDeadlineMsRef.current = hb.serverDeadlineMs;
          }
          const hbData = hb as {
            finalized?: boolean;
            attempt?: StudentExamAttempt;
            expired?: boolean;
            terminated?: boolean;
          };
          if (hbData.finalized) {
            if (hbData.attempt) {
              setFinalGradedAttempt(hbData.attempt);
            }
            queryClient.invalidateQueries({ queryKey: ['candidate-existing-attempt', exam?.id] });
            queryClient.invalidateQueries({ queryKey: ['student-campus-mock-exams'] });
            setTestPhase('SUBMITTED');
          } else if (hbData.expired) {
            handleFinalSubmit('TIMED_OUT');
          } else if (hbData.terminated) {
            handleFinalSubmit('TERMINATED_MALPRACTICE');
          }
        }
      }
    }, 15000);

    return () => {
      clearInterval(interval);
      clearInterval(syncInterval);
    };
  }, [testPhase, exam?.duration_minutes, exam?.end_time, handleFinalSubmit, userStorageKey]);

  // 🛡️ Pillar 4: Network Drop Shield Monitor
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setJustReconnected(true);
      toast.success('Internet connection restored! Exam progress synchronized with server.');
      syncServerClock(supabase).catch(() => {});

      const { attemptId: aId, responses: resp, timeSpent, tabSwitches, events } = syncRef.current;
      if (aId) {
        tpoService.syncAttemptProgress(aId, {
          responses: resp,
          timeSpentSeconds: timeSpent,
          tabSwitchCount: tabSwitches,
          proctorEvents: events,
        });
      }
      tpoService.syncOfflineAttempts();

      const timer = setTimeout(() => {
        setJustReconnected(false);
      }, 5000);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.warning('Network connection lost! Offline protection active: your answers and countdown are safely saved locally.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // 5. Mock-Exam-Only Anti-AI Extension, Anti-Inspect, Anti-Selection & Focus Curtain Watchdog
  useEffect(() => {
    if (testPhase !== 'IN_PROGRESS') return;

    // Scoped DOM shield stylesheet: applies strictly while an active mock exam is running
    let styleEl = document.getElementById('prepunite-exam-dom-shield') as HTMLStyleElement | null;
    if (!styleEl && !isAdminOrTpo) {
      styleEl = document.createElement('style');
      styleEl.id = 'prepunite-exam-dom-shield';
      styleEl.textContent = EXAM_DOM_SHIELD_CSS;
      document.head?.appendChild(styleEl);
    }

    setIsFullscreenActive(Boolean(document.fullscreenElement));

    const handleViolation = (type: ProctorEvent['type'], customMessage?: string) => {
      const now = Date.now();
      // 🛡️ Debounce Guard: Ignore concurrent violations within 1,500ms
      if (now - lastViolationTimeRef.current < 1500) {
        return;
      }
      lastViolationTimeRef.current = now;

      // F15: Use ?? so configured zero means zero-tolerance (not 3)
      const maxAllowed = exam?.max_tab_switches_allowed ?? 3;
      tabSwitchCountRef.current += 1;
      const nextCount = tabSwitchCountRef.current;
      setTabSwitchCount(nextCount);

      const defaultMsg =
        type === 'DEVTOOLS_OPEN'
          ? (customMessage || 'Developer tools or inspect element attempt detected')
          : type === 'EXTENSION_DETECTED'
          ? (customMessage || 'Unauthorized browser extension or AI overlay detected')
          : `Violation ${nextCount} of ${maxAllowed}`;

      const newEvent: ProctorEvent = {
        timestamp: new Date().toISOString(),
        type,
        details: defaultMsg,
      };

      // F15: Commit new event to syncRef BEFORE submission so the snapshot is complete
      const updatedEvents = [...syncRef.current.events, newEvent];
      syncRef.current = { ...syncRef.current, tabSwitches: nextCount, events: updatedEvents };
      setProctorEvents(updatedEvents);

      if (customMessage) {
        setWarningMessage(customMessage);
      } else if (type === 'EXTENSION_DETECTED') {
        setWarningMessage('Unauthorized AI solver or browser extension overlay detected on screen. Disable all AI extensions before continuing.');
      } else if (type === 'DEVTOOLS_OPEN') {
        setWarningMessage('Developer Tools & Inspect Element are strictly forbidden. Tampering with timers or exam elements will terminate your test.');
      } else {
        setWarningMessage('You switched away from the examination screen or minimized the window. This incident has been logged.');
      }

      if (nextCount >= Math.max(1, maxAllowed)) {
        handleFinalSubmitRef.current('TERMINATED_MALPRACTICE');
      } else {
        setShowWarningModal(true);
      }
    };

    // Clear any accidental initial selection when entering active mock exam
    try {
      window.getSelection?.()?.removeAllRanges();
    } catch {}

    const inspectAndQuarantineNode = (node: Element) => {
      if (isAdminOrTpo) return;
      const verdict = classifyForeignElement(node);
      if (!verdict.isForeign) return;

      if (verdict.isPassiveHelper) {
        neutralizeForeignElement(node, false);
        return;
      }

      if (verdict.isAiTool) {
        neutralizeForeignElement(node, true);
        setExtensionViolationReason(verdict.reason);
        const now = Date.now();
        if (now - lastAiExtensionStrikeRef.current >= 2500) {
          lastAiExtensionStrikeRef.current = now;
          handleViolation('EXTENSION_DETECTED', verdict.reason);
        }
      }
    };

    const scanDomForExtensions = () => {
      if (isAdminOrTpo || typeof document === 'undefined') return;
      try {
        const flaggedNodes = document.querySelectorAll(EXAM_AI_SCANNER_SELECTOR);
        flaggedNodes.forEach(node => inspectAndQuarantineNode(node));

        if (document.body) {
          Array.from(document.body.children).forEach(child => inspectAndQuarantineNode(child));
        }
        if (document.documentElement) {
          Array.from(document.documentElement.children).forEach(child => {
            if (child !== document.head && child !== document.body) {
              inspectAndQuarantineNode(child);
            }
          });
        }
      } catch {}
    };

    scanDomForExtensions();

    let mutationObserver: MutationObserver | null = null;
    if (!isAdminOrTpo && typeof MutationObserver !== 'undefined') {
      mutationObserver = new MutationObserver(mutations => {
        for (const m of mutations) {
          m.addedNodes.forEach(added => {
            if (added instanceof Element) {
              inspectAndQuarantineNode(added);
              try {
                added.querySelectorAll?.(EXAM_AI_SCANNER_SELECTOR).forEach(sub => inspectAndQuarantineNode(sub));
              } catch {}
            }
          });
        }
      });

      try {
        mutationObserver.observe(document.documentElement, { childList: true, subtree: true });
      } catch {}
    }

    const handleVisibilityChange = () => {
      if (document.hidden && !isAdminOrTpo) {
        setPrivacyCurtainReason('Examination tab hidden. Content masked for security.');
      } else if (!document.hidden && document.hasFocus?.()) {
        setPrivacyCurtainReason(prev => (prev && prev.includes('hidden') ? null : prev));
      }
      if (exam?.enable_tab_switch_detection && !isAdminOrTpo && document.hidden) {
        handleViolation('TAB_SWITCH', 'Switched browser tab or minimized window');
      }
    };

    const handleWindowBlur = () => {
      if (isAdminOrTpo) return;
      // Ignore native <select> dropdown focus quirk inside coding workspace
      if (document.activeElement?.tagName === 'SELECT') return;
      if (document.hidden) return;

      // Instant privacy curtain blocks screenshot/popup extensions (e.g. Quizmate popup, Snipping Tool, side panels)
      setPrivacyCurtainReason('Focus left the examination window. Click back inside the exam to reveal questions.');

      if (!exam?.enable_tab_switch_detection) return;

      toast.warning('Keep the exam window focused. Clicking browser extensions or external tools will be flagged.');

      const now = Date.now();
      blurBurstTimestampsRef.current = blurBurstTimestampsRef.current.filter(ts => now - ts < 30_000);
      blurBurstTimestampsRef.current.push(now);

      // Catch repeated quick-click popup attempts (<700ms each) inside 30s
      if (blurBurstTimestampsRef.current.length >= 3) {
        blurBurstTimestampsRef.current = [];
        handleViolation(
          'WINDOW_BLUR',
          'Repeated quick focus loss detected (suspected browser extension popup or external AI drawer)'
        );
        return;
      }

      if (blurTimerRef.current) {
        clearTimeout(blurTimerRef.current);
      }
      blurTimerRef.current = setTimeout(() => {
        handleViolation(
          'TAB_SWITCH',
          'Sustained focus loss detected (>700ms — suspected extension popup, AI sidebar, or split-screen)'
        );
        blurTimerRef.current = null;
      }, 700);
    };

    const handleWindowFocus = () => {
      if (blurTimerRef.current) {
        clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
      if (typeof document !== 'undefined' && !document.hidden && document.hasFocus?.()) {
        setPrivacyCurtainReason(null);
      }
    };

    const handleFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreenActive(active);
      if (exam?.enable_fullscreen_lock && !isAdminOrTpo && !active) {
        handleViolation('FULLSCREEN_EXIT', 'Exited fullscreen examination mode');
      }
    };

    // 🛡️ Block Right-Click Context Menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      toast.warning('Right-click context menu is disabled during mock exams.');
      return false;
    };

    // 🛡️ Block Left-Click Text Selection, Multi-Click Selection, Drag-to-AI & Selection Highlighting
    const handleSelectStart = (e: Event) => {
      if (isWithinAuthorizedExamEditor(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    const handleSelectionChange = () => {
      const sel = window.getSelection?.();
      if (!sel || sel.isCollapsed) return;
      if (!isWithinAuthorizedExamEditor(sel.anchorNode) && !isWithinAuthorizedExamEditor(document.activeElement)) {
        try {
          sel.removeAllRanges();
        } catch {}
      }
    };

    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    const handleAuxClick = (e: MouseEvent) => {
      if (e.button !== 0) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (e.detail >= 2 && !isWithinAuthorizedExamEditor(e.target)) {
        e.preventDefault();
      }
    };

    // 🛡️ Block Copy, Cut & Paste Operations outside authorized in-app coding editor
    const handleClipboard = (e: ClipboardEvent) => {
      if (isWithinAuthorizedExamEditor(e.target)) return;

      e.preventDefault();
      e.stopPropagation();
      if (e.clipboardData && (e.type === 'copy' || e.type === 'cut')) {
        e.clipboardData.clearData();
        e.clipboardData.setData('text/plain', '');
      }
      try {
        if (e.type === 'copy' || e.type === 'cut') {
          navigator.clipboard?.writeText('');
        }
      } catch {}
      const actionName = e.type === 'paste' ? 'Pasting external content' : 'Copying or cutting question content';
      toast.warning(`${actionName} is strictly prohibited outside the code editor.`);
      return false;
    };

    // 🛡️ Anti-Inspect Keyboard & Capture Guard
    const handleKeyDown = (e: KeyboardEvent) => {
      const inEditor = isWithinAuthorizedExamEditor(e.target);
      const evaluation = evaluateExamKeyDown(e, inEditor);
      if (!evaluation.blocked) return;

      e.preventDefault();
      e.stopPropagation();
      if (evaluation.severity === 'STRIKE') {
        try {
          navigator.clipboard?.writeText('');
        } catch {}
        handleViolation('DEVTOOLS_OPEN', evaluation.reason);
      } else if (evaluation.severity === 'WARN') {
        toast.warning(evaluation.reason);
      }
      return false;
    };

    const checkDevToolsOpen = () => {
      const threshold = 160;
      const widthDiff = window.outerWidth - window.innerWidth;
      const heightDiff = window.outerHeight - window.innerHeight;
      if (widthDiff > threshold || heightDiff > threshold) {
        console.info('[Proctor] Window-size differential detected (telemetry only):', { widthDiff, heightDiff });
      }
    };

    const handleResize = () => {
      checkDevToolsOpen();
    };

    // 🛡️ Anti-Reload Guard: Warn before leaving / reloading page during active exam
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = 'You have an active mock exam in progress. Reloading or leaving will be recorded as a proctor violation.';
      return e.returnValue;
    };

    // Focus poll catches silent side-panel / DevTools / popup focus theft
    const focusPollInterval = setInterval(() => {
      if (isAdminOrTpo) return;
      if (document.activeElement?.tagName === 'SELECT') return;
      const hasFocus = typeof document !== 'undefined' && typeof document.hasFocus === 'function' ? document.hasFocus() : true;
      if (!hasFocus && !document.hidden) {
        setPrivacyCurtainReason(prev => prev || 'Focus left the examination window. Click back inside the exam to reveal questions.');
        if (exam?.enable_tab_switch_detection && !blurTimerRef.current) {
          blurTimerRef.current = setTimeout(() => {
            if (typeof document !== 'undefined' && !document.hasFocus()) {
              handleViolation(
                'WINDOW_BLUR',
                'Sustained off-focus state detected (browser side panel, extension popup, or external tool)'
              );
            }
            blurTimerRef.current = null;
          }, 700);
        }
      } else if (hasFocus && !document.hidden) {
        setPrivacyCurtainReason(prev => (prev && prev.includes('Focus left') ? null : prev));
      }
    }, 500);

    const devtoolsAndExtCheckInterval = setInterval(() => {
      checkDevToolsOpen();
      scanDomForExtensions();
    }, 2000);

    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('selectionchange', handleSelectionChange);
    document.addEventListener('selectstart', handleSelectStart, true);
    document.addEventListener('dragstart', handleDragStart, true);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    window.addEventListener('contextmenu', handleContextMenu, true);
    window.addEventListener('auxclick', handleAuxClick, true);
    window.addEventListener('mousedown', handleMouseDown, true);
    window.addEventListener('copy', handleClipboard, true);
    window.addEventListener('cut', handleClipboard, true);
    window.addEventListener('paste', handleClipboard, true);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('resize', handleResize);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      clearInterval(focusPollInterval);
      clearInterval(devtoolsAndExtCheckInterval);
      mutationObserver?.disconnect();
      document.getElementById('prepunite-exam-dom-shield')?.remove();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('selectionchange', handleSelectionChange);
      document.removeEventListener('selectstart', handleSelectStart, true);
      document.removeEventListener('dragstart', handleDragStart, true);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      if (blurTimerRef.current) {
        clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      window.removeEventListener('contextmenu', handleContextMenu, true);
      window.removeEventListener('auxclick', handleAuxClick, true);
      window.removeEventListener('mousedown', handleMouseDown, true);
      window.removeEventListener('copy', handleClipboard, true);
      window.removeEventListener('cut', handleClipboard, true);
      window.removeEventListener('paste', handleClipboard, true);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [testPhase, exam, isAdminOrTpo]);

  // Helper: Format Seconds to HH:MM:SS
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    const hrs = Math.floor(mins / 60);
    const displayMins = mins % 60;

    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${displayMins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${displayMins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Response Update Handlers with Instant Zero-Data-Loss Local Persistence
  const handleSelectOption = (optionIndex: number, displayLabel?: string, optionText?: string) => {
    if (!currentQuestionId) return;
    setResponses(prev => {
      const updated = {
        ...prev,
        [currentQuestionId]: {
          selected_option: optionIndex,
          selected_label: displayLabel,
          selected_text: optionText,
          marked_review: prev[currentQuestionId]?.marked_review || false,
          time_spent_sec: (prev[currentQuestionId]?.time_spent_sec || 0) + 1,
        },
      };
      if (typeof window !== 'undefined' && examId) {
        try {
          localStorage.setItem(getExamStorageKey('prepunite_active_responses', examId, userStorageKey), JSON.stringify(updated));
        } catch {}
      }
      return updated;
    });
  };

  const handleUpdateCode = (
    codeText: string,
    language?: string,
    testCasesPassed?: number,
    totalTestCases?: number,
    verdictToken?: string | null,
    targetQuestionId?: string
  ) => {
    const qId = targetQuestionId || currentQuestionId;
    if (!qId || (targetQuestionId && targetQuestionId !== currentQuestionId && testCasesPassed === undefined)) return;
    setResponses(prev => {
      const existing = prev[qId];
      const hasNewTestResult = testCasesPassed !== undefined;
      // Guard against stale async test results arriving after the student already edited the code.
      if (hasNewTestResult && existing?.code_solution !== undefined && existing.code_solution !== codeText) {
        return prev;
      }

      const updated: Record<string, StudentExamResponse> = {
        ...prev,
        [qId]: {
          selected_option: existing?.selected_option ?? null,
          code_solution: codeText,
          code_language: language || existing?.code_language || 'python',
          // Only preserve test results & signed verdict when caller explicitly provides fresh data.
          test_cases_passed: hasNewTestResult ? testCasesPassed : 0,
          total_test_cases: hasNewTestResult ? totalTestCases : 0,
          verdictToken: hasNewTestResult ? (verdictToken || undefined) : undefined,
          marked_review: existing?.marked_review || false,
          time_spent_sec: (existing?.time_spent_sec || 0) + 1,
        },
      };
      if (typeof window !== 'undefined' && examId) {
        try {
          localStorage.setItem(getExamStorageKey('prepunite_active_responses', examId, userStorageKey), JSON.stringify(updated));
        } catch {}
      }
      return updated;
    });
  };

  const handleUpdateEssay = (essayText: string, wordCount: number) => {
    if (!currentQuestionId) return;
    setResponses(prev => {
      const existing = prev[currentQuestionId];
      const updated: Record<string, StudentExamResponse> = {
        ...prev,
        [currentQuestionId]: {
          selected_option: existing?.selected_option ?? null,
          essay_text: essayText,
          word_count: wordCount,
          marked_review: existing?.marked_review || false,
          time_spent_sec: (existing?.time_spent_sec || 0) + 1,
        },
      };
      if (typeof window !== 'undefined' && examId) {
        try {
          localStorage.setItem(getExamStorageKey('prepunite_active_responses', examId, userStorageKey), JSON.stringify(updated));
        } catch {}
      }
      return updated;
    });
  };

  const handleClearResponse = () => {
    if (!currentQuestionId) return;
    setResponses(prev => {
      const updated = {
        ...prev,
        [currentQuestionId]: {
          selected_option: null,
          code_solution: '',
          essay_text: '',
          word_count: 0,
          test_cases_passed: 0,
          verdictToken: undefined,
          marked_review: prev[currentQuestionId]?.marked_review || false,
          time_spent_sec: prev[currentQuestionId]?.time_spent_sec || 0,
        },
      };
      if (typeof window !== 'undefined' && examId) {
        try {
          localStorage.setItem(getExamStorageKey('prepunite_active_responses', examId, userStorageKey), JSON.stringify(updated));
        } catch {}
      }
      return updated;
    });
  };

  const isQuestionAnswered = (r?: StudentExamResponse) => {
    if (!r) return false;
    if (r.selected_option !== null && r.selected_option !== undefined && (r.selected_option as unknown) !== '') return true;
    if (r.essay_text && r.essay_text.trim().length > 0) return true;
    if (Number(r.test_cases_passed) > 0) return true;
    if (r.code_solution && !isTemplateOrEmptyCode(r.code_solution, r.code_language)) return true;
    return false;
  };

  const handleToggleReview = () => {
    if (!currentQuestionId) return;
    setResponses(prev => {
      // Spread ALL existing fields first so coding state (code_solution, code_language,
      // test_cases_passed, total_test_cases) is never silently dropped.
      const existing = prev[currentQuestionId];
      const fallback: StudentExamResponse = existing || {
        selected_option: null,
        time_spent_sec: 0,
        marked_review: false,
      };
      const updated: Record<string, StudentExamResponse> = {
        ...prev,
        [currentQuestionId]: {
          ...fallback,
          marked_review: !existing?.marked_review,
        },
      };
      if (typeof window !== 'undefined' && examId) {
        try {
          localStorage.setItem(getExamStorageKey('prepunite_active_responses', examId, userStorageKey), JSON.stringify(updated));
        } catch {}
      }
      return updated;
    });
  };

  // ==========================================
  // VIEW 1: INSTRUCTIONS SCREEN
  // ==========================================
  if (testPhase === 'INSTRUCTIONS') {
    if (examLoading) {
      return <LoadingScreen fullScreen size="md" />;
    }

    if (!user) {
      const redirectUrl = typeof window !== 'undefined'
        ? `${window.location.pathname}${window.location.search}`
        : `/exam/${examId}`;

      return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0f1013] flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-white dark:bg-[#18191c] rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-800 shadow-xl text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-[#FD4A32]/10 text-[#FD4A32] flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 border border-blue-300 dark:border-blue-800 text-blue-800 dark:text-blue-300 text-[11px] font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                Assessment Authentication Required
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                Sign In to Access Assessment
              </h2>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mx-auto">
                This mock examination requires authentication. Please sign in with your registered college email or create an account to start your test.
              </p>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => navigate(`/login?redirect=${encodeURIComponent(redirectUrl)}`)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FD4A32] hover:bg-[#e03f29] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                Sign In to Continue
              </button>
              <button
                onClick={() => navigate(`/register?redirect=${encodeURIComponent(redirectUrl)}`)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (!exam) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
          <h2 className="text-xl font-bold">Exam Not Found</h2>
          <p className="text-xs text-gray-500 mt-1">Please check the link provided by your college TPO.</p>
        </div>
      );
    }

    // 🛡️ Candidate Private Practice Guard: Restrict student practice exams strictly to the creator
    if (isStudentPracticeExam && !isCreatorOfPracticeExam && !isSuperAdmin && exam) {
      return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0f1013] flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-white dark:bg-[#18191c] rounded-3xl p-6 sm:p-8 border border-amber-200 dark:border-amber-900/50 shadow-xl text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                <Lock className="w-3.5 h-3.5" />
                Private Practice Session
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                Personal Practice Exam Locked
              </h2>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mx-auto">
                This mock assessment (<strong>{exam.title}</strong>) was generated privately by another candidate for their personal practice. Individual student practice sessions are strictly exclusive to their creator and cannot be shared.
              </p>
              <div className="p-3 bg-gray-50 dark:bg-[#202226] rounded-xl text-[11px] text-gray-500 dark:text-gray-400 text-left space-y-1">
                <div>Logged in as: <strong className="text-gray-800 dark:text-gray-200">{user?.email}</strong></div>
                <div>Session Privacy: <span className="text-amber-600 dark:text-amber-400 font-bold">Strictly Creator Only</span></div>
                <div className="text-[10px] text-gray-400 dark:text-gray-500 pt-1 border-t border-gray-200 dark:border-gray-800">
                  You can generate your own custom blueprint assessment or take open national challenges from your dashboard.
                </div>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => navigate('/student/exams')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#FD4A32] hover:bg-[#e03f29] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                Go to My Assessments
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 🛡️ Candidate Institutional Enrollment Guard: Restrict access to students of this college
    if (!isAuthorizedCandidate && isCollegeTpoExam && exam) {
      const institutionName = examCollege?.name || exam.college_id;
      return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0f1013] flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-white dark:bg-[#18191c] rounded-3xl p-6 sm:p-8 border border-rose-200 dark:border-rose-900/50 shadow-xl text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300 text-[11px] font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                Institutional Drive Restricted
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                Access Restricted to {institutionName}
              </h2>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mx-auto">
                This mock placement assessment (<strong>{exam.title}</strong>) was commissioned exclusively for verified students enrolled under <strong>{institutionName}</strong>.
              </p>
              <div className="p-3 bg-gray-50 dark:bg-[#202226] rounded-xl text-[11px] text-gray-500 dark:text-gray-400 text-left space-y-1">
                <div>Account: <strong className="text-gray-800 dark:text-gray-200">{user?.email}</strong></div>
                <div>Campus Status: <span className="text-rose-600 dark:text-rose-400 font-bold">Not enrolled in {institutionName}</span></div>
                <div className="text-[10px] text-gray-400 dark:text-gray-500 pt-1 border-t border-gray-200 dark:border-gray-800">
                  If you are a student of this campus, please ask your College TPO to add your email to the placement roster.
                </div>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#FD4A32] hover:bg-[#e03f29] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                Return to Dashboard
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Contact Support
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 🛡️ Cohort Batch Exclusivity Guard
    if (!isAdminOrTpo && !isBatchEligible && exam) {
      const allowedBatches = exam.target_batches?.join(', ') || 'Restricted Batches';
      const studentBatch = candidateStudentRecord?.batch_name || 'Unassigned';
      return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0f1013] flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-white dark:bg-[#18191c] rounded-3xl p-6 sm:p-8 border border-purple-200 dark:border-purple-900/50 shadow-xl text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mx-auto">
              <Layers className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-800 text-purple-800 dark:text-purple-300 text-[11px] font-bold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5" />
                Cohort Exclusive Assessment
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                Reserved for {allowedBatches}
              </h2>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mx-auto">
                This mock placement assessment (<strong>{exam.title}</strong>) is scheduled exclusively for candidates assigned to the <strong>{allowedBatches}</strong> cohort.
              </p>
              <div className="p-3 bg-gray-50 dark:bg-[#202226] rounded-xl text-[11px] text-gray-500 dark:text-gray-400 text-left space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-gray-400">Your Account:</span>
                  <strong className="text-gray-800 dark:text-gray-200">{user?.email}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Your Enrolled Batch:</span>
                  <strong className="text-purple-600 dark:text-purple-400">{studentBatch}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Allowed Cohorts:</span>
                  <strong className="text-gray-800 dark:text-gray-200">{allowedBatches}</strong>
                </div>
                <div className="text-[10px] text-gray-400 dark:text-gray-500 pt-1 border-t border-gray-200 dark:border-gray-800">
                  If you believe you should be in this batch, please contact your College TPO to update your cohort assignment.
                </div>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#FD4A32] hover:bg-[#e03f29] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                Return to Dashboard
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Contact Placement Cell
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 🛡️ Academic Stream / Branch Guard
    if (!isAdminOrTpo && !isDeptEligible && exam) {
      const allowedDepts = exam.target_departments?.join(', ') || 'Specific Branches';
      const studentDept = candidateStudentRecord?.department || 'Unassigned';
      return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0f1013] flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-white dark:bg-[#18191c] rounded-3xl p-6 sm:p-8 border border-amber-200 dark:border-amber-900/50 shadow-xl text-center space-y-5">
            <div className="w-16 h-16 rounded-3xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
              <BookOpen className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                Stream / Branch Restricted
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                Restricted to {allowedDepts}
              </h2>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed max-w-md mx-auto">
                This mock assessment (<strong>{exam.title}</strong>) is targeted exclusively for candidates enrolled in the <strong>{allowedDepts}</strong> stream(s).
              </p>
              <div className="p-3 bg-gray-50 dark:bg-[#202226] rounded-xl text-[11px] text-gray-500 dark:text-gray-400 text-left space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-gray-400">Your Account:</span>
                  <strong className="text-gray-800 dark:text-gray-200">{user?.email}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Your Department:</span>
                  <strong className="text-amber-600 dark:text-amber-400">{studentDept}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Eligible Streams:</span>
                  <strong className="text-gray-800 dark:text-gray-200">{allowedDepts}</strong>
                </div>
                <div className="text-[10px] text-gray-400 dark:text-gray-500 pt-1 border-t border-gray-200 dark:border-gray-800">
                  If your registered branch is incorrect, please request your Placement Cell to update your profile.
                </div>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#FD4A32] hover:bg-[#e03f29] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                Return to Dashboard
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Contact Placement Cell
              </button>
            </div>
          </div>
        </div>
      );
    }

    const totalQuestions = (sections || []).reduce((acc, s) => acc + (s.serve_count || s.question_count || s.question_ids?.length || 0), 0);

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0f1012] p-4 sm:p-8 flex items-center justify-center animate-fadeIn">
        <div className="bg-white dark:bg-[#151618] border border-gray-200 dark:border-[#25262a] max-w-2xl w-full rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          
          <div className="space-y-2 text-center">
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#FD4A32]/10 text-[#FD4A32]">
                {exam.target_company} Placement Assessment
              </span>
              {isPublicAdminExam && (
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  🌐 Open National Challenge
                </span>
              )}
            </div>
            <h1 className="text-2xl font-black text-gray-900 dark:text-white">
              {exam.title}
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Candidate: <strong>{user?.name || user?.email}</strong> • Campus: <strong>{isPublicAdminExam ? 'PrepUnite Open Challenge (Nationwide)' : (examCollege?.name || 'General')}</strong>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 dark:bg-[#1e1f23] rounded-2xl text-center border border-gray-200 dark:border-[#2e3035]">
            <div>
              <div className="text-[11px] font-semibold text-gray-500 uppercase">Duration</div>
              <div className="text-lg font-black text-gray-900 dark:text-white mt-0.5">{effectiveExamMinutes} Mins</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-gray-500 uppercase">Total Questions</div>
              <div className="text-lg font-black text-gray-900 dark:text-white mt-0.5">{totalQuestions}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-gray-500 uppercase">Passing Cutoff</div>
              <div className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-0.5">{exam.passing_percentage}%</div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-sm text-gray-900 dark:text-white">Assessment Guidelines</h3>
            <div className="p-4 rounded-xl bg-orange-50/60 dark:bg-[#FD4A32]/5 border border-orange-200/60 dark:border-[#FD4A32]/20 space-y-2 text-xs text-gray-700 dark:text-gray-300">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FD4A32] shrink-0 mt-0.5" />
                <span>Questions are pooled from company memory papers. Each question has single choice options.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FD4A32] shrink-0 mt-0.5" />
                <span>Your responses are auto-saved in real-time. If connection drops, progress is safely retained.</span>
              </div>
              {exam.enable_tab_switch_detection && (
                <div className="flex items-start gap-2 text-rose-700 dark:text-rose-400 font-medium">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    <strong>Anti-Cheat & Anti-Tamper Enabled:</strong> Right-click inspect element, Developer Tools (F12), keyboard shortcuts, and tab switching are strictly blocked. Timers are cryptographically synchronized to server wall-clock time. Maximum {exam.max_tab_switches_allowed} violations before automatic malpractice termination!
                  </span>
                </div>
              )}
            </div>
          </div>

          {existingAttempt?.status === 'IN_PROGRESS' && (
            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 rounded-xl text-xs text-amber-800 dark:text-amber-300 flex items-center justify-between">
              <span>You have a saved test session in progress.</span>
              <span className="font-mono font-bold">{formatTime(timeRemainingSeconds)} remaining</span>
            </div>
          )}

          {existingAttempt && isAttemptCompleted(existingAttempt) ? (
            <div className="space-y-3">
              <div className={`p-4 border rounded-2xl text-xs space-y-1 text-left ${
                existingAttempt.status === 'TERMINATED_MALPRACTICE'
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-300'
              }`}>
                <div className="font-bold flex items-center gap-1.5 text-sm">
                  {existingAttempt.status === 'TERMINATED_MALPRACTICE' ? (
                    <>
                      <ShieldAlert className="w-4 h-4 text-rose-600" />
                      Assessment Terminated (Proctor Disqualification)
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Assessment Completed & Submitted
                    </>
                  )}
                </div>
                <p>
                  {existingAttempt.status === 'TERMINATED_MALPRACTICE'
                    ? 'This assessment was terminated due to exceeding allowed window/tab switches. Re-attempts are strictly disabled.'
                    : 'You have already completed and submitted this mock exam. Under campus placement drive regulations, re-attempts are strictly disabled.'}
                </p>
              </div>
              <button
                onClick={() => setTestPhase('SUBMITTED')}
                className="w-full py-3.5 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-black font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>{existingAttempt.status === 'TERMINATED_MALPRACTICE' ? 'View Disqualification Details & Marks →' : 'View My Marks & Scorecard →'}</span>
              </button>
            </div>
          ) : getExamTimingStatus(exam) === 'CONCLUDED' ? (
            <div className="space-y-3">
              <div className="p-4 bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs text-slate-800 dark:text-slate-200 space-y-1 text-left">
                <div className="font-bold flex items-center gap-1.5 text-sm text-slate-900 dark:text-white">
                  <Clock className="w-4 h-4 text-slate-500" />
                  Assessment Window Concluded
                </div>
                <p>
                  The scheduled testing window for this mock exam has ended ({exam.end_time ? new Date(exam.end_time).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Closed'}). New attempts are no longer accepted.
                </p>
              </div>
              <Link
                to="/student/exams"
                className="w-full py-3.5 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-black font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>← Return to Placement Mock Drives</span>
              </Link>
            </div>
          ) : getExamTimingStatus(exam) === 'UPCOMING' ? (
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/50 rounded-2xl text-xs text-blue-800 dark:text-blue-300 space-y-1 text-left">
                <div className="font-bold flex items-center gap-1.5 text-sm text-blue-900 dark:text-white">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  Assessment Scheduled
                </div>
                <p>
                  This mock exam is scheduled to open on {exam.start_time ? new Date(exam.start_time).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'soon'}. Please return when the assessment window opens.
                </p>
              </div>
              <Link
                to="/student/exams"
                className="w-full py-3.5 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-black font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>← Return to Mock Exams</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {exam?.enable_passcode_lock && existingAttempt?.status !== 'IN_PROGRESS' && (
                <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-left space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                      <KeyRound className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-indigo-950 dark:text-indigo-200 uppercase tracking-wide">
                        Physical Lab Invigilator Code Required
                      </div>
                      <div className="text-[11px] text-indigo-700/80 dark:text-indigo-300/80">
                        Enter the secret access PIN announced by your lab faculty or invigilator to unlock this terminal.
                      </div>
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      data-exam-authorized-editor="true"
                      maxLength={8}
                      value={enteredPasscode}
                      onChange={e => {
                        setEnteredPasscode(e.target.value.toUpperCase());
                        if (passcodeError) setPasscodeError(null);
                      }}
                      onKeyDown={e => {
                        if (e.key === 'Enter') handleStartExam();
                      }}
                      placeholder="ENTER PIN"
                      className="w-full px-4 py-2.5 rounded-xl border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-[#151618] text-center font-mono font-black text-xl tracking-widest text-indigo-600 dark:text-indigo-400 uppercase placeholder:text-gray-400 placeholder:text-sm placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs"
                    />
                  </div>

                  {passcodeError && (
                    <p className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5 animate-fadeIn">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      {passcodeError}
                    </p>
                  )}
                </div>
              )}

              <button
                onClick={() => handleStartExam()}
                disabled={questionsLoading}
                className="w-full py-3.5 rounded-2xl bg-[#FD4A32] hover:bg-[#e03f29] text-white font-bold text-sm uppercase tracking-wider transition-all shadow-lg shadow-[#FD4A32]/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                {questionsLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Preparing Question Palette...
                  </>
                ) : existingAttempt?.status === 'IN_PROGRESS' ? (
                  <>
                    <Clock className="w-4 h-4" />
                    Resume In-Progress Exam ({formatTime(timeRemainingSeconds)})
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-4 h-4" />
                    I Understand — Start Fullscreen Exam
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: ACTIVE TEST ENVIRONMENT
  // ==========================================
  if (testPhase === 'IN_PROGRESS') {
    const isLastSection = currentSectionIndex === (sections.length || 1) - 1;
    const isLastQuestionInSection = currentQuestionIndex === currentSectionQIds.length - 1;
    const isEssayProblem = Boolean(
      currentQuestion?.isEssayPrompt ||
      currentSection?.section_type === 'ESSAY' ||
      currentSection?.category === 'essay' ||
      currentSection?.category === 'written-communication' ||
      String(currentQuestion?.id || '').startsWith('essay-')
    );
    const isCodingProblem = Boolean(
      !isEssayProblem &&
      (currentQuestion?.isCodingProblem ||
        currentQuestion?.isSqlProblem ||
        currentSection?.section_type === 'CODING' ||
        currentSection?.section_type === 'SQL' ||
        currentSection?.category === 'coding' ||
        currentSection?.category === 'sql' ||
        (currentQuestion?.test_cases && currentQuestion.test_cases.length > 0))
    );

    const totalAnsweredCount = Object.values(responses).filter(isQuestionAnswered).length;
    const allExamQIds = sections.flatMap((sec, idx) => sectionAssignedMap[idx] || sec.question_ids || []);
    const requiresFullscreenGate = Boolean(
      exam?.enable_fullscreen_lock && !isAdminOrTpo && !isFullscreenActive
    );
    const activeCurtainReason = extensionViolationReason || privacyCurtainReason;
    const isScreenShielded = Boolean(
      !isAdminOrTpo && (requiresFullscreenGate || activeCurtainReason)
    );

    return (
      <div
        id="prepunite-exam-root"
        className="fixed inset-0 z-40 bg-gray-100 dark:bg-[#0f1012] text-gray-900 dark:text-white flex flex-col select-none overflow-hidden"
      >
        {/* Anti-Cheat Violation Warning Modal */}
        {showWarningModal && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
            <div className="bg-white dark:bg-[#1a1b1e] border-2 border-rose-500 rounded-2xl p-6 max-w-md w-full text-center space-y-4 shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-600 flex items-center justify-center mx-auto animate-bounce">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-rose-600 dark:text-rose-400 uppercase tracking-wide">
                PROCTOR ALERT: SECURITY VIOLATION
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                {warningMessage || 'An unauthorized action was detected. This incident has been logged.'}
              </p>
              <div className="p-3 bg-rose-50 dark:bg-rose-950/40 rounded-xl text-xs font-bold text-rose-700 dark:text-rose-300">
                Violation {tabSwitchCount} of {exam?.max_tab_switches_allowed ?? 3}.<br />
                Remaining allowed warnings: {Math.max(0, (exam?.max_tab_switches_allowed ?? 3) - tabSwitchCount)}.
              </div>
              <button
                onClick={async () => {
                  if (exam?.enable_fullscreen_lock && !isAdminOrTpo && !document.fullscreenElement) {
                    const restored = await requestExamFullscreen();
                    if (!restored) {
                      toast.error('Please allow fullscreen permission to continue your proctored exam.');
                    }
                  }
                  setExtensionViolationReason(null);
                  setShowWarningModal(false);
                }}
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                {exam?.enable_fullscreen_lock && !isAdminOrTpo && !isFullscreenActive
                  ? 'Re-Enter Fullscreen & Return to Exam'
                  : 'Return to Exam Immediately'}
              </button>
            </div>
          </div>
        )}

        {/* Mandatory Fullscreen Gate (blocks content if user exited via Esc or refreshed) */}
        {requiresFullscreenGate && !showWarningModal && (
          <div className="fixed inset-0 z-[65] flex items-center justify-center p-4 bg-[#0b0c0e]/95 backdrop-blur-xl animate-fadeIn">
            <div className="bg-white dark:bg-[#1a1b1e] border-2 border-[#FD4A32] rounded-2xl p-6 sm:p-8 max-w-md w-full text-center space-y-4 shadow-2xl">
              <div className="w-14 h-14 rounded-2xl bg-[#FD4A32]/10 text-[#FD4A32] flex items-center justify-center mx-auto">
                <Maximize2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-black text-gray-900 dark:text-white uppercase tracking-wide">
                Fullscreen Mode Required
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                Exam questions are hidden until fullscreen proctoring mode is active. Browser toolbars and extension bars must remain concealed throughout the assessment.
              </p>
              <button
                type="button"
                onClick={async () => {
                  const ok = await requestExamFullscreen();
                  if (!ok) {
                    toast.error('Browser blocked fullscreen request. Click the button again or allow fullscreen permissions.');
                  }
                }}
                className="w-full py-3 rounded-xl bg-[#FD4A32] hover:bg-[#e03f29] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#FD4A32]/25 cursor-pointer flex items-center justify-center gap-2"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Re-Enter Fullscreen Mode</span>
              </button>
            </div>
          </div>
        )}

        {/* Instant Privacy Curtain (blanks screen on popup/extension/focus theft or AI DOM injection) */}
        {!requiresFullscreenGate && !showWarningModal && !isAdminOrTpo && activeCurtainReason && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0b0c0e]/95 backdrop-blur-xl animate-fadeIn">
            <div className="bg-white dark:bg-[#1a1b1e] border border-amber-500/60 rounded-2xl p-6 sm:p-8 max-w-md w-full text-center space-y-4 shadow-2xl">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="text-base font-black text-gray-900 dark:text-white uppercase tracking-wide">
                Exam Screen Protected
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                {activeCurtainReason}
              </p>
              <p className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
                Questions are masked while focus is outside the exam or an unauthorized overlay is active.
              </p>
              <button
                type="button"
                onClick={() => {
                  if (extensionViolationReason) {
                    try {
                      document.querySelectorAll(EXAM_AI_SCANNER_SELECTOR).forEach(node => {
                        const verdict = classifyForeignElement(node);
                        if (verdict.isForeign) neutralizeForeignElement(node, verdict.isAiTool);
                      });
                    } catch {}
                    setExtensionViolationReason(null);
                  }
                  if (typeof document !== 'undefined' && document.hasFocus?.() && !document.hidden) {
                    setPrivacyCurtainReason(null);
                  } else {
                    window.focus?.();
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer"
              >
                Resume Focus &amp; Verify Screen
              </button>
            </div>
          </div>
        )}

        {/* Submit Confirmation Modal */}
        {showSubmitConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white dark:bg-[#1a1b1e] border border-gray-200 dark:border-[#2e3035] rounded-2xl p-6 max-w-md w-full text-center space-y-4 shadow-2xl">
              <h3 className="text-lg font-black text-gray-900 dark:text-white">
                Submit Assessment?
              </h3>
              <div className="p-4 bg-gray-50 dark:bg-[#202225] rounded-xl text-xs space-y-1.5 text-left">
                <div className="flex justify-between">
                  <span>Total Questions:</span>
                  <strong>{allExamQIds.length}</strong>
                </div>
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Questions Answered:</span>
                  <strong>{totalAnsweredCount}</strong>
                </div>
                <div className="flex justify-between text-rose-500 font-bold">
                  <span>Unanswered Questions:</span>
                  <strong>{allExamQIds.length - totalAnsweredCount}</strong>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Once submitted, you cannot change your answers. Are you sure you want to finish?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowSubmitConfirm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-300 dark:border-[#383a40] text-xs font-bold text-gray-700 dark:text-gray-300 cursor-pointer"
                >
                  Back to Test
                </button>
                <button
                  onClick={() => handleFinalSubmit('SUBMITTED')}
                  disabled={isSubmitting || isCodeExecuting}
                  className="flex-1 py-2.5 rounded-xl bg-[#FD4A32] hover:bg-[#e03f29] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  {isCodeExecuting ? 'Waiting for Tests...' : isSubmitting ? 'Grading...' : 'Yes, Submit'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Protected Inner Exam Content: hidden via visibility:hidden while Curtain/Fullscreen Gate is active */}
        <div
          id="prepunite-exam-content"
          className={`flex-1 flex flex-col min-h-0 overflow-hidden ${isScreenShielded ? 'invisible pointer-events-none select-none' : ''}`}
        >
        {/* 🛡️ Pillar 4: Offline Network Drop Shield Banners */}
        {!isOnline && (
          <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-bold flex items-center justify-between shadow-md shrink-0 z-30 animate-pulse">
            <div className="flex items-center gap-2">
              <WifiOff className="w-4 h-4 shrink-0 text-slate-950" />
              <span>
                <strong>Offline Protection Shield Active:</strong> Internet connection lost. Keep solving! All answers and time are preserved locally and will auto-sync upon reconnection. Do not refresh.
              </span>
            </div>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-black/15 text-[10px] font-black uppercase tracking-wider">
              Local Cache Protected
            </span>
          </div>
        )}

        {justReconnected && (
          <div className="bg-emerald-600 text-white px-4 py-1.5 text-xs font-bold flex items-center justify-between shadow-md shrink-0 z-30 animate-fadeIn">
            <div className="flex items-center gap-2">
              <Wifi className="w-4 h-4 shrink-0" />
              <span>
                <strong>Connection Restored:</strong> Online connectivity resumed. All responses and timer synchronized with server.
              </span>
            </div>
            <CheckCircle2 className="w-4 h-4" />
          </div>
        )}

        {/* Top Sticky Test Bar */}
        <div className="sticky top-0 z-20 bg-white dark:bg-[#151618] border-b border-gray-200 dark:border-[#25262a] px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between shadow-sm gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            {/* Toggle Left Question Palette Button */}
            <button
              type="button"
              onClick={() => setIsPaletteOpen(prev => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                isPaletteOpen
                  ? 'bg-gray-100 dark:bg-[#202225] border-gray-300 dark:border-[#383a40] text-gray-900 dark:text-white'
                  : 'bg-[#FD4A32]/10 border-[#FD4A32]/30 text-[#FD4A32] hover:bg-[#FD4A32]/20'
              }`}
              title={isPaletteOpen ? 'Collapse Left Question Palette' : 'Show Left Question Palette'}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="text-[11px]">{isPaletteOpen ? 'Hide Grid' : 'Question Grid'}</span>
            </button>

            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FD4A32]">
                {exam?.target_company}
              </span>
              <h2 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white truncate max-w-[140px] sm:max-w-[220px]">
                {exam?.title}
              </h2>
            </div>
          </div>

          {/* Responsive Section Selector Tabs (visible on mobile and desktop) */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-[48vw] sm:max-w-md md:max-w-xl py-1 no-scrollbar">
            {sections.map((sec, idx) => {
              const secQIds = sectionAssignedMap[idx] || sec.question_ids || [];
              const secAnswered = secQIds.filter(
                qId => isQuestionAnswered(responses[qId])
              ).length;
              const isCurrent = currentSectionIndex === idx;
              const isPastSectionLocked = isSectionalLockActive && idx < currentSectionIndex;
              const isFutureSectionLocked = isSectionalLockActive && idx > currentSectionIndex;

              return (
                <button
                  key={sec.id || idx}
                  disabled={isPastSectionLocked || isFutureSectionLocked}
                  onClick={() => {
                    if (isPastSectionLocked) {
                      toast.warning('This section has concluded and cannot be reopened.');
                      return;
                    }
                    if (isFutureSectionLocked) {
                      toast.info('Please complete your current section before proceeding.');
                      return;
                    }
                    setCurrentSectionIndex(idx);
                    setCurrentQuestionIndex(0);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    isCurrent
                      ? 'bg-[#FD4A32] text-white shadow-sm'
                      : isPastSectionLocked
                      ? 'bg-gray-100/60 dark:bg-[#1a1b1d] text-gray-400 dark:text-gray-600 cursor-not-allowed opacity-60'
                      : 'bg-gray-100 dark:bg-[#202225] text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-[#282a2e]'
                  }`}
                  title={
                    isPastSectionLocked
                      ? 'Section time expired (Locked)'
                      : isFutureSectionLocked
                      ? 'Future section (Locked until reached)'
                      : sec.name
                  }
                >
                  {isPastSectionLocked && <Lock className="w-3 h-3 text-gray-400 shrink-0" />}
                  <span className="truncate max-w-[110px] sm:max-w-[150px]">{getSanitizedSectionName(sec)}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                      isCurrent
                        ? 'bg-white/25 text-white'
                        : 'bg-gray-200 dark:bg-[#2b2d31] text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {secAnswered}/{secQIds.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Timer & Finish Button */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Live Autosave Indicator / Offline Shield Badge */}
            {!isOnline ? (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 text-[10px] font-bold animate-pulse">
                <WifiOff className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                <span>Offline Protected</span>
              </div>
            ) : (
              <div className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Autosaved</span>
              </div>
            )}

            {/* Section Timer (when sectional lock is active) */}
            {isSectionalLockActive && (
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-black tracking-wider ${
                  currentSectionRemainingSec < 120
                    ? 'bg-rose-500/20 text-rose-600 dark:text-rose-400 animate-pulse'
                    : 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20'
                }`}
                title="Active Section Time Remaining"
              >
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>Sec: {formatTime(currentSectionRemainingSec)}</span>
              </div>
            )}

            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-black tracking-wider ${
                timeRemainingSeconds < 300
                  ? 'bg-rose-500/20 text-rose-600 dark:text-rose-400 animate-pulse'
                  : 'bg-gray-100 dark:bg-[#202225] text-gray-800 dark:text-gray-200'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {formatTime(timeRemainingSeconds)}
            </div>

            <button
              onClick={() => {
                if (isCodeExecuting) {
                  toast.warning('Code execution is currently in progress. Please wait for test results before submitting.');
                  return;
                }
                setShowSubmitConfirm(true);
              }}
              disabled={isSubmitting || isCodeExecuting}
              className="inline-flex items-center2 gap-1.5 px-4 py-1.5 rounded-xl bg-[#121417] dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-wider hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm cursor-pointer"
            >
              {isCodeExecuting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Testing...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  Submit
                </>
              )}
            </button>
          </div>
        </div>

        {/* Test Body: Question Palette (Left) + Main Question Card Area (Right) */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative min-h-0">
          
          {/* 1. Left Column: Question Status Palette & Question Numbers Grid */}
          {isPaletteOpen && (
            <div className="w-full md:w-80 shrink-0 bg-white dark:bg-[#151618] border-b md:border-b-0 md:border-r border-gray-200 dark:border-[#25262a] p-4 sm:p-5 flex flex-col gap-4 overflow-y-auto z-10">
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                    <LayoutGrid className="w-4 h-4 text-[#FD4A32]" />
                    Question Palette
                  </h4>
                  <p className="text-[11px] text-[#FD4A32] font-bold mt-0.5 truncate max-w-[200px]">
                    {getSanitizedSectionName(currentSection)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPaletteOpen(false)}
                  className="hidden md:flex p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-[#202225] transition-colors cursor-pointer"
                  title="Collapse Palette (Gain Full Screen for Question)"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              {/* Interactive Section Switcher within Palette */}
              {sections.length > 1 && (
                <div className="space-y-1.5 pb-3 border-b border-gray-100 dark:border-[#25262a]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Switch Section
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {sections.map((sec, idx) => {
                      const secQIds = sectionAssignedMap[idx] || sec.question_ids || [];
                      const secAns = secQIds.filter(
                        qId => isQuestionAnswered(responses[qId])
                      ).length;
                      const isCur = currentSectionIndex === idx;
                      return (
                        <button
                          key={sec.id || idx}
                          onClick={() => {
                            setCurrentSectionIndex(idx);
                            setCurrentQuestionIndex(0);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                            isCur
                              ? 'bg-[#FD4A32] text-white shadow-sm'
                              : 'bg-gray-50 dark:bg-[#1c1e22] text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#25272c]'
                          }`}
                        >
                          <span className="truncate mr-2">{getSanitizedSectionName(sec)}</span>
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold shrink-0 ${
                              isCur
                                ? 'bg-white/25 text-white'
                                : 'bg-gray-200 dark:bg-[#2d3035] text-gray-600 dark:text-gray-300'
                            }`}
                          >
                            {secAns}/{secQIds.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Status Summary Counts */}
              {(() => {
                const secAns = currentSectionQIds.filter(
                  qId => isQuestionAnswered(responses[qId])
                ).length;
                const secMarked = currentSectionQIds.filter(
                  qId => responses[qId]?.marked_review
                ).length;
                const secNotAnswered = currentSectionQIds.filter(
                  qId => (visitedQuestionIds.has(qId) || responses[qId] !== undefined) && !isQuestionAnswered(responses[qId]) && !responses[qId]?.marked_review
                ).length;
                const secNotVisited = currentSectionQIds.filter(
                  qId => !visitedQuestionIds.has(qId) && responses[qId] === undefined
                ).length;

                return (
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-[#1c1d20] p-3 rounded-xl border border-gray-200 dark:border-[#2b2d31]">
                    <div className="flex items-center justify-between gap-1">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-emerald-500 shrink-0" />
                        <span>Answered</span>
                      </span>
                      <strong className="font-mono text-emerald-600 dark:text-emerald-400">{secAns}</strong>
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-purple-600 shrink-0" />
                        <span>Marked</span>
                      </span>
                      <strong className="font-mono text-purple-600 dark:text-purple-400">{secMarked}</strong>
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-orange-500 shrink-0" />
                        <span>Unanswered</span>
                      </span>
                      <strong className="font-mono text-orange-600 dark:text-orange-400">{secNotAnswered}</strong>
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded bg-gray-200 dark:bg-[#34373d] shrink-0" />
                        <span>Not Visited</span>
                      </span>
                      <strong className="font-mono text-gray-500 dark:text-gray-400">{secNotVisited}</strong>
                    </div>
                  </div>
                );
              })()}

              {/* Question Numbers Grid (1 to N) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-gray-500">
                  <span>Questions ({currentSectionQIds.length})</span>
                  {currentSectionQIds.length > 0 ? (
                    <span className="font-mono text-[#FD4A32]">Q {currentQuestionIndex + 1} Active</span>
                  ) : (
                    <span className="font-mono text-gray-400">Empty Section</span>
                  )}
                </div>
                <div className="grid grid-cols-5 gap-2 overflow-y-auto max-h-72 sm:max-h-80 p-1 pr-1.5">
                  {currentSectionQIds.map((qId, idx) => {
                    const resp = responses[qId];
                    const isCurrent = idx === currentQuestionIndex;
                    const isAnswered = isQuestionAnswered(resp);
                    const isMarked = Boolean(resp && resp.marked_review);
                    const isVisited = visitedQuestionIds.has(qId) || resp !== undefined;
                    const qData = questionsMap[qId];
                    const isPassageQ = Boolean(qData?.passage || qData?.contextData || qData?.passageTitle);

                    let colorClasses = 'bg-gray-100 dark:bg-[#202225] text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-[#2e3035]';
                    if (isMarked) {
                      colorClasses = 'bg-purple-600 text-white font-bold shadow-xs';
                    } else if (isAnswered) {
                      colorClasses = 'bg-emerald-500 text-white font-bold shadow-xs';
                    } else if (isVisited) {
                      colorClasses = 'bg-orange-500 text-white font-bold shadow-xs';
                    }

                    return (
                      <button
                        key={qId}
                        onClick={() => setCurrentQuestionIndex(idx)}
                        className={`h-9 rounded-lg font-bold text-xs transition-all relative flex items-center justify-center cursor-pointer ${colorClasses} ${
                          isCurrent ? 'ring-2 ring-[#FD4A32] scale-105 shadow-md z-10' : 'hover:opacity-90'
                        }`}
                        title={
                          isMarked && isAnswered
                            ? `Question ${idx + 1} (Answered & Marked for Review)`
                            : isMarked
                            ? `Question ${idx + 1} (Marked for Review)`
                            : isAnswered
                            ? `Question ${idx + 1} (Answered)`
                            : isVisited
                            ? `Question ${idx + 1} (Visited, Unanswered)`
                            : `Question ${idx + 1} (Not Visited)`
                        }
                      >
                        {idx + 1}
                        {isMarked && isAnswered && (
                          <span
                            className="absolute top-1 left-1 w-2 h-2 rounded-full bg-emerald-400 border border-purple-800"
                            title="Answered & Marked for Review"
                          />
                        )}
                        {isPassageQ && (
                          <span
                            className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-blue-500"
                            title="Passage Question"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* Collapsed Palette Quick Expand Handle (Desktop) */}
          {!isPaletteOpen && (
            <div className="hidden md:flex flex-col items-center py-4 px-1.5 border-r border-gray-200 dark:border-[#25262a] bg-white dark:bg-[#151618] shrink-0">
              <button
                type="button"
                onClick={() => setIsPaletteOpen(true)}
                className="p-2 rounded-xl bg-gray-100 dark:bg-[#202225] hover:bg-[#FD4A32] hover:text-white text-gray-700 dark:text-gray-300 transition-all cursor-pointer shadow-xs"
                title="Expand Question Palette"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="[writing-mode:vertical-rl] text-[10px] font-bold uppercase tracking-wider text-gray-400 mt-4 rotate-180">
                Question Palette
              </span>
            </div>
          )}

          {/* 2. Right Area: Main Question Examination Area */}
          <div
            className={`flex-1 min-w-0 min-h-0 ${
              isCodingProblem || isEssayProblem
                ? 'h-full flex flex-col overflow-hidden p-2 sm:p-3'
                : 'p-4 sm:p-6 overflow-y-auto space-y-6'
            }`}
          >
            
            {/* Section Banner on Mobile (only for MCQ questions to conserve vertical space) */}
            {!isCodingProblem && !isEssayProblem && (
              <div className="md:hidden flex items-center justify-between bg-white dark:bg-[#151618] p-3 rounded-xl border border-gray-200 dark:border-[#25262a] text-xs">
                <span className="font-bold text-[#FD4A32]">{getSanitizedSectionName(currentSection)}</span>
                <span className="text-gray-400">
                  Q {currentQuestionIndex + 1} of {currentSectionQIds.length}
                </span>
              </div>
            )}

            {currentQuestion ? (
              isEssayProblem ? (
                <MockExamEssayWorkspace
                  question={currentQuestion}
                  sectionName={getSanitizedSectionName(currentSection)}
                  questionIndex={currentQuestionIndex}
                  totalQuestions={currentSectionQIds.length}
                  marksPerCorrect={currentSection?.marks_per_correct || 10}
                  negativeMarking={currentSection?.negative_marking || 0}
                  savedResponse={responses[currentQuestionId]}
                  onUpdateEssay={handleUpdateEssay}
                  onClearEssay={handleClearResponse}
                  onToggleReview={handleToggleReview}
                  isMarkedReview={Boolean(responses[currentQuestionId]?.marked_review)}
                  onPrev={() => {
                    if (currentQuestionIndex > 0) {
                      setCurrentQuestionIndex(prev => prev - 1);
                    } else if (!isSectionalLockActive && currentSectionIndex > 0) {
                      const prevSec = sections[currentSectionIndex - 1];
                      const prevQCount = (sectionAssignedMap[currentSectionIndex - 1] || prevSec?.question_ids || []).length || 1;
                      setCurrentSectionIndex(prev => prev - 1);
                      setCurrentQuestionIndex(Math.max(0, prevQCount - 1));
                    }
                  }}
                  onNext={() => {
                    if (!isLastQuestionInSection) {
                      setCurrentQuestionIndex(prev => prev + 1);
                    } else if (!isLastSection) {
                      setCurrentSectionIndex(prev => prev + 1);
                      setCurrentQuestionIndex(0);
                    } else {
                      setShowSubmitConfirm(true);
                    }
                  }}
                  onSubmitExam={() => setShowSubmitConfirm(true)}
                  disableContextMenu={!isAdminOrTpo}
                  disableExternalPaste={!isAdminOrTpo}
                  disableQuestionCopy={!isAdminOrTpo}
                  onExternalPasteBlocked={() =>
                    toast.warning('External copy-paste is disabled during proctored mock exams. Type your response directly.')
                  }
                  isFirstQuestion={isSectionalLockActive ? currentQuestionIndex === 0 : (currentSectionIndex === 0 && currentQuestionIndex === 0)}
                  isLastQuestion={isLastQuestionInSection}
                  isLastSection={isLastSection}
                  nextSectionName={getSanitizedSectionName(sections[currentSectionIndex + 1])}
                />
              ) : isCodingProblem ? (
                <MockExamCodingWorkspace
                  question={currentQuestion}
                  attemptId={attemptId}
                  sectionName={getSanitizedSectionName(currentSection)}
                  questionIndex={currentQuestionIndex}
                  totalQuestions={currentSectionQIds.length}
                  marksPerCorrect={currentSection?.marks_per_correct || 10}
                  negativeMarking={currentSection?.negative_marking || 0}
                  savedResponse={responses[currentQuestionId]}
                  onUpdateCode={handleUpdateCode}
                  onClearCode={handleClearResponse}
                  onToggleReview={handleToggleReview}
                  isMarkedReview={Boolean(responses[currentQuestionId]?.marked_review)}
                  onRunningStateChange={setIsCodeExecuting}
                  onPrev={() => {
                    if (currentQuestionIndex > 0) {
                      setCurrentQuestionIndex(prev => prev - 1);
                    } else if (!isSectionalLockActive && currentSectionIndex > 0) {
                      const prevSec = sections[currentSectionIndex - 1];
                      const prevQCount = (sectionAssignedMap[currentSectionIndex - 1] || prevSec?.question_ids || []).length || 1;
                      setCurrentSectionIndex(prev => prev - 1);
                      setCurrentQuestionIndex(Math.max(0, prevQCount - 1));
                    }
                  }}
                  onNext={() => {
                    if (!isLastQuestionInSection) {
                      setCurrentQuestionIndex(prev => prev + 1);
                    } else if (!isLastSection) {
                      setCurrentSectionIndex(prev => prev + 1);
                      setCurrentQuestionIndex(0);
                    } else {
                      setShowSubmitConfirm(true);
                    }
                  }}
                  onSubmitExam={() => setShowSubmitConfirm(true)}
                  isPaletteOpen={isPaletteOpen}
                  disableContextMenu={!isAdminOrTpo}
                  disableExternalPaste={!isAdminOrTpo}
                  disableQuestionCopy={!isAdminOrTpo}
                  onExternalPasteBlocked={() =>
                    toast.warning('External copy-paste is disabled during proctored mock exams. Write your solution directly inside the editor.')
                  }
                  isFirstQuestion={isSectionalLockActive ? currentQuestionIndex === 0 : (currentSectionIndex === 0 && currentQuestionIndex === 0)}
                  isLastQuestion={isLastQuestionInSection}
                  isLastSection={isLastSection}
                  nextSectionName={getSanitizedSectionName(sections[currentSectionIndex + 1])}
                />
              ) : (
                <div className="bg-white dark:bg-[#151618] rounded-2xl p-6 border border-gray-200 dark:border-[#25262a] shadow-sm space-y-6 select-none">
                
                {/* Question Header */}
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-[#25262a] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-black uppercase tracking-wider text-gray-500">
                      Question {currentQuestionIndex + 1}
                    </span>
                    {(currentQuestion.passage || currentQuestion.contextData) && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                        {currentQuestion.passage ? 'Passage Based' : 'Data Reference Based'}
                        {passageInfo && ` • Sub-Question ${passageInfo.indexInPassage} of ${passageInfo.totalInPassage}`}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 font-bold">
                      +{currentSection?.marks_per_correct || 1} Marks
                    </span>
                    {(currentSection?.negative_marking || 0) > 0 && (
                      <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 font-bold">
                        -{currentSection?.negative_marking} Penalty
                      </span>
                    )}
                  </div>
                </div>

                {/* Stimulus Split View vs Single Column View */}
                {currentQuestion.passage || currentQuestion.contextData ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Left Pane: Shared Stimulus / Reference Data / Reading Passage */}
                    <div className="lg:col-span-6 space-y-3 bg-gray-50/70 dark:bg-[#1c1d20] p-4 sm:p-5 rounded-2xl border border-gray-200 dark:border-[#2e3035]">
                      <div className="flex items-center justify-between border-b border-gray-200 dark:border-[#2b2d31] pb-2.5">
                        <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-blue-400">
                          {currentQuestion.passage ? (
                            <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                          ) : (
                            <BarChart3 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          )}
                          <span className="font-sans">
                            {currentQuestion.passageTitle || currentQuestion.contextTitle || (currentQuestion.passage ? 'Reading Passage' : 'Reference Data & Graph')}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsStimulusExpanded(true)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white px-2 py-1 rounded-lg hover:bg-gray-200/60 dark:hover:bg-gray-800 transition-colors"
                          title="Expand Reference Material in Fullscreen"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Expand</span>
                        </button>
                      </div>

                      <div className="text-xs leading-relaxed max-h-[58vh] overflow-y-auto pr-2 custom-scrollbar text-gray-800 dark:text-gray-200 font-sans">
                        <QuestionRichContent content={currentQuestion.passage || currentQuestion.contextData} disableCopy={!isAdminOrTpo} />
                      </div>
                    </div>

                    {/* Right Pane: Sub-Question & Options */}
                    <div className="lg:col-span-6 space-y-4">
                      <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 leading-relaxed font-sans">
                        <QuestionRichContent content={currentQuestion.statement} disableCopy={!isAdminOrTpo} />
                      </div>

                      {/* Options List (Adaptive Smart Grid: 2-in-a-row for concise options, 1-col for long paragraphs) */}
                      {(() => {
                        const hasLong = displayOptions.some(o => (o.text || '').length > 55 || (o.text || '').includes('\n'));
                        return (
                          <div className={hasLong ? "space-y-2.5 pt-1" : "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1"}>
                            {displayOptions.map((opt, oIdx: number) => {
                              const isSelected = responses[currentQuestionId]?.selected_option === opt.originalIndex;
                              const displayLabel = String.fromCharCode(65 + oIdx);
                              return (
                                <div
                                  key={opt.key || opt.originalIndex}
                                  onClick={() => handleSelectOption(opt.originalIndex, displayLabel, opt.text)}
                                  className={`p-3 sm:p-3.5 rounded-xl border cursor-pointer transition-all flex items-center gap-3 text-xs ${
                                    isSelected
                                      ? 'border-[#FD4A32] bg-[#FD4A32]/8 text-gray-900 dark:text-white font-semibold ring-1 ring-[#FD4A32] shadow-xs'
                                      : 'border-gray-200 dark:border-[#25262a] hover:border-neutral-400 dark:hover:border-neutral-600 bg-gray-50/50 dark:bg-[#1c1d20]'
                                  }`}
                                >
                                  <div
                                    className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 border ${
                                      isSelected
                                        ? 'bg-[#FD4A32] text-white border-[#FD4A32]'
                                        : 'bg-black/5 dark:bg-[#2b2d31] border-neutral-200 dark:border-neutral-700/60 text-gray-700 dark:text-gray-300'
                                    }`}
                                  >
                                    {displayLabel}
                                  </div>
                                  <QuestionRichContent content={opt.text} isOption={true} disableCopy={!isAdminOrTpo} className="leading-snug flex-1 font-sans" />
                                </div>
                              );
                            })}
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Statement */}
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100 leading-relaxed font-sans">
                      <QuestionRichContent content={currentQuestion.statement} disableCopy={!isAdminOrTpo} />
                    </div>

                    {/* Options List (Adaptive Smart Grid: 2-in-a-row for concise options, 1-col for long paragraphs) */}
                    {(() => {
                      const hasLong = displayOptions.some(o => (o.text || '').length > 55 || (o.text || '').includes('\n'));
                      return (
                        <div className={hasLong ? "space-y-3 pt-2" : "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"}>
                          {displayOptions.map((opt, oIdx: number) => {
                            const isSelected = responses[currentQuestionId]?.selected_option === opt.originalIndex;
                            const displayLabel = String.fromCharCode(65 + oIdx);
                            return (
                              <div
                                key={opt.key || opt.originalIndex}
                                onClick={() => handleSelectOption(opt.originalIndex, displayLabel, opt.text)}
                                className={`p-3.5 sm:p-4 rounded-xl border cursor-pointer transition-all flex items-center gap-3 text-xs ${
                                  isSelected
                                    ? 'border-[#FD4A32] bg-[#FD4A32]/8 text-gray-900 dark:text-white font-semibold ring-1 ring-[#FD4A32] shadow-xs'
                                    : 'border-gray-200 dark:border-[#25262a] hover:border-neutral-400 dark:hover:border-neutral-600 bg-gray-50/50 dark:bg-[#1c1d20]'
                                }`}
                              >
                                <div
                                  className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 border ${
                                    isSelected
                                      ? 'bg-[#FD4A32] text-white border-[#FD4A32]'
                                      : 'bg-black/5 dark:bg-[#2b2d31] border-neutral-200 dark:border-neutral-700/60 text-gray-700 dark:text-gray-300'
                                  }`}
                                >
                                  {String.fromCharCode(65 + oIdx)}
                                </div>
                                <QuestionRichContent content={opt.text} isOption={true} disableCopy={!isAdminOrTpo} className="leading-snug flex-1 font-sans" />
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}
                  </>
                )}

                {/* Bottom Question Controls */}
                <div className="pt-4 border-t border-gray-100 dark:border-[#25262a] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleToggleReview}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
                        responses[currentQuestionId]?.marked_review
                          ? 'bg-purple-600 text-white'
                          : 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      {responses[currentQuestionId]?.marked_review ? 'Marked for Review' : 'Mark for Review'}
                    </button>

                    <button
                      onClick={handleClearResponse}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Clear
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        if (currentQuestionIndex > 0) {
                          setCurrentQuestionIndex(prev => prev - 1);
                        } else if (!isSectionalLockActive && currentSectionIndex > 0) {
                          const prevSec = sections[currentSectionIndex - 1];
                          const prevQCount = (sectionAssignedMap[currentSectionIndex - 1] || prevSec?.question_ids || []).length || 1;
                          setCurrentSectionIndex(prev => prev - 1);
                          setCurrentQuestionIndex(Math.max(0, prevQCount - 1));
                        }
                      }}
                      disabled={isSectionalLockActive ? currentQuestionIndex === 0 : (currentSectionIndex === 0 && currentQuestionIndex === 0)}
                      className="px-3.5 py-1.5 rounded-lg border border-gray-300 dark:border-[#383a40] disabled:opacity-40 text-xs font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#202225] transition-all cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 inline mr-1" />
                      Prev
                    </button>

                    <button
                      onClick={() => {
                        if (!isLastQuestionInSection) {
                          setCurrentQuestionIndex(prev => prev + 1);
                        } else if (!isLastSection) {
                          setCurrentSectionIndex(prev => prev + 1);
                          setCurrentQuestionIndex(0);
                        } else {
                          setShowSubmitConfirm(true);
                        }
                      }}
                      className="px-4 py-1.5 rounded-lg bg-[#FD4A32] hover:bg-[#e03f29] text-white text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shadow-sm"
                    >
                      {isLastQuestionInSection && !isLastSection ? (
                        <>
                          Next Section: {getSanitizedSectionName(sections[currentSectionIndex + 1]) || `Section ${currentSectionIndex + 2}`}
                          <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </>
                      ) : isLastQuestionInSection && isLastSection ? (
                        <>
                          Review & Submit
                          <Send className="w-3.5 h-3.5 ml-1" />
                        </>
                      ) : (
                        <>
                          Next
                          <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            )
            ) : questionsLoading ? (
              <div className="flex flex-col items-center justify-center p-16 space-y-4 text-center">
                <Loader2 className="w-8 h-8 animate-spin text-[#FD4A32]" />
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">Loading assessment questions...</p>
                <p className="text-xs text-gray-400">Preparing test environment & secure proctoring sandbox</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-16 space-y-4 text-center">
                <AlertTriangle className="w-8 h-8 text-amber-500" />
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">Question content unavailable</p>
                <p className="text-xs text-gray-500 max-w-sm">
                  We are recovering question data from the cloud repository. Click below to refresh questions immediately.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (exam) {
                      tpoService.hydrateExamSections(exam).then(hydrated => {
                        if (hydrated) {
                          queryClient.setQueryData(['candidate-mock-exam', examId], hydrated);
                          const allQ = hydrated.sections?.flatMap(s => s.question_ids || []) || [];
                          if (allQ.length > 0) {
                            setQuestionsLoading(true);
                            tpoService.getQuestionsForExam(allQ).then(qs => {
                              const map: Record<string, any> = {};
                              qs.forEach(q => {
                                const rawEnriched = q.isCodingProblem || q.id?.startsWith('lc-') ? enrichCodingProblemForExam(q) : q;
                                const visibleSamplesOnly = Array.isArray(rawEnriched.test_cases)
                                  ? rawEnriched.test_cases.filter((tc: any) => !tc?.is_hidden)
                                  : [];
                                const enriched = rawEnriched.isCodingProblem
                                  ? { ...rawEnriched, test_cases: visibleSamplesOnly, testCases: visibleSamplesOnly }
                                  : rawEnriched;
                                let stmt = enriched.statement || enriched.question || '';
                                const snippet = enriched.code_snippet || enriched.codeSnippet;
                                if (snippet && typeof snippet === 'string' && snippet.trim() && !stmt.includes('```') && !stmt.includes(snippet.trim())) {
                                  const tId = (enriched.topic_id || enriched.topicId || '').toLowerCase();
                                  const lang = tId.includes('python') ? 'python' : tId.includes('cpp') || tId.includes('c++') ? 'cpp' : tId.includes('java') ? 'java' : tId.includes('pseudo') ? 'pseudocode' : tId.includes('sql') ? 'sql' : 'c';
                                  stmt = `${stmt}\n\n\`\`\`${lang}\n${snippet.trim()}\n\`\`\``;
                                }
                                map[q.id] = { ...enriched, statement: stmt, options: normalizeQuestionOptions(enriched.options) };
                              });
                              setQuestionsMap(map);
                            }).finally(() => setQuestionsLoading(false));
                          }
                        }
                      });
                    }
                  }}
                  className="px-4 py-2 text-xs font-bold text-white bg-[#FD4A32] hover:bg-[#e03f29] rounded-lg shadow-xs cursor-pointer transition-all"
                >
                  Reload Question Bank
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Expanded Stimulus Modal */}
        {isStimulusExpanded && currentQuestion && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white dark:bg-[#151618] border border-gray-200 dark:border-[#2e3035] w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-[#2e3035] bg-gray-50/50 dark:bg-[#1c1d20]">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white">
                  {currentQuestion.passage ? (
                    <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  ) : (
                    <BarChart3 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  )}
                  <span>
                    {currentQuestion.passageTitle || currentQuestion.contextTitle || (currentQuestion.passage ? 'Reading Passage' : 'Reference Data & Graph')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsStimulusExpanded(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto max-h-[75vh] leading-relaxed text-sm text-gray-800 dark:text-gray-200 font-sans">
                <QuestionRichContent content={currentQuestion.passage || currentQuestion.contextData} disableCopy={!isAdminOrTpo} />
              </div>
            </div>
          </div>
        )}
        </div>

      </div>
    );
  }

  // ==========================================
  // VIEW 3: POST-TEST SCORECARD & RESULT
  // ==========================================
  if (testPhase === 'SUBMITTED') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0f1012] p-4 sm:p-8 flex items-center justify-center animate-fadeIn">
        <div className="bg-white dark:bg-[#151618] border border-gray-200 dark:border-[#25262a] max-w-xl w-full rounded-3xl p-6 sm:p-8 shadow-xl text-center space-y-6">
          
          {finalGradedAttempt?.status === 'TERMINATED_MALPRACTICE' ? (
            <div className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-8 h-8" />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center mx-auto">
              <Award className="w-8 h-8" />
            </div>
          )}

          <div className="space-y-1">
            {finalGradedAttempt?.status === 'TERMINATED_MALPRACTICE' ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200 dark:border-rose-800">
                Disqualified for Proctoring Violations
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                Assessment Submitted
              </span>
            )}
            <h2 className="text-2xl font-black text-gray-900 dark:text-white">
              {exam?.title}
            </h2>
            <p className="text-xs text-gray-500">
              {finalGradedAttempt?.status === 'TERMINATED_MALPRACTICE'
                ? 'Your assessment was auto-submitted due to exceeding allowed window/tab switch limits.'
                : 'Your test session has been recorded and submitted to your college Placement Cell.'}
            </p>
          </div>

          {/* Scorecard Box */}
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-[#1c1d20] border border-gray-200 dark:border-[#2e3035] grid grid-cols-3 gap-3">
            <div>
              <div className="text-[11px] font-semibold text-gray-500 uppercase">Score</div>
              <div className="text-2xl font-black text-gray-900 dark:text-white mt-1">
                {finalGradedAttempt?.total_score || 0} / {finalGradedAttempt?.max_possible_score || exam?.total_marks}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-gray-500 uppercase">Percentage</div>
              <div className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">
                {finalGradedAttempt?.percentage || 0}%
              </div>
            </div>
            <div>
              <div className="text-[11px] font-semibold text-gray-500 uppercase">Result</div>
              <div
                className={`text-lg font-black mt-1 ${
                  finalGradedAttempt?.status === 'TERMINATED_MALPRACTICE'
                    ? 'text-rose-600 dark:text-rose-400'
                    : finalGradedAttempt?.passed
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {finalGradedAttempt?.status === 'TERMINATED_MALPRACTICE'
                  ? 'DISQUALIFIED'
                  : finalGradedAttempt?.passed
                  ? 'CLEARED'
                  : 'NEEDS PREP'}
              </div>
            </div>
          </div>

          {/* Anti-Cheat Summary */}
          <div
            className={`p-3 rounded-xl text-xs border ${
              tabSwitchCount > 0
                ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-300'
                : 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800/50 text-blue-800 dark:text-blue-300'
            }`}
          >
            {tabSwitchCount === 0 ? (
              <span className="font-semibold flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Zero Proctor Violations (Clean Verified Submission)
              </span>
            ) : (
              <span>Logged {tabSwitchCount} window/tab switch events during test session.</span>
            )}
          </div>

          {/* Section Performance Marks Breakdown */}
          {finalGradedAttempt?.result_summary?.sections &&
            finalGradedAttempt.result_summary.sections.length > 0 && (
              <div className="space-y-2.5 text-left pt-2 border-t border-gray-100 dark:border-[#27292e]">
                <h4 className="text-xs font-black uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Section-Wise Marks Breakdown
                </h4>
                <div className="border border-gray-200 dark:border-[#27292e] rounded-xl overflow-hidden text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-[#1c1d20] text-gray-500 dark:text-gray-400 text-[10px] uppercase font-bold border-b border-gray-200 dark:border-[#27292e]">
                      <tr>
                        <th className="py-2 px-3">Section</th>
                        <th className="py-2 px-3 text-center">Attempted</th>
                        <th className="py-2 px-3 text-center">Accuracy</th>
                        <th className="py-2 px-3 text-right">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-[#27292e]">
                      {finalGradedAttempt.result_summary.sections.map((sec, i) => (
                        <tr key={i} className="hover:bg-gray-50/50 dark:hover:bg-[#1a1b1f]">
                          <td className="py-2 px-3 font-bold text-gray-900 dark:text-white">
                            {sec.section_name}
                          </td>
                          <td className="py-2 px-3 text-center text-gray-600 dark:text-gray-400 font-mono">
                            {sec.attempted} / {sec.total_questions}
                          </td>
                          <td className="py-2 px-3 text-center">
                            <span
                              className={`font-bold font-mono ${
                                sec.accuracy >= 70
                                  ? 'text-emerald-600'
                                  : sec.accuracy >= 50
                                  ? 'text-blue-600'
                                  : 'text-rose-600'
                              }`}
                            >
                              {sec.accuracy}%
                            </span>
                          </td>
                          <td className="py-2 px-3 text-right font-black font-mono text-gray-900 dark:text-white">
                            {sec.score} / {sec.max_score}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          {/* Institutional Drive Retest Prohibition Notice */}
          <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-[#1a1b1f] border border-gray-200 dark:border-[#282a30] text-xs text-gray-600 dark:text-gray-400 space-y-1">
            <div className="font-bold text-gray-900 dark:text-white flex items-center justify-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-[#FD4A32]" />
              Institutional Placement Drive Finalized
            </div>
            <p className="text-[11px]">
              This assessment has been submitted and recorded by your Placement Cell. Under institutional drive policy, re-attempts are strictly disabled. You can review your scores in your Mock Exams portal.
            </p>
          </div>

          {/* Navigation & Answer Sheet Action Buttons */}
          <div className="space-y-3 pt-1">
            {canReviewSolutions(exam) ? (
              (attemptId || finalGradedAttempt?.id) && (
                <button
                  onClick={() => {
                    const targetAttemptId = finalGradedAttempt?.id || attemptId;
                    window.open(`/student/exams/attempt/${targetAttemptId}/answersheet`, '_blank');
                  }}
                  className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer group"
                  title="Open detailed question-by-question answer sheet & solutions in a new tab"
                >
                  <FileText className="w-4 h-4 text-emerald-100 group-hover:scale-110 transition-transform" />
                  <span>View Detailed Answer Sheet &amp; Solutions</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </button>
              )
            ) : (
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 text-center space-y-1.5">
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Answer Key &amp; Solutions Locked During Live Exam</span>
                </div>
                <p className="text-[11px] text-amber-700/80 dark:text-amber-400/80 leading-relaxed">
                  To protect recruitment drive integrity and prevent answers from being copied while fellow candidates are still testing, verified question solutions will unlock in your Mock Exams portal once the entire exam window concludes
                  {exam?.end_time ? ` on ${new Date(exam.end_time).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}` : ''}.
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => navigate('/student/exams')}
                className="flex-1 py-3.5 rounded-2xl bg-[#FD4A32] hover:bg-[#e03f29] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#FD4A32]/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Back to Mock Exams Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="py-3.5 px-6 rounded-2xl bg-gray-100 dark:bg-[#202226] text-gray-700 dark:text-gray-300 font-bold text-xs uppercase tracking-wider hover:bg-gray-200 dark:hover:bg-[#282a30] transition-all cursor-pointer"
              >
                Dashboard
              </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  return null;
}
