"use client";

import Link from "next/link";
import {
  achievements,
  recentActivity,
  workoutSummary,
} from "@/constants/dashboard";
import { mockWeeklyOverview } from "@/constants/physical-data";
import { revRoutes } from "@/constants/routes";
import { useMemberAccess, useUserProfile } from "@/hooks/use-member-access";
import {
  ArrowRight,
  Calendar,
  Droplets,
  Dumbbell,
  Flame,
  Target,
} from "lucide-react";
import "@/app/rev-app.css";

function MacroBar({
  label,
  current,
  target,
  unit = "",
}: {
  label: string;
  current: number;
  target: number;
  unit?: string;
}) {
  const pct = Math.min(100, Math.round((current / target) * 100));
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-[var(--rev-text)]">{label}</span>
        <span className="tabular-nums text-[var(--rev-muted)]">
          {current}
          {unit} / {target}
          {unit}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[var(--rev-surface-soft)]">
        <div
          className="h-full rounded-full bg-[var(--rev-accent)]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function RevOverviewContent() {
  const profile = useUserProfile();
  const { firstName } = useMemberAccess();

  if (!profile) return null;

  const { nutrition, dashboard } = profile;
  const name = firstName ?? "there";
  const caloriePct = Math.round(
    (nutrition.calories.current / nutrition.calories.target) * 100,
  );
  const weekPct = Math.min(
    100,
    Math.round((workoutSummary.weeklyCompleted / workoutSummary.weeklyTarget) * 100),
  );
  const unlocked = achievements.filter((a) => a.unlocked).slice(0, 3);

  return (
    <div className="rev-app mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Desktop-friendly header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--rev-accent)]">Home</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-[var(--rev-text)]">
            Good to see you, {name}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--rev-muted)] sm:text-base">
            Your training hub for today — start a session, check fuel, then review what’s next.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--rev-accent-soft)] px-3 py-1.5 text-sm font-semibold text-[var(--rev-accent-strong)]">
            <Flame className="h-3.5 w-3.5" />
            {dashboard.streak}-day streak
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--rev-surface)] px-3 py-1.5 text-sm font-medium text-[var(--rev-muted)] shadow-[var(--rev-shadow)] ring-1 ring-[var(--rev-border)]">
            <Target className="h-3.5 w-3.5" />
            Week {workoutSummary.weeklyCompleted}/{workoutSummary.weeklyTarget}
          </span>
        </div>
      </header>

      {/* Primary training row */}
      <section className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-6 shadow-[var(--rev-shadow)] lg:col-span-3">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm font-medium text-[var(--rev-muted)]">
                <Dumbbell className="h-4 w-4 text-[var(--rev-accent)]" />
                Today’s focus
              </div>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--rev-text)] sm:text-[1.75rem]">
                {workoutSummary.nextSession}
              </h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[var(--rev-muted)]">
                <Calendar className="h-3.5 w-3.5" />
                {workoutSummary.nextTime}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-[var(--rev-surface-soft)] px-4 py-3">
                  <p className="text-xs font-medium text-[var(--rev-muted)]">Last session</p>
                  <p className="mt-1 font-semibold text-[var(--rev-text)]">
                    {workoutSummary.lastWorkout}
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--rev-muted)]">
                    {workoutSummary.duration} · {workoutSummary.calories} kcal
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--rev-surface-soft)] px-4 py-3">
                  <p className="text-xs font-medium text-[var(--rev-muted)]">Weekly goal</p>
                  <p className="mt-1 font-semibold tabular-nums text-[var(--rev-text)]">
                    {workoutSummary.weeklyCompleted} of {workoutSummary.weeklyTarget} done
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--rev-surface)]">
                    <div
                      className="h-full rounded-full bg-[var(--rev-accent)]"
                      style={{ width: `${weekPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto">
              <Link
                href={revRoutes.workouts}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--rev-accent)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--rev-accent-strong)]"
              >
                Start workout
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={revRoutes.workouts}
                className="inline-flex items-center justify-center rounded-full border border-[var(--rev-border)] bg-[var(--rev-surface)] px-6 py-3 text-sm font-semibold text-[var(--rev-text)] transition-colors hover:bg-[var(--rev-surface-soft)]"
              >
                Open workouts
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-5 shadow-[var(--rev-shadow)] lg:col-span-2">
          <p className="text-sm font-semibold text-[var(--rev-text)]">This week</p>
          <p className="mt-1 text-sm text-[var(--rev-muted)]">Your training rhythm</p>
          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {mockWeeklyOverview.map((day) => {
              const done = day.status === "completed";
              const today = day.status === "today";
              return (
                <div key={day.day} className="text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--rev-muted)]">
                    {day.day.slice(0, 1)}
                  </p>
                  <div
                    className={`mx-auto mt-1.5 flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold ${
                      done
                        ? "bg-[var(--rev-accent)] text-white"
                        : today
                          ? "border-2 border-[var(--rev-accent)] text-[var(--rev-accent-strong)]"
                          : "bg-[var(--rev-surface-soft)] text-[var(--rev-muted)]"
                    }`}
                    title={day.workout ?? "Rest"}
                  >
                    {done ? "✓" : today ? "·" : day.status === "rest" ? "—" : ""}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5 space-y-2 border-t border-[var(--rev-border)] pt-4">
            {mockWeeklyOverview
              .filter((d) => d.workout)
              .slice(0, 4)
              .map((day) => (
                <div
                  key={`row-${day.day}`}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="font-medium text-[var(--rev-text)]">{day.workout}</span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      day.status === "completed"
                        ? "bg-[var(--rev-accent-soft)] text-[var(--rev-accent-strong)]"
                        : day.status === "today"
                          ? "bg-[var(--rev-surface-soft)] text-[var(--rev-text)]"
                          : "text-[var(--rev-muted)]"
                    }`}
                  >
                    {day.day}
                    {day.status === "completed"
                      ? " · Done"
                      : day.status === "today"
                        ? " · Today"
                        : ""}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Fuel + activity */}
      <section className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-6 shadow-[var(--rev-shadow)] lg:col-span-3">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-[var(--rev-text)]">Fuel today</h3>
              <p className="mt-0.5 text-sm text-[var(--rev-muted)]">
                Calories and macros at a glance
              </p>
            </div>
            <span className="rounded-full bg-[var(--rev-surface-soft)] px-3 py-1 text-xs font-medium text-[var(--rev-muted)]">
              {caloriePct}% of goal
            </span>
          </div>

          <div className="mb-6 flex items-baseline gap-2">
            <p className="text-3xl font-bold tabular-nums tracking-tight text-[var(--rev-text)]">
              {nutrition.calories.current}
            </p>
            <p className="text-base text-[var(--rev-muted)]">
              / {nutrition.calories.target} kcal
            </p>
          </div>

          <div className="space-y-4">
            <MacroBar
              label="Protein"
              current={nutrition.protein.current}
              target={nutrition.protein.target}
              unit="g"
            />
            <MacroBar
              label="Carbs"
              current={nutrition.carbs.current}
              target={nutrition.carbs.target}
              unit="g"
            />
            <MacroBar
              label="Fat"
              current={nutrition.fat.current}
              target={nutrition.fat.target}
              unit="g"
            />
          </div>

          <div className="mt-6 flex items-center justify-between rounded-2xl bg-[var(--rev-surface-soft)] px-4 py-3">
            <div className="flex items-center gap-2">
              <Droplets className="h-4 w-4 text-[var(--rev-accent)]" />
              <span className="text-sm font-medium text-[var(--rev-text)]">Water</span>
            </div>
            <span className="text-sm font-semibold tabular-nums text-[var(--rev-text)]">
              {nutrition.hydration.current}
              {nutrition.hydration.unit} / {nutrition.hydration.target}
              {nutrition.hydration.unit}
            </span>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-5 shadow-[var(--rev-shadow)]">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-semibold text-[var(--rev-text)]">Recent</h3>
              <Link
                href={revRoutes.workouts}
                className="text-sm font-semibold text-[var(--rev-accent)] hover:text-[var(--rev-accent-strong)]"
              >
                Workouts
              </Link>
            </div>
            <div className="divide-y divide-[var(--rev-border)]">
              {recentActivity.slice(0, 4).map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--rev-text)]">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[var(--rev-muted)]">{item.time}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[var(--rev-surface-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--rev-muted)]">
                    {item.pillar}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-5 shadow-[var(--rev-shadow)]">
            <h3 className="text-base font-semibold text-[var(--rev-text)]">Recent wins</h3>
            <div className="mt-3 space-y-2.5">
              {unlocked.map((a) => (
                <div
                  key={a.id}
                  className="rounded-2xl bg-[var(--rev-surface-soft)] px-3 py-2.5"
                >
                  <p className="text-sm font-semibold text-[var(--rev-text)]">{a.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--rev-muted)]">
                    {a.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
