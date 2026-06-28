"use client";

import { Clock } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, ProgressFill, Stagger, StaggerItem } from "@/components/motion";
import { CTAButton } from "@/components/buttons/cta-button";
import { GlassCard } from "@/components/cards/glass-card";

interface AssessmentPreviewSectionProps {
  headline: string;
  subheadline: string;
  duration: string;
  questions: number;
  cta: string;
  steps: readonly {
    id: string;
    title: string;
    description: string;
  }[];
}

export function AssessmentPreviewSection({
  headline,
  subheadline,
  duration,
  questions,
  cta,
  steps,
}: AssessmentPreviewSectionProps) {
  return (
    <Section variant="muted" id="assessment">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <AnimatedSectionHeader
              eyebrow="Assessment"
              title={headline}
              subtitle={subheadline}
            />
            <div className="flex gap-6 text-sm text-text-secondary">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {duration}
              </span>
              <span>{questions} questions</span>
            </div>
            <div className="mt-8">
              <CTAButton label={cta} href="#assessment-start" />
            </div>
          </div>

          <Stagger id="assessment-start" className="space-y-3">
            {steps.map((step, i) => (
              <StaggerItem key={step.id}>
                <GlassCard hover={false} className="flex gap-4">
                  <span className="font-mono text-sm text-text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-text-primary">{step.title}</h3>
                    <p className="mt-1 text-sm text-text-secondary">{step.description}</p>
                  </div>
                </GlassCard>
              </StaggerItem>
            ))}

            <StaggerItem>
              <GlassCard hover={false} className="mt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Sample result</span>
                  <span className="font-mono text-text-primary">Performance path</span>
                </div>
                <ProgressFill percent={72} className="mt-3" />
              </GlassCard>
            </StaggerItem>
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
