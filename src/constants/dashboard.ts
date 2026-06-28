export const dashboardOverview = {
  greeting: "Welcome back",
  memberName: "Alex",
  streak: 14,
  weeklyGoal: 85,
} as const;

export const progressCards = [
  {
    id: "workouts",
    label: "Workouts",
    value: "4",
    unit: "this week",
    change: "+2",
    trend: "up" as const,
    color: "green" as const,
  },
  {
    id: "nutrition",
    label: "Nutrition Score",
    value: "92",
    unit: "%",
    change: "+5%",
    trend: "up" as const,
    color: "cyan" as const,
  },
  {
    id: "meditation",
    label: "Meditation Streak",
    value: "14",
    unit: "days",
    change: "+3",
    trend: "up" as const,
    color: "green" as const,
  },
  {
    id: "recovery",
    label: "Recovery",
    value: "78",
    unit: "%",
    change: "-2%",
    trend: "down" as const,
    color: "cyan" as const,
  },
] as const;

export const workoutSummary = {
  lastWorkout: "Upper Body Strength",
  duration: "52 min",
  calories: 420,
  nextSession: "HIIT Ignition",
  nextTime: "Tomorrow, 7:00 AM",
  weeklyCompleted: 4,
  weeklyTarget: 5,
} as const;

export const nutritionSummary = {
  calories: { current: 1840, target: 2200 },
  protein: { current: 142, target: 165 },
  carbs: { current: 198, target: 240 },
  fat: { current: 58, target: 72 },
  hydration: { current: 2.1, target: 3.0, unit: "L" },
} as const;

export const achievements = [
  { id: "1", title: "7-Day Streak", description: "Completed workouts 7 days in a row", icon: "flame", unlocked: true },
  { id: "2", title: "Macro Master", description: "Hit macro targets 5 days straight", icon: "target", unlocked: true },
  { id: "3", title: "Mindful Week", description: "Meditated every day this week", icon: "brain", unlocked: true },
  { id: "4", title: "Elite Athlete", description: "Complete 50 sport-specific sessions", icon: "trophy", unlocked: false },
] as const;

export const recentActivity = [
  { id: "1", type: "workout", title: "Upper Body Strength", time: "2 hours ago", pillar: "Physical" },
  { id: "2", type: "meal", title: "Logged lunch — High Protein Bowl", time: "4 hours ago", pillar: "Nutrition" },
  { id: "3", type: "meditation", title: "Deep Focus — 15 min", time: "Yesterday", pillar: "Mental" },
  { id: "4", type: "achievement", title: "Unlocked: Macro Master", time: "Yesterday", pillar: "Cross" },
  { id: "5", type: "consultation", title: "Session with Dr. Rahul Nair", time: "2 days ago", pillar: "Nutrition" },
] as const;
