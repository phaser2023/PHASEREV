"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { homePageCopy } from "@/constants/homepage";

interface MembershipTier {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  highlighted: boolean;
  cta: string;
}

interface MembershipPathProps {
  tiers: readonly MembershipTier[];
}

export function MembershipPath({ tiers }: MembershipPathProps) {
  const reduced = useReducedMotion();
  const copy = homePageCopy.membership;

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="home-eyebrow">{copy.eyebrow}</p>
          <h2 className="font-display mt-4 text-[clamp(2rem,4.5vw,3.75rem)] leading-[0.92] uppercase text-[#f2f3f3]">
            {copy.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>

        <div className="mt-14 grid divide-y divide-white/10 lg:mt-16 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {tiers.map((tier, index) => (
            <m.div
              key={tier.id}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={cn(
                "flex flex-col px-0 py-10 lg:px-8 lg:py-8 lg:first:pl-0 lg:last:pr-0",
                tier.highlighted && "lg:-translate-y-2",
              )}
            >
              <p className="home-meta">{tier.name}</p>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8e979d]">
                {tier.description}
              </p>
              <p className="mt-8 font-display text-5xl uppercase tracking-wide text-[#f2f3f3]">
                ${tier.price}
                <span className="ml-2 font-mono text-xs tracking-[0.14em] text-[#8e979d] lowercase">
                  /{tier.period}
                </span>
              </p>
              <Link
                href="/pricing"
                className={cn(
                  "home-btn mt-8 w-fit",
                  tier.highlighted ? "home-btn-primary" : "home-btn-secondary",
                )}
              >
                {tier.cta}
              </Link>
              {tier.highlighted && (
                <span className="mt-4 font-mono text-[10px] tracking-[0.14em] text-[#00bcd4] uppercase">
                  Most selected
                </span>
              )}
            </m.div>
          ))}
        </div>

        <Link
          href={copy.compareCta.href}
          className="mt-10 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8e979d] uppercase transition-colors hover:text-[#00bcd4]"
        >
          {copy.compareCta.label}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
