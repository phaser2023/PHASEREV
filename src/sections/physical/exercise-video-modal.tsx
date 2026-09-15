"use client";

import { getExerciseById } from "@/constants/physical-data";
import { usePhysicalTrainingStore } from "@/stores/physical-training-store";

export function ExerciseVideoModal() {
  const videoExerciseId = usePhysicalTrainingStore((s) => s.videoExerciseId);
  const closeVideo = usePhysicalTrainingStore((s) => s.closeVideo);

  if (!videoExerciseId) return null;

  const exercise = getExerciseById(videoExerciseId);
  if (!exercise) return null;

  const { video } = exercise;

  return (
    <>
      <div className="phys-modal-backdrop" onClick={closeVideo} aria-hidden />
      <div
        className="phys-modal phys-container left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto p-0"
        role="dialog"
        aria-modal
        aria-labelledby="exercise-video-title"
      >
        <div className="border-b border-[var(--phys-border)] px-5 py-4">
          <p className="phys-meta mb-1">Exercise</p>
          <div className="flex items-start justify-between gap-4">
            <h2 id="exercise-video-title" className="font-display text-xl uppercase tracking-wide">
              {exercise.name}
            </h2>
            <button type="button" className="phys-btn phys-btn-ghost shrink-0" onClick={closeVideo}>
              Close
            </button>
          </div>
        </div>

        <div className="aspect-video w-full border-b border-[var(--phys-border)] bg-black">
          {video.url ? (
            <video
              src={video.url}
              className="h-full w-full object-cover"
              controls
              playsInline
              muted
              loop
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="phys-meta">Video coming soon</p>
            </div>
          )}
        </div>

        <div className="space-y-6 px-5 py-5">
          <div>
            <p className="phys-meta mb-2">Primary muscles</p>
            <p className="text-sm uppercase tracking-wide">
              {video.primaryMuscles.join(" · ")}
            </p>
          </div>
          <div>
            <p className="phys-meta mb-2">Equipment</p>
            <p className="text-sm uppercase tracking-wide">{video.equipment.join(" · ")}</p>
          </div>
          <div>
            <p className="phys-meta mb-3">Technique</p>
            <ol className="space-y-2 text-sm leading-relaxed text-[var(--phys-text-secondary)]">
              {video.technique.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="phys-meta shrink-0 pt-0.5">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="phys-meta mb-3">Common errors</p>
            <ul className="space-y-1.5 text-sm text-[var(--phys-text-secondary)]">
              {video.commonErrors.map((err) => (
                <li key={err} className="flex gap-2">
                  <span className="text-[var(--phys-accent)]">·</span>
                  {err}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
