"use client";

import { Activity, Award, Globe, Target } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const iconMap = {
  Target,
  Activity,
  Award,
  Globe,
} as const;

interface ValueProp {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof iconMap;
}

interface NutritionValueStripProps {
  items: readonly ValueProp[];
}

export function NutritionValueStrip({ items }: NutritionValueStripProps) {
  return (
    <Section className="!py-0">
      <Container size="wide">
        <div className="border-y border-white/[0.06] bg-white/[0.01]">
          <Stagger className="grid divide-y divide-white/[0.06] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {items.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <StaggerItem key={item.id}>
                  <Reveal>
                    <div className="flex gap-4 px-6 py-8 sm:px-8 lg:py-10">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02]">
                        <Icon className="h-4 w-4 text-accent-green" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold tracking-tight">{item.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
