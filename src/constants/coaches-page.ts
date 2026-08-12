export const coachPageCopy = {
  hero: {
    eyebrow: "Elite coaching",
    headline: ["COACHES", "WHO MOVE", "YOU FORWARD."],
    subheadline:
      "Specialists across strength, athletic performance, nutrition and mental performance — built around where you are and where you're going.",
    primaryCta: { label: "Explore coaches", href: "#roster" },
    secondaryCta: { label: "Find your coach", href: "/pricing" },
    meta: [
      { label: "Phase", value: "01" },
      { label: "Focus", value: "Coaching" },
      { label: "Specialties", value: "04" },
      { label: "Format", value: "Live + remote" },
    ],
  },
  philosophy: {
    label: "Why Phase Rev",
    statement:
      "Your coach shouldn't just give you a workout. They should understand what you're trying to become.",
    body: "Phase Rev coaches work inside a full performance ecosystem — training, sport, nutrition and mental wellness connected to your actual goals, not generic templates.",
  },
  specialties: [
    {
      number: "01",
      title: "Strength",
      description: "Build force, structure and resilience.",
      filter: "strength" as const,
    },
    {
      number: "02",
      title: "Athletic performance",
      description: "Train for sport with intent.",
      filter: "athletic" as const,
    },
    {
      number: "03",
      title: "Nutrition",
      description: "Fuel that supports the work.",
      filter: "nutrition" as const,
    },
    {
      number: "04",
      title: "Mental performance",
      description: "Clarity under pressure.",
      filter: "mental" as const,
    },
  ],
  roster: {
    eyebrow: "The roster",
    title: "Meet the people behind the performance.",
  },
  statement: {
    lines: ["THE RIGHT COACH", "CHANGES HOW", "YOU TRAIN."],
    subline: "The relationship is the program. Choose with intention.",
  },
  cta: {
    eyebrow: "Next phase",
    headline: ["READY FOR", "YOUR NEXT", "PHASE?"],
    body: "Find the specialist who fits where you're going — then book through Performance or Elite memberships.",
    primary: { label: "View memberships", href: "/pricing" },
    secondary: { label: "Start assessment", href: "/#assessment" },
  },
} as const;

export type CoachFilter = "all" | "strength" | "athletic" | "nutrition" | "mental";

export const coachFilters: { id: CoachFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "strength", label: "Strength" },
  { id: "athletic", label: "Athletic" },
  { id: "nutrition", label: "Nutrition" },
  { id: "mental", label: "Mental" },
];
