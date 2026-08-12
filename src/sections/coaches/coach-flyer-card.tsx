"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { imageConfig } from "@/lib/image";

export interface CoachFlyerData {
  id: string;
  name: string;
  role: string;
  pillar: string;
  image: string;
  experience?: string;
  highlight?: string;
  tagline?: string;
  focus?: readonly string[];
}

interface CoachFlyerCardProps {
  coach: CoachFlyerData;
  index: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function CoachFlyerCard({
  coach,
  index,
  className,
  sizes = "(max-width: 640px) 85vw, 420px",
  priority = false,
}: CoachFlyerCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      className={cn(
        "group relative aspect-[2/3] overflow-hidden bg-black",
        "ring-1 ring-white/[0.07]",
        "shadow-[0_20px_60px_rgba(0,0,0,0.35)]",
        "transition-[transform,box-shadow] duration-500 ease-out",
        "hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(0,0,0,0.55)]",
        "focus-within:-translate-y-1 focus-within:shadow-[0_28px_80px_rgba(0,0,0,0.55)]",
        className,
      )}
    >
      <Image
        src={coach.image}
        alt={`${coach.name} — ${coach.role}`}
        fill
        sizes={sizes}
        className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
        quality={imageConfig.defaultQuality}
        priority={priority}
      />

      {/* Idle cue — thin edge glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-0"
      />

      {/* Hover: dark blur veil + styled copy */}
      <div
        className={cn(
          "absolute inset-0 flex flex-col justify-end",
          "bg-black/55 backdrop-blur-[6px]",
          "opacity-0 transition-opacity duration-500 ease-out",
          "group-hover:opacity-100 group-focus-within:opacity-100",
          // touch / always-readable fallback on coarse pointers
          "max-md:bg-gradient-to-t max-md:from-black/85 max-md:via-black/40 max-md:to-transparent max-md:opacity-100 max-md:backdrop-blur-0",
          "max-md:justify-end",
        )}
      >
        <div className="translate-y-3 p-5 transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0 sm:p-6 md:translate-y-4 max-md:translate-y-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.22em] text-accent-champagne">
              {number}
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-accent-champagne/50 to-transparent" />
            <span className="font-mono text-[9px] tracking-[0.16em] text-white/45 uppercase">
              {coach.pillar}
            </span>
          </div>

          <p className="mt-4 font-mono text-[10px] tracking-[0.2em] text-accent-champagne uppercase sm:text-[11px]">
            {coach.role}
          </p>

          <h3 className="mt-1.5 font-heading text-2xl leading-[1.05] tracking-tight text-white sm:text-3xl">
            {coach.name}
          </h3>

          {coach.tagline && (
            <p className="mt-3 max-w-[22ch] text-sm italic leading-snug text-white/75">
              {coach.tagline}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/15 pt-4">
            {coach.experience && (
              <span className="font-mono text-[10px] tracking-[0.12em] text-white/50 uppercase">
                {coach.experience}
              </span>
            )}
            {coach.highlight && (
              <span className="text-xs text-accent-champagne/90">{coach.highlight}</span>
            )}
          </div>

          {coach.focus && coach.focus.length > 0 && (
            <p className="mt-3 hidden font-mono text-[10px] tracking-[0.08em] text-white/40 uppercase sm:block">
              {coach.focus.slice(0, 3).join(" · ")}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
