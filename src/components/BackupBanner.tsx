"use client";

import { useEffect, useState } from "react";
import { apiGet, downloadBackup } from "@/lib/api-client";
import { IconDownload, IconX } from "@/components/icons";
import { useUser } from "@/lib/user-context";

interface BackupStatus {
  shouldSuggest: boolean;
  sessionsSinceBackup: number;
}

export default function BackupBanner() {
  const { userId, refreshProfile } = useUser();
  const [status, setStatus] = useState<BackupStatus | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!userId) return;
    apiGet<BackupStatus>("/api/backup-status").then(setStatus).catch(() => {});
  }, [userId]);

  if (!status?.shouldSuggest || dismissed) return null;

  async function handleDownload() {
    setDownloading(true);
    try {
      await downloadBackup();
      await refreshProfile();
      setStatus(null);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="mx-4 mt-3 flex items-center gap-3 rounded-xl border border-lime/30 bg-lime/10 px-4 py-3">
      <IconDownload className="h-5 w-5 shrink-0 text-lime" />
      <p className="flex-1 text-sm">
        Hace tiempo que no descargas un respaldo. Guarda tu historial por si acaso.
      </p>
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="shrink-0 rounded-lg bg-lime px-3 py-1.5 text-sm font-semibold text-background disabled:opacity-60"
      >
        {downloading ? "…" : "Descargar"}
      </button>
      <button onClick={() => setDismissed(true)} className="shrink-0 p-1 text-muted" aria-label="Cerrar">
        <IconX className="h-4 w-4" />
      </button>
    </div>
  );
}
