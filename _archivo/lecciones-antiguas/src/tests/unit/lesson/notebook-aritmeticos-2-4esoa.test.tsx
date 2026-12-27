import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A29, { checkMoviles } from "@/components/lesson/notebook/eso4a/A29ProblemasMoviles";
import A30, { checkPorcentajes } from "@/components/lesson/notebook/eso4a/A30CalculosPorcentajes";
import A31, { checkVariaciones } from "@/components/lesson/notebook/eso4a/A31VariacionesPorcentuales";
import A32, { checkInteres } from "@/components/lesson/notebook/eso4a/A32InteresBancario";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 04 Problemas aritméticos (lecciones 5–8)", () => {
  it("las cuatro últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("problemas-moviles-4eso")).toBe("n4a-29");
    expect(notebookTopicForLesson("calculos-porcentajes-4eso")).toBe("n4a-30");
    expect(notebookTopicForLesson("variaciones-porcentuales-4eso")).toBe("n4a-31");
    expect(notebookTopicForLesson("interes-bancario-4eso")).toBe("n4a-32");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A29: cruce a 1,5 h (90 min) y alcance a 2,25 h (135 min)
    expect(checkMoviles(1.5, 2.25).ok).toBe(true);
    expect(checkMoviles(1.5, 2.25).message).toMatch(/1,5 h/);
    expect(checkMoviles(1, 2.25).ok).toBe(false);
    expect(checkMoviles(1, 2.25).message).toMatch(/90 km/);
    expect(checkMoviles(2, 2.25).message).toMatch(/cruzado/);
    expect(checkMoviles(1.5, 1.5).ok).toBe(false);
    expect(checkMoviles(1.5, 1.5).message).toMatch(/30 km/);

    // A30: aforo 900 butacas (77 % = 693) y 24 asiáticos (16 % de 150)
    expect(checkPorcentajes(900, 24).ok).toBe(true);
    expect(checkPorcentajes(800, 24).ok).toBe(false);
    expect(checkPorcentajes(800, 24).message).toMatch(/616/);
    expect(checkPorcentajes(900, 18).ok).toBe(false);
    expect(checkPorcentajes(900, 18).message).toMatch(/24/);

    // A31: −20 % y −40 % -> 48 %; camisa a 63 € tras −10 % -> inicial 70 €
    expect(checkVariaciones(48, 70).ok).toBe(true);
    expect(checkVariaciones(40, 70).ok).toBe(false);
    expect(checkVariaciones(40, 70).message).toMatch(/48 %/);
    expect(checkVariaciones(60, 70).ok).toBe(false);
    expect(checkVariaciones(48, 60).ok).toBe(false);
    expect(checkVariaciones(48, 60).message).toMatch(/54/);

    // A32: préstamo 3 000 € al 8 % en 2 años -> 480 €; 6 000 € al 4 % -> 5 meses para 100 €
    expect(checkInteres(480, 5).ok).toBe(true);
    expect(checkInteres(240, 5).ok).toBe(false);
    expect(checkInteres(240, 5).message).toMatch(/480/);
    expect(checkInteres(480, 3).ok).toBe(false);
    expect(checkInteres(480, 3).message).toMatch(/60 €/);
  });

  it("los cuatro retos se construyen manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n4a-29", A29],
      ["n4a-30", A30],
      ["n4a-31", A31],
      ["n4a-32", A32],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    for (const [id, Lesson] of [
      ["n4a-29", A29],
      ["n4a-30", A30],
      ["n4a-31", A31],
      ["n4a-32", A32],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("las hojas de teoría se renderizan sin errores y con pasos", () => {
    for (const [id, Lesson] of [
      ["n4a-29", A29],
      ["n4a-30", A30],
      ["n4a-31", A31],
      ["n4a-32", A32],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!).toBeInTheDocument();
        cleanup();
      }
    }
  });
});
