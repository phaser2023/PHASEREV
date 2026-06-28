import { pillarHeroes } from "@/constants/hero";
import { mentalSessions } from "@/constants/pillars";
import { PillarHeroSection } from "@/sections/shared/pillar-hero-section";
import { MeditationCardsSection } from "@/sections/mental/meditation-cards-section";
import { MoodTrackerSection } from "@/sections/mental/mood-tracker-section";
import { FinalCtaSection } from "@/sections/landing/final-cta-section";

export default function MentalWellnessPage() {
  const hero = pillarHeroes.mental;

  return (
    <>
      <PillarHeroSection
        badge={hero.badge}
        headline={hero.headline}
        subheadline={hero.subheadline}
        videoLabel={hero.videoLabel}
        cta={{ label: "Begin practice", href: "/pricing" }}
        secondaryCta={{ label: "Browse sessions", href: "#sessions" }}
      />
      <div id="sessions">
        <MeditationCardsSection
          title="Sessions & practices"
          subtitle="Meditation, breathing, journaling, and CBT-inspired activities."
          sessions={mentalSessions}
        />
      </div>
      <MoodTrackerSection />
      <FinalCtaSection
        headline="Master your mind"
        subheadline="Mental wellness is the foundation of every performance gain."
        primaryCta={{ label: "Start free trial", href: "/pricing" }}
        secondaryCta={{ label: "See all pillars", href: "/ecosystem" }}
      />
    </>
  );
}
