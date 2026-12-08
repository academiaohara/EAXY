import { describe, expect, it } from "vitest";
import { activeUniversityItem } from "@/components/university/university-nav";

const ITEMS = [
  { key: "inicio", label: "Asignaturas", href: "/universidad" },
  { key: "maquinas-electricas", label: "Máquinas Eléctricas", href: "/universidad/maquinas-electricas" },
];

describe("menú de illi university", () => {
  it.each([
    ["/universidad", "inicio"],
    ["/universidad/maquinas-electricas", "maquinas-electricas"],
    ["/universidad/maquinas-electricas/tema-1/test", "maquinas-electricas"],
    ["/universidad/otra", null],
    [null, null],
  ])("%s → %s", (pathname, key) => {
    expect(activeUniversityItem(pathname, ITEMS)).toBe(key);
  });
});
