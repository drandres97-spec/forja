"use client";

import { useState } from "react";
import { UserProvider, useUser } from "@/lib/user-context";
import Onboarding from "@/components/Onboarding";
import BottomNav from "@/components/BottomNav";
import SideDrawer from "@/components/SideDrawer";
import BackupBanner from "@/components/BackupBanner";
import { IconMenu } from "@/components/icons";

function Shell({ children }: { children: React.ReactNode }) {
  const { userId, loading } = useUser();
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <div className="animate-pulse text-2xl font-black text-lime">FORJA</div>
      </div>
    );
  }

  if (!userId) return <Onboarding />;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur">
        <button onClick={() => setDrawerOpen(true)} className="p-1 text-foreground" aria-label="Abrir menú">
          <IconMenu className="h-6 w-6" />
        </button>
        <span className="text-lg font-black tracking-tight text-lime">FORJA</span>
      </header>

      <BackupBanner />

      <main className="mx-auto w-full max-w-md flex-1 pb-24">{children}</main>

      <BottomNav />
      <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <UserProvider>
      <Shell>{children}</Shell>
    </UserProvider>
  );
}
