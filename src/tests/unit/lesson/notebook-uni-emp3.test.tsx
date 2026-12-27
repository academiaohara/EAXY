import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import C01 from "@/components/lesson/notebook/uni-emp/C01Entorno";
import C02 from "@/components/lesson/notebook/uni-emp/C02Fuerzas";
import C03 from "@/components/lesson/notebook/uni-emp/C03Barreras";
import C04 from "@/components/lesson/notebook/uni-emp/C04Dafo";
import C05 from "@/components/lesson/notebook/uni-emp/C05Integracion";
import C06 from "@/components/lesson/notebook/uni-emp/C06Crecimiento";
import C07 from "@/components/lesson/notebook/uni-emp/C07Competitiva";
import { C01_DOUBTS, C02_DOUBTS, C03_DOUBTS, C04_DOUBTS, C05_DOUBTS, C06_DOUBTS, C07_DOUBTS } from "@/components/lesson/notebook/uni-emp/tema3-dudas";
import {
  CASILLAS_4, EMPRESAS_7, FICHAS_4, FILAS_7, FUERZAS_2, HECHOS_1, INICIAL_3, PLANTA_3, RELACION_6, RUEDA_2, SOLUCION_7, TIPOS_3, TIPOS_5, VIA_6,
  checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, costeMedio, estira,
} from "@/components/lesson/notebook/uni-emp/tema3";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-emp/EstrategiaEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { TEMA_3 } from "@/content/university/tests/empresa/tema-3";
import { DUDAS_UNI_EMP3 } from "@/lib/tutor/dudas/uni-emp3";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["emp3-01", C01, C01_DOUBTS],
  ["emp3-02", C02, C02_DOUBTS],
  ["emp3-03", C03, C03_DOUBTS],
  ["emp3-04", C04, C04_DOUBTS],
  ["emp3-05", C05, C05_DOUBTS],
  ["emp3-06", C06, C06_DOUBTS],
  ["emp3-07", C07, C07_DOUBTS],
] as const;
const RETO = 4;
const TOPIC = UNIVERSITY_SUBJECTS.find((s) => s.slug === "empresa")!.topics.find((t) => t.slug === "tema-3")!;

/** Todas las combinaciones de índices de unas fichas. */
const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};

describe("University; Empresa; Tema 3 Entorno y estrategia", () => {
  it("el catálogo abre las siete libretas y el test habla de sus lecciones", () => {
    expect(TOPIC.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    const slugs = TOPIC.lessons.map((l) => l.slug);
    expect([...new Set(TEMA_3.map((q) => q.lesson))].sort()).toEqual([...slugs].sort());
    // La posición de la correcta va repartida.
    for (const k of [0, 1, 2, 3]) expect(TEMA_3.filter((q) => q.answer === k).length).toBeGreaterThanOrEqual(4);
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) {
      expect(doubts).toHaveLength(5);
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const page of doubts) expect(page.length).toBeGreaterThan(0);
    }
  });

  it("la corrección de los retos solo admite la solución correcta", () => {
    expect(combina(Array(6).fill(3)).filter((z) => checkR1(z).ok)).toEqual([HECHOS_1.map((h) => h.z)]);
    expect(combina(Array(5).fill(6)).map((c) => c.map((v) => v - 1)).filter((h) => checkR2(h).ok)).toEqual([[0, 1, 2, 3, 4]]);
    expect([...RUEDA_2].sort()).toEqual([-1, 0, 1, 2, 3, 4].sort());
    const tres = combina([PLANTA_3.max - PLANTA_3.min + 1, 4]).map(([q, t]) => ({ q: q! + PLANTA_3.min, tipo: TIPOS_3[t!]! })).filter((s) => checkR3(s).ok);
    expect(tres).toEqual([{ q: 10, tipo: "económica" }]);
    expect(costeMedio(10)).toBe(PLANTA_3.precio);
    expect(combina(Array(8).fill(5)).filter((c) => checkR4(c.map((v) => v - 1)).ok).map((c) => c.map((v) => v - 1))).toEqual([FICHAS_4.map((f) => f.c)]);
    for (const k of [0, 1, 2, 3]) expect(FICHAS_4.filter((f) => f.c === k)).toHaveLength(2);
    const cinco = combina([3, 3, 3]).map(([a, b, t]) => ({ ini: a!, fin: b! + 2, tipo: TIPOS_5[t!]! })).filter((s) => checkR5(s).ok);
    expect(cinco).toEqual([{ ini: 1, fin: 4, tipo: "parcial" }]);
    const seis = combina([2, 2, 2, 3, 4]).map(([p, v, g, r, w]) => ({ producto: p!, vertical: v!, paises: g!, relacion: RELACION_6[r!]!, via: VIA_6[w!]! })).filter((s) => checkR6(s).ok);
    expect(seis).toEqual([{ producto: 1, vertical: 0, paises: 1, relacion: "relacionada", via: "acuerdo" }]);
    const siete = combina(Array(8).fill(3)).map((c) => [c.slice(0, 4), c.slice(4)].map((e) => e.map((v, k) => FILAS_7[k]!.v[v]!))).filter((f) => checkR7(f).ok);
    expect(siete).toEqual([SOLUCION_7.map((f) => [...f])]);
  });

  it("la empresa se estira por la cadena sin soltar nunca su fase", () => {
    expect(estira({ ini: 2, fin: 2 }, 0)).toEqual({ ini: 0, fin: 2 });
    expect(estira({ ini: 0, fin: 4 }, 0)).toEqual({ ini: 1, fin: 4 });
    expect(estira({ ini: 1, fin: 4 }, 3)).toEqual({ ini: 1, fin: 2 });
    expect(estira({ ini: 0, fin: 4 }, 2)).toEqual({ ini: 0, fin: 4 });
  });

  it("las cuentas de los ejercicios y del test salen", () => {
    const cme = (cf: number, q: number, cv: number) => cf / q + cv;
    const minima = (cf: number, p: number, cv: number) => cf / (p - cv);
    const answer = (title: string) => EXERCISES.find((e) => e.title === title)!.answer;
    expect([cme(120000, 40000, 15), cme(120000, 5000, 15)]).toEqual([18, 39]);
    expect(answer("Una fábrica grande y una pequeña")).toContain("18 € y 39 €");
    expect([minima(90000, 5, 2), minima(90000, 4, 2)]).toEqual([30000, 45000]);
    expect(answer("¿Cuánto hay que vender para entrar?")).toBe("a) 30 000 bombillas; b) 45 000 bombillas");
    expect([40 - 32, 36 - 22, 70 - 45, 36 - 32]).toEqual([8, 14, 25, 4]);
    expect(answer("Dos lámparas, dos estrategias")).toContain("A, 14 €; B, 25 €");
    const q = TEMA_3.find((t) => t.id === "e3-escala")!;
    expect(q.options[q.answer]).toBe(`${cme(50000, 5000, 6) - cme(50000, 10000, 6)} €`);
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

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven con el teclado", () => {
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
    solve("emp3-01", C01, () => HECHOS_1.forEach((h) => press(new RegExp(`^${h.l.join(" ")}: `), 2 - h.z)));
    solve("emp3-02", C02, () => FUERZAS_2.forEach((f, k) => press(new RegExp(`^${f}: `), (RUEDA_2 as readonly number[]).indexOf(k))));
    solve("emp3-03", C03, () => {
      for (let k = INICIAL_3.q; k < 10; k += 1) fireEvent.keyDown(screen.getByLabelText(/^Cantidad: /), { key: "ArrowRight" });
      press(/^Tipo de barrera: /, 2);
    });
    solve("emp3-04", C04, () =>
      FICHAS_4.forEach((f) => {
        press(new RegExp(`^Ficha ${f.t}: `));
        press(new RegExp(`^Casilla ${CASILLAS_4[f.c]}: `));
      }),
    );
    solve("emp3-05", C05, () => {
      press(/^Fase tela: /);
      press(/^Fase tienda: /);
      press(/^Tipo de integración: /, 2);
    });
    solve("emp3-06", C06, () => {
      press(/^Eje de productos: /);
      press(/^Eje de países: /);
      press(/^Diversificación: /);
      press(/^Vía de crecimiento: /, 3);
    });
    solve("emp3-07", C07, () =>
      EMPRESAS_7.forEach((e, i) => FILAS_7.forEach((r, k) => press(new RegExp(`^${r.n} de ${e}: `), (r.v as readonly string[]).indexOf(SOLUCION_7[i]![k]!)))),
    );
  }, 60_000);

  it("cada ejercicio tiene una duda por paso, y solo lleva dibujo el que lo pide", () => {
    expect(DUDAS_UNI_EMP3.map((d) => d.index)).toEqual(EXERCISES.map((_, k) => k));
    EXERCISES.forEach((e, k) => {
      expect(DUDAS_UNI_EMP3[k]!.sections, e.title).toHaveLength(e.steps.length);
      expect(e.lesson).toBeGreaterThanOrEqual(1);
      expect(e.lesson).toBeLessThanOrEqual(LESSONS.length);
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(e.steps.some((p) => p.fig));
      if (!Figure) return;
      const { container } = render(<Figure beat={e.steps.length} />);
      expect(container.innerHTML).not.toMatch(/NaN|undefined/);
      cleanup();
    });
  });
});
