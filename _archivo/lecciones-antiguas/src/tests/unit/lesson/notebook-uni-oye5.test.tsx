import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import E01 from "@/components/lesson/notebook/uni-oye/E01Hilo";
import E02 from "@/components/lesson/notebook/uni-oye/E02Varios";
import E03 from "@/components/lesson/notebook/uni-oye/E03Arcos";
import E04 from "@/components/lesson/notebook/uni-oye/E04Ampere";
import E05 from "@/components/lesson/notebook/uni-oye/E05Solenoide";
import E06 from "@/components/lesson/notebook/uni-oye/E06Fuerza";
import { E01_DOUBTS, E02_DOUBTS, E03_DOUBTS, E04_DOUBTS, E05_DOUBTS, E06_DOUBTS } from "@/components/lesson/notebook/uni-oye/tema5-dudas";
import { R2, R4, R5, campoCoaxial, campoToroide, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6 } from "@/components/lesson/notebook/uni-oye/tema5";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-oye/FuentesEjercicios";
import { DUDAS_UNI_OYE5 } from "@/lib/tutor/dudas/uni-oye5";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["oye5-01", E01, E01_DOUBTS], ["oye5-02", E02, E02_DOUBTS], ["oye5-03", E03, E03_DOUBTS],
  ["oye5-04", E04, E04_DOUBTS], ["oye5-05", E05, E05_DOUBTS], ["oye5-06", E06, E06_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

/** Campo en el plano (en unidades de μ0/2π) de un hilo perpendicular con corriente i (+ sale) en (x, y). */
const hilo = (i: number, x: number, y: number, px = 0, py = 0): [number, number] => {
  const dx = px - x;
  const dy = py - y;
  const d2 = dx * dx + dy * dy;
  return [(-i * dy) / d2, (i * dx) / d2];
};
const suma = (...v: [number, number][]) => v.reduce((a, b) => [a[0] + b[0], a[1] + b[1]] as [number, number], [0, 0]);

describe("University; Ondas y Electromagnetismo; Tema 5", () => {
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
    solve("oye5-01", E01, () => { press(/^Punto P: /, 2, "ArrowLeft"); press(/^Punto P: /, 1, "ArrowDown"); });
    solve("oye5-02", E02, () => { press(/^Sentido del hilo 2: /); press(/^Hilo 2: /, 2, "ArrowRight"); });
    solve("oye5-03", E03, () => { press(/^Arco pequeño: /); press(/^Radio grande: /, 1, "ArrowLeft"); });
    solve("oye5-04", E04, () => {
      // la flecha derecha empuja el punto de la diagonal hacia fuera
      for (let k = 0; k < 12 && !screen.queryByRole("button", { name: /radio 2$/ }); k += 1) press(/^Curva de Ampère: /, 1, "ArrowRight");
    });
    solve("oye5-05", E05, () => {
      for (let k = 0; k < 12 && !screen.queryByRole("button", { name: /r = 3$/ }); k += 1) press(/^Punto P: /, 1, "ArrowRight");
    });
    solve("oye5-06", E06, () => press(/^Dirección: arriba a la izquierda$/));

    const rejilla = [-3, -2, -1, 0, 1, 2, 3].flatMap((x) => [-2, -1, 0, 1, 2].map((y) => [x, y] as const));
    expect(rejilla.filter(([x, y]) => checkR1(x, y).ok)).toEqual([[-2, 0]]);
    const dos = [1, 2, 3, 4, 5].flatMap((x) => (["saliente", "entrante"] as const).map((s) => [x, s] as const));
    expect(dos.filter(([x, s]) => checkR2(x, s).ok)).toEqual([[R2.solucion.x, R2.solucion.sentido]]);
    expect([2, 3, 4].flatMap((k) => (["mismo", "opuesto"] as const).filter((l) => checkR3(k, l).ok).map((l) => `${k} ${l}`))).toEqual(["2 mismo"]);
    const radios = Array.from({ length: 16 }, (_, k) => R4.min + k * R4.paso);
    expect(radios.filter((x) => checkR4(x).ok)).toEqual([2]);
    expect(radios.filter((x) => x >= 1 && Math.abs(campoCoaxial(x) - campoCoaxial(1) / 2) < 1e-9)).toEqual([2]);
    const tor = Array.from({ length: 10 }, (_, k) => R5.min + k * R5.paso);
    expect(tor.filter((x) => checkR5(x).ok)).toEqual(tor.filter((x) => Math.abs(campoToroide(x) - (2 / 3) * campoToroide(2)) < 1e-9));
    expect([0, 1, 2, 3, 4, 5, 6, 7].filter((k) => checkR6(k).ok)).toEqual([3]);
    const f = suma([-1, 0], [0, 1]); // atracción del 1 y repulsión del 3
    expect((Math.atan2(f[1], f[0]) * 180) / Math.PI).toBeCloseTo(135);
  }, 60_000);

  it("ejercicios: cuentas recalculadas desde los datos", () => {
    const mu = 4 * Math.PI * 1e-7;
    // 1: campo en unidades de μ0/π
    const b1 = suma(hilo(-4, 0, 0.4), hilo(-5, 0.3, 0.4));
    expect(b1[0] / 2).toBeCloseTo(-9);
    expect(b1[1] / 2).toBeCloseTo(3);
    // 2: cuadrado de lado 1, I = 1
    const b2 = suma(hilo(1, -0.5, 0.5), hilo(1, -0.5, -0.5), hilo(-1, 0.5, -0.5), hilo(-1, 0.5, 0.5));
    expect(b2[0]).toBeCloseTo(0);
    expect((b2[1] * mu) / (2 * Math.PI)).toBeCloseTo((2 * mu) / Math.PI, 12);
    // 3: J × r / d² para cada hilo
    const cruz = (a: number[], b: number[]) => [a[1]! * b[2]! - a[2]! * b[1]!, a[2]! * b[0]! - a[0]! * b[2]!, a[0]! * b[1]! - a[1]! * b[0]!];
    const h1 = cruz([0, 5, 0], [-4, 0, -3]).map((v) => (v * 2e-7) / 25);
    const h2 = cruz([0, 0, -2], [-1, -2, 0]).map((v) => (v * 2e-7) / 5);
    const B = h1.map((v, k) => v + h2[k]!);
    [-2.8e-7, 0.8e-7, 1.6e-7].forEach((v, k) => expect(B[k]).toBeCloseTo(v, 12));
    const a = cruz([3, 0, 0], B).map((v) => (-1.6e-19 * v) / 9.1e-31);
    expect(a[1]! / 1e4).toBeCloseTo(8.44, 2);
    expect(a[2]! / 1e4).toBeCloseTo(-4.22, 2);
    // 4: suma numérica de Biot y Savart en el arco
    const N = 1000;
    let arco = 0;
    for (let k = 0; k < N; k += 1) arco += (mu / (4 * Math.PI)) * (Math.PI / 4 / N);
    expect(arco).toBeCloseTo(mu / 16, 12);
    // 5 y 6
    expect(((mu * 10) / 4) * (1 / 0.4 - 1 / 0.8)).toBeCloseTo(3.93e-6, 8);
    const arcoB = (theta: number, R: number) => theta / (4 * Math.PI * R);
    expect(arcoB(Math.PI / 2, 2) + arcoB((3 * Math.PI) / 2, 1)).toBeCloseTo(7 / 16);
    // 7: R = 1, I = 1, en unidades de μ0/2π
    expect(1 / 1.5 / 2).toBeCloseTo(1 / 3); // μ0 I/(3π R)
    for (const x of [2.2, 2.8]) expect((1 - (x * x - 4) / 5) / x).toBeCloseTo((9 - x * x) / (5 * x));
    // 8
    const bt = hilo(4, 0.06, 0, 0.06, 0.05);
    const bh = hilo(4, 0, 0, 0.06, 0.05);
    expect((bt[0] + bh[0]) / 2).toBeCloseTo((-10 * 344) / 61);
    expect((bt[1] + bh[1]) / 2).toBeCloseTo((10 * 120) / 61);
    // 9
    const N9 = (3.8e-3 * 1.2) / (mu * 1.0);
    expect(Math.abs(N9 - 3630)).toBeLessThan(5);
    expect(N9 * 2 * Math.PI * 0.025).toBeCloseTo(570);
    // 10: flujo integrado con a = 1, b = 3, c = 1, N = I = 1
    let phi = 0;
    for (let k = 0; k < 4000; k += 1) phi += (mu / (2 * Math.PI * (1 + (k + 0.5) / 2000))) * (1 / 2000);
    expect(phi).toBeCloseTo((mu / (2 * Math.PI)) * Math.log(3), 12);
    // 11
    const alto = (0.1 * Math.sqrt(3)) / 2;
    const bt3 = suma(hilo(-15, -0.05, 0, 0, alto), hilo(-15, 0.05, 0, 0, alto)).map((v) => (v * mu) / (2 * Math.PI));
    expect(bt3[0]).toBeCloseTo(5.196e-5, 8);
    expect(bt3[1]).toBeCloseTo(0);
    expect(15 * bt3[0]!).toBeCloseTo(7.79e-4, 6); // k × i = j: hacia arriba
    // 12: R = 1, I1 = 2, I2 = 3 en unidades de μ0
    const zCable = cruz([0, 3, 0], [-1.5, 0, 0])[2]! / (1.5 * 1.5); // 3 A hacia +y; en O, a 1,5
    expect(2 / 2 + zCable / (2 * Math.PI)).toBeCloseTo(2 / 2 + 3 / (3 * Math.PI));
    const flujo = (t: number) => Math.PI * 0.01 * (1 + Math.exp(-t / 2) / (3 * Math.PI));
    expect(-(flujo(1.0001) - flujo(0.9999)) / 0.0002).toBeCloseTo((0.01 * Math.exp(-0.5)) / (3 * 2), 8);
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
      const dudas = DUDAS_UNI_OYE5.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(true);
      if (Figure)
        for (let beat = 0; beat <= e.steps.length; beat += 1) {
          expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
          cleanup();
        }
    });
  });
});
