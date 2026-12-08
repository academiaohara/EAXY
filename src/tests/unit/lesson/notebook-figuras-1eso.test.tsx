import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N49, { checkTriangle, classify } from "@/components/lesson/notebook/naturales-1eso/N49Triangulos";
import N50, { checkParallelogram, classifyQuad } from "@/components/lesson/notebook/naturales-1eso/N50Cuadrilateros";
import N51, { checkSideRadius } from "@/components/lesson/notebook/naturales-1eso/N51PoligonosRegulares";
import N52, { checkTangent, circlesPosition } from "@/components/lesson/notebook/naturales-1eso/N52Circunferencia";
import N53, { checkVertices, PLATONIC } from "@/components/lesson/notebook/naturales-1eso/N53Poliedros";
import N54, { checkPrism } from "@/components/lesson/notebook/naturales-1eso/N54Prismas";
import N55, { checkPyramid } from "@/components/lesson/notebook/naturales-1eso/N55Piramides";
import N56, { checkCylinder } from "@/components/lesson/notebook/naturales-1eso/N56Revolucion";
import { counts } from "@/components/lesson/notebook/naturales-1eso/solidos";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Figuras geométricas", () => {
  it("las ocho lecciones del tema abren su libreta", () => {
    const pairs: [string, string][] = [
      ["figuras-geometricas-triangulos", "n1e-49"],
      ["figuras-geometricas-cuadrilateros", "n1e-50"],
      ["figuras-geometricas-poligonos-regulares", "n1e-51"],
      ["figuras-geometricas-circunferencia", "n1e-52"],
      ["cuerpos-geometricos-poliedros", "n1e-53"],
      ["cuerpos-geometricos-prismas", "n1e-54"],
      ["cuerpos-geometricos-piramides", "n1e-55"],
      ["cuerpos-geometricos-redondos", "n1e-56"],
    ];
    for (const [slug, id] of pairs) expect(notebookTopicForLesson(slug)).toBe(id);
  });

  it("clasifica triángulos y cuadriláteros", () => {
    expect(classify([2, 1], [8, 1], [5, 4])).toEqual({ sides: "isósceles", angles: "rectángulo" });
    expect(classify([2, 1], [8, 1], [3, 5]).sides).toBe("escaleno");
    expect(checkTriangle(5, 4).ok).toBe(true);
    expect(classifyQuad([0, 0], [2, 0], [2, 2], [0, 2])).toBe("cuadrado");
    expect(classifyQuad([1, 1], [6, 1], [8, 4], [3, 4])).toBe("romboide");
    expect(classifyQuad([1, 1], [6, 1], [8, 4], [2, 4])).toBe("trapecio");
    expect(checkParallelogram(3, 4).ok).toBe(true);
  });

  it("polígonos regulares y circunferencias", () => {
    expect(checkSideRadius(6).ok).toBe(true);
    expect(checkSideRadius(4).message).toMatch(/más largo/);
    expect(checkSideRadius(8).message).toMatch(/más corto/);
    expect(circlesPosition(5)).toBe("tangentes exteriores");
    expect(circlesPosition(1)).toBe("tangentes interiores");
    expect(circlesPosition(3)).toBe("secantes");
    expect(checkTangent(8.5).ok).toBe(true);
  });

  it("cuerpos geométricos", () => {
    for (const p of PLATONIC) expect(p.caras + p.v).toBe(p.a + 2);
    expect(counts("prisma", 6)).toEqual({ caras: 8, vertices: 12, aristas: 18 });
    expect(counts("piramide", 5)).toEqual({ caras: 6, vertices: 6, aristas: 10 });
    expect(checkPrism(6).ok).toBe(true);
    expect(checkPyramid(5).ok).toBe(true);
    expect(checkVertices(Array(10).fill(true)).ok).toBe(true);
    expect(checkCylinder(3, 5).ok).toBe(true);
    expect(checkCylinder(5, 3).message).toMatch(/cambiado/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson, page] of [
      ["n1e-49", N49, 3],
      ["n1e-50", N50, 3],
      ["n1e-51", N51, 2],
      ["n1e-52", N52, 3],
      ["n1e-53", N53, 3],
      ["n1e-55", N55, 3],
      ["n1e-56", N56, 3],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n1e-54", 3);
    render(<N54 />);
    for (let i = 0; i < 3; i++) fireEvent.click(screen.getByRole("button", { name: "Un lado más en la base" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido: prisma hexagonal/)).toBeInTheDocument();
  });
});
