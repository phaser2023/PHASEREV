"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";
import { physicalPageCopy } from "@/constants/physical-page";
import { physicalExercises } from "@/constants/physical-data";
import { cn } from "@/lib/utils";
import type { TrainingMode } from "@/types/physical-training";

export function PhysExercises() {
  const reduced = useReducedMotion();
  const copy = physicalPageCopy.exercises;
  const [mode, setMode] = useState<TrainingMode>("gym");

  const exercises = useMemo(
    () => physicalExercises.filter((e) => e.mode === mode).slice(0, 6),
    [mode],
  );

  return (
    <section className="bg-[var(--phys-bg-elevated)] py-16 lg:py-24">
      <div className="phys-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="phys-eyebrow">{copy.eyebrow}</p>
            <h2 className="font-display mt-3 text-[clamp(1.75rem,4vw,3rem)] leading-[0.95] uppercase">
              {copy.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--phys-text-secondary)]">
              {copy.body}
            </p>
          </div>

          <div className="flex items-center gap-1 border border-[var(--phys-border)] p-1">
            {(["gym", "calisthenics"] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={cn(
                  "px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors",
                  mode === id
                    ? "bg-[var(--phys-accent)] text-[#041014]"
                    : "text-[var(--phys-text-secondary)] hover:text-[var(--phys-text)]",
                )}
              >
                {id}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {exercises.map((exercise, index) => (
            <m.li
              key={exercise.id}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group border border-[var(--phys-border)] bg-[var(--phys-bg-panel)]"
            >
              <div className="relative flex aspect-[16/10] items-center justify-center bg-[#080a0c]">
                <div className="flex h-12 w-12 items-center justify-center border border-[var(--phys-border)] text-[var(--phys-accent-bright)] transition-colors group-hover:border-[var(--phys-accent)]">
                  <Play className="h-4 w-4 fill-current" />
                </div>
                <span className="phys-meta absolute top-3 left-3 text-[var(--phys-accent)]">
                  Video
                </span>
              </div>
              <div className="border-t border-[var(--phys-border)] p-4">
                <p className="phys-meta">{exercise.muscleGroup}</p>
                <h3 className="mt-1 font-display text-lg uppercase tracking-wide">
                  {exercise.name}
                </h3>
                <p className="mt-1 text-xs text-[var(--phys-text-secondary)]">{exercise.equipment}</p>
              </div>
            </m.li>
          ))}
        </ul>

        <div className="mt-8 flex justify-end">
          <Link href={copy.cta.href} className="phys-btn phys-btn-secondary">
            {copy.cta.label}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
