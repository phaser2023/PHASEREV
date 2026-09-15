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
    <div className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-5 shadow-[var(--rev-shadow)] sm:p-6">
      <div className="divide-y divide-[var(--rev-border)]">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[var(--rev-text)]">{activity.title}</p>
              <p className="mt-0.5 text-xs text-[var(--rev-muted)]">{activity.time}</p>
            </div>
            <span className="shrink-0 rounded-full bg-[var(--rev-surface-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--rev-muted)]">
              {activity.pillar}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
