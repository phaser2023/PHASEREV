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

function StatementLine({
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
  const start = 0.04 + index * 0.2;
  const end = start + 0.46;
  const x = useTransform(progress, [start, end], reduced ? [0, 0] : [80, 0]);
  const opacity = useTransform(progress, [start, end - 0.1], reduced ? [1, 1] : [0, 1]);

  return (
    <m.span style={{ x, opacity }} className="block will-change-transform">
      {line}
    </m.span>
  );
}

export function CoachingStatement() {
  const reduced = useReducedMotion();
  const copy = coachPageCopy.statement;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 1", "start 0.05"],
  });

  const sublineX = useTransform(
    scrollYProgress,
    [0.58, 0.96],
    reduced ? [0, 0] : [48, 0],
  );
  const sublineOpacity = useTransform(
    scrollYProgress,
    [0.58, 0.92],
    reduced ? [1, 1] : [0, 1],
  );

  return (
    <section ref={sectionRef} className="py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        <div className="overflow-hidden">
          <h2 className="font-display max-w-4xl text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] uppercase text-[#f4f5f5]">
            {copy.lines.map((line, index) => (
              <StatementLine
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
          style={{ x: sublineX, opacity: sublineOpacity }}
          className="mt-8 max-w-md text-base text-[#92999f] will-change-transform"
        >
          {copy.subline}
        </m.p>
      </div>
    </section>
  );
}
