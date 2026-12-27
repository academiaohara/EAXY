import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import D01 from "@/components/lesson/notebook/uni-qui/D01GasIdeal";
import D02 from "@/components/lesson/notebook/uni-qui/D02Dalton";
import D03 from "@/components/lesson/notebook/uni-qui/D03SobreAgua";
import D04 from "@/components/lesson/notebook/uni-qui/D04Saturacion";
import D05 from "@/components/lesson/notebook/uni-qui/D05Compresion";
import { D01_DOUBTS, D02_DOUBTS, D03_DOUBTS, D04_DOUBTS, D05_DOUBTS } from "@/components/lesson/notebook/uni-qui/tema4-dudas";
import { checkR1, checkR2, checkR4, checkR5 } from "@/components/lesson/notebook/uni-qui/tema4";
import { estadoVapor } from "@/components/lesson/notebook/uni-qui/recipiente";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-qui/GasesEjercicios";
import { DUDAS_UNI_QUI4 } from "@/lib/tutor/dudas/uni-qui4";
import { TEMA_4 } from "@/content/university/tests/quimica/tema-4";
import { DUDAS_TEMA_4 } from "@/content/university/tests/quimica/tema-4-dudas";
import { OPCIONES_TEMA_4 } from "@/content/university/tests/quimica/tema-4-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["qca4-01", D01, D01_DOUBTS], ["qca4-02", D02, D02_DOUBTS], ["qca4-03", D03, D03_DOUBTS], ["qca4-04", D04, D04_DOUBTS], ["qca4-05", D05, D05_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times: number, key: string) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const R = 0.082;
const mm = (v: number) => v / 760;

describe("University; Química; Tema 4", () => {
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

  it("los retos se resuelven manipulando el dibujo y tienen solución única", () => {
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
    solve("qca4-01", D01, () => press(/^Volumen del gas: /, 3, "ArrowUp"));
    solve("qca4-02", D02, () => {
      for (let k = 0; k < 5; k += 1) fireEvent.click(screen.getByRole("button", { name: "Añadir un mol de B" }));
    });
    solve("qca4-04", D04, () => press(/^Volumen del recipiente: /, 6, "ArrowDown"));
    solve("qca4-05", D05, () => press(/^Volumen del recipiente: /, 9, "ArrowDown"));
    const V = Array.from({ length: 12 }, (_, k) => k + 1);
    expect(V.filter((v) => checkR1(v).ok)).toEqual([(6 * 450) / 300]);
    expect([0, 1, 2, 3, 4, 5, 6, 7, 8].filter((n) => checkR2(n).ok)).toEqual([2 / 0.25 - 2]);
    expect(V.filter((v) => checkR4(v).ok)).toEqual([(12 * 12) / 24]);
    expect(V.filter((v) => checkR5(v).ok)).toEqual([3]);
    expect(estadoVapor({ V: 3, gas: 480, vapor: 192, pv: 32 }).liquido).toBeCloseTo(0.5);
  }, 60_000);

  it("las cuentas de los ejercicios salen de sus datos", () => {
    const p = (n: number, T: number, V: number) => (n * R * T) / V;
    // densidad, masa molar, dos estados
    expect((2 * 29) / (R * 303)).toBeCloseTo(2.33, 2);
    expect((1.8 * R * 300) / 1).toBeCloseTo(44.3, 1);
    expect((2 * 5 * 400) / (2 * 300)).toBeCloseTo(6.67, 2);
    // llave y metano con etano
    expect((3 * 2) / 5 + (2 * 3) / 5).toBeCloseTo(2.4);
    expect(p(0.2, 300, 10) + p(0.3, 300, 10)).toBeCloseTo(1.23, 2);
    expect((3.2 / 12.2) * 100).toBeCloseTo(26.2, 1);
    // He, N2 y agua
    const total = p(2, 300, 5) + p(3, 300, 5) + mm(26.7);
    expect(p(5, 300, 5)).toBeGreaterThan(mm(26.7));
    expect(total).toBeCloseTo(24.64, 1);
    expect(p(2, 300, 5) / total).toBeCloseTo(0.399, 3);
    expect(mm(26.7) / total).toBeCloseTo(0.0014, 4);
    // masa molar sobre agua y sodio
    expect(0.1146 / (((0.895 - mm(20)) * 0.0348) / (R * 295.6))).toBeCloseTo(91.9, 1);
    expect(2 * (((1 - mm(23.78)) * 0.246) / (R * 298)) * 23).toBeCloseTo(0.449, 3);
    // saturación
    const humedad = p(0.1 / 18, 298, 10) * 760;
    expect((humedad / 23.8) * 100).toBeCloseTo(43.4, 0);
    expect((humedad * 10) / 23.8).toBeCloseTo(4.34, 2);
    expect(p(0.1836, 323, 20) + mm(92.65)).toBeCloseTo(0.365, 3);
    expect((20 / 80) * 100).toBe(25);
    // HgO
    const nO2 = 10 / (2 * 216.6);
    const V = (nO2 * R * 303) / (1 - mm(31.8));
    expect(nO2 * 32).toBeCloseTo(0.739, 3);
    expect(V).toBeCloseTo(0.599, 3);
    expect((1 * V) / 10).toBeCloseTo(0.0599, 4);
    expect((V / 10) * 100).toBeCloseTo(6, 1);
    // compresión de nitrógeno saturado
    expect(((760 - 23.8) * 4 + 23.8) / 760).toBeCloseTo(3.91, 2);
    expect(((mm(23.8) * 15) / (R * 298)) * 18).toBeCloseTo(0.35, 2);
    // O2 y CO2
    const o2 = p(1.6 / 32, 298, 3);
    const co2 = p(10.2 / 44, 298, 3);
    expect(o2 + co2).toBeCloseTo(2.3, 2);
    expect((o2 + co2) * 0.6 + mm(23.8)).toBeCloseTo(1.41, 2);
    expect((o2 + co2) * 1.5 + mm(23.8)).toBeCloseTo(3.47, 2);
    const agua = ((mm(23.8) * 2) / (R * 298)) * 18;
    expect((1.6 / (11.8 + agua)) * 100).toBeCloseTo(13.5, 1);
    expect((10.2 / (11.8 + agua)) * 100).toBeCloseTo(86.1, 1);
    // etanol
    const n2 = 7600 - 78.8;
    const V1 = (n2 * 100 * 313) / ((760 - 0.6 * 135.3) * 303);
    expect(Math.round(V1)).toBe(1145);
    const caben = (mm(78.8) * 100) / (R * 303);
    const habia = (mm(0.6 * 135.3) * V1) / (R * 313);
    expect(caben * 46).toBeCloseTo(19.2, 1);
    expect((habia - caben) * 46).toBeCloseTo(200, -1);
    expect(78.8 / 7600).toBeCloseTo(0.0104, 4);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const part of splitHandMath(tex)) {
          if (!("tex" in part)) continue;
          const html = renderHandKatex(part.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_QUI4.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((step) => expect(step.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(Boolean(e.datos) || e.steps.some((step) => step.fig));
      if (Figure)
        for (let beat = 0; beat <= e.steps.length; beat += 1) {
          expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
          cleanup();
        }
    });
  });

  it("test: cada pregunta con sus dudas y el porqué de las opciones malas", () => {
    expect(TEMA_4.length).toBeGreaterThanOrEqual(12);
    for (const q of TEMA_4) {
      expect(DUDAS_TEMA_4[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_4[q.id]?.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
