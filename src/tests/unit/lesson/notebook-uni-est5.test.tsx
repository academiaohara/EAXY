import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E01 from "@/components/lesson/notebook/uni-est/E01Hipotesis";
import E02 from "@/components/lesson/notebook/uni-est/E02Normalidad";
import E03 from "@/components/lesson/notebook/uni-est/E03UnaMedia";
import E04 from "@/components/lesson/notebook/uni-est/E04AMano";
import E05 from "@/components/lesson/notebook/uni-est/E05Proporciones";
import E06 from "@/components/lesson/notebook/uni-est/E06Varianzas";
import E07 from "@/components/lesson/notebook/uni-est/E07DosPromedios";
import E08 from "@/components/lesson/notebook/uni-est/E08Eleccion";
import * as D from "@/components/lesson/notebook/uni-est/tema5-dudas";
import { CRITICO, ENCARGOS, META, checkR1, checkR4, checkR7, checkR8, recorrer } from "@/components/lesson/notebook/uni-est/tema5";
import { normal, tStudent } from "@/components/lesson/notebook/uni-est/distribuciones";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-est/ContrastesEjercicios";
import { DUDAS_UNI_EST5 } from "@/lib/tutor/dudas/uni-est5";
import { TEMA_5 } from "@/content/university/tests/estadistica/tema-5";
import { DUDAS_TEMA_5 } from "@/content/university/tests/estadistica/tema-5-dudas";
import { OPCIONES_TEMA_5 } from "@/content/university/tests/estadistica/tema-5-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["est5-01", E01, D.E01_DOUBTS], ["est5-02", E02, D.E02_DOUBTS], ["est5-03", E03, D.E03_DOUBTS], ["est5-04", E04, D.E04_DOUBTS],
  ["est5-05", E05, D.E05_DOUBTS], ["est5-06", E06, D.E06_DOUBTS], ["est5-07", E07, D.E07_DOUBTS], ["est5-08", E08, D.E08_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Estadística; Tema 5", () => {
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
    solve("est5-01", 4, E01, () => { press(/^H0: /); press(/^H1: /); press(/^Decisión: /); });
    solve("est5-04", 4, E04, () => { press(/^Cola izquierda/); press(/^Límite: /, 45, "ArrowLeft"); });
    solve("est5-07", 4, E07, () => ENCARGOS.forEach((e) => press(new RegExp(`^${e.t}: `), e.c === "independientes" ? 1 : 2)));
    solve("est5-08", 4, E08, () => META.forEach((o, k) => press(new RegExp(`^Paso ${k + 1}: ${o}`))));
    expect(CRITICO).toBeCloseTo(-1.7247, 4);
    expect(checkR1("μ ≥ 4", "μ < 4", "no rechazo H_0").ok).toBe(false);
    expect(checkR4("derecha", -CRITICO).ok).toBe(false);
    expect(checkR7(ENCARGOS.map(() => "independientes")).ok).toBe(false);
    expect(checkR8(["dos promedios", "relacionadas", "no"]).ok).toBe(false);
    expect(recorrer(["una media", "no"]).hoja?.nombre).toBe("Wilcoxon de una muestra");
  }, 60_000);

  it("cuentas de los ejercicios recalculadas desde los datos", () => {
    // Tiempos en la región B (con los datos redondeados) y Shapiro
    expect((3 - 4) / (0.92 / Math.sqrt(50))).toBeCloseTo(-7.69, 1);
    // Gasto de la temporada
    expect((400 - 435) / (110 / Math.sqrt(121))).toBeCloseTo(-3.5);
    expect(tStudent(120).inv(0.95)).toBeCloseTo(1.6577, 3);
    // Platos
    const x = [224.37, 235.46, 221.12, 198.47, 216.45];
    const media = x.reduce((a, b) => a + b, 0) / x.length;
    const sc = x.reduce((a, b) => a + (b - media) ** 2, 0);
    const S = Math.sqrt(sc / 4);
    expect(media).toBeCloseTo(219.174, 3);
    expect(sc).toBeCloseTo(732.095, 2);
    expect(S).toBeCloseTo(13.5286, 3);
    expect((media - 208) / (S / Math.sqrt(5))).toBeCloseTo(1.8469, 3);
    expect(tStudent(4).inv(0.9)).toBeCloseTo(1.5332, 3);
    // Cadena
    expect(497 / 700).toBeCloseTo(0.71);
    expect((0.71 - 0.75) / Math.sqrt((0.75 * 0.25) / 700)).toBeCloseTo(-2.44, 2);
    expect(normal().inv(0.93)).toBeCloseTo(1.4758, 3);
    // Piloto en dos circuitos: Wilcoxon pareado con empates y corrección de continuidad
    const A = [304, 305, 305, 304, 304, 309];
    const B = [278, 279, 278, 284, 278, 280];
    const d = A.map((a, k) => a - B[k]!);
    expect(d).toEqual([26, 26, 27, 20, 26, 29]);
    const rango = (v: number) => d.filter((y) => y < v).length + (d.filter((y) => y === v).length + 1) / 2;
    const V = d.reduce((t, v) => t + (v > 0 ? rango(v) : 0), 0);
    const empates = [...new Set(d)].reduce((t, v) => { const m = d.filter((y) => y === v).length; return t + m ** 3 - m; }, 0);
    const z = (V - (6 * 7) / 4 - 0.5) / Math.sqrt((6 * 7 * 13) / 24 - empates / 48);
    expect(2 * (1 - normal().F(z))).toBeCloseTo(0.034, 3);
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
      const dudas = DUDAS_UNI_EST5.find((d) => d.index === k);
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

  it("test: dudas y motivos de cada pregunta", () => {
    expect(TEMA_5.length).toBeGreaterThanOrEqual(12);
    for (const q of TEMA_5) {
      expect(DUDAS_TEMA_5[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_5[q.id]?.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
