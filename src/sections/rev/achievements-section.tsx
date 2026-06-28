import { GlassCard } from "@/components/cards/glass-card";
import { Trophy, Flame, Target, Brain } from "lucide-react";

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
    <GlassCard>
      <h3 className="font-semibold">Achievements</h3>
      <div className="mt-4 space-y-3">
        {achievements.map((a) => {
          const Icon = iconMap[a.icon as keyof typeof iconMap] ?? Trophy;
          return (
            <div
              key={a.id}
              className={`flex items-center gap-3 rounded-lg border p-3 ${
                a.unlocked
                  ? "border-accent-green/20 bg-accent-green/5"
                  : "border-white/5 opacity-50"
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  a.unlocked ? "bg-accent-green/10" : "bg-white/5"
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${a.unlocked ? "text-accent-green" : "text-text-secondary"}`}
                />
              </div>
              <div>
                <p className="text-sm font-medium">{a.title}</p>
                <p className="text-xs text-text-secondary">{a.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
