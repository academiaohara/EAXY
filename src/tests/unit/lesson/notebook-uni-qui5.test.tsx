import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E01 from "@/components/lesson/notebook/uni-qui/E01CalorTrabajo";
import E02 from "@/components/lesson/notebook/uni-qui/E02Calorimetria";
import E03 from "@/components/lesson/notebook/uni-qui/E03Hess";
import E04 from "@/components/lesson/notebook/uni-qui/E04Entropia";
import E05 from "@/components/lesson/notebook/uni-qui/E05Gibbs";
import E06 from "@/components/lesson/notebook/uni-qui/E06Completo";
import { E01_DOUBTS, E02_DOUBTS, E03_DOUBTS, E04_DOUBTS, E05_DOUBTS, E06_DOUBTS } from "@/components/lesson/notebook/uni-qui/tema5-dudas";
import { checkR1, checkR2, checkR3, checkR5 } from "@/components/lesson/notebook/uni-qui/tema5";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-qui/TermoEjercicios";
import { DUDAS_UNI_QUI5 } from "@/lib/tutor/dudas/uni-qui5";
import { TEMA_5 } from "@/content/university/tests/quimica/tema-5";
import { DUDAS_TEMA_5 } from "@/content/university/tests/quimica/tema-5-dudas";
import { OPCIONES_TEMA_5 } from "@/content/university/tests/quimica/tema-5-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["qca5-01", E01, E01_DOUBTS], ["qca5-02", E02, E02_DOUBTS], ["qca5-03", E03, E03_DOUBTS], ["qca5-04", E04, E04_DOUBTS], ["qca5-05", E05, E05_DOUBTS], ["qca5-06", E06, E06_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const click = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const press = (name: RegExp, times = 1, key = "Enter") => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Química; Tema 5", () => {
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
    solve("qca5-01", E01, () => { click(/^Cambiar el calor/); click(/^Cambiar el trabajo/); });
    solve("qca5-02", E02, () => press(/^Temperatura final/, 3, "ArrowDown"));
    solve("qca5-03", E03, () => { click(/^Invertir la primera/); click(/^Invertir la segunda/); });
    solve("qca5-04", E04, () => { click(/^Proceso 1/); click(/^Proceso 2/); click(/^Proceso 2/); click(/^Proceso 3/); click(/^Proceso 4/); click(/^Proceso 4/); });
    solve("qca5-05", E05, () => press(/^Temperatura: /, 4, "ArrowRight"));
    expect(checkR1(-1, 1).ok).toBe(true);
    expect([20, 25, 30, 35, 40, 45, 50].filter((t) => checkR2(t).ok)).toEqual([35]);
    expect(checkR3(1, -1).ok).toBe(true);
    expect([300, 350, 400, 450].filter((t) => checkR5(t).ok)).toEqual([400]);
  }, 60_000);

  it("las cuentas de los ejercicios", () => {
    const R = 8.314;
    // 1 hervir
    expect((-R * 373) / 1000).toBeCloseTo(-3.1, 2);
    expect(40.7 - (R * 373) / 1000).toBeCloseTo(37.6, 1);
    // 2 oxálico
    expect(-(4.6 * 54.6) / (60 / 90)).toBeCloseTo(-376.74, 2);
    // 3 hierro
    const q = 375 * 4.18 * 61;
    expect(87 + q / (465 * 0.449)).toBeCloseTo(544.97, 1);
    expect(q / 1000 - 19.3).toBeCloseTo(76.3, 1);
    // 4 sacarosa
    const molar = (4.9 * 3.41) / (1.01 / 342);
    expect(molar).toBeCloseTo(5658, 0);
    expect(12 * 213.6 + 11 * 188.8 - 392.4 - 12 * 205).toBeCloseTo(1787.6, 1);
    expect(((4.8 / 342) * molar) / 4.18).toBeCloseTo(19, 1);
    // 5 y 6
    expect(-393.5 + 283).toBeCloseTo(-110.5, 1);
    const propano = 3 * -393.5 + 4 * -241.8 + 103.85;
    expect(propano).toBeCloseTo(-2043.85, 2);
    expect((2.5 / 44) * -propano).toBeCloseTo(116, 0);
    // 7 y 8
    expect(2 * 192.5 - 191.6 - 3 * 130.7).toBeCloseTo(-198.7, 1);
    const hSO3 = 2 * -395.7 - 2 * -296.8;
    const sSO3 = 2 * 256.8 - 2 * 248.2 - 205.1;
    expect(hSO3).toBeCloseTo(-197.8, 1);
    expect(sSO3).toBeCloseTo(-187.9, 1);
    expect((hSO3 * 1000) / sSO3).toBeCloseTo(1053, 0);
    // 9 caliza
    const hCa = -635.1 - 393.5 + 1206.9;
    const sCa = 39.8 + 213.6 - 92.9;
    expect(hCa - (298 * sCa) / 1000).toBeCloseTo(130.5, 1);
    expect((hCa * 1000) / sCa).toBeCloseTo(1111, 0);
    // 10 bicarbonato
    const h = -1131 - 393.5 - 241.8 + 2 * 947.7;
    const s = 136 + 213.6 + 188.7 - 2 * 102.1;
    expect(h).toBeCloseTo(129.1, 1);
    expect(s).toBeCloseTo(334.1, 1);
    expect((h * 1000) / s).toBeCloseTo(386.4, 1);
    const g = h - (298 * s) / 1000;
    expect(g).toBeCloseTo(29.54, 1);
    const kp = Math.exp((-g * 1000) / (R * 298));
    expect(kp * 1e6).toBeCloseTo(6.6, 1);
    expect((kp / (0.082 * 298) ** 2) * 1e8).toBeCloseTo(1.11, 1);
    // 11 estaño
    const dHf = 2 * -393.51 - 2 * -110.53 - 14.74;
    expect(dHf).toBeCloseTo(-580.7, 1);
    const dS = 2 * 213.74 + 51.55 - 52.3 - 2 * 197.67;
    expect(dS).toBeCloseTo(31.39, 2);
    const dG = 14.74 - (298 * dS) / 1000;
    expect(dG).toBeCloseTo(5.39, 2);
    expect(14740 / dS).toBeCloseTo(469.6, 1);
    const k1 = Math.exp((-dG * 1000) / (R * 298));
    expect(k1).toBeCloseTo(0.114, 3);
    expect(k1 * Math.exp((-14740 / R) * (1 / 373 - 1 / 298))).toBeCloseTo(0.376, 2);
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
      const dudas = DUDAS_UNI_QUI5.find((d) => d.index === k);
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

  it("test: dudas y motivos de cada pregunta", () => {
    for (const q of TEMA_5) {
      expect(DUDAS_TEMA_5[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_5[q.id]!.map((w) => w === null), q.id).toEqual([0, 1, 2, 3].map((i) => i === q.answer));
    }
  });
});
