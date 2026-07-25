export const nutritionHero = {
  badge: "Pillar 03 · Rev Nutrition",
  headline: "Precision fuel for how you live and train",
  subheadline:
    "Regional meal intelligence, macro tracking, and expert nutrition guidance — unified in one membership built around your goals.",
  primaryCta: { label: "Get your plan", href: "/pricing" },
  secondaryCta: { label: "Start assessment", href: "/#assessment" },
  stats: [
    { value: "14", label: "Global regions" },
    { value: "2.4K", label: "Meals curated" },
    { value: "98%", label: "Macro adherence" },
  ],
} as const;

export const nutritionValueProps = [
  {
    id: "personalized",
    title: "Built around you",
    description: "Plans adapt to your body metrics, training load, and regional eating patterns.",
    icon: "Target",
  },
  {
    id: "tracked",
    title: "Every gram counted",
    description: "Live macro rings, hydration, and meal logging — no spreadsheets required.",
    icon: "Activity",
  },
  {
    id: "expert",
    title: "Expert-reviewed",
    description: "Certified nutritionists refine your protocol and answer the hard questions.",
    icon: "Award",
  },
  {
    id: "regional",
    title: "Locally relevant",
    description: "Meals shaped by where you live — ingredients you can actually find.",
    icon: "Globe",
  },
] as const;

export const nutritionJourney = {
  eyebrow: "How it works",
  title: "From assessment to daily fuel",
  subtitle: "Three steps. No guesswork. A nutrition system that grows with your training.",
  steps: [
    {
      id: "assess",
      step: "01",
      title: "Understand your baseline",
      description:
        "Body metrics, goals, and activity level shape your calorie and macro targets from day one.",
      cta: { label: "Take the assessment", href: "/#assessment" },
    },
    {
      id: "plan",
      step: "02",
      title: "Receive your meal plan",
      description:
        "Regional cuisine preferences, training-day adjustments, and prep-friendly recipes — all macro-balanced.",
      cta: { label: "Explore regions", href: "#regional" },
    },
    {
      id: "track",
      step: "03",
      title: "Track and refine daily",
      description:
        "Log meals, monitor hydration, and sync with your coach. Your plan evolves as you progress.",
      cta: { label: "See the dashboard", href: "#dashboard" },
    },
  ],
} as const;

export type MealPeriod = "all" | "breakfast" | "lunch" | "dinner" | "snack";

export const nutritionMealPlans = [
  {
    id: "breakfast-1",
    title: "Morning Metabolic Bowl",
    period: "breakfast" as const,
    calories: 420,
    protein: 28,
    carbs: 35,
    fat: 16,
    cuisine: "Continental",
    prepTime: "12 min",
    description: "Greek yogurt, berries, granola, and almond butter — steady energy without the crash.",
    tags: ["High protein", "Quick prep"],
  },
  {
    id: "breakfast-2",
    title: "South Indian Protein Plate",
    period: "breakfast" as const,
    calories: 380,
    protein: 24,
    carbs: 42,
    fat: 12,
    cuisine: "South Asian",
    prepTime: "15 min",
    description: "Idli with sambar, coconut chutney, and a side of spiced eggs for balanced morning fuel.",
    tags: ["Regional", "Balanced"],
  },
  {
    id: "lunch-1",
    title: "High Protein Bowl",
    period: "lunch" as const,
    calories: 620,
    protein: 45,
    carbs: 52,
    fat: 18,
    cuisine: "Mediterranean",
    prepTime: "20 min",
    description: "Grilled chicken, quinoa, roasted vegetables, and tahini — the post-training standard.",
    tags: ["Post-workout", "High protein"],
  },
  {
    id: "lunch-2",
    title: "Japanese Macro Box",
    period: "lunch" as const,
    calories: 540,
    protein: 38,
    carbs: 48,
    fat: 14,
    cuisine: "East Asian",
    prepTime: "18 min",
    description: "Salmon, steamed rice, edamame, and pickled vegetables — clean, complete, satisfying.",
    tags: ["Omega-3", "Clean eating"],
  },
  {
    id: "dinner-1",
    title: "Recovery Dinner",
    period: "dinner" as const,
    calories: 540,
    protein: 38,
    carbs: 42,
    fat: 22,
    cuisine: "Indian",
    prepTime: "25 min",
    description: "Dal, grilled paneer tikka, brown rice, and raita — recovery-focused evening nutrition.",
    tags: ["Recovery", "Vegetarian option"],
  },
  {
    id: "dinner-2",
    title: "Lean Protein & Greens",
    period: "dinner" as const,
    calories: 480,
    protein: 42,
    carbs: 28,
    fat: 20,
    cuisine: "Western",
    prepTime: "22 min",
    description: "Grass-fed steak, roasted asparagus, and sweet potato — low-carb evening protocol.",
    tags: ["Low carb", "High protein"],
  },
  {
    id: "snack-1",
    title: "Pre-Workout Fuel",
    period: "snack" as const,
    calories: 280,
    protein: 12,
    carbs: 38,
    fat: 8,
    cuisine: "Universal",
    prepTime: "5 min",
    description: "Banana, peanut butter, and rice cakes — fast carbs 45 minutes before training.",
    tags: ["Pre-workout", "5 min"],
  },
  {
    id: "snack-2",
    title: "Post-Session Shake",
    period: "snack" as const,
    calories: 320,
    protein: 32,
    carbs: 24,
    fat: 10,
    cuisine: "Universal",
    prepTime: "3 min",
    description: "Whey isolate, oat milk, and frozen berries — recovery window optimized.",
    tags: ["Post-workout", "Quick"],
  },
] as const;

export const nutritionWeeklyTrend = [
  { day: "Mon", calories: 2100, target: 2200 },
  { day: "Tue", calories: 1980, target: 2200 },
  { day: "Wed", calories: 2250, target: 2200 },
  { day: "Thu", calories: 1840, target: 2200 },
  { day: "Fri", calories: 2150, target: 2200 },
  { day: "Sat", calories: 2320, target: 2200 },
  { day: "Sun", calories: 2050, target: 2200 },
] as const;

export const nutritionMealLog = [
  { id: "1", meal: "Morning Metabolic Bowl", time: "7:42 AM", calories: 420, logged: true },
  { id: "2", meal: "Pre-Workout Fuel", time: "11:15 AM", calories: 280, logged: true },
  { id: "3", meal: "High Protein Bowl", time: "1:30 PM", calories: 620, logged: true },
  { id: "4", meal: "Recovery Dinner", time: "Evening", calories: 540, logged: false },
] as const;

export const nutritionExpert = {
  eyebrow: "Expert guidance",
  title: "Backed by certified nutritionists",
  subtitle:
    "Every protocol is reviewed by practitioners who work with athletes and everyday performers — not generic diet templates.",
  coach: {
    name: "Dr. Rahul Nair",
    role: "Lead Nutritionist",
    credentials: ["PhD Nutrition", "ISSN-CISSN", "RD"],
    bio: "Clinical nutritionist crafting precision meal protocols for athletes and members at every level.",
    sessions: 1200,
    rating: 4.88,
  },
  testimonial: {
    quote:
      "Thoughtful meal suggestions removed all the guesswork. I finally understand how to fuel properly.",
    author: "Rohan K.",
    role: "Performance Member",
  },
  cta: { label: "Book a consultation", href: "/coaches" },
} as const;

export const nutritionLeadCta = {
  eyebrow: "Membership",
  title: "Nutrition included in every tier",
  subtitle:
    "Start with guided meal plans on Essential. Unlock personalized macros and monthly consultations on Performance.",
  highlight: {
    tier: "Performance",
    price: 99,
    period: "month",
    features: [
      "Personalized macro targets",
      "Regional meal libraries",
      "Monthly nutrition consultation",
      "Hydration & meal logging",
    ],
  },
  primaryCta: { label: "View all plans", href: "/pricing" },
  secondaryCta: { label: "Start free trial", href: "/login" },
} as const;

export const nutritionFinalCta = {
  headline: "Your body knows what it needs. We help you listen.",
  subheadline:
    "Join Phase Rev and get nutrition that works with your training — not against it.",
  primaryCta: { label: "Choose your membership", href: "/pricing" },
  secondaryCta: { label: "Talk to a nutritionist", href: "/coaches" },
} as const;
