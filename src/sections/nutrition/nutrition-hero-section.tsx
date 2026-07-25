"use client";

import { useRef } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout";
import { CTAButton } from "@/components/buttons/cta-button";
import { MemberPreviewGate } from "@/components/membership/member-preview-gate";
import { fadeInUpSubtle, heroContainer } from "@/animations";
import { animationDurations, animationEasings } from "@/constants/theme";
import { nutritionSummary } from "@/constants/dashboard";
import { useUserProfile } from "@/hooks/use-member-access";
import { cn } from "@/lib/utils";

interface NutritionHeroProps {
  badge: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  stats: readonly { value: string; label: string }[];
}

function MacroArc({
  label,
  current,
  target,
  delay,
}: {
  label: string;
  current: number;
  target: number;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const pct = Math.min((current / target) * 100, 100);
  const circumference = 2 * Math.PI * 36;
  const offset = circumference * (1 - pct / 100);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative h-[72px] w-[72px]">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
          <m.circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="#085F70"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: reduced ? offset : circumference }}
            animate={{ strokeDashoffset: inView || reduced ? offset : circumference }}
            transition={{ duration: 1.2, ease: animationEasings.entrance, delay }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-xs font-semibold">{current}</span>
        </div>
      </div>
      <span className="mt-2 text-[10px] text-text-muted">{label}</span>
    </div>
  );
}

function DashboardPreview() {
  const profile = useUserProfile();
  const nutrition = profile?.nutrition ?? {
    calories: nutritionSummary.calories,
    protein: nutritionSummary.protein,
    carbs: nutritionSummary.carbs,
    fat: nutritionSummary.fat,
    hydration: nutritionSummary.hydration,
    mealLog: [],
  };

  const { calories, protein, carbs, fat, hydration } = nutrition;
  const caloriePct = Math.round((calories.current / calories.target) * 100);

  const plannedMeals = profile
    ? nutrition.mealLog.slice(0, 3).map((entry) => ({
        name: entry.meal,
        kcal: entry.calories,
        done: entry.logged,
      }))
    : [
        { name: "Morning Metabolic Bowl", kcal: 420, done: true },
        { name: "High Protein Bowl", kcal: 620, done: true },
        { name: "Recovery Dinner", kcal: 540, done: false },
      ];

  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-accent-green/[0.04] blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-bg-elevated shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.08]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.08]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.08]" />
          </div>
          <span className="ml-2 font-mono text-[10px] tracking-wide text-text-muted">
            Rev Nutrition · Today
          </span>
          <span className="ml-auto flex items-center gap-1.5 rounded-full border border-accent-green/20 bg-accent-green/[0.06] px-2 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-green animate-pulse" />
            <span className="text-[10px] font-medium text-accent-green">Live</span>
          </span>
        </div>

        <div className="p-6 sm:p-8">
          {/* Calorie hero */}
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium tracking-wide text-text-muted uppercase">
                Calories remaining
              </p>
              <p className="mt-1 font-mono text-5xl font-semibold tracking-tight sm:text-6xl">
                {calories.target - calories.current}
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                of {calories.target.toLocaleString()} kcal target
              </p>
            </div>
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
              <svg className="absolute inset-0 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#085F70"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 34}
                  strokeDashoffset={2 * Math.PI * 34 * (1 - caloriePct / 100)}
                />
              </svg>
              <span className="font-mono text-sm font-semibold">{caloriePct}%</span>
            </div>
          </div>

          {/* Macro rings */}
          <div className="mt-8 grid grid-cols-4 gap-2 border-t border-white/[0.06] pt-8">
            <MacroArc label="Protein" current={protein.current} target={protein.target} delay={0.2} />
            <MacroArc label="Carbs" current={carbs.current} target={carbs.target} delay={0.3} />
            <MacroArc label="Fat" current={fat.current} target={fat.target} delay={0.4} />
            <div className="flex flex-col items-center">
              <div className="flex h-[72px] w-[72px] flex-col items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.02]">
                <span className="font-mono text-xs font-semibold">{hydration.current}</span>
                <span className="text-[9px] text-text-muted">/ {hydration.target}L</span>
              </div>
              <span className="mt-2 text-[10px] text-text-muted">Water</span>
            </div>
          </div>

          {/* Today's meals preview */}
          <div className="mt-8 space-y-2">
            <p className="text-[10px] font-medium tracking-wide text-text-muted uppercase">
              Today&apos;s plan
            </p>
            {plannedMeals.map((meal) => (
              <div
                key={meal.name}
                className={cn(
                  "flex items-center justify-between rounded-lg border px-3 py-2.5",
                  meal.done
                    ? "border-white/[0.04] bg-white/[0.02]"
                    : "border-dashed border-white/[0.08] bg-transparent",
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                      meal.done
                        ? "border-accent-green/40 bg-accent-green/15"
                        : "border-white/[0.12]",
                    )}
                  >
                    {meal.done && (
                      <svg className="h-2.5 w-2.5 text-accent-green" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span className={cn("text-xs", meal.done ? "text-text-secondary" : "text-text-muted")}>
                    {meal.name}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-text-muted">{meal.kcal} kcal</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function NutritionHeroSection({
  badge,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  stats,
}: NutritionHeroProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden border-b border-white/[0.06] pt-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(8, 95, 112,0.05),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_80%,rgba(8, 95, 112,0.02),transparent_40%)]" />

      <Container
        size="wide"
        className="relative flex flex-1 flex-col justify-center py-12 sm:py-16 lg:py-20"
      >
        <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-20">
          <m.div
            variants={reduced ? undefined : heroContainer}
            initial={reduced ? false : "hidden"}
            animate={reduced ? undefined : "show"}
            className="min-w-0"
          >
            <m.p
              variants={fadeInUpSubtle}
              className="text-xs font-medium tracking-[0.15em] text-accent-green uppercase"
            >
              {badge}
            </m.p>
            <m.h1
              variants={fadeInUpSubtle}
              className="mt-4 max-w-xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
            >
              {headline}
            </m.h1>
            <m.p
              variants={fadeInUpSubtle}
              className="mt-5 max-w-lg text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              {subheadline}
            </m.p>
            <m.div variants={fadeInUpSubtle} className="mt-9 flex flex-wrap gap-3">
              <CTAButton label={primaryCta.label} href={primaryCta.href} />
              <CTAButton label={secondaryCta.label} href={secondaryCta.href} variant="secondary" />
            </m.div>

            <m.div
              variants={fadeInUpSubtle}
              className="mt-12 grid grid-cols-3 gap-6 border-t border-white/[0.06] pt-10 sm:max-w-md"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
                </div>
              ))}
            </m.div>
          </m.div>

          <m.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: animationDurations.slow, ease: animationEasings.entrance, delay: 0.2 }}
            className="min-w-0"
          >
            <MemberPreviewGate
              className="rounded-2xl"
              compact
              title="Your daily nutrition view"
              description="See calories, macros, and today's meal plan synced to your profile — available after sign-in."
              primaryCta={{ label: "Sign in to preview", href: "/login" }}
              secondaryCta={{ label: "View plans", href: "/pricing" }}
            >
              <DashboardPreview />
            </MemberPreviewGate>
          </m.div>
        </div>
      </Container>
    </section>
  );
}
