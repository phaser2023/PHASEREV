"use client";

import { m } from "framer-motion";

interface AmbientBackgroundProps {
  variant?: "hero" | "section" | "dark";
  className?: string;
}

export function AmbientBackground({
  variant = "hero",
  className = "",
}: AmbientBackgroundProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute inset-0 noise opacity-60" />

      <m.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/4 -left-1/4 h-[600px] w-[600px] rounded-full bg-[#085F70]/[0.04] blur-[120px]"
      />
      <m.div
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -right-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-[#00E5FF]/[0.03] blur-[100px]"
      />

      {variant === "hero" && (
        <>
          <m.div
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-[#085F70]/[0.06] blur-[80px]"
          />
          {Array.from({ length: 24 }).map((_, i) => (
            <m.span
              key={i}
              className="absolute h-0.5 w-0.5 rounded-full bg-white/30"
              style={{
                left: `${(i * 17 + 5) % 100}%`,
                top: `${(i * 23 + 10) % 100}%`,
              }}
              animate={{ opacity: [0.1, 0.6, 0.1], y: [0, -20, 0] }}
              transition={{
                duration: 4 + (i % 5),
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </>
      )}

      {variant === "dark" && (
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/50 to-[#050505]" />
      )}
    </div>
  );
}
