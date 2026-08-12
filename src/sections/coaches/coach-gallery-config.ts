import type { AccordionGalleryItem } from "@/components/gallery/accordion-gallery";

interface CoachForGallery {
  name: string;
  image: string;
}

export function coachesToGalleryItems(
  coaches: readonly CoachForGallery[],
): AccordionGalleryItem[] {
  return coaches.map((coach) => ({
    image: coach.image,
    label: coach.name,
  }));
}

export const coachGalleryDefaults = {
  defaultIndex: 1,
  expandRatio: 0.52,
  trigger: "hover" as const,
  accentColor: "#c4a265",
  overlayColor: "#060010",
  textColor: "#ffffff",
  grayscale: true,
  showLabels: true,
  duration: 0.6,
  ease: "power3.out",
  parallax: 0.5,
  tilt: 8,
  stagger: 0.06,
  height: 440,
  gap: 10,
  radius: 16,
  orientation: "horizontal" as const,
  mediaAspectRatio: 2 / 3,
  objectFit: "contain" as const,
  enableLightbox: true,
};
