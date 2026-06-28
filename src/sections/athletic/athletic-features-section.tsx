"use client";

import { Brain, Eye, Zap } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Stagger, StaggerItem } from "@/components/motion";
import { GlassCard } from "@/components/cards/glass-card";

const features = [
  {
    icon: Brain,
    title: "Performance psychology",
    description: "Frameworks for focus and composure under pressure.",
  },
  {
    icon: Eye,
    title: "Visualization",
    description: "Structured imagery to rehearse performance before competition.",
  },
  {
    icon: Zap,
    title: "Reaction training",
    description: "Drills that sharpen reflexes and decision speed.",
  },
];

export function AthleticFeaturesSection() {
  return (
    <Section variant="muted">
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="Mind & body"
          title="Beyond physical training"
          subtitle="Athletic excellence requires mental precision alongside conditioning."
        />
        <Stagger className="grid gap-6 md:grid-cols-3">
          {features.map((f, index) => (
            <StaggerItem key={f.title}>
              <GlassCard hover className="flex h-full flex-col">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03]">
                    <f.icon className="h-5 w-5 text-text-muted" />
                  </div>
                  <span className="font-mono text-xs text-text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-base font-semibold">{f.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                  {f.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
