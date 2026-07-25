"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Reveal } from "@/components/motion";
import { GlassCard } from "@/components/cards/glass-card";
import { MemberPreviewGate } from "@/components/membership/member-preview-gate";
import { useMemberAccess, useUserProfile } from "@/hooks/use-member-access";
import { useUserDataStore } from "@/stores/user-data-store";

const moods = [
  { id: "great", label: "Great" },
  { id: "good", label: "Good" },
  { id: "okay", label: "Okay" },
  { id: "low", label: "Low" },
  { id: "stressed", label: "Stressed" },
];

export function MoodTrackerSection() {
  const { isMember, user } = useMemberAccess();
  const profile = useUserProfile();
  const setMood = useUserDataStore((state) => state.setMood);
  const [selected, setSelected] = useState<string | null>(
    isMember ? profile?.mood.todayMoodId ?? null : null,
  );

  const handleSelect = (moodId: string) => {
    if (!isMember || !user) return;
    setSelected(moodId);
    setMood(user.id, moodId);
  };

  const moodTracker = (
    <GlassCard hover={false} className="h-full">
      <h3 className="text-sm font-semibold">How are you today?</h3>
      <p className="mt-1 text-xs text-text-muted">Select your current mood</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {moods.map((mood) => (
          <button
            key={mood.id}
            type="button"
            onClick={() => handleSelect(mood.id)}
            disabled={!isMember}
            className={`rounded-lg border px-4 py-2.5 text-sm transition-all duration-200 ${
              selected === mood.id
                ? "border-accent-green/30 bg-accent-green/10 text-text-primary"
                : "border-white/[0.08] text-text-secondary hover:border-white/[0.12] hover:bg-white/[0.02] hover:text-text-primary"
            } ${!isMember ? "pointer-events-none" : ""}`}
          >
            {mood.label}
          </button>
        ))}
      </div>
      {selected && isMember && (
        <m.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm text-text-secondary"
        >
          Logged as{" "}
          <span className="font-medium text-text-primary">
            {moods.find((m) => m.id === selected)?.label}
          </span>
          . Consistency builds insight over time.
        </m.p>
      )}
    </GlassCard>
  );

  return (
    <Section variant="muted">
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="Wellbeing"
          title="Track how you feel"
          subtitle="Daily mood check-ins help surface patterns in your wellbeing."
        />
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <Reveal>
            {isMember ? (
              moodTracker
            ) : (
              <MemberPreviewGate
                className="h-full min-h-[280px] rounded-2xl"
                compact
                title="Your mood journal"
                description="Daily check-ins are saved to your member profile — sign in to log how you feel and track patterns over time."
                primaryCta={{ label: "Sign in", href: "/login" }}
                secondaryCta={{ label: "View memberships", href: "/pricing" }}
              >
                {moodTracker}
              </MemberPreviewGate>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <GlassCard hover={false} className="flex h-full flex-col">
              <h3 className="text-sm font-semibold">Box breathing</h3>
              <p className="mt-1 text-xs text-text-muted">4-2-4 pattern · 5 minutes</p>
              <div className="flex flex-1 flex-col items-center justify-center py-8">
                <div className="relative flex h-36 w-36 items-center justify-center">
                  <div className="animate-breathe-ring absolute inset-0 rounded-full border border-white/[0.08] bg-white/[0.02]" />
                  <div className="absolute inset-4 rounded-full border border-white/[0.06]" />
                  <span className="text-xs font-medium text-text-secondary">Breathe</span>
                </div>
                <p className="mt-6 text-center text-xs text-text-muted">
                  Inhale 4s · Hold 2s · Exhale 4s
                </p>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
