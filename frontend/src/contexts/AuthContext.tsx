import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { dataStore } from '@/services/dataStore';
import { progressService } from '@/services/progress.service';
import { technicalService } from '@/services/technical.service';
import { interviewService } from '@/services/interview.service';
import { tpoService, clearTpoLocalSessionCaches } from '@/services/tpo.service';

export type UserRole = 'GUEST' | 'USER' | 'ADMIN' | 'TPO_ADMIN';

export function formatDisplayNameFromEmail(email: string, rawName?: string): string {
  if (rawName && rawName.trim() && !['User', 'Demo Student', 'Student', 'GUEST'].includes(rawName.trim())) {
    return rawName.trim();
  }
  if (!email) return 'Student Explorer';
  const prefix = email.split('@')[0];
  if (!prefix) return 'Student Explorer';

  const cleaned = prefix.replace(/[._-]/g, ' ').replace(/\d+/g, ' ').trim();
  if (cleaned.length > 1) {
    return cleaned
      .split(' ')
      .filter(Boolean)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
  }
  return prefix.charAt(0).toUpperCase() + prefix.slice(1);
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  targetCompany?: string;
  isTpoAdmin?: boolean;
  is_tpo_admin?: boolean;
  collegeId?: string;
  college_id?: string;
  collegeName?: string;
  college?: string;
  graduationYear?: string;
  targetRole?: string;
  rollNumber?: string;
  department?: string;
  batchYear?: number;
}

interface AuthContextType {
  user: UserProfile | null;
  role: UserRole;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isTpoAdmin: boolean;
  isGuest: boolean;
  isLoading: boolean;
  signInWithGoogle: (customRedirect?: string) => Promise<{ error: string | null }>;
  signInWithGithub: (customRedirect?: string) => Promise<{ error: string | null }>;
  signInWithEmail: (email: string, password: string) => Promise<{ error: string | null; data?: any }>;
  signUpWithEmail: (email: string, password: string, fullName: string) => Promise<{ error: string | null; data?: any }>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const SUPER_ADMIN_EMAILS: string[] = [
  'mockfolder@gmail.com',
  'venkatmukala9@gmail.com',
  'prepsunite@gmail.com',
];

export function isSuperAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const clean = email.trim().toLowerCase();
  if (SUPER_ADMIN_EMAILS.includes(clean)) return true;

  // Gmail dot normalization (normalizes googlemail.com -> gmail.com as well)
  // 🛡️ SECURITY HARDENING: NEVER strip plus-aliases (+tag) for admin authorization!
  // Any email containing a plus alias (+) is strictly rejected from Super Admin privileges.
  if (clean.endsWith('@gmail.com') || clean.endsWith('@googlemail.com')) {
    const [userPart, domain] = clean.split('@');
    if (userPart.includes('+')) {
      return false;
    }
    const normalizedUser = userPart.replace(/\./g, '');
    const actualDomain = domain === 'googlemail.com' ? 'gmail.com' : domain;
    const normalizedEmail = `${normalizedUser}@${actualDomain}`;

    // Exact matches for primary MockFolder Super Admins only
    if (
      normalizedEmail === 'mockfolder@gmail.com' ||
      normalizedEmail === 'venkatmukala9@gmail.com' ||
      normalizedEmail === 'prepsunite@gmail.com'
    ) {
      return true;
    }

    return SUPER_ADMIN_EMAILS.some(admin => {
      const a = admin.toLowerCase();
      if (a.endsWith('@gmail.com') || a.endsWith('@googlemail.com')) {
        const [aUser, aDomain] = a.split('@');
        const adminDomain = aDomain === 'googlemail.com' ? 'gmail.com' : aDomain;
        return `${aUser.replace(/\./g, '')}@${adminDomain}` === normalizedEmail;
      }
      return a === normalizedEmail;
    });
  }

  return false;
}

export function sanitizeRedirectPath(path: string | null | undefined): string {
  if (!path) return '/dashboard';
  const trimmed = path.trim();
  // Disallow external URLs, protocol-relative URLs (//), backslash tricks (/\ or \\), or script schemes
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('/\\') ||
    trimmed.includes('\\') ||
    /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)
  ) {
    return '/dashboard';
  }
  return trimmed;
}

export const clearLocalUserSessionState = () => {
  try {
    localStorage.removeItem('prepunite_role');
    localStorage.removeItem('prepunite_user_email');
    localStorage.removeItem('prepunite_user_name');
    localStorage.removeItem('prepunite_user_avatar');
    localStorage.removeItem('prepunite_college_id');
    localStorage.removeItem('prepunite_college_name');
    localStorage.removeItem('jobsfolder_purchased_exam_ids');
    localStorage.removeItem('jobsfolder_purchased_exam_records');
    localStorage.removeItem('jobsfolder_user_subscription');
    localStorage.removeItem('prepunite_last_resume_target');
    clearTpoLocalSessionCaches();
  } catch (e) {
    console.warn('[clearLocalUserSessionState] error:', e);
  }
};

export const GUEST_EMAIL = 'guest@prepunite.com';

const GUEST_USER: UserProfile = {
  id: 'guest',
  name: 'Guest Explorer',
  email: GUEST_EMAIL,
  role: 'GUEST',
};

// Synchronously read cached user from localStorage on initialization to eliminate split-second flash
const getInitialUser = (): UserProfile | null => {
  try {
    const email = localStorage.getItem('prepunite_user_email');
    const name = localStorage.getItem('prepunite_user_name');
    let role = (localStorage.getItem('prepunite_role') as UserRole) || 'USER';
    const avatarUrl = localStorage.getItem('prepunite_user_avatar') || undefined;

    if (email && email !== GUEST_EMAIL) {
      const isSuper = isSuperAdminEmail(email);

      // 1. 🛡️ Super Admin Protection: ONLY whitelisted emails can EVER be ADMIN
      if (isSuper) {
        role = 'ADMIN';
        localStorage.setItem('prepunite_role', 'ADMIN');
        localStorage.removeItem('prepunite_college_id');
        localStorage.removeItem('prepunite_college_name');
      } else {
        // 🔒 SANITIZE: Any non-super-admin cached as ADMIN is immediately demoted to USER!
        if (role === 'ADMIN') {
          role = 'USER';
          localStorage.setItem('prepunite_role', 'USER');
        }

        // 2. TPO Coordinator Check: STRICT fail-closed validation against verified registry
        // 🔒 SECURITY HARDENING: Never grant TPO_ADMIN solely on unverified localStorage string!
        const tpoAuth = tpoService.findTpoAuthByEmail(email);
        if (tpoAuth) {
          const collegeId = tpoAuth.college_id || localStorage.getItem('prepunite_college_id') || undefined;
          const collegeName = tpoAuth.college_name || localStorage.getItem('prepunite_college_name') || undefined;
          role = 'TPO_ADMIN';
          localStorage.setItem('prepunite_role', 'TPO_ADMIN');
          return {
            id: email,
            name: name || formatDisplayNameFromEmail(email, ''),
            email,
            role: 'TPO_ADMIN',
            isTpoAdmin: true,
            collegeId,
            collegeName,
            avatarUrl,
          };
        } else {
          // If cached role was fraudulently set to TPO_ADMIN without tpoAuth proof, demote to USER
          if (role === 'TPO_ADMIN') {
            role = 'USER';
            localStorage.setItem('prepunite_role', 'USER');
          }
        }
      }

      const studentInfo = !isSuper ? tpoService.getStudentEntitlementInfo(email) : null;

      return {
        id: email,
        name: name || formatDisplayNameFromEmail(email, ''),
        email,
        role,
        avatarUrl,
        collegeId: !isSuper ? (studentInfo?.collegeId || localStorage.getItem('prepunite_college_id') || undefined) : undefined,
        collegeName: !isSuper ? (studentInfo?.collegeName || localStorage.getItem('prepunite_college_name') || undefined) : undefined,
      };
    }
  } catch (e) {
    console.warn('Failed to read cached user profile:', e);
  }
  return GUEST_USER;
};

const getInitialRole = (): UserRole => {
  try {
    const email = localStorage.getItem('prepunite_user_email');
    if (email && email !== GUEST_EMAIL) {
      if (isSuperAdminEmail(email)) {
        return 'ADMIN';
      }
      if (tpoService.findTpoAuthByEmail(email)) {
        return 'TPO_ADMIN';
      }
      return 'USER';
    }
  } catch {}
  return 'GUEST';
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>(getInitialRole);
  const [user, setUser] = useState<UserProfile | null>(getInitialUser);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Track the previous confirmed role so we can detect downgrades AFTER live DB sync.
  // When syncProfileWithSupabase() confirms TPO was revoked or student was removed from college,
  // we fire a custom DOM event so any mounted layout can react and redirect immediately.
  const prevRoleRef = React.useRef<UserRole>(getInitialRole());
  const prevCollegeIdRef = React.useRef<string | undefined>(
    typeof window !== 'undefined' ? (localStorage.getItem('prepunite_college_id') || undefined) : undefined
  );

  // Helper to persist profile state from Supabase database
  const applyUserProfile = (
    email: string,
    nameInput: string,
    avatarUrl?: string,
    assignedRole: UserRole = 'USER',
    collegeData?: {
      collegeId?: string;
      collegeName?: string;
      rollNumber?: string;
      department?: string;
      batchYear?: number;
      isTpoAdmin?: boolean;
      expiresAt?: string;
    }
  ) => {
    // 🛡️ Super Admin Protection: ONLY whitelisted emails can EVER be ADMIN. No exceptions!
    const isSuperAdmin = isSuperAdminEmail(email);
    // 🛡️ TPO Protection: STRICTLY driven by verified assignedRole from live Supabase sync
    const isTpo = !isSuperAdmin && assignedRole === 'TPO_ADMIN' && Boolean(collegeData?.isTpoAdmin);
    const finalRole: UserRole = isSuperAdmin ? 'ADMIN' : isTpo ? 'TPO_ADMIN' : 'USER';
    const name = formatDisplayNameFromEmail(email, nameInput);

    const newProfile: UserProfile = {
      id: email,
      name,
      email,
      role: finalRole,
      avatarUrl,
      isTpoAdmin: finalRole === 'TPO_ADMIN',
      collegeId: isSuperAdmin ? undefined : collegeData?.collegeId,
      collegeName: isSuperAdmin ? undefined : collegeData?.collegeName,
      college: isSuperAdmin ? undefined : (collegeData?.collegeName || collegeData?.collegeId),
      graduationYear: collegeData?.batchYear ? String(collegeData.batchYear) : undefined,
      targetRole: 'Software Development Engineer',
      rollNumber: isSuperAdmin ? undefined : collegeData?.rollNumber,
      department: isSuperAdmin ? undefined : collegeData?.department,
      batchYear: isSuperAdmin ? undefined : collegeData?.batchYear,
    };

    setUser(newProfile);
    setRole(finalRole);
    localStorage.setItem('prepunite_role', finalRole);
    localStorage.setItem('prepunite_user_email', email);
    localStorage.setItem('prepunite_user_name', name);
    if (avatarUrl) {
      localStorage.setItem('prepunite_user_avatar', avatarUrl);
    }
    if (isSuperAdmin) {
      localStorage.removeItem('prepunite_college_id');
      localStorage.removeItem('prepunite_college_name');
    } else if (collegeData?.collegeId) {
      localStorage.setItem('prepunite_college_id', collegeData.collegeId);
      try {
        const raw = localStorage.getItem('prepunite_student_entitlements');
        const entitlements = raw ? JSON.parse(raw) : {};
        const cleanEmail = email.trim().toLowerCase();
        const existingInfo = entitlements[cleanEmail];
        const resolvedExpiry =
          collegeData.expiresAt ||
          existingInfo?.expiresAt ||
          new Date(0).toISOString();
        const isStillActive = resolvedExpiry ? new Date(resolvedExpiry) > new Date() : false;

        entitlements[cleanEmail] = {
          collegeId: collegeData.collegeId,
          collegeName: collegeData.collegeName || existingInfo?.collegeName || 'Campus Placement Partner',
          expiresAt: resolvedExpiry,
          isExpired: !isStillActive,
        };
        localStorage.setItem('prepunite_student_entitlements', JSON.stringify(entitlements));
      } catch {}
    } else {
      // User has no college affiliation or was removed from college
      localStorage.removeItem('prepunite_college_id');
      localStorage.removeItem('prepunite_college_name');
      try {
        const raw = localStorage.getItem('prepunite_student_entitlements');
        if (raw) {
          const entitlements = JSON.parse(raw);
          delete entitlements[email.trim().toLowerCase()];
          localStorage.setItem('prepunite_student_entitlements', JSON.stringify(entitlements));
        }
      } catch {}
    }
    if (collegeData?.collegeName) {
      localStorage.setItem('prepunite_college_name', collegeData.collegeName);
    } else if (!collegeData?.collegeId) {
      localStorage.removeItem('prepunite_college_name');
    }

    // 🚦 ROLE DOWNGRADE WATCHDOG:
    // If the user was previously a TPO (cached) but the live DB sync confirmed they are no longer,
    // fire a custom DOM event so TpoLayout can immediately redirect them to /dashboard.
    const previousRole = prevRoleRef.current;
    const previousCollegeId = prevCollegeIdRef.current;
    prevRoleRef.current = finalRole;
    prevCollegeIdRef.current = finalRole !== 'ADMIN' ? (collegeData?.collegeId || undefined) : undefined;

    // TPO was revoked → fire redirect event
    if (previousRole === 'TPO_ADMIN' && finalRole !== 'TPO_ADMIN') {
      window.dispatchEvent(new CustomEvent('prepunite-role-downgraded', {
        detail: { from: previousRole, to: finalRole, email },
      }));
    }
    // Student was removed from college (had a college, now doesn't)
    if (previousCollegeId && !collegeData?.collegeId && finalRole === 'USER') {
      window.dispatchEvent(new CustomEvent('prepunite-college-removed', {
        detail: { previousCollegeId, email },
      }));
    }

    return newProfile;
  };

  // Standard Database `public.profiles` Table Sync - role is strictly driven by the database table
  const syncProfileWithSupabase = async (
    userId: string,
    email: string,
    rawName: string,
    rawAvatar?: string,
    _appRole?: string
  ) => {
    try {
      // 1. Check Super Admin strictly by whitelist email
      const isMasterAdmin = isSuperAdminEmail(email);

      // Fetch profile with institutional college reference columns & is_tpo_admin
      const { data: dbProfile, error: profileError } = await supabase
        .from('profiles')
        .select('role, name, avatar_url, college_id, roll_number, department, batch_year, is_tpo_admin')
        .eq('id', userId)
        .maybeSingle();

      // 2. Check pre-authorized TPO records (NEVER an authorized super admin)
      // Must verify against live Supabase tpo_authorizations table!
      const tpoAuth = !isMasterAdmin ? await tpoService.findTpoAuthByEmailAsync(email) : null;
      const isDbTpo = !isMasterAdmin && Boolean(tpoAuth);

      if (profileError) {
        console.warn('[syncProfileWithSupabase] Profile lookup notice:', profileError.message);
      }

      // If user was revoked in tpo_authorizations but profiles table still had is_tpo_admin = true,
      // clean up profiles table immediately so DB consistency is maintained!
      if (!isMasterAdmin && !isDbTpo && dbProfile?.is_tpo_admin) {
        try {
          await supabase.from('profiles').update({
            is_tpo_admin: false,
            college_id: null,
            role: 'user',
            updated_at: new Date().toISOString(),
          }).eq('id', userId);
        } catch {}
      }

      // Check database role column
      const dbRole = dbProfile?.role ? String(dbProfile.role).toLowerCase() : undefined;

      // 🛡️ ROLE HIERARCHY ENFORCEMENT:
      // ONLY whitelisted emails can EVER be ADMIN.
      // Verified active TPO coordinators get TPO_ADMIN.
      // ALL other users, students, etc. get strictly USER.
      let assignedRole: UserRole = 'USER';
      if (isMasterAdmin) {
        assignedRole = 'ADMIN';
      } else if (isDbTpo) {
        assignedRole = 'TPO_ADMIN';
      } else {
        assignedRole = 'USER';
      }

      const finalName = dbProfile?.name || rawName;
      const finalAvatar = dbProfile?.avatar_url || rawAvatar;

      // 🛡️ Automatic Database Self-Healing:
      // 1. If user is a verified Super Admin, ensure database row has role === 'admin'
      if (isMasterAdmin && userId) {
        if (!dbProfile || dbRole !== 'admin') {
          try {
            await supabase.from('profiles').upsert({
              id: userId,
              email: email,
              name: finalName || email.split('@')[0],
              role: 'admin',
              avatar_url: finalAvatar,
              updated_at: new Date().toISOString(),
            }, { onConflict: 'id' });
            console.log('[syncProfileWithSupabase] 🛡️ Super Admin privileges verified & self-healed in database.');
          } catch (healErr) {
            console.warn('[syncProfileWithSupabase] Admin self-heal notice:', healErr);
          }
        }
      } else if (!isMasterAdmin && userId && dbRole === 'admin') {
        // 2. If user is NOT a whitelisted Super Admin but has role === 'admin' in profiles,
        // IMMEDIATELY DEMOTE THEM TO 'user' in the database!
        try {
          await supabase.from('profiles').update({
            role: 'user',
            updated_at: new Date().toISOString(),
          }).eq('id', userId);
          console.log(`[syncProfileWithSupabase] 🔒 Non-whitelisted user (${email}) stripped of admin role in database.`);
        } catch (demoteErr) {
          console.warn('[syncProfileWithSupabase] Admin strip notice:', demoteErr);
        }
      } else if (!dbProfile && !profileError && userId && email) {
        // 3. New profile row creation for regular users
        try {
          await supabase.from('profiles').upsert({
            id: userId,
            email: email,
            name: finalName || email.split('@')[0],
            role: 'user', // strictly 'user'
            avatar_url: finalAvatar,
          }, { onConflict: 'id' });
        } catch (uErr) {
          console.warn('[syncProfileWithSupabase] Profile creation notice:', uErr);
        }
      }

      // Auto-heal TPO status in database profiles table if pre-authorized
      if (isDbTpo && userId && tpoAuth?.college_id && (!dbProfile?.is_tpo_admin || !dbProfile?.college_id)) {
        try {
          await supabase.from('profiles').update({
            is_tpo_admin: true,
            college_id: tpoAuth.college_id,
            updated_at: new Date().toISOString(),
          }).eq('id', userId);
        } catch (tpoErr) {
          console.warn('[syncProfileWithSupabase] TPO self-heal notice:', tpoErr);
        }
      }

      // 🏛️ Multi-Device Student College Resolution:
      let resolvedCollegeId: string | undefined = undefined;
      let resolvedRollNumber = dbProfile?.roll_number || null;
      let resolvedDepartment = dbProfile?.department || null;
      let resolvedBatchYear = dbProfile?.batch_year || null;
      let resolvedCollegeName = '';

      if (!isMasterAdmin && !isDbTpo && email) {
        const cleanEmail = email.trim().toLowerCase();
        // Live verification against check_student_college_entitlement RPC
        const liveEntitlement = await tpoService.verifyStudentEntitlementLive(cleanEmail);
        if (liveEntitlement?.isEntitled && liveEntitlement.collegeId) {
          resolvedCollegeId = liveEntitlement.collegeId;
          resolvedCollegeName = liveEntitlement.collegeName || '';

          // Fetch student record metadata if missing
          if (!resolvedRollNumber || !resolvedDepartment) {
            try {
              const { data: cs } = await supabase
                .from('college_students')
                .select('roll_number, department, batch_year')
                .eq('email', cleanEmail)
                .maybeSingle();
              if (cs) {
                resolvedRollNumber = cs.roll_number || resolvedRollNumber;
                resolvedDepartment = cs.department || resolvedDepartment;
                resolvedBatchYear = cs.batch_year || resolvedBatchYear;
              }
            } catch {}
          }

          // Sync verified college attributes to profiles table
          if (userId && resolvedCollegeId && dbProfile?.college_id !== resolvedCollegeId) {
            try {
              await supabase.from('profiles').update({
                college_id: resolvedCollegeId,
                roll_number: resolvedRollNumber,
                department: resolvedDepartment,
                batch_year: resolvedBatchYear,
                updated_at: new Date().toISOString(),
              }).eq('id', userId);
            } catch {}
          }
        } else {
          // 🛑 Student is NOT entitled (was removed by TPO, revoked, or expired)
          resolvedCollegeId = undefined;
          resolvedCollegeName = '';
          // Clean up any stale college link from profiles table
          if (userId && dbProfile?.college_id) {
            try {
              await supabase.from('profiles').update({
                college_id: null,
                roll_number: null,
                department: null,
                batch_year: null,
                updated_at: new Date().toISOString(),
              }).eq('id', userId);
            } catch {}
          }
        }
      }

      const finalCollegeId = tpoAuth?.college_id || (isDbTpo ? (dbProfile as any)?.college_id : resolvedCollegeId);
      const finalCollegeName = tpoAuth?.college_name || resolvedCollegeName;

      applyUserProfile(email, finalName, finalAvatar, assignedRole, {
        collegeId: finalCollegeId,
        collegeName: finalCollegeName,
        department: resolvedDepartment || (dbProfile as any)?.department,
        rollNumber: resolvedRollNumber || (dbProfile as any)?.roll_number,
        batchYear: resolvedBatchYear || (dbProfile as any)?.batch_year,
        isTpoAdmin: isDbTpo,
      });
    } catch (err) {
      console.warn('[syncProfileWithSupabase] Fallback profile resolution:', err);
      const isMasterAdmin = isSuperAdminEmail(email);
      const fallbackTpo = !isMasterAdmin ? tpoService.findTpoAuthByEmail(email) : null;
      const isFallbackTpo = Boolean(fallbackTpo);
      const fallbackStudentInfo = !isFallbackTpo ? tpoService.getStudentEntitlementInfo(email) : null;

      applyUserProfile(
        email,
        rawName,
        rawAvatar,
        isMasterAdmin ? 'ADMIN' : isFallbackTpo ? 'TPO_ADMIN' : 'USER',
        fallbackTpo ? {
          collegeId: fallbackTpo.college_id,
          collegeName: fallbackTpo.college_name,
          isTpoAdmin: true,
        } : fallbackStudentInfo ? {
          collegeId: fallbackStudentInfo.collegeId,
          collegeName: fallbackStudentInfo.collegeName,
          isTpoAdmin: false,
        } : undefined
      );
    }
  };

  // Sync Supabase Auth state dynamically (Google OAuth 2.0)
  useEffect(() => {
    let mounted = true;
    let lastSyncedUserId: string | null = null;
    let syncPromise: Promise<void> | null = null;

    const handleSessionSync = async (sessionUser: any) => {
      if (!sessionUser || !mounted) return;
      if (syncPromise) {
        await syncPromise;
        return;
      }
      const su = sessionUser;
      const userMeta = su.user_metadata || {};
      const appMeta = su.app_metadata || {};
      const email = su.email || userMeta.email || '';
      const name = userMeta.full_name || userMeta.name || (email ? email.split('@')[0] : 'User');
      const avatarUrl = userMeta.avatar_url || userMeta.picture;
      const appRole = appMeta.role;

      if (email && lastSyncedUserId !== su.id) {
        try {
          const prevCachedEmail = localStorage.getItem('prepunite_user_email');
          if (
            (lastSyncedUserId !== null && lastSyncedUserId !== su.id) ||
            (prevCachedEmail && prevCachedEmail.trim().toLowerCase() !== email.trim().toLowerCase())
          ) {
            clearLocalUserSessionState();
          }
        } catch {}
        lastSyncedUserId = su.id;
        syncPromise = (async () => {
          try {
            await syncProfileWithSupabase(su.id, email, name, avatarUrl, appRole);
            if (!mounted) return;
            dataStore.hydrateBookmarksFromSupabase(userMeta);
            progressService.fetchAndSyncFromSupabase(email);
            progressService.migrateGuestProgress(email);
            technicalService.fetchAndSyncFromSupabase(email);
            interviewService.fetchAndSyncFromSupabase(email);
          } finally {
            syncPromise = null;
          }
        })();
        await syncPromise;
      }

      if (window.location.search.includes('code=') || (window.location.hash && window.location.hash.includes('access_token'))) {
        try {
          const url = new URL(window.location.href);
          url.searchParams.delete('code');
          url.hash = '';
          const cleanUrl = url.pathname + (url.search ? url.search : '');
          window.history.replaceState(null, '', cleanUrl);
        } catch {
          window.history.replaceState(null, '', window.location.pathname);
        }
      }
    };

    async function checkInitialSession() {
      try {
        if (typeof window !== 'undefined' && window.location.hash.includes('mf_google_id_token=')) {
          const hashParams = new URLSearchParams(window.location.hash.slice(1));
          const idToken = hashParams.get('mf_google_id_token');
          const nonce = hashParams.get('mf_google_nonce') || undefined;
          try {
            const cleanUrl = window.location.pathname + window.location.search;
            window.history.replaceState(null, '', cleanUrl);
          } catch {}

          if (idToken) {
            const { data: idData, error: idError } = await supabase.auth.signInWithIdToken({
              provider: 'google',
              token: idToken,
              nonce,
            });
            if (idError) {
              console.warn('[AuthProvider] Google ID token sign-in notice:', idError.message);
            } else if (mounted && idData?.session?.user) {
              await handleSessionSync(idData.session.user);
              return;
            }
          }
        }

        const { data: { session } } = await supabase.auth.getSession();
        if (mounted && session?.user) {
          await handleSessionSync(session.user);
        }
      } catch (err) {
        console.warn('[AuthProvider] Supabase session check notice:', err);
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    checkInitialSession();

    // Multi-tab session synchronization listener
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'prepunite_user_email' && !e.newValue) {
        setUser(GUEST_USER);
        setRole('GUEST');
        setIsLoading(false);
      }
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageChange);
    }

    // Listen to live Auth State Changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;
      if (session?.user) {
        await handleSessionSync(session.user);
      } else if (event === 'SIGNED_OUT') {
        lastSyncedUserId = null;
        setUser(GUEST_USER);
        setRole('GUEST');
        clearLocalUserSessionState();
      }
      if (mounted) setIsLoading(false);
    });

    return () => {
      mounted = false;
      if (typeof window !== 'undefined') {
        window.removeEventListener('storage', handleStorageChange);
      }
      subscription?.unsubscribe();
    };
  }, []);

  const getAppOrigin = () => {
    if (typeof window !== 'undefined' && window.location.origin) {
      return window.location.origin;
    }
    return 'https://prepunite.com';
  };

  // 1-Click Google OAuth 2.0 Sign In Handler
  const signInWithGoogle = async (customRedirect?: string) => {
    try {
      const origin = getAppOrigin();
      let targetPath = customRedirect;
      if (!targetPath && typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        targetPath = params.get('redirectTo') || undefined;
      }
      const safePath = sanitizeRedirectPath(targetPath);
      const redirectUrl = `${origin}${safePath}`;

      // Use first-party mockfolder.com OAuth callback when configured in Vercel
      try {
        const checkRes = await fetch('/api/auth/google?mode=check', { cache: 'no-store' });
        if (checkRes.ok) {
          const checkJson = await checkRes.json();
          if (checkJson?.enabled) {
            window.location.assign(`/api/auth/google?redirectTo=${encodeURIComponent(safePath)}`);
            return { error: null };
          }
        }
      } catch {
        // Fallback to standard Supabase OAuth below
      }

      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: 'offline',
            prompt: 'select_account',
          },
        },
      });

      if (error) {
        console.warn('[signInWithGoogle] OAuth notice:', error.message);
        return { error: error.message };
      }
      return { error: null };
    } catch (err: any) {
      console.warn('[signInWithGoogle] Error:', err);
      return { error: err.message || 'Failed to initiate Google OAuth' };
    }
  };

  // 1-Click GitHub OAuth 2.0 Sign In Handler
  const signInWithGithub = async (customRedirect?: string) => {
    try {
      const origin = getAppOrigin();
      let targetPath = customRedirect;
      if (!targetPath && typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        targetPath = params.get('redirectTo') || undefined;
      }
      const safePath = sanitizeRedirectPath(targetPath);
      const redirectUrl = `${origin}${safePath}`;

      // Use first-party mockfolder.com OAuth callback when configured in Vercel
      try {
        const checkRes = await fetch('/api/auth/google?mode=check', { cache: 'no-store' });
        if (checkRes.ok) {
          const checkJson = await checkRes.json();
          if (checkJson?.enabled) {
            window.location.assign(`/api/auth/google?redirectTo=${encodeURIComponent(safePath)}`);
            return { error: null };
          }
        }
      } catch {
        // Fallback to standard Supabase OAuth below
      }

      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: redirectUrl,
        },
      });

      if (error) return { error: error.message };
      return { error: null };
    } catch (err: any) {
      return { error: err.message || 'Failed to initiate GitHub OAuth' };
    }
  };

  // Email & Password Sign In
  const signInWithEmail = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      if (data?.user?.email) {
        const cleanEmail = email.trim().toLowerCase();
        const isMasterAdmin = isSuperAdminEmail(cleanEmail);
        const tpoAuth = !isMasterAdmin ? await tpoService.findTpoAuthByEmailAsync(cleanEmail) : null;
        const name = data.user.user_metadata?.full_name || cleanEmail.split('@')[0];
        const assignedRole: UserRole = isMasterAdmin ? 'ADMIN' : tpoAuth ? 'TPO_ADMIN' : 'USER';
        applyUserProfile(cleanEmail, name, undefined, assignedRole, tpoAuth ? {
          collegeId: tpoAuth.college_id,
          collegeName: tpoAuth.college_name,
          isTpoAdmin: true,
        } : undefined);
      }
      return { error: null, data };
    } catch (err: any) {
      return { error: err.message || 'Invalid login credentials' };
    }
  };

  // Email & Password Sign Up
  const signUpWithEmail = async (email: string, password: string, fullName: string) => {
    try {
      const origin = getAppOrigin();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            name: fullName,
          },
          emailRedirectTo: `${origin}/dashboard`,
        },
      });
      if (error) throw error;
      return { error: null, data };
    } catch (err: any) {
      return { error: err.message || 'Sign up failed' };
    }
  };

  // Password Reset Email
  const resetPassword = async (email: string) => {
    try {
      const origin = getAppOrigin();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${origin}/dashboard`,
      });
      if (error) throw error;
      return { error: null };
    } catch (err: any) {
      return { error: err.message || 'Password reset request failed' };
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.warn('[logout] Notice:', err);
    } finally {
      setUser(GUEST_USER);
      setRole('GUEST');
      clearLocalUserSessionState();
    }
  };

  const isEffectiveAdmin = isSuperAdminEmail(user?.email);
  const isEffectiveTpo = !isEffectiveAdmin && role === 'TPO_ADMIN' && Boolean(user?.isTpoAdmin);
  const effectiveRole: UserRole = isEffectiveAdmin ? 'ADMIN' : isEffectiveTpo ? 'TPO_ADMIN' : (role === 'GUEST' ? 'GUEST' : 'USER');

  return (
    <AuthContext.Provider
      value={{
        user: user ? { ...user, role: effectiveRole, isTpoAdmin: isEffectiveTpo } : null,
        role: effectiveRole,
        isAuthenticated: effectiveRole !== 'GUEST',
        isAdmin: isEffectiveAdmin,
        isTpoAdmin: isEffectiveTpo,
        isGuest: effectiveRole === 'GUEST',
        isLoading,
        signInWithGoogle,
        signInWithGithub,
        signInWithEmail,
        signUpWithEmail,
        resetPassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
