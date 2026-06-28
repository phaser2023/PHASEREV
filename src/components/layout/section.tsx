import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "muted" | "bordered";
}

export function Section({
  children,
  className,
  id,
  variant = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "section-padding",
        variant === "muted" && "bg-bg-secondary",
        variant === "bordered" && "border-y border-white/[0.06]",
        className,
      )}
    >
      {children}
    </section>
  );
}
