"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Dumbbell,
  Apple,
  Brain,
  TrendingUp,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Dumbbell,
  Apple,
  Brain,
  TrendingUp,
  Settings,
};

interface RevNavItem {
  label: string;
  href: string;
  icon: string;
  disabled?: boolean;
}

interface RevSidebarProps {
  siteName: string;
  navItems: readonly RevNavItem[];
  collapsed?: boolean;
}

export function RevSidebar({ siteName, navItems, collapsed }: RevSidebarProps) {
  const pathname = usePathname();
  const visibleItems = navItems.filter((item) => !item.disabled);

  return (
    <aside
      className={cn(
        "rev-shell-sidebar sticky top-0 z-40 hidden h-screen shrink-0 flex-col self-start md:flex",
        collapsed ? "w-[76px]" : "w-[220px]",
      )}
    >
      <div className="flex h-16 items-center gap-3 px-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--rev-accent)] text-sm font-bold text-white">
          P
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold tracking-tight text-[var(--rev-text)]">
              {siteName}
            </p>
            <p className="text-xs text-[var(--rev-muted)]">Training</p>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {visibleItems.map((item) => {
          const Icon = iconMap[item.icon] ?? LayoutDashboard;
          const active =
            item.href === "/rev/overview"
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-full px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-[var(--rev-accent-soft)] text-[var(--rev-accent-strong)]"
                  : "text-[var(--rev-muted)] hover:bg-[var(--rev-surface-soft)] hover:text-[var(--rev-text)]",
              )}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
