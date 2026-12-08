import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T10, {
  INITIAL_POWER_SIMPLIFY,
  checkPowersSimplify,
  pickPowerChip,
} from "@/components/lesson/notebook/eso3/T10OperacionesPotencias";
import T11, { checkNegExponents } from "@/components/lesson/notebook/eso3/T11ExponenteNegativo";
import T12, { checkRadicalsAndPowers } from "@/components/lesson/notebook/eso3/T12Raices";
import T13, { checkApproxAndError } from "@/components/lesson/notebook/eso3/T13AproximacionesErrores";
import T14, { checkScientificNotation } from "@/components/lesson/notebook/eso3/T14NotacionCientifica";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 02 Potencias y raíces", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("operaciones-potencias-3eso")).toBe("n3e-10");
    expect(notebookTopicForLesson("potencias-exponente-negativo-3eso")).toBe("n3e-11");
    expect(notebookTopicForLesson("raices-3eso")).toBe("n3e-12");
    expect(notebookTopicForLesson("aproximaciones-errores-3eso")).toBe("n3e-13");
    expect(notebookTopicForLesson("notacion-cientifica-3eso")).toBe("n3e-14");
  });

  it("validadores puros de las cinco lecciones", () => {
    // T10: partir 10, 10, 6, 6 en numerador y 15, 15 en denominador, y tachar 2², 3², 5²
    let s = INITIAL_POWER_SIMPLIFY;
    expect(checkPowersSimplify(s).ok).toBe(false);
    // Parte las 4 compuestas del numerador (siempre índice 0 porque quedan primero 10, luego 10, 6, 6)
    s = pickPowerChip(s, "num", 0); // [2, 5, 10, 6, 6]
    s = pickPowerChip(s, "num", 2); // [2, 5, 2, 5, 6, 6]
    s = pickPowerChip(s, "num", 4); // [2, 5, 2, 5, 2, 3, 6]
    s = pickPowerChip(s, "num", 6); // [2, 5, 2, 5, 2, 3, 2, 3]
    // Parte los dos 15 del denominador
    s = pickPowerChip(s, "den", 2); // [2, 2, 3, 5, 15]
    s = pickPowerChip(s, "den", 4); // [2, 2, 3, 5, 3, 5]
    // Tacha cada elemento del denominador con un primo igual del numerador
    s = pickPowerChip(s, "den", 0); // 2
    s = pickPowerChip(s, "num", 0);
    s = pickPowerChip(s, "den", 1); // 2
    s = pickPowerChip(s, "num", 2);
    s = pickPowerChip(s, "den", 2); // 3
    s = pickPowerChip(s, "num", 5);
    s = pickPowerChip(s, "den", 3); // 5
    s = pickPowerChip(s, "num", 1);
    s = pickPowerChip(s, "den", 4); // 3
    s = pickPowerChip(s, "num", 7);
    s = pickPowerChip(s, "den", 5); // 5
    s = pickPowerChip(s, "num", 3);
    expect(checkPowersSimplify(s).ok).toBe(true);
    expect(checkPowersSimplify(s).message).toMatch(/2² = 4/);

    // T11: (-7/5)⁰ = 1, 2⁻² = 0,25, (2/3)⁻² = 2,25
    expect(checkNegExponents([1, 0.25, 2.25]).ok).toBe(true);
    expect(checkNegExponents([-1, 0.25, 2.25]).ok).toBe(false);
    expect(checkNegExponents([1, -0.25, 2.25]).message).toMatch(/no cambia el signo/);
    expect(checkNegExponents([1, 0.25, 1.5]).message).toMatch(/2,25/);

    // T12: √(25/4) = 2,5, ∛(8²) = 4, 16^(3/4) = 8
    expect(checkRadicalsAndPowers([2.5, 4, 8]).ok).toBe(true);
    expect(checkRadicalsAndPowers([3, 4, 8]).message).toMatch(/2,5/);
    expect(checkRadicalsAndPowers([2.5, 2, 8]).message).toMatch(/4/);
    expect(checkRadicalsAndPowers([2.5, 4, 6]).message).toMatch(/8/);

    // T13: 4,36 -> 4,4 y E_a = 0,04
    expect(checkApproxAndError(4.4, 0.04).ok).toBe(true);
    expect(checkApproxAndError(4.3, 0.04).message).toMatch(/4,4 cm/);
    expect(checkApproxAndError(4.4, 0.06).message).toMatch(/0,04 cm/);

    // T14: 27 800 000 = 2,78 · 10⁷ y 0,00057 = 5,7 · 10⁻⁴
    expect(checkScientificNotation(0, 7, 4, -4).ok).toBe(true);
    expect(checkScientificNotation(1, 7, 4, -4).message).toMatch(/2,78/);
    expect(checkScientificNotation(0, 6, 4, -4).message).toMatch(/7/);
    expect(checkScientificNotation(0, 7, 3, -4).message).toMatch(/5,7/);
    expect(checkScientificNotation(0, 7, 4, 4).message).toMatch(/−4/);
  });

  it("los cinco retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n3e-10", T10],
      ["n3e-11", T11],
      ["n3e-12", T12],
      ["n3e-13", T13],
      ["n3e-14", T14],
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
      ["n3e-10", T10],
      ["n3e-11", T11],
      ["n3e-12", T12],
      ["n3e-13", T13],
      ["n3e-14", T14],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
