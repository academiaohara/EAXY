import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import S01 from "@/components/lesson/notebook/uni-calc/S01Sucesiones";
import S02 from "@/components/lesson/notebook/uni-calc/S02Monotonas";
import S03 from "@/components/lesson/notebook/uni-calc/S03Limites";
import S04 from "@/components/lesson/notebook/uni-calc/S04Series";
import S05 from "@/components/lesson/notebook/uni-calc/S05Positivas";
import S06 from "@/components/lesson/notebook/uni-calc/S06Cociente";
import S07 from "@/components/lesson/notebook/uni-calc/S07Alternadas";
import S08 from "@/components/lesson/notebook/uni-calc/S08Potencias";
import S09 from "@/components/lesson/notebook/uni-calc/S09Taylor";
import {
  S01_DOUBTS, S02_DOUBTS, S03_DOUBTS, S04_DOUBTS, S05_DOUBTS, S06_DOUBTS, S07_DOUBTS, S08_DOUBTS, S09_DOUBTS,
} from "@/components/lesson/notebook/uni-calc/tema3-dudas";
import {
  checkS1, checkS2, checkS3, checkS4, checkS5, checkS6, checkS7, checkS8, checkS9,
  aS1, aS2, areaS5, cotaS9, parcialS4, parcialS7, parcialS8, fS8, sumaS4, taylorS9, SUMA_S7,
} from "@/components/lesson/notebook/uni-calc/tema3";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto, dudas por hoja] */
const LESSONS = [
  ["cal3-01", S01, 5, 4, S01_DOUBTS],
  ["cal3-02", S02, 5, 4, S02_DOUBTS],
  ["cal3-03", S03, 5, 4, S03_DOUBTS],
  ["cal3-04", S04, 5, 4, S04_DOUBTS],
  ["cal3-05", S05, 5, 4, S05_DOUBTS],
  ["cal3-06", S06, 5, 4, S06_DOUBTS],
  ["cal3-07", S07, 5, 4, S07_DOUBTS],
  ["cal3-08", S08, 5, 4, S08_DOUBTS],
  ["cal3-09", S09, 5, 4, S09_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const click = (name: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.click(screen.getByRole("button", { name }));
};

describe("University; Cálculo; Tema 3 Sucesiones y series", () => {
  it("el tema 3 abre sus nueve libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "calculo")!.topics.find((t) => t.slug === "tema-3")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("calculo", "tema-3", "series-potencias")?.lesson.notebook).toBe("cal3-08");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cuentas de los retos", () => {
    expect(Math.abs(aS1(11) - 2)).toBeLessThan(0.1);
    expect(Math.abs(aS1(10) - 2)).toBeCloseTo(0.1, 9);
    expect(aS2(30)).toBeCloseTo(2, 6);
    expect(parcialS4(0.75)(200)).toBeCloseTo(sumaS4(0.75), 9);
    expect(sumaS4(0.75)).toBeCloseTo(4, 9);
    expect(areaS5(2)).toBe(1);
    expect(areaS5(1)).toBeNull();
    expect(Math.abs(parcialS7(10) - SUMA_S7)).toBeLessThan(1 / 11);
    expect(parcialS8(200)(2.5)).toBeCloseTo(fS8(2.5), 6);
    expect(cotaS9(3)).toBeGreaterThan(0.001);
    expect(cotaS9(4)).toBeLessThan(0.001);
    expect(Math.abs(taylorS9(4)(0.5) - Math.atan(0.5))).toBeLessThan(cotaS9(4));
  });

  it("la corrección de los retos", () => {
    expect(checkS1(10).ok).toBe(true);
    expect(checkS1(9).ok).toBe(false);
    expect(checkS1(11).ok).toBe(false);
    expect(checkS2(2).ok).toBe(true);
    expect(checkS2(2.5).ok).toBe(false);
    expect(checkS3(2).ok).toBe(true);
    expect(checkS3(1.5).ok).toBe(false);
    expect(checkS4(0.75).ok).toBe(true);
    expect(checkS4(0.8).ok).toBe(false);
    expect(checkS5(2).ok).toBe(true);
    expect(checkS5(1).ok).toBe(false);
    expect(checkS6(1.5).ok).toBe(true);
    expect(checkS6(1).ok).toBe(false);
    expect(checkS6(2).ok).toBe(false);
    expect(checkS7(10).ok).toBe(true);
    expect(checkS7(9).ok).toBe(false);
    expect(checkS8(4).ok).toBe(true);
    expect(checkS8(4.25).ok).toBe(false);
    expect(checkS9(4).ok).toBe(true);
    expect(checkS9(3).ok).toBe(false);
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
        expect(container.innerHTML, `${id} hoja ${page + 1}`).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    }
  }, 60_000);

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven manipulándolo", () => {
    for (const [id, Lesson, , reto] of LESSONS) {
      openAt(id, reto);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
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
    solve("cal3-01", S01, () => click("Subir n₀", 6));
    solve("cal3-02", S02, () => press(/^Altura de la recta/, "ArrowUp", 4));
    solve("cal3-03", S03, () => click("Subir k", 3));
    solve("cal3-04", S04, () => click("Subir r", 5));
    solve("cal3-05", S05, () => click("Subir p", 2));
    solve("cal3-06", S06, () => click("Subir c", 2));
    solve("cal3-07", S07, () => click("Más términos", 7));
    solve("cal3-08", S08, () => press(/^Extremo derecho/, "ArrowRight", 8));
    solve("cal3-09", S09, () => click("Más términos", 3));
  }, 60_000);
});
