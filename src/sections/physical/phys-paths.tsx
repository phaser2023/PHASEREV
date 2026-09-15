"use client";

import { m, useReducedMotion } from "framer-motion";
import { physicalPageCopy } from "@/constants/physical-page";

export function PhysPaths() {
  const reduced = useReducedMotion();
  const copy = physicalPageCopy.paths;

  return (
    <section className="py-16 lg:py-24">
      <div className="phys-container">
        <div className="max-w-2xl">
          <p className="phys-eyebrow">{copy.eyebrow}</p>
          <h2 className="font-display mt-3 text-[clamp(1.75rem,4vw,3.25rem)] leading-[0.95] uppercase">
            {copy.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>

        <ul className="mt-12 grid divide-y divide-[var(--phys-border)] border-y border-[var(--phys-border)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {copy.items.map((item, index) => (
            <m.li
              key={item.id}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="px-0 py-8 lg:px-8 lg:py-10 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="phys-meta">{item.number}</span>
              <h3 className="font-display mt-3 text-3xl uppercase tracking-wide text-[var(--phys-text)]">
                {item.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--phys-text-secondary)]">
                {item.description}
              </p>
              <ul className="mt-6 space-y-2">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="font-mono text-[11px] tracking-[0.12em] text-[var(--phys-text-secondary)] uppercase"
                  >
                    — {point}
                  </li>
                ))}
              </ul>
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
