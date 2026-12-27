import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import B01 from "@/components/lesson/notebook/uni-num/B01Raices";
import B02 from "@/components/lesson/notebook/uni-num/B02Biseccion";
import B03 from "@/components/lesson/notebook/uni-num/B03PuntoFijo";
import B04 from "@/components/lesson/notebook/uni-num/B04Global";
import B05 from "@/components/lesson/notebook/uni-num/B05Iteraciones";
import B06 from "@/components/lesson/notebook/uni-num/B06Newton";
import B07 from "@/components/lesson/notebook/uni-num/B07Orden";
import B08 from "@/components/lesson/notebook/uni-num/B08Secante";
import B09 from "@/components/lesson/notebook/uni-num/B09Sistemas";
import * as D from "@/components/lesson/notebook/uni-num/tema2-dudas";
import { GES, R2, SEMILLAS, checkR2, checkR4, checkR6, intervalo } from "@/components/lesson/notebook/uni-num/tema2";
import {
  biseccion, cotaNewton, cotaPuntoFijo, iteracionesBiseccion, iteracionesPuntoFijo, newton, num, numTex, parada, puntoFijo, regulaFalsi, secante,
} from "@/components/lesson/notebook/uni-num/metodos";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-num/EcuacionesEjercicios";
import { DUDAS_UNI_NUM2 } from "@/lib/tutor/dudas/uni-num2";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["num2-01", B01, D.B01_DOUBTS], ["num2-02", B02, D.B02_DOUBTS], ["num2-03", B03, D.B03_DOUBTS], ["num2-04", B04, D.B04_DOUBTS],
  ["num2-05", B05, D.B05_DOUBTS], ["num2-06", B06, D.B06_DOUBTS], ["num2-07", B07, D.B07_DOUBTS], ["num2-08", B08, D.B08_DOUBTS], ["num2-09", B09, D.B09_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Métodos Numéricos; Tema 2", () => {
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
          expect(container.innerHTML, `${id} hoja ${page + 1}`).not.toMatch(/NaN|undefined|Infinity|katex-error/);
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
    solve("num2-02", B02, () => {
      press(/^Mitad izquierda/);
      press(/^Mitad derecha/);
      press(/^Mitad derecha/);
    });
    solve("num2-04", B04, () => press(/^Función: /, 2));
    solve("num2-06", B06, () => press(/^Semilla: /, 2, "ArrowLeft"));
    solve("num2-09", B09, () => press(/^Mover a la derecha/, 3));
    const [a, b] = intervalo(R2.solucion);
    expect(R2.f(a) * R2.f(b)).toBeLessThan(0);
    const todas = ["I", "D"].flatMap((x) => ["I", "D"].flatMap((y) => ["I", "D"].map((z) => x + y + z)));
    expect(todas.filter((m) => checkR2(m).ok)).toEqual([R2.solucion]);
    expect([-2.5, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5].filter((x) => checkR6(x).ok)).toEqual([-1, 1]);
    // Solo la g correcta converge desde todas las semillas.
    const C = 0.6823278038;
    GES.forEach(({ g }, k) => {
      const converge = SEMILLAS.every((x0) => Math.abs(puntoFijo(g, x0, 60).at(-1)!.x - C) < 1e-6);
      expect(converge).toBe(k === 2);
      expect(checkR4(k).ok).toBe(converge);
    });
  }, 60_000);

  it("metodos.ts", () => {
    expect(biseccion((x) => x * x - 2, 1, 2, 3).map((r) => r.c)).toEqual([1.5, 1.25, 1.375]);
    expect(num(-1.5)).toBe("−1,5");
    expect(num(20, 0)).toBe("20");
    expect(numTex(-0.25)).toBe("-0{,}25");
    expect(newton((x) => x * x + 1, (x) => 2 * x, 0, 3)).toHaveLength(1);
  });

  it("cuentas de los ejercicios", () => {
    const valle = (x: number) => Math.exp(x) - 3 * x;
    // 1 y 2
    expect([valle(1), valle(2), valle(Math.log(3))].map((v) => num(v))).toEqual(["−0,2817", "1,3891", "−0,2958"]);
    const as = (x: number) => x / (x - 1) - Math.exp(2 * x);
    const das = (x: number) => -1 / (x - 1) ** 2 - 2 * Math.exp(2 * x);
    expect([as(-1), as(0), as(2)].map((v) => num(v))).toEqual(["0,3647", "−1", "−52,5982"]);
    expect(as(1.1)).toBeCloseTo(1.975, 3);
    // 3
    expect(iteracionesBiseccion(1, 2, 1e-5)).toBe(17);
    // 4
    const mix = (x: number) => x * (x - 1) ** 2;
    expect(mix(-1) * mix(3)).toBe(-48);
    expect(biseccion(mix, -1, 3, 9).map((r) => r.c)).toEqual([1]);
    // 5
    const f5 = (x: number) => (x / 2) * Math.exp(-x / 2) + 0.5;
    const n5 = newton(f5, (x) => 0.5 * Math.exp(-x / 2) * (1 - x / 2), 0, 2);
    expect([f5(-1), f5(1), n5[1]!.x, n5[2]!.x].map((v) => num(v))).toEqual(["−0,3244", "0,8033", "−1", "−0,7377"]);
    expect(num(n5[1]!.dfx, 6)).toBe("1,236541");
    expect(iteracionesBiseccion(-1, 1, 1e-6)).toBe(21);
    // 6
    const g6 = (x: number) => 0.2 * Math.sin(x) + 0.5;
    const p6 = puntoFijo(g6, 0.5, 3);
    expect(p6.map((r) => num(r.x, 6))).toEqual(["0,5", "0,595885", "0,612248", "0,614942"]);
    expect(p6.slice(1).map((r) => num(r.dif!))).toEqual(["0,0959", "0,0164", "0,0027"]);
    expect(parada(p6, 0.01)).toBe(3);
    expect([1 - g6(1), g6(1)].map((v) => num(v))).toEqual(["0,3317", "0,6683"]);
    // 7
    const g7 = (x: number) => (x * x + 5) / 5;
    expect([g7(1), g7(2)]).toEqual([1.2, 1.8]);
    // 8
    expect(num(Math.E / 18)).toBe("0,151");
    expect(num(Math.E / 9)).toBe("0,302");
    expect(iteracionesPuntoFijo(Math.E / 9, 1 / 18, 1e-4)).toBe(6);
    expect(cotaPuntoFijo(Math.E / 9, 1 / 18, 5)).toBeCloseTo(0.0002, 5);
    expect(cotaPuntoFijo(Math.E / 9, 1 / 18, 6)).toBeCloseTo(0.00006, 5);
    // 9
    expect(iteracionesPuntoFijo(2 / 3, 1 / 3, 1e-4)).toBe(23);
    // 10
    expect(newton(as, das, 0, 1)[1]!.x).toBeCloseTo(-1 / 3, 12);
    // 11
    const n11 = newton(valle, (x) => Math.exp(x) - 3, 1.5, 2);
    expect(n11.map((r) => num(r.x, 6))).toEqual(["1,5", "1,512358", "1,512135"]);
    expect([n11[0]!.fx, n11[0]!.dfx, n11[1]!.fx, n11[1]!.dfx].map((v) => num(v, 6))).toEqual(["−0,018311", "1,481689", "0,000344", "1,537418"]);
    expect([num(n11[1]!.rel!), num(n11[2]!.rel!, 5)]).toEqual(["0,0082", "0,00015"]);
    expect(parada(n11, 1e-3, "rel")).toBe(2);
    // 12
    const n12 = newton((x) => x ** 3 - 2, (x) => 3 * x * x, 1, 2);
    expect(n12[1]!.x).toBeCloseTo(4 / 3, 12);
    expect(n12[2]!.x).toBeCloseTo(91 / 72, 12);
    // 13
    const f13 = (x: number) => 2 * x ** 3 + 2 * x - 1;
    const d13 = (x: number) => 6 * x * x + 2;
    const n13 = newton(f13, d13, 0.5, 8);
    const raiz = n13.at(-1)!.x;
    expect(n13[1]!.x).toBeCloseTo(3 / 7, 12);
    expect([num(f13(0.42)), num(d13(0.42))]).toEqual(["−0,0118", "3,0584"]);
    expect(f13(3 / 7)).toBeCloseTo(5 / 343, 12);
    expect(raiz).toBeGreaterThan(0.42);
    expect(num(cotaNewton(36 / 7, d13(0.42), 0.0086), 6)).toBe("0,000062");
    expect(Math.abs(n13[2]!.x - raiz)).toBeLessThan(0.000062);
    // 14
    const g14 = (x: number) => (x >= 0 ? (x ** 3 + x * x - x) / 5 : (-x - Math.log(x * x + 1)) / 5);
    expect(g14(1 / 3)).toBeCloseTo(-1 / 27, 12);
    expect([g14(-2), g14(-1), g14(1)].map((v) => num(v, 2))).toEqual(["0,08", "0,06", "0,2"]);
    const vals = Array.from({ length: 3001 }, (_, k) => g14(-2 + k / 1000));
    expect(Math.max(...vals)).toBeCloseTo(0.2, 6);
    expect(Math.min(...vals)).toBeCloseTo(-1 / 27, 6);
    expect((g14(1e-6) - g14(-1e-6)) / 2e-6).toBeCloseTo(-0.2, 5);
    // 15
    expect(regulaFalsi((x) => (2 * x * x) / 3 - 4, 0, 3, 2)[0]!.c).toBeCloseTo(2, 12);
    expect(iteracionesBiseccion(0, 3, 1e-3)).toBe(12);
    // 16
    const f16 = (x: number) => 0.5 * Math.exp(2 * x) - 9 * x;
    expect([f16(1.5), f16(2), f16(1.75), f16(1.625)].map((v) => num(v))).toEqual(["−3,4572", "9,2991", "0,8077", "−1,7298"]);
    expect(biseccion(f16, 1.5, 2, 2)[1]!.c).toBe(1.625);
    expect(num(secante(f16, 1.5, 1.625, 1)[2]!.x)).toBe("1,7502");
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    const trazos = (tex: string, donde: string) => {
      for (const p of splitHandMath(tex)) {
        if (!("tex" in p)) continue;
        const html = renderHandKatex(p.tex);
        expect(html, `${donde}: ${tex}`).not.toContain("katex-error");
        const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
        expect(plain, `${donde}: ${tex}`).not.toMatch(SIN_TRAZO);
      }
    };
    expect(new Set(EXERCISES.map((e) => e.lesson)).size).toBe(9);
    EXERCISES.forEach((e, k) => {
      for (const p of e.steps) {
        trazos(p.tex ?? "", e.title);
        p.walk?.cells.forEach((c) => [c.sym ?? "", c.num].forEach((t) => trazos(t, e.title)));
      }
      const dudas = DUDAS_UNI_NUM2.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => {
        trazos(p.tex ?? "", d.id);
        expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu);
      })));
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(Boolean(e.datos) || e.steps.some((p) => p.fig));
      if (Figure)
        for (let beat = 0; beat <= e.steps.length; beat += 1) {
          expect(render(<Figure beat={beat} />).container.innerHTML, e.title).not.toMatch(/NaN|undefined/);
          cleanup();
        }
    });
  });
});
