"use client";

import { usePhysicalTrainingStore } from "@/stores/physical-training-store";
import { MuscleDistribution } from "./muscle-distribution";

export function WorkoutHistory() {
  const history = usePhysicalTrainingStore((s) => s.history);
  const openHistoryDetail = usePhysicalTrainingStore((s) => s.openHistoryDetail);
  const selectedHistoryId = usePhysicalTrainingStore((s) => s.selectedHistoryId);
  const closeHistoryDetail = usePhysicalTrainingStore((s) => s.closeHistoryDetail);
  const selected = history.find((h) => h.id === selectedHistoryId);

  return (
    <>
      <div>
        <h2 className="sr-only" id="history-heading">
          Recent sessions
        </h2>
        {history.length === 0 ? (
          <div className="phys-empty">
            <p className="text-lg font-semibold text-[var(--rev-text)]">No workouts yet</p>
            <p className="mt-2 text-sm text-[var(--rev-muted)]">
              Finish your first session and it will show up here.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] shadow-[var(--rev-shadow)]">
            {history.map((entry, index) => (
              <button
                key={entry.id}
                type="button"
                className={`flex w-full flex-col gap-2 px-4 py-4 text-left transition-colors hover:bg-[var(--rev-surface-soft)] sm:flex-row sm:items-center sm:justify-between sm:px-5 ${
                  index > 0 ? "border-t border-[var(--rev-border)]" : ""
                }`}
                onClick={() => openHistoryDetail(entry.id)}
              >
                <div className="flex items-baseline gap-4">
                  <span className="w-16 shrink-0 text-sm font-medium text-[var(--rev-muted)]">
                    {entry.date}
                  </span>
                  <span className="text-sm font-semibold text-[var(--rev-text)]">
                    {entry.name}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 pl-20 text-sm text-[var(--rev-muted)] sm:pl-0">
                  <span>{entry.durationMin} min</span>
                  <span>{entry.sets} sets</span>
                  <span>{entry.volumeKg.toLocaleString()} kg</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <>
          <div className="phys-modal-backdrop" onClick={closeHistoryDetail} aria-hidden />
          <div
            className="phys-modal phys-container left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto"
            role="dialog"
            aria-modal
            aria-labelledby="history-detail-title"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--phys-border)] px-5 py-4">
              <div>
                <p className="phys-eyebrow mb-2">Workout summary</p>
                <h2
                  id="history-detail-title"
                  className="font-display text-2xl uppercase tracking-wide"
                >
                  {selected.name}
                </h2>
                <p className="phys-meta mt-2">{selected.date} 2026</p>
              </div>
              <button
                type="button"
                className="phys-btn phys-btn-ghost"
                onClick={closeHistoryDetail}
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-3 gap-px border-b border-[var(--phys-border)] bg-[var(--phys-border)]">
              {[
                { label: "Duration", value: `${selected.durationMin} MIN` },
                { label: "Sets", value: String(selected.sets) },
                { label: "Volume", value: `${selected.volumeKg.toLocaleString()} KG` },
              ].map((item) => (
                <div key={item.label} className="bg-[var(--phys-bg-panel)] px-4 py-4">
                  <p className="phys-meta mb-1">{item.label}</p>
                  <p className="font-display text-sm tabular-nums">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-5 px-5 py-5">
              {selected.exercises?.map((ex) => (
                <div key={ex.exerciseId}>
                  <p className="font-display text-sm uppercase tracking-wide">
                    {ex.exerciseName}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {ex.sets.map((set, i) => (
                      <li key={i} className="phys-meta tabular-nums">
                        {set.weight != null && set.reps != null
                          ? `${set.weight} KG × ${set.reps}`
                          : set.holdSeconds != null
                            ? `${set.holdSeconds} SEC`
                            : "—"}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {selected.muscleSplit && (
                <div>
                  <p className="phys-meta mb-3">Muscle distribution</p>
                  <MuscleDistribution items={selected.muscleSplit} compact />
                </div>
              )}

              {selected.prsAchieved != null && selected.prsAchieved > 0 && (
                <p className="phys-progress-badge">+{selected.prsAchieved} PRs achieved</p>
              )}

              {selected.notes && (
                <div>
                  <p className="phys-meta mb-2">Notes</p>
                  <p className="text-sm text-[var(--phys-text-secondary)]">{selected.notes}</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
