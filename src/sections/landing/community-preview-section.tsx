"use client";

import { Users, MessageCircle, Calendar } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CTAButton } from "@/components/buttons/cta-button";
import { GlassCard } from "@/components/cards/glass-card";
import { AnimatedCounter } from "@/components/overlays/animated-counter";

interface CommunityPreviewSectionProps {
  headline: string;
  subheadline: string;
  members: string;
  groups: string;
  events: string;
  cta: string;
}

export function CommunityPreviewSection({
  headline,
  subheadline,
  members,
  groups,
  events,
  cta,
}: CommunityPreviewSectionProps) {
  const stats = [
    { icon: Users, label: "Members", value: members },
    { icon: MessageCircle, label: "Groups", value: groups },
    { icon: Calendar, label: "Events", value: events },
  ];

  return (
    <Section>
      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <AnimatedSectionHeader eyebrow="Community" title={headline} subtitle={subheadline} />
          <Reveal delay={0.1}>
            <GlassCard hover={false} className="self-center">
              <Stagger className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <StaggerItem key={stat.label}>
                    <div className="text-center">
                      <stat.icon className="mx-auto h-5 w-5 text-text-muted" />
                      <p className="mt-2 font-mono text-xl font-semibold">
                        <AnimatedCounter value={stat.value} />
                      </p>
                      <p className="text-xs text-text-muted">{stat.label}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
              <div className="mt-6 border-t border-white/[0.06] pt-6">
                <CTAButton label={cta} href="/rev/overview" variant="secondary" size="sm" />
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
