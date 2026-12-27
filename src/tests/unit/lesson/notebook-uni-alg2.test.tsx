import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import B01 from "@/components/lesson/notebook/uni-alg/B01Matrices";
import B02 from "@/components/lesson/notebook/uni-alg/B02Determinante";
import B03 from "@/components/lesson/notebook/uni-alg/B03Propiedades";
import B04 from "@/components/lesson/notebook/uni-alg/B04Rango";
import B05 from "@/components/lesson/notebook/uni-alg/B05Sistemas";
import B06 from "@/components/lesson/notebook/uni-alg/B06Parametros";
import B07 from "@/components/lesson/notebook/uni-alg/B07Inversa";
import {
  B01_DOUBTS, B02_DOUBTS, B03_DOUBTS, B04_DOUBTS, B05_DOUBTS, B06_DOUBTS, B07_DOUBTS,
} from "@/components/lesson/notebook/uni-alg/tema2-dudas";
import {
  R3, R7, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, det, escalonada, esEscalonada, producto, rango,
  sumarFila, tipoSistema, traspuesta,
} from "@/components/lesson/notebook/uni-alg/tema2";
import { ecuacion, nombreOperacion } from "@/components/lesson/notebook/uni-alg/matriz";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto, dudas por hoja] */
const LESSONS = [
  ["alg2-01", B01, 5, 4, B01_DOUBTS],
  ["alg2-02", B02, 5, 4, B02_DOUBTS],
  ["alg2-03", B03, 5, 4, B03_DOUBTS],
  ["alg2-04", B04, 5, 4, B04_DOUBTS],
  ["alg2-05", B05, 5, 4, B05_DOUBTS],
  ["alg2-06", B06, 5, 4, B06_DOUBTS],
  ["alg2-07", B07, 5, 4, B07_DOUBTS],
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

describe("University; Álgebra Lineal; Tema 2 Sistemas de ecuaciones lineales y matrices", () => {
  it("el tema 2 abre sus siete libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "algebra-lineal")!.topics.find((t) => t.slug === "tema-2")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("algebra-lineal", "tema-2", "matriz-inversa")?.lesson.notebook).toBe("alg2-07");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cuentas con matrices", () => {
    expect(producto([[1, -1], [2, 5]], [[2, 1, -1], [1, 0, -1]])).toEqual([[1, 1, 0], [9, 2, -7]]);
    expect(traspuesta([[1, 4, -2], [0, 3, 5]])).toEqual([[1, 0], [4, 3], [-2, 5]]);
    expect(det(R3)).toBe(-6);
    expect(det([[1, 3, 4], [-2, -5, -3], [1, 4, 10]])).toBe(1);
    expect(rango([[1, 3, 1, 0], [2, -1, 1, 1], [-1, 11, 1, -2], [-1, 1, 1, 3]])).toBe(3);
    expect(esEscalonada(escalonada([[2, 1], [4, 3]]))).toBe(true);
    expect(sumarFila([[1, 2], [3, 4]], 1, 0, -3)).toEqual([[1, 2], [0, -2]]);
    expect(tipoSistema([[1, 1], [1, 1]], [2, -2]).tipo).toBe("SI");
    expect(tipoSistema([[1, 1], [2, 2]], [2, 4]).tipo).toBe("SCI");
    expect(tipoSistema([[1, -2, 1], [2, -5, 2], [3, 2, -1]], [7, 6, 1]).tipo).toBe("SCD");
    expect(nombreOperacion(2, 0, -2)).toBe("F_3 − 2F_1");
    expect(ecuacion(1, -1, 1)).toBe("x − y = 1");
    expect(ecuacion(0, 2, 4)).toBe("2y = 4");
  });

  it("la corrección de los retos", () => {
    expect(checkR1([2, 1], [1, 2]).ok).toBe(true);
    expect(checkR1([1, 2], [2, 1]).ok).toBe(false);
    expect(checkR2([0, -2]).ok).toBe(true);
    expect(checkR2([4, 0]).ok).toBe(true);
    expect(checkR2([0, 2]).ok).toBe(false);
    expect(checkR3(R3).ok).toBe(false);
    expect(checkR3([[1, 2, -1], [0, 1, 3], [0, 0, -6]]).ok).toBe(true);
    expect(checkR4(0, 3).ok).toBe(true);
    expect(checkR4(1, 2).ok).toBe(true);
    expect(checkR4(1, 0).ok).toBe(false);
    expect(checkR4(2, 0).ok).toBe(false);
    expect(checkR5([0, -2], [-2, 0]).ok).toBe(true);
    expect(checkR5([0, 2], [2, 0]).ok).toBe(false);
    expect(checkR5([0, -2], [2, 0]).ok).toBe(false);
    expect(checkR6([2, -4, -2]).ok).toBe(true);
    expect(checkR6([-4, -2, -2]).ok).toBe(false);
    expect(checkR7(R7).ok).toBe(false);
    expect(checkR7([[1, 0, 3, -2], [0, 1, -1, 1]]).ok).toBe(true);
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
    solve("alg2-01", B01, () => {
      press(/^Primera columna/, "ArrowRight", 1);
      press(/^Primera columna/, "ArrowUp", 1);
      press(/^Segunda columna/, "ArrowRight", 1);
      press(/^Segunda columna/, "ArrowUp", 1);
    });
    solve("alg2-02", B02, () => press(/^Segunda columna/, "ArrowDown", 3));
    solve("alg2-03", B03, () => {
      operar(2, 1, -2);
      operar(3, 1, 1);
      operar(3, 2, -3);
    });
    solve("alg2-04", B04, () => press(/^Parámetro a/, "ArrowLeft", 2));
    solve("alg2-05", B05, () => press(/^Punto Q/, "ArrowLeft", 4));
    solve("alg2-06", B06, () => {
      press(/^Asa 1/, "ArrowLeft", 2);
      press(/^Asa 2/, "ArrowLeft", 4);
      press(/^Asa 3/, "ArrowLeft", 2);
    });
    solve("alg2-07", B07, () => {
      operar(2, 1, -1);
      operar(1, 2, -2);
    });
  }, 60_000);
});
