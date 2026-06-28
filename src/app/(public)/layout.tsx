import type { ReactNode } from "react";
import { PublicShell } from "@/components/navigation/public-shell";
import {
  publicNavItems,
  footerLinks,
  siteMeta,
} from "@/constants/navigation";

interface PublicLayoutProps {
  children: ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <PublicShell
      siteName={siteMeta.name}
      tagline={siteMeta.description}
      brandTagline={siteMeta.tagline}
      navItems={publicNavItems}
      footerLinks={footerLinks}
    >
      {children}
    </PublicShell>
  );
}
