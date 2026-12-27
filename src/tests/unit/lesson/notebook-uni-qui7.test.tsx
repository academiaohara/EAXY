import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import G01 from "@/components/lesson/notebook/uni-qui/G01Constante";
import G02 from "@/components/lesson/notebook/uni-qui/G02Cociente";
import G03 from "@/components/lesson/notebook/uni-qui/G03Tabla";
import G04 from "@/components/lesson/notebook/uni-qui/G04LeChatelier";
import G05 from "@/components/lesson/notebook/uni-qui/G05Gibbs";
import G06 from "@/components/lesson/notebook/uni-qui/G06Solido";
import { ladoQK } from "@/components/lesson/notebook/uni-qui/equilibrio";
import { G01_DOUBTS, G02_DOUBTS, G03_DOUBTS, G04_DOUBTS, G05_DOUBTS, G06_DOUBTS } from "@/components/lesson/notebook/uni-qui/tema7-dudas";
import { R2, R3, checkR2, checkR3 } from "@/components/lesson/notebook/uni-qui/tema7";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-qui/EquilibrioEjercicios";
import { DUDAS_UNI_QUI7 } from "@/lib/tutor/dudas/uni-qui7";
import { TEMA_7 } from "@/content/university/tests/quimica/tema-7";
import { DUDAS_TEMA_7 } from "@/content/university/tests/quimica/tema-7-dudas";
import { OPCIONES_TEMA_7 } from "@/content/university/tests/quimica/tema-7-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["qca7-01", G01, G01_DOUBTS], ["qca7-02", G02, G02_DOUBTS], ["qca7-03", G03, G03_DOUBTS],
  ["qca7-04", G04, G04_DOUBTS], ["qca7-05", G05, G05_DOUBTS], ["qca7-06", G06, G06_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const R = 0.082;
const raiz = (a: number, b: number, c: number) => (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a);

describe("University; Química; Tema 7", () => {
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
    solve("qca7-02", G02, () => {
      const boton = screen.getByRole("button", { name: "Quitar un mol de HI" });
      for (let k = 0; k < R2.inicial - R2.objetivo; k += 1) {
        fireEvent.click(boton);
      }
    });
    solve("qca7-03", G03, () => {
      press(/^Cambio de N₂:/, R3.objetivo[0]);
      press(/^Cambio de H₂:/, R3.objetivo[1]);
      press(/^Cambio de NH₃:/, R3.objetivo[2]);
    });
    expect([0, 1, 2, 3, 4, 5, 6, 7, 8].filter((n) => checkR2(n).ok)).toEqual([2]);
    expect(checkR3([1, 1, 2]).ok).toBe(false);
    expect([ladoQK(1, 2), ladoQK(3, 2), ladoQK(2, 2)]).toEqual(["derecha", "izquierda", "equilibrio"]);
  }, 60_000);

  it("ejercicios: las cuentas salen de los datos", () => {
    // Yoduro de hidrógeno
    const xHI = Math.sqrt(50) / (2 + Math.sqrt(50));
    expect(xHI).toBeCloseTo(0.78, 3);
    expect((1 - xHI) / 2).toBeCloseTo(0.11, 3);
    // Presiones con una presión conocida
    const agua = (3.51 * 2) / (R * 500);
    const x = agua - 0.16;
    const P = [0.2 - x, 0.1 - x, x].map((n) => (n * R * 500) / 2);
    expect(x).toBeCloseTo(0.0112, 4);
    expect(P[0]).toBeCloseTo(3.87, 2);
    expect(P[1]).toBeCloseTo(1.82, 2);
    expect(P[2]).toBeCloseTo(0.23, 2);
    expect((P[2]! * 3.51) / (P[0]! * P[1]!)).toBeCloseTo(0.115, 3);
    // Dímero
    const Kc = 0.32 / (R * 308);
    const y = raiz(4, -(0.08 + Kc), 0.0004);
    expect(Kc).toBeCloseTo(0.01267, 5);
    expect(y).toBeCloseTo(0.00574, 5);
    expect(0.02 - 2 * y).toBeCloseTo(0.0085, 4);
    // Intervalo
    expect((2.38 * 5) / (R * 500)).toBeCloseTo(0.29, 3);
    expect(0.024 ** 2 / (0.016 ** 2 * 0.018)).toBeCloseTo(125, 6);
    expect(0.984 ** 2 / (0.656 ** 2 * 0.738)).toBeCloseTo(3.05, 2);
    // Volumen a la mitad
    const K = 0.06 ** 2 / 0.77;
    const z = raiz(4, -(0.24 + K * 0.5), 0.0036 - K * 0.5 * 0.77);
    expect(K * R * 298).toBeCloseTo(0.114, 3);
    expect(z).toBeCloseTo(0.0087, 4);
    expect(0.06 - 2 * z).toBeCloseTo(0.043, 3);
    // Cloración
    const dG = -55.1 - (70.4 - 95.2);
    const dH = -165.7 - (-0.54 - 92.3);
    const K1 = Math.exp((-dG * 1000) / (8.314 * 298));
    expect(K1 / 1e5).toBeCloseTo(2.05, 2);
    expect((12.2 / (R * 298)) * -dH).toBeCloseTo(36.4, 1);
    expect(K1 * Math.exp((-dH * 1000 * (1 / 373 - 1 / 298)) / 8.314)).toBeCloseTo(554, -1);
    // NH4HS
    expect(0.33 ** 2 / (R * 298) ** 2).toBeCloseTo(1.82e-4, 6);
    expect(10 - ((0.33 * 5) / (R * 298)) * 51).toBeCloseTo(6.56, 2);
    // Bicarbonato
    const Kp = 6.63e-6 * Math.exp((-129100 / 8.314) * (1 / 398 - 1 / 298));
    const p = Math.sqrt(Kp);
    const n = (p * 2) / (R * 398);
    expect(Kp).toBeCloseTo(3.22, 2);
    expect(p).toBeCloseTo(1.79, 2);
    expect(2 * p).toBeCloseTo(3.59, 2);
    expect(2 * n * 84).toBeCloseTo(18.5, 1);
    expect(100 - 2 * n * 84 + n * 106).toBeCloseTo(93.2, 1);
    // Carbono
    expect(1.72 / (R * 1000)).toBeCloseTo(0.021, 4);
    expect(1 / 1.72).toBeCloseTo(0.581, 3);
    expect((R * 1000) / 1.72).toBeCloseTo(47.7, 1);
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
      const dudas = DUDAS_UNI_QUI7.find((d) => d.index === k);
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

  it("test: cada pregunta tiene dudas y un porqué por opción mala", () => {
    for (const q of TEMA_7) {
      expect(DUDAS_TEMA_7[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_7[q.id]!.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
