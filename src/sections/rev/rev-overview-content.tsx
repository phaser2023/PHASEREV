"use client";

import {
  progressCards,
  workoutSummary,
  achievements,
  recentActivity,
} from "@/constants/dashboard";
import { MacroVizSection } from "@/sections/nutrition/macro-viz-section";
import { HydrationWidget } from "@/sections/nutrition/hydration-widget";
import { ProgressCardsSection } from "@/sections/rev/progress-cards-section";
import { WorkoutSummarySection } from "@/sections/rev/workout-summary-section";
import { AchievementsSection } from "@/sections/rev/achievements-section";
import { RecentActivitySection } from "@/sections/rev/recent-activity-section";
import { GlassCard } from "@/components/cards/glass-card";
import { Brain } from "lucide-react";
import { useUserProfile } from "@/hooks/use-member-access";

export function RevOverviewContent() {
  const profile = useUserProfile();

  if (!profile) return null;

  const { nutrition, dashboard } = profile;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-text-secondary">Dashboard</p>
          <h2 className="text-2xl font-semibold">Overview</h2>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-accent-green/20 bg-accent-green/10 px-4 py-2 sm:flex">
          <span className="font-mono text-sm font-bold text-accent-green">
            {dashboard.streak} day streak
          </span>
        </div>
      </div>

      <ProgressCardsSection cards={progressCards} />

      <div className="grid gap-6 lg:grid-cols-2">
        <WorkoutSummarySection {...workoutSummary} />

        <GlassCard glow="cyan">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-cyan/10">
              <Brain className="h-5 w-5 text-accent-cyan" />
            </div>
            <div>
              <h3 className="font-semibold">Meditation Streak</h3>
              <p className="text-sm text-text-secondary">Keep the momentum going</p>
            </div>
          </div>
          <div className="mt-6 text-center">
            <span className="font-mono text-5xl font-bold text-accent-cyan">
              {dashboard.streak}
            </span>
            <p className="mt-2 text-sm text-text-secondary">consecutive days</p>
          </div>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-accent-cyan"
              style={{ width: `${dashboard.weeklyGoal}%` }}
            />
          </div>
          <p className="mt-2 text-center text-xs text-text-secondary">
            {dashboard.weeklyGoal}% of weekly wellness goal
          </p>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MacroVizSection
            calories={nutrition.calories}
            protein={nutrition.protein}
            carbs={nutrition.carbs}
            fat={nutrition.fat}
            title="Today's macros"
          />
        </div>
        <HydrationWidget
          current={nutrition.hydration.current}
          target={nutrition.hydration.target}
          unit={nutrition.hydration.unit}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AchievementsSection achievements={achievements} />
        <RecentActivitySection activities={recentActivity} />
      </div>
    </div>
  );
}
