export const physicalPageCopy = {
  hero: {
    eyebrow: "Physical performance",
    headline: [
      { text: "GYM.", accent: false },
      { text: "CALISTHENICS.", accent: true },
      { text: "REAL TRAINING.", accent: false },
    ],
    subheadline:
      "Strength under the bar. Control with your bodyweight. One system for the work that actually builds you.",
    primaryCta: { label: "Track your workouts", href: "#track" },
    secondaryCta: { label: "Meet coaches", href: "#coaches" },
    meta: [
      { value: "02", label: "Training paths" },
      { value: "Gym", label: "Weights & machines" },
      { value: "Body", label: "Calisthenics" },
    ],
  },
  paths: {
    eyebrow: "Choose your path",
    headline: ["TRAIN THE WAY", "YOU MOVE."],
    items: [
      {
        id: "gym",
        number: "01",
        title: "Gym",
        description:
          "Progressive overload with barbells, dumbbells, and machines — structured sessions you can log and improve.",
        points: ["Compound lifts", "Hypertrophy blocks", "Strength progression"],
      },
      {
        id: "calisthenics",
        number: "02",
        title: "Calisthenics",
        description:
          "Skill, control, and relative strength — from fundamentals to advanced progressions.",
        points: ["Skill progressions", "Mobility & control", "Bodyweight power"],
      },
    ],
  },
  exercises: {
    eyebrow: "Exercise library",
    headline: ["LEARN THE MOVE.", "THEN OWN IT."],
    body: "Technique videos for every exercise — attach your clips here. Study form before you load the bar.",
    cta: { label: "Open in Rev", href: "/login?returnUrl=%2Frev%2Fworkouts" },
  },
  coaches: {
    eyebrow: "Coaches",
    headline: "THE PEOPLE WHO LIVE IN THE WORK.",
    body: "Body transform, calisthenics, and physique — coaches who train the way Phase Rev trains.",
    cta: { label: "Meet coaches", href: "/coaches" },
  },
  track: {
    eyebrow: "Workout tracking",
    headline: ["LOG SETS.", "SEE PROGRESS.", "SHOW UP AGAIN."],
    body: "Track gym and calisthenics sessions inside Rev — weight, reps, rest, history. Sign in to start logging.",
    primaryCta: {
      label: "Start tracking",
      href: "/login?returnUrl=%2Frev%2Fworkouts",
    },
    secondaryCta: { label: "Open Rev", href: "/rev/workouts" },
    features: [
      { label: "Set logging", detail: "Weight · reps · RIR" },
      { label: "Rest timer", detail: "Built into the session" },
      { label: "History", detail: "What you did, when" },
      { label: "Two modes", detail: "Gym + calisthenics" },
    ],
  },
  finalCta: {
    headline: ["YOUR NEXT SESSION", "STARTS WITH A PLAN."],
    body: "Train with intent. Track what matters. Leave the guesswork behind.",
    primaryCta: {
      label: "Track workouts",
      href: "/login?returnUrl=%2Frev%2Fworkouts",
    },
    secondaryCta: { label: "View memberships", href: "/pricing" },
  },
} as const;
