"use client";

import { mockWeeklyOverview } from "@/constants/physical-data";
import { usePhysicalTrainingStore } from "@/stores/physical-training-store";

export function WeeklyTraining() {
  const setActiveTab = usePhysicalTrainingStore((s) => s.setActiveTab);
  const openHistoryDetail = usePhysicalTrainingStore((s) => s.openHistoryDetail);
  const history = usePhysicalTrainingStore((s) => s.history);

  return (
    <div className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-3 shadow-[var(--rev-shadow)] sm:p-4">
      <div className="mb-3 flex items-center justify-between px-1">
        <p className="text-sm font-semibold text-[var(--rev-text)]">This week</p>
        <p className="text-xs text-[var(--rev-muted)]">Tap a day for details</p>
      </div>
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {mockWeeklyOverview.map((day) => {
          const clickable = day.status === "completed" || day.status === "today";
          const isToday = day.status === "today";
          const done = day.status === "completed";
          return (
            <button
              key={day.day}
              type="button"
              className={`flex flex-col items-center gap-1.5 rounded-2xl px-1 py-2.5 transition-colors ${
                isToday
                  ? "bg-[var(--rev-accent-soft)]"
                  : "hover:bg-[var(--rev-surface-soft)]"
              } disabled:cursor-default disabled:hover:bg-transparent`}
              disabled={!clickable}
              onClick={() => {
                if (day.status === "completed" && history[0]) {
                  openHistoryDetail(history[0].id);
                }
                if (day.status === "today") {
                  setActiveTab("workouts");
                }
              }}
              title={day.workout ?? "Rest"}
            >
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--rev-muted)]">
                {day.day.slice(0, 1)}
              </span>
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                  done
                    ? "bg-[var(--rev-accent)] text-white"
                    : isToday
                      ? "border-2 border-[var(--rev-accent)] text-[var(--rev-accent-strong)]"
                      : day.status === "rest"
                        ? "bg-[var(--rev-surface-soft)] text-[var(--rev-muted)]"
                        : "bg-[var(--rev-surface-soft)] text-[var(--rev-text)]"
                }`}
              >
                {done ? "✓" : isToday ? "·" : day.status === "rest" ? "—" : ""}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
