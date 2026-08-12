"use client";

import { CoachHero } from "./coach-hero";
import { CoachingPhilosophy } from "./coaching-philosophy";
import { CoachRoster } from "./coach-roster";
import { CoachingStatement } from "./coaching-statement";
import { CoachingCta } from "./coaching-cta";
import { featuredCoach, coaches } from "@/constants/coaches";

export function CoachesPageContent() {
  const heroCoach = coaches.find((c) => c.id === "selva") ?? featuredCoach;

  return (
    <>
      <CoachHero heroPortrait={heroCoach} />
      <CoachingPhilosophy />
      <CoachRoster coaches={coaches} />
      <CoachingStatement />
      <CoachingCta coachPortrait={coaches[2] ?? featuredCoach} />
    </>
  );
}
