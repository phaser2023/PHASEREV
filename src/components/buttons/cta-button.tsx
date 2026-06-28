import Link from "next/link";
import { cn } from "@/lib/utils";

interface CTAButtonProps {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "sm";
  className?: string;
}

export function CTAButton({
  label,
  href,
  variant = "primary",
  size = "default",
  className,
}: CTAButtonProps) {
  const styles = {
    primary:
      "bg-accent-green text-bg-primary hover:bg-[#9eff5f] active:bg-[#7ae63d]",
    secondary:
      "border border-white/[0.12] bg-transparent text-text-primary hover:bg-white/[0.04]",
    ghost: "text-text-secondary hover:text-text-primary",
  };

  const sizes = {
    default: "h-11 px-6 text-sm",
    sm: "h-9 px-4 text-sm",
  };

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200",
        "hover:scale-[1.02] active:scale-[0.98]",
        styles[variant],
        sizes[size],
        className,
      )}
    >
      {label}
    </Link>
  );
}
