import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  showDivider?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
  showDivider = true,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-14 max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-medium tracking-[0.15em] text-text-muted uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
          {subtitle}
        </p>
      )}
      {showDivider && (
        <div
          className={cn(
            "mt-8 h-px w-12 bg-white/[0.08]",
            align === "center" && "mx-auto",
          )}
        />
      )}
    </div>
  );
}
