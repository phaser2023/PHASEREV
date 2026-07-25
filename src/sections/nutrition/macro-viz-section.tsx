"use client";

import { useRef } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import { Container, Section } from "@/components/layout";
import { GlassCard } from "@/components/cards/glass-card";
import { ProgressFill } from "@/components/motion/progress-fill";
import { animationDurations, animationEasings } from "@/constants/theme";

interface MacroData {
  current: number;
  target: number;
}

interface MacroVizSectionProps {
  calories: MacroData;
  protein: MacroData;
  carbs: MacroData;
  fat: MacroData;
  title?: string;
}

function MacroRing({
  label,
  current,
  target,
}: MacroData & { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const pct = Math.min((current / target) * 100, 100);
  const circumference = 2 * Math.PI * 40;
  const offset = circumference * (1 - pct / 100);

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <div className="relative h-24 w-24">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="5"
          />
          <m.circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#085F70"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: reduced ? offset : circumference }}
            animate={{ strokeDashoffset: inView || reduced ? offset : circumference }}
            transition={{
              duration: animationDurations.slow,
              ease: animationEasings.entrance,
              delay: 0.1,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-base font-semibold">{current}</span>
          <span className="text-[10px] text-text-muted">/ {target}</span>
        </div>
      </div>
      <p className="mt-3 text-xs font-medium text-text-muted">{label}</p>
    </div>
  );
}

export function MacroVizSection({
  calories,
  protein,
  carbs,
  fat,
  title = "Today's macros",
}: MacroVizSectionProps) {
  return (
    <GlassCard hover={false} className="h-full">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-text-secondary">Progress toward daily targets</p>
        </div>
        <span className="mt-2 w-fit rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1 font-mono text-xs text-text-muted sm:mt-0">
          Live sync
        </span>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
        <MacroRing label="Calories" {...calories} />
        <MacroRing label="Protein" {...protein} />
        <MacroRing label="Carbs" {...carbs} />
        <MacroRing label="Fat" {...fat} />
      </div>
    </GlassCard>
  );
}

export function MacroVizSectionBlock(props: MacroVizSectionProps) {
  return (
    <Section variant="muted">
      <Container size="wide">
        <MacroVizSection {...props} />
      </Container>
    </Section>
  );
}
