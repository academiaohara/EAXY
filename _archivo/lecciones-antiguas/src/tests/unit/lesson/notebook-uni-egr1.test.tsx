import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A01 from "@/components/lesson/notebook/uni-egr/A01Proyecciones";
import A02 from "@/components/lesson/notebook/uni-egr/A02Pertenencia";
import A03 from "@/components/lesson/notebook/uni-egr/A03Visibilidad";
import A04 from "@/components/lesson/notebook/uni-egr/A04Intersecciones";
import A05 from "@/components/lesson/notebook/uni-egr/A05Cuerpos";
import { A01_DOUBTS, A02_DOUBTS, A03_DOUBTS, A04_DOUBTS, A05_DOUBTS } from "@/components/lesson/notebook/uni-egr/tema1-dudas";
import * as T from "@/components/lesson/notebook/uni-egr/tema1";
import type { V3 } from "@/components/lesson/notebook/uni-egr/diedrico-geo";
import * as F from "@/components/lesson/notebook/ejercicios/uni-egr/InterseccionesFiguras";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-egr/InterseccionesEjercicios";
import { DUDAS_UNI_EGR1 } from "@/lib/tutor/dudas/uni-egr1";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["egr1-01", A01, A01_DOUBTS], ["egr1-02", A02, A02_DOUBTS], ["egr1-03", A03, A03_DOUBTS], ["egr1-04", A04, A04_DOUBTS], ["egr1-05", A05, A05_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const mover = (name: RegExp, dx: number, dy: number) => {
  const press = (key: string) => fireEvent.keyDown(screen.getByRole("button", { name }), { key });
  for (let k = 0; k < Math.abs(dx); k += 1) press(dx > 0 ? "ArrowRight" : "ArrowLeft");
  for (let k = 0; k < Math.abs(dy); k += 1) press(dy > 0 ? "ArrowUp" : "ArrowDown");
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ′″…€−]/u;

/** f = 0 si el punto está en el plano de los tres. */
const enPlano = (p: V3, [a, b, c]: readonly V3[]) => {
  const u = [0, 1, 2].map((i) => b![i]! - a![i]!), v = [0, 1, 2].map((i) => c![i]! - a![i]!), w = [0, 1, 2].map((i) => p[i]! - a![i]!);
  return (u[1]! * v[2]! - u[2]! * v[1]!) * w[0]! + (u[2]! * v[0]! - u[0]! * v[2]!) * w[1]! + (u[0]! * v[1]! - u[1]! * v[0]!) * w[2]!;
};
/** El punto cae dentro del triángulo en la planta. */
const dentro = (p: V3, [a, b, c]: readonly V3[]) => {
  const lado = (q: V3, r: V3) => (r[0] - q[0]) * (p[1] - q[1]) - (r[1] - q[1]) * (p[0] - q[0]);
  const s = [lado(a!, b!), lado(b!, c!), lado(c!, a!)];
  return s.every((x) => x >= 0) || s.every((x) => x <= 0);
};
const corta = (I: V3, tri: readonly V3[]) => {
  expect(enPlano(I, tri)).toBeCloseTo(0, 4);
  expect(dentro(I, tri)).toBe(true);
};

describe("University; Expresión Gráfica; Tema 1", () => {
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
    const solve = (id: string, Lesson: () => React.ReactNode, page: number, name: RegExp, dx: number, dy: number) => {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      mover(name, dx, dy);
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("egr1-01", A01, A01_DOUBTS.length - 1, /^Punto B′: /, 4, -5);
    solve("egr1-02", A02, A02_DOUBTS.length - 1, /^Punto 1′: /, 41, 31);
    solve("egr1-03", A03, A03_DOUBTS.length - 1, /^Marca: /, -19, -12);
    solve("egr1-04", A04, A04_DOUBTS.length - 1, /^Punto I′: /, -18, 21);
    solve("egr1-05", A05, A05_DOUBTS.length - 1, /^Punto 3′: /, 20, 23);
  }, 60_000);

  it("las intersecciones de las lecciones caen donde deben", () => {
    const abc = [T.P4.A, T.P4.B, T.P4.C];
    corta(T.X4.I, abc);
    corta(T.I4, abc);
    corta(T.J4, abc);
    corta(T.X4R.I, [T.R4.D, T.R4.E, T.R4.F]);
    T.S5.forEach((p) => expect(p[2]).toBeCloseTo(30 + 0.25 * p[0]));
    expect(T.R5_P[2]).toBeCloseTo(55 - 0.25 * T.R5_P[0]);
    T.X5.forEach((x) => { expect(x.s).toBeGreaterThan(0); expect(x.s).toBeLessThan(1); expect(x.I[2]).toBeGreaterThan(10); expect(x.I[2]).toBeLessThan(T.PRI.z1); });
    const caras = [[T.PIR.A, T.PIR.B, T.PIR.V], [T.PIR.B, T.PIR.C, T.PIR.V], [T.PIR.C, T.PIR.A, T.PIR.V]];
    for (const p of [T.XL.I, T.XL.J]) expect(caras.some((c) => Math.abs(enPlano(p, c)) < 1e-4)).toBe(true);
    expect(T.R3_M[2]).toBeGreaterThan(T.R3_N[2]);
  });

  it("ejercicios: cuentas, trazos, dibujos y una duda por paso", () => {
    expect(Math.hypot(30, 22)).toBeCloseTo(37.2, 1);
    expect(enPlano(F.E2.D, [F.E2.A, F.E2.B, F.E2.C])).toBeCloseTo(0, 6);
    expect(F.E2.D[2] - F.E2.A[2]).toBe(10);
    expect([F.E2.B[2] - F.E2.A[2], F.E2.C[2] - F.E2.A[2]]).toEqual([37, 44]);
    expect(F.E3H[2]).toBeCloseTo(F.E3.C[2]);
    expect(F.E3F[1]).toBeCloseTo(F.E3.A[1]);
    // tetraedro: en planta AD pasa por encima; en alzado BC pasa por delante
    expect([Math.round(F.E4P[0][2]), Math.round(F.E4P[1][2])]).toEqual([56, 45]);
    expect([Math.round(F.E4A[1][1]), Math.round(F.E4A[0][1])]).toEqual([59, 48]);
    corta(F.X5E.I, [F.E5.A, F.E5.B, F.E5.C]);
    expect(F.X5E.I[2] - F.E5.A[2]).toBeCloseTo(26.8, 1);
    expect(F.X5E.I[1] - F.E5.A[1]).toBeCloseTo(11.8, 1);
    const r5 = [F.E5.R, F.E5.S, F.X5E.t] as const;
    const t5 = [F.E5.A, F.E5.B, F.E5.C] as const;
    for (const vista of ["alzado", "planta"] as const) {
      const tapado = T.ocultos(r5[0], r5[1], r5[2], t5, vista);
      expect(tapado).toHaveLength(1);
      // alzado: el tramo oculto queda del lado de R; planta: del lado de S
      expect((tapado[0]![0] + tapado[0]![1]) / 2 < F.X5E.t).toBe(vista === "alzado");
    }
    corta(F.X6I.I, [F.E6.A, F.E6.B, F.E6.C]);
    corta(F.X6J.I, [F.E6.A, F.E6.B, F.E6.C]);
    for (const x of [F.X6I, F.X6J]) { expect(x.s).toBeGreaterThan(0); expect(x.s).toBeLessThan(1); }
    F.S7.forEach((p) => { expect(p[2]).toBeCloseTo(25 + 0.35 * p[0]); expect(p[2]).toBeLessThan(80); });
    expect(Math.min(...F.S7.map((p) => p[2]))).toBeCloseTo(F.S7[0]![2]);
    expect(Math.max(...F.S7.map((p) => p[2]))).toBeCloseTo(F.S7[2]![2]);
    F.X8.forEach((x) => { expect(x.s).toBeGreaterThan(0); expect(x.s).toBeLessThan(1); expect(x.I[2]).toBeGreaterThan(10); expect(x.I[2]).toBeLessThan(70); });
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_EGR1.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k]!;
      for (let beat = 0; beat <= e.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    });
  });
});
