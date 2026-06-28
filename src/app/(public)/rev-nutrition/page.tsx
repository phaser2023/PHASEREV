import { pillarHeroes } from "@/constants/hero";
import { nutritionMeals } from "@/constants/pillars";
import { nutritionSummary } from "@/constants/dashboard";
import { PillarHeroSection } from "@/sections/shared/pillar-hero-section";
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
        secondaryCta={{ label: "View meal plans", href: "#meals" }}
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
