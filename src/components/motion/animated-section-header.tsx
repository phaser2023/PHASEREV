"use client";

import { m, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/layout/section-header";
import { fadeInUp, viewport } from "@/animations";
import { animationDurations, animationEasings } from "@/constants/theme";

interface AnimatedSectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function AnimatedSectionHeader({
  align = "left",
  className,
  ...props
}: AnimatedSectionHeaderProps) {
  const reduced = useReducedMotion();

  return (
    <m.div
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "show"}
      viewport={viewport}
      variants={fadeInUp}
    >
      <SectionHeader {...props} align={align} className={className} showDivider={false} />
      <m.div
        className={cn(
          "mb-14 h-px w-12 origin-left bg-white/[0.08]",
          align === "center" && "mx-auto origin-center",
        )}
        initial={reduced ? false : { scaleX: 0, opacity: 0 }}
        whileInView={reduced ? undefined : { scaleX: 1, opacity: 1 }}
        viewport={viewport}
        transition={{
          duration: animationDurations.slow,
          ease: animationEasings.entrance,
          delay: 0.15,
        }}
      />
    </m.div>
  );
}
