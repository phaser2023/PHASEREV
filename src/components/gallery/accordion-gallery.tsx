"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import gsap from "gsap";
import { m, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import "./accordion-gallery.css";

export interface AccordionGalleryItem {
  image: string;
  label: string;
  link?: string;
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  defaultIndex?: number;
  expandRatio?: number;
  trigger?: "hover" | "click";
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  grayscale?: boolean;
  showLabels?: boolean;
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  height?: number;
  gap?: number;
  radius?: number;
  orientation?: "horizontal" | "vertical";
  mediaAspectRatio?: number;
  objectFit?: "contain" | "cover";
  enableLightbox?: boolean;
  className?: string;
}

function FlyerLightbox({
  item,
  onClose,
}: {
  item: AccordionGalleryItem;
  onClose: () => void;
}) {
  useEffect(() => {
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
  }, [onClose]);

  return createPortal(
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.label} portfolio`}
    >
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
        onClick={onClose}
      />

      <m.figure
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 8 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[min(92vw,440px)]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -right-2 -top-2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white/80 backdrop-blur-sm transition-colors hover:text-white sm:-right-3 sm:-top-3"
          aria-label="Close preview"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="overflow-hidden rounded-2xl bg-black shadow-[0_32px_100px_rgba(0,0,0,0.65)] ring-1 ring-white/10">
          <div className="relative aspect-[2/3] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.label}
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        <figcaption className="mt-4 text-center">
          <p className="font-heading text-lg tracking-tight text-white sm:text-xl">
            {item.label}
          </p>
        </figcaption>
      </m.figure>
    </m.div>,
    document.body,
  );
}

export function AccordionGallery({
  items,
  defaultIndex = 0,
  accentColor = "#ffffff",
  overlayColor = "#060010",
  textColor = "#ffffff",
  height = 440,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = "horizontal",
  duration = 0.6,
  ease = "power3.out",
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = "hover",
  showLabels = true,
  grayscale = true,
  mediaAspectRatio = 2 / 3,
  objectFit = "contain",
  enableLightbox = false,
  className,
}: AccordionGalleryProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(Math.round(height * mediaAspectRatio));

  const vertical = orientation === "vertical";
  const count = items.length;
  const [active, setActive] = useState(
    Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0)),
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const applyLayout = useCallback(
    (animate: boolean) => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9);
      const grow = count > 1 ? (ratio * (count - 1)) / (1 - ratio) : 1;
      const mediaSize = mediaSizeRef.current;

      tlRef.current?.kill();
      const dur = animate && !prefersReduced ? duration : 0;
      const tl = gsap.timeline();

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === active;
        const media = mediaRefs.current[i];
        const bar = barRefs.current[i];
        const text = textRefs.current[i];

        const rot = isActive ? 0 : i < active ? tilt : -tilt;
        const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };

        tl.to(
          panel,
          { flexGrow: isActive ? grow : 1, ...rotProp, duration: dur, ease },
          0,
        );

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - i));
          const shift = drift * parallax * mediaSize * 0.06;
          const gray = grayscale ? (isActive ? 0 : 1) : 0;

          tl.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: vertical ? 0 : isActive ? 0 : shift,
              y: vertical ? (isActive ? 0 : shift) : 0,
              "--ag-gray": gray,
              "--ag-dim": isActive ? 0 : 0.35,
              duration: dur,
              ease,
            },
            0,
          );
        }

        if (showLabels && bar && text) {
          if (isActive) {
            tl.to(
              [bar, text],
              {
                opacity: 1,
                x: 0,
                duration: dur,
                ease,
                stagger: prefersReduced ? 0 : stagger,
              },
              0,
            );
          } else {
            tl.to(
              [bar, text],
              { opacity: 0, x: -14, duration: dur * 0.6, ease },
              0,
            );
          }
        }
      });

      tlRef.current = tl;
    },
    [
      active,
      count,
      expandRatio,
      duration,
      ease,
      vertical,
      tilt,
      parallax,
      grayscale,
      showLabels,
      stagger,
      prefersReduced,
    ],
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const measure = () => {
      const portraitMedia = Math.round(height * mediaAspectRatio);
      mediaSizeRef.current = portraitMedia;
      el.style.setProperty("--ag-media-size", `${portraitMedia}px`);
      applyLayout(!firstRunRef.current);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyLayout, gap, count, expandRatio, vertical, height, mediaAspectRatio]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    [],
  );

  const handleEnter = (i: number) => {
    if (trigger === "hover") setActive(i);
  };

  const handleClick = (i: number, e: React.MouseEvent) => {
    if (enableLightbox) {
      e.preventDefault();
      setActive(i);
      setLightboxIndex(i);
      return;
    }

    if (i !== active) {
      e.preventDefault();
      setActive(i);
    }
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (enableLightbox) {
        setActive(i);
        setLightboxIndex(i);
      }
      return;
    }

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i + 1) % count);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i - 1 + count) % count);
    }
  };

  if (count === 0) return null;

  const lightboxItem =
    lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <>
      <div
        ref={rootRef}
        className={cn(
          "accordion-gallery",
          vertical && "accordion-gallery--vertical",
          className,
        )}
        style={
          {
            "--ag-accent": accentColor,
            "--ag-overlay": overlayColor,
            "--ag-text": textColor,
            "--ag-gap": `${gap}px`,
            "--ag-radius": `${radius}px`,
            "--ag-object-fit": objectFit,
            height: vertical ? `${Math.round(height * 1.6)}px` : `${height}px`,
          } as React.CSSProperties
        }
        role="list"
        aria-label="Coach portfolio gallery"
      >
        {items.map((item, i) => {
          const isActive = i === active;
          const useLink = item.link && !enableLightbox;
          const Tag = useLink ? "a" : "button";

          return (
            <Tag
              key={`${item.label}-${i}`}
              ref={(el: HTMLAnchorElement | HTMLButtonElement | null) => {
                panelRefs.current[i] = el;
              }}
              type={useLink ? undefined : "button"}
              className={cn(
                "ag-panel",
                isActive && "ag-panel--active",
                !useLink && "border-0 bg-transparent p-0 text-left",
              )}
              style={{ borderRadius: `${radius}px` }}
              href={useLink ? item.link : undefined}
              onClick={(e) => handleClick(i, e)}
              onMouseEnter={() => handleEnter(i)}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              role="listitem"
              tabIndex={0}
              aria-current={isActive ? "true" : undefined}
              aria-label={
                enableLightbox
                  ? `${item.label} — click to enlarge`
                  : item.label
              }
            >
              <div className="ag-panel__frame">
                <div
                  ref={(el) => {
                    mediaRefs.current[i] = el;
                  }}
                  className="ag-panel__media"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.label} draggable={false} />
                </div>
                <div className="ag-panel__overlay" />
              </div>

              {showLabels && (
                <div className="ag-panel__label">
                  <div
                    ref={(el) => {
                      barRefs.current[i] = el;
                    }}
                    className="ag-panel__bar"
                  />
                  <div
                    ref={(el) => {
                      textRefs.current[i] = el;
                    }}
                    className="ag-panel__text"
                  >
                    {item.label}
                  </div>
                </div>
              )}
            </Tag>
          );
        })}
      </div>

      {mounted && (
        <AnimatePresence>
          {lightboxItem && (
            <FlyerLightbox
              key={lightboxItem.label}
              item={lightboxItem}
              onClose={() => setLightboxIndex(null)}
            />
          )}
        </AnimatePresence>
      )}
    </>
  );
}
