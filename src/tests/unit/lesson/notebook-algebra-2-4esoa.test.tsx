import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A37, {
  checkPolyProduct4,
  formatPoly4Deg3,
} from "@/components/lesson/notebook/eso4a/A37ProductoPolinomios";
import A38, { checkCommonFactor4 } from "@/components/lesson/notebook/eso4a/A38FactorComun";
import A39, { checkFirstDegreeExpr4 } from "@/components/lesson/notebook/eso4a/A39ExpresionesPrimerGrado";
import A40, {
  checkSecondDegreeExpr4,
  formatPoly4Deg2,
} from "@/components/lesson/notebook/eso4a/A40ExpresionesSegundoGrado";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 05 Expresiones algebraicas (lecciones 5–8)", () => {
  it("las cuatro últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("producto-polinomios-4eso")).toBe("n4a-37");
    expect(notebookTopicForLesson("factor-comun-4eso")).toBe("n4a-38");
    expect(notebookTopicForLesson("expresiones-primer-grado-4eso")).toBe("n4a-39");
    expect(notebookTopicForLesson("expresiones-segundo-grado-4eso")).toBe("n4a-40");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A37: (x^2 - 3)(x + 1) - x(2x^2 + 5x) = -x^3 - 4x^2 - 3x - 3
    expect(formatPoly4Deg3(-1, -4, -3, -3)).toBe("−x³ − 4x² − 3x − 3");
    expect(checkPolyProduct4(-1, -4, -3, -3).ok).toBe(true);
    expect(checkPolyProduct4(1, -4, -3, -3).message).toMatch(/−x³/);
    expect(checkPolyProduct4(-1, 1, -3, -3).message).toMatch(/−4x²/);
    expect(checkPolyProduct4(-1, -4, 0, -3).message).toMatch(/−3x/);
    expect(checkPolyProduct4(-1, -4, -3, 3).message).toMatch(/−3/);

    // A38: 12x^4 - 18x^3 + 6x^2 = 6x^2(2x^2 - 3x + 1)
    expect(checkCommonFactor4(6, 2).ok).toBe(true);
    expect(checkCommonFactor4(6, 3).message).toMatch(/menor potencia/);
    expect(checkCommonFactor4(5, 2).message).toMatch(/no divide/);
    expect(checkCommonFactor4(3, 2).message).toMatch(/m\.c\.d\./);
    expect(checkCommonFactor4(6, 1).message).toMatch(/x²/);

    // A39: 20 * [3(x - 2)/4 - (2x - 4)/5 + 1] = 7x + 6
    expect(checkFirstDegreeExpr4(20, 7, 6).ok).toBe(true);
    expect(checkFirstDegreeExpr4(10, 7, 6).message).toMatch(/20/);
    expect(checkFirstDegreeExpr4(20, 5, 6).message).toMatch(/7x/);
    expect(checkFirstDegreeExpr4(20, 7, -14).message).toMatch(/\+6/);

    // A40: (x - 1)(x + 1) + (x - 2)^2 - 3 = 2x^2 - 4x
    expect(formatPoly4Deg2(2, -4, 0)).toBe("2x² − 4x");
    expect(checkSecondDegreeExpr4(2, -4, 0).ok).toBe(true);
    expect(checkSecondDegreeExpr4(1, -4, 0).message).toMatch(/2x²/);
    expect(checkSecondDegreeExpr4(2, 0, 0).message).toMatch(/−4x/);
    expect(checkSecondDegreeExpr4(2, -4, 1).message).toMatch(/= 0/);
  });

  it("los cuatro retos son 100 % manipulativos, sin campos de texto, y muestran la corrección", () => {
    for (const [id, Lesson] of [
      ["n4a-37", A37],
      ["n4a-38", A38],
      ["n4a-39", A39],
      ["n4a-40", A40],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      const btn = screen.getByRole("button", { name: "Comprobar construcción" });
      expect(btn).toBeInTheDocument();
      fireEvent.click(btn);
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
