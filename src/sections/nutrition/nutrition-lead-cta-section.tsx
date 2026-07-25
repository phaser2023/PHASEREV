"use client";

import { Check } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { CTAButton } from "@/components/buttons/cta-button";
import { Reveal } from "@/components/motion";

interface NutritionLeadCtaSectionProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  highlight: {
    tier: string;
    price: number;
    period: string;
    features: readonly string[];
  };
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export function NutritionLeadCtaSection({
  eyebrow,
  title,
  subtitle,
  highlight,
  primaryCta,
  secondaryCta,
}: NutritionLeadCtaSectionProps) {
  return (
    <Section variant="bordered">
      <Container size="wide">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-bg-elevated">
            <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              {/* Copy side */}
              <div className="border-b border-white/[0.06] p-8 sm:p-10 lg:border-r lg:border-b-0 lg:p-12">
                <p className="text-xs font-medium tracking-[0.15em] text-text-muted uppercase">
                  {eyebrow}
                </p>
                <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
                  {title}
                </h2>
                {subtitle && (
                  <p className="mt-4 max-w-md text-base leading-relaxed text-text-secondary">
                    {subtitle}
                  </p>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  <CTAButton label={primaryCta.label} href={primaryCta.href} />
                  <CTAButton
                    label={secondaryCta.label}
                    href={secondaryCta.href}
                    variant="secondary"
                  />
                </div>
              </div>

              {/* Tier highlight */}
              <div className="relative bg-gradient-to-br from-accent-champagne-muted to-transparent p-8 sm:p-10 lg:p-12">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,rgba(196,162,101,0.08),transparent_50%)]" />

                <div className="relative">
                  <div className="flex items-baseline gap-2">
                    <span className="rounded-md border border-accent-champagne/25 bg-accent-champagne-muted px-2 py-0.5 text-[10px] font-medium tracking-wide text-accent-champagne uppercase">
                      Recommended
                    </span>
                  </div>

                  <div className="mt-5 flex items-end gap-2">
                    <span className="font-heading text-3xl font-semibold tracking-tight">
                      {highlight.tier}
                    </span>
                    <span className="mb-1 text-sm text-text-muted">membership</span>
                  </div>

                  <p className="mt-2 font-mono text-4xl font-semibold tracking-tight">
                    ${highlight.price}
                    <span className="text-base font-normal text-text-muted">/{highlight.period}</span>
                  </p>

                  <ul className="mt-8 space-y-3">
                    {highlight.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-text-secondary">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-champagne-muted">
                          <Check className="h-2.5 w-2.5 text-accent-champagne" strokeWidth={2.5} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
