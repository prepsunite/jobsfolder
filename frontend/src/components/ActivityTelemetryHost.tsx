import { useEffect } from 'react';
import { router } from '@/lib/router';
import { useAuth } from '@/contexts/AuthContext';
import { useConsent } from '@/contexts/ConsentContext';
import { analyticsService } from '@/services/analytics.service';
import { getOrCaptureFirstTouchAttribution } from '@/utils/attribution';

/**
 * Global non-visual telemetry host mounted inside App.tsx.
 * Captures 100% of routes (including /exam/*, /technical/solve/*, /tpo/*, and RootLayout pages)
 * while respecting DPDP Act 2023 consent status.
 */
export default function ActivityTelemetryHost() {
  const { user, role } = useAuth();
  const { consentStatus } = useConsent();

  useEffect(() => {
    getOrCaptureFirstTouchAttribution();
    analyticsService.startSessionLoop();
    analyticsService.trackRouteVisit(
      router.state.location.pathname,
      router.state.location.search
    );

    const unsubscribe = router.subscribe((state) => {
      analyticsService.trackRouteVisit(
        state.location.pathname,
        state.location.search
      );
    });

    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    analyticsService.setContext({
      consentStatus,
      userId: user?.id || null,
      role,
      collegeId: user?.collegeId || user?.college_id || null,
    });
  }, [consentStatus, user?.id, role, user?.collegeId, user?.college_id]);

  return null;
}
