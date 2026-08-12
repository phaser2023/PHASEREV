"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { homePageCopy } from "@/constants/homepage";
import { cn } from "@/lib/utils";

export function EcosystemExperience() {
  const reduced = useReducedMotion();
  const copy = homePageCopy.ecosystem;
  const [activeId, setActiveId] = useState<(typeof copy.pillars)[number]["id"]>(
    copy.pillars[0].id,
  );
  const active = copy.pillars.find((p) => p.id === activeId) ?? copy.pillars[0];

  return (
    <section className="relative overflow-hidden bg-[#080a0c] py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="home-eyebrow">{copy.eyebrow}</p>
            <h2 className="font-display mt-4 whitespace-pre-line text-[clamp(2rem,4.5vw,3.75rem)] leading-[0.92] uppercase text-[#f2f3f3]">
              {copy.headline}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#8e979d]">
            Hover each dimension to see how Phase Rev connects training, fuel, sport and mind around
            one person.
          </p>
        </div>

        <div className="relative mt-12 grid min-h-[520px] gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-0">
          <div className="relative overflow-hidden lg:col-span-7 lg:min-h-[560px]">
            <AnimatePresence mode="wait">
              <m.div
                key={active.id}
                initial={reduced ? false : { opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={active.image}
                  alt={active.label}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#080a0c] via-[#080a0c]/35 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080a0c] via-transparent to-[#080a0c]/40" />
              </m.div>
            </AnimatePresence>

            <div className="relative z-10 flex h-full min-h-[320px] items-end p-6 sm:p-8 lg:min-h-[560px]">
              <div>
                <p className="home-meta text-[#00bcd4]">{active.label}</p>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-[#f2f3f3] sm:text-xl">
                  {active.tagline}
                </p>
                <Link
                  href={active.route}
                  className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#8e979d] uppercase transition-colors hover:text-[#00bcd4]"
                >
                  Explore {active.label.toLowerCase()}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-10">
            <div className="mb-8 hidden font-display text-[clamp(3rem,6vw,5rem)] uppercase leading-none text-[#f2f3f3]/10 lg:block">
              {copy.centerLabel}
            </div>

            <ul className="space-y-1">
              {copy.pillars.map((pillar) => {
                const isActive = pillar.id === activeId;
                return (
                  <li key={pillar.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveId(pillar.id)}
                      onFocus={() => setActiveId(pillar.id)}
                      onClick={() => setActiveId(pillar.id)}
                      className={cn(
                        "group w-full border-l-2 py-4 pl-5 text-left transition-colors",
                        isActive
                          ? "border-[#00bcd4] text-[#f2f3f3]"
                          : "border-transparent text-[#8e979d] hover:text-[#f2f3f3]",
                      )}
                    >
                      <span className="font-display text-2xl uppercase tracking-wide sm:text-3xl">
                        {pillar.label}
                      </span>
                      <span
                        className={cn(
                          "mt-1 block text-sm transition-opacity",
                          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-70",
                        )}
                      >
                        {pillar.tagline}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
