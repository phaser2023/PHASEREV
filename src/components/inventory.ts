/**
 * Component inventory manifest — implement components here.
 * @see ARCHITECTURE.md §6
 */

export const componentInventory = {
  cards: [
    "MealCard",
    "MeditationCard",
    "ProgramCard",
    "ExerciseCard",
    "CoachCard",
    "MembershipCard",
    "QuestionCard",
    "ResultCard",
  ],
  buttons: ["CTAButton", "IconButton", "GhostButton", "PillarButton"],
  inputs: ["SearchInput", "MacroInput", "MoodSelector", "DateRangePicker"],
  charts: ["MacroCircle", "ProgressRing", "HydrationWidget", "TrendChart"],
  modals: ["BookingModal", "AssessmentModal", "ConfirmModal"],
  navigation: [
    "Navbar",
    "Footer",
    "PortalSidebar",
    "PortalTopNav",
    "Breadcrumbs",
    "MobileNav",
    "CommandPalette",
  ],
  overlays: ["PageTransition", "HeroParticles", "ThreeScene", "VideoOverlay"],
  loaders: ["PageLoader", "SectionLoader", "InlineSpinner"],
  skeletons: [
    "CardSkeleton",
    "ChartSkeleton",
    "ListSkeleton",
    "DashboardSkeleton",
  ],
} as const;
