import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T19, { checkParcelaAlgebra } from "@/components/lesson/notebook/eso3/T19LenguajeAlgebraico";
import T20, { checkMonomioCociente3, pickDenMon3, pickNumMon3, type Mon3State } from "@/components/lesson/notebook/eso3/T20Monomios";
import T21, { checkPolynomialRoots3, evalPoly3 } from "@/components/lesson/notebook/eso3/T21Polinomios";
import T22, { checkPolyProduct3, formatPoly3 } from "@/components/lesson/notebook/eso3/T22OperarPolinomios";
import T23, { checkCommonFactor3 } from "@/components/lesson/notebook/eso3/T23FactorComun";
import T24, { checkIdentitySquare3 } from "@/components/lesson/notebook/eso3/T24IdentidadesNotables";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 04 Lenguaje algebraico", () => {
  it("las seis lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("lenguaje-algebraico-3eso")).toBe("n3e-19");
    expect(notebookTopicForLesson("monomios-3eso")).toBe("n3e-20");
    expect(notebookTopicForLesson("polinomios-3eso")).toBe("n3e-21");
    expect(notebookTopicForLesson("operar-polinomios-3eso")).toBe("n3e-22");
    expect(notebookTopicForLesson("factor-comun-3eso")).toBe("n3e-23");
    expect(notebookTopicForLesson("identidades-notables-3eso")).toBe("n3e-24");
  });

  it("validadores puros de los seis retos", () => {
    // T19: parcela 2x + 2y = 24 y x = 2y + 3 -> x = 9, y = 3
    expect(checkParcelaAlgebra(9, 3).ok).toBe(true);
    expect(checkParcelaAlgebra(6, 4).message).toMatch(/24 m/);
    expect(checkParcelaAlgebra(5, 7).message).toMatch(/2·7 \+ 3 = 17/);

    // T20: (18x^4 y^3) : (6x^2 y) = 3x^2 y^2
    const base: Mon3State = {
      num: [
        { b: "18", gone: false },
        { b: "x", gone: false },
        { b: "x", gone: false },
        { b: "x", gone: false },
        { b: "x", gone: false },
        { b: "y", gone: false },
        { b: "y", gone: false },
        { b: "y", gone: false },
      ],
      den: [
        { b: "6", gone: false },
        { b: "x", gone: false },
        { b: "x", gone: false },
        { b: "y", gone: false },
      ],
      sel: null,
      checked: false,
    };
    expect(checkMonomioCociente3(base).ok).toBe(false);
    expect(checkMonomioCociente3(base).message).toMatch(/18/);

    let s = pickNumMon3(base, 0); // 18 -> 3 · 6
    expect(checkMonomioCociente3(s).message).toMatch(/denominador/);
    s = pickNumMon3(s, 1); // 6 arriba
    s = pickDenMon3(s, 0); // 6 abajo
    s = pickNumMon3(s, 2); // x arriba
    s = pickDenMon3(s, 1); // x abajo
    s = pickNumMon3(s, 3); // x arriba
    s = pickDenMon3(s, 2); // x abajo
    s = pickNumMon3(s, 6); // y arriba
    s = pickDenMon3(s, 3); // y abajo
    expect(checkMonomioCociente3(s).ok).toBe(true);

    // T21: raíces de P(x) = x^2 - x - 6 -> -2 y 3
    expect(evalPoly3(-2)).toBe(0);
    expect(evalPoly3(3)).toBe(0);
    expect(checkPolynomialRoots3(-2, 3).ok).toBe(true);
    expect(checkPolynomialRoots3(3, -2).ok).toBe(true);
    expect(checkPolynomialRoots3(1, 3).message).toMatch(/P\(1\) = −6/);
    expect(checkPolynomialRoots3(-2, -2).message).toMatch(/otra raíz/);

    // T22: (2x - 1)(x + 3) = 2x^2 + 5x - 3
    expect(formatPoly3(2, 5, -3)).toBe("2x² + 5x − 3");
    expect(checkPolyProduct3(2, 5, -3).ok).toBe(true);
    expect(checkPolyProduct3(1, 5, -3).message).toMatch(/2x²/);
    expect(checkPolyProduct3(2, 6, -3).message).toMatch(/5x/);
    expect(checkPolyProduct3(2, 5, 3).message).toMatch(/−3/);

    // T23: 6x^2y + 9xy^2 + 3xy = 3xy(2x + 3y + 1)
    expect(checkCommonFactor3(3, 1, 1).ok).toBe(true);
    expect(checkCommonFactor3(3, 2, 1).message).toMatch(/x²/);
    expect(checkCommonFactor3(3, 1, 2).message).toMatch(/y²/);
    expect(checkCommonFactor3(2, 1, 1).message).toMatch(/no divide/);
    expect(checkCommonFactor3(1, 1, 1).message).toMatch(/m\.c\.d\./);
    expect(checkCommonFactor3(3, 0, 1).message).toMatch(/x/);

    // T24: (a + b)^2 = 64, 2ab = 24, a > b -> a = 6, b = 2
    expect(checkIdentitySquare3(6, 2).ok).toBe(true);
    expect(checkIdentitySquare3(4, 3).message).toMatch(/64/);
    expect(checkIdentitySquare3(7, 1).message).toMatch(/24/);
    expect(checkIdentitySquare3(2, 6).message).toMatch(/a > b/);
  });

  it("las seis hojas de reto no tienen campos de texto y muestran Comprobar construcción", () => {
    for (const [id, Lesson] of [
      ["n3e-19", T19],
      ["n3e-20", T20],
      ["n3e-21", T21],
      ["n3e-22", T22],
      ["n3e-23", T23],
      ["n3e-24", T24],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
