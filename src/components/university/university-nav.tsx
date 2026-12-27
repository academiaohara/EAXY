"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export type UniversityNavItem = { key: string; label: string; href: string };

/** Destinos de la cabecera de illi university, simétricos con los de illi school. */
export const UNIVERSITY_NAV_ITEMS: readonly UniversityNavItem[] = [
  { key: "inicio", label: "Inicio", href: "/universidad" },
  { key: "mis-asignaturas", label: "Mis asignaturas", href: "/universidad/mis-asignaturas" },
  { key: "catalogo", label: "Catálogo", href: "/universidad/catalogo" },
  { key: "perfil", label: "Perfil", href: "/universidad/perfil" },
];

/** Destino activo: «inicio» en /universidad y cada sección o asignatura cuando coincide su ruta. */
export function activeUniversityItem(pathname: string | null | undefined, items: readonly UniversityNavItem[]): string | null {
  if (!pathname) return null;
  if (pathname === "/universidad") return "inicio";
  const found = items.find((item) => item.key !== "inicio" && (pathname === item.href || pathname.startsWith(`${item.href}/`)));
  return found?.key ?? null;
}

/** Menú en pastilla de illi university: mismo dibujo que el de School, con acento rojo (o versión oscura en Inicio). */
export function UniversityNav({
  items,
  tone = "light",
}: {
  items: readonly UniversityNavItem[];
  tone?: "light" | "dark";
}) {
  const active = activeUniversityItem(usePathname(), items);
  const dark = tone === "dark";

  return (
    <nav
      className={cn(
        "flex items-center gap-0.5 justify-self-center rounded-full p-1 backdrop-blur",
        dark
          ? "border border-white/12 bg-white/[0.06]"
          : "border border-border bg-white/70 shadow-[0_10px_30px_-22px_rgb(18_26_61/0.5)]",
      )}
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
              "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-semibold transition-all outline-none focus-visible:ring-2 lg:px-4 lg:text-sm",
              dark
                ? cn(
                    "focus-visible:ring-white/50",
                    isActive ? "bg-white text-[#7a0020] shadow-sm" : "text-white/70 hover:bg-white/10 hover:text-white",
                  )
                : cn(
                    "focus-visible:ring-university/40",
                    isActive ? "bg-ink text-white shadow-sm" : "text-ink-muted hover:bg-university/[0.07] hover:text-ink",
                  ),
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
