import { featuredCoaches } from "@/constants/coaches";
import { PhysHero } from "./phys-hero";
import { PhysPaths } from "./phys-paths";
import { PhysExercises } from "./phys-exercises";
import { PhysCoaches } from "./phys-coaches";
import { PhysTrackLure } from "./phys-track-lure";
import { PhysFinalCta } from "./phys-final-cta";

export function PhysicalMarketingContent() {
  const physicalCoaches = featuredCoaches.filter((c) => c.pillar === "Physical");

  return (
    <>
      <PhysHero />
      <PhysPaths />
      <PhysExercises />
      <PhysCoaches coaches={physicalCoaches.length ? physicalCoaches : featuredCoaches.slice(0, 3)} />
      <PhysTrackLure />
      <PhysFinalCta />
    </>
  );
}
