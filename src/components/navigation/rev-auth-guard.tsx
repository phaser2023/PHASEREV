"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSessionStore } from "@/stores/session-store";
import { useUserDataStore } from "@/stores/user-data-store";
import { PageSkeleton } from "@/components/skeletons/page-skeleton";

interface RevAuthGuardProps {
  children: ReactNode;
}

export function RevAuthGuard({ children }: RevAuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useSessionStore((state) => state.user);
  const isAuthenticated = useSessionStore((state) => state.isAuthenticated);
  const ensureProfile = useUserDataStore((state) => state.ensureProfile);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const finish = () => setReady(true);

    if (useSessionStore.persist.hasHydrated()) {
      finish();
      return;
    }

    const unsub = useSessionStore.persist.onFinishHydration(finish);
    return unsub;
  }, []);

  useEffect(() => {
    if (!ready) return;

    if (!isAuthenticated || !user) {
      router.replace(`/login?returnUrl=${encodeURIComponent(pathname)}`);
      return;
    }

    ensureProfile(user.id);
  }, [ready, isAuthenticated, user, router, pathname, ensureProfile]);

  if (!ready || !isAuthenticated || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg-primary p-6">
        <PageSkeleton />
      </div>
    );
  }

  return children;
}
