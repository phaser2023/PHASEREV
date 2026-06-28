import { pillarHeroes } from "@/constants/hero";
import { membershipTiers, featureComparison } from "@/constants/pricing";
import { PillarHeroSection } from "@/sections/shared/pillar-hero-section";
import { PricingPreviewSection } from "@/sections/pricing/pricing-preview-section";
import { FeatureComparisonSection } from "@/sections/pricing/feature-comparison-section";
import { FinalCtaSection } from "@/sections/landing/final-cta-section";

export default function PricingPage() {
  const hero = pillarHeroes.pricing;

  return (
    <>
      <PillarHeroSection
        badge={hero.badge}
        headline={hero.headline}
        subheadline={hero.subheadline}
        videoLabel={hero.videoLabel}
        cta={{ label: "Start free trial", href: "/login" }}
        secondaryCta={{ label: "Compare plans", href: "#compare" }}
      />
      <PricingPreviewSection
        headline="Choose your membership"
        subheadline="All tiers include every pillar. Upgrade for deeper coaching and personal guidance."
        tiers={membershipTiers}
        showCompareLink={false}
        variant="default"
      />
      <div id="compare">
        <FeatureComparisonSection
          title="Compare features"
          rows={featureComparison}
          tiers={["Essential", "Performance", "Elite"]}
        />
      </div>
      <FinalCtaSection
        headline="Start your 7-day trial"
        subheadline="Try every pillar risk-free for seven days. Cancel anytime."
        primaryCta={{ label: "Get started", href: "/login" }}
        secondaryCta={{ label: "Talk to a coach", href: "/coaches" }}
      />
    </>
  );
}
