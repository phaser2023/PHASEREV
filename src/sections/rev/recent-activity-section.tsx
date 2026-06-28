import { GlassCard } from "@/components/cards/glass-card";

interface Activity {
  id: string;
  type: string;
  title: string;
  time: string;
  pillar: string;
}

interface RecentActivitySectionProps {
  activities: readonly Activity[];
}

export function RecentActivitySection({ activities }: RecentActivitySectionProps) {
  return (
    <GlassCard>
      <h3 className="font-semibold">Recent Activity</h3>
      <div className="mt-4 space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0"
          >
            <div>
              <p className="text-sm font-medium">{activity.title}</p>
              <p className="text-xs text-text-secondary">{activity.time}</p>
            </div>
            <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-text-secondary">
              {activity.pillar}
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
