import { pillarHeroes } from "@/constants/hero";
import { nutritionMeals } from "@/constants/pillars";
import { nutritionSummary } from "@/constants/dashboard";
import {
  nutritionRegionsWithCoverage,
  defaultNutritionRegionId,
} from "@/constants/nutrition-regions";
import { PillarHeroSection } from "@/sections/shared/pillar-hero-section";
import { RegionalMealsSection } from "@/sections/nutrition/regional-meals-section";
import { MealPlanCardsSection } from "@/sections/nutrition/meal-plan-cards-section";
import { NutritionDashboardSection } from "@/sections/nutrition/nutrition-dashboard-section";
import { FinalCtaSection } from "@/sections/landing/final-cta-section";

export default function RevNutritionPage() {
  const hero = pillarHeroes.nutrition;

  return (
    <>
      <PillarHeroSection
        badge={hero.badge}
        headline={hero.headline}
        subheadline={hero.subheadline}
        videoLabel={hero.videoLabel}
        cta={{ label: "Start tracking", href: "/pricing" }}
        secondaryCta={{ label: "Explore regions", href: "#regional" }}
      />
      <RegionalMealsSection
        title="Meals shaped by where you live"
        subtitle="Select a region on the globe — recommendations adapt to local ingredients, flavours, and everyday eating habits."
        regions={nutritionRegionsWithCoverage}
        defaultRegionId={defaultNutritionRegionId}
      />
      <div id="meals">
        <MealPlanCardsSection
          title="Personalized meal plans"
          subtitle="Regional cuisine preferences with precision macro targets."
          meals={nutritionMeals}
        />
      </div>
      <NutritionDashboardSection
        calories={nutritionSummary.calories}
        protein={nutritionSummary.protein}
        carbs={nutritionSummary.carbs}
        fat={nutritionSummary.fat}
        hydration={nutritionSummary.hydration}
      />
      <FinalCtaSection
        headline="Fuel your performance"
        subheadline="Personalized nutrition guidance with consultation access from certified nutritionists."
        primaryCta={{ label: "View plans", href: "/pricing" }}
        secondaryCta={{ label: "See all pillars", href: "/ecosystem" }}
      />
    </>
  );
}
