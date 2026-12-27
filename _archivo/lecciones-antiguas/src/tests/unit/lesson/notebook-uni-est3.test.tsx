import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import C01 from "@/components/lesson/notebook/uni-est/C01Discreta";
import C02 from "@/components/lesson/notebook/uni-est/C02Densidad";
import C03 from "@/components/lesson/notebook/uni-est/C03Binomial";
import C04 from "@/components/lesson/notebook/uni-est/C04Normal";
import C05 from "@/components/lesson/notebook/uni-est/C05Combinacion";
import C06 from "@/components/lesson/notebook/uni-est/C06Exponencial";
import C07 from "@/components/lesson/notebook/uni-est/C07Poisson";
import C08 from "@/components/lesson/notebook/uni-est/C08Weibull";
import * as D from "@/components/lesson/notebook/uni-est/tema3-dudas";
import { AVERIAS, ESCALERA, INGRESO, R2, R3, R4, R6, R7, checkR2, checkR3, checkR4, checkR6, checkR7, resumen } from "@/components/lesson/notebook/uni-est/tema3";
import { binomial, chi2, comb, exponencial, fisher, normal, poisson, probabilidad, tStudent, weibull } from "@/components/lesson/notebook/uni-est/distribuciones";
import { CurvaDist } from "@/components/lesson/notebook/uni-est/distribucion";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-est/VariablesEjercicios";
import { DUDAS_UNI_EST3 } from "@/lib/tutor/dudas/uni-est3";
import { TEMA_3 } from "@/content/university/tests/estadistica/tema-3";
import { DUDAS_TEMA_3 } from "@/content/university/tests/estadistica/tema-3-dudas";
import { OPCIONES_TEMA_3 } from "@/content/university/tests/estadistica/tema-3-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["est3-01", C01, D.C01_DOUBTS], ["est3-02", C02, D.C02_DOUBTS], ["est3-03", C03, D.C03_DOUBTS], ["est3-04", C04, D.C04_DOUBTS],
  ["est3-05", C05, D.C05_DOUBTS], ["est3-06", C06, D.C06_DOUBTS], ["est3-07", C07, D.C07_DOUBTS], ["est3-08", C08, D.C08_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Estadística; Tema 3", () => {
  it("las distribuciones coinciden con las tablas en 4 decimales", () => {
    const z = normal();
    for (const [x, p] of [[0, 0.5], [1, 0.8413], [1.075, 0.8588], [1.5, 0.9332], [1.96, 0.975], [2, 0.9772], [2.5, 0.9938], [3.715, 0.9999]] as const) {
      expect(z.F(x)).toBeCloseTo(p, 4);
      expect(z.F(-x)).toBeCloseTo(1 - p, 4);
    }
    expect(z.inv(0.95)).toBeCloseTo(1.6449, 4);
    expect(z.inv(0.025)).toBeCloseTo(-1.96, 4);
    for (const [gl, p, x] of [[1, 0.95, 6.3138], [5, 0.95, 2.015], [10, 0.975, 2.2281], [21, 0.95, 1.7207], [22, 0.95, 1.7171], [30, 0.995, 2.75], [120, 0.975, 1.9799]] as const) {
      expect(tStudent(gl).inv(p)).toBeCloseTo(x, 4);
      expect(tStudent(gl).inv(1 - p)).toBeCloseTo(-x, 4);
    }
    for (const [gl, p, x] of [[1, 0.95, 3.8415], [2, 0.95, 5.9915], [4, 0.95, 9.4877], [10, 0.05, 3.9403], [30, 0.95, 43.773]] as const) expect(chi2(gl).inv(p)).toBeCloseTo(x, 3);
    for (const [a, b, p, x] of [[1, 10, 0.95, 4.9646], [5, 10, 0.95, 3.3258], [10, 10, 0.95, 2.9782], [4, 20, 0.95, 2.8661], [9, 9, 0.975, 4.026]] as const) expect(fisher(a, b).inv(p)).toBeCloseTo(x, 4);
    expect(comb(10, 3)).toBe(120);
    expect(binomial(10, 0.3).F(3)).toBeCloseTo(0.6496, 4);
    expect(poisson(4).F(3)).toBeCloseTo(0.4335, 4);
    // La densidad es la derivada de la acumulada.
    for (const d of [normal(3, 2), tStudent(7), chi2(5), fisher(6, 9), exponencial(0.4), weibull(2.1, 3)]) {
      expect((d.F(1.3001) - d.F(1.2999)) / 0.0002).toBeCloseTo(d.f(1.3), 5);
      expect(d.F(d.inv(0.37))).toBeCloseTo(0.37, 8);
    }
    expect(probabilidad(z, { tipo: "colas", a: -1.96, b: 1.96 })).toBeCloseTo(0.05, 4);
  });
  it("la curva se arrastra por valores o por áreas redondas", () => {
    let zona: unknown;
    const { rerender } = render(<CurvaDist label="x" dist={normal()} zona={{ tipo: "derecha", x: 1 }} onZona={(v) => { zona = v; }} paso={0.5} />);
    press(/^Límite: /, 1, "ArrowRight");
    expect(zona).toEqual({ tipo: "derecha", x: 1.5 });
    rerender(<CurvaDist label="x" dist={normal()} zona={{ tipo: "colas", a: -1.281552, b: 1.281552 }} simetrica onZona={(v) => { zona = v; }} pasoArea={0.05} />);
    press(/^Límite derecho: /, 1, "ArrowRight");
    expect((zona as { a: number; b: number }).b).toBeCloseTo(1.6449, 4);
    expect((zona as { a: number; b: number }).a).toBeCloseTo(-1.6449, 4);
  });
  it("cada hoja se dibuja en todos sus pasos y tiene sus dudas", () => {
    for (const [id, Lesson, doubts] of LESSONS) {
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size, id).toBe(ids.length);
      for (let page = 0; page < doubts.length; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const h2 = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getAllByRole("button").some((b) => b.getAttribute("aria-label")?.startsWith(`Hoja ${page + 1}: ${h2}`)), `${id} ${h2}`).toBe(true);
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
  it("los retos solo se resuelven manipulando el dibujo", () => {
    const solve = (id: string, Lesson: () => React.ReactNode, act: () => void) => {
      openAt(id, 4);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("est3-02", C02, () => press(/^Altura final: /, 3, "ArrowDown"));
    solve("est3-03", C03, () => [2, 3, 4].forEach((v) => press(new RegExp(`^Valor ${v}: `))));
    solve("est3-04", C04, () => press(/^Límite: /, 8, "ArrowRight"));
    solve("est3-06", C06, () => press(/^Tiempo: /, 16, "ArrowRight"));
    solve("est3-07", C07, () => { press(/^Media elegida: /, 3); [0, 1, 2].forEach((v) => press(new RegExp(`^Valor ${v}: `))); });
    const pasos = (a: number, b: number, h: number) => Array.from({ length: Math.round((b - a) / h) + 1 }, (_, k) => a + k * h);
    expect(pasos(R2.min, R2.max, R2.paso).filter((h) => checkR2(h).ok)).toEqual([R2.objetivo]);
    expect(pasos(R4.min, R4.max, 1).filter((x) => checkR4(x).ok)).toEqual([R4.objetivo]);
    expect(pasos(R6.min, R6.max, R6.paso).filter((t) => checkR6(t).ok)).toEqual([R6.objetivo]);
    const partes = (n: number) => Array.from({ length: 2 ** n }, (_, m) => Array.from({ length: n }, (_, k) => k).filter((k) => m & (1 << k)));
    expect(partes(R3.n + 1).filter((s) => checkR3(s).ok)).toEqual([[2, 3, 4]]);
    expect(R7.opciones.flatMap((l) => partes(9).filter((s) => checkR7(l, s).ok).map((s) => [l, ...s]))).toEqual([[2, 0, 1, 2]]);
    expect(normal(R4.mu, R4.sigma).F(R4.objetivo)).toBeCloseTo(0.9772, 4);
    expect(1 - exponencial(1 / R6.media).F(R6.objetivo)).toBeCloseTo(Math.exp(-2), 10);
  }, 60_000);
  it("cuentas de las lecciones", () => {
    const a = resumen(AVERIAS);
    expect([a.media, a.cuadrados, a.varianza, a.sigma].map((v) => Number(v.toFixed(4)))).toEqual([1.6, 3.4, 0.84, 0.9165]);
    expect(binomial(5, 0.3).P(2)).toBeCloseTo(0.3087, 4);
    expect(binomial(5, 0.3).F(1)).toBeCloseTo(0.52822, 5);
    expect(poisson(2).P(3)).toBeCloseTo(0.1804, 4);
    expect(poisson(2).F(1)).toBeCloseTo(0.406, 4);
    expect(exponencial(0.1).inv(0.9)).toBeCloseTo(23.03, 2);
    expect(weibull(2, 100).F(50)).toBeCloseTo(0.2212, 4);
  });
  it("cuentas de cada ejercicio, desde los datos", () => {
    const e = Math.exp;
    const ing = resumen(INGRESO);
    expect(ing.media).toBeCloseTo(3.5, 10);
    expect(ing.cuadrados).toBeCloseTo(14.9, 10);
    expect(ing.sigma).toBeCloseTo(1.6279, 4);
    const esc = resumen(ESCALERA);
    expect([esc.media, esc.cuadrados, esc.varianza].map((v) => Number(v.toFixed(6)))).toEqual([1.1, 2.6, 1.39]);
    // cx + d con c = 2, d = 0
    expect([2 / 2 + 0, 2 / 3 + 0 / 2]).toEqual([1, 2 / 3]);
    expect(0.5 ** 2).toBe(0.25);
    expect(binomial(5, 0.4).F(1)).toBeCloseTo(0.33696, 8);
    const p = weibull(2.1, 200).F(35);
    expect(p).toBeCloseTo(0.0253984, 6);
    const rev = binomial(80, 0.0254);
    expect(rev.P(0)).toBeCloseTo(0.1277, 4);
    expect(rev.P(1)).toBeCloseTo(0.2662, 4);
    expect(1 - rev.F(1)).toBeCloseTo(0.6061, 4);
    expect(1 - binomial(80, p).F(1)).toBeCloseTo(0.6061, 4);
    expect(1 - normal(10, 0.5).F(11)).toBeCloseTo(0.023, 3);
    expect(normal(10, 0.5).F(10)).toBe(0.5);
    expect(normal(20, 0.01).F(20.04) - normal(20, 0.01).F(19.99)).toBeCloseTo(0.8413, 4);
    expect(0.005 * 743).toBeCloseTo(3.715, 10);
    expect(2 * (1 - normal().F(3.715))).toBeCloseTo(0.0002, 4);
    expect([7 - 3 * 5, Math.sqrt(9 * 4)]).toEqual([-8, 6]);
    expect(ing.sigma * 8).toBeCloseTo(13.023, 3);
    expect((210 - 64 * 3.5) / (ing.sigma * 8)).toBeCloseTo(-1.075, 3);
    expect(1 - normal(224, ing.sigma * 8).F(210)).toBeCloseTo(0.8588, 4);
    expect(e(-0.25) - e(-0.5)).toBeCloseTo(0.1723, 4);
    const t = exponencial(1 / 22);
    expect(t.F(10)).toBeCloseTo(0.3653, 4);
    expect(t.F(60) - t.F(30)).toBeCloseTo(0.1903, 4);
    expect(t.inv(0.9)).toBeCloseTo(50.66, 2);
    expect(1 - exponencial(1 / 7).F(14)).toBeCloseTo(0.1353, 4);
    expect(exponencial(1 / 7).inv(0.3)).toBeCloseTo(2.4967, 4);
    expect(exponencial(1 / 7).F(3)).toBeCloseTo(0.3486, 4);
    expect(1 / 26.3).toBeCloseTo(0.038, 4);
    expect(1 - exponencial(1 / 26.3).F(60)).toBeCloseTo(0.1021, 4);
    expect(1 - poisson(40 / 20).F(1)).toBeCloseTo(0.594, 4);
    expect(exponencial(1 / 5).F(4)).toBeCloseTo(0.5507, 4);
    expect(1 - poisson(40 / 5).F(2)).toBeCloseTo(0.9862, 4);
    expect((35 / 200) ** 2.1).toBeCloseTo(0.02573, 5);
    const w = weibull(2.1, 200);
    expect(w.f(50) / (1 - w.F(50))).toBeCloseTo(0.0105 * 0.25 ** 1.1, 10);
  });
  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    EXERCISES.forEach((ex, k) => {
      for (const { tex = "" } of ex.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${ex.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${ex.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_EST3.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), ex.title).toEqual(ex.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k];
      expect(Boolean(Figure), ex.title).toBe(Boolean(ex.datos) || ex.steps.some((p) => p.fig));
      if (Figure) for (let beat = 0; beat <= ex.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    });
    expect(new Set(EXERCISES.map((x) => x.lesson)).size).toBe(8);
  }, 60_000);
  it("test: opciones, dudas y cuentas", () => {
    expect(TEMA_3).toHaveLength(16);
    expect(new Set(TEMA_3.map((x) => x.lesson)).size).toBe(8);
    for (const x of TEMA_3) {
      expect(OPCIONES_TEMA_3[x.id]?.map((w) => w === null), x.id).toEqual(x.options.map((_, i) => i === x.answer));
      expect(DUDAS_TEMA_3[x.id]?.length, x.id).toBeGreaterThan(0);
    }
    expect(1 - 0.8 ** 3).toBeCloseTo(0.488, 10);
    const d = exponencial(1 / 4);
    expect(d.F(7) - d.F(3)).toBeCloseTo(0.2986, 4);
    expect(d.F(7)).toBeCloseTo(0.8262, 4);
  });
});
