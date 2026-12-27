import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import F01 from "@/components/lesson/notebook/uni-est/F01Contingencia";
import F02 from "@/components/lesson/notebook/uni-est/F02ChiCuadrado";
import F03 from "@/components/lesson/notebook/uni-est/F03Independencia";
import F04 from "@/components/lesson/notebook/uni-est/F04Correlacion";
import F05 from "@/components/lesson/notebook/uni-est/F05Pearson";
import F06 from "@/components/lesson/notebook/uni-est/F06Recta";
import F07 from "@/components/lesson/notebook/uni-est/F07Residuos";
import { F01_DOUBTS, F02_DOUBTS, F03_DOUBTS, F04_DOUBTS, F05_DOUBTS, F06_DOUBTS, F07_DOUBTS } from "@/components/lesson/notebook/uni-est/tema6-dudas";
import {
  AVERIAS, ASISTENTES, ASISTENTES_UNIDOS, HOGARES, MATRIZ_RED, NUBE, R3, R6, SEGUROS, SEGUROS_UNIDOS, TIENDAS,
  ajuste, checkR1, checkR3, checkR6, chiCuadrado, contingencia, esperadas, sumaCuadrados,
} from "@/components/lesson/notebook/uni-est/tema6";
import { chi2, tStudent } from "@/components/lesson/notebook/uni-est/distribuciones";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-est/RelacionEjercicios";
import { DUDAS_UNI_EST6 } from "@/lib/tutor/dudas/uni-est6";
import { TEMA_6 } from "@/content/university/tests/estadistica/tema-6";
import { DUDAS_TEMA_6 } from "@/content/university/tests/estadistica/tema-6-dudas";
import { OPCIONES_TEMA_6 } from "@/content/university/tests/estadistica/tema-6-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["est6-01", F01, F01_DOUBTS], ["est6-02", F02, F02_DOUBTS], ["est6-03", F03, F03_DOUBTS], ["est6-04", F04, F04_DOUBTS],
  ["est6-05", F05, F05_DOUBTS], ["est6-06", F06, F06_DOUBTS], ["est6-07", F07, F07_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Estadística; Tema 6", () => {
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
    solve("est6-01", F01, () => {
      fireEvent.click(screen.getByRole("button", { name: /en \+5$/ }));
      for (let k = 0; k < 3; k += 1) fireEvent.click(screen.getByRole("button", { name: /en \+1$/ }));
    });
    solve("est6-03", F03, () => {
      press(/^Columna Nunca/);
      press(/^Columna Poco/);
    });
    solve("est6-06", F06, () => {
      press(/^Extremo izquierdo: /, 4, "ArrowDown");
      press(/^Extremo derecho: /, 4, "ArrowUp");
    });
    expect(Array.from({ length: 31 }, (_, v) => v).filter((v) => checkR1(v).ok)).toEqual([18]);
    expect([[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].filter((s) => checkR3(s).ok)).toEqual([[0, 1]]);
    const grid = Array.from({ length: 17 }, (_, k) => k / 2);
    const buenas = grid.flatMap((a) => grid.filter((b) => checkR6(a, b).ok).map((b) => [a, b]));
    expect(buenas).toEqual([[2, 6]]);
    const a = ajuste(R6.puntos);
    expect([a.b0, a.b1]).toEqual([1, 1]);
    expect(sumaCuadrados(R6.puntos, 1, 1)).toBe(4);
    expect(esperadas(R3.obs)).toEqual([[3.6, 14.4, 18, 24], [2.4, 9.6, 12, 16]]);
  }, 60_000);

  it("las cuentas de las lecciones y de los ejercicios", () => {
    expect(esperadas(TIENDAS)).toEqual([[24, 96], [16, 64]]);
    expect(chiCuadrado(TIENDAS)).toBeCloseTo(4.6875, 8);
    expect(contingencia(4.6875, 200)).toBeCloseTo(0.1513, 4);
    const l = ajuste(NUBE);
    expect(l.r).toBeCloseTo(0.9429, 4);
    const t = (l.r * 2) / Math.sqrt(1 - l.r ** 2);
    expect(t).toBeCloseTo(5.66, 2);
    expect(2 * (1 - tStudent(4).F(t))).toBeCloseTo(0.0048, 4);
    expect(esperadas(AVERIAS).flat().map((v) => Math.round(v * 100) / 100)).toEqual([77, 23, 50.05, 14.95, 26.95, 8.05]);
    expect(chiCuadrado(AVERIAS)).toBeCloseTo(0.00062, 5);
    expect(contingencia(chiCuadrado(AVERIAS), 200)).toBeCloseTo(0.0018, 4);
    expect(1 - chi2(2).F(chiCuadrado(AVERIAS))).toBeCloseTo(0.9997, 4);
    expect(esperadas(ASISTENTES).flat().map((v) => Math.round(v * 1000) / 1000)).toEqual([3.1, 26.35, 20.15, 12.4, 3.75, 31.875, 24.375, 15, 3.15, 26.775, 20.475, 12.6]);
    expect(chiCuadrado(ASISTENTES_UNIDOS)).toBeCloseTo(46.02, 2);
    expect(contingencia(chiCuadrado(ASISTENTES_UNIDOS), 200)).toBeCloseTo(0.4325, 4);
    expect(chi2(4).inv(0.95)).toBeCloseTo(9.488, 3);
    expect(esperadas(SEGUROS)[0]!.map((v) => Math.round(v * 1000) / 1000)).toEqual([1.728, 3.348, 3.924]);
    expect(esperadas(SEGUROS_UNIDOS)[0]!.map((v) => Math.round(v * 1000) / 1000)).toEqual([19.008, 36.828, 43.164]);
    expect(chiCuadrado(SEGUROS_UNIDOS)).toBeCloseTo(29.45, 2);
    /* La matriz de cuatro variables tiene que ser posible: menores principales positivos. */
    const det = (m: number[][]): number => m.length === 1 ? m[0]![0]! : m[0]!.reduce((s, v, j) => s + (-1) ** j * v * det(m.slice(1).map((f) => f.filter((_, k) => k !== j))), 0);
    for (let k = 1; k <= 4; k += 1) expect(det(MATRIZ_RED.slice(0, k).map((f) => f.slice(0, k)))).toBeGreaterThan(0);
    expect((-0.78) ** 2).toBeCloseTo(0.6084, 6);
    expect(2.634 + 2.601 * 28).toBeCloseTo(75.46, 2);
    const h = ajuste(HOGARES);
    expect([h.mx, h.my]).toEqual([2470, 68.8]);
    expect(h.cov).toBeCloseTo(34993.3, 1);
    expect(h.b1).toBeCloseTo(0.017732, 6);
    expect(h.b0).toBeCloseTo(25, 1);
    expect(h.r ** 2).toBeCloseTo(0.608, 3);
    expect(1 - ((1 - h.r ** 2) * 9) / 8).toBeCloseTo(0.559, 3);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    expect(DUDAS_UNI_EST6).toHaveLength(EXERCISES.length);
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_EST6.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(Boolean(e.datos) || e.steps.some((p) => p.fig));
      if (Figure) for (let beat = 0; beat <= e.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
        cleanup();
      }
    });
  }, 60_000);

  it("test: dudas y motivos de cada opción", () => {
    for (const q of TEMA_6) {
      expect(DUDAS_TEMA_6[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_6[q.id]?.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
