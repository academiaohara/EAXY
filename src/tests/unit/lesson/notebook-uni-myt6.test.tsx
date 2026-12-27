import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import F01 from "@/components/lesson/notebook/uni-myt/F01Estado";
import F02 from "@/components/lesson/notebook/uni-myt/F02Trabajo";
import F03 from "@/components/lesson/notebook/uni-myt/F03Principio";
import F04 from "@/components/lesson/notebook/uni-myt/F04Calores";
import F05 from "@/components/lesson/notebook/uni-myt/F05Isobaro";
import F06 from "@/components/lesson/notebook/uni-myt/F06Isotermo";
import F07 from "@/components/lesson/notebook/uni-myt/F07Adiabatico";
import F08 from "@/components/lesson/notebook/uni-myt/F08Ciclos";
import {
  F01_DOUBTS, F02_DOUBTS, F03_DOUBTS, F04_DOUBTS, F05_DOUBTS, F06_DOUBTS, F07_DOUBTS, F08_DOUBTS,
} from "@/components/lesson/notebook/uni-myt/tema6-dudas";
import {
  checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8,
} from "@/components/lesson/notebook/uni-myt/tema6";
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
  ["myt6-01", F01, F01_DOUBTS],
  ["myt6-02", F02, F02_DOUBTS],
  ["myt6-03", F03, F03_DOUBTS],
  ["myt6-04", F04, F04_DOUBTS],
  ["myt6-05", F05, F05_DOUBTS],
  ["myt6-06", F06, F06_DOUBTS],
  ["myt6-07", F07, F07_DOUBTS],
  ["myt6-08", F08, F08_DOUBTS],
] as const;
const SHEETS = 5;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};

describe("University; Mecánica y Termodinámica; Tema 6 Gases ideales y primer principio", () => {
  it("el tema 6 abre sus ocho libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "mecanica-termodinamica")!.topics.find((t) => t.slug === "tema-6")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("mecanica-termodinamica", "tema-6", "adiabatico")?.lesson.notebook).toBe("myt6-07");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(SHEETS);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos", () => {
    expect(checkR1(4).ok).toBe(true);
    expect(checkR2(4).ok).toBe(true);
    expect(checkR3(700).ok).toBe(true);
    expect(checkR4(800).ok).toBe(true);
    expect(checkR5([4, 1.5]).ok).toBe(true);
    expect(checkR6([6, 2]).ok).toBe(true);
    expect(checkR7(15).ok).toBe(true);
    expect(checkR8([4, 2]).ok).toBe(true);
    expect(checkR1(3).ok).toBe(false);
    expect(checkR1(8).ok).toBe(false);
    expect(checkR1(6).ok).toBe(false);
    expect(checkR2(3).ok).toBe(false);
    expect(checkR2(5).ok).toBe(false);
    expect(checkR3(300).ok).toBe(false);
    expect(checkR3(-700).ok).toBe(false);
    expect(checkR4(1100).ok).toBe(false);
    expect(checkR4(0).ok).toBe(false);
    expect(checkR4(900).ok).toBe(false);
    expect(checkR5([4, 2]).ok).toBe(false);
    expect(checkR5([3, 1.5]).ok).toBe(false);
    expect(checkR5([4, 3]).ok).toBe(false);
    expect(checkR6([6, 6]).ok).toBe(false);
    expect(checkR6([4, 3]).ok).toBe(false);
    expect(checkR6([6, 3]).ok).toBe(false);
    expect(checkR7(14).ok).toBe(false);
    expect(checkR7(16).ok).toBe(false);
    expect(checkR7(20).ok).toBe(false);
    expect(checkR8([3, 3]).ok).toBe(false);
    expect(checkR8([8, 1.5]).ok).toBe(false);
    expect(checkR8([4, 3]).ok).toBe(false);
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
    solve("myt6-01", F01, () => press(/^Volumen del gas/, "ArrowDown", 2));
    solve("myt6-02", F02, () => press(/^Volumen al que baja la presión/, "ArrowRight", 2));
    solve("myt6-03", F03, () => press(/^Trabajo:/, "ArrowRight", 6));
    solve("myt6-04", F04, () => press(/^Separación entre energía interna y trabajo/, "ArrowRight", 6));
    solve("myt6-05", F05, () => {
      press(/^Estado B/, "ArrowRight", 1);
      press(/^Estado C/, "ArrowDown", 2);
    });
    solve("myt6-06", F06, () => {
      press(/^Estado B/, "ArrowRight", 2);
      press(/^Estado B/, "ArrowDown", 2);
    });
    solve("myt6-07", F07, () => press(/^Presión final/, "ArrowDown", 15));
    solve("myt6-08", F08, () => {
      press(/^Estado C/, "ArrowLeft", 2);
      press(/^Estado C/, "ArrowDown", 2);
    });
  }, 60_000);
});
