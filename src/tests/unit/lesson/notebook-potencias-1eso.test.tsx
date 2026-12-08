import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N05, { checkCube } from "@/components/lesson/notebook/naturales-1eso/N05Potencias";
import N06, { checkSquare, integerRoot } from "@/components/lesson/notebook/naturales-1eso/N06RaizCuadrada";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("1.º ESO · Potencias y raíces", () => {
  it("las dos lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("potencias-base-exponente")).toBe("n1e-05");
    expect(notebookTopicForLesson("raiz-cuadrada-naturales")).toBe("n1e-06");
  });

  it("reto del cubo: arista 4 para 64 cubitos", () => {
    expect(checkCube(4).ok).toBe(true);
    expect(checkCube(3).message).toMatch(/27.*faltan/);
    expect(checkCube(5).message).toMatch(/125.*sobran/);
    expect(checkCube(2).ok).toBe(false);
  });

  it("raíz entera y resto", () => {
    expect(integerRoot(30)).toEqual({ root: 5, rest: 5 });
    expect(integerRoot(50)).toEqual({ root: 7, rest: 1 });
    expect(integerRoot(49)).toEqual({ root: 7, rest: 0 });
  });

  it("reto del cuadrado: lado 7 con 50 baldosas", () => {
    expect(checkSquare(7).ok).toBe(true);
    expect(checkSquare(6).message).toMatch(/Sobran 14/);
    expect(checkSquare(8).message).toMatch(/64/);
    expect(checkSquare(3).ok).toBe(false);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson] of [
      ["n1e-05", N05],
      ["n1e-06", N06],
    ] as const) {
      localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page: 3, visited: [3] }));
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });
});
