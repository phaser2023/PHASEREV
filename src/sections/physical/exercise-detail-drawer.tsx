"use client";

import {
  mockBenchProgress,
  mockPersonalRecords,
  getExerciseById,
} from "@/constants/physical-data";
import { usePhysicalTrainingStore } from "@/stores/physical-training-store";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function ExerciseDetailDrawer() {
  const detailExerciseId = usePhysicalTrainingStore((s) => s.detailExerciseId);
  const closeExerciseDetail = usePhysicalTrainingStore((s) => s.closeExerciseDetail);
  const openVideo = usePhysicalTrainingStore((s) => s.openVideo);
  const toggleFavorite = usePhysicalTrainingStore((s) => s.toggleFavorite);
  const favoriteExerciseIds = usePhysicalTrainingStore((s) => s.favoriteExerciseIds);
  const workout = usePhysicalTrainingStore((s) => s.workout);

  if (!detailExerciseId) return null;

  const exercise = getExerciseById(detailExerciseId);
  if (!exercise) return null;

  const inWorkout = workout.exercises.find((e) => e.exerciseId === detailExerciseId);
  const firstSet = inWorkout?.setPrescriptions[0];
  const pr = mockPersonalRecords.find((p) => p.exerciseId === detailExerciseId);
  const isFavorite = favoriteExerciseIds.includes(exercise.id);
  const est1rm =
    firstSet?.targetWeight != null
      ? Math.round(firstSet.targetWeight * (1 + 7 / 30))
      : pr?.category === "1rm"
        ? Number(pr.display.replace(" KG", ""))
        : null;

  return (
    <>
      <div className="phys-modal-backdrop" onClick={closeExerciseDetail} aria-hidden />
      <aside
        className="phys-drawer"
        role="dialog"
        aria-modal
        aria-labelledby="exercise-detail-title"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--phys-border)] px-5 py-4">
          <div>
            <p className="phys-eyebrow mb-2">Exercise</p>
            <h2
              id="exercise-detail-title"
              className="font-display text-xl uppercase tracking-wide sm:text-2xl"
            >
              {exercise.name}
            </h2>
            <p className="phys-meta mt-2">
              {exercise.muscleGroup} · {exercise.equipment} · {exercise.mode}
            </p>
          </div>
          <button type="button" className="phys-btn phys-btn-ghost" onClick={closeExerciseDetail}>
            Close
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto px-5 py-5">
          <div className="phys-exercise-thumb phys-exercise-thumb-compact flex items-center justify-center">
            <button
              type="button"
              className="phys-btn phys-btn-secondary"
              onClick={() => openVideo(exercise.id)}
            >
              Watch form →
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="phys-panel px-3 py-3">
              <p className="phys-meta mb-1">Previous</p>
              <p className="font-display text-sm tabular-nums">
                {firstSet?.previousWeight != null
                  ? `${firstSet.previousWeight} KG × ${firstSet.previousReps}`
                  : "—"}
              </p>
            </div>
            <div className="phys-panel px-3 py-3">
              <p className="phys-meta mb-1">Target</p>
              <p className="font-display text-sm tabular-nums text-[var(--phys-accent-bright)]">
                {firstSet?.targetWeight != null
                  ? `${firstSet.targetWeight} KG × ${inWorkout?.repRange ?? "—"}`
                  : "—"}
              </p>
            </div>
            <div className="phys-panel px-3 py-3">
              <p className="phys-meta mb-1">Personal record</p>
              <p className="font-display text-sm tabular-nums">{pr?.display ?? "—"}</p>
            </div>
            <div className="phys-panel px-3 py-3">
              <p className="phys-meta mb-1">Est. 1RM</p>
              <p className="font-display text-sm tabular-nums">
                {est1rm != null ? `${est1rm} KG` : "—"}
              </p>
            </div>
          </div>

          <div>
            <p className="phys-meta mb-3">Recent performance</p>
            <div className="h-[160px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockBenchProgress} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#92999f", fontSize: 9, fontFamily: "var(--font-mono)" }}
                  />
                  <YAxis hide domain={["dataMin - 5", "dataMax + 5"]} />
                  <Tooltip
                    contentStyle={{
                      background: "#0a0d0f",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 2,
                      fontSize: 11,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#00bcd4"
                    strokeWidth={2}
                    dot={{ r: 2, fill: "#00bcd4", strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <p className="phys-meta mb-2">Muscle impact</p>
            <ul className="space-y-2">
              {exercise.video.primaryMuscles.map((m, i) => (
                <li key={m}>
                  <div className="mb-1 flex justify-between">
                    <span className="phys-meta">{m}</span>
                    <span className="phys-meta">{100 - i * 18}%</span>
                  </div>
                  <div className="phys-skill-track">
                    <div
                      className="phys-skill-fill"
                      style={{ width: `${Math.max(30, 100 - i * 18)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {inWorkout?.notes && (
            <div>
              <p className="phys-meta mb-2">Notes</p>
              <p className="text-sm text-[var(--phys-text-secondary)]">{inWorkout.notes}</p>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="phys-btn phys-btn-secondary"
              onClick={() => toggleFavorite(exercise.id)}
            >
              {isFavorite ? "Remove favorite" : "Favorite"}
            </button>
            <button
              type="button"
              className="phys-btn phys-btn-ghost"
              onClick={() => {
                openVideo(exercise.id);
                closeExerciseDetail();
              }}
            >
              Technique cues
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
