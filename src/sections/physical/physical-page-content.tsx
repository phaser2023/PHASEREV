"use client";

import { MemberPreviewGate } from "@/components/membership/member-preview-gate";
import { PhysicalHeader } from "./physical-header";
import { TodayWorkout } from "./today-workout";
import { WeeklyTraining } from "./weekly-training";
import { TrainingStats } from "./training-stats";
import { ProgressAnalytics } from "./progress-analytics";
import { PersonalRecords } from "./personal-records";
import { WorkoutHistory } from "./workout-history";
import { ExerciseDetailDrawer } from "./exercise-detail-drawer";
import { ExerciseLibrary } from "./exercise-library";
import { CalisthenicsSkills } from "./calisthenics-skills";
import { WorkoutBuilder } from "./workout-builder";
import { ExerciseVideoModal } from "./exercise-video-modal";

export function PhysicalPageContent() {
  return (
    <div className="physical-page phys-shell pb-20">
      <div className="phys-grain" aria-hidden />
      <PhysicalHeader />
      <MemberPreviewGate
        title="Your training command center"
        description="Sign in to log sets, track progressive overload, and build your performance history."
        compact
      >
        <TodayWorkout />
      </MemberPreviewGate>
      <WeeklyTraining />
      <TrainingStats />
      <ProgressAnalytics />
      <PersonalRecords />
      <WorkoutHistory />
      <ExerciseLibrary />
      <CalisthenicsSkills />
      <WorkoutBuilder />
      <ExerciseVideoModal />
      <ExerciseDetailDrawer />
    </div>
  );
}
