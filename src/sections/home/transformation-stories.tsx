"use client";

import { useState } from "react";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { homePageCopy } from "@/constants/homepage";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  pillar: string;
}

interface TransformationStoriesProps {
  testimonials: readonly Testimonial[];
}

export function TransformationStories({ testimonials }: TransformationStoriesProps) {
  const reduced = useReducedMotion();
  const copy = homePageCopy.stories;
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex] ?? testimonials[0];

  if (!active) return null;

  return (
    <section className="border-t border-white/10 py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        <p className="home-eyebrow">{copy.eyebrow}</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <m.blockquote
                key={active.id}
                initial={reduced ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(1.75rem,3.5vw,3.25rem)] leading-[1.12] text-[#f2f3f3]"
              >
                &ldquo;{active.quote}&rdquo;
              </m.blockquote>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-between lg:col-span-4">
            <AnimatePresence mode="wait">
              <m.div
                key={active.id}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <p className="font-mono text-sm tracking-wide text-[#f2f3f3]">— {active.author}</p>
                <p className="mt-1 home-meta">{active.role}</p>
                <p className="mt-1 text-xs text-[#00bcd4]">{active.pillar}</p>
              </m.div>
            </AnimatePresence>

            <div className="mt-10 lg:mt-0">
              <p className="home-meta mb-4">{copy.navLabel}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                      index === activeIndex
                        ? "text-[#00bcd4]"
                        : "text-[#8e979d] hover:text-[#f2f3f3]"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
