"use client";

import { useMemo, useState } from "react";
import {
  calisthenicsMuscleFilters,
  gymMuscleFilters,
  mockPersonalRecords,
  physicalExercises,
} from "@/constants/physical-data";
import { usePhysicalTrainingStore } from "@/stores/physical-training-store";
import type { TrainingMode } from "@/types/physical-training";

export function ExerciseLibrary({ embedded = false }: { embedded?: boolean }) {
  const trainingMode = usePhysicalTrainingStore((s) => s.trainingMode);
  const setTrainingMode = usePhysicalTrainingStore((s) => s.setTrainingMode);
  const openVideo = usePhysicalTrainingStore((s) => s.openVideo);
  const openExerciseDetail = usePhysicalTrainingStore((s) => s.openExerciseDetail);
  const favoriteExerciseIds = usePhysicalTrainingStore((s) => s.favoriteExerciseIds);
  const recentExerciseIds = usePhysicalTrainingStore((s) => s.recentExerciseIds);
  const toggleFavorite = usePhysicalTrainingStore((s) => s.toggleFavorite);

  const [search, setSearch] = useState("");
  const [muscleFilter, setMuscleFilter] = useState<string>("ALL");

  const filters = trainingMode === "gym" ? gymMuscleFilters : calisthenicsMuscleFilters;

  const filtered = useMemo(() => {
    return physicalExercises.filter((ex) => {
      const modeMatch = ex.mode === trainingMode;
      const q = search.toLowerCase();
      const searchMatch =
        !search ||
        ex.name.toLowerCase().includes(q) ||
        ex.equipment.toLowerCase().includes(q) ||
        ex.muscleGroup.includes(q) ||
        ex.tags.some((t) => t.includes(q));
      const muscleMatch =
        muscleFilter === "ALL" ||
        ex.muscleGroup === muscleFilter.toLowerCase() ||
        ex.tags.includes(muscleFilter.toLowerCase());
      return modeMatch && searchMatch && muscleMatch;
    });
  }, [trainingMode, search, muscleFilter]);

  const prIds = new Set(mockPersonalRecords.map((p) => p.exerciseId));

  return (
    <section className={embedded ? "" : "phys-section-gap"} aria-label="Exercises">
      <div className="phys-container">
        {!embedded && (
          <div className="mb-4">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--rev-text)]">
              Exercise library
            </h2>
          </div>
        )}

        {/* One structured filter panel */}
        <div className="overflow-hidden rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] shadow-[var(--rev-shadow)]">
          <div className="flex flex-col gap-3 border-b border-[var(--rev-border)] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5">
            <div className="phys-mode-switch shrink-0">
              {(["gym", "calisthenics"] as TrainingMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  data-active={trainingMode === mode}
                  onClick={() => {
                    setTrainingMode(mode);
                    setMuscleFilter("ALL");
                  }}
                >
                  {mode === "gym" ? "Gym" : "Calisthenics"}
                </button>
              ))}
            </div>
            <input
              type="search"
              placeholder="Search exercises…"
              className="phys-input w-full sm:max-w-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="space-y-3 p-4 sm:p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-3">
              <span className="w-16 shrink-0 pt-2 text-sm font-semibold text-[var(--rev-muted)]">
                Muscle
              </span>
              <div className="flex flex-wrap gap-1.5">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`phys-btn ${muscleFilter === f ? "phys-btn-primary" : "phys-btn-secondary"}`}
                    onClick={() => setMuscleFilter(f)}
                  >
                    {f === "ALL" ? "All" : f.charAt(0) + f.slice(1).toLowerCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 mb-3 flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-[var(--rev-muted)]">
            {filtered.length} exercise{filtered.length === 1 ? "" : "s"}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[var(--rev-border)] bg-[var(--rev-surface)] px-5 py-10 text-center">
            <p className="text-lg font-semibold text-[var(--rev-text)]">No exercises found</p>
            <p className="mt-1 text-sm text-[var(--rev-muted)]">
              Try another muscle group or clear search.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((ex) => {
              const isFav = favoriteExerciseIds.includes(ex.id);
              const hasPr = prIds.has(ex.id);
              const isRecent = recentExerciseIds.includes(ex.id);
              return (
                <article
                  key={ex.id}
                  className="overflow-hidden rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] shadow-[var(--rev-shadow)] transition-colors hover:border-[var(--rev-accent)]"
                >
                  <button
                    type="button"
                    className="phys-exercise-thumb phys-exercise-thumb-compact relative w-full"
                    onClick={() => openExerciseDetail(ex.id)}
                    aria-label={`Open ${ex.name}`}
                  >
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-semibold uppercase tracking-wide text-[var(--rev-muted)]">
                        {ex.muscleGroup}
                      </span>
                    </span>
                    <span className="absolute right-2 top-2 flex gap-1">
                      {hasPr && <span className="phys-chip">PR</span>}
                      {isFav && <span className="phys-chip">★</span>}
                      {isRecent && !isFav && <span className="phys-chip">New</span>}
                    </span>
                  </button>
                  <div className="space-y-1 px-3.5 py-3.5">
                    <h3 className="text-base font-semibold leading-snug tracking-tight text-[var(--rev-text)]">
                      {ex.name}
                    </h3>
                    <p className="text-sm capitalize text-[var(--rev-muted)]">
                      {ex.equipment} · {ex.mode}
                    </p>
                    <div className="flex gap-1.5 pt-2">
                      <button
                        type="button"
                        className="phys-btn phys-btn-secondary !px-3 !py-1.5"
                        onClick={() => openVideo(ex.id)}
                      >
                        Form
                      </button>
                      <button
                        type="button"
                        className="phys-btn phys-btn-ghost !px-3 !py-1.5"
                        onClick={() => toggleFavorite(ex.id)}
                        aria-label={isFav ? "Remove favorite" : "Add favorite"}
                      >
                        {isFav ? "★ Saved" : "☆ Save"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
