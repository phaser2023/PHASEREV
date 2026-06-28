import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface PortalFilterState {
  activePillar: string | null;
  dateRange: { from: Date | null; to: Date | null };
  setActivePillar: (pillar: string | null) => void;
  setDateRange: (range: { from: Date | null; to: Date | null }) => void;
  resetFilters: () => void;
}

export const usePortalFilterStore = create<PortalFilterState>()(
  devtools(
    (set) => ({
      activePillar: null,
      dateRange: { from: null, to: null },
      setActivePillar: (pillar) => set({ activePillar: pillar }),
      setDateRange: (range) => set({ dateRange: range }),
      resetFilters: () =>
        set({ activePillar: null, dateRange: { from: null, to: null } }),
    }),
    { name: "portal-filter-store" },
  ),
);
