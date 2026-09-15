"use client";

import { usePhysicalTrainingStore } from "@/stores/physical-training-store";

export function SessionComplete() {
  const sessionComplete = usePhysicalTrainingStore((s) => s.sessionComplete);
  const lastSummary = usePhysicalTrainingStore((s) => s.lastSummary);
  const dismissSessionComplete = usePhysicalTrainingStore((s) => s.dismissSessionComplete);
  const setActiveTab = usePhysicalTrainingStore((s) => s.setActiveTab);
  const openHistoryDetail = usePhysicalTrainingStore((s) => s.openHistoryDetail);
  const history = usePhysicalTrainingStore((s) => s.history);

  if (!sessionComplete || !lastSummary) return null;

  return (
    <section className="phys-section-gap-tight" aria-labelledby="session-complete-heading">
      <div className="phys-container">
        <div className="phys-panel phys-panel-active overflow-hidden">
          <div className="border-b border-[var(--phys-border)] px-5 py-5 sm:px-6">
            <p className="text-sm font-medium text-[var(--rev-accent)]" id="session-complete-heading">
              Nice work
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--rev-text)] sm:text-3xl">
              Session complete
            </h2>
            <p className="mt-1 text-sm text-[var(--rev-muted)]">{lastSummary.name}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-4 sm:px-6">
            {[
              { label: "Time", value: `${lastSummary.durationMin} min` },
              { label: "Sets", value: String(lastSummary.sets) },
              { label: "Volume", value: `${lastSummary.volumeKg.toLocaleString()} kg` },
              { label: "PRs", value: `+${lastSummary.prs}` },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-[var(--rev-surface-soft)] px-3 py-3"
              >
                <p className="text-xs font-medium text-[var(--rev-muted)]">{item.label}</p>
                <p className="mt-1 text-lg font-bold tabular-nums text-[var(--rev-text)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--phys-border)] px-5 py-3 text-sm text-[var(--rev-muted)] sm:px-6">
            <p>
              Volume{" "}
              <span className="font-semibold text-[var(--rev-accent-strong)]">
                +{lastSummary.volumeDeltaPercent}%
              </span>
            </p>
            <p>
              Streak{" "}
              <span className="font-semibold text-[var(--rev-accent-strong)]">
                {lastSummary.streak} days
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-[var(--phys-border)] px-5 py-4 sm:px-6">
            <button
              type="button"
              className="phys-btn phys-btn-primary"
              onClick={() => {
                const latest = history[0];
                if (latest) openHistoryDetail(latest.id);
                dismissSessionComplete();
              }}
            >
              View session
            </button>
            <button
              type="button"
              className="phys-btn phys-btn-secondary"
              onClick={() => {
                dismissSessionComplete();
                setActiveTab("progress");
              }}
            >
              What&apos;s next
            </button>
            <button
              type="button"
              className="phys-btn phys-btn-ghost"
              onClick={dismissSessionComplete}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
