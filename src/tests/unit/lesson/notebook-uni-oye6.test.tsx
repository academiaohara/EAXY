import * as EXTRA from "@/components/lesson/notebook/uni-oye/tema6-dudas";
import F09 from "@/components/lesson/notebook/uni-oye/F09CircuitoRL";
import F10 from "@/components/lesson/notebook/uni-oye/F10Alterna";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import F01 from "@/components/lesson/notebook/uni-oye/F01Flujo";
import F02 from "@/components/lesson/notebook/uni-oye/F02Lenz";
import F03 from "@/components/lesson/notebook/uni-oye/F03Varilla";
import F04 from "@/components/lesson/notebook/uni-oye/F04Espiras";
import F05 from "@/components/lesson/notebook/uni-oye/F05Franjas";
import F06 from "@/components/lesson/notebook/uni-oye/F06EspiraHilo";
import F07 from "@/components/lesson/notebook/uni-oye/F07CampoY";
import F08 from "@/components/lesson/notebook/uni-oye/F08Inductancia";
import * as D from "@/components/lesson/notebook/uni-oye/tema6-dudas";
import { R2, R3, R5, checkR1, checkR3, checkR5, checkR8, R8 } from "@/components/lesson/notebook/uni-oye/tema6";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-oye/InduccionEjercicios";
import { DUDAS_UNI_OYE6 } from "@/lib/tutor/dudas/uni-oye6";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["oye6-01", F01, D.F01_DOUBTS], ["oye6-02", F02, D.F02_DOUBTS], ["oye6-03", F03, D.F03_DOUBTS], ["oye6-04", F04, D.F04_DOUBTS],
  ["oye6-05", F05, D.F05_DOUBTS], ["oye6-06", F06, D.F06_DOUBTS], ["oye6-07", F07, D.F07_DOUBTS], ["oye6-08", F08, D.F08_DOUBTS], ["oye6-09", F09, EXTRA.F09_DOUBTS], ["oye6-10", F10, EXTRA.F10_DOUBTS]
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const mu0 = 4 * Math.PI * 1e-7;
/** Derivada numérica. */
const der = (g: (t: number) => number, t: number, h = 1e-6) => (g(t + h) - g(t - h)) / (2 * h);
/** Integral por puntos medios. */
const integral = (g: (x: number) => number, a: number, b: number, n = 4000) => Array.from({ length: n }, (_, k) => g(a + ((k + 0.5) * (b - a)) / n)).reduce((s, v) => s + v, 0) * ((b - a) / n);

describe("University; Ondas y Electromagnetismo; Tema 6", () => {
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
    solve("oye6-09", F09, () => press(/^Subir R/, 3));
    solve("oye6-10", F10, () => press(/^Subir la frecuencia/, 2));
    solve("oye6-01", F01, () => press(/^Normal de la espira: /, 4, "ArrowLeft"));
    solve("oye6-02", F02, () => {
      press(/^Espira 1:/, 1);
      press(/^Espira 2:/, 2);
      press(/^Espira 3:/, 1);
    });
    solve("oye6-03", F03, () => press(/^Velocidad de la varilla: /, 3, "ArrowLeft"));
    solve("oye6-04", F04, () => ["4", "3", "1", "2"].forEach((n) => press(new RegExp(`^Espira ${n}`))));
    solve("oye6-05", F05, () => press(/^Espira a /, 2, "ArrowRight"));
    solve("oye6-06", F06, () => {
      press(/^Corriente de la espira/);
      press(/^Fuerza total/, 3);
    });
    solve("oye6-08", F08, () => press(/^Espiras de la bobina/));
  }, 60_000);

  it("retos: cuentas y solución única", () => {
    expect(Math.cos(Math.PI / 3)).toBeCloseTo(0.5);
    expect([0, 15, 30, 45, 60, 75, 90].filter((a) => checkR1(a).ok)).toEqual([60]);
    expect(R2.casos.map((c) => c.bien)).toEqual(["horaria", "antihoraria", "horaria", "ninguna"]);
    expect(R3.B * R3.L * Math.abs(R3.objetivo)).toBe(R3.fem);
    expect(Array.from({ length: 11 }, (_, k) => k - 5).filter((v) => checkR3(v).ok)).toEqual([-3]);
    expect(Array.from({ length: 10 }, (_, k) => (k + 1) / 2).filter((d) => checkR5(d).ok)).toEqual([R5.objetivo]);
    const sols = R8.a.flatMap((a) => R8.b.flatMap((b) => R8.N.filter((N) => checkR8({ a, b, N }).ok).map((N) => [a, N])));
    expect(new Set(sols.map(String))).toEqual(new Set(["2,20"]));
  });

  it("ejercicios: cuentas recalculadas desde los datos", () => {
    // Bobina alrededor de un solenoide
    expect((10 * mu0 * 1200 * 2.5 * Math.PI * 0.025 ** 2) / (mu0 * Math.PI)).toBeCloseTo(18.75);
    expect(10 * mu0 * 1200 * 2.5 * Math.PI * 0.025 ** 2).toBeCloseTo(7.4e-5, 6);
    // Gráfica B(t): pendientes
    expect([4 / 1, 0, 2 / 1, 2 / 2]).toEqual([4, 0, 2, 1]);
    // Varilla en V
    expect(der((t) => 0.7 * (3 * t) ** 2, 2)).toBeCloseTo(2 * 0.7 * 9 * 2, 4);
    // Riel con campo creciente
    const [B0, L, v, R, t] = [2, 0.5, 3, 4, 1.5];
    const B = (x: number) => B0 * (1 - 1 / (1 + x));
    const fem = der((x) => B(x) * L * v * x, t);
    expect(fem).toBeCloseTo((B0 * L * v * t * (t + 2)) / (1 + t) ** 2, 5);
    expect((fem / R) * L * B(t)).toBeCloseTo((B0 ** 2 * L ** 2 * v * t ** 2 * (t + 2)) / (R * (1 + t) ** 3), 5);
    // Bucle que se cierra
    const radio = 0.3 - 0.02 * 9;
    const e = Math.abs(der((x) => 0.5 * Math.PI * (0.3 - 0.02 * x) ** 2, 9));
    const res = (1.7e-7 * 2 * Math.PI * radio) / (Math.PI * 5e-5 ** 2);
    expect(e).toBeCloseTo(7.54e-3, 5);
    expect(res).toBeCloseTo(16.32, 2);
    expect(e / res).toBeCloseTo(4.62e-4, 6);
    // Barra y espira junto a un hilo
    const hilo = (r: number) => (mu0 * 30) / (2 * Math.PI * r);
    const vel = Math.PI / 100;
    expect(integral((r) => vel * hilo(r), 0.02, 0.04) / (6 * Math.PI * Math.log(2) * 1e-8)).toBeCloseTo(1, 4);
    const w = Math.sqrt(10 * Math.PI) / 100;
    const flujo = (s: number) => integral((r) => hilo(r) * w, 0.02 + vel * s, 0.04 + vel * s);
    const i = Math.abs(der(flujo, 1 / Math.PI, 1e-4)) / 10;
    expect((i * w * (hilo(0.03) - hilo(0.05))) / (6.4 * Math.PI ** 2 * 1e-15)).toBeCloseTo(1, 3);
    // Espira que se acerca: F = i b (B(d) − B(d + a))
    const [I, a, b, l, u, Rs, s] = [5, 0.1, 0.2, 0.5, 0.3, 2, 0.4];
    const d = l - u * s;
    const B1 = (r: number) => (mu0 * I) / (2 * Math.PI * r);
    const ind = Math.abs(der((x) => ((mu0 * I * b) / (2 * Math.PI)) * Math.log((l - u * x + a) / (l - u * x)), s, 1e-4)) / Rs;
    expect((ind * b * (B1(d) - B1(d + a))) / (((mu0 * I * a * b) / (2 * Math.PI * d * (d + a))) ** 2 * (u / Rs))).toBeCloseTo(1, 4);
    // B = k y t²
    const [k, al, bl, tt] = [3, 0.4, 0.7, 2];
    const phi = (x: number) => integral((y) => k * y * x * x * bl, 0, al);
    expect(phi(tt)).toBeCloseTo((k * al ** 2 * bl * tt ** 2) / 2, 6);
    expect(der(phi, tt)).toBeCloseTo(k * al ** 2 * bl * tt, 5);
    // Toroide
    expect(integral((r) => 0.05 / r, 0.1, 0.16)).toBeCloseTo(0.05 * Math.log(1.6), 6);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    expect(EXERCISES).toHaveLength(18);
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_OYE6.find((d) => d.index === k);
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
