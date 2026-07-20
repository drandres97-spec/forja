"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api-client";
import AchievementGrid, { AchievementItem } from "@/components/AchievementGrid";

interface ChallengeProgress {
  count: number;
  target: number;
}

export default function LogrosPage() {
  const [achievements, setAchievements] = useState<AchievementItem[]>([]);
  const [challenge, setChallenge] = useState<ChallengeProgress | null>(null);

  useEffect(() => {
    apiGet<{ achievements: AchievementItem[] }>("/api/achievements").then((res) =>
      setAchievements(res.achievements)
    );
    apiGet<ChallengeProgress>("/api/challenge").then(setChallenge);
  }, []);

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const challengePct = challenge ? Math.min(100, (challenge.count / challenge.target) * 100) : 0;

  return (
    <div className="px-4 py-5">
      <h1 className="mb-1 text-2xl font-black">Logros</h1>
      <p className="mb-4 text-sm text-muted">
        {unlockedCount} de {achievements.length} desbloqueados
      </p>

      {challenge && (
        <div className="mb-5 rounded-2xl border border-lime/30 bg-lime/5 p-4">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-bold">Reto del mes</span>
            <span className="text-sm font-bold text-lime">
              {challenge.count}/{challenge.target}
            </span>
          </div>
          <p className="mb-2 text-xs text-muted">Acumula {challenge.target} entrenos en el mes calendario.</p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-lime transition-all" style={{ width: `${challengePct}%` }} />
          </div>
        </div>
      )}

      <AchievementGrid achievements={achievements} />
    </div>
  );
}
