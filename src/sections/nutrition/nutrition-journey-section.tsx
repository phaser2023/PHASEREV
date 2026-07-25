"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { cn } from "@/lib/utils";

interface JourneyStep {
  id: string;
  step: string;
  title: string;
  description: string;
  cta: { label: string; href: string };
}

interface NutritionJourneySectionProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  steps: readonly JourneyStep[];
}

export function NutritionJourneySection({
  eyebrow,
  title,
  subtitle,
  steps,
}: NutritionJourneySectionProps) {
  return (
    <Section variant="muted">
      <Container size="wide">
        <AnimatedSectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <Stagger className="relative grid gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Connector line — desktop only */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-[3.25rem] right-[16.67%] left-[16.67%] hidden h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent lg:block"
          />

          {steps.map((step, index) => (
            <StaggerItem key={step.id}>
              <Reveal delay={index * 0.08}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-white/[0.06] bg-bg-primary p-8 transition-all duration-300 hover:border-white/[0.1] hover:bg-white/[0.02]">
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent-green/25 bg-accent-green/[0.06] font-mono text-sm font-semibold text-accent-green">
                      {step.step}
                    </span>
                    <div className="h-px flex-1 bg-white/[0.06] lg:hidden" />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
                    {step.description}
                  </p>

                  <Link
                    href={step.cta.href}
                    className={cn(
                      "mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent-green",
                      "transition-all duration-200 hover:gap-3",
                    )}
                  >
                    {step.cta.label}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </Link>
                </article>
              </Reveal>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
