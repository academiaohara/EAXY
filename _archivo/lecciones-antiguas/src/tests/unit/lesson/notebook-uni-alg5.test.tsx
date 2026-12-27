import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E01 from "@/components/lesson/notebook/uni-alg/E01Propios";
import E02 from "@/components/lesson/notebook/uni-alg/E02Caracteristico";
import E03 from "@/components/lesson/notebook/uni-alg/E03Subespacios";
import E04 from "@/components/lesson/notebook/uni-alg/E04Criterio";
import E05 from "@/components/lesson/notebook/uni-alg/E05Diagonalizar";
import E06 from "@/components/lesson/notebook/uni-alg/E06Complejos";
import E07 from "@/components/lesson/notebook/uni-alg/E07SistemasReales";
import E08 from "@/components/lesson/notebook/uni-alg/E08SistemasComplejos";
import {
  E01_DOUBTS, E02_DOUBTS, E03_DOUBTS, E04_DOUBTS, E05_DOUBTS, E06_DOUBTS, E07_DOUBTS, E08_DOUBTS,
} from "@/components/lesson/notebook/uni-alg/tema5-dudas";
import {
  AR1, AR2, AR3, AR5, AR6, R3, caracteristico, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8,
  dimPropio, matrizR4, solucionR7, sumaProducto, valorPropio,
} from "@/components/lesson/notebook/uni-alg/tema5";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto, dudas por hoja] */
const LESSONS = [
  ["alg5-01", E01, 5, 4, E01_DOUBTS],
  ["alg5-02", E02, 5, 4, E02_DOUBTS],
  ["alg5-03", E03, 5, 4, E03_DOUBTS],
  ["alg5-04", E04, 5, 4, E04_DOUBTS],
  ["alg5-05", E05, 5, 4, E05_DOUBTS],
  ["alg5-06", E06, 5, 4, E06_DOUBTS],
  ["alg5-07", E07, 5, 4, E07_DOUBTS],
  ["alg5-08", E08, 5, 4, E08_DOUBTS],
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
/** Mesa de filas: Fd + k·Fp, con k partiendo de −1. */
const operar = (d: number, p: number, k: number) => {
  click(`Fila que cambia F${d}`);
  click(`Fila que se suma F${p}`);
  let actual = Number(screen.getByText(/^k = /).textContent!.replace("k = ", "").replace("−", "-"));
  while (actual < k) {
    click("Aumentar k");
    actual += 1;
  }
  while (actual > k) {
    click("Disminuir k");
    actual -= 1;
  }
  click("Aplicar la operación");
};

describe("University; Álgebra Lineal; Tema 5 Diagonalización", () => {
  it("el tema 5 abre sus ocho libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "algebra-lineal")!.topics.find((t) => t.slug === "tema-5")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("algebra-lineal", "tema-5", "sistemas-complejos")?.lesson.notebook).toBe("alg5-08");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cuentas con valores y vectores propios", () => {
    expect(valorPropio(AR1, [1, 1])).toBe(2);
    expect(valorPropio(AR1, [-2, 1])).toBe(-1);
    expect(valorPropio(AR1, [1, 0])).toBeNull();
    expect([1, 4].map((l) => caracteristico(AR2, l))).toEqual([0, 0]);
    expect([dimPropio(AR3, 2), dimPropio(AR3, -1), dimPropio(AR3, 0)]).toEqual([1, 2, 0]);
    expect([dimPropio(matrizR4(1), 1), dimPropio(matrizR4(3), 1)]).toEqual([1, 1]);
    expect([valorPropio(AR5, [1, 1]), valorPropio(AR5, [-1, 1])]).toEqual([3, -1]);
    expect(sumaProducto([1, 2])).toEqual({ suma: AR6[0]![0]! + AR6[1]![1]!, producto: 5 });
    expect(solucionR7(2, 1, 0)).toEqual([3, 1]);
  });

  it("la corrección de los retos", () => {
    expect(checkR1([2, -1]).ok).toBe(true);
    expect(checkR1([1, 1]).ok).toBe(false);
    expect(checkR1([0, 0]).ok).toBe(false);
    expect(checkR2(4).ok).toBe(true);
    expect(checkR2(1).ok).toBe(false);
    expect(checkR3(R3).ok).toBe(false);
    expect(checkR3([[1, -2, 1], [0, -3, 3], [0, 0, 0]]).ok).toBe(true);
    expect(checkR4(1).ok).toBe(true);
    expect(checkR4(2).ok).toBe(false);
    expect(checkR5([1, 1], [-1, 1]).ok).toBe(true);
    expect(checkR5([-1, 1], [1, 1]).ok).toBe(false);
    expect(checkR6([1, -2]).ok).toBe(true);
    expect(checkR6([2, 1]).ok).toBe(false);
    expect(checkR7(2, 1).ok).toBe(true);
    expect(checkR7(1, 2).ok).toBe(false);
    expect(checkR8(-0.5, 2).ok).toBe(true);
    expect(checkR8(0, 2).ok).toBe(false);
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
    solve("alg5-01", E01, () => {
      press(/^Vector v/, "ArrowLeft", 3);
      press(/^Vector v/, "ArrowUp", 1);
    });
    solve("alg5-02", E02, () => press(/^Valor de λ/, "ArrowRight", 4));
    solve("alg5-03", E03, () => {
      click("Fila que cambia F1");
      click("Fila que se suma F2");
      click("Intercambiar las filas");
      operar(2, 1, 2);
      operar(3, 1, -1);
      operar(3, 2, 1);
    });
    solve("alg5-04", E04, () => click("Disminuir c", 2));
    solve("alg5-05", E05, () => {
      press(/^Columna p₁/, "ArrowUp", 1);
      press(/^Columna p₂/, "ArrowLeft", 1);
    });
    solve("alg5-06", E06, () => {
      press(/^Valor propio λ/, "ArrowRight", 1);
      press(/^Valor propio λ/, "ArrowUp", 1);
    });
    solve("alg5-07", E07, () => click("Aumentar C1"));
    solve("alg5-08", E08, () => {
      click("Disminuir a");
      click("Aumentar b");
    });
  }, 60_000);
});
