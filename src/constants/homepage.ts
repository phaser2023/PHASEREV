export const homePageCopy = {
  hero: {
    headline: [
      { text: "REWORK", accent: false },
      { text: "YOUR BODY.", accent: true },
      { text: "REBUILD", accent: false },
      { text: "YOUR PERFORMANCE.", accent: false },
      { text: "RECHARGE", accent: false },
      { text: "YOUR LIFE.", accent: true },
    ],
    subheadline:
      "One connected system for physical performance, athletic development, nutrition and mental wellness.",
    primaryCta: { label: "Start your assessment", href: "#assessment" },
    secondaryCta: { label: "Explore the ecosystem", href: "/ecosystem" },
    meta: [
      { value: "04", label: "Performance pillars" },
      { value: "50+", label: "Coaches" },
      { value: "01", label: "Connected system" },
    ],
    video: "/herophaserev.mp4",
    videoAlt: "Athlete in performance environment",
  },
  method: {
    eyebrow: "The Phase Rev method",
    headline: ["YOUR BODY DOESN'T", "EXIST IN SILOS."],
    body: [
      "Training affects recovery.",
      "Nutrition affects performance.",
      "Mental state affects consistency.",
      "Everything is connected.",
    ],
    explanation:
      "Phase Rev is built around the whole picture — not four disconnected products fighting for your attention.",
    cta: { label: "See the ecosystem", href: "/ecosystem" },
    pillars: ["PHYSICAL", "ATHLETIC", "NUTRITION", "MENTAL"],
  },
  ecosystem: {
    eyebrow: "The ecosystem",
    headline: "FOUR DIMENSIONS.\nONE HUMAN.",
    centerLabel: "ATHLETE",
    pillars: [
      {
        id: "physical",
        label: "Physical",
        tagline: "Build strength. Move better. Recover faster.",
        route: "/physical-performance",
        image: "/images/coaches/selva-portrait.jpg",
      },
      {
        id: "athletic",
        label: "Athletic",
        tagline: "Train specifically. Perform under pressure.",
        route: "/athletic-performance",
        image: "/images/coaches/anikait-chadha-portrait.jpg",
      },
      {
        id: "nutrition",
        label: "Nutrition",
        tagline: "Fuel intelligently. Recover deliberately.",
        route: "/rev-nutrition",
        image: "/images/coaches/ankur-sharma-portrait.jpg",
      },
      {
        id: "mental",
        label: "Mental",
        tagline: "Build focus. Manage pressure. Stay consistent.",
        route: "/mental-wellness",
        image: "/images/coaches/amlan-shekhar-baruah-portrait.jpg",
      },
    ],
  },
  oneSystem: {
    headline: ["ONE BODY.", "FOUR DIMENSIONS.", "ONE SYSTEM."],
    steps: ["TRAIN", "RECOVER", "FUEL", "FOCUS", "PERFORM"],
  },
  assessment: {
    eyebrow: "Assessment",
    headline: ["KNOW WHERE", "YOU ARE", "BEFORE YOU", "CHANGE WHERE", "YOU'RE GOING."],
    footnote: "Your starting point shapes everything that follows.",
  },
  coaches: {
    eyebrow: "Coaching",
    headline: "THE RIGHT COACH CHANGES THE WAY YOU TRAIN.",
    body: "50+ specialists across strength, athletic performance, nutrition and mental wellness.",
    rosterCta: { label: "Meet the coaches", href: "/coaches" },
  },
  membership: {
    eyebrow: "Membership",
    headline: ["CHOOSE YOUR", "LEVEL OF SUPPORT."],
    compareCta: { label: "Compare all memberships", href: "/pricing" },
  },
  community: {
    eyebrow: "Community",
    headline: ["MORE THAN", "A PROGRAM."],
    subheadline: "A COMMUNITY THAT MOVES.",
    body: "Train alongside people who are working through their own next phase.",
    stats: [
      { value: "12K+", label: "Members" },
      { value: "48", label: "Groups" },
      { value: "Weekly", label: "Sessions" },
    ],
    cta: { label: "Explore community", href: "/ecosystem" },
    image: "/images/coaches/selva.jpg",
  },
  stories: {
    eyebrow: "Transformation stories",
    navLabel: "More stories",
  },
  finalCta: {
    headline: ["YOUR NEXT PHASE", "DOESN'T HAPPEN", "BY ACCIDENT."],
    body: "Start with your assessment. We'll help you understand what comes next.",
    primaryCta: { label: "Start your assessment", href: "#assessment" },
    secondaryCta: { label: "Explore memberships", href: "/pricing" },
    image: "/images/coaches/anikait-chadha-portrait.jpg",
  },
} as const;
