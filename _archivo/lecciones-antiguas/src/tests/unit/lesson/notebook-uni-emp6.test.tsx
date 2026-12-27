import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import F01 from "@/components/lesson/notebook/uni-emp/F01Sistema";
import F02 from "@/components/lesson/notebook/uni-emp/F02Estudios";
import F03 from "@/components/lesson/notebook/uni-emp/F03Segmentacion";
import F04 from "@/components/lesson/notebook/uni-emp/F04Producto";
import F05 from "@/components/lesson/notebook/uni-emp/F05Precio";
import F06 from "@/components/lesson/notebook/uni-emp/F06Distribucion";
import F07 from "@/components/lesson/notebook/uni-emp/F07Comunicacion";
import { F01_DOUBTS, F02_DOUBTS, F03_DOUBTS, F04_DOUBTS, F05_DOUBTS, F06_DOUBTS, F07_DOUBTS } from "@/components/lesson/notebook/uni-emp/tema6-dudas";
import {
  ACCIONES_7, CANALES_6, COBERTURAS_6, CUADRANTES_7, INICIAL_2, INICIAL_3, INICIAL_4, INICIAL_5, PRODUCTOS_4, PRODUCTOS_6, TAREAS_1,
  beneficio4, beneficio5, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, ventas4,
} from "@/components/lesson/notebook/uni-emp/tema6";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-emp/MarketingEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { TEMA_6 } from "@/content/university/tests/empresa/tema-6";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["emp6-01", F01, F01_DOUBTS],
  ["emp6-02", F02, F02_DOUBTS],
  ["emp6-03", F03, F03_DOUBTS],
  ["emp6-04", F04, F04_DOUBTS],
  ["emp6-05", F05, F05_DOUBTS],
  ["emp6-06", F06, F06_DOUBTS],
  ["emp6-07", F07, F07_DOUBTS],
] as const;
const RETO = 4;
const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "empresa")!.topics.find((t) => t.slug === "tema-6")!;

/** Todas las combinaciones de índices de unas fichas. */
const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getAllByRole("button", { name })[0]!, { key });
};

describe("University; Empresa; Tema 6 Marketing", () => {
  it("el catálogo abre las siete libretas, y el test cubre todas las lecciones", () => {
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(new Set(TEMA_6.map((q) => q.lesson))).toEqual(new Set(topic.lessons.map((l) => l.slug)));
    expect(new Set(TEMA_6.map((q) => q.id)).size).toBe(TEMA_6.length);
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) {
      expect(doubts).toHaveLength(5);
      for (const page of doubts) expect(page.length).toBeGreaterThan(0);
    }
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos solo admite soluciones correctas", () => {
    expect(combina(Array(6).fill(3)).filter((l) => checkR1(l).ok)).toEqual([TAREAS_1.map((t) => t.c)]);
    const ordenes = combina(Array(6).fill(6)).filter((o) => new Set(o).size === 6);
    expect(ordenes.filter((o) => checkR2(o).ok)).toEqual([[0, 1, 2, 3, 4, 5]]);
    const sitios = combina([11, 11]).map(([p, c]) => ({ p: p!, c: c! })).filter((s) => checkR3(s).ok);
    expect(sitios).toHaveLength(9);
    for (const s of sitios) expect(Math.abs(s.p - 4) <= 1 && Math.abs(s.c - 7) <= 1).toBe(true);
    const curvas = combina(Array(4).fill(17)).map((v) => v.map((k) => k / 2)).filter((x) => checkR4(x).ok);
    expect(curvas.length).toBeGreaterThan(0);
    for (const x of curvas) x.forEach((v, k) => expect(v >= 2 * PRODUCTOS_4[k]!.f && v <= 2 * PRODUCTOS_4[k]!.f + 2 && ![2, 4, 6].includes(v)).toBe(true));
    expect(Array.from({ length: 30 }, (_, k) => k + 1).filter((p) => checkR5(p).ok)).toEqual([20]);
    expect(beneficio5(20)).toBe(50);
    const seis = combina([4, 4, 4, 4, 4, 4]).map((c) => c.map((k, i) => (i % 2 ? COBERTURAS_6 : CANALES_6)[k]!)).filter((v) => checkR6(v).ok);
    expect(seis).toEqual([PRODUCTOS_6.flatMap((p) => [p.canal, p.cob])]);
    expect(combina(Array(6).fill(5)).map((c) => c.map((k) => k - 1)).filter((l) => checkR7(l).ok)).toEqual([ACCIONES_7.map((a) => a.c)]);
    for (const c of [checkR2(INICIAL_2), checkR3(INICIAL_3), checkR4(INICIAL_4), checkR5(INICIAL_5)]) expect(c.ok).toBe(false);
  });

  it("la curva del ciclo de vida hace lo que dice cada fase", () => {
    expect(beneficio4(1)).toBeLessThan(0);
    expect(ventas4(4) / ventas4(2)).toBeGreaterThan(3);
    expect(Math.abs(ventas4(6) - ventas4(4)) / ventas4(4)).toBeLessThan(0.1);
    expect(ventas4(8)).toBeLessThan(ventas4(6) / 2 + 0.5);
    for (const x of [2.5, 4, 5, 6, 7, 8]) expect(beneficio4(x)).toBeGreaterThan(0);
  });

  it("las cuentas de los ejercicios y del test salen", () => {
    const de = (titulo: string) => EXERCISES.find((e) => e.title === titulo)!.answer;
    const num = (v: number) => v.toLocaleString("es-ES", { useGrouping: true }).replace(/\./g, " ");
    expect([1200, 600, 200].map((v) => (v * 100) / 2000)).toEqual([60, 30, 10]);
    const segmento = Math.round(240_000 * 0.35 * 0.2);
    for (const v of [segmento, segmento * 90, segmento * 90 * 0.05]) expect(de("¿Cuánto vale un segmento?")).toContain(num(v));
    expect((450 / 3000) * 100).toBeCloseTo(15);
    expect((495 / 3600) * 100).toBeCloseTo(13.75);
    const coste = 60_000 / 10_000 + 8;
    expect([coste, coste * 1.25, 3.5 / 17.5]).toEqual([14, 17.5, 0.2]);
    expect(40 - 50 + 6 * (25 - 5)).toBe(110);
    expect(10 * 1.2 * 1.5).toBe(18);
    const correcta = (id: string) => { const q = TEMA_6.find((v) => v.id === id)!; return q.options[q.answer]; };
    expect(correcta("e6-estratificado")).toBe(String((80 * 200) / 800));
    expect(correcta("e6-cuota")).toBe(`${(240 / (240 + 960)) * 100} %`);
    expect(correcta("e6-margen")).toBe(`${24 * 1.25} €`);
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
    solve("emp6-01", F01, () => TAREAS_1.forEach((t) => press(new RegExp(`^${t.t}: `), t.c)));
    solve("emp6-02", F02, () => {
      // Burbuja sobre el orden inicial: cada intercambio de vecinas deja la menor arriba.
      const o = [...INICIAL_2];
      for (let i = 0; i < 6; i += 1)
        for (let k = 0; k < 5; k += 1)
          if (o[k]! > o[k + 1]!) {
            [o[k], o[k + 1]] = [o[k + 1]!, o[k]!];
            press(new RegExp(`^Intercambiar las filas ${k + 1} y ${k + 2}`));
          }
    });
    solve("emp6-03", F03, () => {
      press(/^Tu marca: /, INICIAL_3.p - 4, "ArrowLeft");
      press(/^Tu marca: /, 7 - INICIAL_3.c, "ArrowUp");
    });
    solve("emp6-04", F04, () =>
      PRODUCTOS_4.forEach((p, k) => {
        const pasos = (2 * p.f + 1 - INICIAL_4[k]!) * 2;
        press(new RegExp(`^Producto ${p.n}: `), Math.abs(pasos), pasos > 0 ? "ArrowRight" : "ArrowLeft");
      }));
    solve("emp6-05", F05, () => press(/^Precio: /, 20 - INICIAL_5, "ArrowUp"));
    solve("emp6-06", F06, () =>
      PRODUCTOS_6.forEach((p) => {
        press(new RegExp(`^Canal de ${p.n}: `), (CANALES_6 as readonly string[]).indexOf(p.canal));
        press(new RegExp(`^Cobertura de ${p.n}: `), (COBERTURAS_6 as readonly string[]).indexOf(p.cob));
      }));
    solve("emp6-07", F07, () =>
      ACCIONES_7.forEach((a) => {
        press(new RegExp(`^${a.t}: `));
        press(new RegExp(`^Cuadrante ${CUADRANTES_7[a.c]}`));
      }));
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
