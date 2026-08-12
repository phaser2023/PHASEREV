import { featuredCoaches, testimonials } from "@/constants/coaches";
import { membershipTiers } from "@/constants/pricing";
import { HomeHero } from "./home-hero";
import { PhaseMethod } from "./phase-method";
import { EcosystemExperience } from "./ecosystem-experience";
import { OneSystem } from "./one-system";
import { HomeAssessment } from "./home-assessment";
import { CoachShowcase } from "./coach-showcase";
import { MembershipPath } from "./membership-path";
import { CommunitySection } from "./community-section";
import { TransformationStories } from "./transformation-stories";
import { HomeFinalCta } from "./home-final-cta";

export function HomePageContent() {
  return (
    <>
      <HomeHero />
      <PhaseMethod />
      <EcosystemExperience />
      <OneSystem />
      <HomeAssessment />
      <CoachShowcase coaches={featuredCoaches} />
      <MembershipPath tiers={membershipTiers} />
      <CommunitySection />
      <TransformationStories testimonials={testimonials} />
      <HomeFinalCta />
    </>
  );
}
