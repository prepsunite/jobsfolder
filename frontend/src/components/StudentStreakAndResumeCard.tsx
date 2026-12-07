import { useEffect } from 'react';
import { Link } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Flame, Clock, ArrowRight, Trophy } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { streakService, type DailyStreakState } from '@/services/streak.service';
import { analyticsService, type ResumeTargetInfo } from '@/services/analytics.service';
import { getModuleLabel } from '@/utils/moduleTaxonomy';

interface StudentStreakAndResumeCardProps {
  showResume?: boolean;
}

export default function StudentStreakAndResumeCard({ showResume = true }: StudentStreakAndResumeCardProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    const handleStreakUpdate = () => {
      queryClient.invalidateQueries({ queryKey: ['student-daily-streak', user?.email] });
    };
    window.addEventListener('prepunite_streak_updated', handleStreakUpdate);
    return () => window.removeEventListener('prepunite_streak_updated', handleStreakUpdate);
  }, [queryClient, user?.email]);

  const { data: streak } = useQuery<DailyStreakState>({
    queryKey: ['student-daily-streak', user?.email],
    queryFn: () => streakService.getStreakState(user?.email),
    staleTime: 30 * 1000,
  });

  const { data: resumeTarget } = useQuery<ResumeTargetInfo | null>({
    queryKey: ['student-resume-target', user?.id],
    queryFn: () => analyticsService.getStudentResumeTarget(),
    enabled: showResume,
    staleTime: 30 * 1000,
  });

  if (!streak && !resumeTarget) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Universal Daily Streak & 7-Day Calendar */}
      <div className="lg:col-span-2 rounded-2xl p-4 sm:p-5 border border-slate-300 dark:border-[#24262c] bg-white dark:bg-[#141518] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
              streak?.isPracticedToday
                ? 'bg-gradient-to-tr from-[#FD4A32] to-amber-500 text-white border-orange-400 shadow-sm shadow-orange-500/20'
                : 'bg-[#FD4A32]/10 text-[#FD4A32] border-[#FD4A32]/20'
            }`}
          >
            <Flame className="w-6 h-6" />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-display text-lg font-black text-[#121417] dark:text-white">
                {streak?.currentStreak ?? 0} Day Streak
              </span>
              {streak?.isPracticedToday ? (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                  Practiced Today
                </span>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                  Solve 1 Q Today
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-xs text-[#868E96] dark:text-[#A1A1AA]">
              <span className="inline-flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-amber-500" />
                Best: {streak?.longestStreak ?? 0}d
              </span>
              {resumeTarget && resumeTarget.weeklyActiveMinutes > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-500" />
                  {resumeTarget.weeklyActiveMinutes}m studied (7d)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 7-Day Micro Calendar */}
        {streak?.weeklyDays && (
          <div className="flex items-center gap-1.5 sm:gap-2">
            {streak.weeklyDays.map((day) => (
              <div key={day.dateStr} className="flex flex-col items-center gap-1">
                <div
                  title={day.dateStr}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-extrabold transition-all ${
                    day.isCompleted
                      ? 'bg-[#FD4A32] text-white shadow-xs shadow-orange-500/25'
                      : day.isToday
                        ? 'bg-[#FD4A32]/10 text-[#FD4A32] border-2 border-[#FD4A32]'
                        : day.isFuture
                          ? 'bg-slate-100 dark:bg-[#1b1c20] border border-slate-300/70 dark:border-transparent text-gray-500 dark:text-gray-600'
                          : 'bg-slate-100 dark:bg-[#1e2025] border border-slate-300/80 dark:border-transparent text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {day.dayName}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Continue Where You Left Off Card */}
      {showResume && (
        <div className="rounded-2xl p-4 sm:p-5 border border-slate-300 dark:border-[#24262c] bg-white dark:bg-[#141518] shadow-xs flex flex-col justify-between gap-3">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#FD4A32]">
              Continue Learning
            </span>
            <p className="text-sm font-bold text-[#121417] dark:text-white truncate">
              {resumeTarget?.moduleId ? getModuleLabel(resumeTarget.moduleId) : 'Start Your First Practice Session'}
            </p>
            <p className="text-[11px] text-[#868E96] dark:text-[#A1A1AA]">
              {resumeTarget?.lastPath
                ? 'Jump straight back to your last active track.'
                : 'Pick Aptitude, SQL Lab, or Programming 150 to start your streak.'}
            </p>
          </div>
          <Link
            to={resumeTarget?.lastPath || '/technical?track=programming-150'}
            className="inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#121417] dark:bg-[#FD4A32] hover:opacity-95 text-white text-xs font-bold transition-opacity"
          >
            <span>{resumeTarget?.lastPath ? 'Resume Session' : 'Start Practicing'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
