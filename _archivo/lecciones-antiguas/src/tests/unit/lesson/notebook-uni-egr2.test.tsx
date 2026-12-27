import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import B01 from "@/components/lesson/notebook/uni-egr/B01Giro";
import B02 from "@/components/lesson/notebook/uni-egr/B02Distancia";
import B03 from "@/components/lesson/notebook/uni-egr/B03CambioPlano";
import B04 from "@/components/lesson/notebook/uni-egr/B04Pendiente";
import B05 from "@/components/lesson/notebook/uni-egr/B05Abatir";
import B06 from "@/components/lesson/notebook/uni-egr/B06Plegado";
import B07 from "@/components/lesson/notebook/uni-egr/B07Elipse";
import B08 from "@/components/lesson/notebook/uni-egr/B08Desarrollos";
import * as dudasTema from "@/components/lesson/notebook/uni-egr/tema2-dudas";
import { abatir, angulo3, dist, dist3, girar, nueva, pla, trazasRecta, type V3 } from "@/components/lesson/notebook/uni-egr/diedrico-geo";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-egr/DiedricoEjercicios";
import { E } from "@/components/lesson/notebook/ejercicios/uni-egr/DiedricoFiguras";
import { DUDAS_UNI_EGR2 } from "@/lib/tutor/dudas/uni-egr2";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["egr2-01", B01, dudasTema.B01_DOUBTS], ["egr2-02", B02, dudasTema.B02_DOUBTS], ["egr2-03", B03, dudasTema.B03_DOUBTS], ["egr2-04", B04, dudasTema.B04_DOUBTS],
  ["egr2-05", B05, dudasTema.B05_DOUBTS], ["egr2-06", B06, dudasTema.B06_DOUBTS], ["egr2-07", B07, dudasTema.B07_DOUBTS], ["egr2-08", B08, dudasTema.B08_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times: number, key: string) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Expresión Gráfica; Tema 2", () => {
  it("la geometría: giro, abatimiento, cambio de plano y trazas", () => {
    expect(girar([20, 45, 0], [40, 30, 60], -1)).toEqual([15, 30, 0]);
    expect(abatir([34, 44, 42], [10, 20, 10], [90, 20, 10])).toEqual([34, -60]);
    expect(nueva([10, 40, 10], [19, -52], [0.8, 0.6], [0.6, -0.8])[0]).toBeCloseTo(25);
    expect(trazasRecta([0, 10, 10], [10, 20, 30]).h).toEqual([-5, 5, 0]);
  });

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

  it("los retos se resuelven llevando el punto a su sitio", () => {
    const retos: [number, [number, string][]][] = [
      [0, [[8, "ArrowRight"]]], [1, [[4, "ArrowRight"], [3, "ArrowUp"]]], [2, [[12, "ArrowRight"], [9, "ArrowUp"]]], [3, [[8, "ArrowRight"]]],
      [4, [[5, "ArrowDown"]]], [5, [[32, "ArrowRight"], [24, "ArrowUp"]]], [6, [[9, "ArrowRight"]]], [7, [[12, "ArrowRight"]]],
    ];
    for (const [k, teclas] of retos) {
      const [id, Lesson, doubts] = LESSONS[k]!;
      openAt(id, doubts.length - 1);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      for (const [n, key] of teclas) press(/^(Punto|Extremo)/, n, key);
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    }
  }, 60_000);

  it("las cuentas de los ejercicios salen de sus datos", () => {
    const { vientos: v, ramal: m, rampa, placa, codo, cara, pliegue, agujero, conducto, cono } = E;
    const incl = (a: V3, b: V3) => (Math.atan2(Math.abs(a[2] - b[2]), dist(pla(a), pla(b))) * 180) / Math.PI;
    expect([dist3(v.M, v.P), dist3(v.M, v.Q)]).toEqual([65, 75]);
    expect([incl(v.M, v.P), incl(v.M, v.Q)].map((x) => x.toFixed(1))).toEqual(["67.4", "53.1"]);
    expect(dist3(m.P, m.Q)).toBe(34);
    expect((m.P[0] - m.Q[0]) * (m.B[0] - m.A[0]) + (m.P[1] - m.Q[1]) * (m.B[1] - m.A[1])).toBe(0);
    expect(dist3(rampa.A, rampa.B)).toBe(50);
    expect(incl(rampa.A, rampa.B).toFixed(1)).toBe("36.9");
    expect(dist(pla(placa.B), pla(placa.F))).toBe(30);
    expect(incl(placa.B, placa.F).toFixed(1)).toBe("53.1");
    expect(angulo3(codo.B, codo.A, codo.C).toFixed(1)).toBe("85.4");
    expect(abatir(codo.B, codo.A, codo.H)).toEqual([34, -60]);
    expect(abatir(cara.C, cara.A, cara.B, -1)).toEqual([32, -90]);
    expect(dist3(cara.A, cara.C).toFixed(1)).toBe("41.8");
    expect(angulo3(cara.A, cara.B, cara.C).toFixed(1)).toBe("73.3");
    // Diedro: se quita a C y a D la componente a lo largo de la arista.
    const pie3 = (p: V3): V3 => {
      const d = [pliegue.B[0] - pliegue.A[0], pliegue.B[1] - pliegue.A[1]];
      const t = ((p[0] - pliegue.A[0]) * d[0]! + (p[1] - pliegue.A[1]) * d[1]!) / (d[0]! ** 2 + d[1]! ** 2);
      return [p[0] - t * d[0]!, p[1] - t * d[1]!, p[2]];
    };
    expect(angulo3(pliegue.A, pie3(pliegue.C), pie3(pliegue.D))).toBeCloseTo(104.25, 2);
    expect(agujero.d * Math.cos((agujero.alfa * Math.PI) / 180)).toBeCloseTo(14);
    const perimetro = 2 * (conducto.alto + conducto.fondo);
    expect([perimetro, (perimetro * (conducto.abajo + conducto.arriba)) / 2]).toEqual([120, 7680]);
    const g = (cono.tronco * cono.D) / (cono.D - cono.d);
    expect([g, (360 * cono.D) / 2 / g, g - cono.tronco]).toEqual([72, 90, 48]);
    expect(72 * Math.SQRT2).toBeCloseTo(101.8, 1);
  });

  it("ejercicios: trazos, láminas y una duda por paso", () => {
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
      const dudas = DUDAS_UNI_EGR2.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      e.steps.forEach((p) => expect(p.say, `${e.title}: ${p.say}`).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu));
      const Figure = FIGURES[k]!;
      for (let beat = 0; beat <= e.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
        cleanup();
      }
    });
  });
});
