import { pillarHeroes } from "@/constants/hero";
import { coaches } from "@/constants/coaches";
import { PillarHeroSection } from "@/sections/shared/pillar-hero-section";
import { CoachProfilesSection } from "@/sections/coaches/coach-profiles-section";
import { FinalCtaSection } from "@/sections/landing/final-cta-section";

export default function CoachesPage() {
  const hero = pillarHeroes.coaches;

  return (
    <>
      <PillarHeroSection
        badge={hero.badge}
        headline={hero.headline}
        subheadline={hero.subheadline}
        videoLabel={hero.videoLabel}
        cta={{ label: "View memberships", href: "/pricing" }}
        secondaryCta={{ label: "Meet the team", href: "#coaches" }}
      />
      <div id="coaches">
        <CoachProfilesSection coaches={coaches} />
      </div>
      <FinalCtaSection
        headline="Book your coach"
        subheadline="1:1 consultations available on Performance and Elite memberships."
        primaryCta={{ label: "View memberships", href: "/pricing" }}
        secondaryCta={{ label: "Start assessment", href: "/#assessment" }}
      />
    </>
  );
}
