"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { homePageCopy } from "@/constants/homepage";

export function HomeFinalCta() {
  const reduced = useReducedMotion();
  const copy = homePageCopy.finalCta;

  return (
    <section className="relative overflow-hidden py-24 lg:py-36">
      <div className="absolute inset-0">
        <Image
          src={copy.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050607] via-[#050607]/92 to-[#050607]/75" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        <m.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.9] uppercase text-[#f2f3f3]">
            {copy.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#8e979d] sm:text-[15px]">
            {copy.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <Link href={copy.primaryCta.href} className="home-btn home-btn-primary">
              {copy.primaryCta.label}
              <span aria-hidden>→</span>
            </Link>
            <Link href={copy.secondaryCta.href} className="home-btn home-btn-secondary">
              {copy.secondaryCta.label}
            </Link>
          </div>
        </m.div>
      </div>
    </section>
  );
}
