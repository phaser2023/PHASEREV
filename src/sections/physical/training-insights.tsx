"use client";

import { mockTrainingInsights } from "@/constants/physical-data";

export function TrainingInsights() {
  const insights = mockTrainingInsights.slice(0, 3);

  return (
    <div className="pb-2">
      <section aria-labelledby="insights-heading">
        <div className="phys-container">
          <h3 className="sr-only" id="insights-heading">
            Insights
          </h3>
          <div className="divide-y divide-[var(--rev-border)] overflow-hidden rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] shadow-[var(--rev-shadow)]">
            {insights.map((insight) => (
              <article key={insight.id} className="px-4 py-4 sm:px-5">
                <p className="text-sm font-semibold text-[var(--rev-accent)]">{insight.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--rev-text)]">
                  {insight.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
