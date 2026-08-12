"use client";

import Link from "next/link";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader } from "@/components/motion";
import { AccordionGallery } from "@/components/gallery/accordion-gallery";
import {
  coachGalleryDefaults,
  coachesToGalleryItems,
} from "./coach-gallery-config";
import type { CoachFlyerData } from "./coach-flyer-card";

interface CoachesGridSectionProps {
  title: string;
  subtitle?: string;
  coaches: readonly CoachFlyerData[];
  columns?: 2 | 3 | 4;
  showEyebrow?: boolean;
}

export function CoachesGridSection({
  title,
  subtitle,
  coaches,
  showEyebrow = true,
}: CoachesGridSectionProps) {
  return (
    <Section variant="muted" className="overflow-hidden">
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow={showEyebrow ? "Roster" : undefined}
          title={title}
          subtitle={subtitle}
        />

        <div className="mx-auto w-full max-w-[600px] px-2 sm:max-w-[640px]">
          <AccordionGallery
            items={coachesToGalleryItems(coaches)}
            {...coachGalleryDefaults}
            height={420}
          />
        </div>

        <p className="mt-6 text-center">
          <Link
            href="/coaches"
            className="font-mono text-[10px] tracking-[0.16em] text-text-muted uppercase transition-colors hover:text-accent-champagne"
          >
            View full roster →
          </Link>
        </p>
      </Container>
    </Section>
  );
}
