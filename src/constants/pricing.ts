export const membershipTiers = [
  {
    id: "essential",
    name: "Essential",
    price: 49,
    period: "month",
    description: "Foundation access to all four pillars with guided programs.",
    highlighted: false,
    features: [
      "All pillar program libraries",
      "Basic meal planning",
      "Meditation & breathing library",
      "Progress tracking",
      "Community access",
    ],
    cta: "Start Essential",
  },
  {
    id: "performance",
    name: "Performance",
    price: 99,
    period: "month",
    description: "Advanced coaching tools, personalized guidance, and priority support.",
    highlighted: true,
    features: [
      "Everything in Essential",
      "Personalized food & workout guidance",
      "Advanced macro tracking",
      "Monthly coach consultation",
      "Sport-specific programs",
      "Achievement system",
    ],
    cta: "Go Performance",
  },
  {
    id: "elite",
    name: "Elite",
    price: 199,
    period: "month",
    description: "White-glove experience with dedicated coaching and video analysis.",
    highlighted: false,
    features: [
      "Everything in Performance",
      "Weekly 1:1 coaching sessions",
      "Video form analysis",
      "Custom meal plans",
      "Priority booking",
      "Exclusive content",
    ],
    cta: "Join Elite",
  },
] as const;

export const featureComparison = [
  { feature: "Program Libraries", essential: true, performance: true, elite: true },
  { feature: "Personalized guidance", essential: false, performance: true, elite: true },
  { feature: "Coach Consultations", essential: false, performance: "Monthly", elite: "Weekly" },
  { feature: "Video Analysis", essential: false, performance: false, elite: true },
  { feature: "Custom Meal Plans", essential: false, performance: false, elite: true },
  { feature: "Community Access", essential: true, performance: true, elite: true },
  { feature: "Achievement System", essential: false, performance: true, elite: true },
  { feature: "Priority Support", essential: false, performance: true, elite: true },
] as const;

export const membershipPreview = {
  headline: "Choose Your Path",
  subheadline: "Every membership includes all four pillars. Upgrade for deeper coaching and one-to-one support.",
} as const;
