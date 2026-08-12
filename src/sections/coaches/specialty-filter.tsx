"use client";

import { cn } from "@/lib/utils";
import type { CoachFilter } from "@/constants/coaches-page";
import { coachFilters } from "@/constants/coaches-page";

interface SpecialtyFilterProps {
  active: CoachFilter;
  onChange: (filter: CoachFilter) => void;
}

export function SpecialtyFilter({ active, onChange }: SpecialtyFilterProps) {
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-3 border-b border-white/10 pb-4">
      {coachFilters.map((filter) => {
        const isActive = active === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onChange(filter.id)}
            className={cn(
              "relative pb-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-250",
              isActive ? "text-[#f4f5f5]" : "text-[#92999f] hover:text-[#f4f5f5]",
            )}
          >
            {filter.label}
            <span
              className={cn(
                "absolute inset-x-0 -bottom-px h-px origin-left bg-[#00bcd4] transition-transform duration-300",
                isActive ? "scale-x-100" : "scale-x-0",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
