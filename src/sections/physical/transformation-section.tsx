"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Reveal } from "@/components/motion";
import { GlassCard } from "@/components/cards/glass-card";
import { CinematicMediaPlaceholder } from "@/components/overlays/cinematic-media-placeholder";

interface TransformationSectionProps {
  title: string;
  subtitle: string;
}

function PhaseCard({
  phase,
  week,
  label,
  sublabel,
  delay,
}: {
  phase: string;
  week: string;
  label: string;
  sublabel: string;
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <GlassCard hover={false} className="overflow-hidden p-0">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-text-muted uppercase">
              {phase}
            </p>
            <p className="mt-0.5 text-sm font-medium text-text-primary">{week}</p>
          </div>
          <span className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1 font-mono text-xs text-text-muted">
            {phase === "Before" ? "Baseline" : "Complete"}
          </span>
        </div>
        <CinematicMediaPlaceholder
          label={label}
          sublabel={sublabel}
          aspectRatio="portrait"
          className="rounded-none border-0"
        />
      </GlassCard>
    </Reveal>
  );
}

export function TransformationSection({ title, subtitle }: TransformationSectionProps) {
  return (
    <Section variant="muted">
      <Container size="wide">
        <AnimatedSectionHeader eyebrow="Results" title={title} subtitle={subtitle} />
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
          <PhaseCard
            phase="Before"
            week="Week 0"
            label="Starting point"
            sublabel="Baseline assessment"
            delay={0}
          />

          <Reveal delay={0.1} className="flex justify-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03]">
              <ArrowRight className="hidden h-4 w-4 text-text-muted md:block" />
              <ArrowDown className="h-4 w-4 text-text-muted md:hidden" />
            </div>
          </Reveal>

          <PhaseCard
            phase="After"
            week="Week 12"
            label="Transformation"
            sublabel="Program complete"
            delay={0.15}
          />
        </div>

        <Reveal delay={0.2} className="mt-10">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { value: "12", label: "Week program" },
              { value: "94%", label: "Completion rate" },
              { value: "3.2×", label: "Avg. strength gain" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-5 py-4 text-center"
              >
                <p className="font-mono text-2xl font-semibold text-text-primary">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
