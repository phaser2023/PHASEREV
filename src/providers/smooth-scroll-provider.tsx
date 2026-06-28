"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";
import { featureFlags } from "@/constants/navigation";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  if (!featureFlags.enableSmoothScroll) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}
