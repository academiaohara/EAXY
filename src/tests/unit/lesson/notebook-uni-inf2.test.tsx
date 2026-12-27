import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import B01 from "@/components/lesson/notebook/uni-inf/B01Tipos";
import B02 from "@/components/lesson/notebook/uni-inf/B02Cadenas";
import B03 from "@/components/lesson/notebook/uni-inf/B03Condicional";
import B04 from "@/components/lesson/notebook/uni-inf/B04While";
import B05 from "@/components/lesson/notebook/uni-inf/B05For";
import B06 from "@/components/lesson/notebook/uni-inf/B06ForWhile";
import B07 from "@/components/lesson/notebook/uni-inf/B07Anidados";
import B08 from "@/components/lesson/notebook/uni-inf/B08Programar";
import {
  B01_DOUBTS, B02_DOUBTS, B03_DOUBTS, B04_DOUBTS, B05_DOUBTS, B06_DOUBTS, B07_DOUBTS, B08_DOUBTS,
} from "@/components/lesson/notebook/uni-inf/tema2-dudas";
import {
  COMPARADORES, DERECHA, IZQUIERDA, R1, R2, R4, R5, R6, R7, R8, TIPOS_1, TIPOS_2, UMBRALES, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7,
  checkR8, rango, salida6, type Rango, type While6,
} from "@/components/lesson/notebook/uni-inf/tema2";
import { RELACIONES } from "@/components/lesson/notebook/uni-inf/tema1";
import { EXERCISES, TRAZAS } from "@/components/lesson/notebook/ejercicios/uni-inf/PythonEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["inf2-01", B01, B01_DOUBTS],
  ["inf2-02", B02, B02_DOUBTS],
  ["inf2-03", B03, B03_DOUBTS],
  ["inf2-04", B04, B04_DOUBTS],
  ["inf2-05", B05, B05_DOUBTS],
  ["inf2-06", B06, B06_DOUBTS],
  ["inf2-07", B07, B07_DOUBTS],
  ["inf2-08", B08, B08_DOUBTS],
] as const;
const RETO = 4;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};
const literal = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

describe("University; Fundamentos de Informática; Tema 2 Python I", () => {
  it("el catálogo abre las ocho libretas y cuenta bien los ejercicios", () => {
    const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "fundamentos-informatica")!.topics.find((t) => t.slug === "tema-2")!;
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(topic.exercises).toBe(EXERCISES.length);
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(5);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("range y las trazas de los ejercicios", () => {
    expect(rango(2, 11, 3)).toEqual([2, 5, 8]);
    expect(rango(-10, 11, 5)).toEqual([-10, -5, 0, 5, 10]);
    expect(rango(14, 0, -2)).toEqual([14, 12, 10, 8, 6, 4, 2]);
    expect(rango(3, 20, 4)).toEqual([3, 7, 11, 15, 19]);
    expect(rango(20, 5, -3)).toHaveLength(5);
    expect(rango(4, 1, 1)).toEqual([]);
    expect(TRAZAS.FACTORIAL.map((v) => v.v)).toEqual([[1, 2], [2, 3], [6, 4], [24, 5]]);
    expect(TRAZAS.DIVISION.at(-1)!.v).toEqual([2, 5]);
    expect(TRAZAS.FIBONACCI.map((v) => v.v[0])).toEqual([1, 1, 2, 3, 5, 8, 13, 21, 34, 55]);
    expect(TRAZAS.FIBONACCI.at(-1)!.v[3]).toBe(0);
  });

  it("la corrección de los retos solo admite soluciones correctas", () => {
    expect(checkR1(R1.map((e) => e.tipo)).ok).toBe(true);
    expect(checkR1(["float", "int", "bool", "int", "int"]).ok).toBe(false);
    expect(checkR2(R2.map((e) => e.tipo)).ok).toBe(true);
    const buenos = UMBRALES.flatMap((a) => UMBRALES.flatMap((b) => UMBRALES.map((c) => [a, b, c]))).filter((u) => checkR3(u).ok);
    expect(buenos).toEqual([[9, 7, 5]]);
    expect(checkR4(R4.solucion).ok).toBe(true);
    expect(checkR4([["8", "6", "4", "2"], ["2", "3", "4", "5"]]).ok).toBe(false);
    const rangos = R5.extremos.flatMap((a) => R5.extremos.flatMap((b) => R5.pasos.map((p): Rango => [a, b, p]))).filter((x) => checkR5(x).ok);
    expect(rangos).toEqual([[14, 0, -2]]);
    const whiles = R6.numeros.flatMap((ini) => RELACIONES.flatMap((rel) => R6.numeros.map((inc): While6 => ({ ini, rel, inc })))).filter((x) => checkR6(x).ok);
    expect(whiles).toEqual([{ ini: 4, rel: "<", inc: 4 }]);
    expect(salida6({ ini: 0, rel: "<", inc: 0 }).infinito).toBe(true);
    const conds = IZQUIERDA.flatMap((izq) => COMPARADORES.flatMap((rel) => DERECHA.map((der) => ({ izq, rel, der })))).filter((x) => checkR7(x).ok);
    expect(conds).toEqual([{ izq: "i + j", rel: "==", der: "3" }]);
    expect(checkR8(R8.solucion).ok).toBe(true);
    expect(checkR8([1, 2, 2, 0]).ok).toBe(false);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 5; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    }
  }, 60_000);

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven manipulándolo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, RETO);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      cleanup();
      localStorage.clear();
    }
    const solve = (id: string, Lesson: () => React.ReactNode, act: () => void) => {
      openAt(id, RETO);
      render(<Lesson />);
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("inf2-01", B01, () => R1.forEach((e) => press(new RegExp(`^Tipo de ${literal(e.expr)}: `), TIPOS_1.indexOf(e.tipo))));
    solve("inf2-02", B02, () => R2.forEach((e) => press(new RegExp(`^Resultado de ${literal(e.expr)}: `), TIPOS_2.indexOf(e.tipo))));
    solve("inf2-03", B03, () => {
      press(/^Límite de sobresaliente/, 2);
      press(/^Límite de notable/);
    });
    solve("inf2-04", B04, () =>
      R4.solucion.forEach((fila, f) =>
        fila.forEach((v, k) => press(new RegExp(`^${f === 0 ? "a" : "b"}, vuelta ${k + 1}: `), (f === 0 ? R4.a : R4.b).findIndex((o) => o === v))),
      ),
    );
    solve("inf2-05", B05, () => {
      press(/^Inicio: /, 2);
      press(/^Fin: /, 2);
      press(/^Paso: /, 2);
    });
    solve("inf2-06", B06, () => {
      press(/^Inicio: /, 2);
      press(/^Relación: /, (RELACIONES.indexOf("<") - RELACIONES.indexOf("<=") + RELACIONES.length) % RELACIONES.length);
      press(/^Paso: /);
    });
    solve("inf2-07", B07, () => {
      press(/^Izquierda: /, 2);
      press(/^Derecha: /, 2);
    });
    solve("inf2-08", B08, () => R8.solucion.forEach((n, k) => press(new RegExp(`^Línea ${k + 4}, `), n)));
    expect(R7.n).toBe(4);
  }, 60_000);
});
