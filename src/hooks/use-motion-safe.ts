"use client";

import { useReducedMotion } from "framer-motion";

export function useMotionSafe() {
  const reduced = useReducedMotion();
  return {
    reduced: reduced ?? false,
    y: reduced ? 0 : 20,
    ySubtle: reduced ? 0 : 12,
    duration: reduced ? 0 : undefined,
  };
}
