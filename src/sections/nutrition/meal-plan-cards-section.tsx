"use client";

import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Stagger, StaggerItem } from "@/components/motion";
import { GlassCard } from "@/components/cards/glass-card";

interface Meal {
  id: string;
  title: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  cuisine: string;
}

interface MealPlanCardsSectionProps {
  title: string;
  subtitle?: string;
  meals: readonly Meal[];
}

export function MealPlanCardsSection({
  title,
  subtitle,
  meals,
}: MealPlanCardsSectionProps) {
  return (
    <Section>
      <Container size="wide">
        <AnimatedSectionHeader eyebrow="Meal plans" title={title} subtitle={subtitle} />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {meals.map((meal) => (
            <StaggerItem key={meal.id}>
              <GlassCard hover className="flex h-full flex-col">
                <span className="inline-flex w-fit rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[10px] font-medium tracking-wide text-text-muted uppercase">
                  {meal.cuisine}
                </span>
                <h3 className="mt-3 text-base font-semibold leading-snug">{meal.title}</h3>
                <div className="mt-5 border-t border-white/[0.06] pt-5">
                  <p className="font-mono text-3xl font-semibold tracking-tight">
                    {meal.calories}
                    <span className="ml-1.5 text-sm font-normal text-text-muted">kcal</span>
                  </p>
                </div>
                <dl className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
                  {[
                    { label: "Protein", value: meal.protein },
                    { label: "Carbs", value: meal.carbs },
                    { label: "Fat", value: meal.fat },
                  ].map((macro) => (
                    <div
                      key={macro.label}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.02] py-2.5"
                    >
                      <dt className="text-text-muted">{macro.label}</dt>
                      <dd className="mt-0.5 font-mono font-medium text-text-primary">
                        {macro.value}g
                      </dd>
                    </div>
                  ))}
                </dl>
              </GlassCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
