"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export type UniversityNavItem = { key: string; label: string; href: string };

/** Destino activo: «inicio» en /universidad y la asignatura en cualquiera de sus páginas. */
export function activeUniversityItem(pathname: string | null | undefined, items: readonly UniversityNavItem[]): string | null {
  if (!pathname) return null;
  if (pathname === "/universidad") return "inicio";
  const found = items.find((item) => item.key !== "inicio" && (pathname === item.href || pathname.startsWith(`${item.href}/`)));
  return found?.key ?? null;
}

/** Menú en pastilla de illi university: mismo dibujo que el de School, con acento rojo. */
export function UniversityNav({ items }: { items: readonly UniversityNavItem[] }) {
  const active = activeUniversityItem(usePathname(), items);

  return (
    <nav
      className="flex items-center gap-0.5 justify-self-center rounded-full border border-border bg-white/70 p-1 shadow-[0_10px_30px_-22px_rgb(18_26_61/0.5)] backdrop-blur"
      aria-label="Navegación de illi university"
      data-testid="university-nav"
    >
      {items.map((item) => {
        const isActive = active === item.key;
        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            data-testid={`university-nav-${item.key}`}
            className={cn(
              "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-semibold transition-all outline-none focus-visible:ring-2 focus-visible:ring-university/40 lg:px-4 lg:text-sm",
              isActive ? "bg-ink text-white shadow-sm" : "text-ink-muted hover:bg-university/[0.07] hover:text-ink",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
