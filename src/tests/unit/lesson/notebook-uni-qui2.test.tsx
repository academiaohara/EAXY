import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import B01 from "@/components/lesson/notebook/uni-qui/B01Numeros";
import B02 from "@/components/lesson/notebook/uni-qui/B02Configuracion";
import B03 from "@/components/lesson/notebook/uni-qui/B03Periodicas";
import B04 from "@/components/lesson/notebook/uni-qui/B04Enlace";
import B05 from "@/components/lesson/notebook/uni-qui/B05Lewis";
import B06 from "@/components/lesson/notebook/uni-qui/B06Geometria";
import { B01_DOUBTS, B02_DOUBTS, B03_DOUBTS, B04_DOUBTS, B05_DOUBTS, B06_DOUBTS } from "@/components/lesson/notebook/uni-qui/tema2-dudas";
import { R5_INICIAL, checkR2, checkR3, checkR5, checkR6, electronesR5 } from "@/components/lesson/notebook/uni-qui/tema2";
import { forma } from "@/components/lesson/notebook/uni-qui/geometria";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-qui/AtomoEnlaceEjercicios";
import { DUDAS_UNI_QUI2 } from "@/lib/tutor/dudas/uni-qui2";
import { TEMA_2 } from "@/content/university/tests/quimica/tema-2";
import { DUDAS_TEMA_2 } from "@/content/university/tests/quimica/tema-2-dudas";
import { OPCIONES_TEMA_2 } from "@/content/university/tests/quimica/tema-2-opciones";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["qca2-01", B01, B01_DOUBTS], ["qca2-02", B02, B02_DOUBTS], ["qca2-03", B03, B03_DOUBTS],
  ["qca2-04", B04, B04_DOUBTS], ["qca2-05", B05, B05_DOUBTS], ["qca2-06", B06, B06_DOUBTS],
] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: string | RegExp, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Química; Tema 2", () => {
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

  it("los retos se resuelven manipulando el dibujo", () => {
    const solve = (id: string, Lesson: () => React.ReactNode, page: number, act: () => void) => {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      act();
      expect(check(), id).toBe("true");
      cleanup(); localStorage.clear();
    };
    solve("qca2-02", B02, B02_DOUBTS.length - 1, () => {
      // 3s lleno; 3p: un par y dos electrones sueltos
      const cajas = () => screen.getAllByRole("button", { name: /caja \d/ });
      const veces = [3, 3, 1, 1, 0];
      veces.forEach((n, i) => { for (let k = 0; k < n; k += 1) fireEvent.click(cajas()[i]!); });
    });
    solve("qca2-03", B03, B03_DOUBTS.length - 1, () => ["O", "S", "Mg", "K"].forEach((a) => press(`Átomo ${a}`)));
    solve("qca2-05", B05, B05_DOUBTS.length - 1, () => {
      press("Enlace izquierdo"); press("Enlace derecho"); press("Pares del O izquierdo", 2); press("Pares del O derecho", 2);
    });
    solve("qca2-06", B06, B06_DOUBTS.length - 1, () => { press("Pares libres"); press("Átomos unidos", 2); });
  }, 60_000);

  it("los retos tienen una sola solución", () => {
    const orbitales = [0, 1, 2, 3];
    let buenas = 0;
    for (const a of orbitales) for (const b of orbitales) for (const c of orbitales) for (const d of orbitales) for (const e of orbitales) if (checkR2([a, b, c, d, e]).ok) buenas += 1;
    expect(buenas).toBe(6); // tres posiciones para el par y dos espines para los sueltos
    expect(checkR3(["K", "Mg", "S", "O"]).ok).toBe(false);
    const co2 = [];
    for (const b1 of [1, 2, 3]) for (const b2 of [1, 2, 3]) for (const p1 of [0, 1, 2, 3]) for (const pc of [0, 1, 2]) for (const p2 of [0, 1, 2, 3])
      if (checkR5({ b1, b2, p1, pc, p2 }).ok) co2.push([b1, b2, p1, pc, p2]);
    expect(co2).toEqual([[2, 2, 2, 0, 2]]);
    expect(electronesR5(R5_INICIAL)).toBe(4);
    expect(checkR6(2, 0).ok).toBe(false);
    expect(forma(4, 1)?.nombre).toBe("balancín");
  });

  it("ejercicios: cuentas, trazos, dibujos y una duda por paso", () => {
    expect([50 - 24, 24 - 2, 2 * 1 + 1, 2 * 3]).toEqual([26, 22, 3, 6]);
    expect([12 - 2, 11 - 1, 10]).toEqual([10, 10, 10]);
    expect([50 - 36 - 10, 2 + 2]).toEqual([4, 4]);
    expect([11 - 1, 19 - 1, 17 + 1, 16 + 2, 34 + 2]).toEqual([10, 18, 18, 18, 36]);
    expect([5 + 3, 6 + 6 * 7, 1 + 7, 6 + 4 * 7, 2 * 7, 4 + 4 * 7]).toEqual([8, 48, 8, 34, 14, 32]);
    expect([5 + 6 + 7, 6 - 4 - 2, 5 - 2 - 3, 7 - 6 - 1]).toEqual([18, 0, 0, 0]);
    expect([6 + 4 * 6 + 2, 6 + 2 * 6, 2 + 6]).toEqual([32, 18, 8]);
    const M = 32 + 4 * 19;
    expect((32 / M) * 100).toBeCloseTo(29.6, 1);
    expect((76 / M) * 100).toBeCloseTo(70.4, 1);
    const cl = 100 - 27.22 - 3.92;
    expect(cl).toBeCloseTo(68.86, 2);
    const [n, h, c] = [27.22 / 14, 3.92 / 1, cl / 35.5];
    expect([n, c]).toEqual([expect.closeTo(1.94, 2), expect.closeTo(1.94, 2)]);
    expect(h / n).toBeCloseTo(2, 1);
    expect(14 + 2 + 35.5).toBeCloseTo(51.58, 0);
    expect(5 + 2 + 7).toBe(14);
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_QUI2.find((d) => d.index === k);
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
    expect(new Set(EXERCISES.map((e) => e.lesson))).toEqual(new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]));
  });

  it("test: dudas y motivos de cada opción", () => {
    expect(TEMA_2.length).toBeGreaterThanOrEqual(12);
    for (const t of TEMA_2) {
      expect(DUDAS_TEMA_2[t.id]?.length, t.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_2[t.id]?.map((w) => w === null), t.id).toEqual([0, 1, 2, 3].map((i) => i === t.answer));
    }
  });
});
