"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/lib/user-context";
import { apiPatch, downloadBackup } from "@/lib/api-client";
import { clearClientUserId } from "@/lib/client-id";
import { IconDownload } from "@/components/icons";

export default function AjustesPage() {
  const { profile, refreshProfile } = useUser();
  const router = useRouter();

  const [name, setName] = useState("");
  const [goalWeight, setGoalWeight] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setGoalWeight(profile.goalWeight?.toString() ?? "");
    }
  }, [profile]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await apiPatch("/api/users/me", {
        name: name.trim(),
        goalWeight: goalWeight ? Number(goalWeight) : null,
      });
      await refreshProfile();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  }

  async function handleDownload() {
    setDownloading(true);
    try {
      await downloadBackup();
      await refreshProfile();
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2500);
    } finally {
      setDownloading(false);
    }
  }

  function handleSwitchProfile() {
    if (
      !confirm(
        "Esto cerrará tu perfil en este celular para que otra persona pueda crear el suyo. Tus datos actuales quedan guardados, pero no podrás volver a este perfil desde aquí a menos que hagas un respaldo. ¿Continuar?"
      )
    ) {
      return;
    }
    clearClientUserId();
    router.push("/entreno");
    router.refresh();
  }

  return (
    <div className="px-4 py-5">
      <h1 className="mb-5 text-2xl font-black">Ajustes</h1>

      <form onSubmit={handleSave} className="space-y-4 rounded-2xl border border-border bg-surface p-4">
        <h2 className="text-sm font-bold text-muted">Perfil</h2>
        <div>
          <label className="mb-1.5 block text-sm text-muted">Nombre</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-muted">Meta de peso (kg)</label>
          <input
            type="number"
            inputMode="decimal"
            step="0.1"
            value={goalWeight}
            onChange={(e) => setGoalWeight(e.target.value)}
            placeholder="Sin definir"
            className="w-full rounded-xl px-4 py-2.5 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-xl bg-lime py-2.5 text-sm font-bold text-background disabled:opacity-60"
        >
          {saved ? "Guardado ✓" : saving ? "Guardando…" : "Guardar cambios"}
        </button>
      </form>

      <div className="mt-4 rounded-2xl border border-border bg-surface p-4">
        <h2 className="mb-2 text-sm font-bold text-muted">Respaldo de tus datos</h2>
        <p className="mb-3 text-xs text-muted">
          Descarga un archivo con todo tu historial (sesiones, pesajes, récords y logros). Guárdalo donde
          prefieras: no depende de ningún servicio externo.
        </p>
        {profile?.lastBackupAt && (
          <p className="mb-3 text-xs text-muted">
            Último respaldo:{" "}
            {new Date(profile.lastBackupAt).toLocaleDateString("es", { day: "2-digit", month: "short", year: "numeric" })}
          </p>
        )}
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-lime/40 py-2.5 text-sm font-bold text-lime active:bg-lime/10 disabled:opacity-60"
        >
          <IconDownload className="h-4 w-4" />
          {downloaded ? "Descargado ✓" : downloading ? "Preparando…" : "Descargar respaldo ahora"}
        </button>
      </div>

      <div className="mt-4 rounded-2xl border border-border bg-surface p-4">
        <h2 className="mb-2 text-sm font-bold text-muted">Este dispositivo</h2>
        <p className="mb-3 text-xs text-muted">
          FORJA guarda tu progreso en este celular sin necesidad de correo ni contraseña. Si otra persona va a
          usar la app aquí, puede crear su propio perfil.
        </p>
        <button
          onClick={handleSwitchProfile}
          className="w-full rounded-xl border border-border py-2.5 text-sm font-medium text-muted active:bg-surface-2"
        >
          Cambiar de perfil en este celular
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-muted">FORJA · rutina fija, coach personal</p>
    </div>
  );
}
