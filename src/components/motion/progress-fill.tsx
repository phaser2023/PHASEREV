"use client";

import { m, useReducedMotion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { animationDurations, animationEasings } from "@/constants/theme";

interface ProgressFillProps {
  percent: number;
  className?: string;
  barClassName?: string;
}

export function ProgressFill({ percent, className, barClassName }: ProgressFillProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  return (
    <div
      ref={ref}
      className={cn("h-1.5 overflow-hidden rounded-full bg-white/[0.06]", className)}
    >
      <m.div
        className={cn("h-full rounded-full bg-accent-green", barClassName)}
        initial={{ width: reduced ? `${percent}%` : "0%" }}
        animate={{ width: inView || reduced ? `${percent}%` : "0%" }}
        transition={{
          duration: animationDurations.slow,
          ease: animationEasings.entrance,
          delay: 0.2,
        }}
      />
    </div>
  );
}
