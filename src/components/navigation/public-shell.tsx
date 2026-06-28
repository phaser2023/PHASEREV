"use client";

import type { ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { PagePreloader } from "@/components/overlays/page-preloader";
import { PageTransition } from "@/components/motion";
import { useKeyboardShortcuts, useRouteChangeCleanup, useScrollRestoration } from "@/hooks";

interface PublicShellProps {
  children: ReactNode;
  siteName: string;
  tagline: string;
  brandTagline?: string;
  navItems: readonly { label: string; href: string }[];
  footerLinks: {
    pillars: readonly { label: string; href: string }[];
    platform: readonly { label: string; href: string }[];
    legal: readonly { label: string; href: string }[];
  };
}

export function PublicShell({
  children,
  siteName,
  tagline,
  brandTagline,
  navItems,
  footerLinks,
}: PublicShellProps) {
  useScrollRestoration();
  useRouteChangeCleanup();
  useKeyboardShortcuts();

  return (
    <div data-layout="public" className="flex min-h-screen flex-col">
      <PagePreloader />
      <Navbar siteName={siteName} brandTagline={brandTagline} navItems={navItems} />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer
        siteName={siteName}
        tagline={tagline}
        pillars={footerLinks.pillars}
        platform={footerLinks.platform}
        legal={footerLinks.legal}
      />
    </div>
  );
}
