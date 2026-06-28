"use client";

import { Clock, Play } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Stagger, StaggerItem } from "@/components/motion";
import { GlassCard } from "@/components/cards/glass-card";

interface Session {
  id: string;
  title: string;
  duration: string;
  type: string;
  level: string;
}

interface MeditationCardsSectionProps {
  title: string;
  subtitle?: string;
  sessions: readonly Session[];
}

export function MeditationCardsSection({
  title,
  subtitle,
  sessions,
}: MeditationCardsSectionProps) {
  return (
    <Section>
      <Container size="wide">
        <AnimatedSectionHeader eyebrow="Practice" title={title} subtitle={subtitle} />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sessions.map((session) => (
            <StaggerItem key={session.id}>
              <GlassCard hover className="group flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[10px] font-medium tracking-wide text-text-muted uppercase">
                    {session.type}
                  </span>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] transition-all duration-300 group-hover:border-accent-green/30 group-hover:bg-accent-green/10">
                    <Play className="ml-0.5 h-3 w-3 text-text-muted transition-colors group-hover:text-accent-green" />
                  </div>
                </div>
                <h3 className="mt-4 text-base font-semibold leading-snug">{session.title}</h3>
                <div className="mt-auto flex items-center gap-3 border-t border-white/[0.06] pt-5 text-xs text-text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {session.duration}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                  <span>{session.level}</span>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
