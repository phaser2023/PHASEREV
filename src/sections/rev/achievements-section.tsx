import { Brain, Flame, Target, Trophy } from "lucide-react";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

const iconMap = {
  trophy: Trophy,
  flame: Flame,
  target: Target,
  brain: Brain,
};

interface AchievementsSectionProps {
  achievements: readonly Achievement[];
}

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  return (
    <div className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-5 shadow-[var(--rev-shadow)] sm:p-6">
      <div className="space-y-3">
        {achievements.map((a) => {
          const Icon = iconMap[a.icon as keyof typeof iconMap] ?? Trophy;
          return (
            <div
              key={a.id}
              className={`flex items-start gap-3 rounded-2xl border p-3 ${
                a.unlocked
                  ? "border-[var(--rev-border)] bg-[var(--rev-surface-soft)]"
                  : "border-dashed border-[var(--rev-border)] opacity-55"
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                  a.unlocked
                    ? "bg-[var(--rev-accent-soft)] text-[var(--rev-accent)]"
                    : "bg-[var(--rev-surface-soft)] text-[var(--rev-muted)]"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-[var(--rev-text)]">{a.title}</p>
                  <span className="rounded-full bg-[var(--rev-surface)] px-2 py-0.5 text-[10px] font-semibold text-[var(--rev-muted)]">
                    {a.unlocked ? "Unlocked" : "Locked"}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--rev-muted)]">
                  {a.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
