import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProgressCard {
  id: string;
  label: string;
  value: string;
  unit: string;
  change: string;
  trend: "up" | "down";
  color: "green" | "cyan";
}

interface ProgressCardsSectionProps {
  cards: readonly ProgressCard[];
}

export function ProgressCardsSection({ cards }: ProgressCardsSectionProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.id}
          className="rounded-3xl border border-[var(--rev-border)] bg-[var(--rev-surface)] p-4 shadow-[var(--rev-shadow)] sm:p-5"
        >
          <p className="text-sm font-medium text-[var(--rev-muted)]">{card.label}</p>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight text-[var(--rev-text)]">
              {card.value}
            </span>
            <span className="text-sm text-[var(--rev-muted)]">{card.unit}</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-xs font-medium">
            {card.trend === "up" ? (
              <TrendingUp className="h-3.5 w-3.5 text-[var(--rev-accent)]" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5 text-[var(--rev-muted)]" />
            )}
            <span
              className={cn(
                card.trend === "up" ? "text-[var(--rev-accent-strong)]" : "text-[var(--rev-muted)]",
              )}
            >
              {card.change} vs last week
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
