"use client";

import { cn } from "@/lib/utils";
import { LoopingVideo } from "@/components/media/looping-video";

interface HeroVideoProps {
  className?: string;
}

export function HeroVideo({ className }: HeroVideoProps) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-black",
        className,
      )}
    >
      <LoopingVideo />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
    </div>
  );
}

export { HERO_VIDEO_SRC } from "@/components/media/looping-video";
