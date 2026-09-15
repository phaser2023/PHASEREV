"use client";

import { mockWeeklySnapshot } from "@/constants/physical-data";

export function TrainingSnapshot() {
  const snap = mockWeeklySnapshot;

  const items = [
    { label: "Workouts", value: String(snap.workouts) },
    { label: "Sets", value: String(snap.sets) },
    { label: "Volume", value: `${(snap.volumeKg / 1000).toFixed(1)}k` },
    { label: "Streak", value: `${snap.streak}d` },
  ];

  return (
    <div className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-1 shadow-[var(--rev-shadow)]">
      <div className="grid grid-cols-4 divide-x divide-[var(--rev-border)]">
        {items.map((item) => (
          <div key={item.label} className="px-2 py-3 text-center sm:px-3 sm:py-3.5">
            <p className="text-[11px] font-medium text-[var(--rev-muted)] sm:text-xs">
              {item.label}
            </p>
            <p className="mt-1 text-base font-bold tabular-nums tracking-tight text-[var(--rev-text)] sm:text-lg">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
