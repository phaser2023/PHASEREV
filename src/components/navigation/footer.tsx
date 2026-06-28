"use client";

import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  siteName: string;
  tagline: string;
  pillars: readonly FooterLink[];
  platform: readonly FooterLink[];
  legal: readonly FooterLink[];
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly FooterLink[];
}) {
  return (
    <StaggerItem>
      <h4 className="text-xs font-medium tracking-wide text-text-muted uppercase">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-text-secondary transition-colors duration-200 hover:text-text-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </StaggerItem>
  );
}

function FooterWatermark({ siteName }: { siteName: string }) {
  const [brandFirst, ...brandRest] = siteName.split(" ");
  const brandSecond = brandRest.join(" ");

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center select-none"
    >
      <p
        className="font-heading whitespace-nowrap text-[clamp(5rem,22vw,18rem)] font-black leading-[0.85] tracking-[-0.04em] translate-y-[25%] bg-gradient-to-t from-white/[0.09] via-white/[0.06] to-white/[0.02] bg-clip-text text-transparent [text-shadow:0_0_100px_rgba(141,255,77,0.06)] blur-[0.4px]"
      >
        {brandFirst}
        {brandSecond && (
          <>
            {" "}
            <span className="text-accent-green/20 [text-shadow:0_0_100px_rgba(141,255,77,0.15)]">
              {brandSecond}
            </span>
          </>
        )}
      </p>
    </div>
  );
}

export function Footer({
  siteName,
  tagline,
  pillars,
  platform,
  legal,
}: FooterProps) {
  const [brandFirst, ...brandRest] = siteName.split(" ");
  const brandSecond = brandRest.join(" ");

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-bg-secondary">
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <StaggerItem className="sm:col-span-2 lg:col-span-1">
            <span className="text-[15px] font-semibold">
              {brandFirst}{" "}
              {brandSecond && (
                <span className="text-accent-green">{brandSecond}</span>
              )}
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-secondary">
              {tagline}
            </p>
          </StaggerItem>

          <FooterColumn title="Pillars" links={pillars} />
          <FooterColumn title="Explore" links={platform} />
          <FooterColumn title="Legal" links={legal} />
        </Stagger>

        <Reveal
          delay={0.15}
          className="relative mt-12 border-t border-white/[0.06] pt-8 pb-[clamp(4rem,11vw,8rem)] text-center"
        >
          <p className="relative z-10 text-xs text-text-muted">
            © {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
        </Reveal>
      </div>

      <FooterWatermark siteName={siteName} />
    </footer>
  );
}
