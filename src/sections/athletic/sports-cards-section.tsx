"use client";

import { Check } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Stagger, StaggerItem } from "@/components/motion";
import { GlassCard } from "@/components/cards/glass-card";
import { CinematicMediaPlaceholder } from "@/components/overlays/cinematic-media-placeholder";

interface Sport {
  id: string;
  title: string;
  tagline: string;
  features: readonly string[];
}

interface SportsCardsSectionProps {
  title: string;
  subtitle?: string;
  sports: readonly Sport[];
}

export function SportsCardsSection({
  title,
  subtitle,
  sports,
}: SportsCardsSectionProps) {
  return (
    <Section>
      <Container size="wide">
        <AnimatedSectionHeader eyebrow="Sports" title={title} subtitle={subtitle} />
        <Stagger className="grid gap-6 lg:grid-cols-3">
          {sports.map((sport) => (
            <StaggerItem key={sport.id}>
              <GlassCard hover className="flex h-full flex-col overflow-hidden p-0">
                <CinematicMediaPlaceholder
                  label={sport.title}
                  sublabel={sport.tagline}
                  aspectRatio="video"
                  className="rounded-none border-0"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium tracking-wide text-text-muted uppercase">
                    Includes
                  </p>
                  <ul className="mt-4 space-y-3">
                    {sport.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-text-secondary"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-green" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
