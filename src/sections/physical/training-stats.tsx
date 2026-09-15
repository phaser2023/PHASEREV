"use client";

import { mockTrainingMetrics } from "@/constants/physical-data";
import { useMemberAccess } from "@/hooks/use-member-access";

export function TrainingStats() {
  const { isMember } = useMemberAccess();

  if (!isMember) {
    return (
      <section className="phys-section-gap-tight" aria-labelledby="stats-heading">
        <div className="phys-container">
          <p className="phys-eyebrow mb-2" id="stats-heading">
            Your numbers
          </p>
          <div className="phys-empty">
            <p className="font-display text-lg uppercase tracking-wide">No training data yet.</p>
            <p className="mt-2 text-sm text-[var(--phys-text-secondary)]">
              Start your first workout and PHASEREV will build your training history from there.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="phys-section-gap-tight" aria-labelledby="stats-heading">
      <div className="phys-container">
        <p className="phys-eyebrow mb-6" id="stats-heading">
          Your numbers.
        </p>
        <div className="grid grid-cols-2 gap-px border border-[var(--phys-border)] bg-[var(--phys-border)] sm:grid-cols-3 lg:grid-cols-6">
          {mockTrainingMetrics.map((metric) => (
            <div key={metric.id} className="bg-[var(--phys-bg-panel)] px-4 py-5 sm:px-5">
              <p className="phys-meta mb-3">{metric.label}</p>
              <p className="phys-stat-value">{metric.value}</p>
              {metric.unit && (
                <p className="phys-meta mt-1">{metric.unit}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
