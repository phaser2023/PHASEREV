export const assessmentPreview = {
  headline: "Build your baseline profile",
  subheadline:
    "Height, weight, target, and goals — we translate your inputs into a clear starting point across training, nutrition, and recovery.",
  duration: "2 min",
  cta: "See your plan",
} as const;

export const assessmentGoals = [
  {
    id: "lose-fat",
    label: "Lose body fat",
    description: "Reduce weight while preserving lean mass and energy.",
  },
  {
    id: "build-muscle",
    label: "Build muscle",
    description: "Prioritize strength, hypertrophy, and progressive overload.",
  },
  {
    id: "recompose",
    label: "Recomposition",
    description: "Shift body composition without chasing a single number on the scale.",
  },
  {
    id: "maintain",
    label: "Maintain & optimize",
    description: "Hold your current weight and sharpen habits across pillars.",
  },
  {
    id: "performance",
    label: "Sport performance",
    description: "Train for speed, power, endurance, or competition peaks.",
  },
] as const;

export const assessmentActivityLevels = [
  {
    id: "sedentary",
    label: "Mostly sedentary",
    description: "Desk-led days with little structured training.",
  },
  {
    id: "light",
    label: "1–2 sessions / week",
    description: "Light activity or inconsistent gym time.",
  },
  {
    id: "moderate",
    label: "3–4 sessions / week",
    description: "Regular training with moderate weekly volume.",
  },
  {
    id: "high",
    label: "5+ sessions / week",
    description: "High-frequency training or active lifestyle.",
  },
  {
    id: "athlete",
    label: "Competitive athlete",
    description: "Structured sport schedule with periodized demands.",
  },
] as const;

export const assessmentStepsMeta = [
  { id: "body", title: "Body metrics", description: "Height, weight, and current BMI." },
  { id: "goal", title: "Your target", description: "Goal direction and target weight." },
  { id: "activity", title: "Training load", description: "How you move week to week." },
  { id: "results", title: "Your profile", description: "Baseline summary and recommended path." },
] as const;

export const communityPreview = {
  headline: "Join the Phase Rev Community",
  subheadline: "Connect with members, share progress, and join group sessions led by our coaches.",
  members: "12,400+",
  groups: "48",
  events: "Weekly",
  cta: "Explore Community",
} as const;
