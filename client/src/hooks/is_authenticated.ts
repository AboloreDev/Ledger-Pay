import { useMemo, useSyncExternalStore } from "react";
import type { UserResponse } from "../state/types/UserTypes";

const AUTH_EVENT = "auth-change";

export function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback); // other tabs
  window.addEventListener(AUTH_EVENT, callback); // this tab
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AUTH_EVENT, callback);
  };
}

export function useAuth() {
  const token = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("accessToken"),
    () => null,
  );
  const rawUser = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem("user"),
    () => null,
  );

  const user = useMemo<UserResponse | null>(() => {
    if (!rawUser) return null;
    try {
      return JSON.parse(rawUser) as UserResponse;
    } catch {
      return null;
    }
  }, [rawUser]);

  return { isAuthenticated: !!token, user };
}