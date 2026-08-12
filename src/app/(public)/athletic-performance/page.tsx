import { pillarHeroes } from "@/constants/hero";
import { athleticSports } from "@/constants/pillars";
import { featuredCoaches } from "@/constants/coaches";
import { PillarHeroSection } from "@/sections/shared/pillar-hero-section";
import { SportsCardsSection } from "@/sections/athletic/sports-cards-section";
import { AthleticFeaturesSection } from "@/sections/athletic/athletic-features-section";
import { CoachesGridSection } from "@/sections/coaches/coaches-grid-section";
import { FinalCtaSection } from "@/sections/landing/final-cta-section";

export default function AthleticPerformancePage() {
  const hero = pillarHeroes.athletic;
  const athleticCoaches = featuredCoaches.filter((c) => c.pillar === "Athletic");

  return (
    <>
      <PillarHeroSection
        badge={hero.badge}
        headline={hero.headline}
        subheadline={hero.subheadline}
        videoLabel={hero.videoLabel}
        cta={{ label: "Train your sport", href: "/pricing" }}
        secondaryCta={{ label: "View programs", href: "#sports" }}
      />
      <div id="sports">
        <SportsCardsSection
          title="Sport-specific programs"
          subtitle="Tailored conditioning for the sports you compete in."
          sports={athleticSports}
        />
      </div>
      <AthleticFeaturesSection />
      <CoachesGridSection
        title="Sport coaches"
        subtitle="S&C and performance coaching built around how athletes actually train."
        coaches={athleticCoaches.length ? athleticCoaches : featuredCoaches.slice(0, 2)}
        columns={2}
        showEyebrow={false}
      />
      <FinalCtaSection
        headline="Elevate your game"
        subheadline="Sport-specific training, psychology, and elite coaching — all in one membership."
        primaryCta={{ label: "Get started", href: "/pricing" }}
        secondaryCta={{ label: "Meet coaches", href: "/coaches" }}
      />
    </>
  );
}
