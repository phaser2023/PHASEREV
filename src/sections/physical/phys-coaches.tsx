"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";
import { physicalPageCopy } from "@/constants/physical-page";
import type { Coach } from "@/constants/coaches";

interface PhysCoachesProps {
  coaches: readonly Coach[];
}

export function PhysCoaches({ coaches }: PhysCoachesProps) {
  const reduced = useReducedMotion();
  const copy = physicalPageCopy.coaches;
  const roster = coaches.slice(0, 3);

  return (
    <section id="coaches" className="scroll-mt-24 border-t border-[var(--phys-border)] py-16 lg:py-20">
      <div className="phys-container">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <m.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <p className="phys-eyebrow">{copy.eyebrow}</p>
            <h2 className="font-display mt-3 text-[clamp(1.5rem,2.8vw,2.5rem)] leading-[1.05] uppercase">
              {copy.headline}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--phys-text-secondary)]">
              {copy.body}
            </p>
          </m.div>

          <div className="flex flex-col lg:col-span-8">
            <div className="grid grid-cols-3 gap-3 lg:gap-4">
              {roster.map((coach, index) => (
                <m.article
                  key={coach.id}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  <Link href="/coaches" className="group block">
                    <div className="relative h-[160px] overflow-hidden sm:h-[200px]">
                      <Image
                        src={coach.portrait}
                        alt={coach.name}
                        fill
                        sizes="(max-width: 768px) 33vw, 20vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050607] via-[#050607]/25 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-3">
                        <p className="phys-meta text-[var(--phys-accent-bright)]">{coach.role}</p>
                        <h3 className="font-display mt-1 text-sm uppercase tracking-wide sm:text-base">
                          {coach.name}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </m.article>
              ))}
            </div>
            <div className="mt-5 flex justify-end">
              <Link href={copy.cta.href} className="phys-btn phys-btn-secondary inline-flex">
                {copy.cta.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
