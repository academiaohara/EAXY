import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A01 from "@/components/lesson/notebook/uni-emp/A01Escasez";
import A02 from "@/components/lesson/notebook/uni-emp/A02Agentes";
import A03 from "@/components/lesson/notebook/uni-emp/A03Demanda";
import A04 from "@/components/lesson/notebook/uni-emp/A04Equilibrio";
import A05 from "@/components/lesson/notebook/uni-emp/A05Desplazamientos";
import A06 from "@/components/lesson/notebook/uni-emp/A06Mercados";
import A07 from "@/components/lesson/notebook/uni-emp/A07Producto";
import A08 from "@/components/lesson/notebook/uni-emp/A08Magnitudes";
import {
  A01_DOUBTS, A02_DOUBTS, A03_DOUBTS, A04_DOUBTS, A05_DOUBTS, A06_DOUBTS, A07_DOUBTS, A08_DOUBTS,
} from "@/components/lesson/notebook/uni-emp/tema1-dudas";
import {
  CASOS_6, COSTES_1, DEM, DEM_3, FLUJOS_2, HUECOS_2, INICIAL_1, INICIAL_3, INICIAL_4, INICIAL_5, INICIAL_6, INICIAL_7, INICIAL_8, MERCADOS_6, OFE, OFE_3, SOLUCION_2, SUCESOS_5,
  cantidad, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8, equilibrio, exceso, total7, type CurvaQ,
} from "@/components/lesson/notebook/uni-emp/tema1";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-emp/EconomiaEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { TEMA_1 } from "@/content/university/tests/empresa/tema-1";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["emp1-01", A01, A01_DOUBTS],
  ["emp1-02", A02, A02_DOUBTS],
  ["emp1-03", A03, A03_DOUBTS],
  ["emp1-04", A04, A04_DOUBTS],
  ["emp1-05", A05, A05_DOUBTS],
  ["emp1-06", A06, A06_DOUBTS],
  ["emp1-07", A07, A07_DOUBTS],
  ["emp1-08", A08, A08_DOUBTS],
] as const;
const RETO = 4;

/** Todas las combinaciones de índices. */
const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);
const bits = (n: number) => combina(Array(n).fill(2)).map((b) => b.map(Boolean));

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const key = (name: RegExp, k: string, times = 1) => {
  for (let i = 0; i < times; i += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: k });
};
const press = (name: RegExp, times = 1) => key(name, "Enter", times);

describe("University; Empresa; Tema 1 Organización de la actividad económica", () => {
  const topic = UNIVERSITY_SUBJECTS.find((s) => s.slug === "empresa")!.topics.find((t) => t.slug === "tema-1")!;

  it("el catálogo abre las ocho libretas, y el test apunta a sus lecciones", () => {
    expect(topic.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(new Set(TEMA_1.map((q) => q.lesson))).toEqual(new Set(topic.lessons.map((l) => l.slug)));
    for (const q of TEMA_1) {
      expect(q.id).toMatch(/^e1-/);
      expect(new Set(q.options).size, q.id).toBe(4);
    }
    for (const e of EXERCISES) expect(topic.lessons[e.lesson! - 1], e.title).toBeDefined();
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [id, , doubts] of LESSONS) {
      expect(doubts).toHaveLength(5);
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size, id).toBe(ids.length);
    }
  });

  it("la corrección de los retos solo admite soluciones correctas", () => {
    const uno = bits(8).flatMap((sillas) => COSTES_1.map((coste) => ({ sillas, coste }))).filter((s) => checkR1(s).ok);
    expect(uno).toHaveLength(56); // las formas de elegir 5 horas de 8
    for (const s of uno) expect([s.sillas.filter(Boolean).length, s.coste]).toEqual([5, "10 mesas"]);

    expect(combina(Array(4).fill(FLUJOS_2.length)).map((c) => c.map((k) => FLUJOS_2[k]!)).filter((f) => checkR2(f).ok)).toEqual([[...SOLUCION_2]]);

    const tres = combina([11, 10, 12, 12]).map(([a, b, c, d]) => ({ dp: a! + 1, dq: 20 * (b! + 1), o0: c!, o1: d! })).filter((s) => checkR3(s).ok);
    expect(tres).toEqual([{ dp: 8, dq: 160, o0: 2, o1: 8 }]);
    expect([cantidad(DEM_3, 8), cantidad(DEM_3, 0), cantidad(OFE_3, 2), cantidad(OFE_3, 8)]).toEqual([0, 160, 0, 120]);

    const cuatro = combina([12, 12]).map(([a, b]) => ({ pe: a! + 2, pf: b! + 2 })).filter((s) => checkR4(s).ok);
    expect(cuatro).toEqual([{ pe: 8, pf: 10 }]);

    const cinco = combina(Array(8).fill(3)).map((c) => [0, 2, 4, 6].map((k) => [c[k]! - 1, c[k + 1]! - 1])).filter((m) => checkR5(m).ok);
    expect(cinco).toEqual([SUCESOS_5.map((s) => (s.curva === 0 ? [s.dir, 0] : [0, s.dir]))]);

    expect(combina(Array(6).fill(5)).map((c) => c.map((k) => k - 1)).filter((z) => checkR6(z).ok)).toEqual([CASOS_6.map((c) => c.c)]);

    const siete = bits(8).flatMap((pib) => (checkR7({ pib, pnn: bits(8)[0]! }).message.startsWith("El PIB está bien") ? bits(8).map((pnn) => ({ pib, pnn })) : [])).filter((s) => checkR7(s).ok);
    expect(siete).toHaveLength(1);
    expect([total7(siete[0]!.pib), total7(siete[0]!.pnn)]).toEqual([21, 16]);

    const ocho = combina([21, 21]).map(([oc, ac]) => ({ oc: oc!, ac: ac! })).filter((s) => s.oc <= s.ac && checkR8(s).ok);
    expect(ocho).toEqual([{ oc: 12, ac: 15 }]);
  });

  it("ningún reto nace resuelto y todos los mensajes dicen algo", () => {
    for (const c of [checkR1(INICIAL_1), checkR2(HUECOS_2.map(() => "—")), checkR3(INICIAL_3), checkR4(INICIAL_4), checkR5(INICIAL_5.mov), checkR6(INICIAL_6.z), checkR7(INICIAL_7), checkR8(INICIAL_8)]) {
      expect(c.ok).toBe(false);
      expect(c.message.length).toBeGreaterThan(20);
    }
  });

  it("las cuentas de la teoría y de los ejercicios son las que dicen", () => {
    expect(equilibrio(DEM, OFE)).toEqual({ p: 5, q: 70 });
    expect([exceso(DEM, OFE, 7), exceso(DEM, OFE, 3)]).toEqual([60, -60]);
    const linea = (k: number, m: number): CurvaQ => ({ k, m });
    // Hoja 1: Q_d = 3·renta − 2P + P_B − P_C; Q_o = 4P − 25·salario.
    const d1 = (renta: number, pb: number, pc: number) => linea(3 * renta + pb - pc, -2);
    const o1 = (salario: number) => linea(-25 * salario, 4);
    expect([d1(50, 12, 10).k, d1(25, 17, 20).k]).toEqual([152, 72]);
    expect(equilibrio(d1(50, 12, 10), o1(4))).toEqual({ p: 42, q: 68 });
    expect(equilibrio(d1(50, 30, 10), o1(4))).toEqual({ p: 45, q: 80 });
    const conDecimales = equilibrio(d1(50, 12, 10), o1(5));
    expect(conDecimales.p).toBeCloseTo(46.1667, 3);
    expect(conDecimales.q).toBeCloseTo(59.6667, 3);
    // Hoja 2.
    const d2 = (renta: number, pb: number) => linea(2 * renta - 0.2 * 100 + 2 * pb + 3220, -2);
    const o2 = (coste: number) => linea(-2 * coste, 1);
    expect(equilibrio(d2(100, 500), o2(50))).toEqual({ p: 1500, q: 1400 });
    const casos = [equilibrio(d2(150, 500), o2(50)), equilibrio(d2(100, 450), o2(50)), equilibrio(d2(100, 500), o2(25))];
    expect(casos.map((c) => [c.p.toFixed(2), c.q.toFixed(2)])).toEqual([["1533.33", "1433.33"], ["1466.67", "1366.67"], ["1483.33", "1433.33"]]);
    expect(exceso(d2(100, 500), o2(50), 1600)).toBe(300);
    // Examen.
    expect(equilibrio(linea(70, -2), linea(-20, 1))).toEqual({ p: 30, q: 10 });
    expect(exceso(linea(70, -2), linea(-20, 1), 25)).toBe(-15);
    // PIB, PIN, PNB y PNN de la hoja.
    const pib = 5 - 2 + (10 - 5);
    const pnb = 20 - 8 + (5 - 2);
    expect([pib, pib - 2, pnb, pnb - 4]).toEqual([8, 6, 15, 11]);
    // Tasas.
    expect([1.5 / 10, 1.5 / 8, 1.875 / 10].map((t) => 100 * t)).toEqual([15, 18.75, 18.75]);
    expect(126 / 120 - 1).toBeCloseTo(0.05, 9);
    expect(128.52 / 126 - 1).toBeCloseTo(0.02, 9);
    expect(111.24 / 108 - 1).toBeCloseTo(0.03, 9);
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
          expect(container.innerHTML, `${id} hoja ${page + 1}`).not.toMatch(/NaN|undefined|Infinity|katex-error/);
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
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
    solve("emp1-01", A01, () => {
      [1, 2, 3, 4, 5].forEach((k) => press(new RegExp(`^Hora ${k}: `)));
      press(/^Coste de oportunidad: /, COSTES_1.indexOf("10 mesas"));
    });
    solve("emp1-02", A02, () => HUECOS_2.forEach((h, k) => press(new RegExp(`^Mercado de ${h}: `), FLUJOS_2.indexOf(SOLUCION_2[k]!))));
    solve("emp1-03", A03, () => {
      key(/^Demanda, corte con P: /, "ArrowDown", 2);
      key(/^Demanda, corte con Q: /, "ArrowRight", 4);
      key(/^Oferta, precio con Q igual a 0: /, "ArrowDown", 3);
      key(/^Oferta, precio con Q igual a 120: /, "ArrowUp", 2);
    });
    solve("emp1-04", A04, () => {
      key(/^Precio morado/, "ArrowUp", 4);
      key(/^Precio naranja/, "ArrowUp", 4);
    });
    solve("emp1-05", A05, () => SUCESOS_5.forEach((s, k) => {
      press(new RegExp(`^Noticia ${k + 1}$`));
      key(s.curva === 0 ? /^Curva de demanda: / : /^Curva de oferta: /, s.dir === 1 ? "ArrowRight" : "ArrowLeft");
    }));
    solve("emp1-06", A06, () => CASOS_6.forEach((c) => {
      press(new RegExp(`^Caso: ${c.n}$`));
      press(new RegExp(`^Mercado: ${MERCADOS_6[c.c]}$`));
    }));
    solve("emp1-07", A07, () => {
      press(/^Valor añadido nacional, en el país/);
      press(/^Valor añadido extranjera, en el país/);
      press(/^Ver el PNN$/);
      press(/^Valor añadido nacional, en el país/);
      press(/^Depreciación nacional, en el país/);
      press(/^Valor añadido nacional, fuera/);
      press(/^Depreciación nacional, fuera/);
    });
    solve("emp1-08", A08, () => {
      key(/^Línea entre activos e inactivos: /, "ArrowRight", 3);
      key(/^Línea entre ocupados y parados: /, "ArrowRight", 2);
    });
  }, 60_000);

  it("solo lleva dibujo el ejercicio que lo pide", () => {
    expect(FIGURES.filter(Boolean)).toHaveLength(7);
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
