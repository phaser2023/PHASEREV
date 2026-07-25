"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Stagger, StaggerItem } from "@/components/motion";
import { CTAButton } from "@/components/buttons/cta-button";
import { GlassCard } from "@/components/cards/glass-card";

interface MembershipTier {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  highlighted: boolean;
  features: readonly string[];
  cta: string;
}

function MembershipCard({ tier }: { tier: MembershipTier }) {
  return (
    <GlassCard
      hover={false}
      glow={tier.highlighted ? "champagne" : "none"}
      className={cn(
        "flex h-full flex-col",
        tier.highlighted &&
          "relative border-accent-champagne/20 bg-white/[0.04] lg:-mt-2 lg:mb-2 lg:py-8",
      )}
    >
      {tier.highlighted && (
        <span className="mb-4 inline-flex w-fit rounded-md border border-accent-champagne/20 bg-accent-champagne-muted px-2.5 py-1 text-xs font-medium text-accent-champagne">
          Recommended
        </span>
      )}
      {!tier.highlighted && <div className="mb-4 h-6" />}
      <h3 className="text-lg font-semibold">{tier.name}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-mono text-4xl font-semibold tracking-tight">${tier.price}</span>
        <span className="text-sm text-text-muted">/{tier.period}</span>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-text-secondary">{tier.description}</p>
      <ul className="mt-6 flex-1 space-y-3">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm text-text-secondary">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <CTAButton
          label={tier.highlighted ? "Enter Rev" : tier.cta}
          href="/rev/overview"
          variant={tier.highlighted ? "primary" : "secondary"}
          className="w-full"
        />
      </div>
    </GlassCard>
  );
}

interface PricingPreviewSectionProps {
  headline: string;
  subheadline: string;
  tiers: readonly MembershipTier[];
  showCompareLink?: boolean;
  variant?: "default" | "muted";
}

export function PricingPreviewSection({
  headline,
  subheadline,
  tiers,
  showCompareLink = true,
  variant = "muted",
}: PricingPreviewSectionProps) {
  return (
    <Section variant={variant}>
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="Membership"
          title={headline}
          subtitle={subheadline}
          align="center"
          className="mx-auto text-center"
        />

        <Stagger className="grid items-end gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <StaggerItem key={tier.id}>
              <MembershipCard tier={tier} />
            </StaggerItem>
          ))}
        </Stagger>

        {showCompareLink && (
          <p className="mt-10 text-center">
            <Link
              href="/pricing"
              className="text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              Compare all features →
            </Link>
          </p>
        )}
      </Container>
    </Section>
  );
}
