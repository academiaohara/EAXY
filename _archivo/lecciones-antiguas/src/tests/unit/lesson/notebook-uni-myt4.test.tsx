import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import D01 from "@/components/lesson/notebook/uni-myt/D01Centro";
import D02 from "@/components/lesson/notebook/uni-myt/D02Guldin";
import D03 from "@/components/lesson/notebook/uni-myt/D03Cantidad";
import D04 from "@/components/lesson/notebook/uni-myt/D04Equilibrio";
import D05 from "@/components/lesson/notebook/uni-myt/D05Vuelco";
import D06 from "@/components/lesson/notebook/uni-myt/D06Inercia";
import D07 from "@/components/lesson/notebook/uni-myt/D07Rotacion";
import D08 from "@/components/lesson/notebook/uni-myt/D08Energia";
import {
  D01_DOUBTS, D02_DOUBTS, D03_DOUBTS, D04_DOUBTS, D05_DOUBTS, D06_DOUBTS, D07_DOUBTS, D08_DOUBTS,
} from "@/components/lesson/notebook/uni-myt/tema4-dudas";
import {
  checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8,
} from "@/components/lesson/notebook/uni-myt/tema4";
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
  ["myt4-01", D01, D01_DOUBTS],
  ["myt4-02", D02, D02_DOUBTS],
  ["myt4-03", D03, D03_DOUBTS],
  ["myt4-04", D04, D04_DOUBTS],
  ["myt4-05", D05, D05_DOUBTS],
  ["myt4-06", D06, D06_DOUBTS],
  ["myt4-07", D07, D07_DOUBTS],
  ["myt4-08", D08, D08_DOUBTS],
] as const;
const SHEETS = 5;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};

describe("University; Mecánica y Termodinámica; Tema 4 Sólido rígido", () => {
  it("el tema 4 abre sus ocho libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "mecanica-termodinamica")!.topics.find((t) => t.slug === "tema-4")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("mecanica-termodinamica", "tema-4", "rotacion-poleas")?.lesson.notebook).toBe("myt4-07");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(SHEETS);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos", () => {
    expect(checkR1([4, 3]).ok).toBe(true);
    expect(checkR2(3).ok).toBe(true);
    expect(checkR3(-4).ok).toBe(true);
    expect(checkR4(5).ok).toBe(true);
    expect(checkR5(2).ok).toBe(true);
    expect(checkR6(50).ok).toBe(true);
    expect(checkR6(-50).ok).toBe(true);
    expect(checkR7(40).ok).toBe(true);
    expect(checkR8(120).ok).toBe(true);
    expect(checkR1([4, 1]).ok).toBe(false);
    expect(checkR1([2, 3]).ok).toBe(false);
    expect(checkR1([1, 2]).ok).toBe(false);
    expect(checkR2(1.5).ok).toBe(false);
    expect(checkR2(3.5).ok).toBe(false);
    expect(checkR3(2).ok).toBe(false);
    expect(checkR3(-3).ok).toBe(false);
    expect(checkR3(-6).ok).toBe(false);
    expect(checkR4(6).ok).toBe(false);
    expect(checkR4(4).ok).toBe(false);
    expect(checkR5(1.5).ok).toBe(false);
    expect(checkR5(2.5).ok).toBe(false);
    expect(checkR6(0).ok).toBe(false);
    expect(checkR6(75).ok).toBe(false);
    expect(checkR7(30).ok).toBe(false);
    expect(checkR7(10).ok).toBe(false);
    expect(checkR7(50).ok).toBe(false);
    expect(checkR8(80).ok).toBe(false);
    expect(checkR8(100).ok).toBe(false);
    expect(checkR8(140).ok).toBe(false);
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
    solve("myt4-01", D01, () => {
      press(/^Masa de 2 kg/, "ArrowRight", 3);
      press(/^Masa de 2 kg/, "ArrowUp", 1);
    });
    solve("myt4-02", D02, () => press(/^Centro del rectángulo/, "ArrowRight", 3));
    solve("myt4-03", D03, () => press(/^Velocidad del segundo bloque/, "ArrowLeft", 6));
    solve("myt4-04", D04, () => press(/^Bloque de 25 kg/, "ArrowLeft", 2));
    solve("myt4-05", D05, () => press(/^Altura del empuje/, "ArrowUp", 3));
    solve("myt4-06", D06, () => press(/^Eje de giro/, "ArrowRight", 2));
    solve("myt4-07", D07, () => press(/^Fuerza aplicada/, "ArrowDown", 4));
    solve("myt4-08", D08, () => press(/^Altura de salida/, "ArrowDown", 4));
  }, 60_000);
});
