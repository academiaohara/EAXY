import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E01 from "@/components/lesson/notebook/uni-emp/E01Funcion";
import E02 from "@/components/lesson/notebook/uni-emp/E02Productividad";
import E03 from "@/components/lesson/notebook/uni-emp/E03Costes";
import E04 from "@/components/lesson/notebook/uni-emp/E04PuntoMuerto";
import E05 from "@/components/lesson/notebook/uni-emp/E05Apalancamiento";
import E06 from "@/components/lesson/notebook/uni-emp/E06Sistemas";
import E07 from "@/components/lesson/notebook/uni-emp/E07Jit";
import E08 from "@/components/lesson/notebook/uni-emp/E08Planta";
import {
  E01_DOUBTS, E02_DOUBTS, E03_DOUBTS, E04_DOUBTS, E05_DOUBTS, E06_DOUBTS, E07_DOUBTS, E08_DOUBTS,
} from "@/components/lesson/notebook/uni-emp/tema5-dudas";
import {
  INICIAL_3, INICIAL_4, INICIAL_5, INICIAL_6, INICIAL_7, INICIAL_8, MAQUINAS_8, OPCIONES_5, PIEZAS_1, PRODUCTOS_6, R2,
  accion7, apalancamiento, beneficio, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8, costeMedio, costeTotal, indiferencia, mil, productividad, puntoMuerto, type S7,
} from "@/components/lesson/notebook/uni-emp/tema5";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-emp/ProduccionEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { TEMA_5 } from "@/content/university/tests/empresa/tema-5";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["emp5-01", E01, E01_DOUBTS],
  ["emp5-02", E02, E02_DOUBTS],
  ["emp5-03", E03, E03_DOUBTS],
  ["emp5-04", E04, E04_DOUBTS],
  ["emp5-05", E05, E05_DOUBTS],
  ["emp5-06", E06, E06_DOUBTS],
  ["emp5-07", E07, E07_DOUBTS],
  ["emp5-08", E08, E08_DOUBTS],
] as const;
const RETO = 4;
const TOPIC = UNIVERSITY_SUBJECTS.find((s) => s.slug === "empresa")!.topics.find((t) => t.slug === "tema-5")!;

/** Todas las combinaciones de índices de unas fichas. */
const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);
const permuta = (n: number) => combina(Array(n).fill(n)).filter((o) => new Set(o).size === n);
const rango = (a: number, b: number, p: number) => Array.from({ length: Math.round((b - a) / p) + 1 }, (_, k) => a + k * p);

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};

describe("University; Empresa; Tema 5 El sistema productivo", () => {
  it("el catálogo abre las ocho libretas y los ejercicios y el test apuntan a lecciones que existen", () => {
    expect(TOPIC.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    for (const e of EXERCISES) expect(TOPIC.lessons[e.lesson! - 1], e.title).toBeDefined();
    const slugs = TOPIC.lessons.map((l) => l.slug);
    for (const q of TEMA_5) expect(slugs).toContain(q.lesson);
    expect(new Set(TEMA_5.map((q) => q.lesson)).size).toBe(slugs.length);
  });

  it("cada hoja tiene su lista de dudas, con ids únicos dentro de la lección", () => {
    for (const [id, , doubts] of LESSONS) {
      expect(doubts, id).toHaveLength(5);
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size, id).toBe(ids.length);
    }
  });

  it("la corrección de los retos solo admite soluciones correctas", () => {
    expect(combina(Array(6).fill(4)).filter((z) => checkR1(z).ok)).toEqual([PIEZAS_1.map((p) => p.z)]);
    expect(rango(R2.min, R2.max, R2.paso).filter((v) => checkR2(v).ok)).toEqual([900]);
    const alturas = rango(0, 600, 50);
    expect(alturas.flatMap((a) => alturas.map((b) => ({ a, b }))).filter((s) => checkR3(s).ok)).toEqual([{ a: 200, b: 500 }]);
    expect(rango(3, 6, 0.5).flatMap((p) => rango(0, 400, 50).map((q) => ({ p, q }))).filter((s) => checkR4(s).ok)).toEqual([{ p: 5, q: 300 }]);
    const rayas = rango(50, 550, 50);
    const cinco = rayas.flatMap((a) => rayas.filter((b) => b > a).flatMap((b) => combina([4, 4, 4]).map((z) => ({ a, b, z: z.map((k) => OPCIONES_5[k]!) })))).filter((s) => checkR5(s).ok);
    expect(cinco).toEqual([{ a: 100, b: 400, z: ["comprar", "taller", "robot"] }]);
    expect(permuta(5).filter((o) => checkR6(o).ok)).toEqual([[0, 1, 2, 3, 4]]);
    expect(permuta(6).filter((o) => checkR8(o).ok)).toEqual([[0, 1, 2, 3, 4, 5]]);
    for (const c of [checkR3(INICIAL_3), checkR4(INICIAL_4), checkR5(INICIAL_5), checkR6(INICIAL_6), checkR7(INICIAL_7), checkR8(INICIAL_8)]) expect(c.ok).toBe(false);
  });

  it("el justo a tiempo solo se aprueba si nunca se acumulan dos camisas", () => {
    // Se recorren todos los estados a los que se puede llegar.
    const vistos = new Map<string, S7>();
    const cola: S7[] = [INICIAL_7];
    while (cola.length > 0) {
      const s = cola.pop()!;
      const clave = JSON.stringify(s);
      if (vistos.has(clave)) continue;
      vistos.set(clave, s);
      for (const a of [0, 1, 2, 3]) cola.push(accion7(s, a));
    }
    expect([...vistos.values()].filter((s) => checkR7(s).ok)).toEqual([{ k: [1, 1, 1], servidas: 3, exceso: false }]);
    expect([...vistos.values()].filter((s) => s.k.some((v) => v > 1)).every((s) => s.exceso)).toBe(true);
  });

  it("las cuentas de los ejercicios y del test salen de los datos", () => {
    // Productividad
    expect(productividad(900, [40, 120, 150, 90])).toBe(2.25);
    expect(productividad(1100, [48, 140, 175, 90])).toBeCloseTo(2.428, 3);
    expect(productividad(1100, [48, 140, 175, 90]) / 2.25).toBeCloseTo(1.079, 3);
    expect([48, 140, 175, 90].map((v, k) => (1100 / v / (900 / [40, 120, 150, 90][k]!)).toFixed(2))).toEqual(["1.02", "1.05", "1.05", "1.22"]);
    expect(productividad(300, [300, 100, 200, 50])).toBeCloseTo(0.4615, 4);
    expect(productividad(450, [300, 150, 225, 45])).toBe(0.625);
    expect(0.625 / productividad(300, [300, 100, 200, 50])).toBeCloseTo(1.354, 3);
    const mes1 = productividad(400, [10 * 20, 10 * 1]);
    expect(productividad(800, [20 * 25, 20 * 1.5]) / mes1 - 1).toBeCloseTo(-0.2075, 4);
    expect(productividad(800, [20 * 20, 20 * 1])).toBe(mes1);
    // Costes
    expect([2 + 2, 2 + 1 + 1 + 0.5 + 0.5 + 2 + 1 + 1, 2 + 2 + 2 + 0.5 + 2, 1 + 1 + 0.5 + 1 + 1]).toEqual([4, 9, 8.5, 4.5]);
    expect([200, 150, 140].map((m, k) => 300 + m * (k + 1))).toEqual([500, 600, 720]);
    expect([500, 2000, 3000].map((q) => costeMedio({ cf: 3000, cv: 2 }, q))).toEqual([8, 3.5, 3]);
    expect(costeMedio({ cf: 5000, cv: 3 }, 1000)).toBe(8);
    // Punto muerto y apalancamiento
    const envases = { cf: 1200, cv: 4 };
    expect([puntoMuerto(envases, 10), beneficio(envases, 10, 300), apalancamiento(envases, 10, 300)]).toEqual([200, 600, 3]);
    expect(apalancamiento(envases, 10, 350)).toBeCloseTo(2.333, 3);
    expect(puntoMuerto({ cf: 100, cv: 1 }, 0.9)).toBeNull();
    expect(puntoMuerto({ cf: 2000, cv: 2 }, 2)).toBeNull();
    const ingenieros = { cf: 100_000, cv: 30 };
    expect([puntoMuerto(ingenieros, 40), costeMedio(ingenieros, 10_000)]).toEqual([10_000, 40]);
    expect(apalancamiento({ cf: 20, cv: 0 }, 1, 100)).toBe(1.25);
    const perdidas = { cf: 3000, cv: 0 };
    expect([beneficio(perdidas, 5, 500), puntoMuerto(perdidas, 5), beneficio(perdidas, 5, 900), apalancamiento(perdidas, 5, 900)]).toEqual([-500, 600, 1500, 3]);
    const pieza = { cf: 2_000_000, cv: 1000 };
    expect([puntoMuerto(pieza, 2000), apalancamiento(pieza, 2000, 4000), beneficio(pieza, 2000, 2000)]).toEqual([2000, 2, 0]);
    expect(beneficio({ cf: 900, cv: 5 }, 8, 500)).toBe(600);
    // Procesos
    const [a, b] = [{ cf: 5000, cv: 20 }, { cf: 25_000, cv: 10 }];
    expect([indiferencia(a, b), puntoMuerto(a, 30), puntoMuerto(b, 30)]).toEqual([2000, 500, 1250]);
    expect(apalancamiento(a, 30, 2000)).toBeCloseTo(1.333, 3);
    expect(apalancamiento(b, 30, 2000)).toBeCloseTo(2.667, 3);
    const [ga, gb] = [{ cf: 40_000, cv: 13 }, { cf: 20_000, cv: 15 }];
    expect(puntoMuerto(ga, 20)).toBeCloseTo(5714.3, 1);
    expect([puntoMuerto(gb, 20), indiferencia(gb, ga), beneficio(ga, 20, 10_000), beneficio(gb, 20, 10_000)]).toEqual([4000, 10_000, 30_000, 30_000]);
    expect([beneficio(ga, 20, 11_000), beneficio(gb, 20, 11_000), beneficio(gb, 25, 10_000), beneficio(gb, 25, 6000)]).toEqual([37_000, 35_000, 80_000, 40_000]);
    const [comprar, fabricar] = [{ cf: 0, cv: 9 }, { cf: 4200, cv: 3 }];
    expect([costeTotal(comprar, 8000), costeTotal(fabricar, 8000), indiferencia(comprar, fabricar)]).toEqual([72_000, 28_200, 700]);
    const [ba, bb] = [{ cf: 50e6, cv: 2e5 }, { cf: 30e6, cv: 3e5 }];
    expect([puntoMuerto(ba, 7e5), puntoMuerto(bb, 7e5), indiferencia(bb, ba), apalancamiento(ba, 7e5, 200), apalancamiento(bb, 7e5, 200)]).toEqual([100, 75, 200, 2, 1.6]);
    const [ciudad, pueblo] = [{ cf: 60_000, cv: 2 }, { cf: 36_000, cv: 5 }];
    expect([indiferencia(pueblo, ciudad), costeTotal(ciudad, 5000), costeTotal(pueblo, 5000), costeTotal(ciudad, 12_000), costeTotal(pueblo, 12_000)]).toEqual([8000, 70_000, 61_000, 84_000, 96_000]);
    expect([costeTotal({ cf: 2000, cv: 6 }, 1000), costeTotal({ cf: 8000, cv: 2 }, 1000)]).toEqual([8000, 10_000]);
    expect([mil(4000), mil(50_000), mil(-1200)]).toEqual(["4000", "50\u00A0000", "−1200"]);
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
    solve("emp5-01", E01, () => PIEZAS_1.forEach((p) => press(new RegExp(`^${p.n}: `), p.z)));
    solve("emp5-02", E02, () => press(/^Producción de febrero: /, 6, "ArrowUp"));
    solve("emp5-03", E03, () => {
      press(/^Coste sin producir: /, 4, "ArrowUp");
      press(/^Coste con 100 camisetas: /, 2, "ArrowUp");
    });
    solve("emp5-04", E04, () => {
      press(/^Precio: /, 2, "ArrowUp");
      press(/^Ventas: /, 4, "ArrowRight");
    });
    solve("emp5-05", E05, () => {
      press(/^Primera raya: /, 2, "ArrowLeft");
      press(/^Segunda raya: /, 2, "ArrowLeft");
      ["Pocas unidades", "Cantidad media", "Muchas unidades"].forEach((n, k) => press(new RegExp(`^${n}: `), k + 1));
    });
    // Del orden 3 1 4 0 2 al 0 1 2 3 4, intercambiando filas vecinas.
    solve("emp5-06", E06, () => [1, 3, 2, 1, 4, 3].forEach((k) => press(new RegExp(`^Intercambiar las filas ${k} y ${k + 1}`))));
    solve("emp5-07", E07, () => {
      for (let k = 0; k < 3; k += 1) {
        press(/^Entregar una camisa/);
        for (const p of ["Planchar", "Coser", "Cortar"]) press(new RegExp(`^Trabaja el puesto ${p}`));
      }
    });
    solve("emp5-08", E08, () => {
      const orden = [...INICIAL_8] as number[];
      MAQUINAS_8.forEach((_, m) => {
        const h = orden.indexOf(m);
        if (h === m) return;
        press(new RegExp(`^Hueco ${m + 1}: `));
        press(new RegExp(`^Hueco ${h + 1}: `));
        [orden[m], orden[h]] = [orden[h]!, orden[m]!];
      });
    });
    expect(PRODUCTOS_6).toHaveLength(5);
  }, 60_000);

  it("solo lleva dibujo el ejercicio que lo pide", () => {
    EXERCISES.forEach((e, k) => {
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(e.steps.some((p) => p.fig));
      if (!Figure) return;
      for (let beat = 0; beat <= e.steps.length; beat += 1) {
        const { container } = render(<Figure beat={beat} />);
        expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    });
  });
});
