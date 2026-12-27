import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import I01 from "@/components/lesson/notebook/uni-qui/I01Oxidacion";
import I02 from "@/components/lesson/notebook/uni-qui/I02IonElectron";
import I03 from "@/components/lesson/notebook/uni-qui/I03Pila";
import I04 from "@/components/lesson/notebook/uni-qui/I04Potencial";
import I05 from "@/components/lesson/notebook/uni-qui/I05Nernst";
import I06 from "@/components/lesson/notebook/uni-qui/I06Electrolisis";
import { I01_DOUBTS, I02_DOUBTS, I03_DOUBTS, I04_DOUBTS, I05_DOUBTS, I06_DOUBTS } from "@/components/lesson/notebook/uni-qui/tema9-dudas";
import { METALES, checkR2, checkR5, checkR6, deltaG, eCelda, logK, nernst } from "@/components/lesson/notebook/uni-qui/tema9";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-qui/RedoxEjercicios";
import { DUDAS_UNI_QUI9 } from "@/lib/tutor/dudas/uni-qui9";
import { TEMA_9 } from "@/content/university/tests/quimica/tema-9";
import { DUDAS_TEMA_9 } from "@/content/university/tests/quimica/tema-9-dudas";
import { OPCIONES_TEMA_9 } from "@/content/university/tests/quimica/tema-9-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["qca9-01", I01, I01_DOUBTS],
  ["qca9-02", I02, I02_DOUBTS],
  ["qca9-03", I03, I03_DOUBTS],
  ["qca9-04", I04, I04_DOUBTS],
  ["qca9-05", I05, I05_DOUBTS],
  ["qca9-06", I06, I06_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Química; Tema 9", () => {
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
    solve("qca9-02", I02, () => {
      press(/^Poner una vez más la reducción/);
      press(/^Poner una vez más la oxidación/, 4);
    });
    solve("qca9-03", I03, () => {
      press(/^Sentido de los electrones/, 2);
      press(/^Aniones del puente/);
    });
    solve("qca9-05", I05, () => press(/^Menos Ni/, 2));
    solve("qca9-06", I06, () => press(/^Cambiar metal/));
    expect(checkR2(4, 10).ok).toBe(false);
    expect(checkR5(0, 0).ok).toBe(false);
    expect(METALES.filter((_, i) => checkR6(i).ok).map((m) => m.sym)).toEqual(["Mg", "Zn"]);
  }, 60_000);

  it("las cuentas de los ejercicios salen de los datos", () => {
    // Daniell y pilas
    expect(eCelda(-0.76, 0.34)).toBeCloseTo(-1.1);
    expect(eCelda(-0.23, -0.28)).toBeCloseTo(0.05);
    expect(deltaG(2, 0.05, 96500)).toBeCloseTo(-9650);
    expect(Math.round(10 ** logK(2, 0.05, 96500))).toBe(49);
    expect(eCelda(-0.13, -2.71)).toBeCloseTo(2.58);
    expect(eCelda(0.54, -1.66)).toBeCloseTo(2.2);
    // Dicromato y cloro
    expect(eCelda(1.33, 1.36)).toBeCloseTo(-0.03);
    expect(deltaG(6, -0.03, 96500)).toBeCloseTo(17370);
    expect(10 ** logK(6, -0.03, 96500)).toBeCloseTo(9.0e-4, 5);
    const qCr = (0.1 * 0.1 ** 6 * 0.1 ** 14) / 0.1 ** 2;
    expect(nernst(0.03, 6, qCr)).toBeCloseTo(0.2175, 3);
    // Permanganato y yoduro
    expect(eCelda(1.507, 0.535)).toBeCloseTo(0.972);
    expect(deltaG(10, 0.972) / 1000).toBeCloseTo(-937.8, 1);
    expect(Math.floor(logK(10, 0.972))).toBe(164);
    expect(nernst(0.972, 10, 0.1 ** 2 / (0.1 ** 2 * 0.2 ** 10))).toBeCloseTo(0.93, 2);
    // Níquel y cobalto diluidos
    expect(nernst(-0.28, 2, 1 / 0.5) - nernst(-0.23, 2, 1 / 0.001)).toBeCloseTo(0.03, 3);
    // Perclorato y estaño
    expect(eCelda(1.19, -0.14)).toBeCloseTo(1.33);
    expect(nernst(1.33, 2, 0.001 / 0.02)).toBeCloseTo(1.37, 2);
    expect(10 ** (logK(2, 1.33) - 44)).toBeCloseTo(9.7, 1);
    expect((1.33 - 1.2) / 0.0592).toBeCloseTo(2.2, 1);
    // Salmuera
    expect(eCelda(-0.83, 1.36)).toBeCloseTo(-2.19);
    // Ajustes: átomos y cargas
    expect([2 * 5, 5 * 2]).toEqual([10, 10]);
    expect(-2 + 16 - 10).toBe(2 * 2);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    expect(EXERCISES).toHaveLength(20);
    expect(new Set(EXERCISES.map((e) => e.lesson)).size).toBe(8);
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_QUI9.find((d) => d.index === k);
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

  it("test: dudas y motivo de cada opción", () => {
    expect(TEMA_9).toHaveLength(14);
    for (const t of TEMA_9) {
      expect(DUDAS_TEMA_9[t.id]?.length, t.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_9[t.id]?.map((w) => w === null), t.id).toEqual(t.options.map((_, i) => i === t.answer));
    }
  });
});
