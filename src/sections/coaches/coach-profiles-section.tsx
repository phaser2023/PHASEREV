"use client";

import { Star, Award } from "lucide-react";
import { m } from "framer-motion";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader } from "@/components/motion";
import { GlassCard } from "@/components/cards/glass-card";
import { CinematicMediaPlaceholder } from "@/components/overlays/cinematic-media-placeholder";
import { slideInLeft, slideInRight, viewport } from "@/animations";

interface CoachProfile {
  id: string;
  name: string;
  role: string;
  pillar: string;
  specialty: string;
  experience: string;
  credentials: readonly string[];
  bio: string;
  sessions: number;
  rating: number;
}

function CoachProfileCard({ coach, reversed }: { coach: CoachProfile; reversed: boolean }) {
  return (
    <GlassCard hover={false} className="overflow-hidden p-0">
      <div className="grid lg:grid-cols-2">
        <m.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={reversed ? slideInRight : slideInLeft}
          className={reversed ? "lg:order-2" : ""}
        >
          <div className="relative">
            <CinematicMediaPlaceholder
              label={coach.name}
              sublabel={`${coach.pillar} · ${coach.role}`}
              aspectRatio="square"
              className="min-h-[300px] rounded-none border-0 lg:min-h-full"
            />
            <span className="absolute left-4 top-4 rounded-md border border-white/[0.1] bg-black/40 px-2.5 py-1 text-[10px] font-medium tracking-wide text-text-primary uppercase backdrop-blur-sm">
              {coach.pillar}
            </span>
          </div>
        </m.div>

        <m.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={reversed ? slideInLeft : slideInRight}
          className={`flex flex-col justify-center p-6 lg:p-10 ${reversed ? "lg:order-1" : ""}`}
        >
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Star className="h-4 w-4 fill-accent-champagne text-accent-champagne" />
            <span className="font-mono font-medium">{coach.rating}</span>
            <span>· {coach.sessions.toLocaleString()} sessions</span>
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            {coach.name}
          </h3>
          <p className="mt-1 text-sm text-text-secondary">{coach.role}</p>
          <p className="mt-5 text-sm leading-relaxed text-text-secondary">{coach.bio}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {coach.credentials.map((cred) => (
              <span
                key={cred}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-xs text-text-secondary"
              >
                <Award className="h-3 w-3 text-text-muted" />
                {cred}
              </span>
            ))}
          </div>
          <p className="mt-6 border-t border-white/[0.06] pt-5 text-xs text-text-muted">
            {coach.experience} · {coach.specialty}
          </p>
        </m.div>
      </div>
    </GlassCard>
  );
}

interface CoachProfilesSectionProps {
  coaches: readonly CoachProfile[];
}

export function CoachProfilesSection({ coaches }: CoachProfilesSectionProps) {
  return (
    <Section>
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="Our team"
          title="Meet your coaches"
          subtitle="Elite practitioners across every pillar, ready to guide your journey."
        />
        <div className="space-y-8">
          {coaches.map((coach, index) => (
            <CoachProfileCard key={coach.id} coach={coach} reversed={index % 2 === 1} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
