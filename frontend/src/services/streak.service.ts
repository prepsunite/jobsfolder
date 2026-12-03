import { supabase } from '@/lib/supabase';
import { GUEST_EMAIL } from '@/contexts/AuthContext';
import {
  formatLocalDate,
  buildWeeklyCalendar,
  computeStreakStateFromDates,
  type WeeklyStreakDay,
  type DailyStreakState,
} from '@/utils/streakCalc';

export { buildWeeklyCalendar, computeStreakStateFromDates };
export type { WeeklyStreakDay, DailyStreakState };

const STREAK_DATES_PREFIX = 'prepunite_user_activity_dates_';

function getDatesKey(userEmail?: string): string {
  const clean = userEmail ? userEmail.trim().toLowerCase() : GUEST_EMAIL;
  return `${STREAK_DATES_PREFIX}${clean}`;
}

function readLocalDates(userEmail?: string): string[] {
  try {
    const raw = localStorage.getItem(getDatesKey(userEmail));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? Array.from(new Set(parsed.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d))))
      : [];
  } catch {
    return [];
  }
}

function writeLocalDates(dates: string[], userEmail?: string): void {
  try {
    const unique = Array.from(new Set(dates)).sort().reverse().slice(0, 120);
    localStorage.setItem(getDatesKey(userEmail), JSON.stringify(unique));
  } catch {
    // Ignore storage quota errors
  }
}

export const streakService = {
  async recordDailyActivity(userEmail?: string): Promise<{ state: DailyStreakState; extendedToday: boolean }> {
    const todayStr = formatLocalDate(new Date());
    const existingDates = readLocalDates(userEmail);
    const alreadyHadToday = existingDates.includes(todayStr);

    if (!alreadyHadToday) {
      existingDates.push(todayStr);
      writeLocalDates(existingDates, userEmail);
    }

    let state = computeStreakStateFromDates(existingDates, todayStr);
    let extendedToday = !alreadyHadToday;

    if (userEmail && userEmail !== GUEST_EMAIL) {
      try {
        const { data, error } = await supabase.rpc('record_daily_practice_streak', {
          p_local_date: todayStr,
        });
        if (!error && data && data.ok) {
          extendedToday = Boolean(data.extended_today) || extendedToday;
          state = {
            ...state,
            currentStreak: Math.max(state.currentStreak, Number(data.current_streak) || 0),
            longestStreak: Math.max(state.longestStreak, Number(data.longest_streak) || 0),
            totalActiveDays: Math.max(state.totalActiveDays, Number(data.total_active_days) || 0),
            lastActiveDate: data.last_active_date || state.lastActiveDate,
          };
        }
      } catch {
        // Keep local state resilient if migration isn't applied yet
      }
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('prepunite_streak_updated', { detail: { state, extendedToday } }));
    }

    return { state, extendedToday };
  },

  async getStreakState(userEmail?: string): Promise<DailyStreakState> {
    const todayStr = formatLocalDate(new Date());
    const localDates = readLocalDates(userEmail);

    if (userEmail && userEmail !== GUEST_EMAIL) {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const uid = sessionData?.session?.user?.id;
        if (uid) {
          const { data, error } = await supabase
            .from('user_daily_streaks')
            .select('current_streak, longest_streak, total_active_days, last_active_date, active_dates')
            .eq('user_id', uid)
            .maybeSingle();

          if (!error && data) {
            const dbDates = Array.isArray(data.active_dates) ? data.active_dates.map(String) : [];
            const merged = Array.from(new Set([...localDates, ...dbDates]));
            writeLocalDates(merged, userEmail);
            const computed = computeStreakStateFromDates(merged, todayStr);
            return {
              ...computed,
              currentStreak: Math.max(computed.currentStreak, Number(data.current_streak) || 0),
              longestStreak: Math.max(computed.longestStreak, Number(data.longest_streak) || 0),
              totalActiveDays: Math.max(computed.totalActiveDays, Number(data.total_active_days) || 0),
              lastActiveDate: data.last_active_date || computed.lastActiveDate,
            };
          }
        }
      } catch {
        // Fallback to local computation
      }
    }

    return computeStreakStateFromDates(localDates, todayStr);
  },
};
