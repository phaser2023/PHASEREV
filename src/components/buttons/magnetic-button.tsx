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
    primary: "bg-[#8DFF4D] text-[#050505] hover:shadow-[0_0_40px_rgba(141,255,77,0.35)]",
    secondary: "border border-white/15 bg-white/[0.04] text-[#F6F6F6] backdrop-blur-sm hover:bg-white/[0.08]",
    ghost: "text-[#9CA3AF] hover:text-[#F6F6F6]",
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
    <m.div style={{ x: offset.x, y: offset.y }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
      <Link
        ref={ref}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={() => setOffset({ x: 0, y: 0 })}
        className={cn(
          "inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-medium transition-all duration-300",
          styles[variant],
          className,
        )}
      >
        {label}
      </Link>
    </m.div>
  );
}
