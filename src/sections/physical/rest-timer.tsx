"use client";

import { useEffect } from "react";
import {
  formatRestTime,
  usePhysicalTrainingStore,
} from "@/stores/physical-training-store";

export function RestTimer() {
  const restSecondsRemaining = usePhysicalTrainingStore((s) => s.restSecondsRemaining);
  const restTimerRunning = usePhysicalTrainingStore((s) => s.restTimerRunning);
  const tickRest = usePhysicalTrainingStore((s) => s.tickRest);
  const adjustRest = usePhysicalTrainingStore((s) => s.adjustRest);
  const toggleRestPause = usePhysicalTrainingStore((s) => s.toggleRestPause);
  const clearRestTimer = usePhysicalTrainingStore((s) => s.clearRestTimer);

  useEffect(() => {
    if (!restTimerRunning || restSecondsRemaining <= 0) return;
    const id = window.setInterval(tickRest, 1000);
    return () => window.clearInterval(id);
  }, [restTimerRunning, restSecondsRemaining, tickRest]);

  if (restSecondsRemaining <= 0) return null;

  return (
    <div className="phys-panel flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-left">
        <p className="text-sm font-medium text-[var(--rev-muted)]">Rest timer</p>
        <p className="mt-1 text-3xl font-bold tabular-nums text-[var(--phys-accent-bright)]">
          {formatRestTime(restSecondsRemaining)}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <button type="button" className="phys-btn phys-btn-ghost" onClick={() => adjustRest(-30)}>
          −30 sec
        </button>
        <button type="button" className="phys-btn phys-btn-ghost" onClick={() => adjustRest(30)}>
          +30 sec
        </button>
        <button type="button" className="phys-btn phys-btn-secondary" onClick={toggleRestPause}>
          {restTimerRunning ? "Pause" : "Resume"}
        </button>
        <button type="button" className="phys-btn phys-btn-primary" onClick={clearRestTimer}>
          Skip
        </button>
      </div>
    </div>
  );
}
