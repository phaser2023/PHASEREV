import { animationDurations } from "@/constants/theme";

export const gsapDefaults = {
  duration: animationDurations.slow,
  ease: "power3.out",
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
