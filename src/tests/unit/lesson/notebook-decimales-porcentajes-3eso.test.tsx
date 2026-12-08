import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T06, { checkStageProgress } from "@/components/lesson/notebook/eso3/T06FraccionOperador";
import T07, { checkGeneratingFractions } from "@/components/lesson/notebook/eso3/T07NumerosDecimales";
import T08, { checkHotelAndClub } from "@/components/lesson/notebook/eso3/T08Porcentajes";
import T09, { checkChainedVariation } from "@/components/lesson/notebook/eso3/T09VariacionesPorcentuales";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 01 Fracciones y decimales (lecciones 6–9)", () => {
  it("las cuatro últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("fraccion-operador-3eso")).toBe("n3e-06");
    expect(notebookTopicForLesson("numeros-decimales-3eso")).toBe("n3e-07");
    expect(notebookTopicForLesson("porcentajes-3eso")).toBe("n3e-08");
    expect(notebookTopicForLesson("variaciones-porcentuales-3eso")).toBe("n3e-09");
  });

  it("validadores puros de los cuatro retos", () => {
    expect(checkStageProgress(60, 180).ok).toBe(true);
    expect(checkStageProgress(80, 180).message).toMatch(/60 km/);
    expect(checkStageProgress(60, 220).message).toMatch(/180 km/);
    expect(checkStageProgress(60, 140).message).toMatch(/180 km/);

    expect(checkGeneratingFractions(2, 3, 1, 6).ok).toBe(true);
    expect(checkGeneratingFractions(4, 6, 1, 6).message).toMatch(/simplificar/);
    expect(checkGeneratingFractions(3, 5, 1, 6).message).toMatch(/2\/3/);
    expect(checkGeneratingFractions(2, 3, 2, 12).message).toMatch(/1\/6/);
    expect(checkGeneratingFractions(2, 3, 1, 5).message).toMatch(/1\/6/);

    expect(checkHotelAndClub(105, 496).ok).toBe(true);
    expect(checkHotelAndClub(70, 496).message).toMatch(/105/);
    expect(checkHotelAndClub(105, 320).message).toMatch(/496/);

    expect(checkChainedVariation(180, 144).ok).toBe(true);
    expect(checkChainedVariation(170, 144).message).toMatch(/180/);
    expect(checkChainedVariation(180, 150).message).toMatch(/144/);
    expect(checkChainedVariation(180, 140).message).toMatch(/144/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n3e-06", T06],
      ["n3e-07", T07],
      ["n3e-08", T08],
      ["n3e-09", T09],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    openAt("n3e-09", 3);
    render(<T09 />);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });
});
