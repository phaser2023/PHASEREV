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

interface CoachProfilesSectionProps {
  coaches: readonly CoachFlyerData[];
}

export function CoachProfilesSection({ coaches }: CoachProfilesSectionProps) {
  return (
    <Section className="!pt-10 overflow-hidden">
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="The roster"
          title="Meet the coaches"
          subtitle="Hover to preview — click any flyer to open it enlarged."
        />

        <div className="mx-auto w-full max-w-[620px] px-2 sm:max-w-[660px]">
          <AccordionGallery
            items={coachesToGalleryItems(coaches)}
            {...coachGalleryDefaults}
            height={480}
          />
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm text-text-secondary">
            Performance and Elite memberships unlock coach access across the roster.
          </p>
          <Link
            href="/pricing"
            className="font-mono text-[11px] tracking-[0.16em] text-text-primary uppercase transition-colors hover:text-accent-champagne"
          >
            View memberships →
          </Link>
        </div>
      </Container>
    </Section>
  );
}
