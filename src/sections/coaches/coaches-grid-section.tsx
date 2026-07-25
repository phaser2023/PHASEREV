"use client";

import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Stagger, StaggerItem } from "@/components/motion";
import { GlassCard } from "@/components/cards/glass-card";
import { CinematicMediaPlaceholder } from "@/components/overlays/cinematic-media-placeholder";

interface Coach {
  id: string;
  name: string;
  role: string;
  pillar: string;
  specialty: string;
  rating: number;
  sessions: number;
  credentials?: readonly string[];
}

interface CoachesGridSectionProps {
  title: string;
  subtitle?: string;
  coaches: readonly Coach[];
  columns?: 2 | 3 | 4;
  showEyebrow?: boolean;
}

export function CoachesGridSection({
  title,
  subtitle,
  coaches,
  columns = 3,
  showEyebrow = true,
}: CoachesGridSectionProps) {
  const gridClass = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <Section variant="muted">
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow={showEyebrow ? "Coaches" : undefined}
          title={title}
          subtitle={subtitle}
        />

        <Stagger className={`grid gap-6 ${gridClass}`}>
          {coaches.map((coach) => (
            <StaggerItem key={coach.id}>
              <Link href="/coaches" className="group block h-full">
                <GlassCard className="flex h-full flex-col overflow-hidden p-0">
                  <div className="relative">
                    <CinematicMediaPlaceholder
                      label={coach.name}
                      sublabel={coach.role}
                      aspectRatio="square"
                      className="rounded-none border-0"
                    />
                    <span className="absolute left-3 top-3 rounded-md border border-white/[0.1] bg-black/40 px-2 py-0.5 text-[10px] font-medium text-text-primary uppercase backdrop-blur-sm">
                      {coach.pillar}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                      <Star className="h-3.5 w-3.5 fill-accent-champagne text-accent-champagne" />
                      <span className="font-mono">{coach.rating}</span>
                      <span>· {coach.specialty}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold transition-colors group-hover:text-text-primary">
                      {coach.name}
                    </h3>
                    <p className="mt-1 text-xs text-text-muted">
                      {coach.sessions.toLocaleString()} sessions
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-medium text-text-muted transition-colors group-hover:text-accent-green">
                      View profile
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
