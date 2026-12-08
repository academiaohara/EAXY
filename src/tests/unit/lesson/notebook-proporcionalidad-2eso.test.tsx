import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E24, { checkGasoline } from "@/components/lesson/notebook/eso2/E24ProporcionalidadDirecta";
import E25, { checkInverseTrip } from "@/components/lesson/notebook/eso2/E25ProporcionalidadInversa";
import E26, { checkBusPercent } from "@/components/lesson/notebook/eso2/E26Porcentajes";
import E27, { checkPriceBars } from "@/components/lesson/notebook/eso2/E27AumentosDisminuciones";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · 04 Proporcionalidad y porcentajes", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("proporcionalidad-directa-2eso")).toBe("n2e-24");
    expect(notebookTopicForLesson("proporcionalidad-inversa-2eso")).toBe("n2e-25");
    expect(notebookTopicForLesson("porcentajes-2eso")).toBe("n2e-26");
    expect(notebookTopicForLesson("aumentos-disminuciones-2eso")).toBe("n2e-27");
  });

  it("validadores puros de los cuatro retos", () => {
    expect(checkGasoline(9, 45).ok).toBe(true);
    // La corrección dice qué cociente falla, sin dar el precio pedido.
    expect(checkGasoline(12, 45).message).toMatch(/12 : 6 = 2 € por litro/);
    expect(checkGasoline(12, 45).message).not.toMatch(/9 €/);
    expect(checkGasoline(9, 40).message).toMatch(/40 : 30 ≈ 1,33 € por litro/);
    expect(checkGasoline(9, 40).message).not.toMatch(/45 €/);

    expect(checkInverseTrip([6, 4, 3]).ok).toBe(true);
    expect(checkInverseTrip([5, 4, 3]).message).toMatch(/20 km\/h/);
    expect(checkInverseTrip([6, 2.5, 3]).message).toMatch(/2,5/);

    expect(checkBusPercent(7).ok).toBe(true);
    expect(checkBusPercent(10).message).toMatch(/50 %/);

    expect(checkPriceBars(84, 120).ok).toBe(true);
    expect(checkPriceBars(90, 120).message).toMatch(/30 €, no el 30 %/);
    expect(checkPriceBars(90, 120).message).toMatch(/30 : 120 = 25 %/);
    expect(checkPriceBars(90, 120).message).not.toMatch(/84/);
    expect(checkPriceBars(84, 112).message).toMatch(/Has quitado el 25 % de 150 €/);
    expect(checkPriceBars(84, 100).message).toMatch(/50 : 100 = 50 % del precio inicial/);
    expect(checkPriceBars(84, 150).message).toMatch(/precio inicial y la subida/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-24", E24],
      ["n2e-25", E25],
      ["n2e-26", E26],
      ["n2e-27", E27],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    openAt("n2e-24", 3);
    render(<E24 />);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });

  it("las hojas de aumentos y rebajas dibujan sus barras", () => {
    for (const [page, label] of [
      [0, /cinco trozos del 20 %/],
      [1, /veinte trocitos del 5 %/],
      [2, /cinco cuartos del precio inicial/],
    ] as const) {
      openAt("n2e-27", page);
      render(<E27 />);
      expect(screen.getByRole("img", { name: label })).toBeInTheDocument();
      cleanup();
    }
  });
});
