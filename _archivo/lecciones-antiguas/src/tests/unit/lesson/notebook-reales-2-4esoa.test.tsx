import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A21, {
  INITIAL_EXTRACT_STATE,
  checkExtractFactors,
  pickInsideFactor,
  returnOutsideFactor,
} from "@/components/lesson/notebook/eso4a/A21ExtraerFactores";
import A22, { checkRadicalSum } from "@/components/lesson/notebook/eso4a/A22OperacionesRadicales";
import A23, { INITIAL_RATIONALIZE, checkRationalize } from "@/components/lesson/notebook/eso4a/A23Racionalizar";
import A24, { checkRealProblems } from "@/components/lesson/notebook/eso4a/A24ProblemasReales";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 03 Números reales (lecciones 5–8)", () => {
  it("las cuatro últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("simplificar-extraer-factores-4eso")).toBe("n4a-21");
    expect(notebookTopicForLesson("operaciones-radicales-4eso")).toBe("n4a-22");
    expect(notebookTopicForLesson("racionalizar-4eso")).toBe("n4a-23");
    expect(notebookTopicForLesson("problemas-numeros-reales-4eso")).toBe("n4a-24");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A21: √720 = √(16 · 9 · 5) → 12√5
    let s21 = INITIAL_EXTRACT_STATE;
    expect(checkExtractFactors(s21).ok).toBe(false);
    expect(checkExtractFactors(s21).message).toMatch(/16/);

    // Descomponer 16 -> [2, 2, 2, 2] y 9 -> [3, 3]
    s21 = pickInsideFactor(s21, 0); // [2, 2, 2, 2, 9, 5]
    s21 = pickInsideFactor(s21, 4); // [2, 2, 2, 2, 3, 3, 5]
    expect(checkExtractFactors(s21).ok).toBe(false);
    expect(checkExtractFactors(s21).message).toMatch(/pareja de 2/);

    // Extraer dos parejas de 2 y una de 3
    s21 = pickInsideFactor(s21, 0);
    s21 = pickInsideFactor(s21, 1);
    s21 = pickInsideFactor(s21, 2);
    s21 = pickInsideFactor(s21, 3);
    expect(checkExtractFactors(s21).message).toMatch(/pareja de 3/);

    s21 = pickInsideFactor(s21, 4);
    s21 = pickInsideFactor(s21, 5);
    expect(checkExtractFactors(s21).ok).toBe(true);
    expect(checkExtractFactors(s21).message).toMatch(/12√5/);

    // Devolver un factor deshace la pareja y vuelve a fallar
    const returned = returnOutsideFactor(s21, 0);
    expect(checkExtractFactors(returned).ok).toBe(false);

    // A22: √63 − 5√28 + √112 = 3√7 − 10√7 + 4√7 = −3√7
    expect(checkRadicalSum(3, -10, 4, -3).ok).toBe(true);
    expect(checkRadicalSum(1, -10, 4, -3).ok).toBe(false);
    expect(checkRadicalSum(1, -10, 4, -3).message).toMatch(/3√7/);
    expect(checkRadicalSum(3, -5, 4, -3).message).toMatch(/−10√7/);
    expect(checkRadicalSum(3, -10, 2, -3).message).toMatch(/4√7/);
    expect(checkRadicalSum(3, -10, 4, 3).message).toMatch(/−3/);

    // A23: 3/√2 · √2/√2 y 1/∛7 · (∛7)²/(∛7)²
    expect(checkRationalize(INITIAL_RATIONALIZE).ok).toBe(false);
    expect(checkRationalize({ n1: 0, d1: 1, n2: 2, d2: 2, checked: false }).message).toMatch(/cambias el valor/);
    expect(checkRationalize({ n1: 2, d1: 2, n2: 2, d2: 2, checked: false }).message).toMatch(/sigue dejando √2/);
    expect(checkRationalize({ n1: 1, d1: 1, n2: 1, d2: 1, checked: false }).message).toMatch(/cubo/);
    expect(checkRationalize({ n1: 1, d1: 1, n2: 2, d2: 2, checked: false }).ok).toBe(true);

    // A24: cateto c = 7 cm (para hipotenusa 25 cm con cateto 24 cm) y 5√5 = 5^(1,5)
    expect(checkRealProblems(7, 1.5).ok).toBe(true);
    expect(checkRealProblems(10, 1.5).ok).toBe(false);
    expect(checkRealProblems(10, 1.5).message).toMatch(/26/);
    expect(checkRealProblems(7, 1).ok).toBe(false);
    expect(checkRealProblems(7, 1).message).toMatch(/1,5/);
  });

  it("los cuatro retos se construyen manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n4a-21", A21],
      ["n4a-22", A22],
      ["n4a-23", A23],
      ["n4a-24", A24],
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
      ["n4a-21", A21],
      ["n4a-22", A22],
      ["n4a-23", A23],
      ["n4a-24", A24],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
