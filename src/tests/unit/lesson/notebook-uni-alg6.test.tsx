import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import F01 from "@/components/lesson/notebook/uni-alg/F01ProductoEscalar";
import F02 from "@/components/lesson/notebook/uni-alg/F02Gram";
import F03 from "@/components/lesson/notebook/uni-alg/F03Positivo";
import F04 from "@/components/lesson/notebook/uni-alg/F04Norma";
import F05 from "@/components/lesson/notebook/uni-alg/F05GramSchmidt";
import F06 from "@/components/lesson/notebook/uni-alg/F06Suplemento";
import F07 from "@/components/lesson/notebook/uni-alg/F07Proyeccion";
import F08 from "@/components/lesson/notebook/uni-alg/F08Simetrico";
import F09 from "@/components/lesson/notebook/uni-alg/F09Ortogonal";
import {
  F01_DOUBTS, F02_DOUBTS, F03_DOUBTS, F04_DOUBTS, F05_DOUBTS, F06_DOUBTS, F07_DOUBTS, F08_DOUBTS, F09_DOUBTS,
} from "@/components/lesson/notebook/uni-alg/tema6-dudas";
import {
  G2, R1, R2, R3, R4, R5, R6, R7, R8, R9, anguloGrados, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7,
  checkR8, checkR9, esGram, esOperadorSimetrico, escalar, gramEnBase, matrizR3, matrizR9, norma, proyeccion, restoR5,
} from "@/components/lesson/notebook/uni-alg/tema6";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto, dudas por hoja] */
const LESSONS = [
  ["alg6-01", F01, 5, 4, F01_DOUBTS],
  ["alg6-02", F02, 5, 4, F02_DOUBTS],
  ["alg6-03", F03, 5, 4, F03_DOUBTS],
  ["alg6-04", F04, 5, 4, F04_DOUBTS],
  ["alg6-05", F05, 5, 4, F05_DOUBTS],
  ["alg6-06", F06, 5, 4, F06_DOUBTS],
  ["alg6-07", F07, 5, 4, F07_DOUBTS],
  ["alg6-08", F08, 5, 4, F08_DOUBTS],
  ["alg6-09", F09, 5, 4, F09_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const click = (name: string | RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.click(screen.getByRole("button", { name }));
};

describe("University; Álgebra Lineal; Tema 6 Geometría euclídea", () => {
  it("el tema 6 abre sus nueve libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "algebra-lineal")!.topics.find((t) => t.slug === "tema-6")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("algebra-lineal", "tema-6", "diagonalizacion-ortogonal")?.lesson.notebook).toBe("alg6-09");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cuentas con una matriz de Gram", () => {
    expect(escalar([1, -1], [2, 1], [[2, 1], [1, 3]])).toBe(0);
    expect(norma([1, 1], [[1, 1], [1, 3]])).toBeCloseTo(Math.sqrt(6));
    expect(anguloGrados([1, 0], [-1, 0])).toBeCloseTo(180);
    expect(gramEnBase([[1, 2], [2, 5]], [[1, -2], [0, 1]])).toEqual([[1, 0], [0, 1]]);
    expect([esGram(G2), esGram(matrizR3(2)), esGram([[1, 1], [0, 1]])]).toEqual([true, false, false]);
    expect(esGram([[1, 2, 2], [2, 1, 2], [2, 2, 1]])).toBe(false);
    expect(esOperadorSimetrico([[1, 1], [1, 2]], [[1, 0], [1, 3]])).toBe(true);
    expect(proyeccion([3, 1], [1, 1])).toEqual([2, 2]);
    expect(restoR5(2)).toEqual([-1, 2]);
    expect(matrizR9([2, 1])).toEqual([[3, 0], [0, -2]]);
  });

  it("la corrección de los retos", () => {
    for (const inicio of [
      checkR1(R1.y), checkR2(R2.u2), checkR3(R3.a), checkR4(R4.v), checkR5(R5.k), checkR6(R6.w), checkR7(R7.v), checkR8(R8.a), checkR9(R9.u),
    ]) expect(inicio.ok).toBe(false);
    for (const bien of [
      checkR1([2, 1]), checkR1([1, 3]), checkR2([1, 1]), checkR3(2), checkR3(-2), checkR4([3, 1]), checkR4([-1, 3]), checkR5(2),
      checkR6([-3, 2]), checkR6([3, -2]), checkR7([1, 3]), checkR7([3, 1]), checkR8(2), checkR9([2, 1]), checkR9([-2, -1]),
    ]) expect(bien.ok, bien.message).toBe(true);
    for (const mal of [checkR2([2, 0]), checkR3(2.5), checkR4([0, 0]), checkR6([0, 0]), checkR7([2, 2]), checkR9([-1, 2])]) expect(mal.ok).toBe(false);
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
    solve("alg6-01", F01, () => press(/^Vector y/, "ArrowRight", 2));
    solve("alg6-02", F02, () => press(/^Vector u₂/, "ArrowRight", 1));
    solve("alg6-03", F03, () => press(/^Valor de a/, "ArrowRight", 4));
    solve("alg6-04", F04, () => press(/^Vector v/, "ArrowUp", 1));
    solve("alg6-05", F05, () => press(/^Punto k/, "ArrowRight", 4));
    solve("alg6-06", F06, () => {
      press(/^Vector w/, "ArrowLeft", 2);
      press(/^Vector w/, "ArrowUp", 1);
    });
    solve("alg6-07", F07, () => {
      press(/^Vector v/, "ArrowRight", 1);
      press(/^Vector v/, "ArrowUp", 2);
    });
    solve("alg6-08", F08, () => click("Aumentar a"));
    solve("alg6-09", F09, () => {
      press(/^Vector u₁/, "ArrowRight", 1);
      press(/^Vector u₁/, "ArrowUp", 1);
    });
  }, 60_000);
});
