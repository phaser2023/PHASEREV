"use client";

import { useEffect } from "react";
import { getExerciseById } from "@/constants/physical-data";
import {
  formatElapsed,
  getActiveWorkoutStats,
  usePhysicalTrainingStore,
} from "@/stores/physical-training-store";
import type { WorkoutExercise, WorkoutSetPrescription } from "@/types/physical-training";
import { RestTimer } from "./rest-timer";

function setTypeLabel(set: WorkoutSetPrescription): string | null {
  if (!set.setType || set.setType === "normal" || set.setType === "working") return null;
  if (set.setType === "warmup") return "Warm-up";
  if (set.setType === "drop") return "Drop";
  if (set.setType === "failure") return "Failure";
  if (set.setType === "superset") return "Superset";
  return null;
}

function SetLogger({ workoutExercise }: { workoutExercise: WorkoutExercise }) {
  const logSet = usePhysicalTrainingStore((s) => s.logSet);
  const toggleSetComplete = usePhysicalTrainingStore((s) => s.toggleSetComplete);
  const isHold = workoutExercise.trackingMode === "hold";

  return (
    <div className="mt-4 space-y-2">
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[440px] border-collapse text-left text-sm">
          <thead>
            <tr className="phys-meta border-b border-[var(--phys-border)]">
              <th className="pb-2 pr-3 font-normal">Set</th>
              <th className="pb-2 pr-3 font-normal">Previous</th>
              <th className="pb-2 pr-3 font-normal">{isHold ? "Hold" : "Kg"}</th>
              <th className="pb-2 pr-3 font-normal">{isHold ? "—" : "Reps"}</th>
              <th className="pb-2 font-normal">Done</th>
            </tr>
          </thead>
          <tbody>
            {workoutExercise.setPrescriptions.map((set, idx) => {
              const prev =
                set.previousWeight != null && set.previousReps != null
                  ? `${set.previousWeight} × ${set.previousReps}`
                  : set.previousHoldSeconds != null
                    ? `${set.previousHoldSeconds}s`
                    : "—";

              return (
                <tr
                  key={set.setNumber}
                  className={`border-b border-[var(--phys-border)] ${set.completed ? "phys-set-row-complete" : ""}`}
                >
                  <td className="py-2.5 pr-3 tabular-nums">
                    {String(set.setNumber).padStart(2, "0")}
                  </td>
                  <td className="py-2.5 pr-3 tabular-nums text-[var(--phys-text-secondary)]">
                    {prev}
                  </td>
                  <td className="py-2.5 pr-3">
                    <input
                      type="number"
                      step="0.5"
                      className="phys-input max-w-[72px]"
                      value={
                        isHold
                          ? (set.loggedHoldSeconds ?? set.targetHoldSeconds ?? "")
                          : (set.loggedWeight ?? set.targetWeight ?? "")
                      }
                      onChange={(e) =>
                        logSet(
                          workoutExercise.id,
                          idx,
                          isHold
                            ? {
                                loggedHoldSeconds: e.target.value
                                  ? Number(e.target.value)
                                  : undefined,
                              }
                            : {
                                loggedWeight: e.target.value
                                  ? Number(e.target.value)
                                  : undefined,
                              },
                        )
                      }
                      aria-label={
                        isHold
                          ? `Hold seconds set ${set.setNumber}`
                          : `Weight set ${set.setNumber}`
                      }
                    />
                  </td>
                  <td className="py-2.5 pr-3">
                    {!isHold ? (
                      <input
                        type="number"
                        className="phys-input max-w-[56px]"
                        value={set.loggedReps ?? ""}
                        placeholder={String(set.previousReps ?? "")}
                        onChange={(e) =>
                          logSet(workoutExercise.id, idx, {
                            loggedReps: e.target.value ? Number(e.target.value) : undefined,
                          })
                        }
                        aria-label={`Reps set ${set.setNumber}`}
                      />
                    ) : (
                      <span className="phys-meta">SEC</span>
                    )}
                  </td>
                  <td className="py-2.5">
                    <button
                      type="button"
                      className={`phys-btn h-10 min-w-10 px-0 ${set.completed ? "phys-btn-primary" : "phys-btn-secondary"}`}
                      onClick={() => toggleSetComplete(workoutExercise.id, idx)}
                      aria-label={`Mark set ${set.setNumber} complete`}
                    >
                      {set.completed ? "✓" : "○"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="space-y-2 md:hidden">
        {workoutExercise.setPrescriptions.map((set, idx) => {
          const typeLabel = setTypeLabel(set);
          const prev =
            set.previousWeight != null && set.previousReps != null
              ? `${set.previousWeight} × ${set.previousReps}`
              : set.previousHoldSeconds != null
                ? `${set.previousHoldSeconds}s`
                : "—";

          return (
            <div
              key={set.setNumber}
              className={`rounded-2xl border border-[var(--rev-border)] p-3 ${
                set.completed ? "phys-set-row-complete" : "bg-[var(--rev-surface)]"
              }`}
            >
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-base font-semibold tabular-nums text-[var(--rev-text)]">
                    Set {set.setNumber}
                  </span>
                  {typeLabel && (
                    <span className="rounded-full bg-[var(--rev-surface-soft)] px-2 py-0.5 text-xs font-medium text-[var(--rev-muted)]">
                      {typeLabel}
                    </span>
                  )}
                </div>
                <span className="text-sm text-[var(--rev-muted)]">Prev {prev}</span>
              </div>
              <div className="flex items-end gap-2">
                <label className="min-w-0 flex-1">
                  <span className="mb-1 block text-xs font-medium text-[var(--rev-muted)]">
                    {isHold ? "Hold (sec)" : "Weight (kg)"}
                  </span>
                  <input
                    type="number"
                    step="0.5"
                    className="phys-input w-full"
                    value={
                      isHold
                        ? (set.loggedHoldSeconds ?? set.targetHoldSeconds ?? "")
                        : (set.loggedWeight ?? set.targetWeight ?? "")
                    }
                    onChange={(e) =>
                      logSet(
                        workoutExercise.id,
                        idx,
                        isHold
                          ? {
                              loggedHoldSeconds: e.target.value
                                ? Number(e.target.value)
                                : undefined,
                            }
                          : {
                              loggedWeight: e.target.value
                                ? Number(e.target.value)
                                : undefined,
                            },
                      )
                    }
                  />
                </label>
                {!isHold && (
                  <label className="w-[88px] shrink-0">
                    <span className="mb-1 block text-xs font-medium text-[var(--rev-muted)]">
                      Reps
                    </span>
                    <input
                      type="number"
                      className="phys-input w-full"
                      value={set.loggedReps ?? ""}
                      placeholder={String(set.previousReps ?? "")}
                      onChange={(e) =>
                        logSet(workoutExercise.id, idx, {
                          loggedReps: e.target.value ? Number(e.target.value) : undefined,
                        })
                      }
                    />
                  </label>
                )}
                <button
                  type="button"
                  className={`phys-btn shrink-0 ${set.completed ? "phys-btn-primary" : "phys-btn-secondary"}`}
                  onClick={() => toggleSetComplete(workoutExercise.id, idx)}
                >
                  {set.completed ? "✓" : "Done"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ExerciseRow({
  workoutExercise,
  activeMode,
}: {
  workoutExercise: WorkoutExercise;
  activeMode: boolean;
}) {
  const exercise = getExerciseById(workoutExercise.exerciseId);
  const expandedExerciseId = usePhysicalTrainingStore((s) => s.expandedExerciseId);
  const toggleExerciseExpanded = usePhysicalTrainingStore((s) => s.toggleExerciseExpanded);
  const openVideo = usePhysicalTrainingStore((s) => s.openVideo);
  const openExerciseDetail = usePhysicalTrainingStore((s) => s.openExerciseDetail);

  if (!exercise) return null;

  const expanded = expandedExerciseId === workoutExercise.id;
  const firstSet = workoutExercise.setPrescriptions[0];
  const targetWeight = firstSet?.targetWeight;
  const prevDisplay =
    firstSet?.previousWeight != null && firstSet?.previousReps != null
      ? `${firstSet.previousWeight} KG × ${firstSet.previousReps}`
      : "—";
  const targetDisplay =
    targetWeight != null
      ? `${targetWeight} KG × ${workoutExercise.repRange}`
      : workoutExercise.repRange;
  const completedCount = workoutExercise.setPrescriptions.filter((s) => s.completed).length;
  const isSuperset = Boolean(workoutExercise.supersetGroup);

  return (
    <article
      className={`phys-divider px-4 py-4 sm:px-6 ${isSuperset ? "phys-superset-row" : ""}`}
      data-superset={workoutExercise.supersetGroup ?? undefined}
    >
      <button
        type="button"
        className="flex w-full flex-col gap-4 text-left lg:flex-row lg:items-start lg:justify-between"
        onClick={() => {
          if (activeMode) {
            toggleExerciseExpanded(workoutExercise.id);
          } else {
            openExerciseDetail(exercise.id);
          }
        }}
      >
        <div className="flex gap-4">
          <span className="phys-meta pt-1 tabular-nums">
            {isSuperset
              ? `${String(workoutExercise.order).padStart(2, "0")}${workoutExercise.supersetGroup}`
              : String(workoutExercise.order).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {exercise.name}
            </h3>
            <p className="mt-1 text-sm text-[var(--rev-muted)]">
              {exercise.muscleGroup} · {exercise.equipment}
              {workoutExercise.progression ? ` · ${workoutExercise.progression}` : ""}
            </p>
            <p className="mt-2 text-base font-medium tabular-nums text-[var(--rev-text)]">
              {workoutExercise.sets} × {workoutExercise.repRange}
              {workoutExercise.rir ? ` · RIR ${workoutExercise.rir}` : ""}
            </p>
            {activeMode && (
              <p className="mt-2 text-sm text-[var(--rev-muted)]">
                {completedCount}/{workoutExercise.setPrescriptions.length} sets
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-6 lg:gap-8">
          <div>
            <p className="mb-1 text-sm font-medium text-[var(--rev-muted)]">Last time</p>
            <p className="text-base tabular-nums text-[var(--phys-text-secondary)]">{prevDisplay}</p>
          </div>
          <div>
            <p className="mb-1 text-sm font-medium text-[var(--rev-muted)]">Aim for</p>
            <p className="text-base font-semibold tabular-nums text-[var(--phys-accent-bright)]">
              {targetDisplay}
            </p>
          </div>
        </div>
      </button>

      <div className="mt-3 flex flex-wrap gap-2">
        {activeMode ? (
          <>
            <button
              type="button"
              className="phys-btn phys-btn-ghost"
              onClick={() => openVideo(exercise.id)}
            >
              Form
            </button>
            <button
              type="button"
              className="phys-btn phys-btn-primary"
              onClick={() => toggleExerciseExpanded(workoutExercise.id)}
            >
              {expanded ? "Hide sets" : "Log sets"}
            </button>
          </>
        ) : (
          <button
            type="button"
            className="phys-btn phys-btn-ghost"
            onClick={() => openVideo(exercise.id)}
          >
            Watch form
          </button>
        )}
      </div>

      {expanded && activeMode && <SetLogger workoutExercise={workoutExercise} />}
    </article>
  );
}

function ActiveWorkoutBar() {
  const workout = usePhysicalTrainingStore((s) => s.workout);
  const elapsedSeconds = usePhysicalTrainingStore((s) => s.elapsedSeconds);
  const tickElapsed = usePhysicalTrainingStore((s) => s.tickElapsed);
  const finishWorkout = usePhysicalTrainingStore((s) => s.finishWorkout);
  const expandedExerciseId = usePhysicalTrainingStore((s) => s.expandedExerciseId);
  const stats = getActiveWorkoutStats(workout);
  const current = workout.exercises.find((e) => e.id === expandedExerciseId);
  const currentName = current
    ? getExerciseById(current.exerciseId)?.name
    : getExerciseById(workout.exercises[0]?.exerciseId ?? "")?.name;

  useEffect(() => {
    const id = window.setInterval(tickElapsed, 1000);
    return () => window.clearInterval(id);
  }, [tickElapsed]);

  return (
    <div className="phys-active-bar phys-panel phys-panel-active mb-4 overflow-hidden">
      <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="text-left">
          <p className="text-sm font-medium text-[var(--rev-accent)]">In progress</p>
          <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
            {workout.label || workout.name}
          </h2>
          <p className="mt-2 text-3xl font-semibold tabular-nums text-[var(--phys-accent-bright)]">
            {formatElapsed(elapsedSeconds)}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[var(--rev-surface-soft)] p-3 sm:flex sm:flex-wrap sm:gap-x-5 sm:bg-transparent sm:p-0">
          <div>
            <p className="text-sm font-medium text-[var(--rev-muted)]">Sets</p>
            <p className="text-base font-semibold tabular-nums text-[var(--rev-text)]">
              {stats.completedSets}/{stats.totalSets}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--rev-muted)]">Volume</p>
            <p className="text-base font-semibold tabular-nums text-[var(--rev-text)]">
              {stats.volumeKg.toLocaleString()} kg
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--rev-muted)]">Now</p>
            <p className="truncate text-base font-semibold text-[var(--rev-text)]">
              {currentName ?? "—"}
            </p>
          </div>
        </div>
        <button
          type="button"
          className="phys-btn phys-btn-primary w-full sm:w-auto"
          onClick={finishWorkout}
        >
          Finish workout
        </button>
      </div>
    </div>
  );
}

export function TodayWorkout() {
  const workout = usePhysicalTrainingStore((s) => s.workout);
  const isActive = usePhysicalTrainingStore((s) => s.isActive);
  const sessionComplete = usePhysicalTrainingStore((s) => s.sessionComplete);

  if (sessionComplete) return null;

  return (
    <section className="phys-section-gap-tight" aria-labelledby="today-workout-heading">
      <div className="phys-container">
        {isActive && <ActiveWorkoutBar />}

        <div className={`phys-panel overflow-hidden ${isActive ? "phys-panel-active" : ""}`}>
          {!isActive && (
            <div className="border-b border-[var(--phys-border)] px-4 py-3.5 sm:px-6">
              <p
                className="text-base font-semibold text-[var(--rev-text)]"
                id="today-workout-heading"
              >
                Exercises
              </p>
              <p className="mt-0.5 text-sm text-[var(--rev-muted)] sm:text-base">
                Work top to bottom. Blue = target · gray = last time.
              </p>
            </div>
          )}

          <div>
            {workout.exercises.map((we) => (
              <ExerciseRow key={we.id} workoutExercise={we} activeMode={isActive} />
            ))}
          </div>
        </div>

        <div className={`mt-4 ${isActive ? "phys-rest-sticky" : ""}`}>
          <RestTimer />
        </div>
      </div>
    </section>
  );
}
