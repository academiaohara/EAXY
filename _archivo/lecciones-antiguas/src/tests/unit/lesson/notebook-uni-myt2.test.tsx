import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import B01 from "@/components/lesson/notebook/uni-myt/B01Newton";
import B02 from "@/components/lesson/notebook/uni-myt/B02Plano";
import B03 from "@/components/lesson/notebook/uni-myt/B03Rozamiento";
import B04 from "@/components/lesson/notebook/uni-myt/B04Poleas";
import B05 from "@/components/lesson/notebook/uni-myt/B05Apilados";
import B06 from "@/components/lesson/notebook/uni-myt/B06Circular";
import B07 from "@/components/lesson/notebook/uni-myt/B07Muelles";
import B08 from "@/components/lesson/notebook/uni-myt/B08Angular";
import {
  B01_DOUBTS, B02_DOUBTS, B03_DOUBTS, B04_DOUBTS, B05_DOUBTS, B06_DOUBTS, B07_DOUBTS, B08_DOUBTS,
} from "@/components/lesson/notebook/uni-myt/tema2-dudas";
import {
  checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8,
} from "@/components/lesson/notebook/uni-myt/tema2";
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
  ["myt2-01", B01, B01_DOUBTS],
  ["myt2-02", B02, B02_DOUBTS],
  ["myt2-03", B03, B03_DOUBTS],
  ["myt2-04", B04, B04_DOUBTS],
  ["myt2-05", B05, B05_DOUBTS],
  ["myt2-06", B06, B06_DOUBTS],
  ["myt2-07", B07, B07_DOUBTS],
  ["myt2-08", B08, B08_DOUBTS],
] as const;
const SHEETS = 5;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};

describe("University; Mecánica y Termodinámica; Tema 2 Dinámica de la partícula", () => {
  it("el tema 2 abre sus ocho libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "mecanica-termodinamica")!.topics.find((t) => t.slug === "tema-2")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("mecanica-termodinamica", "tema-2", "muelles-oscilaciones")?.lesson.notebook).toBe("myt2-07");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(SHEETS);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos", () => {
    expect(checkR1([-2, 2]).ok).toBe(true);
    expect(checkR1([-3, 2]).ok).toBe(false);
    expect(checkR1([-2, 1]).ok).toBe(false);
    expect(checkR2(30).ok).toBe(true);
    expect(checkR2(60).ok).toBe(false);
    expect(checkR3(10, 15).ok).toBe(true);
    expect(checkR3(20, 15).ok).toBe(false);
    expect(checkR3(10, 20).ok).toBe(false);
    expect(checkR4(2).ok).toBe(true);
    expect(checkR4(4).ok).toBe(false);
    expect(checkR5(20).ok).toBe(true);
    expect(checkR5(18).ok).toBe(false);
    expect(checkR5(22).ok).toBe(false);
    expect(checkR6(8).ok).toBe(true);
    expect(checkR6(18).ok).toBe(false);
    expect(checkR7(15, 30).ok).toBe(true);
    expect(checkR7(15, 25).ok).toBe(false);
    expect(checkR7(10, 20).ok).toBe(false);
    expect(checkR8([-4, -2]).ok).toBe(true);
    expect(checkR8([-4, 2]).ok).toBe(false);
    expect(checkR8([-3, -2]).ok).toBe(false);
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
    solve("myt2-01", B01, () => {
      press(/^Punta de la fuerza/, "ArrowLeft", 1);
      press(/^Punta de la fuerza/, "ArrowUp", 3);
    });
    solve("myt2-02", B02, () => press(/^Inclinación del plano/, "ArrowDown", 3));
    solve("myt2-03", B03, () => {
      press(/^Rozamiento con 10 N/, "ArrowDown", 2);
      press(/^Rozamiento con 30 N/, "ArrowDown", 1);
    });
    solve("myt2-04", B04, () => press(/^A sube/, "ArrowUp", 2));
    solve("myt2-05", B05, () => press(/^Fuerza:/, "ArrowRight", 6));
    solve("myt2-06", B06, () => press(/^Normal hacia abajo/, "ArrowDown", 2));
    solve("myt2-07", B07, () => {
      press(/^Equilibrio:/, "ArrowDown", 2);
      press(/^Punto más bajo/, "ArrowDown", 2);
    });
    solve("myt2-08", B08, () => {
      press(/^Punta de la velocidad/, "ArrowLeft", 1);
      press(/^Punta de la velocidad/, "ArrowDown", 4);
    });
  }, 60_000);
});
