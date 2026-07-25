"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, RevealSlide } from "@/components/motion";
import { CinematicMediaPlaceholder } from "@/components/overlays/cinematic-media-placeholder";

interface PillarData {
  id: string;
  number: string;
  label: string;
  tagline: string;
  description: string;
  route: string;
  services?: readonly string[];
  features?: readonly string[];
  sports?: readonly string[];
}

interface PillarsPreviewSectionProps {
  title: string;
  subtitle: string;
  pillars: readonly PillarData[];
}

const MEDIA: Record<string, { label: string; sub: string }> = {
  physical: { label: "Strength & conditioning", sub: "Programs and coaching" },
  athletic: { label: "Sport performance", sub: "Football, cricket, badminton" },
  nutrition: { label: "Precision nutrition", sub: "Meals, macros, hydration" },
  mental: { label: "Mental performance", sub: "Meditation, journal, mood" },
};

export function PillarsPreviewSection({
  title,
  subtitle,
  pillars,
}: PillarsPreviewSectionProps) {
  return (
    <Section variant="bordered" className="relative z-10 border-t-0 bg-bg-primary">
      <Container size="wide">
        <AnimatedSectionHeader eyebrow="Four pillars" title={title} subtitle={subtitle} />

        <div className="divide-y divide-white/[0.06]">
          {pillars.map((pillar, index) => {
            const items =
              pillar.services ?? pillar.features ?? pillar.sports ?? [];
            const media = MEDIA[pillar.id] ?? { label: pillar.label, sub: pillar.tagline };
            const reversed = index % 2 === 1;

            return (
              <article
                key={pillar.id}
                className="grid items-center gap-10 py-16 first:pt-0 last:pb-0 lg:grid-cols-2 lg:gap-16 lg:py-20"
              >
                <RevealSlide reversed={reversed} className={reversed ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] font-mono text-xs text-text-muted">
                      {pillar.number}
                    </span>
                    <span className="h-px flex-1 bg-white/[0.06]" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {pillar.label}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-text-primary">{pillar.tagline}</p>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-text-secondary">
                    {pillar.description}
                  </p>

                  {items.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {items.slice(0, 5).map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-xs text-text-secondary"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href={pillar.route}
                    className="mt-7 inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-text-primary transition-all duration-200 hover:border-white/[0.14] hover:bg-white/[0.04] hover:text-accent-green"
                  >
                    Explore pillar
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </RevealSlide>

                <RevealSlide reversed={!reversed} delay={0.08} className={reversed ? "lg:order-1" : ""}>
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.01] p-1.5">
                    <CinematicMediaPlaceholder
                      label={media.label}
                      sublabel={media.sub}
                      aspectRatio="video"
                      className="rounded-xl border-0"
                    />
                  </div>
                </RevealSlide>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
