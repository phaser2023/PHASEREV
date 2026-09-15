"use client";

import { LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { useMemberAccess } from "@/hooks/use-member-access";
import { usePathname } from "next/navigation";

interface RevTopNavProps {
  greeting: string;
  memberName: string;
}

function sectionLabel(pathname: string): string {
  if (pathname.startsWith("/rev/workouts")) return "Workouts";
  if (pathname.startsWith("/rev/overview")) return "Home";
  return "App";
}

export function RevTopNav({ memberName }: RevTopNavProps) {
  const { signOut } = useMemberAccess();
  const pathname = usePathname();
  const section = sectionLabel(pathname);
  const initial = memberName.charAt(0).toUpperCase();

  return (
    <header className="rev-shell-top sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
      <div className="min-w-0">
        <h1 className="truncate text-base font-semibold tracking-tight text-[var(--rev-text)] sm:text-lg">
          {section}
        </h1>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <ThemeToggle className="!h-9 !w-9 !rounded-full !border-[var(--rev-border)] !bg-[var(--rev-surface)] !text-[var(--rev-muted)] hover:!bg-[var(--rev-surface-soft)] hover:!text-[var(--rev-text)] sm:!h-10 sm:!w-10" />

        <button
          type="button"
          onClick={signOut}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--rev-border)] bg-[var(--rev-surface)] text-[var(--rev-muted)] transition-colors hover:bg-[var(--rev-surface-soft)] hover:text-[var(--rev-text)] sm:h-10 sm:w-auto sm:gap-2 sm:px-3"
          aria-label="Sign out"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden text-sm font-medium sm:inline">Sign out</span>
        </button>

        <div
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--rev-accent)] text-sm font-semibold text-white sm:h-10 sm:w-10"
          aria-label={memberName}
          title={memberName}
        >
          {initial}
        </div>
      </div>
    </header>
  );
}
