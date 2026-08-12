"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Coach } from "@/constants/coaches";

interface CoachCardProps {
  coach: Coach;
  variant?: "standard" | "compact" | "carousel";
  onSelect: (coach: Coach) => void;
  className?: string;
}

export function CoachCard({
  coach,
  variant = "standard",
  onSelect,
  className,
}: CoachCardProps) {
  const isCompact = variant === "compact";
  const isCarousel = variant === "carousel";

  return (
    <button
      type="button"
      onClick={() => onSelect(coach)}
      className={cn(
        "group relative w-full overflow-hidden rounded-lg bg-[#0c1012] text-left",
        "ring-1 ring-white/10 transition-[transform,ring-color] duration-300 ease-out",
        "hover:ring-white/20 focus-visible:outline-none focus-visible:ring-[#00bcd4]/50",
        isCarousel && "coach-carousel-card",
        className,
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden",
          isCompact && "aspect-[4/5]",
          isCarousel && "h-[280px] sm:h-[300px] lg:h-[320px]",
          !isCompact && !isCarousel && "aspect-[3/4]",
        )}
      >
        <Image
          src={coach.portrait}
          alt={coach.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-top transition-transform duration-350 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050607] via-[#050607]/25 to-transparent transition-opacity duration-300 group-hover:via-[#050607]/40" />
        <div className="absolute inset-0 bg-[#00a9c7]/0 transition-colors duration-300 group-hover:bg-[#00a9c7]/5" />
      </div>

      <div
        className={cn(
          "relative px-4 pb-5",
          isCompact && "pt-4",
          isCarousel && "px-4 pb-4 pt-4",
          !isCompact && !isCarousel && "pt-5 sm:px-5 sm:pb-6",
        )}
      >
        <p className="coach-meta text-[#00bcd4]/80">{coach.role}</p>
        <h3
          className={cn(
            "font-display mt-2 uppercase tracking-wide text-[#f4f5f5] transition-transform duration-300 group-hover:translate-x-0.5",
            isCompact && "text-xl",
            isCarousel && "text-xl",
            !isCompact && !isCarousel && "text-2xl sm:text-[1.65rem]",
          )}
        >
          {coach.name}
        </h3>
        <p
          className={cn(
            "mt-3 max-w-[28ch] text-sm leading-relaxed text-[#92999f]",
            isCarousel && "mt-2 line-clamp-2 text-[13px]",
          )}
        >
          {coach.positioning}
        </p>
        <span
          className={cn(
            "mt-5 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#92999f] uppercase transition-all duration-300 group-hover:gap-3 group-hover:text-[#00bcd4]",
            isCarousel && "mt-3",
          )}
        >
          View profile
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
}
