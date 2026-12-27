import * as EXTRA from "@/components/lesson/notebook/uni-oye/tema7-dudas";
import G09 from "@/components/lesson/notebook/uni-oye/G09Forzada";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import G01 from "@/components/lesson/notebook/uni-oye/G01Armonico";
import G02 from "@/components/lesson/notebook/uni-oye/G02Amortiguado";
import G03 from "@/components/lesson/notebook/uni-oye/G03Viajera";
import G04 from "@/components/lesson/notebook/uni-oye/G04Cuerda";
import G05 from "@/components/lesson/notebook/uni-oye/G05Estacionarias";
import G06 from "@/components/lesson/notebook/uni-oye/G06Sonido";
import G07 from "@/components/lesson/notebook/uni-oye/G07Doppler";
import G08 from "@/components/lesson/notebook/uni-oye/G08Eco";
import * as D from "@/components/lesson/notebook/uni-oye/tema7-dudas";
import { R1, R7, checkR1, checkR2, checkR3, checkR4, checkR6, checkR7, nivelR6 } from "@/components/lesson/notebook/uni-oye/tema7";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-oye/OndasEjercicios";
import { DUDAS_UNI_OYE7 } from "@/lib/tutor/dudas/uni-oye7";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["oye7-01", G01, D.G01_DOUBTS], ["oye7-02", G02, D.G02_DOUBTS], ["oye7-03", G03, D.G03_DOUBTS], ["oye7-04", G04, D.G04_DOUBTS],
  ["oye7-05", G05, D.G05_DOUBTS], ["oye7-06", G06, D.G06_DOUBTS], ["oye7-07", G07, D.G07_DOUBTS], ["oye7-08", G08, D.G08_DOUBTS], ["oye7-09", G09, EXTRA.G09_DOUBTS]
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const log = Math.log10;

describe("University; Ondas y Electromagnetismo; Tema 7", () => {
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
    solve("oye7-09", G09, () => press(/^Subir la frecuencia/, 4));
    solve("oye7-01", G01, () => { press(/^Primer máximo/, 2, "ArrowLeft"); press(/^Primer máximo/, 2, "ArrowUp"); });
    solve("oye7-02", G02, () => press(/^Cresta tras dos periodos/, 4, "ArrowDown"));
    solve("oye7-03", G03, () => press(/^Cresta en x/, 2, "ArrowLeft"));
    solve("oye7-04", G04, () => press(/^Segunda cresta/, 4, "ArrowRight"));
    solve("oye7-05", G05, () => { press(/^Punto 4 de 12/); press(/^Punto 8 de 12/); });
    solve("oye7-06", G06, () => press(/^Oyente a/, 6, "ArrowRight"));
    solve("oye7-07", G07, () => press(/^Velocidad del foco/, 4, "ArrowRight"));
    solve("oye7-08", G08, () => { press(/^Signo del numerador/); press(/^Signo del denominador/); });
    expect(checkR1(R1.solucion[0], R1.solucion[1]).ok).toBe(true);
    expect(8 * 0.5 ** 2).toBe(2);
    expect(checkR2(2).ok).toBe(true);
    expect(checkR3(5 - 4 / 4).ok).toBe(true); // con ωt + kx la cresta retrocede λ/4
    expect(checkR4(2 * Math.sqrt(4)).ok).toBe(true);
    expect(nivelR6(50)).toBeCloseTo(60, 9);
    expect(checkR6(50).ok).toBe(true);
    expect(R7.v / (R7.v - R7.solucion)).toBeCloseTo(R7.factor, 12);
    expect(checkR7(68).ok).toBe(true);
  }, 60_000);

  it("las cuentas de cada ejercicio salen de sus datos", () => {
    // 1. muelle k = 2, T = π, v0 = −8
    const w = (2 * Math.PI) / Math.PI;
    expect(2 / w ** 2).toBeCloseTo(0.5);
    expect(8 / w).toBeCloseTo(4);
    expect(4 * w * Math.cos(Math.PI)).toBeCloseTo(-8);
    // 2. γ con m = 0,4; k = 1000; T = π/20
    expect(Math.sqrt(1000 / 0.4 - ((2 * Math.PI) / (Math.PI / 20)) ** 2)).toBeCloseTo(30);
    // 3. amplitud a la octava parte en 5 s
    const g = Math.log(8) / 5;
    expect(2 * 1.75 * g).toBeCloseTo(1.456, 2);
    expect(Math.sqrt(7 / 1.75 - g * g)).toBeCloseTo(1.956, 3);
    // 4. λ y k de la onda
    expect((2 * Math.PI) / (5 * 0.2)).toBeCloseTo(2 * Math.PI);
    // 5. cuerda con 50 N
    const f = 200 / 12;
    const v = 0.7 * f;
    expect(v).toBeCloseTo(11.667, 3);
    expect(0.02 * 2 * Math.PI * f).toBeCloseTo(2.094, 3);
    expect(50 / v ** 2).toBeCloseTo(0.3673, 3);
    const fase = 2 * Math.PI * f * 0.002 + ((2 * Math.PI) / 0.7) * 0.1 + Math.PI / 6;
    expect(0.02 * 2 * Math.PI * f * Math.cos(fase)).toBeCloseTo(-0.1253, 3);
    // 6. armónicos 375 y 525 Hz
    const f1 = (525 - 375) / 2;
    expect(375 / f1).toBe(5);
    expect(4e-3 * (2 * 1.5 * f1) ** 2).toBeCloseTo(202.5);
    // 7. suma de ondas
    const k = (2 * Math.PI) / 157;
    const y = (x: number, t: number) => 0.04 * Math.sin(k * x - 60 * k * t) + 0.04 * Math.sin(k * x + 60 * k * t);
    expect(y(1, 10)).toBeCloseTo(0.08 * Math.sin(k) * Math.cos(600 * k), 9);
    expect(y(1, 10) * 1000).toBeCloseTo(1.4, 1);
    // 8. un altavoz
    const beta = 10 * log(6.2e-5 / 1e-12);
    expect(beta).toBeCloseTo(77.9, 1);
    expect(4 * 10 ** ((beta - 58) / 20)).toBeCloseTo(39.7, 1);
    // 9. altavoces de 17 W
    const pmax = 1e-4 * 4 * Math.PI * 250 ** 2;
    expect(pmax).toBeCloseTo(78.5, 1);
    expect(Math.floor(pmax / 17)).toBe(4);
    expect(10 * log((4 * 17) / (4 * Math.PI * 25 * 1e-12))).toBeCloseTo(113.354, 2);
    // 10. dos fuentes
    expect(42 + 10 * log((0.5 / 0.25) ** 2 + (0.5 / 0.75) ** 2)).toBeCloseTo(48.5, 1);
    // 11. ambulancia y coche
    expect((340 - (630 * (340 - 20)) / 640) * 3.6).toBeCloseTo(90);
    // 12. el perro
    expect(300 - 330 / 6).toBe(245);
    expect(300 - 330 / 30).toBe(289);
    // 13. eco
    expect((440 * 345) / 335).toBeCloseTo(453.1, 1);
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
      const dudas = DUDAS_UNI_OYE7.find((d) => d.index === k);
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
