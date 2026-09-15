"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { physicalPageCopy } from "@/constants/physical-page";
import { useMemberAccess } from "@/hooks/use-member-access";

export function PhysTrackLure() {
  const reduced = useReducedMotion();
  const { isMember } = useMemberAccess();
  const copy = physicalPageCopy.track;
  const primaryHref = isMember ? "/rev/workouts" : copy.primaryCta.href;
  const primaryLabel = isMember ? "Open workouts" : copy.primaryCta.label;

  return (
    <section id="track" className="scroll-mt-24 py-20 lg:py-28">
      <div className="phys-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <m.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="phys-eyebrow">{copy.eyebrow}</p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,4vw,3.25rem)] leading-[0.95] uppercase">
              {copy.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--phys-text-secondary)] sm:text-[15px]">
              {copy.body}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <Link href={primaryHref} className="phys-btn phys-btn-primary">
                {primaryLabel}
                <span aria-hidden>→</span>
              </Link>
              {!isMember && (
                <Link href="/pricing" className="phys-btn phys-btn-secondary">
                  View memberships
                </Link>
              )}
            </div>
          </m.div>

          <m.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="border border-[var(--phys-border)] bg-[var(--phys-bg-panel)] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[var(--phys-border)] pb-4">
                <div>
                  <p className="phys-meta">Session preview</p>
                  <p className="mt-1 font-display text-xl uppercase tracking-wide">Push · Day A</p>
                </div>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--phys-accent-bright)] uppercase">
                  Live log
                </span>
              </div>

              <ul className="divide-y divide-[var(--phys-border)]">
                {[
                  { name: "Barbell Bench Press", detail: "4 × 6–8 · 80kg" },
                  { name: "Incline Dumbbell Press", detail: "3 × 10 · 28kg" },
                  { name: "Cable Fly", detail: "3 × 12 · 18kg" },
                  { name: "Lateral Raise", detail: "3 × 15 · 10kg" },
                ].map((row) => (
                  <li key={row.name} className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-sm text-[var(--phys-text)]">{row.name}</span>
                    <span className="shrink-0 font-mono text-[11px] text-[var(--phys-text-secondary)]">
                      {row.detail}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--phys-border)] pt-4 sm:grid-cols-4">
                {copy.features.map((feature) => (
                  <div key={feature.label}>
                    <p className="phys-meta">{feature.label}</p>
                    <p className="mt-1 text-xs text-[var(--phys-text-secondary)]">{feature.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
