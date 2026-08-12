"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { homePageCopy } from "@/constants/homepage";

function MethodLine({
  line,
  index,
  progress,
  reduced,
}: {
  line: string;
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const start = 0.06 + index * 0.16;
  const end = start + 0.38;
  const x = useTransform(progress, [start, end], reduced ? [0, 0] : [80, 0]);
  const opacity = useTransform(progress, [start, end - 0.08], reduced ? [1, 1] : [0, 1]);

  return (
    <m.span style={{ x, opacity }} className="block will-change-transform">
      {line}
    </m.span>
  );
}

export function PhaseMethod() {
  const reduced = useReducedMotion();
  const copy = homePageCopy.method;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 1", "start 0.1"],
  });

  const bodyOpacity = useTransform(
    scrollYProgress,
    [0.35, 0.65],
    reduced ? [1, 1] : [0, 1],
  );
  const bodyX = useTransform(scrollYProgress, [0.35, 0.65], reduced ? [0, 0] : [32, 0]);

  return (
    <section ref={sectionRef} className="relative py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="overflow-hidden lg:col-span-7">
          <p className="home-eyebrow">{copy.eyebrow}</p>
          <h2 className="font-display mt-4 text-[clamp(2rem,5vw,4.5rem)] leading-[0.92] uppercase text-[#f2f3f3]">
            {copy.headline.map((line, index) => (
              <MethodLine
                key={line}
                line={line}
                index={index}
                progress={scrollYProgress}
                reduced={!!reduced}
              />
            ))}
          </h2>
        </div>

        <m.div
          style={{ x: bodyX, opacity: bodyOpacity }}
          className="flex flex-col justify-end lg:col-span-5"
        >
          <div className="space-y-1 text-sm leading-relaxed text-[#8e979d] sm:text-[15px]">
            {copy.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#8e979d]">{copy.explanation}</p>
          <Link href={copy.cta.href} className="home-btn home-btn-secondary mt-6 w-fit">
            {copy.cta.label}
            <span aria-hidden>→</span>
          </Link>
        </m.div>
      </div>

      <div className="mx-auto mt-14 max-w-[1440px] px-5 sm:px-6 lg:mt-20 lg:px-10">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
          {copy.pillars.map((pillar, index) => (
            <m.li
              key={pillar}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="font-display text-[clamp(1.75rem,3vw,2.75rem)] uppercase tracking-wide text-[#f2f3f3]/90 lg:px-6 lg:first:pl-0"
            >
              {pillar}
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
