"use client";

import { m, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer, viewport } from "@/animations";

type StaggerProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
};

export function Stagger({ children, className, ...props }: StaggerProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <m.div
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={staggerContainer}
      className={cn(className)}
      {...props}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({ children, className, ...props }: StaggerProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <m.div variants={fadeInUp} className={cn(className)} {...props}>
      {children}
    </m.div>
  );
}
