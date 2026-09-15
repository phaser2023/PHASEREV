"use client";

import { mockMuscleDistribution } from "@/constants/physical-data";

export function MuscleDistribution({
  items = mockMuscleDistribution,
  compact = false,
}: {
  items?: { muscle: string; percent: number }[];
  compact?: boolean;
}) {
  const sorted = [...items].sort((a, b) => b.percent - a.percent);
  const most = sorted[0];
  const least = sorted[sorted.length - 1];

  return (
    <div className={compact ? "" : "phys-panel px-4 py-5 sm:px-5"}>
      {!compact && (
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="phys-eyebrow mb-1">Muscle distribution</p>
            <p className="text-sm text-[var(--phys-text-secondary)]">
              Where your volume is going.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <div>
              <p className="phys-meta">Most trained</p>
              <p className="font-display text-sm uppercase tracking-wide text-[var(--phys-accent-bright)]">
                {most?.muscle}
              </p>
            </div>
            <div>
              <p className="phys-meta">Least trained</p>
              <p className="font-display text-sm uppercase tracking-wide">{least?.muscle}</p>
            </div>
          </div>
        </div>
      )}

      <ul className="space-y-3">
        {sorted.map((item) => (
          <li key={item.muscle}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="font-display text-xs uppercase tracking-wide">{item.muscle}</span>
              <span className="phys-meta tabular-nums">{item.percent}%</span>
            </div>
            <div className="phys-skill-track h-[3px]">
              <div className="phys-skill-fill" style={{ width: `${item.percent}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
