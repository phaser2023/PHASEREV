"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { CTAButton } from "@/components/buttons/cta-button";
import { useMemberAccess } from "@/hooks/use-member-access";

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
        "relative z-10 rounded-full px-2.5 py-1.5 text-[13px] font-medium tracking-tight transition-colors duration-200 xl:px-3",
        active ? "text-text-primary" : "text-text-secondary/90 hover:text-text-primary",
      )}
    >
      {active && (
        <m.span
          layoutId="nav-pill"
          className="absolute inset-0 rounded-full bg-white/[0.08]"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
      <span className="relative">{item.label}</span>
    </Link>
  );
}

export function Navbar({ siteName, brandTagline, navItems }: NavbarProps) {
  const pathname = usePathname();
  const { isMember, signOut } = useMemberAccess();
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
    <header className="fixed top-0 z-50 w-full px-3 pt-3 sm:px-5 lg:px-8">
      <div
        className={cn(
          "mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-3 transition-all duration-500 sm:px-4",
          scrolled
            ? "rounded-2xl border border-white/[0.08] bg-bg-primary/85 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl"
            : "rounded-2xl border border-transparent bg-transparent",
        )}
      >
        {/* Brand */}
        <Link href="/" className="group min-w-0 shrink-0 leading-none">
          <span className="block truncate text-[15px] font-semibold tracking-tight text-text-primary sm:text-base">
            {brandFirst}{" "}
            {brandSecond && (
              <span className="text-accent-primary">{brandSecond}</span>
            )}
          </span>
          {brandTagline && (
            <span className="mt-1 hidden text-[9px] font-medium tracking-[0.18em] text-text-muted/80 uppercase xl:block">
              {brandTagline}
            </span>
          )}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden min-w-0 flex-1 justify-center lg:flex">
          <div
            className={cn(
              "flex items-center gap-0.5 rounded-full p-1 transition-colors duration-500",
              scrolled
                ? "border border-white/[0.06] bg-white/[0.03]"
                : "border border-white/[0.07] bg-black/25 backdrop-blur-md",
            )}
          >
            {ecosystem.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
            <span className="mx-0.5 h-3 w-px bg-white/[0.08]" aria-hidden />
            {pillars.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
            <span className="mx-0.5 h-3 w-px bg-white/[0.08]" aria-hidden />
            {platform.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
          </div>
        </nav>

        {/* Actions */}
        <div className="hidden shrink-0 items-center gap-1.5 lg:flex">
          {isMember ? (
            <>
              <button
                type="button"
                onClick={signOut}
                className="rounded-full px-3 py-2 text-[13px] font-medium text-text-muted transition-colors hover:text-text-primary"
              >
                Sign out
              </button>
              <CTAButton label="Open Rev" href="/rev/overview" size="sm" />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-3.5 py-2 text-[13px] font-medium text-text-secondary/90 transition-colors hover:text-text-primary"
              >
                Sign in
              </Link>
              <CTAButton
                label="Enter Rev"
                href={`/login?returnUrl=${encodeURIComponent("/rev/overview")}`}
                size="sm"
              />
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full text-text-secondary transition-colors hover:text-text-primary lg:hidden",
            scrolled
              ? "border border-white/[0.08] bg-white/[0.03]"
              : "border border-white/[0.1] bg-black/30 backdrop-blur-md",
          )}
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
                {isMember ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        signOut();
                      }}
                      className="block w-full rounded-xl px-3 py-2.5 text-left text-sm text-text-muted hover:bg-white/[0.03] hover:text-text-primary"
                    >
                      Sign out
                    </button>
                    <CTAButton label="Open Rev" href="/rev/overview" className="w-full" />
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-sm text-text-secondary hover:bg-white/[0.03] hover:text-text-primary"
                    >
                      Sign in
                    </Link>
                    <CTAButton
                      label="Enter Rev"
                      href={`/login?returnUrl=${encodeURIComponent("/rev/overview")}`}
                      className="w-full"
                    />
                  </>
                )}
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
          ? "bg-accent-primary/10 text-text-primary ring-1 ring-accent-primary/20"
          : "text-text-secondary hover:bg-white/[0.03] hover:text-text-primary",
      )}
    >
      {item.label}
      {active && <span className="h-1.5 w-1.5 rounded-full bg-accent-primary" />}
    </Link>
  );
}
