export type TrainingMode = "gym" | "calisthenics";

export type MuscleGroup =
  | "chest"
  | "back"
  | "shoulders"
  | "arms"
  | "legs"
  | "core"
  | "push"
  | "pull"
  | "skills";

export type SetType =
  | "normal"
  | "warmup"
  | "working"
  | "drop"
  | "failure"
  | "superset";

export type TrackerTab =
  | "workouts"
  | "progress"
  | "exercises"
  | "routines"
  | "body"
  | "insights";

export type InsightKind =
  | "progression"
  | "balance"
  | "recovery"
  | "pr"
  | "recommendation";

export type VolumeRange = "7D" | "30D" | "90D" | "1Y" | "ALL";

export interface ExerciseVideo {
  url?: string;
  primaryMuscles: string[];
  equipment: string[];
  technique: string[];
  commonErrors: string[];
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  equipment: string;
  mode: TrainingMode;
  tags: string[];
  video: ExerciseVideo;
  imageUrl?: string;
}

export interface WorkoutSetPrescription {
  setNumber: number;
  setType?: SetType;
  targetReps: string;
  targetWeight?: number;
  targetRir?: number;
  targetRpe?: number;
  targetHoldSeconds?: number;
  previousWeight?: number;
  previousReps?: number;
  previousHoldSeconds?: number;
  loggedWeight?: number;
  loggedReps?: number;
  loggedRir?: number;
  loggedRpe?: number;
  loggedHoldSeconds?: number;
  completed?: boolean;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  order: number;
  sets: number;
  repRange: string;
  rir?: string;
  rpe?: string;
  restSeconds: number;
  notes?: string;
  supersetGroup?: string;
  setPrescriptions: WorkoutSetPrescription[];
  /** Calisthenics skill progression label, e.g. Advanced Tuck */
  progression?: string;
  trackingMode?: "weight" | "reps" | "hold" | "assisted";
}

export interface TodayWorkout {
  id: string;
  name: string;
  label: string;
  focus?: string;
  estimatedMinutes: number;
  exerciseCount: number;
  setCount: number;
  exercises: WorkoutExercise[];
}

export interface WeeklyDay {
  day: string;
  label: string;
  workout?: string;
  status: "completed" | "today" | "upcoming" | "rest";
}

export interface TrainingMetric {
  id: string;
  label: string;
  value: string;
  unit?: string;
}

export interface PersonalRecord {
  id: string;
  exerciseId: string;
  exerciseName: string;
  display: string;
  mode: TrainingMode;
  category: "weight" | "rep" | "volume" | "1rm";
  previous?: string;
  improvement?: string;
  date?: string;
}

export interface HistorySetLog {
  weight?: number;
  reps?: number;
  holdSeconds?: number;
  setType?: SetType;
}

export interface HistoryExerciseLog {
  exerciseId: string;
  exerciseName: string;
  sets: HistorySetLog[];
}

export interface WorkoutHistoryEntry {
  id: string;
  date: string;
  name: string;
  durationMin: number;
  sets: number;
  volumeKg: number;
  exercises?: HistoryExerciseLog[];
  prsAchieved?: number;
  notes?: string;
  muscleSplit?: MuscleDistributionItem[];
}

export interface ExerciseProgressPoint {
  month: string;
  value: number;
}

export interface VolumePoint {
  label: string;
  value: number;
}

export interface CalisthenicsSkill {
  id: string;
  name: string;
  progress: number;
  level: string;
  holdSeconds?: number;
  reps?: number;
}

export interface MuscleDistributionItem {
  muscle: string;
  percent: number;
}

export interface TrainingInsight {
  id: string;
  kind: InsightKind;
  title: string;
  body: string;
}

export interface BodyMetricPoint {
  date: string;
  weightKg: number;
}

export interface BodyMeasurement {
  id: string;
  label: string;
  value: string;
  delta?: string;
}

export interface ProgressPhoto {
  id: string;
  date: string;
  angle: "front" | "side" | "back";
  placeholderLabel: string;
}

export interface RoutineExerciseDraft {
  exerciseId: string;
  sets: number;
  repRange: string;
  rir?: string;
  restSeconds: number;
  notes?: string;
  supersetGroup?: string;
}

export interface TrainingRoutine {
  id: string;
  name: string;
  description: string;
  mode: TrainingMode;
  daysPerWeek: number;
  exercises: RoutineExerciseDraft[];
}

export interface SessionSummary {
  name: string;
  durationMin: number;
  sets: number;
  volumeKg: number;
  prs: number;
  volumeDeltaPercent: number;
  streak: number;
}

export interface WeeklySnapshot {
  workouts: number;
  sets: number;
  volumeKg: number;
  prs: number;
  streak: number;
}

export interface ConsistencyDay {
  date: string; // ISO yyyy-mm-dd
  dayOfMonth: number;
  weekday: number; // 0 Sun … 6 Sat
  level: 0 | 1 | 2 | 3;
  label?: string;
}

export interface ConsistencyStats {
  currentStreak: number;
  bestStreak: number;
  workoutsThisMonth: number;
  monthLabel: string;
  heatmap: ConsistencyDay[];
}

export interface ActiveWorkoutState {
  isActive: boolean;
  workoutId: string | null;
  expandedExerciseId: string | null;
  restSecondsRemaining: number;
  restTimerRunning: boolean;
}
