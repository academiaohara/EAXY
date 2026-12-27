import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A01 from "@/components/lesson/notebook/uni-est/A01Variables";
import A02 from "@/components/lesson/notebook/uni-est/A02Tabla";
import A03 from "@/components/lesson/notebook/uni-est/A03Centro";
import A04 from "@/components/lesson/notebook/uni-est/A04Cuartiles";
import A05 from "@/components/lesson/notebook/uni-est/A05Dispersion";
import A06 from "@/components/lesson/notebook/uni-est/A06Caja";
import { cuantil, resumenCaja, vallas } from "@/components/lesson/notebook/uni-est/caja";
import { A01_DOUBTS, A02_DOUBTS, A03_DOUBTS, A04_DOUBTS, A05_DOUBTS, A06_DOUBTS } from "@/components/lesson/notebook/uni-est/tema1-dudas";
import { R3, R6, checkR1, checkR3, checkR6, cuasivarianza, media, mediana } from "@/components/lesson/notebook/uni-est/tema1";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-est/DescriptivaEjercicios";
import { DUDAS_UNI_EST1 } from "@/lib/tutor/dudas/uni-est1";
import { TEMA_1 } from "@/content/university/tests/estadistica/tema-1";
import { DUDAS_TEMA_1 } from "@/content/university/tests/estadistica/tema-1-dudas";
import { OPCIONES_TEMA_1 } from "@/content/university/tests/estadistica/tema-1-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["est1-01", A01, A01_DOUBTS], ["est1-02", A02, A02_DOUBTS], ["est1-03", A03, A03_DOUBTS], ["est1-04", A04, A04_DOUBTS], ["est1-05", A05, A05_DOUBTS], ["est1-06", A06, A06_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Estadística; Tema 1", () => {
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
    solve("est1-01", A01, () => {
      press(/^Peso de una pieza/, 4);
      press(/^Color de un coche/, 1);
      press(/^Averías en un mes/, 3);
      press(/^Calificación/, 2);
    });
    solve("est1-03", A03, () => press(/^Quinto dato: /, 10, "ArrowRight"));
    solve("est1-06", A06, () => {
      press(/^Bigote superior: /, 5, "ArrowUp");
      press(/^Bigote inferior: /, 1, "ArrowDown");
    });
    expect(checkR1(["continua", "nominal", "discreta", "nominal"]).ok).toBe(false);
    expect(Array.from({ length: R3.max + 1 }, (_, x) => x).filter((x) => checkR3(x).ok)).toEqual([R3.objetivo]);
    expect(media([...R3.fijos, R3.objetivo])).toBe(R3.media);
    expect(mediana([...R3.fijos, R3.objetivo])).toBe(4);
    const caja = resumenCaja(R6.datos);
    expect([caja.q1, caja.me, caja.q3, caja.lo, caja.hi, caja.atipicos]).toEqual([R6.q1, R6.me, R6.q3, R6.lo, R6.hi, [1, 21]]);
    expect(checkR6(2, 18).ok).toBe(false);
    expect(cuantil([1, 2, 3, 4], 0.25)).toBeCloseTo(1.75);
  }, 60_000);

  it("las cuentas de los ejercicios salen de los datos", () => {
    const uno = [304, 305, 305, 304, 304, 309];
    const dos = [300, 297, 306, 305, 301, 303];
    expect([media(uno), media(dos)].map((x) => x.toFixed(4))).toEqual(["305.1667", "302.0000"]);
    expect([cuasivarianza(uno), cuasivarianza(dos)].map((x) => x.toFixed(4))).toEqual(["3.7667", "11.2000"]);
    expect([uno, dos].map((d) => ((Math.sqrt(cuasivarianza(d)) / media(d)) * 100).toFixed(2))).toEqual(["0.64", "1.11"]);
    expect((0.991454 ** 2).toFixed(4)).toBe("0.9830");
    expect((743.9483 - 742.5071).toFixed(4)).toBe("1.4412");
    const fallos = [34, 42, 27, 33].flatMap((veces, x) => Array<number>(veces).fill(x));
    expect(fallos).toHaveLength(136);
    expect(media(fallos).toFixed(4)).toBe("1.4338");
    expect(mediana(fallos)).toBe(1);
    expect(cuasivarianza(fallos).toFixed(4)).toBe("1.2400");
    expect(((Math.sqrt(cuasivarianza(fallos)) / media(fallos)) * 100).toFixed(2)).toBe("77.66");
    expect(((2.581989 / 6) * 100).toFixed(2)).toBe("43.03");
    expect([34, 42, 27, 33].map((v) => (v / 136).toFixed(4))).toEqual(["0.2500", "0.3088", "0.1985", "0.2426"]);
    expect([34, 76, 103, 136].map((v) => (v / 136).toFixed(4))).toEqual(["0.2500", "0.5588", "0.7574", "1.0000"]);
    expect(0.24 * 1150).toBeCloseTo(276);
    expect(vallas(77.5385, 95.25625)[0].toFixed(4)).toBe("50.9619");
    expect(vallas(78.68125, 96.381).map((x) => x.toFixed(4))).toEqual(["52.1316", "122.9306"]);
    expect([(3.41 / 3.86) * 100, (0.92 / 3) * 100].map((x) => x.toFixed(2))).toEqual(["88.34", "30.67"]);
    const puestos = [[2, 4], [4, 3], [5, 2], [6, 1], [7, 3], [8, 2], [9, 3], [10, 2], [13, 1], [19, 1]].flatMap(([p, veces]) => Array<number>(veces!).fill(p!));
    expect([puestos.length, mediana(puestos)]).toEqual([22, 7]);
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
      const dudas = DUDAS_UNI_EST1.find((d) => d.index === k);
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

  it("test: cada pregunta tiene dudas y explica las opciones malas", () => {
    expect(TEMA_1.length).toBeGreaterThanOrEqual(12);
    for (const q of TEMA_1) {
      expect(DUDAS_TEMA_1[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_1[q.id]!.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
