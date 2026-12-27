import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E01 from "@/components/lesson/notebook/uni-num/E01Derivar";
import E02 from "@/components/lesson/notebook/uni-num/E02Deducir";
import E03 from "@/components/lesson/notebook/uni-num/E03Reglas";
import E04 from "@/components/lesson/notebook/uni-num/E04Compuestas";
import E05 from "@/components/lesson/notebook/uni-num/E05Error";
import E06 from "@/components/lesson/notebook/uni-num/E06Pesos";
import E07 from "@/components/lesson/notebook/uni-num/E07Intervalo";
import * as dud from "@/components/lesson/notebook/uni-num/tema5-dudas";
import * as m from "@/components/lesson/notebook/uni-num/metodos-5";
import { checkR1, checkR4 } from "@/components/lesson/notebook/uni-num/tema5";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-num/DerivacionIntegracionEjercicios";
import { X_COS, Y_COS, Y_PEND } from "@/components/lesson/notebook/ejercicios/uni-num/DerivacionIntegracionFiguras";
import { DUDAS_UNI_NUM5 } from "@/lib/tutor/dudas/uni-num5";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["num5-01", E01, dud.E01_DOUBTS], ["num5-02", E02, dud.E02_DOUBTS], ["num5-03", E03, dud.E03_DOUBTS], ["num5-04", E04, dud.E04_DOUBTS],
  ["num5-05", E05, dud.E05_DOUBTS], ["num5-06", E06, dud.E06_DOUBTS], ["num5-07", E07, dud.E07_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const tabla = (ys: readonly number[], h: number) => (x: number) => ys[Math.round(x / h)]!;

describe("University; Métodos Numéricos; Tema 5", () => {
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
    solve("num5-01", E01, () => {
      press(/^Punto x_1:/);
      press(/^Punto x_3:/);
    });
    solve("num5-04", E04, () => {
      [1, 3, 5].forEach((i) => press(new RegExp(`^Coeficiente de x_${i}:`), 2));
      [2, 4].forEach((i) => press(new RegExp(`^Coeficiente de x_${i}:`)));
    });
    expect(checkR1([3, 1]).ok).toBe(true);
    expect(checkR1([2, 3]).ok).toBe(false);
    expect(checkR4([1, 2, 2, 2, 2, 2, 1]).ok).toBe(false);
  }, 60_000);

  it("las cuentas de cada ejercicio salen de sus datos", () => {
    // 1 y 2: derivadas de tablas
    const p = tabla(Y_PEND, 1);
    expect([m.centrada(p, 1, 1), m.centrada(p, 2, 1)]).toEqual([1, -1]);
    const c = tabla(Y_COS, X_COS[1]!);
    expect(m.centrada(c, 0.5, 0.25)).toBeCloseTo(-0.4744, 4);
    expect(m.segunda(c, 0.5, 0.25)).toBeCloseTo(-0.8736, 4);
    // 3 y 4: exactitud de las fórmulas deducidas
    const q = (x: number) => 3 * x * x - 2 * x + 5;
    expect(m.regresiva3(q, 1.3, 0.4)).toBeCloseTo(6 * 1.3 - 2);
    expect(m.segunda(q, 1.3, 0.4)).toBeCloseTo(6);
    // 5: 1/x
    const inv = (x: number) => 1 / x;
    expect(m.trapecio(inv, 1, 2, 2)).toBeCloseTo(17 / 24);
    expect(m.simpson(inv, 1, 2, 2)).toBeCloseTo(25 / 36);
    // 6: extremo izquierdo; la cota se cumple y es exacta en rectas
    expect(Math.abs(9 - m.izquierdo((x) => x * x, 0, 3, 6))).toBeLessThanOrEqual((6 / 2) * 0.5 * 3);
    // 7: coseno
    expect(m.trapecio(c, 0, 1, 4)).toBeCloseTo(0.8371, 4);
    expect(m.simpson(c, 0, 1, 4)).toBeCloseTo(0.8415, 4);
    // 8: sen x / x
    const sinc = (x: number) => (x === 0 ? 1 : Math.sin(x) / x);
    expect(m.puntoMedio(sinc, 0, 2 * Math.PI, 4)).toBeCloseTo(4 / 3);
    expect(m.simpson(sinc, 0, 2 * Math.PI, 4)).toBeCloseTo(1.4125, 4);
    expect(m.cotaMedio(0, 2 * Math.PI, 4, 0.3333)).toBeCloseTo(0.8612, 4);
    expect(m.cotaSimpson(0, 2 * Math.PI, 4, 0.2)).toBeCloseTo(0.0425, 4);
    // 9: paso del trapecio
    expect(m.nMinimo((n) => m.cotaTrapecio(1, 2, n, 2), 0.02)).toBe(3);
    // 10: intervalos
    expect(m.nMinimo((n) => m.cotaTrapecio(-1, 1, n, 8 * Math.E), 0.01)).toBe(39);
    // 11: cúbica
    expect(m.simpson((x) => x ** 3, 0, 1, 2)).toBeCloseTo(0.25, 12);
    // 12: 1 + x^4
    const f4 = (x: number) => 1 + x ** 4;
    expect(m.simpson(f4, 1, 4, 4)).toBeCloseTo(207.7266, 4);
    expect(m.nMinimo((n) => m.cotaSimpson(1, 4, n, 24), 1e-4, 2)).toBe(24);
    // 13: Newton-Cotes de 4 nodos
    const nc = (f: m.F) => (f(-1) + 3 * f(-1 / 3) + 3 * f(1 / 3) + f(1)) / 4;
    [2, 0, 2 / 3, 0].forEach((v, k) => expect(nc((x) => x ** k)).toBeCloseTo(v));
    expect(nc((x) => x ** 4)).toBeCloseTo(14 / 27);
    // 14: peso 1 + x^2
    const x0 = Math.sqrt(2 / 5);
    const w = (f: m.F) => (4 / 3) * (f(-x0) + f(x0));
    [8 / 3, 0, 16 / 15, 0].forEach((v, k) => expect(w((x) => x ** k)).toBeCloseTo(v));
    expect(w((x) => x ** 4)).toBeCloseTo(32 / 75);
    expect(w((x) => Math.exp(-x))).toBeCloseTo(3.218017, 5);
    // 15: [0, 1] a [0, 3]
    expect(3 * 0.5 * (1 + 4)).toBe(7.5);
    // 16: Gauss
    expect(m.gauss2(f4, 1, 4)).toBeCloseTo(206.25, 8);
    expect(EXERCISES).toHaveLength(18);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_NUM5.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(Boolean(e.datos) || e.steps.some((p) => p.fig));
      if (Figure)
        for (let beat = 0; beat <= e.steps.length; beat += 1) {
          expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
          cleanup();
        }
    });
  });
});
