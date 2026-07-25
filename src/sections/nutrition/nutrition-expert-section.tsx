"use client";

import { Star } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { CTAButton } from "@/components/buttons/cta-button";
import { AnimatedSectionHeader, Reveal } from "@/components/motion";

interface NutritionExpertSectionProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  coach: {
    name: string;
    role: string;
    credentials: readonly string[];
    bio: string;
    sessions: number;
    rating: number;
  };
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
  cta: { label: string; href: string };
}

export function NutritionExpertSection({
  eyebrow,
  title,
  subtitle,
  coach,
  testimonial,
  cta,
}: NutritionExpertSectionProps) {
  return (
    <Section>
      <Container size="wide">
        <AnimatedSectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
          {/* Coach card */}
          <Reveal>
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-bg-elevated">
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-white/[0.04] to-transparent sm:aspect-[16/10]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(8, 95, 112,0.08),transparent_60%)]" />
                <div className="absolute inset-0 flex items-end p-8">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.14em] text-accent-green uppercase">
                      {coach.role}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight">
                      {coach.name}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-8">
                <div className="flex flex-wrap gap-2">
                  {coach.credentials.map((cred) => (
                    <span
                      key={cred}
                      className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-text-muted"
                    >
                      {cred}
                    </span>
                  ))}
                </div>

                <p className="mt-5 flex-1 text-sm leading-relaxed text-text-secondary">{coach.bio}</p>

                <div className="mt-6 flex items-center gap-6 border-t border-white/[0.06] pt-6">
                  <div className="flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 fill-accent-champagne text-accent-champagne" />
                    <span className="font-mono text-sm font-semibold">{coach.rating}</span>
                  </div>
                  <span className="text-sm text-text-muted">
                    {coach.sessions.toLocaleString()}+ sessions
                  </span>
                </div>

                <div className="mt-8">
                  <CTAButton label={cta.label} href={cta.href} className="w-full sm:w-auto" />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Testimonial + trust */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.06] bg-white/[0.015] p-8 sm:p-10 lg:p-12">
              <div>
                <svg
                  className="h-8 w-8 text-accent-green/40"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z" />
                </svg>
                <blockquote className="mt-6 text-xl font-medium leading-relaxed tracking-tight text-text-primary sm:text-2xl">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-8">
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="mt-0.5 text-sm text-text-muted">{testimonial.role}</p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="font-mono text-2xl font-semibold tracking-tight">4.9</p>
                  <p className="text-xs text-text-muted">Member satisfaction</p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/[0.06] pt-8">
                {[
                  { value: "ISSN", label: "Certified team" },
                  { value: "1:1", label: "Consultations" },
                  { value: "24h", label: "Plan updates" },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <p className="font-mono text-lg font-semibold">{item.value}</p>
                    <p className="mt-0.5 text-[10px] text-text-muted">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
