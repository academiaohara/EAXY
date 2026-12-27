import { describe, expect, it } from "vitest";
import { UNIVERSITY_NAV_ITEMS, activeUniversityItem } from "@/components/university/university-nav";

describe("menú de illi university", () => {
  it("incluye Inicio, Mis asignaturas, Catálogo y Perfil sin Banco de apuntes", () => {
    expect(UNIVERSITY_NAV_ITEMS).toEqual([
      { key: "inicio", label: "Inicio", href: "/universidad" },
      { key: "mis-asignaturas", label: "Mis asignaturas", href: "/universidad/mis-asignaturas" },
      { key: "catalogo", label: "Catálogo", href: "/universidad/catalogo" },
      { key: "perfil", label: "Perfil", href: "/universidad/perfil" },
    ]);
    expect(UNIVERSITY_NAV_ITEMS.some((item) => item.href === "/comunidad")).toBe(false);
  });

  it.each([
    ["/universidad", "inicio"],
    ["/universidad/mis-asignaturas", "mis-asignaturas"],
    ["/universidad/catalogo", "catalogo"],
    ["/universidad/perfil", "perfil"],
    ["/universidad/maquinas-electricas", null],
    ["/universidad/maquinas-electricas/tema-1/test", null],
    ["/universidad/otra", null],
    [null, null],
  ])("%s → %s", (pathname, key) => {
    expect(activeUniversityItem(pathname, UNIVERSITY_NAV_ITEMS)).toBe(key);
  });
});
