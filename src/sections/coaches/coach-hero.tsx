"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { coachPageCopy } from "@/constants/coaches-page";
import type { Coach } from "@/constants/coaches";

interface CoachHeroProps {
  heroPortrait: Coach;
}

export function CoachHero({ heroPortrait }: CoachHeroProps) {
  const reduced = useReducedMotion();
  const copy = coachPageCopy.hero;

  return (
    <section className="relative h-svh max-h-svh overflow-hidden pt-[4.25rem] sm:pt-[4.75rem]">
      <div className="coach-vignette" aria-hidden />

      <div className="relative mx-auto grid h-full max-w-[1440px] grid-rows-[auto_1fr] gap-6 px-5 pb-6 sm:px-6 sm:pb-8 lg:grid-cols-12 lg:grid-rows-1 lg:gap-0 lg:px-10 lg:pb-10">
        <m.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col justify-center lg:col-span-6 lg:pr-10"
        >
          <p className="coach-eyebrow">{copy.eyebrow}</p>

          <h1 className="font-display mt-3 text-[clamp(2.25rem,5.5vw,5.25rem)] leading-[0.9] font-medium uppercase sm:mt-4">
            {copy.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#92999f] sm:mt-5 sm:text-[15px]">
            {copy.subheadline}
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6">
            <Link href={copy.primaryCta.href} className="coach-btn coach-btn-primary">
              {copy.primaryCta.label}
              <span aria-hidden>→</span>
            </Link>
            <Link href={copy.secondaryCta.href} className="coach-btn coach-btn-secondary">
              {copy.secondaryCta.label}
            </Link>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-5 sm:grid-cols-4 lg:max-w-xl lg:mt-6">
            {copy.meta.map((item) => (
              <div key={item.label}>
                <dt className="coach-meta">{item.label}</dt>
                <dd className="mt-0.5 font-mono text-xs text-[#f4f5f5] sm:text-sm">{item.value}</dd>
              </div>
            ))}
          </dl>
        </m.div>

        <m.div
          initial={reduced ? false : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
          className="relative min-h-0 lg:col-span-6"
        >
          <div className="relative h-full min-h-[220px] overflow-hidden sm:min-h-[280px] lg:absolute lg:inset-0 lg:min-h-0">
            <Image
              src={heroPortrait.portrait}
              alt={heroPortrait.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="scale-[0.94] object-cover object-[center_4%]"
            />
            <div className="hero-photo-vignette" aria-hidden />
          </div>
        </m.div>
      </div>
    </section>
  );
}
