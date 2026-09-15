"use client";

import { usePhysicalTrainingStore } from "@/stores/physical-training-store";
import type { TrackerTab } from "@/types/physical-training";

const tabs: { id: TrackerTab; label: string }[] = [
  { id: "workouts", label: "Today" },
  { id: "exercises", label: "Library" },
  { id: "progress", label: "Progress" },
];

export function TrackerNav() {
  const activeTab = usePhysicalTrainingStore((s) => s.activeTab);
  const setActiveTab = usePhysicalTrainingStore((s) => s.setActiveTab);
  const isActive = usePhysicalTrainingStore((s) => s.isActive);

  const current =
    activeTab === "routines"
      ? "exercises"
      : activeTab === "body" || activeTab === "insights"
        ? "progress"
        : activeTab;

  return (
    <nav className="phys-tracker-nav sticky top-16 z-20" aria-label="Workout sections">
      <div className="phys-container flex justify-center py-3">
        <div className="phys-tracker-capsule">
          {tabs.map((tab) => {
            const locked = isActive && tab.id !== "workouts";
            const selected = current === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`phys-tab shrink-0 ${selected ? "phys-tab-active" : ""}`}
                onClick={() => !locked && setActiveTab(tab.id)}
                disabled={locked}
                aria-current={selected ? "page" : undefined}
                title={locked ? "Finish your workout first" : undefined}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
