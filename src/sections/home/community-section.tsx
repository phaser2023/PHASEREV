"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { communityPreview } from "@/constants/assessment";
import { homePageCopy } from "@/constants/homepage";

export function CommunitySection() {
  const reduced = useReducedMotion();
  const copy = homePageCopy.community;
  const stats = [
    { value: communityPreview.members, label: "Members" },
    { value: communityPreview.groups, label: "Groups" },
    { value: communityPreview.events, label: "Sessions" },
  ];

  return (
    <section className="relative min-h-[70vh] overflow-hidden">
      <Image
        src={copy.image}
        alt="Phase Rev community training"
        fill
        sizes="100vw"
        className="object-cover object-center scale-110"
      />
      <div className="absolute inset-0 bg-[#050607]/72" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050607] via-[#050607]/80 to-transparent" />

      <div className="relative mx-auto flex min-h-[70vh] max-w-[1440px] flex-col justify-end px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
        <m.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <p className="home-eyebrow">{copy.eyebrow}</p>
          <h2 className="font-display mt-4 text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] uppercase text-[#f2f3f3]">
            {copy.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="mt-2 block text-[#00bcd4]">{copy.subheadline}</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#c8cdd1] sm:text-[15px]">
            {copy.body}
          </p>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="home-meta">{stat.label}</dt>
                <dd className="mt-1 font-mono text-lg text-[#f2f3f3]">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <Link href="/ecosystem" className="home-btn home-btn-primary mt-10 inline-flex">
            {communityPreview.cta}
            <span aria-hidden>→</span>
          </Link>
        </m.div>
      </div>
    </section>
  );
}
