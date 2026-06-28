"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { CTAButton } from "@/components/buttons/cta-button";

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  siteName: string;
  brandTagline?: string;
  navItems: readonly NavItem[];
}

const PILLAR_HREFS = new Set([
  "/physical-performance",
  "/athletic-performance",
  "/rev-nutrition",
  "/mental-wellness",
]);

function NavLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate?: () => void;
}) {
  const active = pathname === item.href;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={cn(
        "relative z-10 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200",
        active ? "text-text-primary" : "text-text-secondary hover:text-text-primary",
      )}
    >
      {active && (
        <m.span
          layoutId="nav-pill"
          className="absolute inset-0 rounded-full bg-white/[0.07] ring-1 ring-white/[0.06]"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
      <span className="relative">{item.label}</span>
    </Link>
  );
}

function NavDivider() {
  return <span className="mx-0.5 hidden h-3.5 w-px bg-white/[0.1] lg:block" aria-hidden />;
}

export function Navbar({ siteName, brandTagline, navItems }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [brandFirst, ...brandRest] = siteName.split(" ");
  const brandSecond = brandRest.join(" ");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const ecosystem = navItems.filter((item) => item.href === "/ecosystem");
  const pillars = navItems.filter((item) => PILLAR_HREFS.has(item.href));
  const platform = navItems.filter(
    (item) => item.href === "/coaches" || item.href === "/pricing",
  );

  return (
    <header className="fixed top-0 z-50 w-full px-3 pt-2 sm:px-5 lg:px-8">
      <div
        className={cn(
          "mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-5",
          scrolled
            ? "rounded-xl border border-white/[0.06] bg-bg-primary/92 shadow-[0_4px_24px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            : "rounded-2xl border border-white/[0.08] bg-bg-primary/75 shadow-[0_8px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl",
        )}
      >
        {/* Brand */}
        <Link href="/" className="group min-w-0 leading-none">
          <span className="block truncate text-[15px] font-semibold tracking-tight text-text-primary">
            {brandFirst}{" "}
            {brandSecond && (
              <span className="bg-gradient-to-r from-accent-green to-[#b8ff80] bg-clip-text text-transparent">
                {brandSecond}
              </span>
            )}
          </span>
          {brandTagline && (
            <span className="mt-0.5 hidden text-[10px] font-medium tracking-[0.12em] text-text-muted uppercase xl:block">
              {brandTagline}
            </span>
          )}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center lg:flex">
          <div className="flex items-center rounded-full border border-white/[0.06] bg-white/[0.02] p-1">
            {ecosystem.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
            <NavDivider />
            {pillars.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
            <NavDivider />
            {platform.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
          </div>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/login"
            className="rounded-full px-3 py-2 text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            Sign in
          </Link>
          <CTAButton label="Enter Rev" href="/rev/overview" size="sm" />
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-text-secondary transition-colors hover:text-text-primary lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-white/[0.08] bg-bg-primary/95 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:hidden"
          >
            <nav className="p-3">
              <p className="px-3 py-2 text-[10px] font-medium tracking-[0.14em] text-text-muted uppercase">
                Ecosystem
              </p>
              {ecosystem.map((item) => (
                <MobileNavLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  onNavigate={() => setOpen(false)}
                />
              ))}

              <p className="mt-2 px-3 py-2 text-[10px] font-medium tracking-[0.14em] text-text-muted uppercase">
                Pillars
              </p>
              {pillars.map((item) => (
                <MobileNavLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  onNavigate={() => setOpen(false)}
                />
              ))}

              <p className="mt-2 px-3 py-2 text-[10px] font-medium tracking-[0.14em] text-text-muted uppercase">
                Membership
              </p>
              {platform.map((item) => (
                <MobileNavLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  onNavigate={() => setOpen(false)}
                />
              ))}

              <div className="mt-3 space-y-2 border-t border-white/[0.06] pt-3">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm text-text-secondary hover:bg-white/[0.03] hover:text-text-primary"
                >
                  Sign in
                </Link>
                <CTAButton label="Enter Rev" href="/rev/overview" className="w-full" />
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileNavLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const active = pathname === item.href;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={cn(
        "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors",
        active
          ? "bg-accent-green/10 text-text-primary ring-1 ring-accent-green/20"
          : "text-text-secondary hover:bg-white/[0.03] hover:text-text-primary",
      )}
    >
      {item.label}
      {active && <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />}
    </Link>
  );
}
