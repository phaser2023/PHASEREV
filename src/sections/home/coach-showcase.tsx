"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";
import { homePageCopy } from "@/constants/homepage";
import type { Coach } from "@/constants/coaches";

interface CoachShowcaseProps {
  coaches: readonly Coach[];
}

export function CoachShowcase({ coaches }: CoachShowcaseProps) {
  const reduced = useReducedMotion();
  const copy = homePageCopy.coaches;
  const roster = coaches.slice(0, 4);

  return (
    <section className="border-t border-white/10 py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <m.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:col-span-4"
          >
            <p className="home-eyebrow">{copy.eyebrow}</p>
            <h2 className="font-display mt-3 text-[clamp(1.5rem,2.8vw,2.5rem)] leading-[1.05] uppercase text-[#f2f3f3]">
              {copy.headline}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#8e979d]">{copy.body}</p>
          </m.div>

          <div className="flex flex-col lg:col-span-8">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
              {roster.map((coach, index) => (
                <m.article
                  key={coach.id}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                >
                  <Link href="/coaches" className="group block">
                    <div className="relative h-[168px] overflow-hidden sm:h-[188px]">
                      <Image
                        src={coach.portrait}
                        alt={coach.name}
                        fill
                        sizes="(max-width: 640px) 45vw, 20vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050607] via-[#050607]/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-3">
                        <p className="home-meta text-[#00bcd4]/90">{coach.role}</p>
                        <h3 className="font-display mt-1 text-sm uppercase tracking-wide text-[#f2f3f3] sm:text-base">
                          {coach.name}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </m.article>
              ))}
            </div>

            <div className="mt-5 flex justify-end sm:mt-6">
              <Link
                href={copy.rosterCta.href}
                className="home-btn home-btn-secondary inline-flex"
              >
                {copy.rosterCta.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
