"use client";

import { useRef } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import { Check, Circle } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Reveal } from "@/components/motion";
import { MemberPreviewGate } from "@/components/membership/member-preview-gate";
import { ProgressFill } from "@/components/motion/progress-fill";
import { animationDurations, animationEasings } from "@/constants/theme";
import { useMemberAccess, useUserProfile } from "@/hooks/use-member-access";
import { nutritionWeeklyTrend } from "@/constants/nutrition-page";
import { cn } from "@/lib/utils";

interface MacroData {
  current: number;
  target: number;
}

interface NutritionDashboardSectionProps {
  calories: MacroData;
  protein: MacroData;
  carbs: MacroData;
  fat: MacroData;
  hydration: { current: number; target: number; unit: string };
  weeklyTrend: readonly { day: string; calories: number; target: number }[];
  mealLog: readonly {
    id: string;
    meal: string;
    time: string;
    calories: number;
    logged: boolean;
  }[];
}

function MacroBar({
  label,
  current,
  target,
  unit = "g",
  delay,
}: MacroData & { label: string; unit?: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const reduced = useReducedMotion();
  const pct = Math.min((current / target) * 100, 100);

  return (
    <div ref={ref}>
      <div className="mb-2 flex items-end justify-between">
        <span className="text-xs text-text-muted">{label}</span>
        <span className="font-mono text-sm font-medium">
          {current}
          <span className="text-text-muted"> / {target}{unit}</span>
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <m.div
          className="h-full rounded-full bg-accent-green"
          initial={{ width: reduced ? `${pct}%` : "0%" }}
          animate={{ width: inView || reduced ? `${pct}%` : "0%" }}
          transition={{ duration: animationDurations.slow, ease: animationEasings.entrance, delay }}
        />
      </div>
    </div>
  );
}

export function NutritionDashboardSection({
  calories: defaultCalories,
  protein: defaultProtein,
  carbs: defaultCarbs,
  fat: defaultFat,
  hydration: defaultHydration,
  weeklyTrend = nutritionWeeklyTrend,
  mealLog: defaultMealLog,
}: NutritionDashboardSectionProps) {
  const { isMember } = useMemberAccess();
  const profile = useUserProfile();

  const calories = isMember && profile ? profile.nutrition.calories : defaultCalories;
  const protein = isMember && profile ? profile.nutrition.protein : defaultProtein;
  const carbs = isMember && profile ? profile.nutrition.carbs : defaultCarbs;
  const fat = isMember && profile ? profile.nutrition.fat : defaultFat;
  const hydration = isMember && profile ? profile.nutrition.hydration : defaultHydration;
  const mealLog = isMember && profile ? profile.nutrition.mealLog : defaultMealLog;

  const caloriePct = Math.round((calories.current / calories.target) * 100);
  const hydrationPct = Math.min((hydration.current / hydration.target) * 100, 100);
  const loggedCount = mealLog.filter((m) => m.logged).length;

  const dashboardContent = (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
          {/* Main dashboard */}
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-bg-elevated">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] px-6 py-5 sm:px-8">
                <div>
                  <p className="text-sm font-semibold">Today&apos;s overview</p>
                  <p className="mt-0.5 text-xs text-text-muted">Thursday · Training day</p>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-accent-green/20 bg-accent-green/[0.06] px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
                  <span className="text-[11px] font-medium text-accent-green">On track</span>
                </span>
              </div>

              <div className="p-6 sm:p-8">
                {/* Calorie hero */}
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <p className="text-[11px] font-medium tracking-wide text-text-muted uppercase">
                      Calories consumed
                    </p>
                    <p className="mt-1 font-mono text-5xl font-semibold tracking-tight">
                      {calories.current.toLocaleString()}
                    </p>
                    <p className="mt-1 text-sm text-text-secondary">
                      of {calories.target.toLocaleString()} kcal ·{" "}
                      <span className="text-accent-green">{calories.target - calories.current} remaining</span>
                    </p>
                  </div>
                  <div className="relative flex h-24 w-24 items-center justify-center">
                    <svg className="absolute inset-0 -rotate-90" viewBox="0 0 96 96">
                      <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        fill="none"
                        stroke="#085F70"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 40}
                        strokeDashoffset={2 * Math.PI * 40 * (1 - caloriePct / 100)}
                      />
                    </svg>
                    <span className="font-mono text-lg font-semibold">{caloriePct}%</span>
                  </div>
                </div>

                {/* Macro bars */}
                <div className="mt-10 space-y-5 border-t border-white/[0.06] pt-8">
                  <MacroBar label="Protein" {...protein} delay={0.1} />
                  <MacroBar label="Carbs" {...carbs} delay={0.2} />
                  <MacroBar label="Fat" {...fat} delay={0.3} />
                </div>

                {/* Hydration */}
                <div className="mt-8 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-text-muted">Hydration</p>
                      <p className="mt-1 font-mono text-2xl font-semibold">
                        {hydration.current}
                        <span className="text-base font-normal text-text-muted">{hydration.unit}</span>
                      </p>
                    </div>
                    <p className="font-mono text-sm text-text-muted">
                      / {hydration.target}
                      {hydration.unit}
                    </p>
                  </div>
                  <ProgressFill percent={hydrationPct} className="mt-4 h-2" />
                </div>

                {/* Weekly trend */}
                <div className="mt-8 border-t border-white/[0.06] pt-8">
                  <p className="mb-5 text-xs font-medium tracking-wide text-text-muted uppercase">
                    Weekly calories
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    {weeklyTrend.map((day) => {
                      const pct = Math.min((day.calories / day.target) * 100, 110);
                      const isToday = day.day === "Thu";
                      return (
                        <div key={day.day} className="flex flex-1 flex-col items-center gap-2">
                          <div className="relative flex h-20 w-full items-end justify-center">
                            <div
                              className={cn(
                                "w-full max-w-[28px] rounded-t-sm transition-all duration-500",
                                isToday ? "bg-accent-green" : "bg-white/[0.12]",
                              )}
                              style={{ height: `${Math.min(pct, 100)}%` }}
                            />
                          </div>
                          <span
                            className={cn(
                              "font-mono text-[10px]",
                              isToday ? "font-semibold text-accent-green" : "text-text-muted",
                            )}
                          >
                            {day.day}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Meal log sidebar */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-bg-elevated">
              <div className="border-b border-white/[0.06] px-6 py-5 sm:px-8">
                <p className="text-sm font-semibold">Meal log</p>
                <p className="mt-0.5 text-xs text-text-muted">
                  {loggedCount} of {mealLog.length} logged today
                </p>
              </div>

              <div className="flex-1 space-y-1 p-4 sm:p-6">
                {mealLog.map((entry) => (
                  <div
                    key={entry.id}
                    className={cn(
                      "flex items-center gap-4 rounded-xl px-4 py-4 transition-colors",
                      entry.logged ? "bg-white/[0.02]" : "border border-dashed border-white/[0.06]",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                        entry.logged
                          ? "bg-accent-green/15 text-accent-green"
                          : "border border-white/[0.1] text-text-muted",
                      )}
                    >
                      {entry.logged ? (
                        <Check className="h-4 w-4" strokeWidth={2} />
                      ) : (
                        <Circle className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "truncate text-sm font-medium",
                          !entry.logged && "text-text-muted",
                        )}
                      >
                        {entry.meal}
                      </p>
                      <p className="mt-0.5 text-xs text-text-muted">{entry.time}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-text-muted">
                      {entry.calories} kcal
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/[0.06] p-4 sm:p-6">
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-center">
                  <p className="text-xs text-text-muted">Estimated daily total</p>
                  <p className="mt-1 font-mono text-2xl font-semibold">
                    {mealLog.reduce((sum, m) => sum + (m.logged ? m.calories : 0), 0).toLocaleString()}
                    <span className="text-sm font-normal text-text-muted"> kcal logged</span>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
  );

  return (
    <Section variant="muted" id="dashboard">
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="Daily tracking"
          title="Your nutrition command center"
          subtitle={
            isMember
              ? "Everything you need to stay on target — macros, hydration, and meal history in one view."
              : "Track macros, hydration, and meals in one place — personalized after you join."
          }
        />

        {isMember ? (
          dashboardContent
        ) : (
          <MemberPreviewGate
            className="rounded-2xl"
            title="Your nutrition command center"
            description="Daily macros, hydration progress, and meal logs are saved to your account — sign in to explore with the demo member."
            primaryCta={{ label: "Sign in", href: "/login" }}
            secondaryCta={{ label: "See memberships", href: "/pricing" }}
          >
            {dashboardContent}
          </MemberPreviewGate>
        )}
      </Container>
    </Section>
  );
}
