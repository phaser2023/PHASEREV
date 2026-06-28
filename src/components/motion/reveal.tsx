"use client";

import { m, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { animationDurations, animationEasings } from "@/constants/theme";
import { viewport } from "@/animations";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  ...props
}: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <m.div
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{
        duration: reduced ? 0 : animationDurations.slow,
        ease: animationEasings.entrance,
        delay: reduced ? 0 : delay,
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </m.div>
  );
}

export function RevealFade({
  children,
  className,
  delay = 0,
  ...props
}: Omit<RevealProps, "y">) {
  const reduced = useReducedMotion();

  return (
    <m.div
      initial={reduced ? false : { opacity: 0 }}
      whileInView={reduced ? undefined : { opacity: 1 }}
      viewport={viewport}
      transition={{
        duration: reduced ? 0 : animationDurations.slow,
        ease: animationEasings.entrance,
        delay: reduced ? 0 : delay,
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </m.div>
  );
}
