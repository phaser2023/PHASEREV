"use client";

import { Check, X } from "lucide-react";
import { m } from "framer-motion";
import { cn } from "@/lib/utils";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader } from "@/components/motion";
import { fadeInUpSubtle, viewport } from "@/animations";

interface ComparisonRow {
  feature: string;
  essential: boolean | string;
  performance: boolean | string;
  elite: boolean | string;
}

interface FeatureComparisonSectionProps {
  title: string;
  rows: readonly ComparisonRow[];
  tiers: readonly string[];
}

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-sm text-text-primary">{value}</span>;
  }
  return value ? (
    <Check className="mx-auto h-4 w-4 text-accent-green" />
  ) : (
    <X className="mx-auto h-4 w-4 text-text-muted/40" />
  );
}

export function FeatureComparisonSection({
  title,
  rows,
  tiers,
}: FeatureComparisonSectionProps) {
  return (
    <Section>
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="Compare"
          title={title}
          subtitle="See what's included at each membership level."
          align="center"
          className="mx-auto text-center"
        />
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.01]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                  <th className="px-5 py-4 text-xs font-medium text-text-muted">Feature</th>
                  {tiers.map((tier) => (
                    <th
                      key={tier}
                      className={cn(
                        "px-5 py-4 text-center text-xs font-medium",
                        tier === "Performance"
                          ? "bg-accent-champagne-muted text-text-primary"
                          : "text-text-muted",
                      )}
                    >
                      {tier}
                      {tier === "Performance" && (
                        <span className="mt-1 block text-[10px] font-normal text-accent-champagne">
                          Popular
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <m.tr
                    key={row.feature}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewport}
                    variants={fadeInUpSubtle}
                    transition={{ delay: index * 0.03 }}
                    className="border-b border-white/[0.06] last:border-0 hover:bg-white/[0.015]"
                  >
                    <td className="px-5 py-4 text-sm text-text-secondary">{row.feature}</td>
                    <td className="px-5 py-4 text-center">
                      <CellValue value={row.essential} />
                    </td>
                    <td className="bg-accent-champagne-muted px-5 py-4 text-center">
                      <CellValue value={row.performance} />
                    </td>
                    <td className="px-5 py-4 text-center">
                      <CellValue value={row.elite} />
                    </td>
                  </m.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </Section>
  );
}
