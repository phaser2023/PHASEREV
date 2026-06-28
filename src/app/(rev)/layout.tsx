import type { ReactNode } from "react";
import { RevShell } from "@/components/navigation/rev-shell";
import { revNavItems, siteMeta } from "@/constants/navigation";
import { dashboardOverview } from "@/constants/dashboard";

interface RevLayoutProps {
  children: ReactNode;
}

export default function RevLayout({ children }: RevLayoutProps) {
  return (
    <RevShell
      siteName={siteMeta.name}
      navItems={revNavItems}
      greeting={dashboardOverview.greeting}
      memberName={dashboardOverview.memberName}
    >
      {children}
    </RevShell>
  );
}
