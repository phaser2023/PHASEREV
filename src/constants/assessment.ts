export const assessmentPreview = {
  headline: "Discover Your Performance Profile",
  subheadline:
    "A 5-minute structured assessment that maps your goals across all four pillars and recommends your optimal path.",
  duration: "5 min",
  questions: 12,
  cta: "Begin Assessment",
} as const;

export const assessmentSteps = [
  {
    id: "goals",
    title: "Your Goals",
    description: "What do you want to achieve in the next 90 days?",
    options: ["Build muscle", "Lose fat", "Improve sport performance", "Mental clarity", "Overall wellness"],
  },
  {
    id: "activity",
    title: "Activity Level",
    description: "How would you describe your current training frequency?",
    options: ["Sedentary", "1-2x per week", "3-4x per week", "5+ per week", "Elite athlete"],
  },
  {
    id: "nutrition",
    title: "Nutrition Habits",
    description: "How do you currently approach nutrition?",
    options: ["No tracking", "Casual awareness", "Track macros", "Meal prep regularly", "Work with nutritionist"],
  },
] as const;

export const communityPreview = {
  headline: "Join the Phase Rev Community",
  subheadline: "Connect with members, share progress, and join group sessions led by our coaches.",
  members: "12,400+",
  groups: "48",
  events: "Weekly",
  cta: "Explore Community",
} as const;
