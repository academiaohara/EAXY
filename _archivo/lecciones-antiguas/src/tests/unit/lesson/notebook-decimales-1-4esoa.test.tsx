import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A09, { checkFractionToDecimal } from "@/components/lesson/notebook/eso4a/A09FraccionADecimal";
import A10, { checkExactAndPure } from "@/components/lesson/notebook/eso4a/A10DecimalAFraccion";
import A11, { checkMixedGenerating } from "@/components/lesson/notebook/eso4a/A11PeriodicosMixtos";
import A12, { checkApproxAndSigFigs } from "@/components/lesson/notebook/eso4a/A12AproximacionesCifras";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 02 Números decimales (lecciones 1–4)", () => {
  it("las cuatro primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("fraccion-a-decimal-4eso")).toBe("n4a-09");
    expect(notebookTopicForLesson("decimal-a-fraccion-4eso")).toBe("n4a-10");
    expect(notebookTopicForLesson("periodicos-mixtos-racionales-4eso")).toBe("n4a-11");
    expect(notebookTopicForLesson("aproximaciones-cifras-significativas-4eso")).toBe("n4a-12");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A09: 27/90 = 3/10, 9/40 = 0,225 y 13/40 = 0,325
    expect(checkFractionToDecimal(3, 10, 0.225, 0.325).ok).toBe(true);
    expect(checkFractionToDecimal(2, 6, 0.225, 0.325).message).toMatch(/3\/10/);
    expect(checkFractionToDecimal(3, 10, 0.2, 0.325).message).toMatch(/0,225/);
    expect(checkFractionToDecimal(3, 10, 0.225, 0.3).message).toMatch(/0,325/);

    // A10: 1,4 = 7/5 y 0,2727… = 3/11
    expect(checkExactAndPure(7, 5, 3, 11).ok).toBe(true);
    expect(checkExactAndPure(14, 10, 3, 11).message).toMatch(/simplificar/);
    expect(checkExactAndPure(3, 4, 3, 11).message).toMatch(/7\/5/);
    expect(checkExactAndPure(7, 5, 1, 4).message).toMatch(/3\/11/);

    // A11: 0,8333… = 5/6 y 0,08333… = 1/12
    expect(checkMixedGenerating(5, 6, 1, 12).ok).toBe(true);
    expect(checkMixedGenerating(10, 12, 1, 12).message).toMatch(/simplificar/);
    expect(checkMixedGenerating(2, 5, 1, 12).message).toMatch(/5\/6/);
    expect(checkMixedGenerating(5, 6, 2, 5).message).toMatch(/1\/12/);

    // A12: 0,318 -> 0,32; 18,073 -> 18,07; 0,0084 -> 2 cifras (8 y 4)
    expect(checkApproxAndSigFigs(0.32, 18.07, [0, 0, 0, 1, 1]).ok).toBe(true);
    expect(checkApproxAndSigFigs(0.31, 18.07, [0, 0, 0, 1, 1]).message).toMatch(/0,32/);
    expect(checkApproxAndSigFigs(0.32, 18.08, [0, 0, 0, 1, 1]).message).toMatch(/18,07/);
    expect(checkApproxAndSigFigs(0.32, 18.07, [1, 0, 0, 1, 1]).message).toMatch(/ceros a la izquierda/);
    expect(checkApproxAndSigFigs(0.32, 18.07, [0, 0, 0, 1, 0]).message).toMatch(/2 cifras significativas/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n4a-09", A09],
      ["n4a-10", A10],
      ["n4a-11", A11],
      ["n4a-12", A12],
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
      ["n4a-09", A09],
      ["n4a-10", A10],
      ["n4a-11", A11],
      ["n4a-12", A12],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
