import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { nutritionSummary } from "@/constants/dashboard";
import { defaultNutritionRegionId } from "@/constants/nutrition-regions";
import { nutritionMealLog } from "@/constants/nutrition-page";
import { TEST_MEMBER_USER } from "@/constants/test-auth";
import type {
  MealLogEntry,
  SavedAssessment,
  UserProfileData,
} from "@/types/user-profile";

function createDefaultProfile(): UserProfileData {
  return {
    assessment: null,
    nutrition: {
      calories: { ...nutritionSummary.calories },
      protein: { ...nutritionSummary.protein },
      carbs: { ...nutritionSummary.carbs },
      fat: { ...nutritionSummary.fat },
      hydration: { ...nutritionSummary.hydration },
      mealLog: nutritionMealLog.map((entry) => ({ ...entry })),
      selectedRegionId: defaultNutritionRegionId,
    },
    mood: {
      todayMoodId: null,
      lastLoggedDate: null,
    },
    dashboard: {
      streak: 14,
      weeklyGoal: 85,
    },
  };
}

/** Rich seed for the demo member — shows the product with realistic saved state. */
function createTestMemberSeed(): UserProfileData {
  const base = createDefaultProfile();

  return {
    ...base,
    assessment: {
      unitSystem: "metric",
      heightCm: 175,
      weightKg: 76,
      age: 28,
      targetWeightKg: 72,
      goalId: "recompose",
      activityId: "moderate",
      bmi: 24.8,
      completedAt: new Date().toISOString(),
    },
    mood: {
      todayMoodId: "good",
      lastLoggedDate: new Date().toISOString().slice(0, 10),
    },
  };
}

interface UserDataState {
  profiles: Record<string, UserProfileData>;
  getProfile: (userId: string) => UserProfileData;
  ensureProfile: (userId: string) => UserProfileData;
  saveAssessment: (userId: string, assessment: SavedAssessment) => void;
  setMood: (userId: string, moodId: string) => void;
  updateMealLog: (userId: string, mealLog: MealLogEntry[]) => void;
  setSelectedRegion: (userId: string, regionId: string) => void;
  resetProfile: (userId: string) => void;
}

export const useUserDataStore = create<UserDataState>()(
  devtools(
    persist(
      (set, get) => ({
        profiles: {},

        getProfile: (userId) => {
          return get().profiles[userId] ?? createDefaultProfile();
        },

        ensureProfile: (userId) => {
          const existing = get().profiles[userId];
          if (existing) return existing;

          const profile =
            userId === TEST_MEMBER_USER.id ? createTestMemberSeed() : createDefaultProfile();

          set((state) => ({
            profiles: { ...state.profiles, [userId]: profile },
          }));

          return profile;
        },

        saveAssessment: (userId, assessment) => {
          set((state) => {
            const current = state.profiles[userId] ?? createDefaultProfile();
            return {
              profiles: {
                ...state.profiles,
                [userId]: { ...current, assessment },
              },
            };
          });
        },

        setMood: (userId, moodId) => {
          const today = new Date().toISOString().slice(0, 10);
          set((state) => {
            const current = state.profiles[userId] ?? createDefaultProfile();
            return {
              profiles: {
                ...state.profiles,
                [userId]: {
                  ...current,
                  mood: { todayMoodId: moodId, lastLoggedDate: today },
                },
              },
            };
          });
        },

        updateMealLog: (userId, mealLog) => {
          set((state) => {
            const current = state.profiles[userId] ?? createDefaultProfile();
            return {
              profiles: {
                ...state.profiles,
                [userId]: {
                  ...current,
                  nutrition: { ...current.nutrition, mealLog },
                },
              },
            };
          });
        },

        setSelectedRegion: (userId, regionId) => {
          set((state) => {
            const current = state.profiles[userId] ?? createDefaultProfile();
            return {
              profiles: {
                ...state.profiles,
                [userId]: {
                  ...current,
                  nutrition: { ...current.nutrition, selectedRegionId: regionId },
                },
              },
            };
          });
        },

        resetProfile: (userId) => {
          set((state) => {
            const next = { ...state.profiles };
            delete next[userId];
            return { profiles: next };
          });
        },
      }),
      { name: "phase-rev-user-data" },
    ),
    { name: "user-data-store" },
  ),
);
