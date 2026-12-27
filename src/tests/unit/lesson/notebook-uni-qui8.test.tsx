import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import H01 from "@/components/lesson/notebook/uni-qui/H01Pares";
import H02 from "@/components/lesson/notebook/uni-qui/H02Fuertes";
import H03 from "@/components/lesson/notebook/uni-qui/H03Debiles";
import H04 from "@/components/lesson/notebook/uni-qui/H04Hidrolisis";
import H05 from "@/components/lesson/notebook/uni-qui/H05Neutralizacion";
import H06 from "@/components/lesson/notebook/uni-qui/H06Curva";
import H07 from "@/components/lesson/notebook/uni-qui/H07Reguladoras";
import { H01_DOUBTS, H02_DOUBTS, H03_DOUBTS, H04_DOUBTS, H05_DOUBTS, H06_DOUBTS, H07_DOUBTS } from "@/components/lesson/notebook/uni-qui/tema8-dudas";
import { DEBIL, KA_ACETICO, checkR2, checkR5, checkR6, pHValoracion, pHde, raizDebil } from "@/components/lesson/notebook/uni-qui/tema8";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-qui/AcidosBasesEjercicios";
import { DUDAS_UNI_QUI8 } from "@/lib/tutor/dudas/uni-qui8";
import { TEMA_8 } from "@/content/university/tests/quimica/tema-8";
import { DUDAS_TEMA_8 } from "@/content/university/tests/quimica/tema-8-dudas";
import { OPCIONES_TEMA_8 } from "@/content/university/tests/quimica/tema-8-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["qca8-01", H01, H01_DOUBTS], ["qca8-02", H02, H02_DOUBTS], ["qca8-03", H03, H03_DOUBTS], ["qca8-04", H04, H04_DOUBTS], ["qca8-05", H05, H05_DOUBTS], ["qca8-06", H06, H06_DOUBTS], ["qca8-07", H07, H07_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Química; Tema 8", () => {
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
          expect(container.innerHTML.match(/.{0,120}(NaN(?!O)|undefined|Infinity|katex-error).{0,80}/)?.[0] ?? "", `${id} hoja ${page} paso ${k}`).toBe("");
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
    solve("qca8-01", H01, () => { press(/^Etiqueta de HCO/, 2); press(/^Etiqueta de H₂O/); press(/^Etiqueta de H₂CO/, 3); press(/^Etiqueta de OH/, 4); });
    solve("qca8-02", H02, () => press(/^pH marcado: /, 10, "ArrowRight"));
    solve("qca8-03", H03, () => { press(/^Cambio de B:/); press(/^Cambio de BH/, 2); press(/^Cambio de OH/, 2); });
    solve("qca8-04", H04, () => { press(/^Carácter de NaNO/, 2); press(/^Carácter de NH/); press(/^Carácter de NaCN/, 3); press(/^Carácter de CH/, 3); });
    solve("qca8-05", H05, () => press(/^Añadir 5 mL/, 10));
    solve("qca8-06", H06, () => press(/^Centro del viraje: /, 9, "ArrowUp"));
    solve("qca8-07", H07, () => press(/^Añadir 2 mmol/, 8));
    expect(checkR2(2).ok).toBe(false);
    expect(checkR5(25).ok).toBe(false);
    expect([7, 7.5, 8, 9, 9.5, 10].filter((c) => checkR6(c).ok)).toEqual([8, 9, 9.5]);
  }, 60_000);

  it("las cuentas de los ejercicios salen de sus datos", () => {
    expect(14 + Math.log10(2 * 0.001)).toBeCloseTo(11.3, 2);
    expect(pHde(raizDebil(1e-14, 1) * 0 + (1e-8 + Math.sqrt(1e-16 + 4e-14)) / 2)).toBeCloseTo(6.98, 2);
    expect(pHde(Math.sqrt(KA_ACETICO * 0.1))).toBeCloseTo(2.87, 2);
    const asp = raizDebil(2.64e-5, 0.5 / 180 / 0.1);
    expect(pHde(asp)).toBeCloseTo(3.07, 2);
    expect(asp / (0.5 / 18)).toBeCloseTo(0.03, 3);
    expect(14 - pHde(Math.sqrt(1.8e-5 * 0.01))).toBeCloseTo(10.63, 2);
    const com = (10 * 0.98 * 0.1) / 17;
    expect(com).toBeCloseTo(0.0576, 4);
    expect(14 - pHde(Math.sqrt(1.8e-5 * com))).toBeCloseTo(11.01, 2);
    const oh = 10 ** -(14 - 9.23);
    expect(oh ** 2 / (1e-14 / KA_ACETICO) + oh).toBeCloseTo(0.52, 2);
    expect((0.1 * 10) / 10).toBeCloseTo(0.1);
    expect(pHde(Math.sqrt(4.6e-10 * 0.1))).toBeCloseTo(5.17, 2);
    expect(0.04 * 56.1).toBeCloseTo(2.24, 2);
    expect(0.04 * 65.1).toBeCloseTo(2.6, 2);
    expect(14 - pHde(Math.sqrt((1e-14 / 4.6e-10) * 0.1))).toBeCloseTo(11.17, 2);
    const c = 1e-6 / KA_ACETICO + 1e-3;
    expect(c).toBeCloseTo(0.0566, 4);
    expect(c * 0.4 * 60).toBeCloseTo(1.36, 2);
    expect(1e-3 / c).toBeCloseTo(0.0177, 4);
    expect(c * 400).toBeCloseTo(22.6, 1);
    expect(14 - pHde(Math.sqrt((1e-14 / KA_ACETICO) * ((c * 400) / (400 + c * 400))))).toBeCloseTo(8.74, 2);
    expect(pHde(0.5 / 45)).toBeCloseTo(1.95, 2);
    expect(14 - pHde(0.5 / 55)).toBeCloseTo(11.96, 2);
    expect(pHValoracion(20, DEBIL)).toBeCloseTo(8.72, 1);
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
      const dudas = DUDAS_UNI_QUI8.find((d) => d.index === k);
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

  it("el test tiene dudas y explica cada opción mala", () => {
    for (const q of TEMA_8) {
      expect(DUDAS_TEMA_8[q.id], q.id).toBeTruthy();
      expect(OPCIONES_TEMA_8[q.id]!.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
