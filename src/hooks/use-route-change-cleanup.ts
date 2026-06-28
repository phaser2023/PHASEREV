"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useUIStore } from "@/stores";

export function useRouteChangeCleanup() {
  const pathname = usePathname();
  const setMobileNavOpen = useUIStore((s) => s.setMobileNavOpen);
  const setSearchQuery = useUIStore((s) => s.setSearchQuery);

  useEffect(() => {
    setMobileNavOpen(false);
    setSearchQuery("");
  }, [pathname, setMobileNavOpen, setSearchQuery]);
}
