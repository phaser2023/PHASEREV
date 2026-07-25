"use client";

import { m, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout";
import { CTAButton } from "@/components/buttons/cta-button";
import { HeroVideo } from "@/components/media/hero-video";
import { fadeInUpSubtle, heroContainer, scaleIn } from "@/animations";
import { animationDurations, animationEasings } from "@/constants/theme";

interface PillarHeroSectionProps {
  badge: string;
  headline: string;
  subheadline: string;
  videoLabel: string;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PillarHeroSection({
  badge,
  headline,
  subheadline,
  videoLabel,
  cta,
  secondaryCta,
}: PillarHeroSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden border-b border-white/[0.06] pt-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(8, 95, 112,0.04),transparent_50%)]" />

      <Container
        size="wide"
        className="relative flex flex-1 flex-col justify-center py-10 sm:py-12 lg:py-16"
      >
        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <m.div
            variants={reduced ? undefined : heroContainer}
            initial={reduced ? false : "hidden"}
            animate={reduced ? undefined : "show"}
            className="min-w-0"
          >
            <m.p
              variants={fadeInUpSubtle}
              className="text-xs font-medium tracking-[0.15em] text-text-muted uppercase"
            >
              {badge}
            </m.p>
            <m.h1
              variants={fadeInUpSubtle}
              className="mt-4 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]"
            >
              {headline}
            </m.h1>
            <m.p
              variants={fadeInUpSubtle}
              className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              {subheadline}
            </m.p>
            {(cta || secondaryCta) && (
              <m.div variants={fadeInUpSubtle} className="mt-9 flex flex-wrap gap-3">
                {cta && <CTAButton label={cta.label} href={cta.href} />}
                {secondaryCta && (
                  <CTAButton
                    label={secondaryCta.label}
                    href={secondaryCta.href}
                    variant="secondary"
                  />
                )}
              </m.div>
            )}
          </m.div>

          <m.div
            initial={reduced ? false : { opacity: 0, scale: 0.98 }}
            animate={reduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{
              duration: animationDurations.slow,
              ease: animationEasings.entrance,
              delay: 0.15,
            }}
            className="min-w-0"
          >
            <m.div
              variants={reduced ? undefined : scaleIn}
              initial={reduced ? false : "hidden"}
              animate={reduced ? undefined : "show"}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.01] p-1.5"
            >
              <HeroVideo />
            </m.div>
          </m.div>
        </div>
      </Container>
    </section>
  );
}
