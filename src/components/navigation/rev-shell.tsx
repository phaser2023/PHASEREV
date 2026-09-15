"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Dumbbell } from "lucide-react";
import { RevSidebar } from "./rev-sidebar";
import { RevTopNav } from "./rev-top-nav";
import { RevAuthGuard } from "./rev-auth-guard";
import { useRouteChangeCleanup, useScrollRestoration } from "@/hooks";
import { useMemberAccess } from "@/hooks/use-member-access";
import { cn } from "@/lib/utils";
import "@/app/rev-app.css";

interface RevShellProps {
  children: ReactNode;
  siteName: string;
  navItems: readonly {
    label: string;
    href: string;
    icon: string;
    disabled?: boolean;
  }[];
  greeting: string;
}

const mobileLinks = [
  { label: "Home", href: "/rev/overview", icon: LayoutDashboard },
  { label: "Workouts", href: "/rev/workouts", icon: Dumbbell },
] as const;

export function RevShell({ children, siteName, navItems, greeting }: RevShellProps) {
  useScrollRestoration();
  useRouteChangeCleanup();
  const { user } = useMemberAccess();
  const pathname = usePathname();
  const memberName = user?.displayName.split(" ")[0] ?? "Member";

  return (
    <RevAuthGuard>
      <div data-layout="rev" className="rev-shell flex min-h-screen">
        <RevSidebar siteName={siteName} navItems={navItems} />

        <div className="flex min-w-0 flex-1 flex-col">
          <RevTopNav greeting={greeting} memberName={memberName} />
          <main className="flex-1 pb-24 md:pb-0">{children}</main>
        </div>

        <nav
          className="rev-shell-mobile-nav fixed inset-x-0 bottom-0 z-40 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-lg items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)]">
            {mobileLinks.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 px-2 py-2 text-sm font-medium transition-colors",
                    active ? "text-[var(--rev-accent)]" : "text-[var(--rev-muted)]",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </RevAuthGuard>
  );
}
