"use client";

import { useRef } from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { coachPageCopy } from "@/constants/coaches-page";

function PhilosophyLine({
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
  const start = 0.1 + index * 0.18;
  const end = start + 0.42;
  const x = useTransform(progress, [start, end], reduced ? [0, 0] : [80, 0]);
  const opacity = useTransform(progress, [start, end - 0.08], reduced ? [1, 1] : [0, 1]);

  return (
    <m.span style={{ x, opacity }} className="block will-change-transform">
      {line}
    </m.span>
  );
}

function SpecialtyBlock({
  item,
  index,
  progress,
  reduced,
}: {
  item: (typeof coachPageCopy.specialties)[number];
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const start = 0.48 + index * 0.11;
  const end = start + 0.36;
  const y = useTransform(progress, [start, end], reduced ? [0, 0] : [32, 0]);
  const opacity = useTransform(progress, [start, end - 0.08], reduced ? [1, 1] : [0, 1]);

  return (
    <m.li
      style={{ y, opacity }}
      className="group px-5 py-8 will-change-transform sm:px-6 lg:px-6 lg:py-10"
    >
      <span className="coach-meta text-[#92999f]">{item.number}</span>
      <h3 className="mt-3 font-display text-xl uppercase tracking-wide text-[#f4f5f5] transition-colors duration-300 group-hover:text-[#00bcd4]">
        {item.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#92999f]">{item.description}</p>
    </m.li>
  );
}

export function CoachingPhilosophy() {
  const reduced = useReducedMotion();
  const copy = coachPageCopy.philosophy;
  const sectionRef = useRef<HTMLElement>(null);
  const statementLines = copy.statement.split(/(?<=\.)\s+/).filter(Boolean);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 1", "start 0.05"],
  });

  const labelX = useTransform(
    scrollYProgress,
    [0.04, 0.34],
    reduced ? [0, 0] : [-40, 0],
  );
  const labelOpacity = useTransform(
    scrollYProgress,
    [0.04, 0.28],
    reduced ? [1, 1] : [0, 1],
  );

  const bodyX = useTransform(
    scrollYProgress,
    [0.38, 0.72],
    reduced ? [0, 0] : [48, 0],
  );
  const bodyOpacity = useTransform(
    scrollYProgress,
    [0.38, 0.68],
    reduced ? [1, 1] : [0, 1],
  );

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="overflow-hidden lg:col-span-3">
          <m.p
            style={{ x: labelX, opacity: labelOpacity }}
            className="font-mono text-xs tracking-[0.18em] text-[#00bcd4] uppercase will-change-transform sm:text-[13px]"
          >
            {copy.label}
          </m.p>
        </div>

        <div className="lg:col-span-9">
          <div className="overflow-hidden">
            <h2 className="max-w-3xl text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.15] font-medium tracking-tight text-[#f4f5f5]">
              {statementLines.map((line, index) => (
                <PhilosophyLine
                  key={line}
                  line={line}
                  index={index}
                  progress={scrollYProgress}
                  reduced={!!reduced}
                />
              ))}
            </h2>
          </div>

          <m.p
            style={{ x: bodyX, opacity: bodyOpacity }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#92999f] will-change-transform sm:text-[17px]"
          >
            {copy.body}
          </m.p>
        </div>
      </div>

      <div className="relative mt-12 lg:mt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 h-px w-screen -translate-x-1/2 bg-white/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 h-px w-screen -translate-x-1/2 bg-white/10"
        />

        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
          <ul className="grid divide-y divide-white/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {coachPageCopy.specialties.map((item, index) => (
              <SpecialtyBlock
                key={item.number}
                item={item}
                index={index}
                progress={scrollYProgress}
                reduced={!!reduced}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
