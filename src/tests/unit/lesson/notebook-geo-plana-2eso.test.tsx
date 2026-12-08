import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E45, { checkTriangle2Eso } from "@/components/lesson/notebook/eso2/E45Triangulos";
import E46, { checkRhombus } from "@/components/lesson/notebook/eso2/E46Cuadrilateros";
import E47, { checkRegularChallenge } from "@/components/lesson/notebook/eso2/E47PoligonosRegulares";
import E48, { checkPositions } from "@/components/lesson/notebook/eso2/E48Circunferencias";
import E49, { checkPolyhedron } from "@/components/lesson/notebook/eso2/E49Poliedros";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · 09 Cuerpos geométricos (1–5)", () => {
  it("las cinco primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("triangulos-2eso")).toBe("n2e-45");
    expect(notebookTopicForLesson("cuadrilateros-2eso")).toBe("n2e-46");
    expect(notebookTopicForLesson("poligonos-regulares-2eso")).toBe("n2e-47");
    expect(notebookTopicForLesson("circunferencias-2eso")).toBe("n2e-48");
    expect(notebookTopicForLesson("poliedros-2eso")).toBe("n2e-49");
  });

  it("validadores puros de las cinco lecciones", () => {
    expect(checkTriangle2Eso(5, 3).ok).toBe(true);
    expect(checkTriangle2Eso(3, 6).ok).toBe(false);
    expect(checkTriangle2Eso(3, 6).message).toMatch(/isósceles/i);
    expect(checkTriangle2Eso(5, 4).message).toMatch(/rectángulo|90°/i);
    expect(checkTriangle2Eso(5, 2).message).toMatch(/altura/i);

    expect(checkRhombus([9, 4], [1, 4]).ok).toBe(true);
    expect(checkRhombus([8, 5], [2, 3]).ok).toBe(false);
    expect(checkRhombus([8, 5], [2, 3]).message).toMatch(/perpendicular.*punto medio/);
    expect(checkRhombus([8, 4], [1, 4]).message).toMatch(/iguales/);
    expect(checkRhombus([7, 4], [3, 4]).message).toMatch(/BD = 8/);

    expect(checkRegularChallenge(8, 5).ok).toBe(true);
    expect(checkRegularChallenge(5, 2).ok).toBe(false);
    expect(checkRegularChallenge(5, 2).message).toMatch(/72°/);
    expect(checkRegularChallenge(8, 2).message).toMatch(/punto medio/);

    expect(checkPositions(1, 6).ok).toBe(true);
    expect(checkPositions(0, 8.5).ok).toBe(false);
    expect(checkPositions(0, 8.5).message).toMatch(/exterior/);
    expect(checkPositions(1, 8.5).message).toMatch(/tangentes interiores/);

    expect(checkPolyhedron("piramide", 6).ok).toBe(true);
    expect(checkPolyhedron("prisma", 5).ok).toBe(false);
    expect(checkPolyhedron("prisma", 5).message).toMatch(/15 aristas/);
    expect(checkPolyhedron("prisma", 4).message).toMatch(/6 caras/);
  });

  it("los cinco retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-45", E45],
      ["n2e-46", E46],
      ["n2e-47", E47],
      ["n2e-48", E48],
      ["n2e-49", E49],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra la corrección de la construcción inicial", () => {
    openAt("n2e-45", 3);
    render(<E45 />);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });
});
