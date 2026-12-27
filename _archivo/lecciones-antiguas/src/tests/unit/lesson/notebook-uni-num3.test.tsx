import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import C01 from "@/components/lesson/notebook/uni-num/C01LU";
import C02 from "@/components/lesson/notebook/uni-num/C02Pivote";
import C03 from "@/components/lesson/notebook/uni-num/C03Resolver";
import C04 from "@/components/lesson/notebook/uni-num/C04Cholesky";
import C05 from "@/components/lesson/notebook/uni-num/C05Normas";
import C06 from "@/components/lesson/notebook/uni-num/C06Residuo";
import C07 from "@/components/lesson/notebook/uni-num/C07Iterativos";
import C08 from "@/components/lesson/notebook/uni-num/C08Convergencia";
import * as D from "@/components/lesson/notebook/uni-num/tema3-dudas";
import { R8, checkR8, radioAlfa } from "@/components/lesson/notebook/uni-num/tema3";
import * as m from "@/components/lesson/notebook/uni-num/metodos-3";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-num/SistemasEjercicios";
import { DUDAS_UNI_NUM3 } from "@/lib/tutor/dudas/uni-num3";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["num3-01", C01, D.C01_DOUBTS], ["num3-02", C02, D.C02_DOUBTS], ["num3-03", C03, D.C03_DOUBTS], ["num3-04", C04, D.C04_DOUBTS],
  ["num3-05", C05, D.C05_DOUBTS], ["num3-06", C06, D.C06_DOUBTS], ["num3-07", C07, D.C07_DOUBTS], ["num3-08", C08, D.C08_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const cerca = (a: readonly number[], b: readonly number[], d = 9) => {
  expect(a.length).toBe(b.length);
  a.forEach((v, i) => expect(v).toBeCloseTo(b[i]!, d));
};
const igual = (A: m.M, B: m.M) => A.forEach((f, i) => cerca(f, B[i]!));

/** Gauss con pivote escalado sobre la matriz ampliada. */
function escalado(A: number[][], b: number[]) {
  const F = A.map((f, i) => [...f, b[i]!]);
  const n = b.length;
  for (let k = 0; k < n - 1; k += 1) {
    let p = k;
    const coc = (i: number) => Math.abs(F[i]![k]!) / Math.max(...F[i]!.slice(k, n).map(Math.abs));
    for (let i = k + 1; i < n; i += 1) if (coc(i) > coc(p) + 1e-12) p = i;
    [F[k], F[p]] = [F[p]!, F[k]!];
    for (let i = k + 1; i < n; i += 1) {
      const f = F[i]![k]! / F[k]![k]!;
      F[i] = F[i]!.map((v, j) => v - f * F[k]![j]!);
    }
  }
  return m.atras(F.map((f) => f.slice(0, n)), F.map((f) => f[n]!));
}

describe("University; Métodos Numéricos; Tema 3", () => {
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
    solve("num3-01", C01, () => { press(/^Subir m_21/, 3); press(/^Bajar m_31/, 2); });
    solve("num3-02", C02, () => { press(/^Fila 3 como pivote/); press(/^Fila 3 como pivote/); });
    solve("num3-05", C05, () => { press(/^Columna 3 para/); press(/^Fila 2 para/); });
    solve("num3-08", C08, () => press(/^Subir alfa/, 3));
    const rejilla = Array.from({ length: (R8.max - R8.min) / R8.paso + 1 }, (_, k) => R8.min + k * R8.paso);
    expect(rejilla.filter((a) => checkR8(a).ok)).toEqual([Math.max(...rejilla.filter((a) => radioAlfa(a) < 1))]);
  }, 60_000);

  it("las cuentas de cada ejercicio salen de sus datos", () => {
    const uno = m.lu([[1, -4, 2], [2, -1, -3], [4, -4, 8]]);
    igual(uno.L, [[1, 0, 0], [2, 1, 0], [4, 12 / 7, 1]]);
    igual(uno.U, [[1, -4, 2], [0, 7, -7], [0, 0, 12]]);

    const A2 = [[7, 5, 1], [1, 3, 1], [0, 3, 6]];
    const dos = m.lu(A2, true);
    igual(dos.P, [[1, 0, 0], [0, 0, 1], [0, 1, 0]]);
    igual(dos.L, [[1, 0, 0], [0, 1, 0], [1 / 7, 16 / 21, 1]]);
    igual(dos.U, [[7, 5, 1], [0, 3, 6], [0, 0, -26 / 7]]);
    igual(m.producto(dos.P, A2), m.producto(dos.L, dos.U));

    const A3 = [[-8, 1, 0], [16, -2, 1], [0, -1, 1]];
    cerca(m.menores(A3), [-8, 0, -8]);
    const tres = m.lu(A3, true);
    igual(tres.U, [[16, -2, 1], [0, -1, 1], [0, 0, 0.5]]);
    igual(tres.L, [[1, 0, 0], [0, 1, 0], [-0.5, 0, 1]]);
    igual(m.producto([[16, 0, 0], [0, -1, 0], [-8, 0, 0.5]], [[1, -1 / 8, 1 / 16], [0, 1, -1], [0, 0, 1]]), m.producto(tres.P, A3));

    const A4 = [[2, 4, 6, 4], [2, 2, 4, 2], [1, 5, 8, -1], [1, 5, 8, 4]];
    cerca(escalado(A4, [0, 2, 1, 1]), [0, -3, 2, 0]);

    const A5 = [[4, -2, 0], [-2, 2, 2], [0, 2, 8]];
    const P = [[1, 0, 0], [0, 0, 1], [0, 1, 0]];
    const L = [[1, 0, 0], [0, 1, 0], [-0.5, 0.5, 1]];
    const U = [[4, -2, 0], [0, 2, 8], [0, 0, -2]];
    igual(m.producto(P, A5), m.producto(L, U));
    const y = m.adelante(L, m.porVector(P, [6, -4, -6]));
    cerca(y, [6, -6, 2]);
    cerca(m.atras(U, y), [2, 1, -1]);

    const par = (a: number) => [[1, a, a], [a, 1, a], [a, a, 1]];
    for (const a of [-0.9, -0.5, -0.49, 0, 0.5, 0.99, 1, 1.2]) expect(m.cholesky(par(a)) !== null, String(a)).toBe(a > -0.5 && a < 1);
    for (const a of [-0.3, 0.7]) expect(m.det(par(a))).toBeCloseTo(2 * a ** 3 - 3 * a * a + 1);
    const l = m.cholesky(par(0.5))!;
    cerca([l[1]![0]!, l[1]![1]!, l[2]![1]!, l[2]![2]!], [0.5, 0.866, 0.2887, 0.8165], 4);

    const A7 = [[1, 1, 0], [1, 1, 1], [0, 1, 1]];
    const inv7 = [[0, 1, -1], [1, -1, 1], [-1, 1, 0]];
    igual(m.producto(A7, inv7), m.identidad(3));
    expect(m.norma1(A7) * m.norma1(inv7)).toBe(9);
    for (const [a, c] of [[1, 0], [2, 3], [0.5, 0.5]] as const) expect(m.det([[1, a, 0], [1, 1, 1], [0, c, 1]])).toBeCloseTo(1 - a - c);
    const rel = m.vec1(m.porVector(A7, [0, 0.989898, 0]).map((v) => 1 - v)) / 3;
    expect(rel).toBeCloseTo(0.010102, 9);
    expect(rel / 9).toBeCloseTo(0.0011, 4);
    expect(rel * 9).toBeCloseTo(0.0909, 4);
    expect(m.menores(A7)[1]).toBe(0);
    expect(m.cholesky(A7)).toBeNull();

    const inv8 = [[120, -216, 16], [-48, 336, -48], [24, -168, 128]].map((f) => f.map((v) => v / 624));
    igual(m.producto(A2, inv8), m.identidad(3));
    const res = m.porVector(A2, [0.26, -0.31, 0.64]).map((v, i) => [1, 0, 3][i]! - v);
    cerca(res, [0.09, 0.03, 0.09]);
    const cond = m.normaInf(A2) * m.normaInf(inv8);
    expect(cond).toBeCloseTo(9);
    expect(m.vecInf(res) / 3 / cond).toBeCloseTo(0.0033, 4);
    expect((m.vecInf(res) / 3) * cond).toBeCloseTo(0.27);

    const A9 = [[2, -1.5, 0], [-1.5, 3, 1], [0, 1, 1]];
    const inv9 = [[8, 6, -6], [6, 8, -8], [-6, -8, 15]].map((f) => f.map((v) => v / 7));
    igual(m.producto(A9, inv9), m.identidad(3));
    const tope = (1e-3 * 1.5) / (m.normaInf(A9) * m.normaInf(inv9));
    expect(tope).toBeGreaterThan(6.58e-5);
    expect(tope).toBeLessThan(6.59e-5);

    const A10 = [[1, 0, 0], [0, 2, 1], [0, 1, 2]];
    const j = m.jacobi(A10, [2, 4, 5], [0, 0, 0], 2);
    cerca(j[1]!, [2, 2, 2.5]);
    cerca(j[2]!, [2, 0.75, 1.5]);
    expect(m.normaInf(m.matrizJacobi(A10, [2, 4, 5]).B)).toBe(0.5);

    cerca(m.gaussSeidel(A4, [0, 2, 1, 1], [0, 0, 0, 0], 1)[1]!, [0, 1, -0.5, 0]);

    cerca(m.menores(A9), [2, 3.75, 1.75]);
    const bj = m.matrizJacobi(A9, [1, 0, -1.5]);
    igual(bj.B, [[0, 0.75, 0], [0.5, 0, -1 / 3], [0, -1, 0]]);
    cerca(bj.c, [0.5, 0, -1.5]);
    expect(m.radio(bj.B)).toBeLessThan(1);

    for (const a of [-1.4, 0.8, 1.2, 1.5]) {
      const B = m.matrizJacobi([[-2, -a, 0], [a, 2, -a], [0, -a, 2]], [0, 0, 0]).B;
      igual(B, [[0, -a / 2, 0], [-a / 2, 0, a / 2], [0, a / 2, 0]]);
      expect(m.radio(B)).toBeCloseTo(Math.abs(a) / Math.SQRT2, 6);
    }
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
      const dudas = DUDAS_UNI_NUM3.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(Boolean(e.datos) || e.steps.some((p) => p.fig));
      if (Figure) for (let beat = 0; beat <= e.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
        cleanup();
      }
    });
  });
});
