import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import B01 from "@/components/lesson/notebook/uni-est/B01Sucesos";
import B02 from "@/components/lesson/notebook/uni-est/B02Condicionada";
import B03 from "@/components/lesson/notebook/uni-est/B03Independencia";
import B04 from "@/components/lesson/notebook/uni-est/B04Bayes";
import { B01_DOUBTS, B02_DOUBTS, B03_DOUBTS, B04_DOUBTS } from "@/components/lesson/notebook/uni-est/tema2-dudas";
import { checkR1, checkR2, checkR4 } from "@/components/lesson/notebook/uni-est/tema2";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-est/ProbabilidadEjercicios";
import { DUDAS_UNI_EST2 } from "@/lib/tutor/dudas/uni-est2";
import { TEMA_2 } from "@/content/university/tests/estadistica/tema-2";
import { DUDAS_TEMA_2 } from "@/content/university/tests/estadistica/tema-2-dudas";
import { OPCIONES_TEMA_2 } from "@/content/university/tests/estadistica/tema-2-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["est2-01", B01, B01_DOUBTS], ["est2-02", B02, B02_DOUBTS], ["est2-03", B03, B03_DOUBTS], ["est2-04", B04, B04_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const near = (a: number, b: number) => expect(Math.abs(a - b), `${a} ${b}`).toBeLessThan(5e-5);

describe("University; Estadística; Tema 2", () => {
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
    solve("est2-01", B01, () => { press(/^Zona solo el primero/); press(/^Zona solo el segundo/); });
    solve("est2-02", B02, () => { press(/^Casilla Mañana; Correcta/); press(/^Casilla Total; Correcta/); });
    solve("est2-04", B04, () => {
      press(/^Camino M₂; Bien/);
      press(/^Elegir el denominador/);
      press(/^Camino M₁; Bien/);
      press(/^Camino M₂; Bien/);
    });
    expect(checkR1(["a", "ab", "b"]).ok).toBe(false);
    expect(checkR2("1-1", "2-2").ok).toBe(false);
    expect(checkR4(["1-1"], ["0-0", "1-0"]).ok).toBe(false);
  }, 60_000);

  it("las cuentas salen de los datos", () => {
    near(0.6 + 0.5 - 0.3, 0.8); near(1 - 0.8, 0.2); near(0.8 - 0.3, 0.5);
    // cámaras: contraejemplo de P(F) > P(C1)
    expect(1 - (1 - 0.9 * 0.1) * 0.9 * 0.9).toBeLessThan(0.9);
    near(2 / 6 / (3 / 6), 2 / 3);
    near(0.44 * 0.45, 0.198); near(0.44 - 0.198, 0.242); near((0.56 - 0.14) / 0.56, 0.75);
    near(0.1 * 0.1 * 0.05, 0.0005);
    expect(0.9 * 20000 + 0.0995 * 21000 + 0.0005 * 120000).toBeCloseTo(20149.5, 6);
    near(0.3 + 0.2 - 0.44, 0.3 * 0.2);
    near(1 - 0.1 * 0.2 * 0.3, 0.994); near(0.9 * 0.2 * 0.3 + 0.1 * 0.8 * 0.3 + 0.1 * 0.2 * 0.7, 0.092);
    near(0.5 + 0.5 * 0.5, 0.75);
    const a = Math.exp(-12 / 10);
    const b = Math.exp(-((12 / 8) ** 4));
    expect(a).toBeCloseTo(0.3012, 4);
    expect(b / Math.exp(-((4 / 8) ** 4))).toBeCloseTo(0.0067, 4);
    expect(1 - (1 - a) * (1 - b)).toBeCloseTo(0.3056, 4);
    expect((1 - a) * (1 - b)).toBeCloseTo(0.6944, 4);
    const f = 0.2 * 0.3 + 0.45 * 0.4 + 0.35 * 0.6;
    near(f, 0.45); near((0.45 * 0.4) / f, 0.4);
    expect(0.45 / (0.45 + 0.1)).toBeCloseTo(0.8182, 4);
    near(0.02 * 0.95 + 0.98 * 0.04, 0.0582);
    expect((0.02 * 0.95) / 0.0582).toBeCloseTo(0.3265, 4);
    // lecciones y test
    expect(0.015 / (0.014 + 0.015)).toBeCloseTo(0.5172, 4);
    near(0.75 * 0.6 + 0.25 * 0.4, 0.55);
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
      const dudas = DUDAS_UNI_EST2.find((d) => d.index === k);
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

  it("test: dudas y opciones de cada pregunta", () => {
    for (const q of TEMA_2) {
      expect(DUDAS_TEMA_2[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_2[q.id]!.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
