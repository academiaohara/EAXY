import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N33, { checkInverse } from "@/components/lesson/notebook/naturales-1eso/N33Proporcionalidad";
import N34, { checkApples } from "@/components/lesson/notebook/naturales-1eso/N34ProblemasProporcionalidad";
import N35, { checkPercent } from "@/components/lesson/notebook/naturales-1eso/N35Porcentajes";
import N36, { checkJacket } from "@/components/lesson/notebook/naturales-1eso/N36AumentosDisminuciones";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Proporcionalidad y porcentajes", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("proporcionalidad-magnitudes")).toBe("n1e-33");
    expect(notebookTopicForLesson("proporcionalidad-directa-problemas")).toBe("n1e-34");
    expect(notebookTopicForLesson("porcentajes")).toBe("n1e-35");
    expect(notebookTopicForLesson("aumentos-disminuciones-porcentuales")).toBe("n1e-36");
  });

  it("relación inversa de producto 24", () => {
    expect(checkInverse([24, 12, 8, 6, 4]).ok).toBe(true);
    expect(checkInverse([24, 12, 8, 6, 5]).message).toMatch(/x = 6.*único/);
    expect(checkInverse([6, 6, 6, 6, 6]).ok).toBe(false);
  });

  it("precio de 4 kg de manzanas", () => {
    expect(checkApples(500).ok).toBe(true);
    expect(checkApples(375).message).toMatch(/3 kg/);
    expect(checkApples(480).message).toMatch(/1,20 €/);
  });

  it("35 % de 40 casillas", () => {
    const on = (k: number) => Array.from({ length: 40 }, (_, i) => i < k);
    expect(checkPercent(on(14)).ok).toBe(true);
    expect(checkPercent(on(35)).message).toMatch(/35 de cada 100/);
    expect(checkPercent(on(5)).message).toMatch(/12,5 %/);
  });

  it("sube y baja un 25 %", () => {
    expect(checkJacket(75).ok).toBe(true);
    expect(checkJacket(80).message).toMatch(/sobre 100/);
    expect(checkJacket(70).message).toMatch(/30 %/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson] of [
      ["n1e-33", N33],
      ["n1e-34", N34],
      ["n1e-35", N35],
      ["n1e-36", N36],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n1e-35", 3);
    render(<N35 />);
    for (let k = 1; k <= 14; k++) fireEvent.click(screen.getByRole("button", { name: `Casilla ${k}` }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido/)).toBeInTheDocument();
  });
});
