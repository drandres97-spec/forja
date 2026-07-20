"use client";

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";
import { getClientUserId, setClientUserId } from "@/lib/client-id";
import { apiGet } from "@/lib/api-client";

export interface UserProfile {
  id: string;
  name: string;
  goalWeight: number | null;
  currentWeight: number | null;
  sessionCount: number;
  lastBackupAt: string | null;
  lastBackupSessionCount: number;
}

interface UserContextValue {
  userId: string | null;
  profile: UserProfile | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  completeOnboarding: (id: string) => Promise<void>;
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    const id = getClientUserId();
    if (!id) {
      setUserId(null);
      setProfile(null);
      setLoading(false);
      return;
    }
    setUserId(id);
    try {
      const data = await apiGet<UserProfile>("/api/users/me");
      setProfile(data);
    } catch {
      setUserId(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const completeOnboarding = useCallback(
    async (id: string) => {
      setClientUserId(id);
      setLoading(true);
      await refreshProfile();
    },
    [refreshProfile]
  );

  return (
    <UserContext.Provider value={{ userId, profile, loading, refreshProfile, completeOnboarding }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
