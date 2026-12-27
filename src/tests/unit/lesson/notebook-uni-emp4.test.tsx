import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import D01 from "@/components/lesson/notebook/uni-emp/D01Patrimonio";
import D02 from "@/components/lesson/notebook/uni-emp/D02Balance";
import D03 from "@/components/lesson/notebook/uni-emp/D03Resultados";
import D04 from "@/components/lesson/notebook/uni-emp/D04Economica";
import D05 from "@/components/lesson/notebook/uni-emp/D05Financiera";
import D06 from "@/components/lesson/notebook/uni-emp/D06Fuentes";
import D07 from "@/components/lesson/notebook/uni-emp/D07Tiempo";
import D08 from "@/components/lesson/notebook/uni-emp/D08Van";
import D09 from "@/components/lesson/notebook/uni-emp/D09Tir";
import {
  D01_DOUBTS, D02_DOUBTS, D03_DOUBTS, D04_DOUBTS, D05_DOUBTS, D06_DOUBTS, D07_DOUBTS, D08_DOUBTS, D09_DOUBTS,
} from "@/components/lesson/notebook/uni-emp/tema4-dudas";
import {
  CAJA_3, DATOS_4, DECISION_8, ELEGIR_9, FUENTES_6, INICIAL_2, INICIAL_3, INICIAL_4, INICIAL_5, INICIAL_7, INICIAL_8, INICIAL_9, MASAS_1, NECESIDADES_6, OPERACIONES_3, PARTIDAS_1, PROYECTOS_9, RESULTADO_3,
  checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, checkR8, checkR9, hoy7, masas2, mil, plazo, rf, tir, valor8, van,
} from "@/components/lesson/notebook/uni-emp/tema4";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-emp/FinanzasEjercicios";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { TEMA_4 } from "@/content/university/tests/empresa/tema-4";
import { DUDAS_TEMA_4 } from "@/content/university/tests/empresa/tema-4-dudas";
import { OPCIONES_TEMA_4 } from "@/content/university/tests/empresa/tema-4-opciones";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["emp4-01", D01, D01_DOUBTS],
  ["emp4-02", D02, D02_DOUBTS],
  ["emp4-03", D03, D03_DOUBTS],
  ["emp4-04", D04, D04_DOUBTS],
  ["emp4-05", D05, D05_DOUBTS],
  ["emp4-06", D06, D06_DOUBTS],
  ["emp4-07", D07, D07_DOUBTS],
  ["emp4-08", D08, D08_DOUBTS],
  ["emp4-09", D09, D09_DOUBTS],
] as const;
const RETO = 4;
const TOPIC = UNIVERSITY_SUBJECTS.find((s) => s.slug === "empresa")!.topics.find((t) => t.slug === "tema-4")!;

const combina = (ns: readonly number[]): number[][] => ns.reduce<number[][]>((acc, n) => acc.flatMap((a) => Array.from({ length: n }, (_, k) => [...a, k])), [[]]);
const rango = (a: number, b: number, p: number) => Array.from({ length: Math.round((b - a) / p) + 1 }, (_, k) => a + k * p);
/** Solo aprueba la solución, y falla al cambiar cualquiera de sus piezas. */
const unica = <V,>(sol: readonly V[], valores: readonly V[], ok: (v: V[]) => boolean) => {
  expect(ok([...sol])).toBe(true);
  sol.forEach((bueno, k) => valores.filter((v) => v !== bueno).forEach((v) => expect(ok(sol.map((w, i) => (i === k ? v : w)))).toBe(false)));
};

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const literal = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

describe("University; Empresa; Tema 4 Decisiones de inversión y financiación", () => {
  it("el catálogo abre las nueve libretas y los ejercicios y el test apuntan a lecciones que existen", () => {
    expect(TOPIC.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    for (const e of EXERCISES) expect(TOPIC.lessons[e.lesson! - 1], e.title).toBeDefined();
    const slugs = TOPIC.lessons.map((l) => l.slug);
    expect(new Set(TEMA_4.map((q) => q.lesson))).toEqual(new Set(slugs));
    for (const q of TEMA_4) {
      expect(DUDAS_TEMA_4[q.id], q.id).toBeDefined();
      expect(OPCIONES_TEMA_4[q.id]!.map((w) => w === null), q.id).toEqual(q.options.map((_, k) => k === q.answer));
    }
  });

  it("cada hoja tiene su lista de dudas, con ids únicos dentro de la lección", () => {
    for (const [id, , doubts] of LESSONS) {
      expect(doubts, id).toHaveLength(5);
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size, id).toBe(ids.length);
    }
  });

  it("la corrección de los retos solo admite la solución correcta", () => {
    unica(PARTIDAS_1.map((p) => p.m as number), [-1, 0, 1, 2, 3, 4], (m) => checkR1(m).ok);
    const dos = rango(10, 80, 5).flatMap((a) => rango(a + 10, 90, 5).map((b) => ({ a, b }))).filter((s) => checkR2(s).ok);
    expect(dos).toEqual([{ a: 50, b: 75 }]);
    expect(masas2(dos[0]!)).toEqual({ pn: 50, pnc: 25, pc: 25, fm: 15, deuda: 1 });
    const bien3 = { r: OPERACIONES_3.map((o) => o.r as string), c: OPERACIONES_3.map((o) => o.c as string) };
    unica(bien3.r, RESULTADO_3 as readonly string[], (r) => checkR3({ ...bien3, r }).ok);
    unica(bien3.c, CAJA_3 as readonly string[], (c) => checkR3({ ...bien3, c }).ok);
    const cuatro = rango(1, 30, 1).flatMap((margen) => rango(0.25, 3, 0.25).map((rotacion) => ({ margen, rotacion }))).filter((s) => checkR4(s).ok);
    expect(cuatro).toEqual([{ margen: 20, rotacion: 1.5 }]);
    expect(DATOS_4.bait / DATOS_4.activo).toBeCloseTo(0.3);
    const cinco = [0, 1].flatMap((banco) => rango(0, 3, 0.25).map((deuda) => ({ banco, deuda }))).filter((s) => checkR5(s).ok);
    expect(cinco).toEqual([{ banco: 1, deuda: 1.5 }]);
    unica(NECESIDADES_6.map((e) => e.f as number), [-1, 0, 1, 2, 3, 4], (f) => checkR6(f).ok);
    const ordenes = combina(Array(5).fill(5)).filter((o) => new Set(o).size === 5 && checkR7(o).ok);
    expect(ordenes).toEqual([[2, 0, 1, 4, 3]]);
    expect(ordenes[0]!.map((k) => Math.round(hoy7(k)))).toEqual([1200, 1100, 1000, 900, 800]);
    const ocho = combina([2, 4, 4, 3]).map(([s, e1, e3, d]) => ({ resta: s === 1, e1: e1!, e3: e3!, d: DECISION_8[d!]! })).filter((s) => checkR8(s).ok);
    expect(ocho).toEqual([{ resta: true, e1: 1, e3: 3, d: "se rechaza" }]);
    expect(valor8(ocho[0]!)).toBeCloseTo(-0.38, 2);
    const nueve = rango(0, 38, 1).flatMap((tirB) => rango(0, 38, 1).flatMap((corte) => ELEGIR_9.map((d) => ({ tirB, corte, d })))).filter((s) => checkR9(s).ok);
    expect(nueve).toEqual([{ tirB: 25, corte: 20, d: "B" }]);
    expect(tir(PROYECTOS_9.A)).toBeCloseTo(0.3);
    expect(tir(PROYECTOS_9.B)).toBeCloseTo(0.25);
    expect(van(PROYECTOS_9.A, 0.2)).toBeCloseTo(van(PROYECTOS_9.B, 0.2));
    expect([van(PROYECTOS_9.A, 0.1), van(PROYECTOS_9.B, 0.1)].map(Math.round)).toEqual([182, 273]);
    for (const c of [checkR2(INICIAL_2), checkR3(INICIAL_3), checkR4(INICIAL_4), checkR5(INICIAL_5), checkR7(INICIAL_7), checkR8(INICIAL_8), checkR9(INICIAL_9)]) expect(c.ok).toBe(false);
  });

  it("las cuentas de los ejercicios, recalculadas, salen en sus pasos", () => {
    const dice = (titulo: string, ...datos: string[]) => {
      const e = EXERCISES.find((x) => x.title === titulo)!;
      expect(e, titulo).toBeDefined();
      const texto = [...e.steps.flatMap((p) => [p.tex, p.say]), e.answer].join(" ").replace(/\\,|\\ |\{,\}|[\s\u00A0]/g, (m) => (m === "{,}" ? "," : ""));
      for (const d of datos) expect(texto, `${titulo}: ${d}`).toContain(d.replace(/[\s\u00A0]/g, "").replace("−", "-"));
    };
    const dec = (v: number, d = 1) => v.toFixed(d).replace(/\.?0+$/, "").replace(".", ",");
    const pc = (v: number, d = 2) => dec(v * 100, d);

    const activo = 75000 + 40000 + 6750 + 5000 + 10000 + 8000 + 4000 + 34000 + 1000;
    const pasivo = 30000 + 3000 + 2000 + 750;
    dice("El balance de un taller metálico", mil(activo), mil(activo - pasivo), mil(activo - pasivo - 6000), dec(57000 / 5750, 2), dec(pasivo / (activo - pasivo), 2));
    const final = 29000 + 50000 - 10000 + 10000 + 2000 + 5000 - 1000 + 8000 + 3000 - 2000 + 2000;
    expect(final).toBe(50000 + 8000 + 1000 - 10000 + 9000 + 27000 + 2000 + 5000 + 3000 + 1000);
    dice("Cinco operaciones y un balance nuevo", mil(final));
    dice("El resultado antes de impuestos", "2775000");
    expect(10570000 - 4800000 + 3750000 - 3400000 - 1900000 - 600000 - 195000 - 650000).toBe(2775000);
    expect(6000 - (2000 + 2000 - 3000) - 1000 - 2000).toBe(2000);
    const bait = 24000 - 6000 - 5000 - 3000 - 2000 - 1700 - 1000;
    const bn = (bait - 300) * 0.75;
    expect(3000 + 4000 + bn + 6000 + 1000 + 1000 + (bait - 300) * 0.25).toBe(20000);
    dice("Una asesoría: resultado, balance y fondo de maniobra", mil(bait), mil(bn), mil(15000 - 2000 - (bait - 300) * 0.25));
    dice("Un robo justo antes de cerrar el año", mil(4500 * 0.75), mil(14500 - 2000 - 1125), mil(19500 - 6000 - 3125));

    expect([rf(0.2, 0.1, 0), rf(0.2, 0.1, 1), rf(0.05, 0.1, 1)].map((v) => Math.round(v * 100))).toEqual([20, 30, 0]);
    expect(rf(0.25, 0.1, 1)).toBeCloseTo(0.4);
    const fa = (2000 - 0.24 * 7500) / 0.16;
    dice("Calcular la deuda a partir de los intereses", mil(fa), pc(2000 / (7500 + fa)));
    expect(rf(2000 / (7500 + fa), 0.16, fa / 7500)).toBeCloseTo(0.24);
    expect(rf(0.21, 0.15, 2 / 3)).toBeCloseTo(0.25);
    dice("La rotación, a partir de la rentabilidad financiera", dec(0.21 / 0.48, 4));
    expect(rf(0.12, 0.16, 1.5)).toBeCloseTo(0.06);
    expect(rf(0.2, 0.13, 0.6)).toBeCloseTo(0.242);
    dice("Despejar la rentabilidad económica", mil(0.242 * 75000));
    dice("Una operadora con los intereses dentro de los gastos", pc(65000 / 950000), pc(55000 / 700000));
    expect(rf(4.83 / 75, 0.05, 63 / 12)).toBeCloseTo(0.14);
    dice("Una minera muy endeudada", pc(4.83 / 75), dec(63 / 12, 2));

    const maquina = [-35000, 10500, 14000, 28000];
    dice("Una máquina con dos tasas", dec(van(maquina, 0.15)), dec(van(maquina, 0.2)));
    expect(tir(maquina)).toBeCloseTo(0.195, 3);
    const examen = [-75000, 60000, 0, 15000];
    dice("VAN, TIR y plazo de una inversión que solo devuelve lo puesto", dec(van(examen, 0.05)));
    expect(tir(examen)).toBeCloseTo(0);
    expect([plazo(examen, 0.05), plazo(examen)]).toEqual([null, 3]);
    const [a, b] = [[-10000, 4000, 4000, 4000, 4000], [-10000, 3000, 4000, 5000, 6000]];
    dice("Dos formas de gestionar la misma inversión", dec(van(a, 0.08)), dec(van(b, 0.08)), pc(tir(a), 1), pc(tir(b), 1), dec(van(a.slice(0, 4), 0.08)), dec(van(b.slice(0, 4), 0.08)));
    expect([plazo(a, 0.08), plazo(b, 0.08)]).toEqual([3, 3]);
    const [fA, fB] = [[-6600, 4800, 4200], [-10500, 6600, 6600]];
    const x = (1800 + Math.sqrt(1800 ** 2 + 4 * 3900 * 2400)) / 7800;
    expect(van(fA, x - 1)).toBeCloseTo(van(fB, x - 1));
    dice("Dos proyectos y el corte de Fisher", dec(x, 4), dec(1 + tir(fA), 4), dec(1 + tir(fB), 4), pc(tir(fB), 1));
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
        cleanup();
      }
    }
  }, 120_000);

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven manipulándolo", () => {
    const solve = (id: string, Lesson: () => React.ReactNode, act: () => void) => {
      openAt(id, RETO);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("emp4-01", D01, () => PARTIDAS_1.forEach((p) => {
      press(new RegExp(`^Partida «${p.n}»`));
      press(new RegExp(`^Masa «${MASAS_1[p.m]}»`));
    }));
    solve("emp4-02", D02, () => {
      press(/^Comienzo del pasivo corriente/, 5, "ArrowDown");
      press(/^Final del patrimonio neto/, 4, "ArrowDown");
    });
    solve("emp4-03", D03, () => OPERACIONES_3.forEach((o) => {
      press(new RegExp(`^${literal(o.t)}; resultado: `), RESULTADO_3.indexOf(o.r));
      press(new RegExp(`^${literal(o.t)}; caja: `), CAJA_3.indexOf(o.c));
    }));
    solve("emp4-04", D04, () => {
      press(/^Esquina: /, 12, "ArrowUp");
      press(/^Esquina: /, 4, "ArrowLeft");
    });
    solve("emp4-05", D05, () => {
      press(/^Banco: /);
      press(/^Deuda: /, 6, "ArrowRight");
    });
    solve("emp4-06", D06, () => NECESIDADES_6.forEach((e) => {
      press(new RegExp(`^Necesidad «${literal(e.t.join(" "))}»`));
      press(new RegExp(`^Fuente «${FUENTES_6[e.f]}»`));
    }));
    solve("emp4-07", D07, () => [2, 1, 4].forEach((k) => press(new RegExp(`^Intercambiar las filas ${k} y ${k + 1}`))));
    solve("emp4-08", D08, () => {
      press(/^Signo del desembolso: /);
      press(/^Exponente del flujo del año 1: /);
      press(/^Exponente del flujo del año 3: /, 3);
      press(/^Decisión: /, 2);
    });
    solve("emp4-09", D09, () => {
      press(/^TIR de B: /, 20, "ArrowRight");
      press(/^Corte de Fisher: /, 15, "ArrowLeft");
      press(/^Proyecto elegido/, 2);
    });
  }, 60_000);

  it("solo lleva dibujo el ejercicio que lo pide", () => {
    EXERCISES.forEach((e, k) => {
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(e.steps.some((p) => p.fig));
      if (!Figure) return;
      for (let beat = 0; beat <= e.steps.length; beat += 1) {
        const { container } = render(<Figure beat={beat} />);
        expect(container.innerHTML).not.toMatch(/NaN|undefined/);
        cleanup();
      }
    });
  });
});
