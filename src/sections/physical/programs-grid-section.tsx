"use client";

import { Clock, BarChart2 } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Stagger, StaggerItem } from "@/components/motion";
import { GlassCard } from "@/components/cards/glass-card";

interface Program {
  id: string;
  title: string;
  duration: string;
  level: string;
  description: string;
}

interface ProgramsGridSectionProps {
  title: string;
  subtitle?: string;
  programs: readonly Program[];
}

export function ProgramsGridSection({
  title,
  subtitle,
  programs,
}: ProgramsGridSectionProps) {
  return (
    <Section>
      <Container size="wide">
        <AnimatedSectionHeader eyebrow="Programs" title={title} subtitle={subtitle} />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <StaggerItem key={program.id}>
              <GlassCard hover className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="h-px w-8 bg-accent-green/50" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{program.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-xs text-text-muted">
                    <Clock className="h-3 w-3" />
                    {program.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-xs text-text-muted">
                    <BarChart2 className="h-3 w-3" />
                    {program.level}
                  </span>
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-text-secondary">
                  {program.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
