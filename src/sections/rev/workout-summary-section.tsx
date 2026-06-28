import { Calendar, Flame, Dumbbell } from "lucide-react";
import { GlassCard } from "@/components/cards/glass-card";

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
  const pct = (weeklyCompleted / weeklyTarget) * 100;

  return (
    <GlassCard>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-green/10">
          <Dumbbell className="h-5 w-5 text-accent-green" />
        </div>
        <h3 className="font-semibold">Workout Summary</h3>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <p className="text-sm text-text-secondary">Last session</p>
          <p className="font-medium">{lastWorkout}</p>
          <p className="text-sm text-text-secondary">
            {duration} · {calories} kcal
          </p>
        </div>

        <div className="border-t border-white/10 pt-4">
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Calendar className="h-4 w-4" />
            Next: {nextSession}
          </div>
          <p className="mt-1 text-sm">{nextTime}</p>
        </div>

        <div className="border-t border-white/10 pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1 text-text-secondary">
              <Flame className="h-4 w-4 text-accent-green" />
              Weekly goal
            </span>
            <span className="font-mono">
              {weeklyCompleted}/{weeklyTarget}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-accent-green transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
