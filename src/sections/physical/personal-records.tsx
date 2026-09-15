"use client";

import { useState } from "react";
import { mockPersonalRecords } from "@/constants/physical-data";
import type { PersonalRecord } from "@/types/physical-training";

const categories: { id: PersonalRecord["category"] | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "weight", label: "Weight" },
  { id: "rep", label: "Reps" },
  { id: "1rm", label: "1RM" },
];

export function PersonalRecords() {
  const [category, setCategory] = useState<(typeof categories)[number]["id"]>("all");
  const records =
    category === "all"
      ? mockPersonalRecords
      : mockPersonalRecords.filter((pr) => pr.category === category);

  return (
    <section className="phys-section-gap-tight" aria-labelledby="prs-heading">
      <div className="phys-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-sm font-semibold text-[var(--rev-text)]" id="prs-heading">
            Personal records
          </p>
          <div className="flex flex-wrap gap-1">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`phys-btn ${category === c.id ? "phys-btn-primary" : "phys-btn-ghost"}`}
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {records.length === 0 ? (
          <div className="phys-empty mt-4">
            <p className="font-display text-lg uppercase">No records in this category</p>
            <p className="mt-2 text-sm text-[var(--phys-text-secondary)]">
              Hit a new best to populate this list.
            </p>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-[var(--phys-border)] border border-[var(--phys-border)]">
            {records.map((pr) => (
              <div
                key={pr.id}
                className="flex flex-col gap-2 bg-[var(--phys-bg-panel)] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div>
                  <p className="font-display text-sm uppercase tracking-wide">
                    {pr.exerciseName}
                  </p>
                  <p className="phys-meta mt-1">
                    {pr.category} · {pr.mode}
                    {pr.date ? ` · ${pr.date}` : ""}
                  </p>
                  {pr.previous && (
                    <p className="mt-1 text-xs text-[var(--phys-text-secondary)]">
                      Previous {pr.previous}
                    </p>
                  )}
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-display text-lg tabular-nums tracking-wide text-[var(--phys-accent-bright)]">
                    {pr.display}
                  </p>
                  {pr.improvement && (
                    <p className="phys-progress-badge mt-1">{pr.improvement}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
