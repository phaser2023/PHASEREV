import { homeHero } from "@/constants/hero";
import { pillars } from "@/constants/pillars";
import { featuredCoaches, testimonials } from "@/constants/coaches";
import { membershipTiers, membershipPreview } from "@/constants/pricing";
import { assessmentPreview, assessmentSteps, communityPreview } from "@/constants/assessment";
import { HeroSection } from "@/sections/landing/hero-section";
import { PillarsPreviewSection } from "@/sections/landing/pillars-preview-section";
import { EcosystemInteractiveSection } from "@/sections/landing/ecosystem-interactive-section";
import { AssessmentPreviewSection } from "@/sections/landing/assessment-preview-section";
import { CoachesGridSection } from "@/sections/coaches/coaches-grid-section";
import { PricingPreviewSection } from "@/sections/pricing/pricing-preview-section";
import { CommunityPreviewSection } from "@/sections/landing/community-preview-section";
import { TestimonialsSection } from "@/sections/landing/testimonials-section";
import { FinalCtaSection } from "@/sections/landing/final-cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection
        badge={homeHero.badge}
        headline={homeHero.headline}
        subheadline={homeHero.subheadline}
        primaryCta={homeHero.primaryCta}
        secondaryCta={homeHero.secondaryCta}
        stats={homeHero.stats}
      />
      <PillarsPreviewSection
        title="Four pillars. One journey."
        subtitle="Training, nutrition, sport, and mental wellness — designed to work together around how you live and train."
        pillars={pillars}
      />
      <EcosystemInteractiveSection pillars={pillars} />
      <AssessmentPreviewSection
        headline={assessmentPreview.headline}
        subheadline={assessmentPreview.subheadline}
        duration={assessmentPreview.duration}
        questions={assessmentPreview.questions}
        cta={assessmentPreview.cta}
        steps={assessmentSteps}
      />
      <CoachesGridSection
        title="Featured coaches"
        subtitle="Elite practitioners across every pillar, ready to guide your journey."
        coaches={featuredCoaches}
        columns={4}
      />
      <PricingPreviewSection
        headline={membershipPreview.headline}
        subheadline={membershipPreview.subheadline}
        tiers={membershipTiers}
      />
      <CommunityPreviewSection
        headline={communityPreview.headline}
        subheadline={communityPreview.subheadline}
        members={communityPreview.members}
        groups={communityPreview.groups}
        events={communityPreview.events}
        cta={communityPreview.cta}
      />
      <TestimonialsSection title="Transformation stories" testimonials={testimonials} />
      <FinalCtaSection
        headline="Your evolution starts now"
        subheadline="Join thousands of members who made Phase Rev part of their daily wellness routine."
        primaryCta={{ label: "View memberships", href: "/pricing" }}
        secondaryCta={{ label: "Book consultation", href: "/coaches" }}
      />
    </>
  );
}
