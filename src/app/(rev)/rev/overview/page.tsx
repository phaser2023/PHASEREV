import {
  progressCards,
  workoutSummary,
  nutritionSummary,
  achievements,
  recentActivity,
  dashboardOverview,
} from "@/constants/dashboard";
import { MacroVizSection } from "@/sections/nutrition/macro-viz-section";
import { HydrationWidget } from "@/sections/nutrition/hydration-widget";
import { ProgressCardsSection } from "@/sections/rev/progress-cards-section";
import { WorkoutSummarySection } from "@/sections/rev/workout-summary-section";
import { AchievementsSection } from "@/sections/rev/achievements-section";
import { RecentActivitySection } from "@/sections/rev/recent-activity-section";
import { GlassCard } from "@/components/cards/glass-card";
import { Brain } from "lucide-react";

export default function RevOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-text-secondary">Dashboard</p>
          <h2 className="text-2xl font-semibold">Overview</h2>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-accent-green/20 bg-accent-green/10 px-4 py-2 sm:flex">
          <span className="font-mono text-sm font-bold text-accent-green">
            {dashboardOverview.streak} day streak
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
              {dashboardOverview.streak}
            </span>
            <p className="mt-2 text-sm text-text-secondary">consecutive days</p>
          </div>
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-accent-cyan"
              style={{ width: `${dashboardOverview.weeklyGoal}%` }}
            />
          </div>
          <p className="mt-2 text-center text-xs text-text-secondary">
            {dashboardOverview.weeklyGoal}% of weekly wellness goal
          </p>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MacroVizSection
            calories={nutritionSummary.calories}
            protein={nutritionSummary.protein}
            carbs={nutritionSummary.carbs}
            fat={nutritionSummary.fat}
          />
        </div>
        <HydrationWidget
          current={nutritionSummary.hydration.current}
          target={nutritionSummary.hydration.target}
          unit={nutritionSummary.hydration.unit}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AchievementsSection achievements={achievements} />
        <RecentActivitySection activities={recentActivity} />
      </div>
    </div>
  );
}
