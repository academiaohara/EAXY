import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import C01 from "@/components/lesson/notebook/uni-egr/C01Recta";
import C02 from "@/components/lesson/notebook/uni-egr/C02Plano";
import C03 from "@/components/lesson/notebook/uni-egr/C03RectaEnPlano";
import C04 from "@/components/lesson/notebook/uni-egr/C04Cubierta";
import C05 from "@/components/lesson/notebook/uni-egr/C05Patio";
import C06 from "@/components/lesson/notebook/uni-egr/C06Carretera";
import { C01_DOUBTS, C02_DOUBTS, C03_DOUBTS, C04_DOUBTS, C05_DOUBTS, C06_DOUBTS } from "@/components/lesson/notebook/uni-egr/tema3-dudas";
import { C4, C5, D2, PL2, R1, T6, V6 } from "@/components/lesson/notebook/uni-egr/tema3";
import { abatido, cubierta, pieTalud, recta, retranqueo } from "@/components/lesson/notebook/uni-egr/acotado-geo";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-egr/AcotadoEjercicios";
import { C6, C7, C8, NIVELES10, T9, V9, corteArcos } from "@/components/lesson/notebook/ejercicios/uni-egr/AcotadoFiguras";
import { DUDAS_UNI_EGR3 } from "@/lib/tutor/dudas/uni-egr3";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["egr3-01", C01, C01_DOUBTS], ["egr3-02", C02, C02_DOUBTS], ["egr3-03", C03, C03_DOUBTS], ["egr3-04", C04, C04_DOUBTS], ["egr3-05", C05, C05_DOUBTS], ["egr3-06", C06, C06_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const nudo = (c: Parameters<typeof cubierta>[0], x: number, y: number) => cubierta(c).nodos.find((n) => Math.hypot(n.p[0] - x, n.p[1] - y) < 1e-6)?.z;

describe("University; Expresión Gráfica; Tema 3", () => {
  it("cada hoja se dibuja en todos sus pasos y tiene sus dudas", () => {
    for (const [id, Lesson, doubts] of LESSONS) {
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size, id).toBe(ids.length);
      for (let page = 0; page < doubts.length; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const h2 = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getAllByRole("button").some((b) => b.getAttribute("aria-label")?.startsWith(`Hoja ${page + 1}: ${h2}`)), `${id} ${h2}`).toBe(true);
        for (let k = 0; k < 7; k += 1) {
          expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity|katex-error/);
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  }, 120_000);

  it("las láminas solo se resuelven moviendo los puntos", () => {
    const solve = (id: string, Lesson: () => React.ReactNode, act: () => void) => {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("egr3-01", C01, () => press(/^Punto P/, "ArrowRight", 26));
    solve("egr3-02", C02, () => press(/^Punto D/, "ArrowRight", 20));
    solve("egr3-03", C03, () => press(/^Punto Q/, "ArrowRight", 6));
    solve("egr3-03", C03, () => press(/^Punto Q/, "ArrowLeft", 10));
    solve("egr3-04", C04, () => {
      press(/^Extremo izquierdo/, "ArrowRight", 3); press(/^Extremo izquierdo/, "ArrowUp", 3);
      press(/^Extremo derecho/, "ArrowLeft", 8); press(/^Extremo derecho/, "ArrowDown", 3);
    });
    solve("egr3-05", C05, () => press(/^Punto abatido/, "ArrowDown", 7));
    solve("egr3-06", C06, () => { press(/^Punto de desmonte/, "ArrowRight", 30); press(/^Punto de terraplén/, "ArrowLeft", 18); });
  }, 120_000);

  it("el motor acotado: recta, plano, cubiertas y taludes", () => {
    expect(R1.pendiente).toBeCloseTo(0.4);
    expect(R1.intervalo).toBeCloseTo(2.5);
    expect(PL2.pendiente).toBeCloseTo(0.25);
    expect(PL2.cota(D2)).toBeCloseTo(7);
    expect(nudo(C4, 6, 6)).toBeCloseTo(3);
    expect(nudo(C4, 15, 6)).toBeCloseTo(3);
    expect(nudo(C5, 3, 3)).toBeUndefined();
    expect(nudo(C5, 4, 4)).toBeCloseTo(4);
    expect(nudo(C5, 5, 3)).toBeCloseTo(3);
    expect(abatido(C5, 0).T([3, 3])[1]).toBeCloseTo(-Math.hypot(3, 3));
    for (const x of pieTalud(T6, V6, 1)) {
      expect(Math.abs(x.p[1]) - V6.ancho / 2).toBeCloseTo(retranqueo(V6, x.k));
      expect(x.p[0]).toBeCloseTo(T6.x[T6.cotas.indexOf(x.k)]! + T6.forma(x.p[1]));
    }
  });

  it("ejercicios: cuentas desde los datos", () => {
    const r = recta([0, 0], 12, [11.2, 8.4], 19);
    expect([r.d, r.pendiente, r.intervalo, r.cota([4, 3])].map((v) => +v.toFixed(2))).toEqual([14, 0.5, 2, 14.5]);
    expect(r.grados).toBeCloseTo(26.57, 2);
    expect(r.longitud).toBeCloseTo(15.65, 2);
    // plano por tres puntos
    expect(Math.hypot(40, 70)).toBeCloseTo(80.62, 2);
    expect(Math.hypot(40, 70) * 0.75).toBeCloseTo(60.47, 1);
    expect(20 + 0.3 * 50 + 0.4 * 40).toBeCloseTo(51);
    // camino y cota que falta
    expect([Math.sqrt(25 - 9), Math.hypot(15, 3)].map((v) => +v.toFixed(2))).toEqual([4, 15.3]);
    expect((Math.asin(5 / 10) * 180) / Math.PI).toBeCloseTo(30);
    expect(6 - 0.8 * 4).toBeCloseTo(2.8);
    // cubierta a cuatro aguas: cumbrera, limatesa y superficie
    expect(nudo(C6, 5, 5)).toBeCloseTo(3.75);
    expect(nudo(C6, 11, 5)).toBeCloseTo(3.75);
    expect(Math.hypot(5, 5, 3.75)).toBeCloseTo(8, 1);
    expect(16 * 10 * Math.hypot(1, 0.75)).toBeCloseTo(200);
    // medianera
    expect(nudo(C7, 0, 5)).toBeCloseTo(2.5);
    expect(nudo(C7, 11.5, 5)).toBeCloseTo(2.5);
    expect(Math.hypot(2.5, 5, 2.5)).toBeCloseTo(6.12, 2);
    // patio
    expect(nudo(C8, 3, 3)).toBeUndefined();
    expect(nudo(C8, 5.25, 3)).toBeCloseTo(3.75);
    expect(nudo(C8, 4, 4)).toBeCloseTo(5);
    expect(Math.hypot(3, 3.75)).toBeCloseTo(4.8, 2);
    expect(abatido(C8, 0).T([4, 4])[1]).toBeCloseTo(-6.4, 2);
    // carreteras
    [[425, 10], [430, 15], [415, 12.5], [410, 20]].forEach(([k, d]) => expect(V9.ancho / 2 + retranqueo(V9, k!)).toBeCloseTo(d!));
    expect(pieTalud(T9, V9, 1).find((x) => x.k === 425)!.p[0]).toBeCloseTo(54);
    expect(NIVELES10.map((n) => n.r)).toEqual([40 + 5 + 10, 40 + 5 + 5, 40 - 5 - 7.5, 40 - 5 - 15]);
    for (const n of NIVELES10) {
      const p = corteArcos(n.r, n.cx, n.R);
      expect(Math.hypot(p[0] - n.cx, p[1])).toBeCloseTo(n.R);
    }
  });

  it("ejercicios: trazos, láminas y una duda por paso", () => {
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_EGR3.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k]!;
      expect(Figure, e.title).toBeTruthy();
      for (let beat = 0; beat <= e.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
        cleanup();
      }
    });
  });
});
