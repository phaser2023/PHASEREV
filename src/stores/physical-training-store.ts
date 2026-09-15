"use client";

import { create } from "zustand";
import {
  getExerciseById,
  mockRoutines,
  mockTodayWorkout,
  mockWorkoutHistory,
  mockWeeklySnapshot,
} from "@/constants/physical-data";
import type {
  SessionSummary,
  TodayWorkout,
  TrackerTab,
  TrainingMode,
  TrainingRoutine,
  WorkoutHistoryEntry,
  WorkoutSetPrescription,
} from "@/types/physical-training";

interface PhysicalTrainingStore {
  workout: TodayWorkout;
  isActive: boolean;
  sessionComplete: boolean;
  lastSummary: SessionSummary | null;
  startedAt: number | null;
  elapsedSeconds: number;
  expandedExerciseId: string | null;
  videoExerciseId: string | null;
  detailExerciseId: string | null;
  selectedHistoryId: string | null;
  restSecondsRemaining: number;
  restTimerRunning: boolean;
  trainingMode: TrainingMode;
  builderOpen: boolean;
  activeTab: TrackerTab;
  history: WorkoutHistoryEntry[];
  routines: TrainingRoutine[];
  favoriteExerciseIds: string[];
  recentExerciseIds: string[];

  setActiveTab: (tab: TrackerTab) => void;
  startWorkout: () => void;
  finishWorkout: () => void;
  dismissSessionComplete: () => void;
  tickElapsed: () => void;
  toggleExerciseExpanded: (id: string) => void;
  logSet: (
    workoutExerciseId: string,
    setIndex: number,
    data: Partial<WorkoutSetPrescription>
  ) => void;
  toggleSetComplete: (workoutExerciseId: string, setIndex: number) => void;
  openVideo: (exerciseId: string) => void;
  closeVideo: () => void;
  openExerciseDetail: (exerciseId: string) => void;
  closeExerciseDetail: () => void;
  openHistoryDetail: (id: string) => void;
  closeHistoryDetail: () => void;
  startRestTimer: (seconds: number) => void;
  tickRest: () => void;
  adjustRest: (delta: number) => void;
  toggleRestPause: () => void;
  clearRestTimer: () => void;
  setTrainingMode: (mode: TrainingMode) => void;
  setBuilderOpen: (open: boolean) => void;
  toggleFavorite: (exerciseId: string) => void;
  saveRoutine: (routine: TrainingRoutine) => void;
  applyRoutineAsToday: (routineId: string) => void;
}

function cloneWorkout(source: TodayWorkout = mockTodayWorkout): TodayWorkout {
  return JSON.parse(JSON.stringify(source)) as TodayWorkout;
}

function computeSessionStats(workout: TodayWorkout, elapsedSeconds: number) {
  let completedSets = 0;
  let volumeKg = 0;
  let prs = 0;

  for (const ex of workout.exercises) {
    for (const set of ex.setPrescriptions) {
      if (!set.completed) continue;
      completedSets += 1;
      const w = set.loggedWeight ?? 0;
      const r = set.loggedReps ?? 0;
      volumeKg += w * r;

      const badge = getProgressBadge(set);
      if (badge) prs += 1;
    }
  }

  return {
    name: workout.name,
    durationMin: Math.max(1, Math.round(elapsedSeconds / 60)),
    sets: completedSets,
    volumeKg: Math.round(volumeKg),
    prs,
    volumeDeltaPercent: 8,
    streak: mockWeeklySnapshot.streak,
  } satisfies SessionSummary;
}

function routineToTodayWorkout(routine: TrainingRoutine): TodayWorkout {
  const exercises = routine.exercises.map((draft, index) => {
    const setPrescriptions: WorkoutSetPrescription[] = Array.from(
      { length: draft.sets },
      (_, i) => ({
        setNumber: i + 1,
        setType: draft.supersetGroup ? "superset" : "working",
        targetReps: draft.repRange,
      })
    );

    return {
      id: `we-${routine.id}-${index + 1}`,
      exerciseId: draft.exerciseId,
      order: index + 1,
      sets: draft.sets,
      repRange: draft.repRange,
      rir: draft.rir,
      restSeconds: draft.restSeconds,
      notes: draft.notes,
      supersetGroup: draft.supersetGroup,
      setPrescriptions,
    };
  });

  return {
    id: `session-${routine.id}`,
    name: routine.name,
    label: routine.name,
    focus: routine.description,
    estimatedMinutes: Math.max(30, exercises.length * 12),
    exerciseCount: exercises.length,
    setCount: exercises.reduce((sum, ex) => sum + ex.sets, 0),
    exercises,
  };
}

export const usePhysicalTrainingStore = create<PhysicalTrainingStore>((set, get) => ({
  workout: cloneWorkout(),
  isActive: false,
  sessionComplete: false,
  lastSummary: null,
  startedAt: null,
  elapsedSeconds: 0,
  expandedExerciseId: null,
  videoExerciseId: null,
  detailExerciseId: null,
  selectedHistoryId: null,
  restSecondsRemaining: 0,
  restTimerRunning: false,
  trainingMode: "gym",
  builderOpen: false,
  activeTab: "workouts",
  history: [...mockWorkoutHistory],
  routines: [...mockRoutines],
  favoriteExerciseIds: ["barbell-bench-press", "pull-up"],
  recentExerciseIds: [
    "barbell-bench-press",
    "incline-dumbbell-press",
    "pull-up",
    "deadlift",
  ],

  setActiveTab: (tab) => set({ activeTab: tab }),

  startWorkout: () => {
    const base = cloneWorkout(get().workout);
    base.exercises = base.exercises.map((ex) => ({
      ...ex,
      setPrescriptions: ex.setPrescriptions.map((s) => ({
        ...s,
        loggedWeight: undefined,
        loggedReps: undefined,
        loggedRir: undefined,
        loggedRpe: undefined,
        loggedHoldSeconds: undefined,
        completed: false,
      })),
    }));
    set({
      isActive: true,
      sessionComplete: false,
      lastSummary: null,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      workout: base,
      expandedExerciseId: base.exercises[0]?.id ?? null,
      activeTab: "workouts",
    });
  },

  finishWorkout: () => {
    const state = get();
    const summary = computeSessionStats(state.workout, state.elapsedSeconds);
    const now = new Date();
    const date = now
      .toLocaleDateString("en-GB", { day: "numeric", month: "short" })
      .toUpperCase();

    const historyEntry: WorkoutHistoryEntry = {
      id: `h-${Date.now()}`,
      date,
      name: state.workout.name.replace(" / STRENGTH", "").replace(" / ", " "),
      durationMin: summary.durationMin,
      sets: summary.sets,
      volumeKg: summary.volumeKg,
      prsAchieved: summary.prs,
      exercises: state.workout.exercises.map((ex) => {
        const meta = getExerciseById(ex.exerciseId);
        return {
          exerciseId: ex.exerciseId,
          exerciseName: meta?.name ?? ex.exerciseId,
          sets: ex.setPrescriptions
            .filter((s) => s.completed)
            .map((s) => ({
              weight: s.loggedWeight,
              reps: s.loggedReps,
              holdSeconds: s.loggedHoldSeconds,
              setType: s.setType,
            })),
        };
      }),
    };

    set({
      isActive: false,
      sessionComplete: true,
      lastSummary: summary,
      expandedExerciseId: null,
      restSecondsRemaining: 0,
      restTimerRunning: false,
      startedAt: null,
      history: [historyEntry, ...state.history],
    });
  },

  dismissSessionComplete: () => set({ sessionComplete: false }),

  tickElapsed: () =>
    set((state) => {
      if (!state.isActive) return state;
      return { elapsedSeconds: state.elapsedSeconds + 1 };
    }),

  toggleExerciseExpanded: (id) =>
    set((state) => ({
      expandedExerciseId: state.expandedExerciseId === id ? null : id,
    })),

  logSet: (workoutExerciseId, setIndex, data) =>
    set((state) => {
      const exercises = state.workout.exercises.map((ex) => {
        if (ex.id !== workoutExerciseId) return ex;
        const setPrescriptions = ex.setPrescriptions.map((s, i) =>
          i === setIndex ? { ...s, ...data } : s
        );
        return { ...ex, setPrescriptions };
      });
      return { workout: { ...state.workout, exercises } };
    }),

  toggleSetComplete: (workoutExerciseId, setIndex) => {
    const state = get();
    const ex = state.workout.exercises.find((e) => e.id === workoutExerciseId);
    const current = ex?.setPrescriptions[setIndex];
    if (!ex || !current) return;

    const completed = !current.completed;
    const updates: Partial<WorkoutSetPrescription> = { completed };

    if (completed && current.loggedWeight == null && current.targetWeight != null) {
      updates.loggedWeight = current.targetWeight;
    }
    if (completed && current.loggedReps == null) {
      const prev = current.previousReps ?? 8;
      updates.loggedReps = prev;
    }
    if (completed && current.loggedRir == null && current.targetRir != null) {
      updates.loggedRir = current.targetRir;
    }
    if (
      completed &&
      current.loggedHoldSeconds == null &&
      current.targetHoldSeconds != null
    ) {
      updates.loggedHoldSeconds = current.targetHoldSeconds;
    }

    get().logSet(workoutExerciseId, setIndex, updates);

    if (completed) {
      get().startRestTimer(ex.restSeconds);
      const nextIncomplete = ex.setPrescriptions.findIndex(
        (s, i) => i > setIndex && !s.completed
      );
      if (nextIncomplete === -1) {
        const currentExIndex = state.workout.exercises.findIndex(
          (e) => e.id === workoutExerciseId
        );
        const nextEx = state.workout.exercises[currentExIndex + 1];
        if (nextEx) {
          set({ expandedExerciseId: nextEx.id });
        }
      }
    }
  },

  openVideo: (exerciseId) => set({ videoExerciseId: exerciseId }),
  closeVideo: () => set({ videoExerciseId: null }),
  openExerciseDetail: (exerciseId) => set({ detailExerciseId: exerciseId }),
  closeExerciseDetail: () => set({ detailExerciseId: null }),
  openHistoryDetail: (id) => set({ selectedHistoryId: id }),
  closeHistoryDetail: () => set({ selectedHistoryId: null }),

  startRestTimer: (seconds) =>
    set({ restSecondsRemaining: seconds, restTimerRunning: true }),

  tickRest: () =>
    set((state) => {
      if (!state.restTimerRunning || state.restSecondsRemaining <= 0) {
        return { restSecondsRemaining: 0, restTimerRunning: false };
      }
      const next = state.restSecondsRemaining - 1;
      return {
        restSecondsRemaining: next,
        restTimerRunning: next > 0 ? state.restTimerRunning : false,
      };
    }),

  adjustRest: (delta) =>
    set((state) => ({
      restSecondsRemaining: Math.max(0, state.restSecondsRemaining + delta),
    })),

  toggleRestPause: () =>
    set((state) => ({ restTimerRunning: !state.restTimerRunning })),

  clearRestTimer: () => set({ restSecondsRemaining: 0, restTimerRunning: false }),

  setTrainingMode: (mode) => set({ trainingMode: mode }),
  setBuilderOpen: (open) => set({ builderOpen: open }),

  toggleFavorite: (exerciseId) =>
    set((state) => {
      const exists = state.favoriteExerciseIds.includes(exerciseId);
      return {
        favoriteExerciseIds: exists
          ? state.favoriteExerciseIds.filter((id) => id !== exerciseId)
          : [...state.favoriteExerciseIds, exerciseId],
      };
    }),

  saveRoutine: (routine) =>
    set((state) => ({
      routines: [routine, ...state.routines.filter((r) => r.id !== routine.id)],
      builderOpen: false,
      activeTab: "exercises",
    })),

  applyRoutineAsToday: (routineId) => {
    const routine = get().routines.find((r) => r.id === routineId);
    if (!routine) return;
    const workout = routineToTodayWorkout(routine);
    set({
      workout,
      isActive: false,
      sessionComplete: false,
      activeTab: "workouts",
    });
  },
}));

export function getProgressBadge(
  set: WorkoutSetPrescription
): { label: string; type: "weight" | "rep" | "pr" | "target" } | null {
  if (!set.completed || set.loggedWeight == null || set.loggedReps == null) return null;

  const prevW = set.previousWeight ?? 0;
  const prevR = set.previousReps ?? 0;
  const w = set.loggedWeight;
  const r = set.loggedReps;
  const targetW = set.targetWeight;

  if (targetW != null && w >= targetW) {
    const delta = w - (prevW || targetW);
    if (delta > 0) return { label: `TARGET HIT · +${delta} KG`, type: "target" };
    return { label: "TARGET HIT", type: "target" };
  }

  if (w > prevW) return { label: `+${w - prevW} KG · WEIGHT PR`, type: "weight" };
  if (r > prevR && w >= prevW) return { label: `+${r - prevR} REP · REP PR`, type: "rep" };
  return null;
}

export function formatRestTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function formatElapsed(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function getTimeGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export function formatTodayDate(): { day: string; date: string } {
  const now = new Date();
  const day = now.toLocaleDateString("en-GB", { weekday: "long" }).toUpperCase();
  const date = now
    .toLocaleDateString("en-GB", { day: "numeric", month: "long" })
    .toUpperCase();
  return { day, date };
}

export function getActiveWorkoutStats(workout: TodayWorkout) {
  let completedSets = 0;
  let totalSets = 0;
  let volumeKg = 0;

  for (const ex of workout.exercises) {
    for (const set of ex.setPrescriptions) {
      totalSets += 1;
      if (set.completed) {
        completedSets += 1;
        volumeKg += (set.loggedWeight ?? 0) * (set.loggedReps ?? 0);
      }
    }
  }

  return { completedSets, totalSets, volumeKg: Math.round(volumeKg) };
}
