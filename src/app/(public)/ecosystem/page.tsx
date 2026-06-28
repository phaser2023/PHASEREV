import { pillarHeroes } from "@/constants/hero";
import { pillars } from "@/constants/pillars";
import { PillarHeroSection } from "@/sections/shared/pillar-hero-section";
import { EcosystemMapSection } from "@/sections/ecosystem/ecosystem-map-section";
import { FinalCtaSection } from "@/sections/landing/final-cta-section";

export default function EcosystemPage() {
  const hero = pillarHeroes.ecosystem;

  return (
    <>
      <PillarHeroSection
        badge={hero.badge}
        headline={hero.headline}
        subheadline={hero.subheadline}
        videoLabel={hero.videoLabel}
        cta={{ label: "Explore pillars", href: "#pillars" }}
        secondaryCta={{ label: "View pricing", href: "/pricing" }}
      />
      <div id="pillars">
        <EcosystemMapSection
          title="The four pillars"
          subtitle="Each pillar stands on its own. Together, they shape a complete path that adapts to your goals."
          pillars={pillars}
        />
      </div>
      <FinalCtaSection
        headline="Ready to begin?"
        subheadline="Start with a free assessment and find your path across all four pillars."
        primaryCta={{ label: "Begin assessment", href: "/#assessment" }}
        secondaryCta={{ label: "View pricing", href: "/pricing" }}
      />
    </>
  );
}
