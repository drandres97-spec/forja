"use client";

import Link from "next/link";
import { IconGear, IconX } from "@/components/icons";
import { useUser } from "@/lib/user-context";

export default function SideDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { profile } = useUser();

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/60 transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed left-0 top-0 z-50 h-dvh w-72 max-w-[80vw] border-r border-border bg-surface transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div>
            <div className="text-2xl font-black text-lime">FORJA</div>
            {profile && <div className="text-sm text-muted">{profile.name}</div>}
          </div>
          <button onClick={onClose} className="p-2 text-muted" aria-label="Cerrar menú">
            <IconX className="h-5 w-5" />
          </button>
        </div>

        <nav className="px-3">
          <Link
            href="/ajustes"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-base hover:bg-surface-2 active:bg-surface-2"
          >
            <IconGear className="h-5 w-5 text-lime" />
            Ajustes
          </Link>
        </nav>

        <div className="absolute bottom-6 left-0 w-full px-5 text-center text-xs text-muted">
          FORJA · coach personal
        </div>
      </aside>
    </>
  );
}
