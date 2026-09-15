"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { physicalPageCopy } from "@/constants/physical-page";
import { useMemberAccess } from "@/hooks/use-member-access";

export function PhysFinalCta() {
  const reduced = useReducedMotion();
  const { isMember } = useMemberAccess();
  const copy = physicalPageCopy.finalCta;
  const primaryHref = isMember ? "/rev/workouts" : copy.primaryCta.href;

  return (
    <section className="border-t border-[var(--phys-border)] py-20 lg:py-28">
      <div className="phys-container">
        <m.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-[0.9] uppercase">
            {copy.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--phys-text-secondary)]">
            {copy.body}
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Link href={primaryHref} className="phys-btn phys-btn-primary">
              {isMember ? "Open workouts" : copy.primaryCta.label}
              <span aria-hidden>→</span>
            </Link>
            <Link href={copy.secondaryCta.href} className="phys-btn phys-btn-secondary">
              {copy.secondaryCta.label}
            </Link>
          </div>
        </m.div>
      </div>
    </section>
  );
}
