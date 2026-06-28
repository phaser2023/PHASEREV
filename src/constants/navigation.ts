export const publicNavItems = [
  { label: "Ecosystem", href: "/ecosystem" },
  { label: "Physical", href: "/physical-performance" },
  { label: "Athletic", href: "/athletic-performance" },
  { label: "Nutrition", href: "/rev-nutrition" },
  { label: "Mental", href: "/mental-wellness" },
  { label: "Coaches", href: "/coaches" },
  { label: "Pricing", href: "/pricing" },
] as const;

export const footerLinks = {
  pillars: [
    { label: "Physical Performance", href: "/physical-performance" },
    { label: "Athletic Performance", href: "/athletic-performance" },
    { label: "Rev Nutrition", href: "/rev-nutrition" },
    { label: "Mental Wellness", href: "/mental-wellness" },
  ],
  platform: [
    { label: "Ecosystem", href: "/ecosystem" },
    { label: "Coaches", href: "/coaches" },
    { label: "Pricing", href: "/pricing" },
    { label: "Rev Dashboard", href: "/rev/overview" },
  ],
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Contact", href: "#" },
  ],
} as const;

export const revNavItems = [
  { label: "Overview", href: "/rev/overview", icon: "LayoutDashboard" },
  { label: "Workouts", href: "/rev/overview", icon: "Dumbbell", disabled: true },
  { label: "Nutrition", href: "/rev/overview", icon: "Apple", disabled: true },
  { label: "Mental", href: "/rev/overview", icon: "Brain", disabled: true },
  { label: "Progress", href: "/rev/overview", icon: "TrendingUp", disabled: true },
  { label: "Settings", href: "/rev/overview", icon: "Settings", disabled: true },
] as const;

export const siteMeta = {
  name: "Phase Rev",
  tagline: "Holistic wellness & performance",
  description:
    "Physical training, athletic mastery, precision nutrition, and mental wellness — brought together in one membership.",
} as const;

export const featureFlags = {
  enableCommandPalette: false,
  enablePageTransitions: true,
  enableSmoothScroll: true,
} as const;
