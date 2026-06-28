import { TrendingUp, TrendingDown } from "lucide-react";
import { GlassCard } from "@/components/cards/glass-card";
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
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <GlassCard key={card.id} glow={card.color === "green" ? "green" : "cyan"}>
          <p className="text-sm text-text-secondary">{card.label}</p>
          <div className="mt-2 flex items-baseline gap-1">
            <span
              className={cn(
                "font-mono text-3xl font-bold",
                card.color === "green" ? "text-accent-green" : "text-accent-cyan",
              )}
            >
              {card.value}
            </span>
            <span className="text-sm text-text-secondary">{card.unit}</span>
          </div>
          <div className="mt-3 flex items-center gap-1 text-xs">
            {card.trend === "up" ? (
              <TrendingUp className="h-3.5 w-3.5 text-accent-green" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5 text-accent-cyan" />
            )}
            <span className="text-text-secondary">{card.change}</span>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
