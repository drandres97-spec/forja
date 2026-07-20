"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconChart, IconDumbbell, IconTrophy, IconUtensils } from "@/components/icons";

const TABS = [
  { href: "/entreno", label: "Entreno", icon: IconDumbbell },
  { href: "/progreso", label: "Progreso", icon: IconChart },
  { href: "/comida", label: "Comida", icon: IconUtensils },
  { href: "/logros", label: "Logros", icon: IconTrophy },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-md">
        {TABS.map((tab) => {
          const active = pathname?.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex flex-1 flex-col items-center gap-1 py-2.5"
            >
              <Icon className={`h-6 w-6 ${active ? "text-lime" : "text-muted"}`} />
              <span className={`text-[11px] font-medium ${active ? "text-lime" : "text-muted"}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
