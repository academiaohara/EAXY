import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E01 from "@/components/lesson/notebook/uni-myt/E01Escalas";
import E02 from "@/components/lesson/notebook/uni-myt/E02Dilatacion";
import E03 from "@/components/lesson/notebook/uni-myt/E03Liquidos";
import E04 from "@/components/lesson/notebook/uni-myt/E04Calor";
import E05 from "@/components/lesson/notebook/uni-myt/E05Mezclas";
import E06 from "@/components/lesson/notebook/uni-myt/E06Calorimetro";
import E07 from "@/components/lesson/notebook/uni-myt/E07Fases";
import E08 from "@/components/lesson/notebook/uni-myt/E08Hielo";
import {
  E01_DOUBTS, E02_DOUBTS, E03_DOUBTS, E04_DOUBTS, E05_DOUBTS, E06_DOUBTS, E07_DOUBTS, E08_DOUBTS,
} from "@/components/lesson/notebook/uni-myt/tema5-dudas";
import {
  checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8,
} from "@/components/lesson/notebook/uni-myt/tema5";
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
  ["myt5-01", E01, E01_DOUBTS],
  ["myt5-02", E02, E02_DOUBTS],
  ["myt5-03", E03, E03_DOUBTS],
  ["myt5-04", E04, E04_DOUBTS],
  ["myt5-05", E05, E05_DOUBTS],
  ["myt5-06", E06, E06_DOUBTS],
  ["myt5-07", E07, E07_DOUBTS],
  ["myt5-08", E08, E08_DOUBTS],
] as const;
const SHEETS = 5;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};

describe("University; Mecánica y Termodinámica; Tema 5 Termometría y calorimetría", () => {
  it("el tema 5 abre sus ocho libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "mecanica-termodinamica")!.topics.find((t) => t.slug === "tema-5")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("mecanica-termodinamica", "tema-5", "cambios-fase")?.lesson.notebook).toBe("myt5-07");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(SHEETS);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos", () => {
    expect(checkR1(11).ok).toBe(true);
    expect(checkR2(6).ok).toBe(true);
    expect(checkR3(250).ok).toBe(true);
    expect(checkR4(60).ok).toBe(true);
    expect(checkR5(1.5).ok).toBe(true);
    expect(checkR6(36).ok).toBe(true);
    expect(checkR7([2, 10, 15]).ok).toBe(true);
    expect(checkR8(500).ok).toBe(true);
    expect(checkR1(7).ok).toBe(false);
    expect(checkR1(20).ok).toBe(false);
    expect(checkR2(5).ok).toBe(false);
    expect(checkR2(7).ok).toBe(false);
    expect(checkR2(12).ok).toBe(false);
    expect(checkR3(200).ok).toBe(false);
    expect(checkR3(300).ok).toBe(false);
    expect(checkR4(40).ok).toBe(false);
    expect(checkR4(100).ok).toBe(false);
    expect(checkR5(1).ok).toBe(false);
    expect(checkR5(3).ok).toBe(false);
    expect(checkR6(40).ok).toBe(false);
    expect(checkR6(60).ok).toBe(false);
    expect(checkR6(34).ok).toBe(false);
    expect(checkR7([4, 10, 15]).ok).toBe(false);
    expect(checkR7([2, 8, 15]).ok).toBe(false);
    expect(checkR7([2, 10, 20]).ok).toBe(false);
    expect(checkR8(400).ok).toBe(false);
    expect(checkR8(600).ok).toBe(false);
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
    solve("myt5-01", E01, () => press(/^Altura de la columna/, "ArrowDown", 9));
    solve("myt5-02", E02, () => press(/^Hueco entre los raíles/, "ArrowRight", 4));
    solve("myt5-03", E03, () => press(/^Volumen del depósito/, "ArrowDown", 3));
    solve("myt5-04", E04, () => press(/^Temperatura a los 2 minutos/, "ArrowDown", 4));
    solve("myt5-05", E05, () => press(/^Masa de agua caliente/, "ArrowDown", 3));
    solve("myt5-06", E06, () => press(/^Temperatura de equilibrio/, "ArrowDown", 12));
    solve("myt5-07", E07, () => {
      press(/^Fin del calentamiento del hielo/, "ArrowLeft", 2);
      press(/^Fin de la fusión/, "ArrowRight", 2);
      press(/^Llegada a 50 °C/, "ArrowLeft", 1);
    });
    solve("myt5-08", E08, () => press(/^Masa de hielo/, "ArrowUp", 3));
  }, 60_000);
});
