"use client";

import { useEffect, useState } from "react";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { animationDurations, animationEasings } from "@/constants/theme";
import { siteMeta } from "@/constants/navigation";

/** Long enough to read the wordmark — not a fixed stall after the app is ready */
const MIN_DISPLAY_MS = 650;
const MAX_DISPLAY_MS = 2800;

/** DOM ready + paint. Avoid window "load" — hero/placeholder videos delay it heavily */
function waitForReady(): Promise<void> {
  return new Promise((resolve) => {
    const done = () => requestAnimationFrame(() => requestAnimationFrame(() => resolve()));

    if (document.readyState !== "loading") {
      done();
      return;
    }

    document.addEventListener("DOMContentLoaded", done, { once: true });
  });
}

export function PagePreloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    const startedAt = performance.now();

    document.body.style.overflow = "hidden";

    const progressTimer = window.setInterval(() => {
      setProgress((prev) => (prev >= 94 ? prev : prev + 10 + Math.random() * 12));
    }, 70);

    const maxTimer = window.setTimeout(() => {
      if (!cancelled) dismiss();
    }, MAX_DISPLAY_MS);

    async function dismiss() {
      window.clearInterval(progressTimer);
      setProgress(100);

      const elapsed = performance.now() - startedAt;
      const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);
      if (wait > 0) await new Promise((r) => window.setTimeout(r, wait));

      if (!cancelled) setVisible(false);
    }

    waitForReady().then(dismiss);

    return () => {
      cancelled = true;
      window.clearInterval(progressTimer);
      window.clearTimeout(maxTimer);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!visible) document.body.style.overflow = "";
  }, [visible]);

  const entrance = {
    duration: reduced ? 0 : animationDurations.base,
    ease: animationEasings.entrance,
  };

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <m.div
          key="phase-rev-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: animationEasings.entrance }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-bg-primary"
          aria-live="polite"
          aria-busy="true"
          aria-label="Loading Phase Rev"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(8, 95, 112,0.07),transparent_58%)]" />

          <m.div
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: animationEasings.entrance }}
            className="relative flex flex-col items-center px-6"
          >
            <div className="flex items-baseline gap-[0.35em]">
              <m.span
                initial={{ opacity: 0, y: reduced ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...entrance, delay: reduced ? 0 : 0.03 }}
                className="font-heading text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl"
              >
                Phase
              </m.span>
              <m.span
                initial={{ opacity: 0, y: reduced ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...entrance, delay: reduced ? 0 : 0.1 }}
                className="font-heading bg-gradient-to-r from-accent-green to-accent-primary-light bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl"
              >
                Rev
              </m.span>
            </div>

            <m.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25, delay: reduced ? 0 : 0.16 }}
              className="mt-3 text-[10px] font-medium tracking-[0.18em] text-text-muted uppercase"
            >
              {siteMeta.tagline}
            </m.p>

            <m.div
              initial={{ opacity: 0, scaleX: 0.6 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.28, delay: reduced ? 0 : 0.12, ease: animationEasings.entrance }}
              className="mt-8 h-px w-36 origin-center overflow-hidden rounded-full bg-white/[0.08] sm:w-44"
            >
              <m.div
                className="h-full rounded-full bg-accent-green will-change-[width]"
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              />
            </m.div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
