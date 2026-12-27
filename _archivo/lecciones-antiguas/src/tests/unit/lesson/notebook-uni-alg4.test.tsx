import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import D01 from "@/components/lesson/notebook/uni-alg/D01Lineal";
import D02 from "@/components/lesson/notebook/uni-alg/D02Base";
import D03 from "@/components/lesson/notebook/uni-alg/D03Matriz";
import D04 from "@/components/lesson/notebook/uni-alg/D04CambioBase";
import D05 from "@/components/lesson/notebook/uni-alg/D05NucleoImagen";
import D06 from "@/components/lesson/notebook/uni-alg/D06Dimension";
import D07 from "@/components/lesson/notebook/uni-alg/D07Antiimagen";
import {
  D01_DOUBTS, D02_DOUBTS, D03_DOUBTS, D04_DOUBTS, D05_DOUBTS, D06_DOUBTS, D07_DOUBTS,
} from "@/components/lesson/notebook/uni-alg/tema4-dudas";
import {
  AR4, AR5, AR7, R3, aplicar, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, compon, dimensiones, objetivoR1,
} from "@/components/lesson/notebook/uni-alg/tema4";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto, dudas por hoja] */
const LESSONS = [
  ["alg4-01", D01, 5, 4, D01_DOUBTS],
  ["alg4-02", D02, 5, 4, D02_DOUBTS],
  ["alg4-03", D03, 5, 4, D03_DOUBTS],
  ["alg4-04", D04, 5, 4, D04_DOUBTS],
  ["alg4-05", D05, 5, 4, D05_DOUBTS],
  ["alg4-06", D06, 5, 4, D06_DOUBTS],
  ["alg4-07", D07, 5, 4, D07_DOUBTS],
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

describe("University; Álgebra Lineal; Tema 4 Aplicaciones lineales", () => {
  it("el tema 4 abre sus siete libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "algebra-lineal")!.topics.find((t) => t.slug === "tema-4")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("algebra-lineal", "tema-4", "imagen-antiimagen")?.lesson.notebook).toBe("alg4-07");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cuentas con aplicaciones lineales", () => {
    expect(objetivoR1).toEqual([3, 1]);
    expect(aplicar(AR4, [2, 0])).toEqual([1, 3]);
    expect(aplicar(AR5, [2, 2])).toEqual([0, 0]);
    expect(aplicar(AR7, [2, 0])).toEqual([2, 4]);
    expect(compon([[1, 1], [0, 1]], [[2, 0], [1, -1]])).toEqual([[3, -1], [1, -1]]);
    expect(dimensiones([[1, 2, 1, 3], [2, 3, 1, 5], [0, 1, 1, 1], [1, 2, 1, 4]])).toMatchObject({ dimIm: 3, dimKer: 1, inyectiva: false });
    expect(dimensiones([[0, 0, 0], [-1, 2, 1], [0, 1, 0], [-1, 1, 1]])).toMatchObject({ dimIm: 2, dimKer: 1, suprayectiva: false });
  });

  it("la corrección de los retos", () => {
    expect(checkR1([3, 1]).ok).toBe(true);
    expect(checkR1([1, 3]).ok).toBe(false);
    expect(checkR2([2, 0], [1, 1]).ok).toBe(true);
    expect(checkR2([1, 1], [2, 0]).ok).toBe(false);
    expect(checkR3(R3).ok).toBe(false);
    expect(checkR3([[1, 0, 0, -1, 0], [0, 1, 0, 2, 1], [0, 0, 1, 1, 0]]).ok).toBe(true);
    expect(checkR4([1, 3]).ok).toBe(true);
    expect(checkR4([4, 0]).ok).toBe(false);
    expect(checkR5([0, 0]).ok).toBe(false);
    expect(checkR5([-2, -2]).ok).toBe(true);
    expect(checkR6(2).ok).toBe(true);
    expect(checkR6(0).ok).toBe(false);
    expect(checkR7([2, 0]).ok).toBe(true);
    expect(checkR7([-2, 1]).ok).toBe(false);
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
    solve("alg4-01", D01, () => {
      press(/^Punto T\(2u − v\)/, "ArrowRight", 3);
      press(/^Punto T\(2u − v\)/, "ArrowUp", 1);
    });
    solve("alg4-02", D02, () => {
      press(/^Imagen de e₁/, "ArrowRight", 1);
      press(/^Imagen de e₂/, "ArrowRight", 1);
    });
    solve("alg4-03", D03, () => {
      operar(1, 3, -1);
      operar(2, 1, -1);
    });
    solve("alg4-04", D04, () => {
      press(/^Punto T\(w\)/, "ArrowRight", 1);
      press(/^Punto T\(w\)/, "ArrowUp", 3);
    });
    solve("alg4-05", D05, () => press(/^Vector v/, "ArrowUp", 1));
    solve("alg4-06", D06, () => click("Aumentar a", 2));
    solve("alg4-07", D07, () => press(/^Vector v/, "ArrowUp", 1));
  }, 60_000);
});
