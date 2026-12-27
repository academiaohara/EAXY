import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import D01 from "@/components/lesson/notebook/uni-oye/D01Lorentz";
import D02 from "@/components/lesson/notebook/uni-oye/D02Circular";
import D03 from "@/components/lesson/notebook/uni-oye/D03Selector";
import D04 from "@/components/lesson/notebook/uni-oye/D04Conductor";
import D05 from "@/components/lesson/notebook/uni-oye/D05Momento";
import { D01_DOUBTS, D02_DOUBTS, D03_DOUBTS, D04_DOUBTS, D05_DOUBTS } from "@/components/lesson/notebook/uni-oye/tema4-dudas";
import { R2, R5, RUMBOS, checkR1, checkR2, checkR3, checkR4, checkR5 } from "@/components/lesson/notebook/uni-oye/tema4";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-oye/FuerzaMagneticaEjercicios";
import { DUDAS_UNI_OYE4 } from "@/lib/tutor/dudas/uni-oye4";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["oye4-01", D01, D01_DOUBTS], ["oye4-02", D02, D02_DOUBTS], ["oye4-03", D03, D03_DOUBTS], ["oye4-04", D04, D04_DOUBTS], ["oye4-05", D05, D05_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

type V = [number, number, number];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1] + 0, a[2] * b[0] - a[0] * b[2] + 0, a[0] * b[1] - a[1] * b[0] + 0];
const por = (k: number, a: V): V => [k * a[0] + 0, k * a[1] + 0, k * a[2] + 0];
const suma = (...v: V[]): V => v.reduce((a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], [0, 0, 0]);
const casi = (a: V, b: V) => a.forEach((x, k) => expect(x).toBeCloseTo(b[k]!, 6));

describe("University; Ondas y Electromagnetismo; Tema 4", () => {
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
    solve("oye4-01", D01, () => press(/^Velocidad del electrón: /, 1, "ArrowLeft"));
    solve("oye4-02", D02, () => press(/^Punto de salida: /, 4, "ArrowRight"));
    solve("oye4-03", D03, () => press(/^Campo magnético: /, 2, "ArrowUp"));
    solve("oye4-04", D04, () => {
      press(/^Extremo C: /, 2, "ArrowRight");
      press(/^Extremo C: /, 2, "ArrowUp");
    });
    solve("oye4-05", D05, () => press(/^Girar más/, 2));
    // Soluciones únicas, comprobadas con el producto vectorial.
    expect(RUMBOS.filter((v) => checkR1(v).ok)).toEqual(["izquierda"]);
    expect(cross([-1, 0, 0], [0, 0, -1])[1] * -1).toBe(1);
    const todos = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, k) => a + k);
    expect(todos(R2.min, R2.max).filter((c) => checkR2(c).ok)).toEqual([2 * (4 / 2)]);
    expect(todos(-4, 4).filter((k) => checkR3(k).ok)).toEqual([(6e4 / 3e5) * 10]);
    const sols = todos(0, 6).flatMap((x) => todos(-1, 4).filter((y) => checkR4({ x, y }).ok).map((y) => [x, y]));
    expect(sols).toEqual([[3, 2]]);
    casi(por(2, cross([3, 2, 0], [0, 0, -0.5])), [-2, 3, 0]);
    expect(todos(0, 6).map((k) => k * R5.paso).filter((a) => checkR5(a).ok)).toEqual([150]);
    expect(Math.sin((150 * Math.PI) / 180)).toBeCloseTo(0.5);
  }, 60_000);

  it("las cuentas de cada ejercicio salen de sus datos", () => {
    // 1. Cinco casos: solo el tercero baja.
    const casos: [number, V, V][] = [[1, [1, 0, 0], [0, 0, -1]], [1, [-1, 0, 0], [0, 1, 0]], [-1, [-1, 0, 0], [0, 0, 1]], [-1, [0, 1, 0], [1, 1, 0]], [1, [-1, 0, 0], [1, 0, 0]]];
    expect(casos.map(([q, v, b]) => por(q, cross(v, b))[1] < 0)).toEqual([false, false, true, false, false]);
    // 2 y 3. Protón y electrón; partícula negativa.
    expect(cross([-1, 0, 0], [0, 0, -1])[1]).toBeLessThan(0);
    expect(por(-1, cross([1, 0, 0], [0, 0, -1]))[1]).toBeLessThan(0);
    const [m, v0, qc, d] = [3, 5, 2, 4];
    expect((m * v0) / (qc * (d / 2))).toBeCloseTo((2 * m * v0) / (qc * d));
    // 4. Barra.
    casi(por(-1, cross([20, 0, 0], [0, 0, -0.5])), [0, -10, 0]);
    // 5. Iones: E + v × B = 0.
    casi(suma([0, -300, 0], cross([6e5, 0, 0], [0, 0, -5e-4])), [0, 0, 0]);
    // 6. Placas.
    expect(200 / 0.035 / 1.35e6).toBeCloseTo(4.23e-3, 5);
    // 7. Imanes.
    casi(cross([0, 0, -1], [1, 0, 0]), [0, -1, 0]);
    // 8. Cubo, tramo a tramo.
    const p: V[] = [[1.5, 0, 0], [1.5, 0, 1.5], [0, 1.5, 1.5], [1.5, 1.5, 0], [0, 1.5, 0]];
    casi(suma(...p.slice(1).map((b, k) => por(2.5, cross(suma(b, por(-1, p[k]!)), [0, 1, 0])))), [0, 0, -3.75]);
    // 9. Tres cuartos: M = m × B con R = I = B = 1.
    const s30 = 0.5;
    casi(cross([0, 0, (3 / 4) * Math.PI], [0, -s30, -Math.sqrt(3) / 2]), [(3 / 8) * Math.PI, 0, 0]);
    // 10. Cuarto de círculo.
    casi(por(1, cross([-0.2, 0.2, 0], [0.3, 0, 0])), [0, 0, -0.06]);
    casi(cross([0, 0, (Math.PI * 0.2 ** 2) / 4], [0.3, 0, 0]), [0, 3e-3 * Math.PI, 0]);
    // 11. Problema completo, con valores de prueba R = I = 1.
    const B: V = [2, 3, 5];
    const ao = cross([1, 0, 0], B);
    const ob = cross([0, 1, 0], B);
    const ba = cross([-1, -1, 0], B);
    casi(ao, [0, -B[2], B[1]]);
    casi(ob, [B[2], 0, -B[0]]);
    casi(ba, [-B[2], B[2], B[0] - B[1]]);
    casi(suma(ao, ob, ba), [0, 0, 0]);
    const k = (3 / 4) * Math.PI;
    casi(cross([0, 0, -k], B), [k * B[1], -k * B[0], 0]);
    // 12. Bobina.
    const mm = 100 * 4 * Math.PI * 0.08 ** 2;
    expect(mm).toBeCloseTo(8.04, 2);
    const M = cross([mm * Math.cos(Math.PI / 6), mm * 0.5, 0], [0.8, 0, 0]);
    expect(M[2]).toBeCloseTo(-3.22, 2);
    expect(EXERCISES).toHaveLength(12);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const part of splitHandMath(tex)) {
          if (!("tex" in part)) continue;
          const html = renderHandKatex(part.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_OYE4.find((d) => d.index === k);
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
