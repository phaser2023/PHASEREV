"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Clock } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader } from "@/components/motion";
import { ProgressFill } from "@/components/motion/progress-fill";
import { cn } from "@/lib/utils";
import type { MealPeriod } from "@/constants/nutrition-page";

interface MealPlan {
  id: string;
  title: string;
  period: Exclude<MealPeriod, "all">;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  cuisine: string;
  prepTime: string;
  description: string;
  tags: readonly string[];
}

interface MealPlanCardsSectionProps {
  title: string;
  subtitle?: string;
  meals: readonly MealPlan[];
}

const PERIOD_TABS: { id: MealPeriod; label: string }[] = [
  { id: "all", label: "All meals" },
  { id: "breakfast", label: "Breakfast" },
  { id: "lunch", label: "Lunch" },
  { id: "dinner", label: "Dinner" },
  { id: "snack", label: "Snacks" },
];

const PERIOD_LABELS: Record<Exclude<MealPeriod, "all">, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
};

const MACRO_MAX = { protein: 50, carbs: 60, fat: 30 } as const;

function MealCard({ meal }: { meal: MealPlan }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.015] transition-all duration-300 hover:border-white/[0.1] hover:bg-white/[0.03]">
      {/* Visual header */}
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-white/[0.04] via-transparent to-accent-green/[0.03]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(8, 95, 112,0.06),transparent_55%)]" />
        <div className="absolute inset-0 flex items-end justify-between p-5">
          <span className="rounded-md border border-white/[0.08] bg-black/30 px-2 py-1 text-[10px] font-medium tracking-wide text-text-muted uppercase backdrop-blur-sm">
            {meal.cuisine}
          </span>
          <span className="rounded-md border border-white/[0.08] bg-black/30 px-2 py-1 text-[10px] font-medium text-text-secondary backdrop-blur-sm">
            {PERIOD_LABELS[meal.period]}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-snug tracking-tight">{meal.title}</h3>
          <div className="shrink-0 text-right">
            <p className="font-mono text-xl font-semibold leading-none">{meal.calories}</p>
            <p className="mt-0.5 text-[10px] text-text-muted uppercase">kcal</p>
          </div>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">{meal.description}</p>

        <div className="mt-5 flex items-center gap-1.5 text-xs text-text-muted">
          <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
          {meal.prepTime}
        </div>

        {/* Macro bars */}
        <div className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5">
          {(
            [
              { label: "Protein", value: meal.protein, max: MACRO_MAX.protein },
              { label: "Carbs", value: meal.carbs, max: MACRO_MAX.carbs },
              { label: "Fat", value: meal.fat, max: MACRO_MAX.fat },
            ] as const
          ).map((macro) => (
            <div key={macro.label}>
              <div className="mb-1 flex justify-between text-[10px]">
                <span className="text-text-muted">{macro.label}</span>
                <span className="font-mono text-text-secondary">{macro.value}g</span>
              </div>
              <ProgressFill
                percent={Math.min((macro.value / macro.max) * 100, 100)}
                className="h-1"
              />
            </div>
          ))}
        </div>

        {meal.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {meal.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[10px] text-text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function MealPlanCardsSection({
  title,
  subtitle,
  meals,
}: MealPlanCardsSectionProps) {
  const [activePeriod, setActivePeriod] = useState<MealPeriod>("all");

  const filtered =
    activePeriod === "all" ? meals : meals.filter((m) => m.period === activePeriod);

  return (
    <Section id="meals">
      <Container size="wide">
        <AnimatedSectionHeader eyebrow="Meal plans" title={title} subtitle={subtitle} />

        {/* Period filter */}
        <div className="mb-10 flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PERIOD_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActivePeriod(tab.id)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm transition-all duration-200",
                activePeriod === tab.id
                  ? "bg-white/[0.08] text-text-primary ring-1 ring-white/[0.08]"
                  : "text-text-secondary hover:text-text-primary",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={activePeriod}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
          >
            {filtered.map((meal) => (
              <MealCard key={meal.id} meal={meal} />
            ))}
          </m.div>
        </AnimatePresence>
      </Container>
    </Section>
  );
}
