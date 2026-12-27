import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import G01 from "@/components/lesson/notebook/uni-est/G01Fiabilidad";
import G02 from "@/components/lesson/notebook/uni-est/G02Serie";
import G03 from "@/components/lesson/notebook/uni-est/G03Paralelo";
import G04 from "@/components/lesson/notebook/uni-est/G04Mixtos";
import G05 from "@/components/lesson/notebook/uni-est/G05Distribuciones";
import G06 from "@/components/lesson/notebook/uni-est/G06Averiado";
import { b, fiabilidad, funciona, kden, paralelo, serie } from "@/components/lesson/notebook/uni-est/bloques";
import { checkR2, checkR3, checkR4, checkR6, conCopia } from "@/components/lesson/notebook/uni-est/tema7";
import { G01_DOUBTS, G02_DOUBTS, G03_DOUBTS, G04_DOUBTS, G05_DOUBTS, G06_DOUBTS } from "@/components/lesson/notebook/uni-est/tema7-dudas";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-est/FiabilidadEjercicios";
import { DUDAS_UNI_EST7 } from "@/lib/tutor/dudas/uni-est7";
import { TEMA_7 } from "@/content/university/tests/estadistica/tema-7";
import { DUDAS_TEMA_7 } from "@/content/university/tests/estadistica/tema-7-dudas";
import { OPCIONES_TEMA_7 } from "@/content/university/tests/estadistica/tema-7-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["est7-01", G01, G01_DOUBTS], ["est7-02", G02, G02_DOUBTS], ["est7-03", G03, G03_DOUBTS],
  ["est7-04", G04, G04_DOUBTS], ["est7-05", G05, G05_DOUBTS], ["est7-06", G06, G06_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const exp = (t: number, media: number) => Math.exp(-t / media);
const par = (...p: number[]) => 1 - p.reduce((a, x) => a * (1 - x), 1);

describe("University; Estadística; Tema 7", () => {
  it("cada hoja se dibuja en todos sus pasos y tiene sus dudas", () => {
    for (const [id, Lesson, doubts] of LESSONS) {
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size, id).toBe(ids.length);
      for (let page = 0; page < doubts.length; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const h2 = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getAllByRole("button").some((x) => x.getAttribute("aria-label")?.startsWith(`Hoja ${page + 1}: ${h2}`)), `${id} ${h2}`).toBe(true);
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

  it("los bloques calculan y cortan el camino", () => {
    const s = serie(b("A"), paralelo(b("B"), b("C")));
    expect(fiabilidad(s, { A: 0.9, B: 0.8, C: 0.8 })).toBeCloseTo(0.864);
    expect(funciona(s, ["B"])).toBe(true);
    expect(funciona(s, ["B", "C"])).toBe(false);
    const k = kden(2, b("A"), b("B"), b("C"));
    expect(fiabilidad(k, { A: 0.9, B: 0.9, C: 0.9 })).toBeCloseTo(0.972);
    expect(funciona(k, ["A", "B"])).toBe(false);
  });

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
    solve("est7-02", G02, () => press(/^Añadir un componente/, 4));
    solve("est7-03", G03, () => press(/^Añadir una copia/, 3));
    solve("est7-04", G04, () => press(/^Duplicar B/));
    solve("est7-06", G06, () => { press(/^Bloque A:/); press(/^Bloque C:/); });
    expect([1, 2, 3, 4, 5, 6, 7, 8].filter((n) => checkR2(n).ok)).toEqual([5]);
    expect(0.98 ** 5).toBeGreaterThanOrEqual(0.9);
    expect(0.98 ** 6).toBeLessThan(0.9);
    expect([1, 2, 3, 4, 5].filter((n) => checkR3(n).ok)).toEqual([4]);
    expect([-1, 0, 1, 2].filter((d) => checkR4(d).ok)).toEqual([1]);
    expect(Math.max(conCopia(0), conCopia(1), conCopia(2))).toBe(conCopia(1));
    expect(conCopia(-1)).toBeCloseTo(0.5985, 4);
    expect(conCopia(1)).toBeCloseTo(0.77805, 5);
    expect(checkR6(["A", "D"]).ok).toBe(true);
    expect(checkR6(["A", "B"]).ok).toBe(false);
    expect(checkR6(["E"]).ok).toBe(false);
  }, 60_000);

  it("las cuentas de cada ejercicio salen de sus datos", () => {
    expect(Math.exp(-Math.sqrt(6000 / 5000))).toBeCloseTo(0.3344, 4);
    const h = (t: number) => (2.5 / 5) * (t / 5) ** 1.5;
    expect(h(2)).toBeCloseTo(0.1265, 4);
    expect(h(8)).toBeCloseTo(1.0119, 4);
    expect(1 - exp(200, 500) ** 12).toBeCloseTo(0.9918, 4);
    expect(exp(3000, 28000)).toBeCloseTo(0.8984, 4);
    expect(exp(3000, 28000) ** 2 * 0.5).toBeCloseTo(0.4036, 4);
    const copias = (n: number) => 1 - (1 - exp(9, 4)) ** n;
    expect(copias(10)).toBeLessThan(0.706);
    expect(copias(11)).toBeGreaterThanOrEqual(0.706);
    const bomba = exp(20, 30);
    expect(bomba).toBeCloseTo(0.5134, 4);
    expect(par(bomba, bomba) ** 2 * exp(20, 20)).toBeCloseTo(0.2143, 4);
    const enc = 0.99 * 0.995;
    const iny = 0.999 * 0.98 * 0.99;
    expect(enc * iny).toBeCloseTo(0.9547, 4);
    expect(par(enc, enc) * iny).toBeCloseTo(0.969013, 6);
    expect(iny).toBeCloseTo(0.9692, 4);
    expect(par(0.93 * 0.995, 0.93, 0.99)).toBeCloseTo(0.999948, 6);
    const f1 = 1 - Math.exp(-1.2);
    const f2 = 1 - Math.exp(-2.4);
    expect(1 - f1 * f2).toBeCloseTo(0.3646, 4);
    expect((1 - f1 * f2) * Math.exp(-1)).toBeCloseTo(0.1341, 4);
    const tren = par(exp(3, 5), exp(3, 5)) * exp(3, 7) * exp(3, 10) * Math.exp(-((3 / 8) ** 2));
    expect(tren).toBeCloseTo(0.3339, 4);
    expect(par(tren, exp(4, 8))).toBeCloseTo(0.7379, 4);
    expect(exp(4, 8)).toBeCloseTo(0.6065, 4);
    const linea = 0.9998 * 0.9999 * 0.99975;
    expect(linea).toBeCloseTo(0.99945, 5);
    expect(par(linea, linea)).toBeCloseTo(0.9999997, 7);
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
      const dudas = DUDAS_UNI_EST7.find((d) => d.index === k);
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

  it("cada pregunta del test tiene dudas y motivos de fallo", () => {
    expect(TEMA_7.length).toBeGreaterThanOrEqual(12);
    for (const q of TEMA_7) {
      expect(DUDAS_TEMA_7[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_7[q.id]!.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
