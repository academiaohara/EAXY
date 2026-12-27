import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A01 from "@/components/lesson/notebook/uni-oye/A01Cargas";
import A02 from "@/components/lesson/notebook/uni-oye/A02Potencial";
import A03 from "@/components/lesson/notebook/uni-oye/A03Continuas";
import A04 from "@/components/lesson/notebook/uni-oye/A04Gauss";
import A05 from "@/components/lesson/notebook/uni-oye/A05Esferas";
import A06 from "@/components/lesson/notebook/uni-oye/A06Laminas";
import A07 from "@/components/lesson/notebook/uni-oye/A07Potencial";
import A08 from "@/components/lesson/notebook/uni-oye/A08Superponer";
import * as D from "@/components/lesson/notebook/uni-oye/tema1-dudas";
import { R1, R2, R5, R6, R7, R8, areaR7, campoTotal, checkR1, checkR2, checkR4, checkR5, checkR6, checkR7, checkR8, potencialTotal } from "@/components/lesson/notebook/uni-oye/tema1";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-oye/CampoEjercicios";
import { DUDAS_UNI_OYE1 } from "@/lib/tutor/dudas/uni-oye1";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["oye1-01", A01, D.A01_DOUBTS], ["oye1-02", A02, D.A02_DOUBTS], ["oye1-03", A03, D.A03_DOUBTS], ["oye1-04", A04, D.A04_DOUBTS],
  ["oye1-05", A05, D.A05_DOUBTS], ["oye1-06", A06, D.A06_DOUBTS], ["oye1-07", A07, D.A07_DOUBTS], ["oye1-08", A08, D.A08_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const k = 9e9;

describe("University; Ondas y Electromagnetismo; Tema 1", () => {
  it("cada hoja se dibuja en todos sus pasos y tiene sus dudas", () => {
    for (const [id, Lesson, doubts] of LESSONS) {
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size, id).toBe(ids.length);
      for (let page = 0; page < doubts.length; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const h2 = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getAllByRole("button").some((b) => b.getAttribute("aria-label")?.startsWith(`Hoja ${page + 1}: ${h2}`)), `${id} ${h2}`).toBe(true);
        for (let n = 0; n < 6; n += 1) {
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
    solve("oye1-01", A01, () => {
      press(/^Carga \+q en/, 1, "ArrowLeft");
      press(/^Carga \+q en/, 2, "ArrowUp");
    });
    solve("oye1-02", A02, () => press(/^Punto P en/, 3, "ArrowRight"));
    solve("oye1-04", A04, () => press(/^Radio de Gauss/, 2, "ArrowRight"));
    solve("oye1-05", A05, () => press(/^Superficie de Gauss/, 5, "ArrowRight"));
    solve("oye1-06", A06, () => press(/^Bajar la carga/, 3));
    solve("oye1-07", A07, () => press(/^Punto B en/, 6, "ArrowRight"));
    solve("oye1-08", A08, () => press(/^Punto P en/, 3, "ArrowRight"));
  }, 120_000);

  it("los retos tienen una sola solución", () => {
    const rango = (a: number, b: number, p = 1) => Array.from({ length: Math.round((b - a) / p) + 1 }, (_, i) => a + i * p);
    const rejilla = rango(R1.min, R1.max).flatMap((x) => rango(R1.min, R1.max).map((y) => [x, y] as const));
    expect(rejilla.filter((p) => checkR1(p).ok)).toEqual([R1.objetivo]);
    const [ex, ey] = campoTotal([R1.fija, { x: 1, y: 1, q: R1.q }], [0, 0]);
    expect(Math.hypot(ex, ey)).toBeCloseTo(0);
    expect(rango(R2.min, R2.max).filter((x) => checkR2(x).ok)).toEqual([R2.objetivo]);
    expect(potencialTotal([{ ...R2.a, y: 0 }, { ...R2.b, y: 0 }], [R2.objetivo, 0])).toBeCloseTo(0);
    expect([0.5, 1.5, 2.5, 3.5].filter((r) => checkR4(r).ok)).toEqual([2.5]);
    expect(rango(R5.min, R5.max, R5.paso).filter((r) => checkR5(r).ok)).toEqual([R5.objetivo]);
    expect(rango(R6.min, R6.max).filter((v) => checkR6(v).ok)).toEqual([R6.objetivo]);
    expect(rango(R7.min, R7.max, R7.paso).filter((v) => checkR7(v).ok)).toEqual([R7.objetivo]);
    expect(areaR7(R7.objetivo)).toBe(R7.dv);
    expect(rango(R8.min, R8.max, R8.paso).filter((v) => checkR8(v).ok)).toEqual([R8.objetivo]);
  });

  it("las cuentas de los ejercicios salen de los datos", () => {
    // 1. Tercera carga (q = d = k = 1)
    const [x, y] = campoTotal([{ x: -1, y: 0, q: -1 }, { x: 0, y: -1, q: 1 }, { x: 1, y: -1, q: -2 * Math.SQRT2 }], [0, 0]);
    expect(Math.hypot(x, y)).toBeCloseTo(0);
    // 2. Triángulo (l = q = 1, Q = 0,5)
    const h = Math.sqrt(3) / 2;
    const d = h - Math.sqrt(0.5 / Math.sqrt(3));
    expect(Math.hypot(...campoTotal([{ x: -0.5, y: 0, q: -1 }, { x: 0.5, y: 0, q: -1 }, { x: 0, y: d, q: 0.5 }], [0, h]))).toBeCloseTo(0);
    // 3. Dos cargas en el eje
    expect((k * 4e-9) / 0.6 ** 2 + (k * -8e-9) / 1.2 ** 2).toBeCloseTo(50);
    expect(k * (-4e-9 / 0.6 - 8e-9 / 1.2)).toBeCloseTo(-120);
    // 4 y 5. Sector y cuadrante, integrando
    const N = 2000;
    let v = 0;
    let ex = 0;
    for (let i = 0; i < N; i += 1) {
      const rr = 1 + (i + 0.5) / N;
      v += 2 / N / rr;
      const t = ((i + 0.5) / N) * (Math.PI / 2);
      ex -= ((k * 1.5e-9) / 0.64 ** 2 / N) * Math.cos(t);
    }
    expect(v + Math.PI).toBeCloseTo(Math.PI + 2 * Math.log(2), 5);
    expect(Math.round(ex)).toBe(-21);
    // 6. Bola hueca (rho = R = eps0 = 1)
    expect((1.5 ** 3 - 1) / (3 * 1.5 ** 2)).toBeCloseTo(19 / 54);
    // 7. Densidad 20/r
    const Q = 40 * Math.PI * 0.15 ** 2;
    expect(Q).toBeCloseTo(2.83, 2);
    expect(Math.round((k * Q * 1e-9) / 0.25 ** 2)).toBe(407);
    expect(Math.round((k * (Q + 1.17) * 1e-9) / 0.75 ** 2)).toBe(64);
    // 8. Barra y corteza
    const l1 = 2e-9 / 200;
    expect((2 * k * l1 * 0.05) / 0.06 ** 2).toBeCloseTo(2.5);
    expect((2 * k * l1) / 0.08).toBeCloseTo(2.25);
    expect((2 * k * Math.abs(l1 - 4e-9 / 200)) / 0.15).toBeCloseTo(1.2);
    // 9 y 10. Lámina y cilindro
    expect(1 / 8 + 1 / 2).toBeCloseTo(5 / 8);
    let dv = 0;
    for (let i = 0; i < N; i += 1) dv += (3 / N) * (1 / (2 * (2 + (3 * (i + 0.5)) / N)));
    expect(dv).toBeCloseTo(Math.log(2.5) / 2, 5);
    // 11. Dos esferas (rho = R = eps0 = 1)
    expect(8 / (3 * 16)).toBeCloseTo(1 / 6);
    expect(1 / (3 * 9)).toBeCloseTo(1 / 27);
    expect(1 / 3 + 1 / 48).toBeCloseTo(17 / 48);
    const va = 8 / 12 - 1 / 9;
    const vc = 8 / 9 - 1 / 6;
    expect(va).toBeCloseTo(5 / 9);
    expect(vc).toBeCloseTo(13 / 18);
    expect(va - vc).toBeCloseTo(-1 / 6);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    expect(new Set(EXERCISES.map((e) => e.title)).size).toBe(EXERCISES.length);
    expect(new Set(EXERCISES.map((e) => e.lesson)).size).toBe(LESSONS.length + 1);
    EXERCISES.forEach((e, n) => {
      for (const tex of [...e.steps.map((p) => p.tex ?? ""), e.answerTex ?? ""])
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_OYE1.find((x) => x.index === n);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((du) => du.steps.forEach((p) => expect(p.say, du.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[n];
      expect(Boolean(Figure), e.title).toBe(Boolean(e.datos) || e.steps.some((p) => p.fig));
      if (Figure)
        for (let beat = 0; beat <= e.steps.length; beat += 1) {
          expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
          cleanup();
        }
    });
  });
});
