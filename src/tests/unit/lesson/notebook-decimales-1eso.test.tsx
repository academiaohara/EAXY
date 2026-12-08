import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N16, { checkBetween } from "@/components/lesson/notebook/naturales-1eso/N16OrdenesDecimales";
import N17, { checkArea } from "@/components/lesson/notebook/naturales-1eso/N17OperacionesDecimales";
import N18, { checkPiece } from "@/components/lesson/notebook/naturales-1eso/N18DivisionDecimales";
import { dec } from "@/components/lesson/notebook/naturales-1eso/shared";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("1.º ESO · Números decimales", () => {
  it("las tres lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("ordenes-unidades-decimales")).toBe("n1e-16");
    expect(notebookTopicForLesson("operaciones-numeros-decimales")).toBe("n1e-17");
    expect(notebookTopicForLesson("division-numeros-decimales")).toBe("n1e-18");
  });

  it("escribe los decimales con coma", () => {
    expect(dec(0.42, 2)).toBe("0,42");
    expect(dec(2.375, 3)).toBe("2,375");
    expect(dec(5, 1)).toBe("5,0");
  });

  it("un decimal entre 0,4 y 0,45", () => {
    for (const c of [41, 42, 43, 44]) expect(checkBetween(c).ok).toBe(true);
    expect(checkBetween(40).message).toMatch(/extremos/);
    expect(checkBetween(45).message).toMatch(/extremos/);
    expect(checkBetween(30).message).toMatch(/sombrea más/);
    expect(checkBetween(60).message).toMatch(/sombrea menos/);
  });

  it("rectángulo de área 0,24", () => {
    for (const [w, h] of [[3, 8], [4, 6], [6, 4], [8, 3]]) expect(checkArea(w!, h!).ok).toBe(true);
    expect(checkArea(5, 5).message).toMatch(/0,5 · 0,5 = 0,25: le sobran 1/);
    expect(checkArea(5, 2).message).toMatch(/le faltan 14/);
  });

  it("cinta de 3,6 m en 8 trozos", () => {
    expect(checkPiece(45).ok).toBe(true);
    expect(checkPiece(40).message).toMatch(/9 trozos exactos/);
    expect(checkPiece(50).message).toMatch(/sobran 0,10 m/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson] of [
      ["n1e-16", N16],
      ["n1e-17", N17],
      ["n1e-18", N18],
    ] as const) {
      localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page: 4, visited: [4] }));
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });
});
