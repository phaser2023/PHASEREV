import Link from "next/link";
import { ArrowRight, Calendar, Dumbbell, Flame } from "lucide-react";
import { revRoutes } from "@/constants/routes";

interface WorkoutSummaryProps {
  lastWorkout: string;
  duration: string;
  calories: number;
  nextSession: string;
  nextTime: string;
  weeklyCompleted: number;
  weeklyTarget: number;
}

export function WorkoutSummarySection({
  lastWorkout,
  duration,
  calories,
  nextSession,
  nextTime,
  weeklyCompleted,
  weeklyTarget,
}: WorkoutSummaryProps) {
  const pct = Math.min(100, (weeklyCompleted / weeklyTarget) * 100);

  return (
    <div className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-5 shadow-[var(--rev-shadow)] sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--rev-accent-soft)]">
          <Dumbbell className="h-5 w-5 text-[var(--rev-accent)]" />
        </div>
        <div>
          <h4 className="font-semibold text-[var(--rev-text)]">Workout summary</h4>
          <p className="text-sm text-[var(--rev-muted)]">Stay on your plan</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-[var(--rev-surface-soft)] p-4">
          <p className="text-xs font-medium text-[var(--rev-muted)]">Last session</p>
          <p className="mt-1 font-semibold text-[var(--rev-text)]">{lastWorkout}</p>
          <p className="mt-1 text-sm text-[var(--rev-muted)]">
            {duration} · {calories} kcal
          </p>
        </div>

        <div className="rounded-2xl bg-[var(--rev-surface-soft)] p-4">
          <p className="flex items-center gap-1.5 text-xs font-medium text-[var(--rev-muted)]">
            <Calendar className="h-3.5 w-3.5" />
            Next up
          </p>
          <p className="mt-1 font-semibold text-[var(--rev-text)]">{nextSession}</p>
          <p className="mt-1 text-sm text-[var(--rev-muted)]">{nextTime}</p>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="flex items-center gap-1.5 font-medium text-[var(--rev-muted)]">
            <Flame className="h-4 w-4 text-[var(--rev-accent)]" />
            This week
          </span>
          <span className="font-semibold text-[var(--rev-text)]">
            {weeklyCompleted}/{weeklyTarget} workouts
          </span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-[var(--rev-surface-soft)]">
          <div
            className="h-full rounded-full bg-[var(--rev-accent)] transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <Link
        href={revRoutes.workouts}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--rev-accent)] transition-colors hover:text-[var(--rev-accent-strong)]"
      >
        Open workouts
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
