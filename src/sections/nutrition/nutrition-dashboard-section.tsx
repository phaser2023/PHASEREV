"use client";

import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Reveal } from "@/components/motion";
import { MacroVizSection } from "@/sections/nutrition/macro-viz-section";
import { HydrationWidget } from "@/sections/nutrition/hydration-widget";

interface MacroData {
  current: number;
  target: number;
}

interface NutritionDashboardSectionProps {
  calories: MacroData;
  protein: MacroData;
  carbs: MacroData;
  fat: MacroData;
  hydration: {
    current: number;
    target: number;
    unit: string;
  };
}

export function NutritionDashboardSection({
  calories,
  protein,
  carbs,
  fat,
  hydration,
}: NutritionDashboardSectionProps) {
  return (
    <Section variant="muted">
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="Daily tracking"
          title="Macros & hydration"
          subtitle="Live nutrition intelligence that adapts to your training load and goals."
        />
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <MacroVizSection
              calories={calories}
              protein={protein}
              carbs={carbs}
              fat={fat}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <HydrationWidget
              current={hydration.current}
              target={hydration.target}
              unit={hydration.unit}
            />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
