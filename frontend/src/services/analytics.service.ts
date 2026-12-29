import posthog from 'posthog-js';
import { supabase } from '@/lib/supabase';
import { resolveModuleFromRoute, type CanonicalModuleId } from '@/utils/moduleTaxonomy';
import { getOrCaptureFirstTouchAttribution } from '@/utils/attribution';
import type { ConsentStatus } from '@/contexts/ConsentContext';

export type MilestoneEventName =
  | 'aptitude_solved'
  | 'aptitude_revealed'
  | 'code_run'
  | 'code_accepted'
  | 'sql_run'
  | 'sql_passed'
  | 'compiler_overloaded'
  | 'interview_mastered'
  | 'exam_started'
  | 'exam_submitted'
  | 'job_viewed'
  | 'job_apply_clicked'
  | 'job_saved'
  | 'jobs_auth_gate_shown'
  | 'jobs_zero_results'
  | 'paper_viewed'
  | 'paywall_viewed'
  | 'checkout_started'
  | 'signup_completed';

export interface ResumeTargetInfo {
  moduleId: CanonicalModuleId;
  lastPath: string;
  weeklyActiveMinutes: number;
  updatedAt?: string;
}

interface PendingMilestoneEvent {
  eventName: MilestoneEventName;
  moduleId: CanonicalModuleId;
  metadata?: Record<string, unknown>;
}

const ANON_SESSION_STORAGE_KEY = 'prepunite_anon_telemetry_id';
const RESUME_TARGET_STORAGE_KEY = 'prepunite_last_resume_target';
const IDLE_TIMEOUT_MS = 90_000;
const HEARTBEAT_FLUSH_SECONDS = 20;
const MIN_FLUSH_SECONDS = 3;

function getOrCreateAnonSessionId(): string {
  if (typeof window === 'undefined') return 'ssr-session';
  try {
    const existing = localStorage.getItem(ANON_SESSION_STORAGE_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `anon-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(ANON_SESSION_STORAGE_KEY, generated);
    return generated;
  } catch {
    return 'ephemeral-session';
  }
}

function getLocalDateStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function sanitizePathForTelemetry(rawPath: string): string {
  const raw = String(rawPath || '/').trim();
  if (!raw) return '/';
  const withoutQuery = raw.split('?')[0].split('#')[0];
  return (withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`).slice(0, 200);
}

class AnalyticsService {
  private posthogInitialized = false;
  private consentStatus: ConsentStatus = 'pending';
  private userId: string | null = null;
  private userRole: string | null = null;
  private collegeId: string | null = null;

  private currentModule: CanonicalModuleId = 'landing';
  private currentPath = '/';
  private activeSecondsBuffer = 0;
  private visitIncrementBuffer = 0;
  private actionIncrementBuffer = 0;
  private pendingEvents: PendingMilestoneEvent[] = [];

  private lastInteractionAt = Date.now();
  private tickTimer: ReturnType<typeof setInterval> | null = null;
  private fastFlushTimer: ReturnType<typeof setTimeout> | null = null;
  private started = false;
  private identifiedUserId: string | null = null;
  private attributionSyncedKey: string | null = null;

  initPostHog(): void {
    if (this.posthogInitialized || typeof window === 'undefined') return;
    const key = (import.meta.env.VITE_POSTHOG_KEY || '').trim();
    if (!key) return;

    const host = (import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com').trim();
    try {
      posthog.init(key, {
        api_host: host,
        person_profiles: 'identified_only',
        capture_pageview: false, // Handled explicitly on React Router transitions with module_id
        capture_pageleave: true,
        autocapture: false,
        opt_out_capturing_by_default: true,
      });
      this.posthogInitialized = true;
    } catch {
      // Non-fatal if blocked by adblockers
    }
  }

  startSessionLoop(): void {
    if (this.started || typeof window === 'undefined') return;
    this.started = true;
    this.initPostHog();

    const bumpInteraction = () => {
      this.lastInteractionAt = Date.now();
    };

    window.addEventListener('pointerdown', bumpInteraction, { passive: true });
    window.addEventListener('keydown', bumpInteraction, { passive: true });
    window.addEventListener('scroll', bumpInteraction, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        void this.flush('visibility_hidden');
      } else {
        this.lastInteractionAt = Date.now();
      }
    });

    window.addEventListener('pagehide', () => {
      void this.flush('pagehide');
    });

    this.tickTimer = setInterval(() => {
      if (typeof document === 'undefined') return;
      if (document.visibilityState !== 'visible') return;
      if (Date.now() - this.lastInteractionAt > IDLE_TIMEOUT_MS) return;

      this.activeSecondsBuffer += 1;
      if (this.activeSecondsBuffer >= HEARTBEAT_FLUSH_SECONDS) {
        void this.flush('heartbeat');
      }
    }, 1000);
  }

  setContext(params: {
    consentStatus: ConsentStatus;
    userId?: string | null;
    role?: string | null;
    collegeId?: string | null;
  }): void {
    const prevConsent = this.consentStatus;
    this.consentStatus = params.consentStatus;
    this.userId = params.userId || null;
    this.userRole = params.role || null;
    this.collegeId = params.collegeId || null;

    if (!this.posthogInitialized) {
      this.initPostHog();
    }

    if (this.posthogInitialized) {
      if (this.consentStatus === 'accepted') {
        if (prevConsent !== 'accepted') {
          posthog.opt_in_capturing();
        }
        if (this.userId && this.identifiedUserId !== this.userId) {
          posthog.identify(this.userId, {
            role: this.userRole || 'USER',
            college_id: this.collegeId || null,
          });
          this.identifiedUserId = this.userId;
        } else if (!this.userId && this.identifiedUserId) {
          posthog.reset();
          this.identifiedUserId = null;
        }
      } else {
        posthog.opt_out_capturing();
        if (this.identifiedUserId) {
          posthog.reset();
          this.identifiedUserId = null;
        }
      }
    }
  }

  private scheduleFastFlush(reason: string, delayMs = 1200): void {
    if (typeof window === 'undefined') return;
    if (this.fastFlushTimer) return;
    this.fastFlushTimer = setTimeout(() => {
      this.fastFlushTimer = null;
      void this.flush(reason);
    }, delayMs);
  }

  trackRouteVisit(pathname: string, search = ''): void {
    const cleanPath = sanitizePathForTelemetry(pathname || '/');
    const nextModule = resolveModuleFromRoute(cleanPath, search);

    if (this.currentPath === cleanPath && this.visitIncrementBuffer > 0) {
      return;
    }

    // Flush accumulated active time on previous module before switching
    if (this.currentModule !== nextModule && (this.activeSecondsBuffer >= MIN_FLUSH_SECONDS || this.pendingEvents.length > 0)) {
      void this.flush('module_switch');
    }

    const isNewModule = this.currentModule !== nextModule || this.visitIncrementBuffer === 0;
    this.currentModule = nextModule;
    this.currentPath = cleanPath;
    this.lastInteractionAt = Date.now();

    if (isNewModule) {
      this.visitIncrementBuffer += 1;
      // Ensure short guest sessions (e.g. Instagram in-app browser) capture visit + attribution promptly
      if (nextModule === 'jobs_board' || !this.userId) {
        this.scheduleFastFlush('initial_visit', 1500);
      }
    }

    // Save local resume target for productive learning modules (path only, never sensitive query tokens)
    if (
      typeof window !== 'undefined' &&
      !['landing', 'auth', 'dashboard', 'profile', 'settings', 'admin', 'tpo_portal', 'about_contact_policy'].includes(nextModule)
    ) {
      try {
        localStorage.setItem(
          RESUME_TARGET_STORAGE_KEY,
          JSON.stringify({
            moduleId: nextModule,
            lastPath: cleanPath,
            updatedAt: new Date().toISOString(),
          })
        );
      } catch {}
    }

    if (this.posthogInitialized && this.consentStatus === 'accepted') {
      posthog.capture('$pageview', {
        $current_url: cleanPath,
        module_id: nextModule,
        pathname: cleanPath,
      });
    }
  }

  trackMilestone(
    eventName: MilestoneEventName,
    metadata?: Record<string, unknown>,
    moduleOverride?: CanonicalModuleId
  ): void {
    const mod = moduleOverride || this.currentModule;
    this.actionIncrementBuffer += 1;
    this.pendingEvents.push({
      eventName,
      moduleId: mod,
      metadata,
    });

    if (this.posthogInitialized && this.consentStatus === 'accepted') {
      posthog.capture(eventName, {
        module_id: mod,
        ...(metadata || {}),
      });
    }

    if (this.pendingEvents.length >= 5) {
      void this.flush('milestone_batch');
    } else if (
      eventName === 'job_viewed' ||
      eventName === 'jobs_auth_gate_shown' ||
      eventName === 'job_apply_clicked' ||
      eventName === 'job_saved' ||
      eventName === 'exam_started'
    ) {
      this.scheduleFastFlush('milestone_fast', 1000);
    }
  }

  async flush(reason: string): Promise<void> {
    if (typeof window === 'undefined') return;

    // Under DPDP Act 2023, skip tracking completely if user explicitly declined or withdrew
    if (this.consentStatus === 'declined' || this.consentStatus === 'withdrawn') {
      this.activeSecondsBuffer = 0;
      this.visitIncrementBuffer = 0;
      this.actionIncrementBuffer = 0;
      this.pendingEvents = [];
      return;
    }

    const activeSeconds = Math.min(300, Math.max(0, Math.round(this.activeSecondsBuffer)));
    const visitIncrement = this.visitIncrementBuffer;
    const actionIncrement = this.actionIncrementBuffer;
    const events = this.pendingEvents.splice(0, 25);

    if (activeSeconds === 0 && visitIncrement === 0 && actionIncrement === 0 && events.length === 0) {
      return;
    }

    // Reset counters optimistically before network request
    this.activeSecondsBuffer = 0;
    this.visitIncrementBuffer = 0;
    this.actionIncrementBuffer = 0;

    if (this.posthogInitialized && this.consentStatus === 'accepted' && activeSeconds >= MIN_FLUSH_SECONDS) {
      posthog.capture('module_time_spent', {
        module_id: this.currentModule,
        active_seconds: activeSeconds,
        path: this.currentPath,
      });
    }

    try {
      const isUrgentUnload = reason === 'pagehide' || reason === 'visibility_hidden';
      let accessToken: string | null = null;
      if (this.consentStatus === 'accepted' && this.userId && !isUrgentUnload) {
        const { data: sessionData } = await supabase.auth.getSession();
        accessToken = sessionData?.session?.access_token || null;
      }

      const syncScopeKey = this.userId ? `uid:${this.userId}` : 'anon';
      const attribution =
        this.attributionSyncedKey !== syncScopeKey
          ? getOrCaptureFirstTouchAttribution()
          : null;
      if (attribution) {
        this.attributionSyncedKey = syncScopeKey;
      }

      const payload = {
        usageDate: getLocalDateStr(),
        anonSessionId: getOrCreateAnonSessionId(),
        accessToken,
        moduleId: this.currentModule,
        activeSeconds,
        visitIncrement,
        actionIncrement,
        lastPath: this.currentPath,
        attribution,
        events,
      };

      const bodyJson = JSON.stringify(payload);
      if (isUrgentUnload && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
        const sent = navigator.sendBeacon('/api/track-usage', new Blob([bodyJson], { type: 'application/json' }));
        if (sent) return;
      }

      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (accessToken) {
        headers.Authorization = `Bearer ${accessToken}`;
      }

      await fetch('/api/track-usage', {
        method: 'POST',
        headers,
        body: bodyJson,
        keepalive: true,
      });
    } catch {
      // Telemetry failures must never disrupt UX
    }
  }

  async getStudentResumeTarget(): Promise<ResumeTargetInfo | null> {
    let localTarget: ResumeTargetInfo | null = null;
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(RESUME_TARGET_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.moduleId && parsed?.lastPath) {
            localTarget = {
              moduleId: parsed.moduleId as CanonicalModuleId,
              lastPath: String(parsed.lastPath),
              weeklyActiveMinutes: 0,
              updatedAt: parsed.updatedAt,
            };
          }
        }
      } catch {}
    }

    try {
      const { data, error } = await supabase.rpc('get_student_resume_target');
      if (!error && data && data.last_path && data.module_id) {
        return {
          moduleId: data.module_id as CanonicalModuleId,
          lastPath: String(data.last_path),
          weeklyActiveMinutes: Number(data.weekly_active_minutes) || 0,
          updatedAt: data.updated_at,
        };
      }
      if (!error && data && typeof data.weekly_active_minutes === 'number' && localTarget) {
        localTarget.weeklyActiveMinutes = data.weekly_active_minutes;
      }
    } catch {
      // Graceful fallback to local resume target
    }

    return localTarget;
  }
}

export const analyticsService = new AnalyticsService();
