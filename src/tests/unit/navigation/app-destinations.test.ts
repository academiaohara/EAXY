import { describe, expect, it } from "vitest";
import { getActiveAppDestination } from "@/lib/navigation/app-destinations";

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
