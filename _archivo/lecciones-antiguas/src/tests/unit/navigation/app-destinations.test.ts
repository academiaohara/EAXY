import { describe, expect, it } from "vitest";
import { APP_DESTINATIONS, getActiveAppDestination } from "@/lib/navigation/app-destinations";

describe("APP_DESTINATIONS", () => {
  it("muestra las cinco secciones originales de illi school", () => {
    expect(APP_DESTINATIONS).toEqual([
      { key: "inicio", label: "Inicio", href: "/school" },
      { key: "aprender", label: "Mi curso", href: "/aprender" },
      { key: "explorar", label: "Explorar", href: "/aprender/explorar" },
      { key: "repasar", label: "Repasar", href: "/repasar" },
      { key: "progreso", label: "Mi progreso", href: "/perfil" },
    ]);
  });
});

describe("getActiveAppDestination", () => {
  it.each([
    ["/school", "inicio"],
    ["/aprender", "aprender"],
    ["/aprender/explorar", "explorar"],
    ["/aprender/materia/matematicas", "explorar"],
    ["/aprender/curso/matematicas-1-eso/tema/naturales", "aprender"],
    ["/repasar", "repasar"],
    ["/practicar", "repasar"],
    ["/practicar/numeros-naturales", "repasar"],
    ["/perfil", "progreso"],
    ["/progreso", "progreso"],
  ])("resuelve %s como %s", (pathname, destination) => {
    expect(getActiveAppDestination(pathname)).toBe(destination);
  });

  it.each([null, "", "/", "/login", "/registro", "/ruta-desconocida"])(
    "no marca una sección para %s",
    (pathname) => {
      expect(getActiveAppDestination(pathname)).toBeNull();
    },
  );
});
