import * as EXTRA from "@/components/lesson/notebook/uni-oye/tema3-dudas";
import C06 from "@/components/lesson/notebook/uni-oye/C06Transitorio";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import C01 from "@/components/lesson/notebook/uni-oye/C01Resistencia";
import C02 from "@/components/lesson/notebook/uni-oye/C02Potencia";
import C03 from "@/components/lesson/notebook/uni-oye/C03Mallas";
import C04 from "@/components/lesson/notebook/uni-oye/C04Diferencia";
import C05 from "@/components/lesson/notebook/uni-oye/C05Condensador";
import { C01_DOUBTS, C02_DOUBTS, C03_DOUBTS, C04_DOUBTS, C05_DOUBTS } from "@/components/lesson/notebook/uni-oye/tema3-dudas";
import { checkR2, checkR3, checkR4, checkR5, type Marcas, type Saltos, type Sentidos } from "@/components/lesson/notebook/uni-oye/tema3";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-oye/CircuitosEjercicios";
import { DUDAS_UNI_OYE3 } from "@/lib/tutor/dudas/uni-oye3";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["oye3-01", C01, C01_DOUBTS], ["oye3-02", C02, C02_DOUBTS], ["oye3-03", C03, C03_DOUBTS], ["oye3-04", C04, C04_DOUBTS], ["oye3-05", C05, C05_DOUBTS], ["oye3-06", C06, EXTRA.C06_DOUBTS]
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp) => fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
const click = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const par = (a: number, b: number) => (a * b) / (a + b);

describe("University; Ondas y Electromagnetismo; Tema 3", () => {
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

  it("los retos solo se resuelven manipulando el dibujo y tienen solución única", () => {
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
    solve("oye3-06", C06, () => { for (let k = 0; k < 3; k += 1) press(/^Subir R/); });
    solve("oye3-02", C02, () => click(/^Unión de R1 con la pareja/));
    solve("oye3-03", C03, () => { click(/^Girar la pila de 6 V/); click(/^Girar la pila de 3 V/); });
    solve("oye3-04", C04, () => click(/^Salto en R1/));
    solve("oye3-05", C05, () => { press(/^Resistencia R1:/); press(/^Resistencia R2:/); press(/^Resistencia R4:/); });
    const uniones = ["serie", "paralelo"] as const;
    expect(uniones.flatMap((pareja) => uniones.map((resto) => checkR2({ pareja, resto }).ok)).filter(Boolean)).toHaveLength(1);
    const signos = [1, -1];
    expect(signos.flatMap((a) => signos.flatMap((b) => signos.map((c) => checkR3([a, b, c] as Sentidos).ok))).filter(Boolean)).toHaveLength(1);
    const saltos = ["sube", "baja"] as const;
    expect(saltos.flatMap((a) => saltos.flatMap((b) => saltos.map((c) => checkR4([a, b, c] as Saltos).ok))).filter(Boolean)).toHaveLength(1);
    const bin = [false, true];
    expect(bin.flatMap((a) => bin.flatMap((b) => bin.flatMap((c) => bin.map((d) => checkR5([a, b, c, d] as Marcas).ok)))).filter(Boolean)).toHaveLength(1);
  }, 60_000);

  it("las cuentas de cada ejercicio salen de sus datos (con ε = R = C = 1)", () => {
    // 0: condensador de 1 µF
    const i0 = (25 - 15) / (par(10, 4 + 6) + 15);
    expect(15 + 15 * i0).toBeCloseTo(22.5);
    expect(25 - par(10, 10) * i0).toBeCloseTo(22.5);
    // 1: tres ramas
    const i1 = 2 / (0.5 + 1);
    expect(i1 * 1 + 1).toBeCloseTo(7 / 3);
    // 2: serie de C y 2C
    const v2 = 1 + 2 * ((2 - 1) / 4);
    expect(v2).toBeCloseTo(1.5);
    expect(par(1, 2) * v2).toBeCloseTo(1);
    // 3: dieléctrico
    const v3 = 1 + 2 * ((2 + 1 - 1) / 4);
    const q3 = par(1, 2) * v3;
    expect([v3, q3 / 3, q3 / 2]).toEqual([2, expect.closeTo(4 / 9), expect.closeTo(2 / 3)]);
    // 4: al cerrar y mucho después
    expect(100 / (75 + par(50, 25) + 15)).toBeCloseTo(0.9375);
    expect(100 / (25 + 75 + 50 + 15)).toBeCloseTo(20 / 33);
    // 5: dos líneas (I1 = 0,7; V = 5; VB = 0)
    expect(5 - 0.7 + 1 - (1.4 + 1)).toBeCloseTo(5 - 3 * 0.7);
    // 6: V_A − V_B
    const vM = -1 + (1 + 1 - 1) / 2;
    expect(-(vM - 1)).toBeCloseTo(1.5);
    // 7: rombo
    const ia = 1e-3 / 10e-6 / 10;
    const vLD = 5 * 35;
    expect(vLD / ia - 10).toBeCloseTo(7.5);
    expect((295 - vLD) / (ia + 5)).toBeCloseTo(8);
    // 8: dos pilas
    const rd = 1 + par(2, 2);
    const v8 = (1 / 2 + 1 / rd) / (1 / 2 + 1 / rd + 1);
    expect([v8, (1 - v8) / 2, (1 - v8) / rd]).toEqual([0.5, 0.25, 0.25]);
    // 9: paralelo a serie
    const V = 12 * 20;
    expect((V / (V / 2 + V / 4 + V / 6)) * 11).toBeCloseTo(12);
    // 10: interruptores
    const itotal = 1.5 / (100 + par(300, 600));
    expect((itotal * 600) / 900).toBeCloseTo(1.5 / 450);
    // 11: alambres
    const S = Math.PI * 1e-6;
    const J = 10 / (1e-6 / S + 2e-6 / S) / S;
    expect(J / 1e6).toBeCloseTo(3.333, 2);
    expect(2e-6 * J).toBeCloseTo(6.667, 2);
    expect(10 / 1e-6).toBeCloseTo(1e7, -1);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    expect(new Set(EXERCISES.map((e) => e.lesson))).toEqual(new Set([1, 2, 3, 4, 5, 6, 7]));
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_OYE3.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k];
      if (e.lesson !== 7) expect(Figure, e.title).toBeTruthy();
      if (Figure) for (let beat = 0; beat <= e.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
        cleanup();
      }
    });
  }, 60_000);
});
