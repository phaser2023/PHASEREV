"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Coach } from "@/constants/coaches";

interface FeaturedCoachProps {
  coach: Coach;
  onSelect: (coach: Coach) => void;
}

export function FeaturedCoach({ coach, onSelect }: FeaturedCoachProps) {
  return (
    <article className="group relative overflow-hidden rounded-lg bg-[#0c1012] ring-1 ring-white/10 lg:col-span-7 lg:row-span-2">
      <div className="grid h-full lg:grid-cols-12">
        <div className="relative aspect-[4/5] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[620px]">
          <Image
            src={coach.portrait}
            alt={coach.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0c1012]/90 lg:to-[#0c1012]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1012] via-transparent to-transparent" />
        </div>

        <div className="flex flex-col justify-end px-5 py-8 sm:px-8 sm:py-10 lg:col-span-5 lg:justify-center lg:py-12 lg:pr-10">
          <p className="coach-meta text-[#00bcd4]">Featured coach</p>
          <h3 className="font-display mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[0.92] uppercase text-[#f4f5f5]">
            {coach.name}
          </h3>
          <p className="mt-3 font-mono text-[11px] tracking-[0.16em] text-[#92999f] uppercase">
            {coach.role}
          </p>

          <div className="mt-8 space-y-1">
            {coach.focus.slice(0, 3).map((line) => (
              <p key={line} className="font-display text-xl uppercase text-[#f4f5f5]/90 sm:text-2xl">
                {line.endsWith(".") ? line : `${line}.`}
              </p>
            ))}
          </div>

          <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#92999f] sm:text-[15px]">
            {coach.bio}
          </p>

          <button
            type="button"
            onClick={() => onSelect(coach)}
            className="coach-btn coach-btn-secondary mt-8 w-fit"
          >
            View profile
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
