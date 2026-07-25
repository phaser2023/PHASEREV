export interface SavedAssessment {
  unitSystem: "metric" | "imperial";
  heightCm: number;
  weightKg: number;
  age: number;
  targetWeightKg: number;
  goalId: string;
  activityId: string;
  bmi: number;
  completedAt: string;
}

export interface MacroTarget {
  current: number;
  target: number;
}

export interface MealLogEntry {
  id: string;
  meal: string;
  time: string;
  calories: number;
  logged: boolean;
}

export interface UserProfileData {
  assessment: SavedAssessment | null;
  nutrition: {
    calories: MacroTarget;
    protein: MacroTarget;
    carbs: MacroTarget;
    fat: MacroTarget;
    hydration: { current: number; target: number; unit: string };
    mealLog: MealLogEntry[];
    selectedRegionId: string;
  };
  mood: {
    todayMoodId: string | null;
    lastLoggedDate: string | null;
  };
  dashboard: {
    streak: number;
    weeklyGoal: number;
  };
}
