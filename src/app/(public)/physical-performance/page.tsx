import { pillarHeroes } from "@/constants/hero";
import { physicalPrograms } from "@/constants/pillars";
import { featuredCoaches } from "@/constants/coaches";
import { PillarHeroSection } from "@/sections/shared/pillar-hero-section";
import { ProgramsGridSection } from "@/sections/physical/programs-grid-section";
import { CoachesGridSection } from "@/sections/coaches/coaches-grid-section";
import { TransformationSection } from "@/sections/physical/transformation-section";
import { FinalCtaSection } from "@/sections/landing/final-cta-section";

export default function PhysicalPerformancePage() {
  const hero = pillarHeroes.physical;
  const physicalCoaches = featuredCoaches.filter((c) => c.pillar === "Physical");

  return (
    <>
      <PillarHeroSection
        badge={hero.badge}
        headline={hero.headline}
        subheadline={hero.subheadline}
        videoLabel={hero.videoLabel}
        cta={{ label: "Start training", href: "/pricing" }}
        secondaryCta={{ label: "Meet coaches", href: "/coaches" }}
      />
      <ProgramsGridSection
        title="Training programs"
        subtitle="Structured protocols designed by elite strength coaches."
        programs={physicalPrograms}
      />
      <CoachesGridSection
        title="Your coaches"
        subtitle="Body transform, calisthenics, and physique — coaches who live in the work."
        coaches={physicalCoaches.length ? physicalCoaches : featuredCoaches.slice(0, 2)}
        columns={2}
        showEyebrow={false}
      />
      <TransformationSection
        title="Real transformations"
        subtitle="Members who committed to the process. Results speak louder than promises."
      />
      <FinalCtaSection
        headline="Build your strongest self"
        subheadline="Access every physical program with a Phase Rev membership."
        primaryCta={{ label: "Join now", href: "/pricing" }}
        secondaryCta={{ label: "See all pillars", href: "/ecosystem" }}
      />
    </>
  );
}
