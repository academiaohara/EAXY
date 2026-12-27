import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import P01 from "@/components/lesson/notebook/uni-pcp/P01Formular";
import P02 from "@/components/lesson/notebook/uni-pcp/P02Grafica";
import P03 from "@/components/lesson/notebook/uni-pcp/P03Clasicos";
import P04 from "@/components/lesson/notebook/uni-pcp/P04Binarias";
import P05 from "@/components/lesson/notebook/uni-pcp/P05Disyuncion";
import P06 from "@/components/lesson/notebook/uni-pcp/P06Pareto";
import P07 from "@/components/lesson/notebook/uni-pcp/P07Metas";
import P08 from "@/components/lesson/notebook/uni-pcp/P08Solver";
import P09 from "@/components/lesson/notebook/uni-pcp/P09Tramos";
import {
  L2_BOX, L2_CONSTRAINTS, L2_OBJECTIVE, L6_CHALLENGE, L6_POINTS,
  TRAMO_LINES, TRAMOS, checkL2, checkL6, checkTramos, feasible, optimum, paretoSet, weakParetoSet,
} from "@/components/lesson/notebook/uni-pcp/lp";
import {
  P01_DOUBTS, P02_DOUBTS, P03_DOUBTS, P04_DOUBTS, P05_DOUBTS, P06_DOUBTS, P07_DOUBTS, P08_DOUBTS, P09_DOUBTS,
} from "@/components/lesson/notebook/uni-pcp/tema7-dudas";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityCourseLabel, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-pcp/ModelosLinealesEjercicios";
import { MODELOS_FIGURES } from "@/components/lesson/notebook/ejercicios/uni-pcp/ModelosApuntes";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto o null, dudas por hoja] */
const LESSONS = [
  ["pcp7-01", P01, 4, null, P01_DOUBTS],
  ["pcp7-02", P02, 6, 5, P02_DOUBTS],
  ["pcp7-03", P03, 6, null, P03_DOUBTS],
  ["pcp7-04", P04, 6, null, P04_DOUBTS],
  ["pcp7-05", P05, 6, null, P05_DOUBTS],
  ["pcp7-09", P09, 6, 5, P09_DOUBTS],
  ["pcp7-06", P06, 5, 4, P06_DOUBTS],
  ["pcp7-07", P07, 4, null, P07_DOUBTS],
  ["pcp7-08", P08, 4, null, P08_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Planificación de la Producción; Tema 1 Modelos lineales", () => {
  it("el catálogo es de máster, con 8 temas sin cuatrimestre, y el tema 1 abre sus nueve libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "planificacion-produccion")!;
    expect(universityCourseLabel(subject)).toBe("1.º de máster");
    expect(subject.topics).toHaveLength(8);
    expect(subject.topics.every((t) => t.term === undefined)).toBe(true);
    const tema7 = subject.topics.find((t) => t.slug === "tema-1")!;
    expect(tema7.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("planificacion-produccion", "tema-1", "resolucion-grafica")?.lesson.notebook).toBe("pcp7-02");
  });

  it("cada hoja tiene su lista de dudas", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cálculos de programación lineal", () => {
    const region = feasible(L2_CONSTRAINTS, L2_BOX.xmax, L2_BOX.ymax);
    const best = optimum(L2_OBJECTIVE, region);
    expect(best.point.x).toBeCloseTo(4, 9);
    expect(best.point.y).toBeCloseTo(4, 9);
    expect(best.z).toBeCloseTo(20, 9);
    // Precio sombra de la máquina: con 13 h el óptimo pasa a (5; 3) y z a 21.
    const moved = L2_CONSTRAINTS.map((k) => (k.a === 2 && k.b === 1 ? { ...k, c: 13 } : k));
    expect(optimum(L2_OBJECTIVE, feasible(moved, L2_BOX.xmax, L2_BOX.ymax)).z).toBeCloseTo(21, 9);
    expect([...paretoSet(L6_POINTS, "max", "min")].sort((a, b) => a - b)).toEqual([0, 2, 4, 8]);
    expect(weakParetoSet(L6_POINTS, "max", "min")).toContain(5);
    expect([...paretoSet(L6_CHALLENGE, "max", "min")].sort((a, b) => a - b)).toEqual([2, 5, 8]);
  });

  it("la corrección de los retos", () => {
    expect(checkL2({ x: 2, y: 6 }).ok).toBe(true);
    expect(checkL2({ x: 4, y: 4 }).ok).toBe(false);
    expect(checkL2({ x: 6, y: 6 }).message).toMatch(/región factible/);
    expect(checkL6([2, 5, 8]).ok).toBe(true);
    expect(checkL6([2, 5]).ok).toBe(false);
    expect(checkL6([2, 5, 7, 8]).ok).toBe(false);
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
        expect(container.innerHTML).not.toMatch(/NaN|undefined/);
        cleanup();
      }
    }
  }, 30_000);

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven manipulándolo", () => {
    for (const [id, Lesson, , reto] of LESSONS) {
      if (reto === null) continue;
      openAt(id, reto);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }

    openAt("pcp7-02", 5);
    render(<P02 />);
    const point = () => screen.getByRole("button", { name: /^Punto/ });
    fireEvent.keyDown(point(), { key: "ArrowRight" });
    for (let k = 0; k < 5; k += 1) fireEvent.keyDown(point(), { key: "ArrowUp" });
    expect(point()).toHaveAccessibleName("Punto (2; 6)");
    expect(check()).toBe("true");
    cleanup();

    openAt("pcp7-06", 4);
    render(<P06 />);
    for (const i of [2, 5, 8]) fireEvent.click(screen.getByRole("button", { name: new RegExp(`^P${i + 1} \\(`) }));
    expect(check()).toBe("true");
    cleanup();

    openAt("pcp7-09", 5);
    render(<P09 />);
    fireEvent.click(screen.getByRole("button", { name: "Binaria del tramo 1: 0" }));
    fireEvent.click(screen.getByRole("button", { name: "Binaria del tramo 2: 0" }));
    // Σδᵢ = 1: al encender δ₂ se apaga δ₁.
    expect(screen.getByRole("button", { name: "Binaria del tramo 1: 0" })).toBeTruthy();
    // Con δ₃ = 0, x₃ no se mueve; x₂ no sale de su tramo [100; 120].
    fireEvent.click(screen.getByRole("button", { name: "Tramo 3: cantidad 10 más" }));
    for (let k = 0; k < 5; k += 1) fireEvent.click(screen.getByRole("button", { name: "Tramo 2: cantidad 10 más" }));
    expect(check()).toBe("false");
    for (let k = 0; k < 1; k += 1) fireEvent.click(screen.getByRole("button", { name: "Tramo 2: cantidad 10 menos" }));
    expect(check()).toBe("true");
  });

  it("las rectas de los tramos pasan por los puntos de corte", () => {
    for (const [i, { a, b }] of TRAMO_LINES.entries()) {
      expect(a * TRAMOS.c[i]! + b).toBe(TRAMOS.f[i]);
      expect(a * TRAMOS.c[i + 1]! + b).toBe(TRAMOS.f[i + 1]);
    }
    expect(checkTramos([false, true, true], [0, 110, 0]).ok).toBe(false);
    expect(checkTramos([true, false, false], [110, 0, 0]).ok).toBe(false);
    expect(checkTramos([false, true, false], [0, 110, 0]).ok).toBe(true);
  });

  it("ejercicios del tema", () => {
    expect(EXERCISES).toHaveLength(16);
    expect(MODELOS_FIGURES).toHaveLength(EXERCISES.length);
    for (const e of EXERCISES) if (e.source) expect(e.source).toMatch(/^Problemas de repaso; \d+$/);
  });

  it("las figuras de los ejercicios gráficos se dibujan en todos sus pasos", () => {
    for (const Figure of MODELOS_FIGURES) {
      if (!Figure) continue;
      for (let beat = 0; beat < 10; beat += 1) {
        const { container } = render(<Figure beat={beat} />);
        expect(container.innerHTML).not.toMatch(/NaN/);
        cleanup();
      }
    }
  });
});
