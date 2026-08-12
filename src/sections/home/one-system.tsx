"use client";

import { useRef } from "react";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { homePageCopy } from "@/constants/homepage";

function SystemStep({
  label,
  index,
  progress,
  reduced,
  isLast,
}: {
  label: string;
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
  isLast: boolean;
}) {
  const start = 0.08 + index * 0.14;
  const end = start + 0.28;
  const opacity = useTransform(progress, [start, end], reduced ? [1, 1] : [0.2, 1]);
  const y = useTransform(progress, [start, end], reduced ? [0, 0] : [12, 0]);

  return (
    <div className="flex flex-col items-center">
      <m.span
        style={{ opacity, y }}
        className="font-display text-[clamp(1.5rem,3vw,2.5rem)] uppercase tracking-wide text-[#f2f3f3] will-change-transform"
      >
        {label}
      </m.span>
      {!isLast && (
        <m.span
          style={{ opacity }}
          className="my-3 font-mono text-sm text-[#00bcd4]/70"
          aria-hidden
        >
          ↓
        </m.span>
      )}
    </div>
  );
}

export function OneSystem() {
  const reduced = useReducedMotion();
  const copy = homePageCopy.oneSystem;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "end 0.2"],
  });

  const headlineOpacity = useTransform(
    scrollYProgress,
    [0, 0.25],
    reduced ? [1, 1] : [0, 1],
  );

  return (
    <section ref={sectionRef} className="py-24 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        <m.h2
          style={{ opacity: headlineOpacity }}
          className="font-display max-w-4xl text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[0.9] uppercase text-[#f2f3f3]"
        >
          {copy.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </m.h2>

        <div className="mt-16 sm:mt-20 lg:grid lg:grid-cols-12">
          <div className="flex flex-col items-start lg:col-span-4 lg:col-start-7 lg:items-center">
            {copy.steps.map((step, index) => (
              <SystemStep
                key={step}
                label={step}
                index={index}
                progress={scrollYProgress}
                reduced={!!reduced}
                isLast={index === copy.steps.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
