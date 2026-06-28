"use client";

import { cn } from "@/lib/utils";

export const HERO_VIDEO_SRC = "/herophaserev.mp4";

interface LoopingVideoProps {
  src?: string;
  className?: string;
}

export function LoopingVideo({ src = HERO_VIDEO_SRC, className }: LoopingVideoProps) {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className={cn("h-full w-full object-cover", className)}
      aria-hidden
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
