export const colors = {
  bgPrimary: "#050505",
  bgSecondary: "#0D0D0D",
  bgCard: "rgba(255,255,255,0.04)",
  border: "rgba(255,255,255,0.08)",
  accentGreen: "#8DFF4D",
  accentCyan: "#00E5FF",
  textPrimary: "#F6F6F6",
  textSecondary: "#9CA3AF",
} as const;

export const typography = {
  heading: "var(--font-space-grotesk)",
  body: "var(--font-inter)",
  mono: "var(--font-jetbrains-mono)",
} as const;

export const animationDurations = {
  fast: 0.15,
  base: 0.3,
  slow: 0.6,
  cinematic: 1.2,
} as const;

export const animationEasings = {
  default: [0.25, 0.1, 0.25, 1] as const,
  entrance: [0.16, 1, 0.3, 1] as const,
  exit: [0.7, 0, 0.84, 0] as const,
} as const;
