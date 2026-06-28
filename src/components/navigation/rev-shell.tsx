"use client";

import type { ReactNode } from "react";
import { RevSidebar } from "./rev-sidebar";
import { RevTopNav } from "./rev-top-nav";
import { useRouteChangeCleanup, useScrollRestoration } from "@/hooks";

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
  memberName: string;
}

export function RevShell({
  children,
  siteName,
  navItems,
  greeting,
  memberName,
}: RevShellProps) {
  useScrollRestoration();
  useRouteChangeCleanup();

  return (
    <div data-layout="rev" className="flex min-h-screen bg-bg-primary">
      <RevSidebar siteName={siteName} navItems={navItems} />
      <div className="flex flex-1 flex-col">
        <RevTopNav greeting={greeting} memberName={memberName} />
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
