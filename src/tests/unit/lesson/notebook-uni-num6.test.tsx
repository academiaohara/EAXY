import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import F01 from "@/components/lesson/notebook/uni-num/F01PVI";
import F02 from "@/components/lesson/notebook/uni-num/F02Euler";
import F03 from "@/components/lesson/notebook/uni-num/F03Heun";
import F04 from "@/components/lesson/notebook/uni-num/F04Error";
import F05 from "@/components/lesson/notebook/uni-num/F05Sistemas";
import { F01_DOUBTS, F02_DOUBTS, F03_DOUBTS, F04_DOUBTS, F05_DOUBTS } from "@/components/lesson/notebook/uni-num/tema6-dudas";
import { R2_SOLUCION, checkR2 } from "@/components/lesson/notebook/uni-num/tema6";
import { errorEscalado, pasoSistema, pasosNecesarios, resolver, ultimo, type EdoV } from "@/components/lesson/notebook/uni-num/metodos-6";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-num/EdoEjercicios";
import { DUDAS_UNI_NUM6 } from "@/lib/tutor/dudas/uni-num6";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["num6-01", F01, F01_DOUBTS], ["num6-02", F02, F02_DOUBTS], ["num6-03", F03, F03_DOUBTS], ["num6-04", F04, F04_DOUBTS], ["num6-05", F05, F05_DOUBTS]] as const;
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Métodos Numéricos; Tema 6", () => {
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

  it("el reto de Euler solo se resuelve arrastrando los tres puntos", () => {
    openAt("num6-02", 4);
    render(<F02 />);
    const check = () => {
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      return screen.getByRole("status").getAttribute("data-correct");
    };
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    [8, 10, 9].forEach((veces, k) => {
      for (let i = 0; i < veces; i += 1)
        fireEvent.keyDown(screen.getByRole("button", { name: new RegExp(`^Altura del punto ${k + 1}: `) }), { key: "ArrowDown" });
    });
    expect(check()).toBe("true");
    expect(R2_SOLUCION).toEqual([1, 0.75, 0.875]);
    expect(checkR2([2, 2, 2]).ok).toBe(false);
  }, 60_000);

  it("las cuentas de cada ejercicio, desde los datos", () => {
    const ty = (t: number, y: number) => t * y;
    // 1 y 2: soluciones comprobadas con derivada numérica
    const d = (f: (t: number) => number, t: number) => (f(t + 1e-6) - f(t - 1e-6)) / 2e-6;
    const g = (t: number) => Math.exp((t * t) / 2);
    expect(d(g, 0.7)).toBeCloseTo(0.7 * g(0.7), 6);
    expect(d((t) => Math.exp(Math.sin(t)), 0.4)).toBeCloseTo(Math.exp(Math.sin(0.4)) * Math.cos(0.4), 6);
    // 3, 4, 5: Euler
    expect(ultimo(ty, 0, 1, 0.5, 2)).toBeCloseTo(1.25, 10);
    expect(ultimo((t, y) => y + t, 0, 0, 0.5, 2)).toBeCloseTo(0.25, 10);
    expect(Math.E - 2 - 0.25).toBeCloseTo(0.4683, 4);
    expect(ultimo((t, y) => y * Math.cos(t), 0, 1, 0.5, 2)).toBeCloseTo(2.1582, 4);
    // 6
    const xl = (x: number, y: number) => y / x + 1;
    const exacta = 1.2 * Math.log(1.2);
    expect(ultimo(xl, 1, 0, 0.1, 2)).toBeCloseTo(0.2091, 4);
    expect(exacta - ultimo(xl, 1, 0, 0.1, 2)).toBeCloseTo(0.0097, 4);
    expect(ultimo(xl, 1, 0, 0.2, 1, "heun")).toBeCloseTo(0.2167, 4);
    expect(exacta - ultimo(xl, 1, 0, 0.2, 1, "heun")).toBeCloseTo(0.0021, 4);
    // 7
    const dep = (_t: number, y: number) => -0.6 * Math.cbrt(y);
    const euler = resolver(dep, 0, 8, 0.5, 2);
    const heun = resolver(dep, 0, 8, 0.5, 2, "heun");
    expect(euler[2]!.y).toBeCloseTo(6.8154, 4);
    expect([heun[0]!.k2, heun[1]!.y, heun[1]!.k1, heun[1]!.ya, heun[1]!.k2].map((v) => Number(v.toFixed(4)))).toEqual([-1.1692, 7.4077, -1.1696, 6.8229, -1.138]);
    expect(heun[2]!.y).toBeCloseTo(6.8308, 4);
    // 8
    const e001 = Math.exp(0.5) - ultimo(ty, 0, 1, 0.01, 100, "heun");
    expect(ultimo(ty, 0, 1, 0.01, 100, "heun")).toBeCloseTo(1.6487142, 6);
    expect(errorEscalado(7e-6, 0.01, 0.1, 2)).toBeCloseTo(7e-4, 10);
    const e01 = Math.exp(0.5) - ultimo(ty, 0, 1, 0.1, 10, "heun");
    expect(e01 / (100 * e001)).toBeGreaterThan(0.8);
    expect(e01 / (100 * e001)).toBeLessThan(1.2);
    // 9
    const rz = (_t: number, y: number) => 2 * Math.sqrt(y);
    expect(ultimo(rz, 0, 1, 0.5, 2)).toBeCloseTo(3.4142, 4);
    const real = 4 - ultimo(rz, 0, 1, 0.05, 20);
    expect(real).toBeGreaterThan(0.059);
    expect(real).toBeLessThan(0.08);
    // 10
    const err = Math.abs(heun[2]!.y - euler[2]!.y);
    expect(err).toBeCloseTo(0.0154, 4);
    expect(pasosNecesarios(err, 0.5, 1e-3, 1, 1)).toBe(31);
    expect(Math.abs(ultimo(dep, 0, 8, 1 / 31, 31) - 3.6 ** 1.5)).toBeLessThan(1e-3);
    // 11
    const F: EdoV = (t, [x, y, z]) => [x! + y! - t, y! + z! + t, x! - z!];
    const a = pasoSistema(F, 0, [0, 1, 1], 1, "medio").u;
    expect(a).toEqual([2, 4, 1]);
    expect(pasoSistema(F, 1, a, 1, "medio").u).toEqual([12, 14, 4]);
    // 12
    const G: EdoV = (x, [u1, u2, u3]) => [u2!, u3!, x - u1!];
    const b = pasoSistema(G, 1, [1, -1, 0], 1, "heun").u;
    expect(b).toEqual([0, -1, 1]);
    expect(pasoSistema(G, 2, b, 1, "heun").u).toEqual([-0.5, 1, 4]);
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
      const dudas = DUDAS_UNI_NUM6.find((d) => d.index === k);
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
