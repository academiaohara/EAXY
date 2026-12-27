import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import C01 from "@/components/lesson/notebook/uni-myt/C01Trabajo";
import C02 from "@/components/lesson/notebook/uni-myt/C02Potencia";
import C03 from "@/components/lesson/notebook/uni-myt/C03Conservativas";
import C04 from "@/components/lesson/notebook/uni-myt/C04Cinetica";
import C05 from "@/components/lesson/notebook/uni-myt/C05Mecanica";
import C06 from "@/components/lesson/notebook/uni-myt/C06Rozamiento";
import C07 from "@/components/lesson/notebook/uni-myt/C07Pistas";
import C08 from "@/components/lesson/notebook/uni-myt/C08Encadenados";
import {
  C01_DOUBTS, C02_DOUBTS, C03_DOUBTS, C04_DOUBTS, C05_DOUBTS, C06_DOUBTS, C07_DOUBTS, C08_DOUBTS,
} from "@/components/lesson/notebook/uni-myt/tema3-dudas";
import {
  checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8,
} from "@/components/lesson/notebook/uni-myt/tema3";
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
  ["myt3-01", C01, C01_DOUBTS],
  ["myt3-02", C02, C02_DOUBTS],
  ["myt3-03", C03, C03_DOUBTS],
  ["myt3-04", C04, C04_DOUBTS],
  ["myt3-05", C05, C05_DOUBTS],
  ["myt3-06", C06, C06_DOUBTS],
  ["myt3-07", C07, C07_DOUBTS],
  ["myt3-08", C08, C08_DOUBTS],
] as const;
const SHEETS = 5;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};

describe("University; Mecánica y Termodinámica; Tema 3 Trabajo y energía", () => {
  it("el tema 3 abre sus ocho libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "mecanica-termodinamica")!.topics.find((t) => t.slug === "tema-3")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("mecanica-termodinamica", "tema-3", "pistas-circulares")?.lesson.notebook).toBe("myt3-07");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(SHEETS);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos", () => {
    expect(checkR1([-3, 4]).ok).toBe(true);
    expect(checkR2(3).ok).toBe(true);
    expect(checkR3(6, 2).ok).toBe(true);
    expect(checkR4(-4).ok).toBe(true);
    expect(checkR5(60, 40).ok).toBe(true);
    expect(checkR6(6).ok).toBe(true);
    expect(checkR7(5).ok).toBe(true);
    expect(checkR8(40).ok).toBe(true);
    expect(checkR1([-3, 2]).ok).toBe(false);
    expect(checkR1([3, 4]).ok).toBe(false);
    expect(checkR1([-3, -4]).ok).toBe(false);
    expect(checkR2(4).ok).toBe(false);
    expect(checkR3(2, 6).ok).toBe(false);
    expect(checkR3(6, 4).ok).toBe(false);
    expect(checkR4(-3).ok).toBe(false);
    expect(checkR4(-5).ok).toBe(false);
    expect(checkR5(100, 40).ok).toBe(false);
    expect(checkR5(60, 20).ok).toBe(false);
    expect(checkR6(3).ok).toBe(false);
    expect(checkR7(4).ok).toBe(false);
    expect(checkR7(5.5).ok).toBe(false);
    expect(checkR8(30).ok).toBe(false);
    expect(checkR8(50).ok).toBe(false);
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
    solve("myt3-01", C01, () => {
      press(/^Punta de la fuerza/, "ArrowLeft", 5);
      press(/^Punta de la fuerza/, "ArrowUp", 2);
    });
    solve("myt3-02", C02, () => press(/^Velocidad de subida/, "ArrowUp", 2));
    solve("myt3-03", C03, () => {
      press(/^Equilibrio estable/, "ArrowRight", 4);
      press(/^Equilibrio inestable/, "ArrowRight", 2);
    });
    solve("myt3-04", C04, () => press(/^Fuerza del segundo tramo/, "ArrowDown", 7));
    solve("myt3-05", C05, () => {
      press(/^Energía cinética en B/, "ArrowUp", 4);
      press(/^Energía potencial en B/, "ArrowUp", 2);
    });
    solve("myt3-06", C06, () => press(/^Se para a/, "ArrowRight", 4));
    solve("myt3-07", C07, () => press(/^Altura de salida/, "ArrowUp", 4));
    solve("myt3-08", C08, () => press(/^Compresión del muelle/, "ArrowLeft", 2));
  }, 60_000);
});
