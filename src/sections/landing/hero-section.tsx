"use client";

import { m, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout";
import { CTAButton } from "@/components/buttons/cta-button";
import { HeroVideo } from "@/components/media/hero-video";
import { AnimatedCounter } from "@/components/overlays/animated-counter";
import {
  fadeInUpSubtle,
  heroContainer,
  scaleIn,
} from "@/animations";
import { animationDurations, animationEasings } from "@/constants/theme";

interface HeroStat {
  value: string;
  label: string;
}

interface HeroSectionProps {
  badge: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  stats?: readonly HeroStat[];
}

export function HeroSection({
  badge,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  stats,
}: HeroSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative flex min-h-screen w-full flex-col border-b border-white/[0.06] pt-16">
      <Container
        size="wide"
        className="flex flex-1 flex-col justify-center py-10 sm:py-12 lg:py-16"
      >
        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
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

            <m.div variants={fadeInUpSubtle} className="mt-8 flex flex-wrap gap-3">
              <CTAButton label={primaryCta.label} href={primaryCta.href} />
              {secondaryCta && (
                <CTAButton
                  label={secondaryCta.label}
                  href={secondaryCta.href}
                  variant="secondary"
                />
              )}
            </m.div>

            {stats && (
              <m.dl
                variants={fadeInUpSubtle}
                className="mt-12 grid grid-cols-2 gap-6 border-t border-white/[0.06] pt-8 sm:grid-cols-4"
              >
                {stats.map((stat, i) => (
                  <m.div
                    key={stat.label}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={reduced ? undefined : { opacity: 1, y: 0 }}
                    transition={{
                      duration: animationDurations.base,
                      ease: animationEasings.entrance,
                      delay: 0.5 + i * 0.08,
                    }}
                  >
                    <dt className="font-mono text-2xl font-semibold text-text-primary">
                      <AnimatedCounter value={stat.value} />
                    </dt>
                    <dd className="mt-1 text-xs text-text-muted">{stat.label}</dd>
                  </m.div>
                ))}
              </m.dl>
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
