import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "default" | "none";
  glow?: "green" | "cyan" | "champagne" | "none";
}

export function GlassCard({
  children,
  className,
  hover = true,
  padding = "default",
  glow = "none",
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "surface",
        padding === "default" && "p-6",
        hover &&
          "transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.12] hover:bg-white/[0.04] hover:shadow-[0_8px_30px_rgba(0,0,0,0.25)]",
        glow === "green" && "border-accent-green/20",
        glow === "cyan" && "border-white/[0.14]",
        glow === "champagne" &&
          "border-accent-champagne/25 shadow-[0_0_40px_rgba(196,162,101,0.06)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
