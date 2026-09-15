"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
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
        "relative px-2 py-2 font-mono text-[13px] tracking-[0.12em] uppercase transition-colors duration-200 xl:px-2.5",
        active ? "text-[#f2f3f3]" : "text-[#8e979d] hover:text-[#f2f3f3]",
      )}
    >
      {active && (
        <span className="absolute inset-x-2 -bottom-px h-px bg-[#00bcd4]/90 xl:inset-x-2.5" />
      )}
      {item.label}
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
    <header
      className={cn(
        "fixed top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "h-14 border-white/10 bg-[#050607]/90 backdrop-blur-md"
          : "h-16 border-transparent bg-[#050607]/35 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-10">
        <Link href="/" className="group min-w-0 shrink-0 leading-none">
          <span
            className="block truncate text-base tracking-wide text-[#f2f3f3] uppercase sm:text-lg"
            style={{ fontFamily: "var(--font-display), var(--font-heading), system-ui, sans-serif" }}
          >
            {brandFirst}{" "}
            {brandSecond && <span className="text-[#00bcd4]">{brandSecond}</span>}
          </span>
          {brandTagline && (
            <span className="mt-1 hidden font-mono text-[9px] tracking-[0.18em] text-[#8e979d] uppercase xl:block">
              {brandTagline}
            </span>
          )}
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex">
          {ecosystem.map((item) => (
            <NavLink key={item.href} item={item} pathname={pathname} />
          ))}
          <span className="mx-1.5 h-3 w-px bg-white/10" aria-hidden />
          {pillars.map((item) => (
            <NavLink key={item.href} item={item} pathname={pathname} />
          ))}
          <span className="mx-1.5 h-3 w-px bg-white/10" aria-hidden />
          {platform.map((item) => (
            <NavLink key={item.href} item={item} pathname={pathname} />
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {isMember ? (
            <>
              <button
                type="button"
                onClick={signOut}
                className="px-2 py-2 font-mono text-[13px] tracking-[0.12em] text-[#8e979d] uppercase transition-colors hover:text-[#f2f3f3]"
              >
                Sign out
              </button>
              <Link
                href="/rev/overview"
                className="inline-flex items-center rounded-sm bg-[#00a8c6] px-3.5 py-2 font-mono text-[12px] tracking-[0.14em] text-[#041014] uppercase transition-colors hover:bg-[#00bcd4]"
              >
                Open Rev
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-2.5 py-2 font-mono text-[13px] tracking-[0.12em] text-[#8e979d] uppercase transition-colors hover:text-[#f2f3f3]"
              >
                Sign in
              </Link>
              <Link
                href={`/login?returnUrl=${encodeURIComponent("/rev/overview")}`}
                className="inline-flex items-center rounded-sm bg-[#00a8c6] px-3.5 py-2 font-mono text-[12px] tracking-[0.14em] text-[#041014] uppercase transition-colors hover:bg-[#00bcd4]"
              >
                Enter Rev
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center text-[#8e979d] transition-colors hover:text-[#f2f3f3] lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 bg-[#050607]/96 backdrop-blur-xl lg:hidden"
          >
            <nav className="mx-auto max-w-[1440px] p-4 px-5 sm:px-6">
              <p className="px-2 py-2 font-mono text-[10px] tracking-[0.14em] text-[#8e979d] uppercase">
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

              <p className="mt-2 px-2 py-2 font-mono text-[10px] tracking-[0.14em] text-[#8e979d] uppercase">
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

              <p className="mt-2 px-2 py-2 font-mono text-[10px] tracking-[0.14em] text-[#8e979d] uppercase">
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

              <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
                {isMember ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        signOut();
                      }}
                      className="block w-full px-2 py-2.5 text-left font-mono text-[13px] tracking-[0.12em] text-[#8e979d] uppercase hover:text-[#f2f3f3]"
                    >
                      Sign out
                    </button>
                    <Link
                      href="/rev/overview"
                      onClick={() => setOpen(false)}
                      className="inline-flex w-full items-center justify-center rounded-sm bg-[#00a8c6] px-3 py-2.5 font-mono text-[12px] tracking-[0.14em] text-[#041014] uppercase"
                    >
                      Open Rev
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setOpen(false)}
                      className="block px-2 py-2.5 font-mono text-[13px] tracking-[0.12em] text-[#8e979d] uppercase hover:text-[#f2f3f3]"
                    >
                      Sign in
                    </Link>
                    <Link
                      href={`/login?returnUrl=${encodeURIComponent("/rev/overview")}`}
                      onClick={() => setOpen(false)}
                      className="inline-flex w-full items-center justify-center rounded-sm bg-[#00a8c6] px-3 py-2.5 font-mono text-[12px] tracking-[0.14em] text-[#041014] uppercase"
                    >
                      Enter Rev
                    </Link>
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
        "flex items-center justify-between px-2 py-2.5 font-mono text-[13px] tracking-[0.1em] uppercase transition-colors",
        active ? "text-[#00bcd4]" : "text-[#8e979d] hover:text-[#f2f3f3]",
      )}
    >
      {item.label}
      {active && <span className="h-px w-4 bg-[#00bcd4]" />}
    </Link>
  );
}
