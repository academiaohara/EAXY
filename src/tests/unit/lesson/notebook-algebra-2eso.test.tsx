import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E28, { checkGardenField } from "@/components/lesson/notebook/eso2/E28LenguajeAlgebraico";
import E29, { checkMonomialQuotient, pickDenChip, pickNumChip, type MonState } from "@/components/lesson/notebook/eso2/E29Monomios";
import E30, { checkPolynomialMat, formatPoly } from "@/components/lesson/notebook/eso2/E30Polinomios";
import E31, { checkPolySubtraction } from "@/components/lesson/notebook/eso2/E31OperacionesPolinomios";
import E32, { checkCommonFactor } from "@/components/lesson/notebook/eso2/E32FactorComun";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · 05 Álgebra", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("lenguaje-algebraico-2eso")).toBe("n2e-28");
    expect(notebookTopicForLesson("monomios-2eso")).toBe("n2e-29");
    expect(notebookTopicForLesson("polinomios-2eso")).toBe("n2e-30");
    expect(notebookTopicForLesson("operaciones-polinomios-2eso")).toBe("n2e-31");
    expect(notebookTopicForLesson("factor-comun-2eso")).toBe("n2e-32");
  });

  it("validadores puros de los cinco retos", () => {
    // E28: huerto 2x + 2y = 22 y x = 2y - 1 -> x = 7, y = 4
    expect(checkGardenField(7, 4).ok).toBe(true);
    expect(checkGardenField(5, 3).message).toMatch(/22 m/);
    expect(checkGardenField(6, 5).message).toMatch(/2 · 5 − 1 = 9/);

    // E29: (12x^3 y^2) : (4xy) = 3x^2 y
    const base: MonState = {
      num: [
        { b: "12", gone: false },
        { b: "x", gone: false },
        { b: "x", gone: false },
        { b: "x", gone: false },
        { b: "y", gone: false },
        { b: "y", gone: false },
      ],
      den: [
        { b: "4", gone: false },
        { b: "x", gone: false },
        { b: "y", gone: false },
      ],
      sel: null,
      checked: false,
    };
    expect(checkMonomialQuotient(base).ok).toBe(false);
    expect(checkMonomialQuotient(base).message).toMatch(/12/);

    let s = pickNumChip(base, 0); // parte 12 en 3 · 4
    expect(checkMonomialQuotient(s).message).toMatch(/denominador/);
    s = pickNumChip(s, 1); // elige 4
    s = pickDenChip(s, 0); // tacha 4
    s = pickNumChip(s, 2); // elige x
    s = pickDenChip(s, 1); // tacha x
    s = pickNumChip(s, 5); // elige y
    s = pickDenChip(s, 2); // tacha y
    expect(checkMonomialQuotient(s).ok).toBe(true);

    // E30: trinomio grado 2 (x2 > 0), término independiente -2, P(1) = 0
    expect(formatPoly(1, -3, 1)).toBe("x² − 3x + 1");
    expect(checkPolynomialMat(1, 1, -2).ok).toBe(true);
    expect(checkPolynomialMat(3, -1, -2).ok).toBe(true);
    expect(checkPolynomialMat(0, 2, -2).message).toMatch(/x²/);
    expect(checkPolynomialMat(1, 1, 1).message).toMatch(/−2/);
    expect(checkPolynomialMat(2, 0, -2).message).toMatch(/binomio/);
    expect(checkPolynomialMat(1, 2, -2).message).toMatch(/P\(1\)/);

    // E31: A - B con A = 2x^2 - 3x + 5 y B = x^2 - 5x + 2
    // −B = −x² + 5x − 2: parejas opuestas por columna (x²: 1, x: 3, 1: 2)
    expect(checkPolySubtraction([-1, 1, -1], [1, 3, 2]).ok).toBe(true);
    expect(checkPolySubtraction([1, 1, -1], [0, 0, 0]).message).toMatch(/cambiar de signo/);
    expect(checkPolySubtraction([-1, 1, -1], [1, 1, 2]).message).toMatch(/columna x quedan 2 parejas/);

    // E32: factor común 12x^2 + 18x = 6x(2x + 3)
    expect(checkCommonFactor(6, 1).ok).toBe(true);
    expect(checkCommonFactor(6, 2).message).toMatch(/x²/);
    expect(checkCommonFactor(4, 1).message).toMatch(/no divide/);
    expect(checkCommonFactor(3, 1).message).toMatch(/m\.c\.d\./);
    expect(checkCommonFactor(6, 0).message).toMatch(/también la x/);
    expect(checkCommonFactor(2, 1).message).toMatch(/6 y 9 aún comparten/);
    expect(checkCommonFactor(12, 1).message).toMatch(/18 : 12 no es exacta/);
  });

  it("los cinco retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-28", E28],
      ["n2e-29", E29],
      ["n2e-30", E30],
      ["n2e-31", E31],
      ["n2e-32", E32],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("factor común: las hojas 2 y 3 dibujan fichas y lotes, no cajas de texto", () => {
    openAt("n2e-32", 1);
    render(<E32 />);
    expect(screen.getByRole("img", { name: /rectángulo de altura 2x y base 2x \+ 3/ })).toBeInTheDocument();
    cleanup();
    openAt("n2e-32", 2);
    render(<E32 />);
    expect(screen.getByRole("img", { name: /Lotes de 37/ })).toBeInTheDocument();
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    for (const [id, Lesson] of [
      ["n2e-28", E28],
      ["n2e-29", E29],
      ["n2e-30", E30],
      ["n2e-31", E31],
      ["n2e-32", E32],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
