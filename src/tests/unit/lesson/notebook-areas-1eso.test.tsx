import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N57, { checkMaxArea } from "@/components/lesson/notebook/naturales-1eso/N57AreasCuadrilateros";
import N58, { checkTriangle } from "@/components/lesson/notebook/naturales-1eso/N58AreaTriangulo";
import N59, { checkQuad, quadArea } from "@/components/lesson/notebook/naturales-1eso/N59AreasPoligonos";
import N60, { checkCorona } from "@/components/lesson/notebook/naturales-1eso/N60AreaCirculo";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Áreas y perímetros", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    const pairs: [string, string][] = [
      ["areas-cuadrilateros", "n1e-57"],
      ["areas-triangulo", "n1e-58"],
      ["areas-poligonos", "n1e-59"],
      ["areas-circulo", "n1e-60"],
    ];
    for (const [slug, id] of pairs) expect(notebookTopicForLesson(slug)).toBe(id);
  });

  it("rectángulo de perímetro 16 con la mayor área", () => {
    expect(checkMaxArea(4, 4).ok).toBe(true);
    expect(checkMaxArea(5, 3).message).toMatch(/área 15/);
    expect(checkMaxArea(5, 5).message).toMatch(/20 cm de perímetro/);
  });

  it("el triángulo solo depende de la altura", () => {
    expect(checkTriangle(4).ok).toBe(true);
    expect(checkTriangle(7).message).toMatch(/18 cm²/);
  });

  it("cuadrilátero partido por la diagonal", () => {
    expect(quadArea(3, 4).total).toBe(15);
    expect(quadArea(5, 5).total).toBe(15);
    expect(checkQuad(3, 4).ok).toBe(true);
    expect(checkQuad(1, 7).ok).toBe(false);
    expect(checkQuad(0, 4).message).toMatch(/10,5/);
  });

  it("corona circular", () => {
    expect(checkCorona(3).ok).toBe(true);
    expect(checkCorona(2.5).message).toMatch(/6,25π/);
    expect(checkCorona(4).message).toMatch(/9π/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson, page] of [
      ["n1e-57", N57, 5],
      ["n1e-58", N58, 4],
      ["n1e-59", N59, 3],
      ["n1e-60", N60, 4],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });
});
