"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { m } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export function MagneticButton({
  label,
  href,
  variant = "primary",
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const styles = {
    primary:
      "bg-accent-primary text-primary-foreground hover:bg-accent-primary-hover active:bg-accent-primary-active",
    secondary:
      "border border-white/[0.14] bg-white/[0.03] text-text-primary backdrop-blur-sm hover:border-white/[0.22] hover:bg-white/[0.06]",
    ghost: "text-text-secondary hover:text-text-primary",
  };

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - rect.left - rect.width / 2) * 0.15,
      y: (e.clientY - rect.top - rect.height / 2) * 0.15,
    });
  };

  return (
    <m.div
      style={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Link
        ref={ref}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={() => setOffset({ x: 0, y: 0 })}
        className={cn(
          "inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-medium tracking-tight transition-colors duration-200",
          styles[variant],
          className,
        )}
      >
        {label}
      </Link>
    </m.div>
  );
}
