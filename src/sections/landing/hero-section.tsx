"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useTheme } from "next-themes";
import { Container } from "@/components/layout";
import { MagneticButton } from "@/components/buttons/magnetic-button";
import { AnimatedCounter } from "@/components/overlays/animated-counter";
import { fadeInUpSubtle, heroContainer } from "@/animations";
import { animationDurations, animationEasings } from "@/constants/theme";

const Lightfall = dynamic(() => import("@/components/effects/lightfall"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-bg-primary" />,
});

const LIGHTFALL_COLORS = ["#77A7B0", "#085F70", "#5E97A2"] as const;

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
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["0%", "14%"]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.55, 0.85],
    reduced ? [1, 1, 1] : [1, 0.55, 0],
  );
  const veilOpacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.75],
    reduced ? [0.85, 0.85, 0.85] : [0.55, 0.85, 1],
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden pt-20"
    >
      <m.div style={{ y: bgY }} className="absolute inset-0 will-change-transform">
        <Lightfall
          colors={[...LIGHTFALL_COLORS]}
          backgroundColor={isLight ? "#9BC4CC" : "#042A32"}
          speed={0.7}
          streakCount={isLight ? 4 : 6}
          streakWidth={1}
          streakLength={1}
          glow={isLight ? 0.7 : 1}
          density={0.8}
          twinkle={0.8}
          zoom={2.4}
          backgroundGlow={isLight ? 0.45 : 0.7}
          opacity={isLight ? 0.85 : 1}
          mouseInteraction={!reduced}
          mouseStrength={0.7}
          mouseRadius={0.7}
          paused={!!reduced}
          mixBlendMode={isLight ? "multiply" : undefined}
        />
        <div
          className={
            isLight
              ? "pointer-events-none absolute inset-0 bg-bg-primary/20"
              : "pointer-events-none absolute inset-0 bg-bg-primary/45"
          }
        />
        <div
          className={
            isLight
              ? "pointer-events-none absolute inset-0 bg-gradient-to-b from-bg-primary/25 via-bg-primary/10 to-transparent"
              : "pointer-events-none absolute inset-0 bg-gradient-to-b from-bg-primary/50 via-bg-primary/35 to-transparent"
          }
        />
        <div
          className={
            isLight
              ? "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(243,246,246,0.05)_0%,rgba(243,246,246,0.35)_100%)]"
              : "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.25)_0%,rgba(5,5,5,0.55)_100%)]"
          }
        />
      </m.div>

      <m.div
        style={{ opacity: veilOpacity }}
        className={
          isLight
            ? "pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[55%] bg-gradient-to-b from-transparent via-bg-primary/45 to-bg-primary"
            : "pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[55%] bg-gradient-to-b from-transparent via-bg-primary/75 to-bg-primary"
        }
      />

      <Container
        size="wide"
        className="pointer-events-none relative z-10 flex flex-1 flex-col items-center justify-center py-20 sm:py-24"
      >
        <m.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="will-change-transform"
        >
          <m.div
            variants={reduced ? undefined : heroContainer}
            initial={reduced ? false : "hidden"}
            animate={reduced ? undefined : "show"}
            className="pointer-events-none flex w-full max-w-4xl flex-col items-center text-center"
          >
            <m.div
              variants={fadeInUpSubtle}
              className="flex flex-col items-center gap-3"
            >
              <span className="h-px w-8 bg-accent-primary/70" aria-hidden />
              <p className="text-[11px] font-medium tracking-[0.22em] text-text-muted uppercase">
                {badge}
              </p>
            </m.div>

            <m.h1
              variants={fadeInUpSubtle}
              className="mt-6 max-w-[14ch] text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.03em] text-text-primary sm:max-w-none sm:text-6xl lg:text-7xl lg:leading-[1.02]"
            >
              {headline}
            </m.h1>

            <m.p
              variants={fadeInUpSubtle}
              className="mt-6 max-w-lg text-[15px] leading-relaxed text-text-secondary/90 sm:text-base"
            >
              {subheadline}
            </m.p>

            <m.div
              variants={fadeInUpSubtle}
              className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-3"
            >
              <MagneticButton label={primaryCta.label} href={primaryCta.href} />
              {secondaryCta && (
                <MagneticButton
                  label={secondaryCta.label}
                  href={secondaryCta.href}
                  variant="secondary"
                />
              )}
            </m.div>

            {stats && (
              <m.dl
                variants={fadeInUpSubtle}
                className="mt-16 grid w-full max-w-xl grid-cols-2 gap-x-8 gap-y-8 sm:mt-20 sm:max-w-2xl sm:grid-cols-4 sm:gap-x-4"
              >
                {stats.map((stat, i) => (
                  <m.div
                    key={stat.label}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={reduced ? undefined : { opacity: 1, y: 0 }}
                    transition={{
                      duration: animationDurations.base,
                      ease: animationEasings.entrance,
                      delay: 0.55 + i * 0.07,
                    }}
                  >
                    <dt className="font-mono text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
                      <AnimatedCounter value={stat.value} />
                    </dt>
                    <dd className="mt-1.5 text-[11px] tracking-wide text-text-muted">
                      {stat.label}
                    </dd>
                  </m.div>
                ))}
              </m.dl>
            )}
          </m.div>
        </m.div>
      </Container>
    </section>
  );
}
