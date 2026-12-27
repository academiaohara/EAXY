import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import B01 from "@/components/lesson/notebook/uni-oye/B01Equilibrio";
import B02 from "@/components/lesson/notebook/uni-oye/B02Cortezas";
import B03 from "@/components/lesson/notebook/uni-oye/B03PilaTierra";
import B04 from "@/components/lesson/notebook/uni-oye/B04EsferasUnidas";
import B05 from "@/components/lesson/notebook/uni-oye/B05Condensador";
import B06 from "@/components/lesson/notebook/uni-oye/B06Dielectricos";
import B07 from "@/components/lesson/notebook/uni-oye/B07Bateria";
import { B01_DOUBTS, B02_DOUBTS, B03_DOUBTS, B04_DOUBTS, B05_DOUBTS, B06_DOUBTS, B07_DOUBTS } from "@/components/lesson/notebook/uni-oye/tema2-dudas";
import { R2, R3, checkR2, checkR3, checkR4, checkR5, checkR6, equivalente } from "@/components/lesson/notebook/uni-oye/tema2";
import { campoEsferas, potencialEsferas } from "@/components/lesson/notebook/uni-oye/capas";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-oye/ConductoresEjercicios";
import { DUDAS_UNI_OYE2 } from "@/lib/tutor/dudas/uni-oye2";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["oye2-01", B01, B01_DOUBTS], ["oye2-02", B02, B02_DOUBTS], ["oye2-03", B03, B03_DOUBTS], ["oye2-04", B04, B04_DOUBTS],
  ["oye2-05", B05, B05_DOUBTS], ["oye2-06", B06, B06_DOUBTS], ["oye2-07", B07, B07_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) {
    const b = screen.getByRole("button", { name });
    if (key === "Enter" && b.tagName.toLowerCase() === "button") fireEvent.click(b);
    else if (key === "Enter") {
      fireEvent.click(b);
    } else fireEvent.keyDown(b, { key });
  }
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const K = 9e9;
const n = 1e-9;

describe("University; Ondas y Electromagnetismo; Tema 2", () => {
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
    solve("oye2-01", 3, B01, () => { press(/^Menos; cara interior/, 2); press(/^Más; cara exterior/, 3); });
    solve("oye2-02", 4, B02, () => press(/^Menos; carga total de B/, 5));
    solve("oye2-03", 3, B03, () => press(/^Menos; carga de la esfera/, 2));
    solve("oye2-04", 3, B04, () => press(/^Pasar carga a la grande/));
    solve("oye2-05", 4, B05, () => { press(/^Unión de C2 con C3/); press(/^Unión de C1 con la pareja/); });
    solve("oye2-06", 4, B06, () => press(/^Grosor de la chapa/, 4, "ArrowUp"));
    solve("oye2-07", 4, B07, () => { press(/^Factor de C:/); for (const m of ["V", "E", "U"]) press(new RegExp(`^Factor de ${m}:`), 2); });
    const rango = Array.from({ length: 17 }, (_, i) => i - 8);
    expect(rango.filter((v) => checkR2(v).ok)).toEqual([R2.solucion]);
    expect(rango.filter((v) => checkR3(v).ok)).toEqual([R3.solucion]);
    expect(rango.filter((v) => checkR4(v).ok)).toEqual([4]);
    expect(rango.filter((v) => v >= 0 && v < 8 && checkR6(v).ok)).toEqual([6]);
    expect(checkR5({ pareja: "serie", resto: "paralelo" }).ok).toBe(true);
    expect(equivalente({ pareja: "paralelo", resto: "serie" })).toBeCloseTo(2 / 3);
  }, 60_000);

  it("las cuentas de cada ejercicio salen de sus datos", () => {
    // 1. Carga en el hueco.
    const hueco = [{ r: 0.001, q: 4 * n }, { r: 0.1, q: -4 * n }, { r: 0.2, q: 3 * n }];
    expect(K * campoEsferas(hueco, 0.15)).toBeCloseTo(0, 6);
    expect(K * campoEsferas(hueco, 0.3)).toBeCloseTo(300);
    expect(K * potencialEsferas(hueco, 0.2)).toBeCloseTo(135);
    // 2. Carcasa y bola.
    const q = (165 - 90) / 75;
    expect(q).toBe(1);
    const carcasa = [{ r: 0.1, q: q * n }, { r: 0.2, q: -q * n }, { r: 0.3, q: (3 + q) * n }];
    expect(K * potencialEsferas(carcasa, 0.1)).toBeCloseTo(165);
    expect(K * potencialEsferas(carcasa, 0.3)).toBeCloseTo(120);
    expect(K * campoEsferas(carcasa, 0.15)).toBeCloseTo(400);
    expect((60 * 0.3) / K / n).toBeCloseTo(2);
    // 3. Esfera y corteza (k = Q = R = 1).
    const ab = [{ r: 1, q: 1 }, { r: 2, q: -1 }, { r: 3, q: -2 }];
    expect(potencialEsferas(ab, 1)).toBeCloseTo(-1 / 6);
    expect(potencialEsferas(ab, 3)).toBeCloseTo(-2 / 3);
    const tierra = [{ r: 1, q: 0.8 }, { r: 2, q: -0.8 }, { r: 3, q: -1.2 }];
    expect(potencialEsferas(tierra, 1)).toBeCloseTo(0);
    expect(potencialEsferas(tierra, 3)).toBeCloseTo(-2 / 5);
    // 4. Dos cortezas.
    const tres = (a: number, b: number) => [{ r: 0.1, q: 3 * n }, { r: 0.15, q: -3 * n }, { r: 0.2, q: a * n }, { r: 0.25, q: -a * n }, { r: 0.3, q: b * n }];
    expect(K * potencialEsferas(tres(3, 6), 0.3)).toBeCloseTo(180);
    expect(K * potencialEsferas(tres(3, 6), 0.2)).toBeCloseTo(207);
    expect(K * potencialEsferas(tres(3, 6), 0.1)).toBeCloseTo(297);
    const x = -30 / 13;
    expect(K * potencialEsferas(tres(x, 3 + x), 0.2)).toBeCloseTo(0);
    expect(3 + x).toBeCloseTo(0.69, 2);
    // 5. Aislante y pila (K = Q = R = ε = 1).
    expect(4 / 4.5).toBeCloseTo(8 / 9);
    expect(1 + (1 / 2.5 - 1 / 3)).toBeCloseTo(1 + 1 / 15);
    expect((1.5 ** 3 - 1) / 7).toBeCloseTo(19 / 56);
    expect(19 / 56 / 1.5 ** 2).toBeCloseTo(19 / 126);
    // 6. Dos pilas (k = 1).
    const pilas = [{ r: 1, q: -100 }, { r: 2, q: 100 }, { r: 4, q: -400 }];
    expect(potencialEsferas(pilas, 1)).toBeCloseTo(-150);
    expect(potencialEsferas(pilas, 4)).toBeCloseTo(-100);
    const suelo = [{ r: 1, q: 100 }, { r: 2, q: -100 }, { r: 4, q: -200 }];
    expect(potencialEsferas(suelo, 1)).toBeCloseTo(0);
    expect(potencialEsferas(suelo, 4)).toBeCloseTo(-50);
    expect(200 / 3 / 1).toBeCloseTo(100 / 3 / 0.5);
    // 7. Esferas lejanas.
    const q1 = (560 * 0.15 ** 2) / K;
    expect(q1 / n).toBeCloseTo(1.4);
    expect((q1 * 6) / 15 / n).toBeCloseTo(0.56);
    // 8. Serie a paralelo.
    const c1 = (3 * 0.0675) / 450 ** 2;
    expect(c1).toBeCloseTo(1e-6, 12);
    const Q = ((2 * c1) / 3) * 450;
    expect((2 * Q) / (3 * c1)).toBeCloseTo(200);
    expect((2 * Q) ** 2 / (6 * c1)).toBeCloseTo(0.06);
    // 9. Coaxial.
    expect(8000 / (2 * K * Math.log(1.5 / 0.5)) / 1e-7).toBeCloseTo(4.0, 1);
    // 10. Media separación.
    expect((3 + 1) / (2 * 3)).toBeCloseTo(2 / 3);
    // 11. Armaduras circulares (ε0 = 1).
    const S = Math.PI * (0.1 / Math.sqrt(Math.PI)) ** 2;
    const Ci = S / (0.01 / 3 / 3 + (2 * 0.01) / 3 / 6);
    expect(Ci).toBeCloseTo(4.5);
    expect((Ci * 200) / (Ci + (9 * S) / 0.01)).toBeCloseTo(200 / 3);
    expect((Ci * 400) / (S / ((2 * 0.01) / 3 / 6))).toBeCloseTo(200);
    // 12. Tres dieléctricos (ε0 = 1).
    const A = 0.01, a = 0.001;
    const C = A / (a * (1 / 2 + 1 / 4 + 1 / 6));
    const Qa = 12 * C;
    expect(Qa).toBeCloseTo(1440 / 11);
    expect(Qa / (A * 2)).toBeCloseTo(72000 / 11);
    expect((Qa * 12) / 2).toBeCloseTo(8640 / 11);
    const Cm = A / (a * (1 / 2 + 1 / 6));
    expect(12 * Cm).toBeCloseTo(180);
    expect((12 * Cm * 12) / 2).toBeCloseTo(1080);
    const V = Qa / Cm;
    expect(V).toBeCloseTo(96 / 11);
    expect((Qa * V) / 2).toBeCloseTo(69120 / 121);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    expect(EXERCISES).toHaveLength(13);
    expect(new Set(EXERCISES.map((e) => e.lesson))).toEqual(new Set([1, 2, 3, 4, 5, 6, 7, 8]));
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_OYE2.find((d) => d.index === k);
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
});
