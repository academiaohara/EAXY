import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A17Irracionales, {
  INITIAL_IRR,
  checkIrracionales,
  type IrrChoice,
} from "@/components/lesson/notebook/eso4a/A17Irracionales";
import A18RealesRecta, { checkRealesRecta } from "@/components/lesson/notebook/eso4a/A18RealesRecta";
import A19RaicesRadicales, {
  INITIAL_RAICES,
  checkRaicesRadicales,
} from "@/components/lesson/notebook/eso4a/A19RaicesRadicales";
import A20FormaExponencial, { checkFormaExponencial } from "@/components/lesson/notebook/eso4a/A20FormaExponencial";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 03 Números reales (lecciones 1–4)", () => {
  it("las cuatro primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("numeros-irracionales-4eso")).toBe("n4a-17");
    expect(notebookTopicForLesson("numeros-reales-recta-4eso")).toBe("n4a-18");
    expect(notebookTopicForLesson("raices-radicales-4eso")).toBe("n4a-19");
    expect(notebookTopicForLesson("forma-exponencial-radicales-4eso")).toBe("n4a-20");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A17: clasificar racionales e irracionales
    expect(checkIrracionales(INITIAL_IRR).ok).toBe(false);
    const validIrr: IrrChoice[] = ["Q", "Q", "Q", "I", "I", "I"];
    expect(checkIrracionales(validIrr).ok).toBe(true);
    const periodicWrong: IrrChoice[] = ["Q", "I", "Q", "I", "I", "I"];
    expect(checkIrracionales(periodicWrong).ok).toBe(false);
    expect(checkIrracionales(periodicWrong).message).toMatch(/1,7̂/);
    const rootExactWrong: IrrChoice[] = ["Q", "Q", "I", "I", "I", "I"];
    expect(checkIrracionales(rootExactWrong).message).toMatch(/√49 = 7/);

    // A18: construir √5 = √(2² + 1²) y situar −√3 ≈ −1,7
    expect(checkRealesRecta(1, 1, -1.0).ok).toBe(false);
    expect(checkRealesRecta(2, 1, -1.7).ok).toBe(true);
    expect(checkRealesRecta(1, 2, -1.7).ok).toBe(true);
    expect(checkRealesRecta(2, 1, -1.8).ok).toBe(false);
    expect(checkRealesRecta(2, 1, -1.8).message).toMatch(/−1,7/);

    // A19: √16 = 4, ³√(−27) = −3, ⁵√(−32) = −2, ⁴√(−16) ∄ en ℝ
    expect(checkRaicesRadicales(INITIAL_RAICES).ok).toBe(false);
    expect(checkRaicesRadicales([4, -3, -2, "no"]).ok).toBe(true);
    expect(checkRaicesRadicales([-4, -3, -2, "no"]).message).toMatch(/positiva/);
    expect(checkRaicesRadicales([4, -3, -2, -2]).message).toMatch(/no existe en ℝ/);

    // A20: ⁴√(81³) = 81^(3/4) = 27
    expect(checkFormaExponencial(4, 3, 12).ok).toBe(false);
    expect(checkFormaExponencial(4, 3, 27).message).toMatch(/intercambiado/);
    expect(checkFormaExponencial(3, 4, 12).message).toMatch(/27/);
    expect(checkFormaExponencial(3, 4, 27).ok).toBe(true);
  });

  it("los cuatro retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n4a-17", A17Irracionales],
      ["n4a-18", A18RealesRecta],
      ["n4a-19", A19RaicesRadicales],
      ["n4a-20", A20FormaExponencial],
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
      ["n4a-17", A17Irracionales],
      ["n4a-18", A18RealesRecta],
      ["n4a-19", A19RaicesRadicales],
      ["n4a-20", A20FormaExponencial],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
