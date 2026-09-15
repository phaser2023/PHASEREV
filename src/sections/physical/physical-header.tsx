"use client";

import { useMemberAccess } from "@/hooks/use-member-access";
import {
  formatTodayDate,
  usePhysicalTrainingStore,
} from "@/stores/physical-training-store";

export function PhysicalHeader() {
  const { firstName } = useMemberAccess();
  const workout = usePhysicalTrainingStore((s) => s.workout);
  const isActive = usePhysicalTrainingStore((s) => s.isActive);
  const sessionComplete = usePhysicalTrainingStore((s) => s.sessionComplete);
  const startWorkout = usePhysicalTrainingStore((s) => s.startWorkout);
  const setBuilderOpen = usePhysicalTrainingStore((s) => s.setBuilderOpen);
  const setActiveTab = usePhysicalTrainingStore((s) => s.setActiveTab);
  const { day, date } = formatTodayDate();

  if (isActive || sessionComplete) return null;

  const dayLabel = day.charAt(0) + day.slice(1).toLowerCase();
  const name = firstName ? `, ${firstName}` : "";

  return (
    <header className="phys-section-gap-tight">
      <div className="phys-container">
        <div className="phys-panel px-4 py-5 sm:px-6 sm:py-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 text-left">
              <p className="text-sm text-[var(--rev-muted)]">
                {dayLabel} · {date}
                {name}
              </p>
              <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-[var(--rev-text)] sm:text-3xl">
                {workout.label || workout.name}
              </h1>
              <p className="mt-2 text-base text-[var(--rev-muted)]">
                {workout.focus ?? "Today’s plan"} · {workout.estimatedMinutes} min ·{" "}
                {workout.exerciseCount} exercises
              </p>
            </div>

            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
              <button
                type="button"
                className="phys-btn phys-btn-primary w-full min-h-12 px-6 text-base sm:w-auto"
                onClick={startWorkout}
              >
                Start workout
              </button>
              <button
                type="button"
                className="phys-btn phys-btn-ghost w-full sm:w-auto"
                onClick={() => {
                  setActiveTab("exercises");
                  setBuilderOpen(true);
                }}
              >
                Change plan
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
