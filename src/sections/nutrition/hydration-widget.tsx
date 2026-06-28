"use client";

import { Droplets } from "lucide-react";
import { GlassCard } from "@/components/cards/glass-card";
import { ProgressFill } from "@/components/motion/progress-fill";

interface HydrationWidgetProps {
  current: number;
  target: number;
  unit: string;
}

export function HydrationWidget({ current, target, unit }: HydrationWidgetProps) {
  const pct = Math.min((current / target) * 100, 100);

  return (
    <GlassCard hover={false} className="flex h-full min-h-[280px] flex-col">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03]">
          <Droplets className="h-4 w-4 text-text-muted" />
        </div>
        <div>
          <h3 className="text-sm font-semibold">Hydration</h3>
          <p className="text-xs text-text-muted">Daily intake</p>
        </div>
      </div>

      <div className="mt-auto pt-10">
        <p className="font-mono text-4xl font-semibold tracking-tight">
          {current}
          <span className="text-lg font-normal text-text-muted">{unit}</span>
        </p>
        <p className="mt-1 text-sm text-text-secondary">
          of {target}
          {unit} target
        </p>
        <div className="mt-6">
          <div className="mb-2 flex justify-between font-mono text-xs text-text-muted">
            <span>Progress</span>
            <span>{Math.round(pct)}%</span>
          </div>
          <ProgressFill percent={pct} className="h-2" />
        </div>
      </div>
    </GlassCard>
  );
}
