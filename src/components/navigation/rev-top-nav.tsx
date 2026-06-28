"use client";

import { Bell, Search } from "lucide-react";

interface RevTopNavProps {
  greeting: string;
  memberName: string;
}

export function RevTopNav({ greeting, memberName }: RevTopNavProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/5 bg-bg-primary/80 px-6 backdrop-blur-xl">
      <div>
        <p className="text-sm text-text-secondary">{greeting}</p>
        <h1 className="text-lg font-semibold">{memberName}</h1>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-text-secondary hover:bg-white/5"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-text-secondary hover:bg-white/5"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-green to-accent-cyan text-xs font-bold text-bg-primary">
          {memberName.charAt(0)}
        </div>
      </div>
    </header>
  );
}
