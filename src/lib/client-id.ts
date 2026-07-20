import { CLIENT_USER_STORAGE_KEY } from "@/lib/constants";

export function getClientUserId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(CLIENT_USER_STORAGE_KEY);
}

export function setClientUserId(id: string) {
  window.localStorage.setItem(CLIENT_USER_STORAGE_KEY, id);
}

export function clearClientUserId() {
  window.localStorage.removeItem(CLIENT_USER_STORAGE_KEY);
}
