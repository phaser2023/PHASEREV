"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { LoopingVideo } from "@/components/media/looping-video";
import { physicalPageCopy } from "@/constants/physical-page";

export function PhysHero() {
  const reduced = useReducedMotion();
  const copy = physicalPageCopy.hero;

  return (
    <section className="relative box-border h-svh max-h-svh overflow-hidden pt-16 sm:pt-[4.5rem]">
      <div className="relative mx-auto grid h-full min-h-0 max-w-[1440px] grid-rows-[auto_minmax(0,1fr)] gap-4 px-5 pb-4 sm:px-6 sm:pb-6 lg:grid-cols-12 lg:grid-rows-1 lg:gap-0 lg:px-10 lg:pb-8">
        <m.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex min-h-0 flex-col justify-center lg:col-span-6 lg:pr-10"
        >
          <p className="phys-eyebrow">{copy.eyebrow}</p>
          <h1 className="font-display mt-3 text-[clamp(2rem,5.5vw,5.25rem)] leading-[0.88] font-medium uppercase">
            {copy.headline.map((line) => (
              <span
                key={line.text}
                className={`block ${line.accent ? "text-[var(--phys-accent-bright)]" : "text-[var(--phys-text)]"}`}
              >
                {line.text}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--phys-text-secondary)] sm:text-[15px]">
            {copy.subheadline}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={copy.primaryCta.href} className="phys-btn phys-btn-primary">
              {copy.primaryCta.label}
              <span aria-hidden>→</span>
            </Link>
            <Link href={copy.secondaryCta.href} className="phys-btn phys-btn-secondary">
              {copy.secondaryCta.label}
            </Link>
          </div>
          <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--phys-border)] pt-5 lg:max-w-lg">
            {copy.meta.map((item) => (
              <div key={item.label}>
                <dt className="phys-meta">{item.label}</dt>
                <dd className="mt-0.5 font-mono text-sm text-[var(--phys-text)]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </m.div>

        <m.div
          initial={reduced ? false : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.08 }}
          className="relative min-h-0 lg:col-span-6"
        >
          <div className="relative h-full min-h-0 overflow-hidden lg:absolute lg:inset-0">
            <LoopingVideo className="scale-[0.96] object-cover object-center" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 72% 78% at 58% 42%, transparent 38%, #050607 100%), linear-gradient(to right, #050607 0%, transparent 28%, transparent 78%, #050607 100%), linear-gradient(to bottom, #050607 0%, transparent 14%, transparent 86%, #050607 100%)",
              }}
            />
          </div>
        </m.div>
      </div>
    </section>
  );
}
