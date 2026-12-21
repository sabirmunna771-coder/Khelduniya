"use client";

import { useEffect, useState } from "react";
import { AUTH_CHANGE_EVENT, currentUser, type AuthUser } from "@/lib/auth";

/**
 * Current signed-in user. `undefined` while the first client read is pending
 * (avoids flashing a sign-in prompt at signed-in users), then user or null.
 */
export function useAuthUser(): AuthUser | null | undefined {
  const [user, setUser] = useState<AuthUser | null | undefined>(undefined);

  useEffect(() => {
    const sync = () => setUser(currentUser());
    sync();
    window.addEventListener(AUTH_CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return user;
}

/** Only allow same-site redirect targets from ?next=. */
export function safeNext(next: string | null, fallback = "/profile"): string {
  if (!next) return fallback;
  if (!next.startsWith("/") || next.startsWith("//")) return fallback;
  return next;
}
