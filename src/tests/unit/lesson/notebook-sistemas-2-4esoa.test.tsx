import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A53, { checkReduction4Eso } from "@/components/lesson/notebook/eso4a/A53MetodoReduccion";
import A54, { checkNonLinearIntersections } from "@/components/lesson/notebook/eso4a/A54SistemasNoLineales";
import A55, { checkBreadMilkProblem } from "@/components/lesson/notebook/eso4a/A55ProblemasCompras";
import A56, { checkCapitalSplitProblem } from "@/components/lesson/notebook/eso4a/A56ProblemasCapitales";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 07 Sistemas de ecuaciones (lecciones 5–8)", () => {
  it("las cuatro últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("metodo-reduccion-4eso")).toBe("n4a-53");
    expect(notebookTopicForLesson("sistemas-no-lineales-4eso")).toBe("n4a-54");
    expect(notebookTopicForLesson("problemas-sistemas-compras-4eso")).toBe("n4a-55");
    expect(notebookTopicForLesson("problemas-sistemas-capitales-4eso")).toBe("n4a-56");
  });

  it("validador puro A53: multiplicadores que cancelan una incógnita y solución (3, 2)", () => {
    expect(checkReduction4Eso(5, 2, 3, 2).ok).toBe(true);
    expect(checkReduction4Eso(3, -7, 3, 2).ok).toBe(true);
    expect(checkReduction4Eso(0, 2, 3, 2).ok).toBe(false);
    expect(checkReduction4Eso(0, 2, 3, 2).message).toMatch(/0/);
    expect(checkReduction4Eso(1, 1, 3, 2).ok).toBe(false);
    expect(checkReduction4Eso(1, 1, 3, 2).message).toMatch(/ninguna incógnita se cancela/);
    expect(checkReduction4Eso(5, 2, 1, 2).ok).toBe(false);
    expect(checkReduction4Eso(5, 2, 1, 2).message).toMatch(/11/);
    expect(checkReduction4Eso(5, 2, 5, -5).ok).toBe(false);
    expect(checkReduction4Eso(5, 2, 5, -5).message).toMatch(/−1/);
  });

  it("validador puro A54: los dos puntos de corte (4, 3) y (−3, −4) en cualquier orden", () => {
    expect(checkNonLinearIntersections(4, 3, -3, -4).ok).toBe(true);
    expect(checkNonLinearIntersections(-3, -4, 4, 3).ok).toBe(true);
    expect(checkNonLinearIntersections(4, 3, 4, 3).ok).toBe(false);
    expect(checkNonLinearIntersections(4, 3, 4, 3).message).toMatch(/mismo punto/);
    expect(checkNonLinearIntersections(0, 0, -3, -4).ok).toBe(false);
    expect(checkNonLinearIntersections(0, 0, -3, -4).message).toMatch(/no está en la recta/);
    expect(checkNonLinearIntersections(1, 0, -3, -4).ok).toBe(false);
    expect(checkNonLinearIntersections(1, 0, -3, -4).message).toMatch(/x² \+ y² = 1 ≠ 25/);
  });

  it("validador puro A55: precios de pan (0,50 €) y leche (0,80 €)", () => {
    expect(checkBreadMilkProblem(0.5, 0.8).ok).toBe(true);
    expect(checkBreadMilkProblem(1.0, 1.0).ok).toBe(false);
    expect(checkBreadMilkProblem(1.0, 1.0).message).toMatch(/10/);
    expect(checkBreadMilkProblem(0.2, 1.0).ok).toBe(false);
    expect(checkBreadMilkProblem(0.2, 1.0).message).toMatch(/4,6/);
  });

  it("validador puro A56: reparto de 20 000 € al 7 % y 3 % con ganancia 760 €", () => {
    expect(checkCapitalSplitProblem(4000, 16000).ok).toBe(true);
    expect(checkCapitalSplitProblem(5000, 10000).ok).toBe(false);
    expect(checkCapitalSplitProblem(5000, 10000).message).toMatch(/15[\s\u202f]?000/);
    expect(checkCapitalSplitProblem(10000, 10000).ok).toBe(false);
    expect(checkCapitalSplitProblem(10000, 10000).message).toMatch(/1[\s\u202f.]?000/);
  });

  it("las cuatro hojas de reto carecen de textbox y muestran corrección negativa inicial", () => {
    for (const [id, Lesson] of [
      ["n4a-53", A53],
      ["n4a-54", A54],
      ["n4a-55", A55],
      ["n4a-56", A56],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      const checkBtn = screen.getByRole("button", { name: "Comprobar construcción" });
      expect(checkBtn).toBeInTheDocument();
      fireEvent.click(checkBtn);
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("las cuatro lecciones renderizan sus tres páginas de teoría sin errores", () => {
    for (const [id, Lesson] of [
      ["n4a-53", A53],
      ["n4a-54", A54],
      ["n4a-55", A55],
      ["n4a-56", A56],
    ] as const) {
      for (const p of [0, 1, 2]) {
        openAt(id, p);
        render(<Lesson />);
        expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
        cleanup();
      }
    }
  });

  it("A53 se resuelve manipulando k1, k2, x e y con teclado", () => {
    openAt("n4a-53", 3);
    render(<A53 />);
    const k1 = screen.getByRole("button", { name: "Multiplicador k1 de la primera ecuación" });
    const k2 = screen.getByRole("button", { name: "Multiplicador k2 de la segunda ecuación" });
    const hx = screen.getByRole("button", { name: "Valor de x" });
    const hy = screen.getByRole("button", { name: "Valor de y" });
    // Desde k1 = 1 hasta 5 (+4); desde k2 = 1 hasta 2 (+1)
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(k1, { key: "ArrowRight" });
    fireEvent.keyDown(k2, { key: "ArrowRight" });
    // Desde x = 0 hasta 3; desde y = 0 hasta 2
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(hx, { key: "ArrowRight" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(hy, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("A54 se resuelve moviendo P y Q con teclado hasta (4, 3) y (−3, −4)", () => {
    openAt("n4a-54", 3);
    render(<A54 />);
    const p = screen.getByRole("button", { name: "Punto P primera solución" });
    const q = screen.getByRole("button", { name: "Punto Q segunda solución" });
    // P empieza en (0, 0) -> (4, 3)
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(p, { key: "ArrowRight" });
    for (let i = 0; i < 3; i += 1) fireEvent.keyDown(p, { key: "ArrowUp" });
    // Q empieza en (1, 0) -> (-3, -4)
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(q, { key: "ArrowLeft" });
    for (let i = 0; i < 4; i += 1) fireEvent.keyDown(q, { key: "ArrowDown" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("A55 se resuelve ajustando las barras de pan y leche con teclado", () => {
    openAt("n4a-55", 3);
    render(<A55 />);
    const bread = screen.getByRole("button", { name: "Precio de una barra de pan" });
    const milk = screen.getByRole("button", { name: "Precio de un litro de leche" });
    // Desde 1,0 € a 0,5 € (−5 pasos) y desde 1,0 € a 0,8 € (−2 pasos)
    for (let i = 0; i < 5; i += 1) fireEvent.keyDown(bread, { key: "ArrowLeft" });
    for (let i = 0; i < 2; i += 1) fireEvent.keyDown(milk, { key: "ArrowLeft" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("A56 se resuelve ajustando los capitales al 7 % y al 3 % con teclado", () => {
    openAt("n4a-56", 3);
    render(<A56 />);
    const c7 = screen.getByRole("button", { name: "Capital al 7 % (x)" });
    const c3 = screen.getByRole("button", { name: "Capital al 3 % (y)" });
    // Desde 10 000 € -> 4 000 € (−6 pasos) y 10 000 € -> 16 000 € (+6 pasos)
    for (let i = 0; i < 6; i += 1) fireEvent.keyDown(c7, { key: "ArrowLeft" });
    for (let i = 0; i < 6; i += 1) fireEvent.keyDown(c3, { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });
});
