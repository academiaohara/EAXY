import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A01 from "@/components/lesson/notebook/uni-qui/A01Formular";
import A02 from "@/components/lesson/notebook/uni-qui/A02Mol";
import A03 from "@/components/lesson/notebook/uni-qui/A03Formula";
import A04 from "@/components/lesson/notebook/uni-qui/A04Ajustar";
import A05 from "@/components/lesson/notebook/uni-qui/A05Limitante";
import A06 from "@/components/lesson/notebook/uni-qui/A06Disoluciones";
import { A01_DOUBTS, A02_DOUBTS, A03_DOUBTS, A04_DOUBTS, A05_DOUBTS, A06_DOUBTS } from "@/components/lesson/notebook/uni-qui/tema1-dudas";
import { checkR1, checkR3, checkR4, checkR5, checkR6 } from "@/components/lesson/notebook/uni-qui/tema1";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-qui/EstequiometriaEjercicios";
import { DUDAS_UNI_QUI1 } from "@/lib/tutor/dudas/uni-qui1";
import { TEMA_1 } from "@/content/university/tests/quimica/tema-1";
import { DUDAS_TEMA_1 } from "@/content/university/tests/quimica/tema-1-dudas";
import { OPCIONES_TEMA_1 } from "@/content/university/tests/quimica/tema-1-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["qca1-01", A01, A01_DOUBTS], ["qca1-02", A02, A02_DOUBTS], ["qca1-03", A03, A03_DOUBTS], ["qca1-04", A04, A04_DOUBTS], ["qca1-05", A05, A05_DOUBTS], ["qca1-06", A06, A06_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp | string, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;
const near = (a: number, b: number) => expect(Math.abs(a - b) / b, `${a} frente a ${b}`).toBeLessThan(0.004);

describe("University; Química; Tema 1", () => {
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
    const solve = (id: string, Lesson: () => React.ReactNode, page: number, act: () => void) => {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("qca1-01", A01, 4, () => { press("Más calcio", 2); press("Más fosfato"); });
    solve("qca1-03", A03, 4, () => { press("Más carbono", 2); press("Más hidrógeno", 7); });
    solve("qca1-04", A04, 4, () => { press("Más oxígeno", 4); press("Más dióxido de carbono", 2); press("Más agua", 3); });
    solve("qca1-05", A05, 4, () => { press("Más veces", 2); press("Reactivo limitante", 2); });
    solve("qca1-06", A06, 4, () => press(/^Volumen de la pipeta/, 5, "ArrowUp"));
    const n = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    expect(n.flatMap((a) => n.map((b) => checkR1(a, b).ok)).filter(Boolean)).toHaveLength(1);
    expect(n.flatMap((a) => n.flatMap((b) => n.map((c) => checkR3(a, b, c).ok))).filter(Boolean)).toHaveLength(1);
    expect(n.flatMap((a) => n.flatMap((b) => n.map((c) => checkR4(a, b, c).ok))).filter(Boolean)).toHaveLength(1);
    expect(checkR5(2, "N₂").ok).toBe(false);
    expect(checkR6(12.5).ok).toBe(true);
    expect(checkR6(15).ok).toBe(false);
  }, 60_000);

  it("las cuentas de cada ejercicio salen de sus datos", () => {
    // Hierro
    near((3.125 - ((150 / 56) * 3) / 4) * 32, 35.7);
    near((80 / (((150 / 56) / 2) * 160)) * 100, 37.3);
    // Carbonato
    expect(0.95 / 110.9).toBeLessThan(1.05 / 106);
    near((0.78 / ((0.95 / 110.9) * 100.1)) * 100, 91.0);
    // Antimonio
    const sb = 3 / (4 * 121.8), cl = 2 / 71;
    expect(cl / 6).toBeLessThan(sb);
    near((sb - cl / 6) * 487.2, 0.713);
    near(((cl * 4) / 6) * 228.3, 4.29);
    near((3.65 / (((cl * 4) / 6) * 228.3)) * 100, 85.1);
    // Cobre
    const ac = (20 * 1.836 * 0.98) / 98;
    expect(ac / 2).toBeLessThan((26.5 * 0.95) / 63.5);
    near((ac / 2) * 159.5, 29.3);
    // Claus
    near(((30 / 34) / 8) * 256 * 0.98, 27.7);
    near(50 - ((30 / 34) / 2) * 32, 35.9);
    // Sulfuro de aluminio
    const sal = 6 / 213, gas = 2 / 22.4;
    near((gas - sal * 1.5) * 34.1, 1.6);
    near((sal / 2) * 150.2, 2.116);
    near((2 / ((sal / 2) * 150.2)) * 100, 94.5);
    // Alto horno
    const co = 2e5 / (0.082 * 700);
    expect(co / 3).toBeLessThan(1.55e6 / 159.89);
    near((co * (2 / 3) * 55.9 * 0.85) / 1000, 110.4);
    // Esteárico
    const c = (2.092 * 12) / 44, h = (0.856 * 2) / 18, o = 0.75 - c - h;
    near((c / 0.75) * 100, 76.1);
    near((h / 0.75) * 100, 12.7);
    near((o / 0.75) * 100, 11.25);
    expect([c / 12, h].map((x) => Math.round(x / (o / 16)))).toEqual([9, 18]);
    // Bario
    const ba = 52.49 / 137;
    expect([10.73 / 14, (100 - 52.49 - 10.73) / 16].map((x) => Math.round(x / ba))).toEqual([2, 6]);
    near((2.9 / 170 - 2 * (1.56 / 208)) * 170, 0.35);
    near((1.82 / (2 * (1.56 / 208) * 143.5)) * 100, 84.6);
    near((1.56 / 208) * 261, 1.96);
    // Cromo
    const n2 = (((756.245 - 0.0012) / 760) * 0.16) / (0.082 * 293);
    const mN = n2 * 28, mH = (0.475 * 2) / 18, mCr = 1.004 * 0.6841, mO = 1.664 - mN - mH - mCr;
    near(mN, 0.1856);
    near(mO, 0.739);
    const cr = mCr / 52;
    expect([mN / 14, mH, mO / 16].map((x) => Math.round((2 * x) / cr))).toEqual([2, 8, 7]);
    // Disoluciones
    near((1000 * 1.39 * 0.65) / 63, 14.34);
    near((0.5 * 250) / ((1000 * 1.39 * 0.65) / 63), 8.72);
    near((2 * 0.25 * 98.08) / 0.95 / 1.83, 28.2);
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
      const dudas = DUDAS_UNI_QUI1.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k];
      expect(Boolean(Figure), e.title).toBe(Boolean(e.datos) || e.steps.some((p) => p.fig));
      if (Figure) for (let beat = 0; beat <= e.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
        cleanup();
      }
    });
    expect(new Set(EXERCISES.map((e) => e.lesson)).size).toBe(8);
  });

  it("test: cada pregunta tiene dudas y motivos por opción", () => {
    for (const q of TEMA_1) {
      expect(DUDAS_TEMA_1[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_1[q.id]?.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
