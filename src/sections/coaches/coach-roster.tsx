"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { coachPageCopy } from "@/constants/coaches-page";
import type { CoachFilter } from "@/constants/coaches-page";
import type { Coach } from "@/constants/coaches";
import { SpecialtyFilter } from "./specialty-filter";
import { CoachCard } from "./coach-card";
import { CoachProfileModal } from "./coach-profile-modal";

interface CoachRosterProps {
  coaches: readonly Coach[];
}

export function CoachRoster({ coaches }: CoachRosterProps) {
  const [filter, setFilter] = useState<CoachFilter>("all");
  const [selected, setSelected] = useState<Coach | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredCoaches = useMemo(() => {
    if (filter === "all") return [...coaches];
    return coaches.filter((c) => c.category === filter);
  }, [filter, coaches]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
  });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    emblaApi?.reInit();
    emblaApi?.scrollTo(0, true);
  }, [emblaApi, filter, filteredCoaches.length]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <>
      <section id="roster" className="scroll-mt-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="coach-eyebrow">{coachPageCopy.roster.eyebrow}</p>
              <h2 className="mt-4 max-w-2xl text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-[#f4f5f5]">
                {coachPageCopy.roster.title}
              </h2>
            </div>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-end">
              <SpecialtyFilter active={filter} onChange={setFilter} />

              {filteredCoaches.length > 1 && (
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#92999f]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredCoaches.length).padStart(2, "0")}
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={scrollPrev}
                      disabled={!canPrev}
                      aria-label="Previous coach"
                      className={cn(
                        "flex h-9 w-9 items-center justify-center border border-white/10 bg-[#0c1012] text-[#f4f5f5] transition-colors",
                        "hover:border-white/20 hover:text-[#00bcd4] disabled:pointer-events-none disabled:opacity-30",
                      )}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={scrollNext}
                      disabled={!canNext}
                      aria-label="Next coach"
                      className={cn(
                        "flex h-9 w-9 items-center justify-center border border-white/10 bg-[#0c1012] text-[#f4f5f5] transition-colors",
                        "hover:border-white/20 hover:text-[#00bcd4] disabled:pointer-events-none disabled:opacity-30",
                      )}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {filteredCoaches.length === 0 ? (
            <p className="mt-16 text-sm text-[#92999f]">
              No coaches in this specialty yet — explore another filter or view all.
            </p>
          ) : (
            <div className="coach-carousel-shell">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#050607] to-transparent sm:w-12"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#050607] to-transparent sm:w-12"
              />

              <div ref={emblaRef} className="coach-carousel-viewport">
                <div className="coach-carousel-track gap-4 sm:gap-5">
                  {filteredCoaches.map((coach) => (
                    <div
                      key={coach.id}
                      className="coach-carousel-slide min-w-0 flex-[0_0_72%] sm:flex-[0_0_40%] lg:flex-[0_0_27%] xl:flex-[0_0_23%]"
                    >
                      <CoachCard coach={coach} variant="carousel" onSelect={setSelected} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <CoachProfileModal coach={selected} onClose={() => setSelected(null)} />
    </>
  );
}
