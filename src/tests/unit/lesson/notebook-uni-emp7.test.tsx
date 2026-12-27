import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import G01 from "@/components/lesson/notebook/uni-emp/G01Funciones";
import G02 from "@/components/lesson/notebook/uni-emp/G02Puestos";
import G03 from "@/components/lesson/notebook/uni-emp/G03Departamentos";
import G04 from "@/components/lesson/notebook/uni-emp/G04Centralizacion";
import G05 from "@/components/lesson/notebook/uni-emp/G05Seleccion";
import G06 from "@/components/lesson/notebook/uni-emp/G06Personas";
import { G01_DOUBTS, G02_DOUBTS, G03_DOUBTS, G04_DOUBTS, G05_DOUBTS, G06_DOUBTS } from "@/components/lesson/notebook/uni-emp/tema7-dudas";
import {
  BARRAS_1, COMISIONES_6, DECISIONES_1, FIJOS_6, INICIAL_3, INICIAL_5, NIVELES, PAREJAS_4, PUESTOS_3, REPARTO, SOLUCION_1, SOLUCION_3, SOLUCION_4,
  casilla, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, cuelga, nivel3, nombre3, salario,
} from "@/components/lesson/notebook/uni-emp/tema7";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-emp/DireccionEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { TEMA_7 } from "@/content/university/tests/empresa/tema-7";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["emp7-01", G01, G01_DOUBTS],
  ["emp7-02", G02, G02_DOUBTS],
  ["emp7-03", G03, G03_DOUBTS],
  ["emp7-04", G04, G04_DOUBTS],
  ["emp7-05", G05, G05_DOUBTS],
  ["emp7-06", G06, G06_DOUBTS],
] as const;
const RETO = 4;
const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "empresa")!.topics.find((t) => t.slug === "tema-7")!;

/** Todas las combinaciones de índices de unas fichas. */
const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);
/** Subconjuntos de `m` elementos de 0 a n − 1. */
const elige = (n: number, m: number, desde = 0): number[][] =>
  m === 0 ? [[]] : Array.from({ length: Math.max(0, n - desde) }, (_, k) => desde + k).flatMap((k) => elige(n, m - 1, k + 1).map((r) => [k, ...r]));

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getAllByRole("button", { name })[0]!, { key: "Enter" });
};

describe("University; Empresa; Tema 7 La dirección de la empresa", () => {
  it("el catálogo abre las seis libretas", () => {
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) {
      expect(doubts).toHaveLength(5);
      for (const hoja of doubts) expect(hoja.length).toBeGreaterThan(0);
    }
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("los repartos del tiempo suman 100 y siguen la tendencia de los niveles", () => {
    for (const r of REPARTO) expect(r.reduce((s, v) => s + v, 0)).toBe(100);
    for (const k of [0, 1]) {
      expect(REPARTO[k]![0]!).toBeGreaterThan(REPARTO[k + 1]![0]!);
      expect(REPARTO[k]![3]!).toBeLessThan(REPARTO[k + 1]![3]!);
    }
  });

  it("la corrección de los retos solo admite soluciones correctas", () => {
    const uno = combina(Array(6).fill(4)).map((c) => ({ b: c.slice(0, 3).map((k) => BARRAS_1[k]! as number), d: c.slice(3).map((k) => DECISIONES_1[k]! as string) }));
    expect(uno.filter((s) => checkR1(s.b, s.d).ok)).toEqual([{ b: [...SOLUCION_1.barras], d: [...SOLUCION_1.decisiones] }]);
    expect(combina(Array(6).fill(3)).filter((p) => checkR2(p).ok)).toEqual([[0, 0, 1, 1, 2, 2]]);
    // Todos los organigramas en los que cada puesto tiene un jefe cualquiera (o ninguno).
    let buenos = 0;
    const jefes = [-1, 0, 0, 0, 0, 0, 0, 0];
    const recorre = (k: number) => {
      if (k === 8) {
        if (checkR3(jefes).ok) {
          buenos += 1;
          expect(jefes).toEqual([...SOLUCION_3]);
        }
        return;
      }
      for (const j of [-1, 0, 2, 4, 6]) {
        jefes[k] = j;
        recorre(k + 1);
      }
    };
    recorre(1);
    expect(buenos).toBe(1);
    const cuatro = [0, 1, 2, 3, 4].flatMap((m) => elige(PAREJAS_4.length, m)).filter((c) => checkR4(c.map((k) => PAREJAS_4[k]!)).ok);
    expect(cuatro.map((c) => c.map((k) => PAREJAS_4[k]!).sort())).toEqual([[...SOLUCION_4].sort()]);
    const seis = FIJOS_6.flatMap((f) => COMISIONES_6.map((c) => ({ f, c }))).filter((s) => checkR6(s).ok);
    expect(seis).toEqual([{ f: 1400, c: 3 }]);
    expect([salario(1400, 3, 10), salario(1400, 3, 30)]).toEqual([1700, 2300]);
  });

  it("en las dianas, la primera es fiable y se va del centro, y la segunda es fiable y centrada", () => {
    const todas = elige(25, 4);
    const centro = [7, 11, 12, 13];
    const lado = [3, 4, 8, 9];
    expect(checkR5([lado, centro]).ok).toBe(true);
    const separa = (t: number[]) => Math.max(...t.flatMap((a) => t.map((b) => Math.hypot(casilla(a).x - casilla(b).x, casilla(a).y - casilla(b).y))));
    const media = (t: number[]) => Math.hypot(t.reduce((s, k) => s + casilla(k).x, 0) / 4, t.reduce((s, k) => s + casilla(k).y, 0) / 4);
    const primeras = todas.filter((t) => checkR5([t, centro]).ok);
    const segundas = todas.filter((t) => checkR5([lado, t]).ok);
    expect(primeras.length).toBeGreaterThan(0);
    for (const t of primeras) expect(separa(t) <= 2.3 && media(t) >= 1.4).toBe(true);
    for (const t of segundas) expect(separa(t) <= 2.3 && media(t) < 1).toBe(true);
    // Los cuatro impactos de las esquinas tienen la media en el centro, pero no son fiables.
    expect(checkR5([lado, [0, 4, 20, 24]]).ok).toBe(false);
    expect(checkR5(INICIAL_5).ok).toBe(false);
  });

  it("al construir el organigrama no se pueden hacer círculos ni colgar de quien no está", () => {
    expect(cuelga(INICIAL_3, 1, 4)).toEqual(INICIAL_3);
    const a = cuelga(cuelga(INICIAL_3, 4, 0), 1, 4);
    expect([nivel3(a, 4), nivel3(a, 1), nivel3(a, 2)]).toEqual([1, 2, -1]);
    expect(cuelga(a, 4, 1)).toEqual(a);
    const largo = cuelga(a, 7, 1);
    expect(nivel3(largo, 7)).toBe(3);
    expect(cuelga(largo, 2, 7)).toEqual(largo);
  });

  it("las cuentas de los ejercicios son las que dicen", () => {
    const respuesta = (t: string) => EXERCISES.find((e) => e.title === t)!.answer;
    const jefes = (n: number, a: number) => {
      const niveles: number[] = [];
      for (let v = n; v > 1; ) niveles.push((v = Math.ceil(v / a)));
      return { total: niveles.reduce((s, v) => s + v, 0), niveles: niveles.length + 1 };
    };
    expect(jefes(125, 5)).toEqual({ total: 31, niveles: 4 });
    expect(respuesta("Una pirámide de 125 operarios")).toBe("31 jefes y 4 niveles");
    expect([jefes(64, 4), jefes(64, 8)]).toEqual([{ total: 21, niveles: 4 }, { total: 9, niveles: 3 }]);
    expect((21 - 9) * 42000).toBe(504000);
    expect([jefes(16, 2), jefes(16, 4)]).toEqual([{ total: 15, niveles: 5 }, { total: 5, niveles: 3 }]);
    expect(jefes(36, 6).total).toBe(7);
    expect([500 / 250, 520 / 325, 450 / 180]).toEqual([2, 1.6, 2.5]);
    expect(REPARTO[0]!.map((v) => (v * 40) / 100)).toEqual([12, 14, 8, 6]);
    expect(REPARTO[2]!.map((v) => (v * 40) / 100)).toEqual([4, 8, 14, 14]);
    expect([(4 * 480) / 60, 480 / 10, (48 - 32) / 32]).toEqual([32, 48, 0.5]);
    expect([480 / 12, 480 / 8]).toEqual([40, 60]);
    // El mejor corte de la lista en tres trozos seguidos es de 8 min.
    const t = [6, 2, 4, 4, 3, 5];
    const suma = (a: number, b: number) => t.slice(a, b).reduce((s, v) => s + v, 0);
    const cortes = [1, 2, 3, 4].flatMap((i) => [2, 3, 4, 5].filter((j) => j > i).map((j) => Math.max(suma(0, i), suma(i, j), suma(j, 6))));
    expect(Math.min(...cortes)).toBe(8);
    const contratar = 52800 / 1760 - (28 - 4);
    expect([contratar, contratar * 3700]).toEqual([6, 22200]);
    expect([salario(1400, 3, 10), salario(1700, 1, 10), salario(1400, 3, 20), salario(1700, 1, 20)]).toEqual([1700, 1800, 2000, 1900]);
    expect([salario(1400, 3, 15), salario(1700, 1, 15)]).toEqual([1850, 1850]);
    expect(salario(1500, 2, 25)).toBe(2000);
  });

  it("el test cubre las seis lecciones y reparte la posición de la correcta", () => {
    expect(new Set(TEMA_7.map((q) => q.lesson))).toEqual(new Set(topic.lessons.map((l) => l.slug)));
    for (const k of [0, 1, 2, 3]) expect(TEMA_7.filter((q) => q.answer === k)).toHaveLength(5);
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
          expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity|katex-error/);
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
    solve("emp7-01", G01, () =>
      NIVELES.forEach((n, k) => {
        press(new RegExp(`^Reparto del tiempo de ${n}: `), (BARRAS_1 as readonly number[]).indexOf(SOLUCION_1.barras[k]!));
        press(new RegExp(`^Decisión de ${n}: `), (DECISIONES_1 as readonly string[]).indexOf(SOLUCION_1.decisiones[k]!));
      }),
    );
    solve("emp7-02", G02, () => [0, 0, 1, 1, 2, 2].forEach((p, k) => press(new RegExp(`^Tarea ${k + 1}, `), p)));
    solve("emp7-03", G03, () =>
      [2, 4, 6, 1, 3, 5, 7].forEach((k) => {
        press(new RegExp(`^${nombre3(k)}: `));
        press(new RegExp(`^${nombre3(SOLUCION_3[k]!)}: `));
      }),
    );
    expect(PUESTOS_3).toHaveLength(8);
    solve("emp7-04", G04, () => ["Rosa", "Sol", "Ana", "Leo", "Luis", "Sol"].forEach((n) => press(new RegExp(`^${n}, `))));
    solve("emp7-05", G05, () => [[3, 4, 8, 9], [7, 11, 12, 13]].forEach((t, d) => t.forEach((k) => press(new RegExp(`^Diana ${d + 1}, fila ${casilla(k).y + 3}, columna ${casilla(k).x + 3}: `)))));
    solve("emp7-06", G06, () => {
      press(/^Bajar fijo/, 3);
      press(/^Subir comisión/, 2);
    });
  }, 60_000);

  it("solo lleva dibujo el ejercicio que lo pide", () => {
    EXERCISES.forEach((e, k) => {
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(e.steps.some((p) => p.fig));
      if (!Figure) return;
      const { container } = render(<Figure beat={e.steps.length} />);
      expect(container.innerHTML).not.toMatch(/NaN|undefined/);
      cleanup();
    });
  });
});
