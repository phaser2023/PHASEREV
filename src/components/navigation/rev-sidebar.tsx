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

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-white/5 bg-bg-secondary",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex h-16 items-center gap-2 border-b border-white/5 px-4">
        <div className="h-8 w-8 shrink-0 rounded-lg bg-gradient-to-br from-accent-green to-accent-primary-light" />
        {!collapsed && (
          <span className="font-heading text-lg font-semibold">{siteName}</span>
        )}
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon] ?? LayoutDashboard;
          const active = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-accent-green/10 text-accent-green"
                  : "text-text-secondary hover:bg-white/5 hover:text-text-primary",
                item.disabled && "pointer-events-none opacity-40",
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
