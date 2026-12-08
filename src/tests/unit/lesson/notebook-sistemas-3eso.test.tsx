import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T31, { checkLinearEqPoints } from "@/components/lesson/notebook/eso3/T31EcuacionesDosIncognitas";
import T32, { checkSystemIntersection } from "@/components/lesson/notebook/eso3/T32SistemasEcuaciones";
import T33, { checkLinePositions } from "@/components/lesson/notebook/eso3/T33NumeroSoluciones";
import T34, { checkSubstitution3Eso } from "@/components/lesson/notebook/eso3/T34MetodoSustitucion";
import T35, { checkBurgerMenu } from "@/components/lesson/notebook/eso3/T35ProblemasSistemas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 06 Sistemas de ecuaciones", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("ecuaciones-dos-incognitas-3eso")).toBe("n3e-31");
    expect(notebookTopicForLesson("sistemas-ecuaciones-3eso")).toBe("n3e-32");
    expect(notebookTopicForLesson("numero-soluciones-3eso")).toBe("n3e-33");
    expect(notebookTopicForLesson("metodo-sustitucion-3eso")).toBe("n3e-34");
    expect(notebookTopicForLesson("problemas-sistemas-3eso")).toBe("n3e-35");
  });

  it("validadores puros de los cinco retos", () => {
    expect(checkLinearEqPoints(0, -2, 3, 0).ok).toBe(true);
    expect(checkLinearEqPoints(-3, -4, 6, 2).ok).toBe(true);
    expect(checkLinearEqPoints(3, 0, 3, 0).ok).toBe(false);
    expect(checkLinearEqPoints(3, 0, 3, 0).message).toMatch(/distintas/);
    expect(checkLinearEqPoints(0, 1, 3, 0).message).toMatch(/−3/);
    expect(checkLinearEqPoints(0, -2, 3, 2).message).toMatch(/B\(3, 2\)/);

    expect(checkSystemIntersection(3, -2).ok).toBe(true);
    expect(checkSystemIntersection(0, 0).ok).toBe(false);
    expect(checkSystemIntersection(0, 0).message).toMatch(/cruce/);
    expect(checkSystemIntersection(2, -3).message).toMatch(/2 · 2 \+ \(−3\) = 1 ≠ 4/);
    expect(checkSystemIntersection(1, 2).message).toMatch(/1 − \(2\) = −1 ≠ 5/);

    expect(checkLinePositions(4, 2, 4, 0).ok).toBe(true);
    expect(checkLinePositions(2, 3, 0, 2).ok).toBe(true);
    expect(checkLinePositions(0, 4, 4, 0).ok).toBe(false);
    expect(checkLinePositions(0, 4, 4, 0).message).toMatch(/anclaje/);
    expect(checkLinePositions(4, 4, 4, 0).message).toMatch(/paralela/);
    expect(checkLinePositions(4, 2, 2, 1).message).toMatch(/anclaje/);
    expect(checkLinePositions(4, 2, 1, -1).message).toMatch(/coincidir/);

    expect(checkSubstitution3Eso(1, -4).ok).toBe(true);
    expect(checkSubstitution3Eso(0, 0).ok).toBe(false);
    expect(checkSubstitution3Eso(0, 0).message).toMatch(/y = 1 − 5x/);
    expect(checkSubstitution3Eso(0, 1).message).toMatch(/3x − 2y = −2/);

    expect(checkBurgerMenu(1.5, 0.9).ok).toBe(true);
    expect(checkBurgerMenu(1, 1).ok).toBe(false);
    expect(checkBurgerMenu(1, 1).message).toMatch(/6,3 €/);
    expect(checkBurgerMenu(1.7, 0.6).message).toMatch(/6,6 €/);
  });

  it("los cinco retos no tienen campos de texto y muestran el botón comprobar", () => {
    for (const [id, Lesson] of [
      ["n3e-31", T31],
      ["n3e-32", T32],
      ["n3e-33", T33],
      ["n3e-34", T34],
      ["n3e-35", T35],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra corrección negativa en el estado inicial de un reto", () => {
    openAt("n3e-32", 3);
    render(<T32 />);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });
});
