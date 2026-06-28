"use client";

import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Stagger, StaggerItem } from "@/components/motion";
import { GlassCard } from "@/components/cards/glass-card";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  pillar: string;
}

interface TestimonialsSectionProps {
  title: string;
  testimonials: readonly Testimonial[];
}

export function TestimonialsSection({
  title,
  testimonials,
}: TestimonialsSectionProps) {
  return (
    <Section variant="bordered">
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="Stories"
          title={title}
          align="center"
          className="mx-auto text-center"
        />

        <Stagger className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.id}>
              <GlassCard hover className="flex h-full flex-col">
                <blockquote className="flex-1 text-sm leading-relaxed text-text-secondary">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <p className="text-sm font-medium text-text-primary">{t.author}</p>
                  <p className="text-xs text-text-muted">{t.role}</p>
                  <p className="mt-1 text-xs text-text-secondary">{t.pillar}</p>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
