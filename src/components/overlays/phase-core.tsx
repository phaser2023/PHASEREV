"use client";

export function PhaseCore() {
  const rings = [
    { size: 220, opacity: 0.12, duration: 48 },
    { size: 170, opacity: 0.18, duration: 36, reverse: true },
    { size: 120, opacity: 0.24, duration: 28 },
    { size: 72, opacity: 0.35, duration: 20, reverse: true },
  ];

  return (
    <div className="relative flex h-[min(360px,55vw)] w-[min(360px,55vw)] items-center justify-center">
      {rings.map((ring, i) => (
        <div
          key={i}
          className="absolute rounded-full border border-white/[0.08]"
          style={{
            width: ring.size,
            height: ring.size,
            opacity: ring.opacity,
            animation: `${ring.reverse ? "ring-spin-reverse" : "ring-spin"} ${ring.duration}s linear infinite`,
          }}
        />
      ))}
      <div className="relative z-10 h-3 w-3 rounded-full bg-accent-green" />
      <div className="absolute h-16 w-16 rounded-full bg-accent-green/[0.06] blur-2xl" />
    </div>
  );
}
