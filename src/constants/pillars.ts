export const pillars = [
  {
    id: "physical",
    number: "01",
    label: "Physical Performance",
    tagline: "Build strength. Move better. Recover faster.",
    description:
      "Comprehensive training programs spanning strength, HIIT, running, cycling, mobility, and injury prevention with online coaching support.",
    route: "/physical-performance",
    accent: "green" as const,
    services: [
      "Strength Training",
      "Muscle Gain",
      "Weight Loss",
      "HIIT",
      "Running",
      "Cycling",
      "Mobility",
      "Functional Movement",
      "Injury Prevention",
      "Online Coaching",
    ],
  },
  {
    id: "athletic",
    number: "02",
    label: "Athletic Performance",
    tagline: "Dominate your sport. Sharpen your mind.",
    description:
      "Sport-specific programs for football, cricket, and badminton with performance psychology, visualization, and elite coaching.",
    route: "/athletic-performance",
    accent: "cyan" as const,
    sports: ["Football", "Cricket", "Badminton"],
    features: [
      "Performance Psychology",
      "Visualization",
      "Elite Coaching",
      "Video Analysis",
      "Reaction Training",
      "Skill Development",
    ],
  },
  {
    id: "nutrition",
    number: "03",
    label: "Rev Nutrition",
    tagline: "Fuel precision. Track everything.",
    description:
      "Personalized meal plans, macro tracking, hydration monitoring, and meal guidance with nutrition consultations.",
    route: "/rev-nutrition",
    accent: "green" as const,
    features: [
      "Meal Plans",
      "Macro Tracking",
      "Hydration",
      "Meal Logging",
      "Meal guidance",
      "Nutrition Consultations",
    ],
  },
  {
    id: "mental",
    number: "04",
    label: "Mental Wellness",
    tagline: "Train your mind like muscle.",
    description:
      "Meditation, breathing exercises, guided journaling, mood tracking, CBT activities, and structured wellbeing assessments.",
    route: "/mental-wellness",
    accent: "cyan" as const,
    features: [
      "Meditation",
      "Breathing Exercises",
      "Guided journaling",
      "Mood Tracking",
      "CBT Activities",
      "Wellbeing Assessments",
    ],
  },
] as const;

export const physicalPrograms = [
  {
    id: "strength",
    title: "Strength Foundations",
    duration: "12 weeks",
    level: "All Levels",
    description: "Progressive overload protocols for compound strength and muscle development.",
  },
  {
    id: "hiit",
    title: "HIIT Ignition",
    duration: "8 weeks",
    level: "Intermediate",
    description: "High-intensity intervals designed to torch fat and build cardiovascular power.",
  },
  {
    id: "running",
    title: "Endurance Engine",
    duration: "10 weeks",
    level: "Beginner–Advanced",
    description: "Structured running programs from 5K to marathon with pacing intelligence.",
  },
  {
    id: "mobility",
    title: "Mobility Matrix",
    duration: "6 weeks",
    level: "All Levels",
    description: "Functional movement flows targeting flexibility, stability, and injury prevention.",
  },
  {
    id: "weight-loss",
    title: "Body Recomposition",
    duration: "12 weeks",
    level: "All Levels",
    description: "Science-backed fat loss with strength preservation and metabolic optimization.",
  },
  {
    id: "coaching",
    title: "1:1 Online Coaching",
    duration: "Ongoing",
    level: "Personalized",
    description: "Direct access to elite coaches with custom programming and weekly check-ins.",
  },
] as const;

export const athleticSports = [
  {
    id: "football",
    title: "Football",
    tagline: "Speed, agility, match fitness",
    features: ["Position-specific drills", "Match simulation", "Recovery protocols"],
  },
  {
    id: "cricket",
    title: "Cricket",
    tagline: "Power, endurance, mental edge",
    features: ["Batting conditioning", "Bowling mechanics", "Field agility"],
  },
  {
    id: "badminton",
    title: "Badminton",
    tagline: "Explosive movement, reaction time",
    features: ["Footwork drills", "Smash power", "Court endurance"],
  },
] as const;

export const nutritionMeals = [
  { id: "1", title: "High Protein Bowl", calories: 620, protein: 45, carbs: 52, fat: 18, cuisine: "Mediterranean" },
  { id: "2", title: "Pre-Workout Fuel", calories: 380, protein: 22, carbs: 48, fat: 12, cuisine: "Asian Fusion" },
  { id: "3", title: "Recovery Dinner", calories: 540, protein: 38, carbs: 42, fat: 22, cuisine: "Indian" },
  { id: "4", title: "Morning Metabolic", calories: 420, protein: 28, carbs: 35, fat: 16, cuisine: "Continental" },
] as const;

export const mentalSessions = [
  { id: "1", title: "Deep Focus", duration: "15 min", type: "Meditation", level: "Beginner" },
  { id: "2", title: "Box Breathing", duration: "5 min", type: "Breathing", level: "All Levels" },
  { id: "3", title: "Evening Reflection", duration: "10 min", type: "Journaling", level: "Intermediate" },
  { id: "4", title: "Anxiety Reset", duration: "12 min", type: "CBT Activity", level: "All Levels" },
] as const;

export type PillarAccent = "green" | "cyan";
