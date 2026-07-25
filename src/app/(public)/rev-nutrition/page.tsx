import { nutritionSummary } from "@/constants/dashboard";
import {
  nutritionRegionsWithCoverage,
  defaultNutritionRegionId,
} from "@/constants/nutrition-regions";
import {
  nutritionHero,
  nutritionValueProps,
  nutritionJourney,
  nutritionMealPlans,
  nutritionWeeklyTrend,
  nutritionMealLog,
  nutritionExpert,
  nutritionLeadCta,
  nutritionFinalCta,
} from "@/constants/nutrition-page";
import { NutritionHeroSection } from "@/sections/nutrition/nutrition-hero-section";
import { NutritionValueStrip } from "@/sections/nutrition/nutrition-value-strip";
import { RegionalMealsSection } from "@/sections/nutrition/regional-meals-section";
import { NutritionJourneySection } from "@/sections/nutrition/nutrition-journey-section";
import { MealPlanCardsSection } from "@/sections/nutrition/meal-plan-cards-section";
import { NutritionDashboardSection } from "@/sections/nutrition/nutrition-dashboard-section";
import { NutritionExpertSection } from "@/sections/nutrition/nutrition-expert-section";
import { NutritionLeadCtaSection } from "@/sections/nutrition/nutrition-lead-cta-section";
import { FinalCtaSection } from "@/sections/landing/final-cta-section";

export default function RevNutritionPage() {
  return (
    <>
      <NutritionHeroSection
        badge={nutritionHero.badge}
        headline={nutritionHero.headline}
        subheadline={nutritionHero.subheadline}
        primaryCta={nutritionHero.primaryCta}
        secondaryCta={nutritionHero.secondaryCta}
        stats={nutritionHero.stats}
      />

      <NutritionValueStrip items={nutritionValueProps} />

      <RegionalMealsSection
        title="Meals shaped by where you live"
        subtitle="Select a region on the globe — recommendations adapt to local ingredients, flavours, and everyday eating habits."
        regions={nutritionRegionsWithCoverage}
        defaultRegionId={defaultNutritionRegionId}
      />

      <NutritionJourneySection
        eyebrow={nutritionJourney.eyebrow}
        title={nutritionJourney.title}
        subtitle={nutritionJourney.subtitle}
        steps={nutritionJourney.steps}
      />

      <MealPlanCardsSection
        title="Curated for every part of your day"
        subtitle="Breakfast through dinner — macro-balanced meals designed by nutritionists, ready in minutes."
        meals={nutritionMealPlans}
      />

      <NutritionDashboardSection
        calories={nutritionSummary.calories}
        protein={nutritionSummary.protein}
        carbs={nutritionSummary.carbs}
        fat={nutritionSummary.fat}
        hydration={nutritionSummary.hydration}
        weeklyTrend={nutritionWeeklyTrend}
        mealLog={nutritionMealLog}
      />

      <NutritionExpertSection
        eyebrow={nutritionExpert.eyebrow}
        title={nutritionExpert.title}
        subtitle={nutritionExpert.subtitle}
        coach={nutritionExpert.coach}
        testimonial={nutritionExpert.testimonial}
        cta={nutritionExpert.cta}
      />

      <NutritionLeadCtaSection
        eyebrow={nutritionLeadCta.eyebrow}
        title={nutritionLeadCta.title}
        subtitle={nutritionLeadCta.subtitle}
        highlight={nutritionLeadCta.highlight}
        primaryCta={nutritionLeadCta.primaryCta}
        secondaryCta={nutritionLeadCta.secondaryCta}
      />

      <FinalCtaSection
        headline={nutritionFinalCta.headline}
        subheadline={nutritionFinalCta.subheadline}
        primaryCta={nutritionFinalCta.primaryCta}
        secondaryCta={nutritionFinalCta.secondaryCta}
      />
    </>
  );
}
