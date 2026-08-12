"use client";

import Image from "next/image";
import Link from "next/link";
import { coachPageCopy } from "@/constants/coaches-page";
import type { Coach } from "@/constants/coaches";

interface CoachingCtaProps {
  coachPortrait: Coach;
}

export function CoachingCta({ coachPortrait }: CoachingCtaProps) {
  const copy = coachPageCopy.cta;

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={coachPortrait.portrait}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050607] via-[#050607]/92 to-[#050607]/75" />
      </div>

      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 py-24 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-10 lg:py-28">
        <div className="lg:col-span-7">
          <p className="coach-eyebrow">{copy.eyebrow}</p>
          <h2 className="font-display mt-5 text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.92] uppercase text-[#f4f5f5]">
            {copy.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#92999f] sm:text-[17px]">
            {copy.body}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={copy.primary.href} className="coach-btn coach-btn-primary">
              {copy.primary.label}
              <span aria-hidden>→</span>
            </Link>
            <Link href={copy.secondary.href} className="coach-btn coach-btn-secondary">
              {copy.secondary.label}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-lg bg-[#0c1012]/90 p-5 ring-1 ring-white/10 backdrop-blur-sm sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <p className="coach-meta">Session preview</p>
              <span className="font-mono text-[10px] text-[#00bcd4]">Available</span>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <div className="relative h-12 w-12 overflow-hidden rounded-sm ring-1 ring-white/10">
                <Image
                  src={coachPortrait.portrait}
                  alt={coachPortrait.name}
                  fill
                  sizes="48px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-[#f4f5f5]">{coachPortrait.name}</p>
                <p className="text-xs text-[#92999f]">{coachPortrait.role}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-7 gap-1">
              {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                <span
                  key={`${day}-${index}`}
                  className="text-center font-mono text-[9px] tracking-wider text-[#92999f]"
                >
                  {day}
                </span>
              ))}
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  className={`flex h-8 items-center justify-center rounded-sm font-mono text-[10px] ${
                    i === 9
                      ? "bg-[#00a9c7]/20 text-[#00bcd4] ring-1 ring-[#00bcd4]/30"
                      : "text-[#92999f]/70"
                  }`}
                >
                  {i + 12}
                </span>
              ))}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#92999f]">
              1:1 consultations included on Performance and Elite memberships.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
