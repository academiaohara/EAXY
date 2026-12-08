import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N24, { checkSevenQuarters } from "@/components/lesson/notebook/naturales-1eso/N24FraccionUnidad";
import N25, { checkMarbles } from "@/components/lesson/notebook/naturales-1eso/N25FraccionOperador";
import N26, { checkPlaces } from "@/components/lesson/notebook/naturales-1eso/N26FraccionDecimal";
import N27, { checkEquivalent, simplify } from "@/components/lesson/notebook/naturales-1eso/N27FraccionesEquivalentes";
import N28, { checkTank } from "@/components/lesson/notebook/naturales-1eso/N28FraccionesProblemas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Fracciones", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("fracciones-parte-unidad")).toBe("n1e-24");
    expect(notebookTopicForLesson("fracciones-operador")).toBe("n1e-25");
    expect(notebookTopicForLesson("fracciones-decimales")).toBe("n1e-26");
    expect(notebookTopicForLesson("fracciones-equivalentes")).toBe("n1e-27");
    expect(notebookTopicForLesson("fracciones-problemas")).toBe("n1e-28");
  });

  it("7/4 con dos barras", () => {
    expect(checkSevenQuarters(4, 7).ok).toBe(true);
    expect(checkSevenQuarters(8, 14).ok).toBe(true);
    expect(checkSevenQuarters(5, 7).message).toMatch(/5 partes/);
    expect(checkSevenQuarters(4, 6).message).toMatch(/hacen falta 7/);
  });

  it("3/5 de 15 canicas", () => {
    const mark = (k: number) => Array.from({ length: 15 }, (_, i) => i < k);
    expect(checkMarbles(mark(9)).ok).toBe(true);
    expect(checkMarbles(mark(5)).message).toMatch(/numerador/);
    expect(checkMarbles(mark(3)).message).toMatch(/1\/5/);
  });

  it("fracciones en la recta", () => {
    expect(checkPlaces(40, 75).ok).toBe(true);
    expect(checkPlaces(40, 70).message).toMatch(/P está bien/);
    expect(checkPlaces(25, 75).message).toMatch(/Q está bien/);
  });

  it("equivalentes y simplificar", () => {
    expect(simplify(12, 30)).toEqual([2, 5]);
    expect(checkEquivalent(15, 9).ok).toBe(true);
    expect(checkEquivalent(10, 6).message).toMatch(/denominador 15/);
    expect(checkEquivalent(15, 8).message).toMatch(/corto/);
  });

  it("el bidón: 3/4 son 18 l", () => {
    expect(checkTank(24).ok).toBe(true);
    expect(checkTank(30).message).toMatch(/menor/);
    expect(checkTank(20).message).toMatch(/mayor/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson] of [
      ["n1e-24", N24],
      ["n1e-26", N26],
      ["n1e-27", N27],
      ["n1e-28", N28],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n1e-25", 3);
    render(<N25 />);
    for (const k of [1, 2, 3, 6, 7, 8, 11, 12, 13]) fireEvent.click(screen.getByRole("button", { name: `Canica ${k}` }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido/)).toBeInTheDocument();
  });
});
