"use client";

import { useState } from "react";
import { BodyProgress } from "@/sections/physical/body-progress";
import { ExerciseDetailDrawer } from "@/sections/physical/exercise-detail-drawer";
import { ExerciseLibrary } from "@/sections/physical/exercise-library";
import { ExerciseVideoModal } from "@/sections/physical/exercise-video-modal";
import { PhysicalHeader } from "@/sections/physical/physical-header";
import { ProgressOverview } from "@/sections/physical/progress-overview";
import { RoutinesPanel } from "@/sections/physical/routines-panel";
import { SessionComplete } from "@/sections/physical/session-complete";
import { TodayWorkout } from "@/sections/physical/today-workout";
import { TrackerNav } from "@/sections/physical/tracker-nav";
import { TrainingInsights } from "@/sections/physical/training-insights";
import { TrainingSnapshot } from "@/sections/physical/training-snapshot";
import { WeeklyTraining } from "@/sections/physical/weekly-training";
import { WorkoutBuilder } from "@/sections/physical/workout-builder";
import { WorkoutHistory } from "@/sections/physical/workout-history";
import { usePhysicalTrainingStore } from "@/stores/physical-training-store";
import "@/app/physical-page.css";
import "@/app/rev-app.css";

type LibrarySub = "exercises" | "routines";
type ProgressSub = "training" | "history" | "body";

export function RevWorkoutsContent() {
  const activeTab = usePhysicalTrainingStore((s) => s.activeTab);
  const isActive = usePhysicalTrainingStore((s) => s.isActive);
  const setBuilderOpen = usePhysicalTrainingStore((s) => s.setBuilderOpen);

  const [librarySub, setLibrarySub] = useState<LibrarySub>(
    activeTab === "routines" ? "routines" : "exercises",
  );
  const [progressSub, setProgressSub] = useState<ProgressSub>(
    activeTab === "body" ? "body" : activeTab === "insights" ? "training" : "training",
  );

  const view =
    activeTab === "routines"
      ? "exercises"
      : activeTab === "body" || activeTab === "insights"
        ? "progress"
        : activeTab;

  return (
    <div className="rev-app physical-page min-h-full bg-[var(--rev-bg)] text-[var(--rev-text)] pb-10 md:pb-14">
      {!isActive && <TrackerNav />}

      {/* TODAY — train only */}
      {view === "workouts" && (
        <div>
          <PhysicalHeader />
          <SessionComplete />
          <TodayWorkout />
        </div>
      )}

      {/* LIBRARY — exercises OR routines */}
      {view === "exercises" && (
        <div className="pb-8 pt-5">
          <div className="phys-container">
            <div className="mb-4 overflow-hidden rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] shadow-[var(--rev-shadow)]">
              <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="min-w-0 text-left">
                  <h2 className="text-2xl font-bold tracking-tight text-[var(--rev-text)]">
                    Library
                  </h2>
                  <p className="mt-1 text-sm text-[var(--rev-muted)] sm:text-base">
                    {librarySub === "exercises"
                      ? "Browse gym and calisthenics movements."
                      : "Saved plans you can run today."}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {librarySub === "routines" && (
                    <button
                      type="button"
                      className="phys-btn phys-btn-primary"
                      onClick={() => setBuilderOpen(true)}
                    >
                      Create routine
                    </button>
                  )}
                  <div className="phys-tracker-capsule">
                    {(
                      [
                        ["exercises", "Exercises"],
                        ["routines", "Routines"],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        className={`phys-tab shrink-0 ${librarySub === id ? "phys-tab-active" : ""}`}
                        onClick={() => setLibrarySub(id)}
                        aria-current={librarySub === id ? "page" : undefined}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {librarySub === "exercises" ? (
            <ExerciseLibrary embedded />
          ) : (
            <RoutinesPanel />
          )}
        </div>
      )}

      {/* PROGRESS — one subview at a time */}
      {view === "progress" && (
        <div className="pb-8">
          <div className="phys-container pt-5">
            <div className="mb-4 overflow-hidden rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] shadow-[var(--rev-shadow)]">
              <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="min-w-0 text-left">
                  <h2 className="text-2xl font-bold tracking-tight text-[var(--rev-text)]">
                    Progress
                  </h2>
                  <p className="mt-1 text-sm text-[var(--rev-muted)] sm:text-base">
                    Trends, recent sessions, and body check-ins.
                  </p>
                </div>
                <div className="phys-tracker-capsule">
                  {(
                    [
                      ["training", "Training"],
                      ["history", "History"],
                      ["body", "Body"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      className={`phys-tab shrink-0 ${progressSub === id ? "phys-tab-active" : ""}`}
                      onClick={() => setProgressSub(id)}
                      aria-current={progressSub === id ? "page" : undefined}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {progressSub === "training" && (
            <div className="space-y-8">
              <div className="phys-container">
                <TrainingSnapshot />
                <div className="mt-4">
                  <WeeklyTraining />
                </div>
              </div>
              <ProgressOverview />
              <div>
                <div className="phys-container mb-3">
                  <h3 className="text-base font-semibold text-[var(--rev-text)]">Insights</h3>
                  <p className="mt-1 text-sm text-[var(--rev-muted)]">
                    Quick notes from your recent training.
                  </p>
                </div>
                <TrainingInsights />
              </div>
            </div>
          )}

          {progressSub === "history" && (
            <div className="phys-container">
              <WorkoutHistory />
            </div>
          )}

          {progressSub === "body" && <BodyProgress />}
        </div>
      )}

      <WorkoutBuilder />
      <ExerciseVideoModal />
      <ExerciseDetailDrawer />
    </div>
  );
}
