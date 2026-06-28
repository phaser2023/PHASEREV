"use client";

import { useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader } from "@/components/motion";
import { CTAButton } from "@/components/buttons/cta-button";
import { panelSwap, transition } from "@/animations";

interface EcosystemInteractiveSectionProps {
  pillars: readonly {
    id: string;
    label: string;
    route: string;
    description: string;
    services?: readonly string[];
    features?: readonly string[];
    sports?: readonly string[];
  }[];
}

export function EcosystemInteractiveSection({ pillars }: EcosystemInteractiveSectionProps) {
  const [active, setActive] = useState<string | null>(pillars[0]?.id ?? null);
  const activePillar = pillars.find((p) => p.id === active);
  const programs =
    activePillar?.services ??
    activePillar?.features ??
    activePillar?.sports ??
    [];

  return (
    <Section>
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="Ecosystem"
          title="Everything connects."
          subtitle="Physical training, sport, nutrition, and mental wellness — each pillar strengthens the others."
          align="center"
          className="mx-auto text-center"
        />

        <m.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex max-w-3xl flex-wrap justify-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.02] p-1"
        >
          {pillars.map((pillar) => {
            const isActive = active === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActive(pillar.id)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                  isActive ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="ecosystem-tab"
                    className="absolute inset-0 rounded-full bg-white/[0.07] ring-1 ring-white/[0.06]"
                    transition={transition.spring}
                  />
                )}
                <span className="relative">
                  {pillar.label.replace(" Performance", "").replace("Rev ", "")}
                </span>
              </button>
            );
          })}
        </m.div>

        <AnimatePresence mode="wait">
          {activePillar && (
            <m.div
              key={activePillar.id}
              variants={panelSwap}
              initial="initial"
              animate="animate"
              exit="exit"
              className="mx-auto mt-10 max-w-2xl surface p-8 text-center"
            >
              <h3 className="text-xl font-semibold">{activePillar.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {activePillar.description}
              </p>
              {programs.length > 0 && (
                <p className="mt-4 text-xs text-text-muted">
                  {programs.slice(0, 4).join(" · ")}
                </p>
              )}
              <div className="mt-6 flex justify-center gap-3">
                <CTAButton label="Explore" href={activePillar.route} size="sm" />
                <Link
                  href="/ecosystem"
                  className="inline-flex h-9 items-center px-4 text-sm text-text-secondary transition-colors hover:text-text-primary"
                >
                  See all pillars
                </Link>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </Container>
    </Section>
  );
}
