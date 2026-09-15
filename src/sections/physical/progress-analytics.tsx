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
import { mockBenchProgress } from "@/constants/physical-data";

const metrics = ["1RM", "Volume", "Weight", "Reps"] as const;

export function ProgressAnalytics() {
  const [metric, setMetric] = useState<(typeof metrics)[number]>("Weight");
  const data = mockBenchProgress;

  return (
    <section className="phys-section-gap-tight" aria-labelledby="progress-heading">
      <div className="phys-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="phys-eyebrow mb-2" id="progress-heading">
              Progress
            </p>
            <h2 className="font-display text-2xl uppercase tracking-wide">Bench press</h2>
          </div>
          <div className="flex flex-wrap gap-1">
            {metrics.map((m) => (
              <button
                key={m}
                type="button"
                className={`phys-btn ${metric === m ? "phys-btn-primary" : "phys-btn-ghost"}`}
                onClick={() => setMetric(m)}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="phys-panel mt-6 px-2 py-4 sm:px-4 sm:py-6">
          <div className="h-[220px] w-full min-w-0 sm:h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#92999f", fontSize: 10, fontFamily: "var(--font-mono)" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  width={36}
                  tick={{ fill: "#92999f", fontSize: 10, fontFamily: "var(--font-mono)" }}
                  domain={["dataMin - 5", "dataMax + 5"]}
                />
                <Tooltip
                  contentStyle={{
                    background: "#0a0d0f",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 2,
                    fontSize: 11,
                    fontFamily: "var(--font-mono)",
                  }}
                  labelStyle={{ color: "#92999f" }}
                  formatter={(value: number) => [`${value} KG`, metric]}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#00bcd4"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#00bcd4", strokeWidth: 0 }}
                  activeDot={{ r: 4, fill: "#00bcd4" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
