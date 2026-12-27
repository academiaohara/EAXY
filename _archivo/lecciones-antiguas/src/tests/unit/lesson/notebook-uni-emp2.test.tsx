import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import B01 from "@/components/lesson/notebook/uni-emp/B01Sistema";
import B02 from "@/components/lesson/notebook/uni-emp/B02Objetivos";
import B03 from "@/components/lesson/notebook/uni-emp/B03Clasificar";
import B04 from "@/components/lesson/notebook/uni-emp/B04Limitada";
import B05 from "@/components/lesson/notebook/uni-emp/B05Anonima";
import B06 from "@/components/lesson/notebook/uni-emp/B06Formas";
import { B01_DOUBTS, B02_DOUBTS, B03_DOUBTS, B04_DOUBTS, B05_DOUBTS, B06_DOUBTS } from "@/components/lesson/notebook/uni-emp/tema2-dudas";
import {
  BALANCES_3, BIENES_4, DESEMBOLSO_SA, EMPLEADOS_3, ESTADO_3, FACTURA_3, FLUJOS_1, FORMAS_6, GRUPOS_2, INICIAL_3, INICIAL_4, INICIAL_5, LADOS, N_5, PROYECTOS_6,
  RESERVA_SL, SECTORES_3, SENTIDOS, SOLUCION_4, UMBRAL_SL, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, eur, tamano,
} from "@/components/lesson/notebook/uni-emp/tema2";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-emp/TiposEmpresaEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { TEMA_2 } from "@/content/university/tests/empresa/tema-2";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["emp2-01", B01, B01_DOUBTS],
  ["emp2-02", B02, B02_DOUBTS],
  ["emp2-03", B03, B03_DOUBTS],
  ["emp2-04", B04, B04_DOUBTS],
  ["emp2-05", B05, B05_DOUBTS],
  ["emp2-06", B06, B06_DOUBTS],
] as const;
const RETO = 4;
const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "empresa")!.topics.find((t) => t.slug === "tema-2")!;

/** Todas las combinaciones de índices de unas fichas. */
const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getAllByRole("button", { name })[0]!, { key: "Enter" });
};

describe("University; Empresa; Tema 2 La empresa y sus tipos", () => {
  it("el catálogo abre las seis libretas y el test apunta a sus lecciones", () => {
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    const slugs = topic.lessons.map((l) => l.slug);
    expect(new Set(TEMA_2.map((q) => q.lesson))).toEqual(new Set(slugs));
    for (const q of TEMA_2) {
      expect(q.id).toMatch(/^e2-/);
      expect(new Set(q.options).size).toBe(4);
    }
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , doubts] of LESSONS) expect(doubts).toHaveLength(5);
    const ids = LESSONS.flatMap(([id, , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("la corrección de los retos solo admite soluciones correctas", () => {
    expect(combina(Array(6).fill(3)).map((c) => c.map((k) => SENTIDOS[k]!)).filter((s) => checkR1(s).ok)).toEqual([FLUJOS_1.map((f) => f.s)]);
    expect(combina(Array(7).fill(3)).map((c) => c.map((k) => LADOS[k]!)).filter((l) => checkR2(l).ok)).toEqual([GRUPOS_2.map((g) => g.l)]);
    const tres = combina([SECTORES_3.length, EMPLEADOS_3.length, BALANCES_3.length, ESTADO_3.length]).map(([s, e, b, p]) => ({ s: s!, e: e!, b: b!, p: p! }));
    // Menos de 250 empleados, balance de 43 o menos, sector secundario y capital de los dos tipos.
    const buenas = tres.filter((x) => checkR3(x).ok);
    expect(buenas).toEqual(tres.filter((x) => x.s === 1 && EMPLEADOS_3[x.e]! < 250 && BALANCES_3[x.b]! <= 43 && ESTADO_3[x.p] === 30));
    expect(buenas).toHaveLength(6);
    for (const x of buenas) expect(tamano(EMPLEADOS_3[x.e]!, FACTURA_3, BALANCES_3[x.b]!)).toBe("Mediana");
    expect(checkR3(INICIAL_3).ok).toBe(false);
    expect(combina(Array(8).fill(2)).map((c) => c.map(Boolean)).filter((v) => checkR4(v).ok)).toEqual([[...SOLUCION_4]]);
    expect(checkR4(INICIAL_4).ok).toBe(false);
    expect(combina([N_5 + 1, N_5 + 1]).filter(([c, d]) => checkR5({ c: c!, d: d! }).ok)).toEqual([[12, 3]]);
    expect(checkR5(INICIAL_5).ok).toBe(false);
    expect(combina(Array(5).fill(6)).map((c) => c.map((k) => k - 1)).filter((p) => checkR6(p).ok)).toEqual([PROYECTOS_6.map((p) => p.f)]);
    expect(new Set(PROYECTOS_6.map((p) => p.f)).size).toBe(5);
  });

  it("las cuentas y los tamaños de los ejercicios y del test son los que dicen", () => {
    expect([tamano(8, 2.5, 1.8), tamano(40, 12, 9), tamano(40, 12, 11), tamano(260, 20, 15)]).toEqual(["Micro", "Pequeña", "Mediana", "Grande"]);
    expect(tamano(80, 55, 30)).toBe("Mediana");
    expect([tamano(9, 2, 9), tamano(10, 1, 1), tamano(249, 50, 99), tamano(249, 51, 44)]).toEqual(["Micro", "Pequeña", "Mediana", "Grande"]);
    // Las cifras llevan espacio duro para que no se partan: se comparan con espacio normal.
    const llano = (s: string) => s.replace(/\u00a0/g, " ");
    const respuesta = (titulo: string) => llano(EXERCISES.find((e) => llano(e.title).startsWith(titulo))!.answer);
    expect(respuesta("El mismo cierre")).toContain(llano(eur(90000 - 50000)));
    const pone = (D: number, A: number, C: number) => Math.min(Math.max(D - A, 0), Math.max(UMBRAL_SL - C, 0));
    expect([pone(9500, 8500, 1200), pone(14000, 8500, 1200), pone(90000, 50000, 10000)]).toEqual([1000, 1800, 0]);
    let suma = 1000;
    const guarda = [4000, 5000, 3000].map((B) => {
      const v = Math.min(RESERVA_SL * B, UMBRAL_SL - suma);
      suma += v;
      return v;
    });
    expect(guarda).toEqual([800, 1000, 200]);
    expect(respuesta("De 1000 €")).toBe("800 €, 1000 € y 200 €");
    expect([90000 / 3000, DESEMBOLSO_SA * 90000, DESEMBOLSO_SA * 30, 90000 * (1 - DESEMBOLSO_SA)]).toEqual([30, 22500, 7.5, 67500]);
    expect([300 / 2000, (300 / 2000) * 500, 375 / 2500, 300 / 2500]).toEqual([0.15, 75, 0.15, 0.12]);
    expect(4500 + 3000 + 2500).toBe(10000);
    const laboral = (fijos: number[], otros: number[]) => fijos.reduce((a, b) => a + b, 0) > 50 && Math.max(...fijos, ...otros) * 3 <= 100;
    expect([laboral([20, 20, 20, 20], [20]), laboral([22, 22, 22], [34]), laboral([10, 10, 10, 10, 10], [25, 25])]).toEqual([true, false, false]);
    expect(laboral([26, 26, 18], [30])).toBe(true);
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
    solve("emp2-01", B01, () => FLUJOS_1.forEach((f) => press(new RegExp(`^Flujo ${f.n}: `), SENTIDOS.indexOf(f.s))));
    solve("emp2-02", B02, () => GRUPOS_2.forEach((g) => press(new RegExp(`^${g.n}: `), LADOS.indexOf(g.l))));
    solve("emp2-03", B03, () => {
      press(/^Sector: /);
      press(/^Empleados: /, 3);
      press(/^Balance: /);
      press(/^Capital del Estado: /);
    });
    solve("emp2-04", B04, () => SOLUCION_4.forEach((v, k) => v && press(new RegExp(`^${BIENES_4[k % 4]!.n}, ${k < 4 ? "individual" : "SL"}: `))));
    solve("emp2-05", B05, () => {
      press(/^Capital, bloque 12: /);
      press(/^Pagado al firmar, bloque 3: /);
    });
    solve("emp2-06", B06, () => PROYECTOS_6.forEach((p, k) => {
      press(new RegExp(`^Proyecto ${k + 1}: `));
      press(new RegExp(`^Forma: ${FORMAS_6[p.f]}$`));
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
