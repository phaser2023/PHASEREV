"use client";

import { useRouter } from "next/navigation";
import { useSessionStore } from "@/stores/session-store";
import { useUserDataStore } from "@/stores/user-data-store";

export function useMemberAccess() {
  const router = useRouter();
  const user = useSessionStore((state) => state.user);
  const isAuthenticated = useSessionStore((state) => state.isAuthenticated);
  const clearSession = useSessionStore((state) => state.clearSession);

  const isMember = isAuthenticated && user !== null;
  const firstName = user?.displayName.split(" ")[0] ?? null;

  const signOut = () => {
    clearSession();
    router.push("/");
  };

  return { isMember, user, firstName, signOut };
}

export function useUserProfile() {
  const user = useSessionStore((state) => state.user);
  const getProfile = useUserDataStore((state) => state.getProfile);

  if (!user) return null;

  return getProfile(user.id);
}
