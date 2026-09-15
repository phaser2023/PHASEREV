"use client";

import { getExerciseById } from "@/constants/physical-data";
import { formatRestTime, usePhysicalTrainingStore } from "@/stores/physical-training-store";

export function RoutinesPanel() {
  const routines = usePhysicalTrainingStore((s) => s.routines);
  const applyRoutineAsToday = usePhysicalTrainingStore((s) => s.applyRoutineAsToday);

  return (
    <div className="phys-container pb-8">
      {routines.length === 0 ? (
        <div className="phys-empty">
          <p className="text-lg font-semibold text-[var(--rev-text)]">No routines yet</p>
          <p className="mt-2 text-sm text-[var(--rev-muted)]">
            Create your first gym or calisthenics routine to reuse it later.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {routines.map((routine) => (
            <article
              key={routine.id}
              className="overflow-hidden rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] shadow-[var(--rev-shadow)]"
            >
              <div className="flex flex-col gap-3 border-b border-[var(--rev-border)] px-4 py-4 sm:flex-row sm:items-end sm:justify-between sm:px-5">
                <div className="text-left">
                  <p className="text-sm font-medium capitalize text-[var(--rev-muted)]">
                    {routine.mode} · {routine.daysPerWeek}× / week
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-[var(--rev-text)]">
                    {routine.name}
                  </h3>
                  <p className="mt-1 text-base text-[var(--rev-muted)]">{routine.description}</p>
                </div>
                <button
                  type="button"
                  className="phys-btn phys-btn-secondary shrink-0 self-start sm:self-auto"
                  onClick={() => applyRoutineAsToday(routine.id)}
                >
                  Use today
                </button>
              </div>
              <ul className="divide-y divide-[var(--rev-border)]">
                {routine.exercises.map((ex, index) => {
                  const meta = getExerciseById(ex.exerciseId);
                  const label = ex.supersetGroup
                    ? `${String(index + 1).padStart(2, "0")}${ex.supersetGroup}`
                    : String(index + 1).padStart(2, "0");
                  return (
                    <li
                      key={`${routine.id}-${ex.exerciseId}-${index}`}
                      className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                    >
                      <div className="text-left">
                        <p className="text-sm font-semibold text-[var(--rev-text)]">
                          <span className="mr-2 text-[var(--rev-muted)]">{label}</span>
                          {meta?.name ?? ex.exerciseId}
                        </p>
                        {ex.notes && (
                          <p className="mt-1 text-xs text-[var(--rev-muted)]">{ex.notes}</p>
                        )}
                        {ex.supersetGroup && (
                          <p className="mt-1 text-xs font-medium text-[var(--rev-accent)]">
                            Superset
                          </p>
                        )}
                      </div>
                      <p className="text-sm text-[var(--rev-muted)] sm:text-right">
                        {ex.sets} × {ex.repRange}
                        {ex.rir ? ` · RIR ${ex.rir}` : ""} · Rest {formatRestTime(ex.restSeconds)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
