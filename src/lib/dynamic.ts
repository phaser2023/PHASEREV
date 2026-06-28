import dynamic from "next/dynamic";

/**
 * Heavy client-only modules should be dynamically imported.
 * Three.js / R3F scenes, GSAP timelines, and chart libraries
 * belong here — not in Server Components.
 */

export const dynamicImports = {
  // threeScene: dynamic(() => import("@/components/overlays/three-scene"), { ssr: false }),
  // progressChart: dynamic(() => import("@/components/charts/progress-chart"), { ssr: false }),
} as const;
