import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import C1 from "@/components/lesson/notebook/uni-num/D01Lagrange";
import C2 from "@/components/lesson/notebook/uni-num/D02Diferencias";
import C3 from "@/components/lesson/notebook/uni-num/D03Cota";
import C4 from "@/components/lesson/notebook/uni-num/D04Trozos";
import C5 from "@/components/lesson/notebook/uni-num/D05Cuadrados";
import C6 from "@/components/lesson/notebook/uni-num/D06Funciones";
import C7 from "@/components/lesson/notebook/uni-num/D07Linealizar";
import C8 from "@/components/lesson/notebook/uni-num/D08Chebyshev";
import C9 from "@/components/lesson/notebook/uni-num/D09Fourier";
import C10 from "@/components/lesson/notebook/uni-num/D10Legendre";
import * as dudas from "@/components/lesson/notebook/uni-num/tema4-dudas";
import { chebyshev, diferencias, interpolar, minimosCuadrados, omega, trozos, type Punto2 } from "@/components/lesson/notebook/uni-num/metodos-4";
import { R1, R4, R5, checkR1, checkR4, checkR5, sumaR5 } from "@/components/lesson/notebook/uni-num/tema4";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-num/AjusteEjercicios";
import { DUDAS_UNI_NUM4 } from "@/lib/tutor/dudas/uni-num4";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["num4-01", C1, dudas.D01_DOUBTS], ["num4-02", C2, dudas.D02_DOUBTS], ["num4-03", C3, dudas.D03_DOUBTS], ["num4-04", C4, dudas.D04_DOUBTS],
  ["num4-05", C5, dudas.D05_DOUBTS], ["num4-06", C6, dudas.D06_DOUBTS], ["num4-07", C7, dudas.D07_DOUBTS], ["num4-08", C8, dudas.D08_DOUBTS], ["num4-09", C9, dudas.D09_DOUBTS], ["num4-10", C10, dudas.D10_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times: number, key: string) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Métodos Numéricos; Tema 4", () => {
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

  it("los retos solo se resuelven manipulando el dibujo y tienen solución única", () => {
    const solve = (id: string, Lesson: () => React.ReactNode, page: number, act: () => void) => {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("num4-01", C1, 4, () => {
      press(/^Valor en el nodo 0: /, 1, "ArrowDown");
      press(/^Valor en el nodo 1: /, 1, "ArrowUp");
      press(/^Valor en el nodo 2: /, 1, "ArrowDown");
    });
    solve("num4-04", C4, 3, () => press(/^Valor en 1,25: /, 5, "ArrowUp"));
    solve("num4-05", C5, 4, () => {
      press(/^Extremo izquierdo: /, 3, "ArrowDown");
      press(/^Extremo derecho: /, 3, "ArrowUp");
    });
    solve("num4-09", C9, 4, () => {
      press(/^Subir a₀/, 1, "Enter");
      press(/^Subir a₁/, 2, "Enter");
      press(/^Subir b₁/, 2, "Enter");
    });
    solve("num4-10", C10, 4, () => press(/^Subir la pendiente/, 4, "Enter"));
    expect(checkR1(R1.objetivo).ok).toBe(true);
    expect(checkR4(trozos(R4.xs, R4.ys, R4.x)).ok).toBe(true);
    const rejilla = Array.from({ length: 11 }, (_, k) => R5.min + k * R5.paso);
    const buenas = rejilla.flatMap((a) => rejilla.filter((b) => checkR5(a, b).ok).map((b) => [a, b]));
    expect(buenas).toEqual([[...R5.objetivo]]);
    expect(Math.min(...rejilla.flatMap((a) => rejilla.map((b) => sumaR5(a, b))))).toBeCloseTo(sumaR5(...R5.objetivo));
  }, 60_000);

  it("las cuentas de cada ejercicio salen de los datos", () => {
    const PI = Math.PI;
    const caida = minimosCuadrados([(t) => (t * t) / 2], [[0.45, 1], [0.78, 3], [1.01, 5]]);
    expect(caida.a[0]).toBeCloseTo(9.82, 2);
    const tres: Punto2[] = [[0, 6], [1, 0], [2, 50]];
    expect(minimosCuadrados([() => 1, (x) => x, (x) => x * x], tres).a.map((v) => Math.round(v * 1e6) / 1e6)).toEqual([6, -34, 28]);
    const uno = minimosCuadrados([(x) => x * x], tres);
    expect(uno.a[0]).toBeCloseTo(200 / 17);
    expect(uno.E).toBeCloseTo(3112 / 17);
    const seno = minimosCuadrados([() => 1, Math.sin], [0, PI / 4, PI / 2].map((x) => [x, Math.cos(x)] as const));
    expect(seno.a[0]).toBeCloseTo(1.0765, 4);
    expect(seno.a[1]).toBeCloseTo(-0.8918, 4);
    // a/(x + b): recta en x' = x·y
    const [a1, b1] = minimosCuadrados([() => 1, (x) => x], [[0, 1.5], [-3, 3]]).a as [number, number];
    expect([(-1 / b1) * a1, -1 / b1]).toEqual([3, 2]);
    const z = [[1, 1.48], [2, 2.19], [3, 2.44]].map(([x, y]) => [x!, Math.log(y! / x!)] as const);
    const [A, B] = minimosCuadrados([() => 1, (x) => x], z).a as [number, number];
    expect(Math.exp(A)).toBeCloseTo(1.995, 3);
    expect(-B).toBeCloseTo(0.2993, 4);
    // Cosenos en −π/4, 0, π/4
    const xs = [-PI / 4, 0, PI / 4];
    expect((1 / 6) * Math.abs(omega(xs, PI / 12))).toBeCloseTo(2.39e-2, 4);
    expect(Math.abs(interpolar(xs, xs.map(Math.cos), PI / 12) - Math.cos(PI / 12))).toBeLessThan(2.39e-2);
    // Nodos ±0,5
    expect((Math.sin(0.5) * 0.125) / (9 * Math.sqrt(3))).toBeCloseTo(0.0038, 4);
    expect(interpolar([-0.5, 0, 0.5], [-0.5, 0, 0.5].map(Math.cos), 1)).toBeCloseTo(1 - 0.4897, 3);
    // x⁴ + x
    const g = (x: number) => x ** 4 + x;
    for (const x of [-2, 0.5, 3]) {
      expect(interpolar([-1, 0, 2], [-1, 0, 2].map(g), x)).toBeCloseTo(3 * x * x + 3 * x);
      expect(interpolar([-1, 0, 1, 2], [-1, 0, 1, 2].map(g), x)).toBeCloseTo(2 * x ** 3 + x * x - x);
    }
    expect((PI / 3) ** 4 / 24).toBeCloseTo(5.01e-2, 4);
    expect((PI / 3) ** 2 / 8).toBeCloseTo(0.137, 3);
    expect(diferencias([1, 2, 3, 4], [1, 2, 1, 2]).map((c) => c[0])).toEqual([1, 1, -1, 2 / 3]);
    expect(trozos([1, 2, 3, 4], [1, 2, 1, 2], 2.5)).toBe(1.5);
    const nodos = chebyshev(1, 2, 2);
    expect(nodos[0]).toBeCloseTo(1.933, 3);
    expect(nodos[2]).toBeCloseTo(1.067, 3);
    const max = Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(omega(nodos, 1 + k / 2000))));
    expect((2 / 6) * max).toBeCloseTo(1 / 96, 5);
    // Spline: s = x³ + 2x² + x en los dos trozos
    const s1 = (x: number) => (x + 1) ** 3 - (x + 1) ** 2;
    const s2 = (x: number) => (x - 2) ** 3 + 8 * (x - 2) ** 2 + 21 * (x - 2) + 18;
    for (const x of [-1, 0, 1, 2]) expect(s1(x)).toBeCloseTo(s2(x));
    expect([s1(-1), s1(0), s2(2)]).toEqual([g(-1), g(0), g(2)]);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    expect(EXERCISES).toHaveLength(17);
    expect(new Set(EXERCISES.map((e) => e.lesson).filter(Boolean)).size).toBe(11);
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const d = DUDAS_UNI_NUM4.find((x) => x.index === k);
      expect(d?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      d!.sections.forEach((x) => x.doubts.forEach((q) => q.steps.forEach((p) => expect(p.say, q.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(Boolean(e.datos) || e.steps.some((p) => p.fig));
      if (Figure)
        for (let beat = 0; beat <= e.steps.length; beat += 1) {
          expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
          cleanup();
        }
    });
  }, 120_000);
});
