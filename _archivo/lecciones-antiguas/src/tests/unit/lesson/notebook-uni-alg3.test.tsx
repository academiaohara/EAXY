import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import C01 from "@/components/lesson/notebook/uni-alg/C01Espacio";
import C02 from "@/components/lesson/notebook/uni-alg/C02Combinacion";
import C03 from "@/components/lesson/notebook/uni-alg/C03Independencia";
import C04 from "@/components/lesson/notebook/uni-alg/C04Base";
import C05 from "@/components/lesson/notebook/uni-alg/C05CambioBase";
import C06 from "@/components/lesson/notebook/uni-alg/C06Ecuaciones";
import C07 from "@/components/lesson/notebook/uni-alg/C07SumaInterseccion";
import {
  C01_DOUBTS, C02_DOUBTS, C03_DOUBTS, C04_DOUBTS, C05_DOUBTS, C06_DOUBTS, C07_DOUBTS,
} from "@/components/lesson/notebook/uni-alg/tema3-dudas";
import {
  R3, R5, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, combinacion, coordenadasR4, grassmann, libres,
} from "@/components/lesson/notebook/uni-alg/tema3";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto, dudas por hoja] */
const LESSONS = [
  ["alg3-01", C01, 5, 4, C01_DOUBTS],
  ["alg3-02", C02, 5, 4, C02_DOUBTS],
  ["alg3-03", C03, 5, 4, C03_DOUBTS],
  ["alg3-04", C04, 5, 4, C04_DOUBTS],
  ["alg3-05", C05, 5, 4, C05_DOUBTS],
  ["alg3-06", C06, 5, 4, C06_DOUBTS],
  ["alg3-07", C07, 5, 4, C07_DOUBTS],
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
  const target = k;
  let actual = Number(screen.getByText(/^k = /).textContent!.replace("k = ", "").replace("−", "-"));
  while (actual < target) {
    click("Aumentar k");
    actual += 1;
  }
  while (actual > target) {
    click("Disminuir k");
    actual -= 1;
  }
  click("Aplicar la operación");
};

describe("University; Álgebra Lineal; Tema 3 Espacios vectoriales", () => {
  it("el tema 3 abre sus siete libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "algebra-lineal")!.topics.find((t) => t.slug === "tema-3")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("algebra-lineal", "tema-3", "suma-interseccion")?.lesson.notebook).toBe("alg3-07");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cuentas con vectores", () => {
    expect(combinacion(2, [1, 1], 1, [-1, 2])).toEqual([1, 4]);
    expect(coordenadasR4([3, 1])).toEqual([2, -1]);
    expect(libres(R3)).toBe(false);
    expect(libres([[1, 0, 1], [0, 1, 1], [1, 1, 0]])).toBe(true);
    expect(grassmann([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 1]], [[1, 1, 1, 1], [1, 1, 2, 3], [0, 0, 2, 3]])).toEqual({ dU: 3, dW: 3, dSuma: 4, dInter: 2 });
    expect(grassmann([[1, 0, 1, 1], [0, 1, 1, 1]], [[1, -1, 0, 0], [1, 1, 1, 1], [1, 0, 0, 0]]).dSuma).toBe(3);
  });

  it("la corrección de los retos", () => {
    expect(checkR1(0).ok).toBe(true);
    expect(checkR1(1).ok).toBe(false);
    expect(checkR2(2, 1).ok).toBe(true);
    expect(checkR2(1, 2).ok).toBe(false);
    expect(checkR3(R3).ok).toBe(false);
    expect(checkR3([[1, 2, 1], [0, -3, -2], [0, 0, 0]]).ok).toBe(true);
    expect(checkR4([3, 1]).ok).toBe(true);
    expect(checkR4([2, -1]).ok).toBe(false);
    expect(checkR5(R5).ok).toBe(false);
    expect(checkR5([[1, 0, 1], [0, 1, 2]]).ok).toBe(true);
    expect(checkR6(3).ok).toBe(true);
    expect(checkR6(0).ok).toBe(false);
    expect(checkR7([2, 1]).ok).toBe(true);
    expect(checkR7([4, 2]).ok).toBe(false);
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
    solve("alg3-01", C01, () => press(/^Corte de la recta/, "ArrowDown", 1));
    solve("alg3-02", C02, () => {
      click("Aumentar a", 2);
      click("Aumentar b", 1);
    });
    solve("alg3-03", C03, () => {
      operar(2, 1, -2);
      operar(3, 2, 1);
    });
    solve("alg3-04", C04, () => {
      press(/^Punto P/, "ArrowRight", 3);
      press(/^Punto P/, "ArrowUp", 1);
    });
    solve("alg3-05", C05, () => {
      operar(2, 1, -1);
      operar(1, 2, -1);
    });
    solve("alg3-06", C06, () => press(/^Tercera componente/, "ArrowRight", 3));
    solve("alg3-07", C07, () => {
      press(/^Vector u/, "ArrowRight", 2);
      press(/^Vector u/, "ArrowUp", 1);
    });
  }, 60_000);
});
