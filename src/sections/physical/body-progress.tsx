"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  mockBodyMeasurements,
  mockBodyWeightSeries,
  mockProgressPhotos,
} from "@/constants/physical-data";

export function BodyProgress() {
  const latest = mockBodyWeightSeries[mockBodyWeightSeries.length - 1];
  const first = mockBodyWeightSeries[0];
  const delta = latest && first ? Number((latest.weightKg - first.weightKg).toFixed(1)) : 0;

  return (
    <div className="space-y-6 pb-6">
      <section className="phys-container" aria-labelledby="body-heading">
        <h3 className="sr-only" id="body-heading">
          Body check-in
        </h3>

        <div className="phys-panel overflow-hidden">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--phys-border)] px-4 py-4 sm:px-5">
            <div>
              <p className="phys-meta mb-1">Weight</p>
              <p className="phys-stat-value tabular-nums">{latest?.weightKg} kg</p>
            </div>
            <p className="text-sm text-[var(--rev-muted)]">
              30 days{" "}
              <span className="font-semibold text-[var(--rev-accent-strong)]">
                {delta <= 0 ? `↓ ${Math.abs(delta)} kg` : `↑ ${delta} kg`}
              </span>
            </p>
          </div>
          <div className="h-[180px] px-2 py-3 sm:h-[200px] sm:px-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockBodyWeightSeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#92999f", fontSize: 9 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={36}
                  domain={["dataMin - 1", "dataMax + 1"]}
                  tick={{ fill: "#92999f", fontSize: 9 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--rev-surface)",
                    border: "1px solid var(--rev-border)",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                  formatter={(value: number) => [`${value} kg`, "Weight"]}
                />
                <Line
                  type="monotone"
                  dataKey="weightKg"
                  stroke="#00a9c7"
                  strokeWidth={2}
                  dot={{ r: 2, fill: "#00a9c7", strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="phys-container">
        <p className="mb-3 text-sm font-semibold text-[var(--rev-text)]">Measurements</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {mockBodyMeasurements.map((m) => (
            <div key={m.id} className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] px-4 py-3.5 shadow-[var(--rev-shadow)]">
              <p className="text-xs font-medium text-[var(--rev-muted)]">{m.label}</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-[var(--rev-text)]">{m.value}</p>
              {m.delta && (
                <p className="mt-1 text-xs font-medium text-[var(--rev-accent-strong)]">{m.delta}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="phys-container">
        <p className="mb-3 text-sm font-semibold text-[var(--rev-text)]">Photos</p>
        <div className="grid grid-cols-3 gap-3">
          {mockProgressPhotos.map((photo) => (
            <div
              key={photo.id}
              className="overflow-hidden rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] shadow-[var(--rev-shadow)]"
            >
              <div className="phys-exercise-thumb flex items-center justify-center">
                <span className="text-xs text-[var(--rev-muted)]">{photo.placeholderLabel}</span>
              </div>
              <div className="px-3 py-2.5">
                <p className="text-xs text-[var(--rev-muted)]">{photo.date}</p>
                <p className="text-sm font-medium capitalize text-[var(--rev-text)]">{photo.angle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
