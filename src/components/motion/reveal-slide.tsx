"use client";

import { m, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { slideInLeft, slideInRight, viewport } from "@/animations";

interface RevealSlideProps {
  children: React.ReactNode;
  reversed?: boolean;
  delay?: number;
  className?: string;
}

export function RevealSlide({
  children,
  reversed = false,
  delay = 0,
  className,
}: RevealSlideProps) {
  const reduced = useReducedMotion();

  return (
    <m.div
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "show"}
      viewport={viewport}
      variants={reversed ? slideInRight : slideInLeft}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </m.div>
  );
}
