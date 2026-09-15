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
  lastWorkout: "Gym · Push",
  duration: "52 min",
  calories: 420,
  nextSession: "Gym · Pull",
  nextTime: "Tomorrow · morning",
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
  { id: "1", title: "7-Day Streak", description: "Completed gym or calisthenics sessions 7 days in a row", icon: "flame", unlocked: true },
  { id: "2", title: "Volume Climber", description: "Hit a new weekly training volume PR", icon: "target", unlocked: true },
  { id: "3", title: "Skill Progress", description: "Improved a calisthenics skill progression", icon: "brain", unlocked: true },
  { id: "4", title: "Consistency King", description: "Complete 50 gym or calisthenics sessions", icon: "trophy", unlocked: false },
] as const;

export const recentActivity = [
  { id: "1", type: "workout", title: "Gym · Push", time: "2 hours ago", pillar: "Gym" },
  { id: "2", type: "workout", title: "Gym · Pull", time: "Yesterday", pillar: "Gym" },
  { id: "3", type: "workout", title: "Calisthenics · Skills", time: "2 days ago", pillar: "Calisthenics" },
  { id: "4", type: "achievement", title: "Unlocked: Volume Climber", time: "2 days ago", pillar: "Progress" },
  { id: "5", type: "workout", title: "Gym · Legs", time: "3 days ago", pillar: "Gym" },
] as const;
