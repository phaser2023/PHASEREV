"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";
import type { Coach } from "@/constants/coaches";

interface CoachProfileModalProps {
  coach: Coach | null;
  onClose: () => void;
}

export function CoachProfileModal({ coach, onClose }: CoachProfileModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!coach) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [coach, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {coach && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${coach.name} profile`}
        >
          <button
            type="button"
            aria-label="Close profile"
            className="absolute inset-0 bg-[#050607]/88 backdrop-blur-md"
            onClick={onClose}
          />

          <m.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-[1080px] flex-col overflow-hidden rounded-lg bg-[#080a0c] ring-1 ring-white/10 sm:max-h-[88vh] sm:flex-row"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 bg-[#0c1012]/90 text-[#92999f] transition-colors hover:text-[#f4f5f5]"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[3/4] w-full shrink-0 sm:w-[42%] sm:aspect-auto sm:min-h-[520px]">
              <Image
                src={coach.portrait}
                alt={coach.name}
                fill
                sizes="(max-width: 640px) 100vw, 420px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080a0c] via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#080a0c]" />
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto px-5 py-8 sm:px-8 sm:py-10">
              <p className="coach-meta text-[#00bcd4]">{coach.role}</p>
              <h2 className="font-display mt-3 text-4xl uppercase leading-[0.95] text-[#f4f5f5] sm:text-5xl">
                {coach.name}
              </h2>
              <p className="mt-4 font-display text-lg uppercase text-[#f4f5f5]/85 sm:text-xl">
                {coach.positioning}
              </p>

              <p className="mt-6 text-sm leading-relaxed text-[#92999f] sm:text-[15px]">{coach.bio}</p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="coach-meta">Expertise</p>
                <ul className="mt-4 space-y-2">
                  {coach.focus.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-[#f4f5f5]"
                    >
                      <span className="h-px w-4 bg-[#00bcd4]/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="coach-meta">Approach</p>
                <p className="mt-3 text-sm leading-relaxed text-[#92999f]">{coach.approach}</p>
              </div>

              <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <p className="coach-meta">Credentials</p>
                  <ul className="mt-3 space-y-1.5">
                    {coach.credentials.map((cred) => (
                      <li key={cred} className="text-sm text-[#92999f]">
                        {cred}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="coach-meta">Availability</p>
                  <p className="mt-3 text-sm text-[#92999f]">{coach.availability}</p>
                  <p className="coach-meta mt-6">Experience</p>
                  <p className="mt-3 text-sm text-[#92999f]">{coach.experience}</p>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-10">
                <Link href="/pricing" className="coach-btn coach-btn-primary">
                  Book a session
                  <span aria-hidden>→</span>
                </Link>
                <button type="button" onClick={onClose} className="coach-btn coach-btn-secondary">
                  Close
                </button>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
