export interface WeeklyStreakDay {
  dayName: 'M' | 'T' | 'W' | 'T' | 'F' | 'S' | 'S';
  dateStr: string;
  isCompleted: boolean;
  isToday: boolean;
  isFuture: boolean;
}

export interface DailyStreakState {
  currentStreak: number;
  longestStreak: number;
  isPracticedToday: boolean;
  lastActiveDate: string | null;
  totalActiveDays: number;
  weeklyDays: WeeklyStreakDay[];
}

export function formatLocalDate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(dateStr: string, offsetDays: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d + offsetDays);
  return formatLocalDate(dt);
}

export function buildWeeklyCalendar(activeDateSet: Set<string>, todayStr: string): WeeklyStreakDay[] {
  const dayNames: ('M' | 'T' | 'W' | 'T' | 'F' | 'S' | 'S')[] = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const [y, m, d] = todayStr.split('-').map(Number);
  const todayObj = new Date(y, m - 1, d);
  const mondayOffset = (todayObj.getDay() + 6) % 7;
  const mondayStr = addDays(todayStr, -mondayOffset);

  return dayNames.map((dayName, idx) => {
    const dateStr = addDays(mondayStr, idx);
    return {
      dayName,
      dateStr,
      isCompleted: activeDateSet.has(dateStr),
      isToday: dateStr === todayStr,
      isFuture: dateStr > todayStr,
    };
  });
}

export function computeStreakStateFromDates(
  dates: string[],
  todayStr = formatLocalDate(new Date())
): DailyStreakState {
  const activeSet = new Set(dates);
  const sorted = Array.from(activeSet).sort().reverse();
  const isPracticedToday = activeSet.has(todayStr);
  const yesterdayStr = addDays(todayStr, -1);

  let currentStreak = 0;
  if (isPracticedToday || activeSet.has(yesterdayStr)) {
    let cursor = isPracticedToday ? todayStr : yesterdayStr;
    while (activeSet.has(cursor)) {
      currentStreak += 1;
      cursor = addDays(cursor, -1);
    }
  }

  let longestStreak = 0;
  const asc = [...sorted].reverse();
  let run = 0;
  let prev: string | null = null;
  for (const dt of asc) {
    if (prev && addDays(prev, 1) === dt) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prev = dt;
  }

  return {
    currentStreak,
    longestStreak: Math.max(longestStreak, currentStreak),
    isPracticedToday,
    lastActiveDate: sorted[0] || null,
    totalActiveDays: sorted.length,
    weeklyDays: buildWeeklyCalendar(activeSet, todayStr),
  };
}
