/**
 * ConsentContext — DPDP Act 2023 Compliance
 *
 * Tracks whether the user has given, declined, or not yet responded to
 * the data-processing consent notice. Consent state is persisted in
 * localStorage and bidirectionally synchronized with PostgreSQL public.profiles.
 *
 * DPDP Rule 3: Notice must be given before or at the time of collecting
 * personal data. Consent must be free, specific, informed, unambiguous.
 * DPDP Section 6: Right to withdraw consent with the same ease as giving it.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export type ConsentStatus = 'pending' | 'accepted' | 'declined' | 'withdrawn';

export interface ConsentRecord {
  status: ConsentStatus;
  timestamp: string; // ISO-8601, kept for audit trail
  version: string;   // Policy version — bump when policy changes
}

interface ConsentContextType {
  consentStatus: ConsentStatus;
  consentTimestamp: string | null;
  consentVersion: string;
  hasResponded: boolean;          // true once user clicked Accept or Decline
  acceptConsent: () => Promise<void>;
  declineConsent: () => Promise<void>;
  withdrawConsent: () => Promise<void>;    // Right to withdraw at any time (DPDP §6)
  resetConsent: () => void;       // Used when policy version changes
}

const CONSENT_STORAGE_KEY = 'jf_dpdp_consent';
export const CURRENT_POLICY_VERSION = '2.0'; // Bump this when privacy policy changes

function getUserConsentKey(userId: string): string {
  return `${CONSENT_STORAGE_KEY}:uid:${userId}`;
}

function readConsentRecord(key: string): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed: ConsentRecord = JSON.parse(raw);
    if (!parsed || parsed.version !== CURRENT_POLICY_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

const ConsentContext = createContext<ConsentContextType | undefined>(undefined);

export const ConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [record, setRecord] = useState<ConsentRecord | null>(null);
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);

  // Load persisted consent record on mount (prefer active user key when authenticated)
  useEffect(() => {
    let mounted = true;
    const init = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        const uid = session?.user?.id || null;
        if (!mounted) return;
        setActiveUserId(uid);
        if (uid) {
          setRecord(readConsentRecord(getUserConsentKey(uid)));
        } else {
          setRecord(readConsentRecord(CONSENT_STORAGE_KEY));
        }
      } catch {
        if (mounted) setRecord(readConsentRecord(CONSENT_STORAGE_KEY));
      } finally {
        if (mounted) setInitialized(true);
      }
    };
    void init();
    return () => {
      mounted = false;
    };
  }, []);

  // Synchronize consent with Supabase when an authenticated session is active
  useEffect(() => {
    const syncSessionConsent = async (userId: string) => {
      try {
        setActiveUserId(userId);
        const userKey = getUserConsentKey(userId);
        const userRecord = readConsentRecord(userKey);
        const guestRecord = readConsentRecord(CONSENT_STORAGE_KEY);

        // Always read authoritative server state first so one user's guest choice never overrides another user's DB choice
        const { data: profileRow } = await supabase
          .from('profiles')
          .select('consent_status, consent_accepted_at')
          .eq('id', userId)
          .maybeSingle();

        const dbStatus = profileRow?.consent_status as ConsentStatus | undefined;

        if (userRecord && (userRecord.status === 'accepted' || userRecord.status === 'declined' || userRecord.status === 'withdrawn')) {
          setRecord(userRecord);
          if (dbStatus !== userRecord.status) {
            const { error } = await supabase.rpc('update_user_dpdp_consent', {
              p_status: userRecord.status,
              p_accepted_at: userRecord.status === 'accepted' ? userRecord.timestamp : null,
            });
            if (error) {
              await supabase
                .from('profiles')
                .update({
                  consent_status: userRecord.status,
                  consent_accepted_at: userRecord.status === 'accepted' ? userRecord.timestamp : null,
                })
                .eq('id', userId);
            }
          }
          return;
        }

        if (dbStatus && dbStatus !== 'pending') {
          const synced: ConsentRecord = {
            status: dbStatus,
            timestamp: profileRow?.consent_accepted_at || new Date().toISOString(),
            version: CURRENT_POLICY_VERSION,
          };
          try {
            localStorage.setItem(userKey, JSON.stringify(synced));
          } catch {}
          setRecord(synced);
          return;
        }

        // Only adopt guest consent if this user's DB record is still pending/unset
        if (guestRecord && (guestRecord.status === 'accepted' || guestRecord.status === 'declined' || guestRecord.status === 'withdrawn')) {
          try {
            localStorage.setItem(userKey, JSON.stringify(guestRecord));
            localStorage.removeItem(CONSENT_STORAGE_KEY);
          } catch {}
          setRecord(guestRecord);
          const { error } = await supabase.rpc('update_user_dpdp_consent', {
            p_status: guestRecord.status,
            p_accepted_at: guestRecord.status === 'accepted' ? guestRecord.timestamp : null,
          });
          if (error) {
            await supabase
              .from('profiles')
              .update({
                consent_status: guestRecord.status,
                consent_accepted_at: guestRecord.status === 'accepted' ? guestRecord.timestamp : null,
              })
              .eq('id', userId);
          }
          return;
        }

        setRecord(null);
      } catch (err) {
        console.warn('[ConsentContext] Session sync notice:', err);
      }
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user?.id) {
        syncSessionConsent(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user?.id && (event === 'SIGNED_IN' || event === 'USER_UPDATED')) {
        syncSessionConsent(session.user.id);
      } else if (event === 'SIGNED_OUT') {
        setActiveUserId(null);
        setRecord(readConsentRecord(CONSENT_STORAGE_KEY));
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const persist = async (status: ConsentStatus) => {
    const r: ConsentRecord = {
      status,
      timestamp: new Date().toISOString(),
      version: CURRENT_POLICY_VERSION,
    };

    let targetUid = activeUserId;
    if (!targetUid) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        targetUid = user?.id || null;
      } catch {}
    }

    const storageKey = targetUid ? getUserConsentKey(targetUid) : CONSENT_STORAGE_KEY;
    try {
      localStorage.setItem(storageKey, JSON.stringify(r));
    } catch {}
    setRecord(r);

    // Also write to Supabase profiles table as server-side proof of consent
    try {
      if (targetUid) {
        const { error } = await supabase.rpc('update_user_dpdp_consent', {
          p_status: status,
          p_accepted_at: status === 'accepted' ? r.timestamp : null,
        });

        if (error) {
          await supabase
            .from('profiles')
            .update({
              consent_status: status,
              consent_accepted_at: status === 'accepted' ? r.timestamp : null,
            })
            .eq('id', targetUid);
        }
      }
    } catch (err) {
      // Supabase write failure is non-fatal — localStorage still holds the record
      console.warn('[ConsentContext] Server consent update notice:', err);
    }
  };

  const acceptConsent = () => persist('accepted');
  const declineConsent = () => persist('declined');

  // Withdrawal: records explicit 'withdrawn' state (DPDP §6)
  const withdrawConsent = () => persist('withdrawn');

  // Force a fresh consent prompt (used when policy version bumps)
  const resetConsent = () => {
    try {
      localStorage.removeItem(activeUserId ? getUserConsentKey(activeUserId) : CONSENT_STORAGE_KEY);
    } catch {}
    setRecord(null);
  };

  const consentStatus: ConsentStatus = record?.status ?? 'pending';
  // hasResponded is false while not initialized (suppresses banner until localStorage is read)
  const hasResponded = initialized ? record !== null : true;

  return (
    <ConsentContext.Provider
      value={{
        consentStatus,
        consentTimestamp: record?.timestamp || null,
        consentVersion: record?.version || CURRENT_POLICY_VERSION,
        hasResponded,
        acceptConsent,
        declineConsent,
        withdrawConsent,
        resetConsent,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
};

export const useConsent = (): ConsentContextType => {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error('useConsent must be used within ConsentProvider');
  return ctx;
};
