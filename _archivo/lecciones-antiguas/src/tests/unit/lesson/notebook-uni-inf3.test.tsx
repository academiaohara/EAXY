import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import C01 from "@/components/lesson/notebook/uni-inf/C01Funciones";
import C02 from "@/components/lesson/notebook/uni-inf/C02Listas";
import C03 from "@/components/lesson/notebook/uni-inf/C03Recorrer";
import C04 from "@/components/lesson/notebook/uni-inf/C04CambiarListas";
import C05 from "@/components/lesson/notebook/uni-inf/C05RecorrerCadenas";
import C06 from "@/components/lesson/notebook/uni-inf/C06Matrices";
import C07 from "@/components/lesson/notebook/uni-inf/C07Ficheros";
import C08 from "@/components/lesson/notebook/uni-inf/C08ProblemaCompleto";
import {
  C01_DOUBTS, C02_DOUBTS, C03_DOUBTS, C04_DOUBTS, C05_DOUBTS, C06_DOUBTS, C07_DOUBTS, C08_DOUBTS,
} from "@/components/lesson/notebook/uni-inf/tema3-dudas";
import {
  DATOS_8, FICHAS_1, LINEAS_4, R2, R3, R4, R5, R6, R7, SOLUCION_1, SOLUCION_8, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8,
  corre3, corre4, corre5, corre7, type Max3,
} from "@/components/lesson/notebook/uni-inf/tema3";
import { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-inf/FuncionesEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["inf3-01", C01, C01_DOUBTS],
  ["inf3-02", C02, C02_DOUBTS],
  ["inf3-03", C03, C03_DOUBTS],
  ["inf3-04", C04, C04_DOUBTS],
  ["inf3-05", C05, C05_DOUBTS],
  ["inf3-06", C06, C06_DOUBTS],
  ["inf3-07", C07, C07_DOUBTS],
  ["inf3-08", C08, C08_DOUBTS],
] as const;
const RETO = 4;

/** Todas las combinaciones de índices de unas fichas. */
const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};

describe("University; Fundamentos de Informática; Tema 3 Python II", () => {
  it("el catálogo abre las ocho libretas y cuenta bien los ejercicios", () => {
    const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "fundamentos-informatica")!.topics.find((t) => t.slug === "tema-3")!;
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(topic.exercises).toBe(EXERCISES.length);
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(5);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos solo admite soluciones correctas", () => {
    expect(combina(FICHAS_1.map((f) => f.length)).filter((f) => checkR1(f).ok)).toEqual([[...SOLUCION_1]]);
    expect(checkR2(R2.solucion).ok).toBe(true);
    expect(checkR2(["1", "7", "1", "0"]).ok).toBe(false);
    // Que el programa escriba lo pedido y que la corrección lo dé por bueno tiene que ser lo mismo.
    const tres = combina([R3.fines.length, R3.rels.length, R3.guarda.length]);
    for (const f of tres) expect(checkR3(f as unknown as Max3).ok, String(f)).toBe(corre3(f as unknown as Max3).texto === "9");
    expect(tres.filter((f) => checkR3(f as unknown as Max3).ok)).toHaveLength(1);
    const cuatro = combina([LINEAS_4.length, LINEAS_4.length, LINEAS_4.length]).filter((f) => checkR4(f).ok);
    expect(cuatro).toEqual([[...R4.solucion]]);
    expect(corre4(R4.solucion).l).toEqual([12, 7, 11, 10]);
    const cinco = combina([R5.metodos.length, R5.rels.length, R5.une.length]);
    for (const f of cinco) expect(checkR5(f).ok).toBe(corre5(f) === R5.objetivo);
    expect(cinco.filter((f) => checkR5(f).ok)).toEqual([[1, 1, 1]]);
    expect(checkR6(R6.solucion).ok).toBe(true);
    expect(checkR6([...R6.solucion, "0,0"]).ok).toBe(false);
    const siete = combina([R7.seps.length, R7.inicios.length, R7.fines.length, R7.suma.length]);
    for (const f of siete) expect(checkR7(f).ok).toBe(corre7(f).texto === "7.0");
    expect(siete.filter((f) => checkR7(f).ok)).toEqual([[1, 1, 1, 1]]);
    expect(checkR8(SOLUCION_8).ok).toBe(true);
    expect(checkR8(["nombre", "filas", "filas", "m"]).ok).toBe(false);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 5; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        const tab = screen.getAllByRole("button").find((b) => b.getAttribute("aria-label")?.startsWith(`Hoja ${page + 1}: `));
        expect(tab).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity|katex-error/);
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
    solve("inf3-01", C01, () => {
      press(/^Palabra inicial: /);
      press(/^Parámetros: /);
      press(/^Final de la cabecera: /);
      press(/^Cuenta: /);
      press(/^Última línea: /, 2);
    });
    solve("inf3-02", C02, () => R2.solucion.forEach((v, k) => press(new RegExp(`^Posición ${k}: `), (R2.opciones as readonly string[]).indexOf(v))));
    solve("inf3-03", C03, () => {
      press(/^Fin: /);
      press(/^Relación: /);
      press(/^Qué se guarda: /);
    });
    solve("inf3-04", C04, () => R4.solucion.forEach((n, k) => press(new RegExp(`^Línea ${k + 1}: `), (n - R4.inicial[k]! + LINEAS_4.length) % LINEAS_4.length)));
    solve("inf3-05", C05, () => {
      press(/^Qué se recorre: /);
      press(/^Condición: /);
      press(/^Qué se une: /);
    });
    solve("inf3-06", C06, () => R6.solucion.forEach((s) => press(new RegExp(`^Fila ${s[0]}, columna ${s[2]}: `))));
    solve("inf3-07", C07, () => {
      press(/^Separador: /);
      press(/^Inicio: /);
      press(/^Fin: /);
      press(/^Qué se suma: /);
    });
    solve("inf3-08", C08, () =>
      ["fila", "nombre", "m", "fila"].forEach((ini, k) => {
        const orden: readonly string[] = DATOS_8;
        press(new RegExp(`^Ficha ${k + 1}: `), (orden.indexOf(SOLUCION_8[k]!) - orden.indexOf(ini) + orden.length) % orden.length);
      }),
    );
  }, 60_000);
});
