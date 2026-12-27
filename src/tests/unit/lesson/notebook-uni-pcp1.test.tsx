import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import F01 from "@/components/lesson/notebook/uni-pcp/F01Series";
import F02 from "@/components/lesson/notebook/uni-pcp/F02Alisado";
import F03 from "@/components/lesson/notebook/uni-pcp/F03Error";
import F04 from "@/components/lesson/notebook/uni-pcp/F04Regresion";
import F05 from "@/components/lesson/notebook/uni-pcp/F05BoxCox";
import F06 from "@/components/lesson/notebook/uni-pcp/F06HoltWinters";
import F07 from "@/components/lesson/notebook/uni-pcp/F07Causales";
import { errors, expSmoothing, firstOut, movingAverage, ols, quarterDummies, runningMad, seasonalFit, theilU, trackingSignal, unBoxCox } from "@/components/lesson/notebook/uni-pcp/prevision";
import { BEST_ALPHA, BEST_BETA, H_SIMPLE_BIAS, L3_LIMIT, L3_ST, L3_THEIL, LINE_FIT, PLOT_ANSWER, Q_MODEL, checkAlpha, checkBeta, checkLine, checkPlots, madOf } from "@/components/lesson/notebook/uni-pcp/tema1-datos";
import { F01_DOUBTS, F02_DOUBTS, F03_DOUBTS, F04_DOUBTS, F05_DOUBTS, F06_DOUBTS, F07_DOUBTS } from "@/components/lesson/notebook/uni-pcp/tema1-dudas";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-pcp/PrevisionEjercicios";
import { PREVISION_FIGURES } from "@/components/lesson/notebook/ejercicios/uni-pcp/PrevisionApuntes";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const round = (v: readonly number[], d: number) => v.map((x) => Math.round(x * 10 ** d) / 10 ** d);

/** [id, lección, número de hojas, dudas por hoja] */
const LESSONS = [
  ["pcp1-01", F01, 4, F01_DOUBTS],
  ["pcp1-02", F02, 5, F02_DOUBTS],
  ["pcp1-03", F03, 5, F03_DOUBTS],
  ["pcp1-06", F06, 6, F06_DOUBTS],
  ["pcp1-04", F04, 5, F04_DOUBTS],
  ["pcp1-07", F07, 6, F07_DOUBTS],
  ["pcp1-05", F05, 5, F05_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Planificación de la Producción; Tema 2 Previsión de la demanda", () => {
  it("el tema 2 abre sus siete libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "planificacion-produccion")!;
    const tema1 = subject.topics.find((t) => t.slug === "tema-2")!;
    expect(tema1.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("planificacion-produccion", "tema-2", "box-cox")?.lesson.notebook).toBe("pcp1-05");
  });

  it("cada hoja tiene su lista de dudas", () => {
    for (const [, , sheets, doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("los cálculos coinciden con las soluciones de examen", () => {
    // Alisado con α = 0,3 y señal de seguimiento.
    const y = [19500, 17100, 19166, 21230, 18659, 20563, 23888, 23932];
    const f = expSmoothing(y, 0.3, 19131);
    expect(round(f.slice(0, 8), 2)).toEqual([19131, 19241.7, 18599.19, 18769.23, 19507.46, 19252.92, 19645.95, 20918.56]);
    const e = errors(y, f);
    expect(round(runningMad(e), 2)).toEqual([369, 1255.35, 1025.84, 1384.57, 1277.35, 1282.8, 1705.55, 1869.04]);
    const st = trackingSignal(e);
    expect(round(st, 3)).toEqual([1, -1.412, -1.176, 0.906, 0.318, 1.338, 3.494, 4.8]);
    expect(firstOut(st, 3.5)).toBe(7);
    // U de Theil.
    const u = theilU([110, 107, 111, 112, 110, 109, 113], [106, 110, 108, 110, 113, 110, 110]);
    expect(round([u.mse, u.naive, u.u], 4)).toEqual([8.1429, 7.8333, 1.0196]);
    // Regresión trimestral de la serie elevada a 0,4: la salida del examen.
    const sales = [182, 127, 175, 196, 147, 123, 165, 175, 126, 116, 130, 150, 114, 109, 125, 130];
    const b = ols(sales.map((_, t) => [...quarterDummies((t % 4) + 1), t + 1]), sales.map((v) => v ** 0.4));
    expect(round(b, 4)).toEqual([8.5102, -0.6675, -1.0621, -0.3544, -0.0865]);
    const star = seasonalFit([8.5102, -0.6675, -1.0621, -0.3544, -0.0865], 19);
    expect(Math.round(star * 1e4) / 1e4).toBe(6.5123);
    expect(Math.round(unBoxCox(star, 0.4) * 100) / 100).toBe(108.23);
    // Modelo logarítmico: 100·b₁ ≈ 3,1 %.
    expect(Math.round((Math.exp(0.031) - 1) * 1e4) / 1e4).toBe(0.0315);
  });

  it("los números que cita la teoría", () => {
    expect(movingAverage([40, 45, 52, 47], 3).at(-1)).toBe(48);
    expect(BEST_ALPHA).toBe(4);
    expect(madOf(0.4)).toBeLessThan(madOf(0.3));
    expect(madOf(0.4)).toBeLessThan(madOf(0.5));
    expect(firstOut(L3_ST, L3_LIMIT)).toBe(8);
    expect(L3_THEIL.u).toBeGreaterThan(1);
    expect(round(LINE_FIT, 6)).toEqual([40, 5]);
    expect(Q_MODEL[1]).toBeGreaterThan(0);
    expect(Q_MODEL[3]).toBeLessThan(Q_MODEL[2]!);
  });

  it("la corrección de los retos", () => {
    expect(checkAlpha(9).ok).toBe(false);
    expect(checkAlpha(3).ok).toBe(false);
    expect(checkAlpha(4).ok).toBe(true);
    expect(checkLine(40, 5.5).ok).toBe(false);
    expect(checkLine(40, 5).ok).toBe(true);
    expect(BEST_BETA).toBe(5);
    expect(H_SIMPLE_BIAS).toBeGreaterThan(0);
    expect(checkBeta(4).ok).toBe(false);
    expect(checkBeta(5).ok).toBe(true);
    expect(checkPlots([0, 0, 0, 0]).ok).toBe(false);
    expect(checkPlots(PLOT_ANSWER).ok).toBe(true);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 8; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    }
  }, 30_000);

  it("el reto del mejor α se resuelve con los botones del dibujo", () => {
    openAt("pcp1-02", 4);
    render(<F02 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    const less = screen.getByRole("button", { name: "Alfa una décima menos" });
    for (let k = 0; k < 6; k += 1) fireEvent.click(less);
    expect(check()).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "Alfa una décima más" }));
    expect(check()).toBe("true");
  });

  it("el reto de la recta se resuelve moviendo ordenada y pendiente", () => {
    openAt("pcp1-04", 4);
    render(<F04 />);
    expect(check()).toBe("false");
    for (let k = 0; k < 3; k += 1) fireEvent.click(screen.getByRole("button", { name: "Ordenada más" }));
    expect(check()).toBe("false");
    for (let k = 0; k < 3; k += 1) fireEvent.click(screen.getByRole("button", { name: "Pendiente menos" }));
    expect(check()).toBe("true");
  });

  it("el reto del mejor β se resuelve con los botones del dibujo", () => {
    openAt("pcp1-06", 5);
    render(<F06 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    const more = screen.getByRole("button", { name: "Beta una décima más" });
    for (let k = 0; k < 3; k += 1) fireEvent.click(more);
    expect(check()).toBe("false");
    fireEvent.click(more);
    expect(check()).toBe("true");
  });

  it("el reto de los residuos se resuelve pulsando cada gráfico", () => {
    openAt("pcp1-07", 5);
    render(<F07 />);
    expect(check()).toBe("false");
    for (const [k, times] of PLOT_ANSWER.entries())
      for (let t = 0; t < times; t += 1) fireEvent.click(screen.getByRole("button", { name: new RegExp(`^Gráfico ${k + 1}: `) }));
    expect(screen.getByRole("button", { name: /^Gráfico 1: / })).toHaveAccessibleName("Gráfico 1: varianza constante");
    expect(check()).toBe("true");
  });

  it("ejercicios del tema", () => {
    expect(EXERCISES).toHaveLength(4);
    expect(PREVISION_FIGURES).toHaveLength(EXERCISES.length);
    for (const e of EXERCISES) expect(e.source).toMatch(/^Problemas de repaso; \d+$/);
    for (const [k, e] of EXERCISES.entries()) expect(Boolean(PREVISION_FIGURES[k])).toBe(e.steps.some((s) => s.fig));
  });

  it("las figuras de los ejercicios se dibujan", () => {
    for (const Figure of PREVISION_FIGURES) {
      if (!Figure) continue;
      const { container } = render(<Figure beat={9} />);
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
      cleanup();
    }
  });
});
