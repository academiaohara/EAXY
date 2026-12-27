import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import G01 from "@/components/lesson/notebook/uni-myt/G01Motor";
import G02 from "@/components/lesson/notebook/uni-myt/G02Inversa";
import G03 from "@/components/lesson/notebook/uni-myt/G03Segundo";
import G04 from "@/components/lesson/notebook/uni-myt/G04Carnot";
import G05 from "@/components/lesson/notebook/uni-myt/G05Teorema";
import G06 from "@/components/lesson/notebook/uni-myt/G06CarnotInverso";
import G07 from "@/components/lesson/notebook/uni-myt/G07Potencia";
import G08 from "@/components/lesson/notebook/uni-myt/G08Otros";
import {
  G01_DOUBTS, G02_DOUBTS, G03_DOUBTS, G04_DOUBTS, G05_DOUBTS, G06_DOUBTS, G07_DOUBTS, G08_DOUBTS,
} from "@/components/lesson/notebook/uni-myt/tema7-dudas";
import {
  checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8,
} from "@/components/lesson/notebook/uni-myt/tema7";
import SOLUTIONS from "@/components/lesson/notebook/solutions.json";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, dudas por hoja]; todas tienen cinco hojas y el reto en la última. */
const LESSONS = [
  ["myt7-01", G01, G01_DOUBTS],
  ["myt7-02", G02, G02_DOUBTS],
  ["myt7-03", G03, G03_DOUBTS],
  ["myt7-04", G04, G04_DOUBTS],
  ["myt7-05", G05, G05_DOUBTS],
  ["myt7-06", G06, G06_DOUBTS],
  ["myt7-07", G07, G07_DOUBTS],
  ["myt7-08", G08, G08_DOUBTS],
] as const;
const SHEETS = 5;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};

describe("University; Mecánica y Termodinámica; Tema 7 Segundo principio y máquinas térmicas", () => {
  it("el tema 7 abre sus ocho libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "mecanica-termodinamica")!.topics.find((t) => t.slug === "tema-7")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("mecanica-termodinamica", "tema-7", "potencia")?.lesson.notebook).toBe("myt7-07");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(SHEETS);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos", () => {
    expect(checkR1(800).ok).toBe(true);
    expect(checkR2(800).ok).toBe(true);
    expect(checkR3([false, true, true]).ok).toBe(true);
    expect(checkR4(3).ok).toBe(true);
    expect(checkR5(500).ok).toBe(true);
    expect(checkR6(100).ok).toBe(true);
    expect(checkR7(2.5).ok).toBe(true);
    expect(checkR8(100).ok).toBe(true);
    expect(checkR1(2400).ok).toBe(false);
    expect(checkR1(600).ok).toBe(false);
    expect(checkR1(1600).ok).toBe(false);
    expect(checkR2(600).ok).toBe(false);
    expect(checkR2(1200).ok).toBe(false);
    expect(checkR3([true, true, true]).ok).toBe(false);
    expect(checkR3([false, false, false]).ok).toBe(false);
    expect(checkR3([true, false, false]).ok).toBe(false);
    expect(checkR3([true, false, true]).ok).toBe(false);
    expect(checkR3([false, false, true]).ok).toBe(false);
    expect(checkR3([true, true, false]).ok).toBe(false);
    expect(checkR3([false, true, false]).ok).toBe(false);
    expect(checkR4(2.5).ok).toBe(false);
    expect(checkR4(4.5).ok).toBe(false);
    expect(checkR5(750).ok).toBe(false);
    expect(checkR5(420).ok).toBe(false);
    expect(checkR5(490).ok).toBe(false);
    expect(checkR6(90).ok).toBe(false);
    expect(checkR6(110).ok).toBe(false);
    expect(checkR7(2).ok).toBe(false);
    expect(checkR7(4).ok).toBe(false);
    expect(checkR8(200).ok).toBe(false);
    expect(checkR8(400).ok).toBe(false);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < SHEETS; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          expect(container.innerHTML, `${id} hoja ${page + 1}`).not.toMatch(/NaN|undefined|Infinity|katex-error/);
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  }, 60_000);

  it("ningún reto se aprueba sin tocar el dibujo; se resuelven manipulándolo y con la solución guardada", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 4);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      cleanup();
      localStorage.clear();

      openAt(id, 4);
      localStorage.setItem(notebookKey(id), JSON.stringify((SOLUTIONS as Record<string, unknown>)[id]));
      render(<Lesson />);
      expect(check(), `${id} con solutions.json`).toBe("true");
      cleanup();
      localStorage.clear();
    }

    const solve = (id: string, Lesson: () => React.ReactNode, act: () => void) => {
      openAt(id, 4);
      render(<Lesson />);
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("myt7-01", G01, () => press(/^Calor absorbido/, "ArrowLeft", 8));
    solve("myt7-02", G02, () => press(/^Calor cedido a la cocina/, "ArrowDown", 4));
    solve("myt7-03", G03, () => {
      for (const name of [/^calor de arriba/, /^trabajo/, /^calor de abajo/]) fireEvent.click(screen.getByRole("button", { name }));
    });
    solve("myt7-04", G04, () => press(/^Estado D/, "ArrowLeft", 3));
    solve("myt7-05", G05, () => press(/^Temperatura del foco caliente/, "ArrowDown", 15));
    solve("myt7-06", G06, () => press(/^Trabajo:/, "ArrowLeft", 20));
    solve("myt7-07", G07, () => press(/^Presión máxima/, "ArrowDown", 3));
    solve("myt7-08", G08, () => press(/^Volumen mínimo/, "ArrowDown", 6));
  }, 60_000);
});
