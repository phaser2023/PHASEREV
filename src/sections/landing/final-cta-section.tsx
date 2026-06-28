"use client";

import { Container, Section } from "@/components/layout";
import { CTAButton } from "@/components/buttons/cta-button";
import { Reveal } from "@/components/motion";

interface FinalCtaSectionProps {
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function FinalCtaSection({
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
}: FinalCtaSectionProps) {
  return (
    <Section variant="muted" className="border-t border-white/[0.06]">
      <Container size="narrow">
        <Reveal>
          <div className="surface mx-auto max-w-2xl px-6 py-12 text-center sm:px-10 sm:py-14">
            <h2 className="text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
              {headline}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-text-secondary">
              {subheadline}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CTAButton label={primaryCta.label} href={primaryCta.href} />
              {secondaryCta && (
                <CTAButton
                  label={secondaryCta.label}
                  href={secondaryCta.href}
                  variant="secondary"
                />
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
