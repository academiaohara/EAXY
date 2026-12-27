import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A01 from "@/components/lesson/notebook/uni-myt/A01Dimensiones";
import A02 from "@/components/lesson/notebook/uni-myt/A02Vectores";
import A03 from "@/components/lesson/notebook/uni-myt/A03Intrinsecas";
import A04 from "@/components/lesson/notebook/uni-myt/A04Integrar";
import A05 from "@/components/lesson/notebook/uni-myt/A05Rectilineo";
import A06 from "@/components/lesson/notebook/uni-myt/A06Circular";
import A07 from "@/components/lesson/notebook/uni-myt/A07Polares";
import A08 from "@/components/lesson/notebook/uni-myt/A08Parabolico";
import {
  A01_DOUBTS, A02_DOUBTS, A03_DOUBTS, A04_DOUBTS, A05_DOUBTS, A06_DOUBTS, A07_DOUBTS, A08_DOUBTS,
} from "@/components/lesson/notebook/uni-myt/tema1-dudas";
import {
  R1, R3, R5, R8, alturaTiro, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8, dimG, frenada, radioCurvatura,
} from "@/components/lesson/notebook/uni-myt/tema1";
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
  ["myt1-01", A01, A01_DOUBTS],
  ["myt1-02", A02, A02_DOUBTS],
  ["myt1-03", A03, A03_DOUBTS],
  ["myt1-04", A04, A04_DOUBTS],
  ["myt1-05", A05, A05_DOUBTS],
  ["myt1-06", A06, A06_DOUBTS],
  ["myt1-07", A07, A07_DOUBTS],
  ["myt1-08", A08, A08_DOUBTS],
] as const;
const SHEETS = 5;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};

describe("University; Mecánica y Termodinámica; Tema 1 Magnitudes y cinemática", () => {
  it("el tema 1 abre sus ocho libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "mecanica-termodinamica")!.topics.find((t) => t.slug === "tema-1")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("mecanica-termodinamica", "tema-1", "coordenadas-polares")?.lesson.notebook).toBe("myt1-07");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(SHEETS);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cuentas de los retos", () => {
    expect(dimG(R1.fuerza)).toEqual([3, -1, -2]);
    expect(radioCurvatura(R3.v, R3.a[1])).toBe(3);
    expect(frenada(R5.v0, R5.a)).toBe(50);
    expect(alturaTiro([20, 20], R8.blanco[0])).toBeCloseTo(20, 9);
  });

  it("la corrección de los retos", () => {
    expect(checkR1([1, 1, -2]).ok).toBe(true);
    expect(checkR1([1, 1, -1]).ok).toBe(false);
    expect(checkR2([4, 5]).ok).toBe(true);
    expect(checkR2([3, 4]).ok).toBe(false);
    expect(checkR2([0, 1]).ok).toBe(false);
    expect(checkR2([2, 3]).ok).toBe(false);
    expect(checkR3(3).ok).toBe(true);
    expect(checkR3(2.5).ok).toBe(false);
    expect(checkR4(5, 3).ok).toBe(true);
    expect(checkR4(5, 4).ok).toBe(false);
    expect(checkR4(4, 3).ok).toBe(false);
    expect(checkR5(50).ok).toBe(true);
    expect(checkR5(45).ok).toBe(false);
    expect(checkR5(55).ok).toBe(false);
    expect(checkR6([0, 1]).ok).toBe(true);
    expect(checkR6([4, 1]).ok).toBe(false);
    expect(checkR6([0, -1]).ok).toBe(false);
    expect(checkR7([-2, 3]).ok).toBe(true);
    expect(checkR7([-1, 3]).ok).toBe(false);
    expect(checkR7([2, 3]).ok).toBe(false);
    for (const v of [[20, 20], [10, 25], [40, 25]] as const) expect(checkR8([v[0], v[1]]).ok).toBe(true);
    expect(checkR8([25, 20]).ok).toBe(false);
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
    solve("myt1-01", A01, () => {
      press(/^Exponente de L/, "ArrowUp", 3);
      press(/^Exponente de M/, "ArrowDown", 1);
      press(/^Exponente de T/, "ArrowDown", 2);
    });
    solve("myt1-02", A02, () => press(/^Punta de la velocidad/, "ArrowUp", 2));
    solve("myt1-03", A03, () => press(/^Centro de la circunferencia/, "ArrowUp", 3));
    solve("myt1-04", A04, () => {
      press(/^Velocidad en t = 2/, "ArrowUp", 6);
      press(/^Velocidad en t = 4/, "ArrowUp", 2);
    });
    solve("myt1-05", A05, () => press(/^Empieza a frenar/, "ArrowLeft", 6));
    solve("myt1-06", A06, () => press(/^Punta de la aceleración/, "ArrowLeft", 2));
    solve("myt1-07", A07, () => press(/^Punta de la velocidad/, "ArrowLeft", 3));
    solve("myt1-08", A08, () => {
      press(/^Velocidad inicial/, "ArrowUp", 2);
      press(/^Velocidad inicial/, "ArrowLeft", 1);
    });
  }, 60_000);
});
