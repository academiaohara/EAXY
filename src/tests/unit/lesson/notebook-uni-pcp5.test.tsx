import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import C01 from "@/components/lesson/notebook/uni-pcp/C01Conceptos";
import C02 from "@/components/lesson/notebook/uni-pcp/C02Cpof";
import C03 from "@/components/lesson/notebook/uni-pcp/C03BillOfLabor";
import C04 from "@/components/lesson/notebook/uni-pcp/C04Listas";
import C05 from "@/components/lesson/notebook/uni-pcp/C05Perfiles";
import { billOfLabor, capacity, capacityLists, cpof, perUnit } from "@/components/lesson/notebook/uni-pcp/cap";
import { L2_CPOF, L3_BOL, L4_LOAD, L5_PROFILE, checkL4 } from "@/components/lesson/notebook/uni-pcp/tema5-datos";
import { C01_DOUBTS, C02_DOUBTS, C03_DOUBTS, C04_DOUBTS, C05_DOUBTS } from "@/components/lesson/notebook/uni-pcp/tema5-dudas";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-pcp/CapacidadEjercicios";
import { CAPACIDAD_FIGURES } from "@/components/lesson/notebook/ejercicios/uni-pcp/CapacidadApuntes";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const round = (m: number[][], d = 2) => m.map((row) => row.map((v) => Math.round(v * 10 ** d) / 10 ** d));

/** [id, lección, número de hojas, hoja del reto o null, dudas por hoja] */
const LESSONS = [
  ["pcp5-01", C01, 4, null, C01_DOUBTS],
  ["pcp5-02", C02, 4, null, C02_DOUBTS],
  ["pcp5-03", C03, 3, null, C03_DOUBTS],
  ["pcp5-04", C04, 5, 4, C04_DOUBTS],
  ["pcp5-05", C05, 4, null, C05_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Planificación de la Producción; Tema 5 Capacidad", () => {
  it("el tema 5 abre sus cinco libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "planificacion-produccion")!;
    const tema5 = subject.topics.find((t) => t.slug === "tema-5")!;
    expect(tema5.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("planificacion-produccion", "tema-5", "listas-capacidad")?.lesson.notebook).toBe("pcp5-04");
  });

  it("cada hoja tiene su lista de dudas", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("los cálculos coinciden con las soluciones de examen", () => {
    // Bill of Labor con componentes (dos células).
    const u = perUnit;
    const fp1 = billOfLabor([[u(30, 0.1, 100), u(10, 0.05, 100)], [0, u(20, 0.05, 40)], [u(30, 0.2, 600), 0]], [1, 1, 3]);
    const fp2 = billOfLabor([[u(25, 0.3, 50), 0], [u(30, 0.2, 600), 0]], [1, 5]);
    expect(round([fp1, fp2])).toEqual([[1.15, 0.7], [2.05, 0]]);
    const L = capacityLists([fp1, fp2], [[10000, 0, 30000, 20000], [15000, 5000, 10000, 25000]]);
    expect(round(L)).toEqual([[42250, 10250, 55000, 74250], [7000, 0, 21000, 14000]]);
    // Máquina visitada dos veces.
    const sku1 = billOfLabor([[u(5, 2.5, 10), 1.5], [u(15, 10, 5) + u(10, 15, 5), 5.5], [0, 15]], [1, 1, 3]);
    expect(sku1).toEqual([33, 52]);
    expect(capacityLists([sku1, [5, 0], [25, 10]], [[20, 0, 20, 0], [50, 50, 50, 50], [17, 0, 25, 22]])).toEqual([[1335, 250, 1535, 800], [1210, 0, 1290, 220]]);
    // CPOF.
    const c = cpof([0.25, 0.5], [[140, 160, 152, 0, 168, 200, 256, 112], [110, 120, 144, 166, 76, 110, 0, 118]], [[2460], [4045], [1032]]);
    expect(c.total).toEqual([90, 100, 110, 83, 80, 105, 64, 87]);
    expect(round(c.load, 1)[0]).toEqual([29.4, 32.6, 35.9, 27.1, 26.1, 34.3, 20.9, 28.4]);
    expect(capacity(28, 1, 1.2)).toBeCloseTo(33.6);
  });

  it("los números que cita la teoría", () => {
    expect(capacity(80, 0.9, 1.1)).toBeCloseTo(79.2);
    expect(L2_CPOF.total).toEqual([40, 60, 65, 40]);
    expect(L2_CPOF.load[0]![2]).toBeCloseTo(19.5);
    expect(L3_BOL).toEqual([7.5, 10]);
    expect(L4_LOAD).toEqual([[35, 45, 70, 30], [55, 60, 85, 40]]);
    expect(L5_PROFILE[0]).toEqual([40, 30, 50, 0]);
  });

  it("la corrección del reto", () => {
    expect(checkL4([]).ok).toBe(false);
    expect(checkL4([[0, 2]]).message).toMatch(/WC2 en la semana 3/);
    expect(checkL4([[0, 2], [1, 2], [1, 1]]).ok).toBe(true);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    }
  }, 30_000);

  it("el reto no se aprueba sin tocar el dibujo y se resuelve adelantando producción", () => {
    openAt("pcp5-04", 4);
    render(<C04 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "Adelantar P1 de la semana 3" }));
    fireEvent.click(screen.getByRole("button", { name: "Adelantar P2 de la semana 4" }));
    fireEvent.click(screen.getByRole("button", { name: "Deshacer el último" }));
    expect(check()).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "Adelantar P2 de la semana 3" }));
    fireEvent.click(screen.getByRole("button", { name: "Adelantar P2 de la semana 2" }));
    expect(check()).toBe("true");
  });

  it("ejercicios del tema", () => {
    expect(EXERCISES).toHaveLength(6);
    expect(CAPACIDAD_FIGURES).toHaveLength(EXERCISES.length);
    for (const e of EXERCISES) expect(e.source).toMatch(/^Problemas de repaso; \d+$/);
    for (const [k, e] of EXERCISES.entries()) expect(Boolean(CAPACIDAD_FIGURES[k])).toBe(e.steps.some((s) => s.fig));
  });

  it("las figuras de los ejercicios se dibujan", () => {
    for (const Figure of CAPACIDAD_FIGURES) {
      if (!Figure) continue;
      const { container } = render(<Figure beat={9} />);
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
      cleanup();
    }
  });
});
