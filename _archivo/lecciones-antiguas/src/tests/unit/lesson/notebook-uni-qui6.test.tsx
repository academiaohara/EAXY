import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import F01 from "@/components/lesson/notebook/uni-qui/F01Velocidad";
import F02 from "@/components/lesson/notebook/uni-qui/F02Ordenes";
import F03 from "@/components/lesson/notebook/uni-qui/F03Arrhenius";
import F04 from "@/components/lesson/notebook/uni-qui/F04Mecanismos";
import F05 from "@/components/lesson/notebook/uni-qui/F05Previo";
import { F01_DOUBTS, F02_DOUBTS, F03_DOUBTS, F04_DOUBTS, F05_DOUBTS } from "@/components/lesson/notebook/uni-qui/tema6-dudas";
import { checkR1, checkR3 } from "@/components/lesson/notebook/uni-qui/tema6";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-qui/CineticaEjercicios";
import { DUDAS_UNI_QUI6 } from "@/lib/tutor/dudas/uni-qui6";
import { TEMA_6 } from "@/content/university/tests/quimica/tema-6";
import { DUDAS_TEMA_6 } from "@/content/university/tests/quimica/tema-6-dudas";
import { OPCIONES_TEMA_6 } from "@/content/university/tests/quimica/tema-6-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["qca6-01", F01, F01_DOUBTS], ["qca6-02", F02, F02_DOUBTS], ["qca6-03", F03, F03_DOUBTS], ["qca6-04", F04, F04_DOUBTS], ["qca6-05", F05, F05_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Química; Tema 6", () => {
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
    solve("qca6-01", F01, () => { press(/^Factor de A: /, 1); press(/^Factor de B: /, 2); });
    solve("qca6-02", F02, () => { press(/^Experimento 1, columna 1/); press(/^Experimento 3, columna 1/); });
    solve("qca6-03", F03, () => { press(/^Cima: /, 2, "ArrowUp"); press(/^Productos: /, 3, "ArrowDown"); });
    solve("qca6-04", F04, () => press(/^Orden de NO₂: /, 3));
    solve("qca6-05", F05, () => { press(/^Orden de NO: /, 3); press(/^Orden de O₂: /, 2); });
    const factores = [1, 2, 3].flatMap((a) => [1, 2, 3].map((b) => [a, b] as const));
    expect(factores.filter(([a, b]) => checkR1(a, b).ok)).toEqual([[2, 3]]);
    expect(checkR3(180, 40).ok).toBe(true);
  }, 60_000);

  it("ejercicios: cuentas recalculadas", () => {
    const orden = (v: number, c: number) => Math.log(v) / Math.log(c);
    expect(0.06 / 3).toBeCloseTo(0.02);
    expect(2 ** 2 * 2).toBe(8);
    expect(orden(1e-4 / 2.5e-5, 2)).toBeCloseTo(2);
    expect(2.5e-5 / 0.03 ** 2).toBeCloseTo(0.0278, 4);
    expect(orden(2.2e-5 / 5.5e-6, 2)).toBeCloseTo(2);
    expect(orden(1.65e-5 / 5.5e-6, 3)).toBeCloseTo(1);
    expect(5.5e-6 / (0.1 ** 2 * 0.1)).toBeCloseTo(0.0055);
    const datos = [[0.006, 6.75], [0.005, 7.53], [0.004, 9.91], [0.003, 12.53], [0.002, 18.24]] as const;
    const v = datos.map(([, t]) => 0.00238 / (3 * t));
    expect(orden(v[0]! / v[4]!, 3)).toBeCloseTo(0.9, 1);
    expect(datos.reduce((sum, [c], k) => sum + v[k]! / c, 0) / 5).toBeCloseTo(0.0207, 4);
    expect(Math.exp((52900 / 8.314) * (1 / 300 - 1 / 310))).toBeCloseTo(1.98, 2);
    expect(Math.exp(125000 / (8.31 * 600)) / 1e10).toBeCloseTo(7.72, 1);
    expect(2 * 25.9 - 62.44).toBeCloseTo(-10.64);
    expect(orden(15 / 6.2, 2.9 / 1.2)).toBeCloseTo(1, 2);
    expect(orden(9.3 / 6.2, 5.9 / 2.6)).toBeCloseTo(0.5, 1);
    const k = 6.2e-6 / (1.2e-3 * Math.sqrt(2.6e-4));
    expect(k).toBeCloseTo(0.32, 2);
    expect(0.32 * 0.2 * Math.sqrt(0.03)).toBeCloseTo(0.0111, 4);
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
      const dudas = DUDAS_UNI_QUI6.find((d) => d.index === k);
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

  it("test: dudas y motivos de cada opción", () => {
    for (const q of TEMA_6) {
      expect(DUDAS_TEMA_6[q.id], q.id).toBeTruthy();
      expect(OPCIONES_TEMA_6[q.id]!.map((w) => w === null)).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
