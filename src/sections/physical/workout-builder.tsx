"use client";

import { useMemo, useState } from "react";
import { getExerciseById, physicalExercises } from "@/constants/physical-data";
import { usePhysicalTrainingStore } from "@/stores/physical-training-store";
import type { TrainingMode, TrainingRoutine } from "@/types/physical-training";

export function WorkoutBuilder() {
  const builderOpen = usePhysicalTrainingStore((s) => s.builderOpen);
  const setBuilderOpen = usePhysicalTrainingStore((s) => s.setBuilderOpen);
  const saveRoutine = usePhysicalTrainingStore((s) => s.saveRoutine);
  const trainingMode = usePhysicalTrainingStore((s) => s.trainingMode);

  const [name, setName] = useState("PUSH A");
  const [description, setDescription] = useState("Strength-focused push session");
  const [mode, setMode] = useState<TrainingMode>(trainingMode);
  const [daysPerWeek, setDaysPerWeek] = useState(2);
  const [exerciseIds, setExerciseIds] = useState<string[]>([
    "barbell-bench-press",
    "incline-dumbbell-press",
  ]);
  const [pickerOpen, setPickerOpen] = useState(false);

  const available = useMemo(
    () => physicalExercises.filter((e) => e.mode === mode && !exerciseIds.includes(e.id)),
    [mode, exerciseIds]
  );

  function handleSave() {
    const routine: TrainingRoutine = {
      id: `rt-${Date.now()}`,
      name: name.trim() || "Untitled routine",
      description: description.trim(),
      mode,
      daysPerWeek,
      exercises: exerciseIds.map((exerciseId) => ({
        exerciseId,
        sets: 3,
        repRange: "8–10",
        rir: "1–2",
        restSeconds: 120,
      })),
    };
    saveRoutine(routine);
    setPickerOpen(false);
  }

  return (
    <>
      {builderOpen && (
        <>
          <div className="phys-modal-backdrop" onClick={() => setBuilderOpen(false)} aria-hidden />
          <div
            className="phys-modal phys-container left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto"
            role="dialog"
            aria-modal
            aria-labelledby="builder-modal-title"
          >
            <div className="border-b border-[var(--phys-border)] px-5 py-4">
              <h2 id="builder-modal-title" className="font-display text-xl uppercase tracking-wide">
                Create routine
              </h2>
            </div>
            <div className="space-y-5 px-5 py-5">
              <div>
                <label className="phys-meta mb-2 block" htmlFor="workout-name">
                  Name
                </label>
                <input
                  id="workout-name"
                  className="phys-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="phys-meta mb-2 block" htmlFor="workout-desc">
                  Description
                </label>
                <input
                  id="workout-desc"
                  className="phys-input"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div>
                <p className="phys-meta mb-2">Training type</p>
                <div className="phys-mode-switch">
                  {(["gym", "calisthenics"] as TrainingMode[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      data-active={mode === m}
                      onClick={() => {
                        setMode(m);
                        setExerciseIds([]);
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="phys-meta mb-2 block" htmlFor="days-week">
                  Days per week
                </label>
                <input
                  id="days-week"
                  type="number"
                  min={1}
                  max={7}
                  className="phys-input max-w-[96px]"
                  value={daysPerWeek}
                  onChange={(e) => setDaysPerWeek(Number(e.target.value) || 1)}
                />
              </div>
              <div>
                <p className="phys-meta mb-2">Exercises</p>
                <ul className="space-y-2">
                  {exerciseIds.map((id, i) => {
                    const ex = getExerciseById(id);
                    return (
                      <li
                        key={`${id}-${i}`}
                        className="flex items-center justify-between border border-[var(--phys-border)] px-3 py-2 text-sm"
                      >
                        <span className="font-display text-xs uppercase tracking-wide">
                          {String(i + 1).padStart(2, "0")} · {ex?.name ?? id}
                        </span>
                        <button
                          type="button"
                          className="phys-meta hover:text-[var(--phys-accent-bright)]"
                          onClick={() =>
                            setExerciseIds((prev) => prev.filter((_, idx) => idx !== i))
                          }
                        >
                          Remove
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {!pickerOpen ? (
                  <button
                    type="button"
                    className="phys-btn phys-btn-ghost mt-3"
                    onClick={() => setPickerOpen(true)}
                  >
                    + Add exercise
                  </button>
                ) : (
                  <div className="mt-3 max-h-40 overflow-y-auto border border-[var(--phys-border)]">
                    {available.length === 0 ? (
                      <p className="phys-meta px-3 py-3">No more exercises in this mode</p>
                    ) : (
                      available.map((ex) => (
                        <button
                          key={ex.id}
                          type="button"
                          className="flex w-full items-center justify-between border-b border-[var(--phys-border)] px-3 py-2 text-left text-sm last:border-b-0 hover:bg-[var(--phys-bg-elevated)]"
                          onClick={() => {
                            setExerciseIds((prev) => [...prev, ex.id]);
                            setPickerOpen(false);
                          }}
                        >
                          <span>{ex.name}</span>
                          <span className="phys-meta">{ex.muscleGroup}</span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              <p className="phys-meta">
                Default prescription: 3 × 8–10 · RIR 1–2 · Rest 2:00. Edit per-exercise after
                applying the routine to today&apos;s session.
              </p>
            </div>
            <div className="flex gap-2 border-t border-[var(--phys-border)] px-5 py-4">
              <button
                type="button"
                className="phys-btn phys-btn-primary"
                onClick={handleSave}
                disabled={exerciseIds.length === 0}
              >
                Save routine
              </button>
              <button
                type="button"
                className="phys-btn phys-btn-secondary"
                onClick={() => setBuilderOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
