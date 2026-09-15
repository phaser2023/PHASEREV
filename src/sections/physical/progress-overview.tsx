"use client";

import { useState } from "react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  mockConsistency,
  mockTrainingMetrics,
  mockVolumeSeries,
} from "@/constants/physical-data";
import type { VolumeRange } from "@/types/physical-training";
import { PersonalRecords } from "./personal-records";

const ranges: VolumeRange[] = ["7D", "30D", "90D"];

export function ProgressOverview() {
  const [range, setRange] = useState<VolumeRange>("30D");
  const volumeData = mockVolumeSeries[range];
  const primary = mockTrainingMetrics.find((m) => m.id === "volume");
  const secondary = mockTrainingMetrics.filter((m) =>
    ["workouts", "sets", "time"].includes(m.id),
  );

  return (
    <div className="space-y-6 pb-4">
      <section className="phys-section-gap-tight" aria-labelledby="progress-overview-heading">
        <div className="phys-container">
          <h3
            className="text-base font-semibold text-[var(--rev-text)]"
            id="progress-overview-heading"
          >
            Strength & volume
          </h3>
          <p className="mt-1 text-sm text-[var(--rev-muted)]">How much you’ve lifted recently</p>

          <div className="mt-4 phys-panel overflow-hidden">
            <div className="border-b border-[var(--phys-border)] px-4 py-4 sm:px-5">
              <p className="phys-meta mb-1">Total volume</p>
              <p className="phys-stat-value tabular-nums">
                {primary?.value}
                {primary?.unit ? ` ${primary.unit}` : ""}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-px bg-[var(--phys-border)]">
              {secondary.map((m) => (
                <div key={m.id} className="bg-[var(--phys-bg-panel)] px-3 py-3.5 sm:px-4">
                  <p className="phys-meta mb-1">{m.label}</p>
                  <p className="text-base font-bold tabular-nums tracking-tight text-[var(--rev-text)]">
                    {m.value}
                    {m.unit ? ` ${m.unit}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="phys-section-gap-tight pt-0">
        <div className="phys-container">
          <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-[var(--rev-text)]">Volume trend</p>
            <div className="flex flex-wrap gap-1">
              {ranges.map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`phys-btn ${range === r ? "phys-btn-primary" : "phys-btn-ghost"}`}
                  onClick={() => setRange(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div className="phys-panel px-2 py-4 sm:px-4 sm:py-5">
            <div className="h-[200px] w-full min-w-0 sm:h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={volumeData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#92999f", fontSize: 10 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    width={40}
                    tick={{ fill: "#92999f", fontSize: 10 }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "var(--rev-surface)",
                      border: "1px solid var(--rev-border)",
                      borderRadius: 12,
                      fontSize: 12,
                      color: "var(--rev-text)",
                    }}
                    formatter={(value: number) => [`${value.toLocaleString()} kg`, "Volume"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#00a9c7"
                    strokeWidth={2}
                    dot={{ r: 3, fill: "#00a9c7", strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section className="phys-section-gap-tight pt-0">
        <div className="phys-container">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="mb-0.5 text-sm font-semibold text-[var(--rev-text)]">Consistency</p>
              <p className="text-sm text-[var(--rev-muted)]">{mockConsistency.monthLabel}</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-[var(--rev-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[var(--rev-surface-soft)]" /> Rest
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-[rgba(0,169,199,0.45)]" /> Trained
              </span>
            </div>
          </div>
          <div className="phys-panel px-4 py-4 sm:px-5">
            <div className="mb-5 grid grid-cols-3 gap-3">
              <div>
                <p className="text-xs font-medium text-[var(--rev-muted)]">Streak</p>
                <p className="mt-1 text-lg font-bold tabular-nums text-[var(--rev-text)]">
                  {mockConsistency.currentStreak}
                  <span className="ml-1 text-xs font-medium text-[var(--rev-muted)]">days</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--rev-muted)]">Best</p>
                <p className="mt-1 text-lg font-bold tabular-nums text-[var(--rev-text)]">
                  {mockConsistency.bestStreak}
                  <span className="ml-1 text-xs font-medium text-[var(--rev-muted)]">days</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--rev-muted)]">This month</p>
                <p className="mt-1 text-lg font-bold tabular-nums text-[var(--rev-text)]">
                  {mockConsistency.workoutsThisMonth}
                </p>
              </div>
            </div>

            <div className="phys-heatmap mb-1">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <div key={`${d}-${i}`} className="phys-heatmap-weekday">
                  {d}
                </div>
              ))}
            </div>
            <div className="phys-heatmap">
              {Array.from({ length: mockConsistency.heatmap[0]?.weekday ?? 0 }).map((_, i) => (
                <div key={`pad-${i}`} className="phys-heatmap-cell" data-empty="true" />
              ))}
              {mockConsistency.heatmap.map((cell) => (
                <div
                  key={cell.date}
                  className="phys-heatmap-cell"
                  data-level={cell.level}
                  title={`${cell.date}${cell.level ? " · trained" : " · rest"}`}
                >
                  {cell.dayOfMonth}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PersonalRecords />
    </div>
  );
}
