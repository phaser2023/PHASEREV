import type {
  BodyMeasurement,
  BodyMetricPoint,
  CalisthenicsSkill,
  ConsistencyDay,
  ConsistencyStats,
  Exercise,
  ExerciseProgressPoint,
  MuscleDistributionItem,
  PersonalRecord,
  ProgressPhoto,
  TodayWorkout,
  TrainingInsight,
  TrainingMetric,
  TrainingRoutine,
  VolumePoint,
  WeeklyDay,
  WeeklySnapshot,
  WorkoutHistoryEntry,
} from "@/types/physical-training";

const benchTechnique = {
  primaryMuscles: ["Chest", "Triceps", "Front delts"],
  equipment: ["Barbell", "Bench"],
  technique: [
    "Set your position with eyes under the bar.",
    "Brace your upper back and create leg drive.",
    "Lower the bar under control to mid-chest.",
    "Drive through the floor and press up.",
    "Lock out without losing shoulder position.",
  ],
  commonErrors: [
    "Excessive elbow flare",
    "Losing upper-back tension",
    "Bouncing the bar off the chest",
    "Poor bar path",
  ],
};

export const physicalExercises: Exercise[] = [
  {
    id: "barbell-bench-press",
    name: "Barbell Bench Press",
    muscleGroup: "chest",
    equipment: "Barbell",
    mode: "gym",
    tags: ["push", "chest"],
    video: { ...benchTechnique, url: "/herophaserev.mp4" },
  },
  {
    id: "incline-dumbbell-press",
    name: "Incline Dumbbell Press",
    muscleGroup: "chest",
    equipment: "Dumbbell",
    mode: "gym",
    tags: ["push", "chest"],
    video: {
      primaryMuscles: ["Upper chest", "Triceps"],
      equipment: ["Dumbbell", "Incline bench"],
      technique: ["Set bench to 30–45°.", "Press with controlled arc.", "Full stretch at bottom."],
      commonErrors: ["Bench too steep", "Short range of motion"],
    },
  },
  {
    id: "cable-fly",
    name: "Cable Fly",
    muscleGroup: "chest",
    equipment: "Cable",
    mode: "gym",
    tags: ["push", "chest"],
    video: {
      primaryMuscles: ["Chest"],
      equipment: ["Cable"],
      technique: ["Slight bend in elbows.", "Squeeze at midline.", "Control the eccentric."],
      commonErrors: ["Turning it into a press", "Overstretching"],
    },
  },
  {
    id: "lateral-raise",
    name: "Dumbbell Lateral Raise",
    muscleGroup: "shoulders",
    equipment: "Dumbbell",
    mode: "gym",
    tags: ["shoulders"],
    video: {
      primaryMuscles: ["Side delts"],
      equipment: ["Dumbbell"],
      technique: ["Lead with elbows.", "Stop at shoulder height.", "Slow lowering phase."],
      commonErrors: ["Using momentum", "Shrugging traps"],
    },
  },
  {
    id: "barbell-squat",
    name: "Barbell Back Squat",
    muscleGroup: "legs",
    equipment: "Barbell",
    mode: "gym",
    tags: ["legs"],
    video: {
      primaryMuscles: ["Quads", "Glutes"],
      equipment: ["Barbell", "Rack"],
      technique: ["Brace core.", "Break at hips and knees.", "Depth with control.", "Drive up evenly."],
      commonErrors: ["Knee collapse", "Good-morning squat", "Shallow depth"],
    },
  },
  {
    id: "deadlift",
    name: "Conventional Deadlift",
    muscleGroup: "back",
    equipment: "Barbell",
    mode: "gym",
    tags: ["pull", "back"],
    video: {
      primaryMuscles: ["Hamstrings", "Glutes", "Back"],
      equipment: ["Barbell"],
      technique: ["Wedge hips.", "Pull slack.", "Keep bar close.", "Lock hips and knees together."],
      commonErrors: ["Rounded back", "Bar drifting forward"],
    },
  },
  {
    id: "pull-up",
    name: "Pull-Up",
    muscleGroup: "back",
    equipment: "Bodyweight",
    mode: "calisthenics",
    tags: ["pull", "skills"],
    video: {
      primaryMuscles: ["Lats", "Biceps"],
      equipment: ["Pull-up bar"],
      technique: ["Depress scapula.", "Pull chest to bar.", "Control descent."],
      commonErrors: ["Kipping excessively", "Half reps"],
    },
  },
  {
    id: "dip",
    name: "Parallel Bar Dip",
    muscleGroup: "chest",
    equipment: "Bodyweight",
    mode: "calisthenics",
    tags: ["push", "skills"],
    video: {
      primaryMuscles: ["Chest", "Triceps"],
      equipment: ["Dip bars"],
      technique: ["Lean for chest emphasis.", "Full depth with control.", "Lock out at top."],
      commonErrors: ["Shoulder roll forward", "Partial range"],
    },
  },
  {
    id: "muscle-up",
    name: "Muscle-Up",
    muscleGroup: "skills",
    equipment: "Bodyweight",
    mode: "calisthenics",
    tags: ["skills", "pull", "push"],
    video: {
      primaryMuscles: ["Lats", "Chest", "Triceps"],
      equipment: ["Pull-up bar"],
      technique: ["Explosive pull.", "Quick transition.", "Strong dip lockout."],
      commonErrors: ["Chicken wing transition", "No false grip when needed"],
    },
  },
  {
    id: "handstand",
    name: "Handstand Hold",
    muscleGroup: "skills",
    equipment: "Bodyweight",
    mode: "calisthenics",
    tags: ["skills", "shoulders"],
    video: {
      primaryMuscles: ["Shoulders", "Core"],
      equipment: ["Wall or floor"],
      technique: ["Stack joints.", "Push the floor away.", "Breathe steadily."],
      commonErrors: ["Banana back", "Holding breath"],
    },
  },
  {
    id: "front-lever",
    name: "Front Lever",
    muscleGroup: "skills",
    equipment: "Bodyweight",
    mode: "calisthenics",
    tags: ["skills", "pull", "core"],
    video: {
      primaryMuscles: ["Lats", "Core", "Shoulders"],
      equipment: ["Pull-up bar"],
      technique: ["Depress scapula.", "Hollow body.", "Progress from tuck to advanced tuck."],
      commonErrors: ["Piking hips", "Bent arms"],
    },
  },
  {
    id: "planche-lean",
    name: "Planche Lean",
    muscleGroup: "skills",
    equipment: "Bodyweight",
    mode: "calisthenics",
    tags: ["skills", "push", "shoulders"],
    video: {
      primaryMuscles: ["Shoulders", "Chest", "Core"],
      equipment: ["Floor or parallettes"],
      technique: ["Protract scapula.", "Lean forward gradually.", "Keep elbows locked."],
      commonErrors: ["Collapsing shoulders", "Excessive lumbar arch"],
    },
  },
];

export function getExerciseById(id: string): Exercise | undefined {
  return physicalExercises.find((e) => e.id === id);
}

export const mockTodayWorkout: TodayWorkout = {
  id: "push-strength-a",
  name: "Gym · Push",
  label: "Gym · Push",
  focus: "Chest, shoulders & triceps",
  estimatedMinutes: 57,
  exerciseCount: 4,
  setCount: 12,
  exercises: [
    {
      id: "we-1",
      exerciseId: "barbell-bench-press",
      order: 1,
      sets: 3,
      repRange: "6–8",
      rir: "1–2",
      restSeconds: 150,
      setPrescriptions: [
        {
          setNumber: 1,
          setType: "working",
          targetReps: "6–8",
          targetWeight: 82.5,
          targetRir: 2,
          previousWeight: 80,
          previousReps: 7,
        },
        {
          setNumber: 2,
          setType: "working",
          targetReps: "6–8",
          targetWeight: 82.5,
          targetRir: 1,
          previousWeight: 80,
          previousReps: 6,
        },
        {
          setNumber: 3,
          setType: "working",
          targetReps: "6–8",
          targetWeight: 82.5,
          targetRir: 1,
          previousWeight: 77.5,
          previousReps: 8,
        },
      ],
    },
    {
      id: "we-2",
      exerciseId: "incline-dumbbell-press",
      order: 2,
      sets: 3,
      repRange: "8–10",
      rir: "1–2",
      restSeconds: 120,
      setPrescriptions: [
        {
          setNumber: 1,
          setType: "working",
          targetReps: "8–10",
          targetWeight: 32,
          previousWeight: 30,
          previousReps: 9,
        },
        {
          setNumber: 2,
          setType: "working",
          targetReps: "8–10",
          targetWeight: 32,
          previousWeight: 30,
          previousReps: 8,
        },
        {
          setNumber: 3,
          setType: "working",
          targetReps: "8–10",
          targetWeight: 32,
          previousWeight: 30,
          previousReps: 8,
        },
      ],
    },
    {
      id: "we-3",
      exerciseId: "cable-fly",
      order: 3,
      sets: 3,
      repRange: "10–12",
      restSeconds: 90,
      supersetGroup: "A",
      setPrescriptions: [
        {
          setNumber: 1,
          setType: "superset",
          targetReps: "10–12",
          targetWeight: 15,
          previousWeight: 12.5,
          previousReps: 12,
        },
        {
          setNumber: 2,
          setType: "superset",
          targetReps: "10–12",
          targetWeight: 15,
          previousWeight: 12.5,
          previousReps: 11,
        },
        {
          setNumber: 3,
          setType: "superset",
          targetReps: "10–12",
          targetWeight: 15,
          previousWeight: 12.5,
          previousReps: 10,
        },
      ],
    },
    {
      id: "we-4",
      exerciseId: "lateral-raise",
      order: 4,
      sets: 3,
      repRange: "12–15",
      restSeconds: 60,
      supersetGroup: "A",
      setPrescriptions: [
        {
          setNumber: 1,
          setType: "superset",
          targetReps: "12–15",
          targetWeight: 10,
          previousWeight: 8,
          previousReps: 14,
        },
        {
          setNumber: 2,
          setType: "superset",
          targetReps: "12–15",
          targetWeight: 10,
          previousWeight: 8,
          previousReps: 13,
        },
        {
          setNumber: 3,
          setType: "superset",
          targetReps: "12–15",
          targetWeight: 10,
          previousWeight: 8,
          previousReps: 12,
        },
      ],
    },
  ],
};

export const mockWeeklyOverview: WeeklyDay[] = [
  { day: "MON", label: "Mon", workout: "Gym · Push", status: "completed" },
  { day: "TUE", label: "Tue", workout: "Gym · Pull", status: "completed" },
  { day: "WED", label: "Wed", workout: "Gym · Legs", status: "completed" },
  { day: "THU", label: "Thu", status: "rest" },
  { day: "FRI", label: "Fri", workout: "Gym · Push", status: "today" },
  { day: "SAT", label: "Sat", workout: "Calisthenics", status: "upcoming" },
  { day: "SUN", label: "Sun", status: "rest" },
];

export const mockTrainingMetrics: TrainingMetric[] = [
  { id: "workouts", label: "Workouts", value: "12" },
  { id: "volume", label: "Total volume", value: "24,850", unit: "KG" },
  { id: "sets", label: "Sets", value: "182" },
  { id: "time", label: "Training time", value: "11H 42M" },
  { id: "streak", label: "Current streak", value: "8", unit: "DAYS" },
  { id: "prs", label: "Personal records", value: "17" },
];

export const mockWeeklySnapshot: WeeklySnapshot = {
  workouts: 4,
  sets: 31,
  volumeKg: 8420,
  prs: 3,
  streak: 12,
};

export const mockPersonalRecords: PersonalRecord[] = [
  {
    id: "pr-1",
    exerciseId: "barbell-bench-press",
    exerciseName: "Barbell Bench Press",
    display: "100 KG × 5",
    previous: "97.5 KG × 5",
    improvement: "+2.5 KG",
    date: "08 SEP",
    mode: "gym",
    category: "weight",
  },
  {
    id: "pr-2",
    exerciseId: "barbell-squat",
    exerciseName: "Barbell Back Squat",
    display: "120 KG × 5",
    previous: "115 KG × 5",
    improvement: "+5 KG",
    date: "05 SEP",
    mode: "gym",
    category: "weight",
  },
  {
    id: "pr-3",
    exerciseId: "deadlift",
    exerciseName: "Conventional Deadlift",
    display: "150 KG × 3",
    previous: "145 KG × 3",
    improvement: "+5 KG",
    date: "02 SEP",
    mode: "gym",
    category: "weight",
  },
  {
    id: "pr-4",
    exerciseId: "pull-up",
    exerciseName: "Pull-Up",
    display: "+30 KG × 5",
    previous: "+25 KG × 5",
    improvement: "+5 KG",
    date: "01 SEP",
    mode: "calisthenics",
    category: "weight",
  },
  {
    id: "pr-5",
    exerciseId: "dip",
    exerciseName: "Parallel Bar Dip",
    display: "+40 KG × 6",
    mode: "calisthenics",
    category: "rep",
    date: "28 AUG",
    improvement: "+1 REP",
  },
  {
    id: "pr-6",
    exerciseId: "barbell-bench-press",
    exerciseName: "Barbell Bench Press",
    display: "116 KG",
    previous: "112 KG",
    improvement: "+4 KG",
    date: "08 SEP",
    mode: "gym",
    category: "1rm",
  },
];

export const mockWorkoutHistory: WorkoutHistoryEntry[] = [
  {
    id: "h-1",
    date: "26 AUG",
    name: "Gym · Push",
    durationMin: 58,
    sets: 24,
    volumeKg: 8420,
    prsAchieved: 2,
    notes: "Strong bench day. Kept RIR honest on flyes.",
    muscleSplit: [
      { muscle: "Chest", percent: 42 },
      { muscle: "Shoulders", percent: 28 },
      { muscle: "Triceps", percent: 20 },
      { muscle: "Core", percent: 10 },
    ],
    exercises: [
      {
        exerciseId: "barbell-bench-press",
        exerciseName: "Barbell Bench Press",
        sets: [
          { weight: 80, reps: 7 },
          { weight: 80, reps: 7 },
          { weight: 77.5, reps: 8 },
        ],
      },
      {
        exerciseId: "incline-dumbbell-press",
        exerciseName: "Incline Dumbbell Press",
        sets: [
          { weight: 30, reps: 9 },
          { weight: 30, reps: 8 },
          { weight: 30, reps: 8 },
        ],
      },
      {
        exerciseId: "cable-fly",
        exerciseName: "Cable Fly",
        sets: [
          { weight: 12.5, reps: 12 },
          { weight: 12.5, reps: 11 },
          { weight: 12.5, reps: 10 },
        ],
      },
    ],
  },
  {
    id: "h-2",
    date: "24 AUG",
    name: "Gym · Pull",
    durationMin: 51,
    sets: 21,
    volumeKg: 6240,
    prsAchieved: 0,
    exercises: [
      {
        exerciseId: "deadlift",
        exerciseName: "Conventional Deadlift",
        sets: [
          { weight: 140, reps: 5 },
          { weight: 140, reps: 5 },
          { weight: 130, reps: 6 },
        ],
      },
      {
        exerciseId: "pull-up",
        exerciseName: "Pull-Up",
        sets: [
          { weight: 20, reps: 6 },
          { weight: 20, reps: 5 },
          { weight: 0, reps: 8 },
        ],
      },
    ],
  },
  {
    id: "h-3",
    date: "22 AUG",
    name: "Gym · Legs",
    durationMin: 63,
    sets: 25,
    volumeKg: 9110,
    prsAchieved: 1,
    exercises: [
      {
        exerciseId: "barbell-squat",
        exerciseName: "Barbell Back Squat",
        sets: [
          { weight: 115, reps: 5 },
          { weight: 115, reps: 5 },
          { weight: 110, reps: 6 },
        ],
      },
    ],
  },
];

export const mockBenchProgress: ExerciseProgressPoint[] = [
  { month: "JUN", value: 72.5 },
  { month: "JUL", value: 75 },
  { month: "AUG", value: 77.5 },
  { month: "SEP", value: 80 },
  { month: "OCT", value: 82.5 },
];

export const mockVolumeSeries: Record<"7D" | "30D" | "90D" | "1Y" | "ALL", VolumePoint[]> = {
  "7D": [
    { label: "MON", value: 8420 },
    { label: "TUE", value: 6240 },
    { label: "WED", value: 0 },
    { label: "THU", value: 9110 },
    { label: "FRI", value: 0 },
    { label: "SAT", value: 7100 },
    { label: "SUN", value: 0 },
  ],
  "30D": [
    { label: "W1", value: 28400 },
    { label: "W2", value: 30120 },
    { label: "W3", value: 27650 },
    { label: "W4", value: 31280 },
  ],
  "90D": [
    { label: "JUL", value: 98200 },
    { label: "AUG", value: 104400 },
    { label: "SEP", value: 112800 },
  ],
  "1Y": [
    { label: "Q1", value: 280000 },
    { label: "Q2", value: 310000 },
    { label: "Q3", value: 335000 },
    { label: "Q4", value: 298000 },
  ],
  ALL: [
    { label: "2024", value: 980000 },
    { label: "2025", value: 1120000 },
    { label: "2026", value: 420000 },
  ],
};

export const mockMuscleDistribution: MuscleDistributionItem[] = [
  { muscle: "Chest", percent: 28 },
  { muscle: "Back", percent: 24 },
  { muscle: "Shoulders", percent: 18 },
  { muscle: "Legs", percent: 16 },
  { muscle: "Arms", percent: 10 },
  { muscle: "Core", percent: 4 },
];

export const mockTrainingInsights: TrainingInsight[] = [
  {
    id: "ins-1",
    kind: "progression",
    title: "Progression",
    body: "Bench press volume is up 8% over the last 4 weeks.",
  },
  {
    id: "ins-2",
    kind: "balance",
    title: "Balance",
    body: "Your pulling volume is currently 32% below your pushing volume.",
  },
  {
    id: "ins-3",
    kind: "recovery",
    title: "Load",
    body: "Your last three sessions have increased total volume progressively.",
  },
  {
    id: "ins-4",
    kind: "pr",
    title: "Personal records",
    body: "You set 3 new personal records this month.",
  },
  {
    id: "ins-5",
    kind: "recommendation",
    title: "Next session",
    body: "Consider adding one additional back-off set to your bench press next session.",
  },
];

export const mockBodyWeightSeries: BodyMetricPoint[] = [
  { date: "01 AUG", weightKg: 74.2 },
  { date: "08 AUG", weightKg: 73.8 },
  { date: "15 AUG", weightKg: 73.5 },
  { date: "22 AUG", weightKg: 73.1 },
  { date: "29 AUG", weightKg: 72.8 },
  { date: "05 SEP", weightKg: 72.6 },
  { date: "11 SEP", weightKg: 72.4 },
];

export const mockBodyMeasurements: BodyMeasurement[] = [
  { id: "bm-1", label: "Chest", value: "102 CM", delta: "+1.0" },
  { id: "bm-2", label: "Waist", value: "78 CM", delta: "−2.0" },
  { id: "bm-3", label: "Arms", value: "38 CM", delta: "+0.5" },
  { id: "bm-4", label: "Thighs", value: "58 CM", delta: "+0.8" },
];

export const mockProgressPhotos: ProgressPhoto[] = [
  { id: "pp-1", date: "01 SEP", angle: "front", placeholderLabel: "Front" },
  { id: "pp-2", date: "01 AUG", angle: "front", placeholderLabel: "Front" },
  { id: "pp-3", date: "01 JUL", angle: "front", placeholderLabel: "Front" },
];

function buildSeptemberConsistency(): ConsistencyDay[] {
  const levels: Record<number, 0 | 1 | 2 | 3> = {
    1: 2,
    2: 1,
    3: 3,
    4: 0,
    5: 2,
    6: 2,
    7: 0,
    8: 3,
    9: 1,
    10: 2,
    11: 0,
    12: 3,
    13: 2,
    14: 0,
    15: 1,
    16: 3,
  };
  const days: ConsistencyDay[] = [];
  for (let d = 1; d <= 30; d += 1) {
    const date = new Date(2026, 8, d); // Sep 2026
    days.push({
      date: `2026-09-${String(d).padStart(2, "0")}`,
      dayOfMonth: d,
      weekday: date.getDay(),
      level: levels[d] ?? (d <= 16 ? ((d % 3) as 0 | 1 | 2 | 3) : 0),
      label: levels[d] ? "Trained" : undefined,
    });
  }
  return days;
}

export const mockConsistency: ConsistencyStats = {
  currentStreak: 12,
  bestStreak: 27,
  workoutsThisMonth: 14,
  monthLabel: "September 2026",
  heatmap: buildSeptemberConsistency(),
};

export const mockRoutines: TrainingRoutine[] = [
  {
    id: "rt-1",
    name: "Gym · Push A",
    description: "Gym push day with progressive overload targets.",
    mode: "gym",
    daysPerWeek: 2,
    exercises: [
      {
        exerciseId: "barbell-bench-press",
        sets: 3,
        repRange: "6–8",
        rir: "1–2",
        restSeconds: 150,
      },
      {
        exerciseId: "incline-dumbbell-press",
        sets: 3,
        repRange: "8–10",
        rir: "1–2",
        restSeconds: 120,
      },
      {
        exerciseId: "cable-fly",
        sets: 3,
        repRange: "10–15",
        rir: "1–2",
        restSeconds: 90,
        supersetGroup: "A",
      },
      {
        exerciseId: "lateral-raise",
        sets: 3,
        repRange: "12–15",
        rir: "1–2",
        restSeconds: 60,
        supersetGroup: "A",
      },
    ],
  },
  {
    id: "rt-2",
    name: "Calisthenics · Skills",
    description: "Skill holds and weighted vertical pulling.",
    mode: "calisthenics",
    daysPerWeek: 3,
    exercises: [
      {
        exerciseId: "pull-up",
        sets: 4,
        repRange: "5–8",
        restSeconds: 120,
      },
      {
        exerciseId: "front-lever",
        sets: 4,
        repRange: "8–12 SEC",
        restSeconds: 120,
        notes: "Advanced tuck",
      },
      {
        exerciseId: "handstand",
        sets: 5,
        repRange: "30–45 SEC",
        restSeconds: 90,
      },
    ],
  },
];

export const mockCalisthenicsSkills: CalisthenicsSkill[] = [
  { id: "sk-1", name: "Pull-Up", progress: 80, level: "Weighted", reps: 12 },
  { id: "sk-2", name: "Muscle-Up", progress: 60, level: "Strict", reps: 8 },
  { id: "sk-3", name: "Handstand", progress: 70, level: "Wall", holdSeconds: 45 },
  { id: "sk-4", name: "Front Lever", progress: 40, level: "Tuck", holdSeconds: 8 },
  { id: "sk-5", name: "L-Sit", progress: 90, level: "Floor", holdSeconds: 30 },
];

export const muscleGroupFilters = [
  "ALL",
  "CHEST",
  "BACK",
  "SHOULDERS",
  "ARMS",
  "LEGS",
  "CORE",
  "PUSH",
  "PULL",
  "SKILLS",
] as const;

export const gymMuscleFilters = [
  "ALL",
  "CHEST",
  "BACK",
  "SHOULDERS",
  "ARMS",
  "LEGS",
  "CORE",
  "PUSH",
  "PULL",
] as const;

export const calisthenicsMuscleFilters = [
  "ALL",
  "PUSH",
  "PULL",
  "LEGS",
  "CORE",
  "SKILLS",
] as const;
