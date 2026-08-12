"use client";

import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { useMemberAccess } from "@/hooks/use-member-access";

interface RevTopNavProps {
  greeting: string;
  memberName: string;
}

export function RevTopNav({ greeting, memberName }: RevTopNavProps) {
  const { signOut } = useMemberAccess();

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-bg-primary/80 px-6 backdrop-blur-xl">
      <div>
        <p className="text-sm text-text-secondary">{greeting}</p>
        <h1 className="text-lg font-semibold text-text-primary">{memberName}</h1>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <button
          type="button"
          onClick={signOut}
          className="hidden rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-muted hover:text-text-primary sm:inline-flex"
        >
          Sign out
        </button>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary hover:bg-muted"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary hover:bg-muted"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-green via-accent-primary-light to-accent-champagne text-xs font-bold text-primary-foreground">
          {memberName.charAt(0)}
        </div>
      </div>
    </header>
  );
}
