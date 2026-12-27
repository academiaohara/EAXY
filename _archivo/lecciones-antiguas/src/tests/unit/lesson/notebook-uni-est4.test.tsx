import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import D01 from "@/components/lesson/notebook/uni-est/D01Muestra";
import D02 from "@/components/lesson/notebook/uni-est/D02MediaMuestral";
import D03 from "@/components/lesson/notebook/uni-est/D03SigmaConocida";
import D04 from "@/components/lesson/notebook/uni-est/D04SigmaDesconocida";
import D05 from "@/components/lesson/notebook/uni-est/D05Proporcion";
import D06 from "@/components/lesson/notebook/uni-est/D06Tamano";
import { D01_DOUBTS, D02_DOUBTS, D03_DOUBTS, D04_DOUBTS, D05_DOUBTS, D06_DOUBTS } from "@/components/lesson/notebook/uni-est/tema4-dudas";
import { R5_FALLAN, R6, checkR6, errorR6, intervaloMedia, intervaloProporcion, nMedia, nProporcion } from "@/components/lesson/notebook/uni-est/tema4";
import { Phi } from "@/components/lesson/notebook/uni-est/distribuciones";
import { tStudent, normal } from "@/components/lesson/notebook/uni-est/distribuciones";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-est/EstimacionEjercicios";
import { DUDAS_UNI_EST4 } from "@/lib/tutor/dudas/uni-est4";
import { TEMA_4 } from "@/content/university/tests/estadistica/tema-4";
import { DUDAS_TEMA_4 } from "@/content/university/tests/estadistica/tema-4-dudas";
import { OPCIONES_TEMA_4 } from "@/content/university/tests/estadistica/tema-4-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["est4-01", D01, D01_DOUBTS], ["est4-02", D02, D02_DOUBTS], ["est4-03", D03, D03_DOUBTS], ["est4-04", D04, D04_DOUBTS], ["est4-05", D05, D05_DOUBTS], ["est4-06", D06, D06_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Estadística; Tema 4", () => {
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
      openAt(id, doubts.length);
      render(<Lesson />);
      expect(screen.queryByRole("button", { name: new RegExp(`^Hoja ${doubts.length + 1}:`) }), `${id}: hojas de más`).toBeNull();
      cleanup();
      localStorage.clear();
    }
  }, 120_000);

  it("los retos solo se resuelven manipulando el dibujo", () => {
    const solve = (id: string, page: number, Lesson: () => React.ReactNode, act: () => void) => {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("est4-03", 4, D03, () => press(/^Límite derecho: /, 1, "ArrowLeft"));
    solve("est4-05", 4, D05, () => { for (const i of R5_FALLAN) press(new RegExp(`^Intervalo ${i + 1}: `)); });
    solve("est4-06", 3, D06, () => { press(/^Cambiar n en \+5$/, 5); });
    expect(R5_FALLAN).toEqual([6, 15]);
    expect(Array.from({ length: R6.max - R6.min + 1 }, (_, i) => R6.min + i).filter((v) => checkR6(v).ok)).toEqual([35]);
    expect(errorR6(34)).toBeGreaterThan(2);
    expect(errorR6(35)).toBeLessThanOrEqual(2);
  }, 60_000);

  it("las cuentas de los ejercicios salen de sus datos", () => {
    expect(497 / 700).toBeCloseTo(0.71, 10);
    expect(2 * Phi(2 / (4 / Math.sqrt(16))) - 1).toBeCloseTo(0.9545, 3);
    const ochenta = intervaloMedia(2500.6, 200, 5000, 1.2816);
    expect([ochenta.lo.toFixed(3), ochenta.hi.toFixed(3), ochenta.e.toFixed(3)]).toEqual(["2496.975", "2504.225", "3.625"]);
    expect(intervaloMedia(120, 10, 36, 2.58).lo).toBeCloseTo(115.7, 8);
    expect(intervaloMedia(120, 10, 100, 2.58).hi).toBeCloseTo(122.58, 8);
    const v = [300, 297, 306, 305, 301, 303];
    const media = v.reduce((a, b) => a + b, 0) / v.length;
    const cuad = v.reduce((a, b) => a + (b - media) ** 2, 0);
    expect([media, cuad]).toEqual([302, 56]);
    const piloto = intervaloMedia(media, Math.sqrt(cuad / 5), 6, tStudent(5).inv(0.95));
    expect([piloto.lo.toFixed(3), piloto.hi.toFixed(3)]).toEqual(["299.247", "304.753"]);
    const energia = intervaloMedia(743.2007, 0.991454, 22, 1.7207);
    expect([energia.lo.toFixed(3), energia.hi.toFixed(4)]).toEqual(["742.837", "743.5644"]);
    expect(tStudent(120).inv(0.975)).toBeCloseTo(1.9799, 3);
    const gasto = intervaloMedia(400, 55, 121, 1.9799);
    expect([gasto.lo.toFixed(2), gasto.hi.toFixed(2)]).toEqual(["390.10", "409.90"]);
    const cortes = intervaloProporcion(154, 200, 1.96);
    expect([cortes.e.toFixed(4), cortes.lo.toFixed(4), cortes.hi.toFixed(4)]).toEqual(["0.0583", "0.7117", "0.8283"]);
    expect(nMedia(1.96, 4, 2)).toBe(16);
    expect(nProporcion(1.96, 0.77, 0.04)).toBe(426);
    expect(nProporcion(1.96, 0.5, 0.04)).toBe(601);
    expect(nProporcion(2.3263, 0.5, 0.03)).toBe(1504);
    expect(normal().inv(0.99)).toBeCloseTo(2.3263, 3);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    expect(EXERCISES).toHaveLength(12);
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_EST4.find((d) => d.index === k);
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

  it("test: dudas y motivo de cada opción", () => {
    expect(TEMA_4).toHaveLength(14);
    for (const q of TEMA_4) {
      expect(DUDAS_TEMA_4[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_4[q.id]!.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
