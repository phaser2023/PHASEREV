/**
 * Section inventory manifest — compose pages from these sections.
 * @see ARCHITECTURE.md §6
 */

export const sectionInventory = {
  landing: [
    "HeroSection",
    "PillarGridSection",
    "EcosystemPreviewSection",
    "SocialProofSection",
    "CTASection",
  ],
  physical: ["WorkoutSection", "ProgramShowcase", "CoachingPreview"],
  athletic: ["SportSelector", "SkillDrillSection", "PerformancePsychology"],
  nutrition: ["NutritionSection", "MealPlanPreview", "MacroDashboard"],
  mental: ["MentalWellnessSection", "JournalPreview", "MoodTracker"],
  assessment: ["AssessmentSection", "AssessmentProgress", "ResultsSummary"],
  coaches: ["CoachSection", "CoachGrid", "CoachVideo"],
  pricing: ["PricingSection", "FeatureComparison", "MembershipTiers"],
  portal: [
    "PortalDashboard",
    "QuickActions",
    "RecentActivity",
    "PillarSummary",
  ],
} as const;
