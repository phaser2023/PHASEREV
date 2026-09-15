"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { LoopingVideo } from "@/components/media/looping-video";
import { homePageCopy } from "@/constants/homepage";

export function HomeHero() {
  const reduced = useReducedMotion();
  const copy = homePageCopy.hero;

  return (
    <section className="relative box-border h-svh max-h-svh overflow-hidden pt-[4.25rem] sm:pt-[4.75rem]">
      <div className="relative mx-auto grid h-full min-h-0 max-w-[1440px] grid-rows-[auto_minmax(0,1fr)] gap-4 px-5 pb-4 sm:gap-5 sm:px-6 sm:pb-6 lg:grid-cols-12 lg:grid-rows-1 lg:gap-0 lg:px-10 lg:pb-8">
        <m.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex min-h-0 flex-col justify-center lg:col-span-6 lg:pr-10"
        >
          <h1 className="font-display text-[clamp(1.5rem,3.6vw,3.75rem)] leading-[0.92] font-medium uppercase">
            {copy.headline.map((line) => (
              <span
                key={line.text}
                className={`block ${line.accent ? "text-[#00bcd4]" : "text-[#f2f3f3]"}`}
              >
                {line.text}
              </span>
            ))}
          </h1>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#8e979d] sm:mt-4 sm:text-[15px]">
            {copy.subheadline}
          </p>

          <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
            <Link href={copy.primaryCta.href} className="home-btn home-btn-primary">
              {copy.primaryCta.label}
              <span aria-hidden>→</span>
            </Link>
            <Link href={copy.secondaryCta.href} className="home-btn home-btn-secondary">
              {copy.secondaryCta.label}
            </Link>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-x-3 gap-y-2 border-t border-white/10 pt-4 sm:mt-5 sm:gap-x-4 sm:pt-5 lg:max-w-lg">
            {copy.meta.map((item) => (
              <div key={item.label}>
                <dt className="home-meta">{item.label}</dt>
                <dd className="mt-0.5 font-mono text-xs text-[#f2f3f3] sm:text-sm">{item.value}</dd>
              </div>
            ))}
          </dl>
        </m.div>

        <m.div
          initial={reduced ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="relative min-h-0 lg:col-span-6"
        >
          <div className="relative h-full min-h-0 overflow-hidden lg:absolute lg:inset-0">
            <LoopingVideo className="scale-[0.96] object-cover object-center" />
            <div className="home-photo-vignette" aria-hidden />
          </div>
        </m.div>
      </div>
    </section>
  );
}
