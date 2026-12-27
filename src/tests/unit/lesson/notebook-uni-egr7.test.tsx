import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import G01 from "@/components/lesson/notebook/uni-egr/G01LeerConjunto";
import G02 from "@/components/lesson/notebook/uni-egr/G02Roscas";
import G03, { DIANAS3 } from "@/components/lesson/notebook/uni-egr/G03Elementos";
import G04 from "@/components/lesson/notebook/uni-egr/G04Revolucion";
import G05 from "@/components/lesson/notebook/uni-egr/G05Eje";
import G06 from "@/components/lesson/notebook/uni-egr/G06Prismatica";
import G07, { DIANAS7 } from "@/components/lesson/notebook/uni-egr/G07Ajustes";
import { G01_DOUBTS, G02_DOUBTS, G03_DOUBTS, G04_DOUBTS, G05_DOUBTS, G06_DOUBTS, G07_DOUBTS } from "@/components/lesson/notebook/uni-egr/tema7-dudas";
import { ISO, L1, L2, L4, L5, L6, R4, juego, rueda } from "@/components/lesson/notebook/uni-egr/tema7";
import { corregir, resuelta } from "@/components/lesson/notebook/uni-egr/lamina-datos";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-egr/ConjuntosEjercicios";
import { DUDAS_UNI_EGR7 } from "@/lib/tutor/dudas/uni-egr7";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [
  ["egr7-01", G01, G01_DOUBTS], ["egr7-02", G02, G02_DOUBTS], ["egr7-03", G03, G03_DOUBTS], ["egr7-04", G04, G04_DOUBTS],
  ["egr7-05", G05, G05_DOUBTS], ["egr7-06", G06, G06_DOUBTS], ["egr7-07", G07, G07_DOUBTS],
] as const;

describe("University; Expresión Gráfica; Tema 7", () => {
  it("cada hoja se dibuja en todos sus pasos y tiene sus dudas", () => {
    for (const [id, Lesson, doubts] of LESSONS) {
      const ids = doubts.flat().map((d) => d.id);
      expect(new Set(ids).size, id).toBe(ids.length);
      for (let page = 0; page < doubts.length; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const h2 = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getAllByRole("button").some((b) => b.getAttribute("aria-label")?.startsWith(`Hoja ${page + 1}: ${h2}`)), `${id} ${h2}`).toBe(true);
        for (let k = 0; k < 7; k += 1) {
          expect(container.innerHTML, `${id} ${h2}`).not.toMatch(/NaN|undefined|Infinity|katex-error/);
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(screen.queryByRole("button", { name: new RegExp(`^Hoja ${doubts.length + 1}:`) }), id).toBeNull();
        cleanup();
      }
    }
  }, 180_000);

  it("las láminas empiezan sin resolver y su solución aprueba", () => {
    for (const [k, l] of [L1, L2, L4, L5, L6].entries()) {
      expect(corregir(l, { ...l.estadoInicial, checked: true }).ok, `lámina ${k}`).toBe(false);
      expect(corregir(l, { ...resuelta(l), checked: true }).ok, `lámina ${k}`).toBe(true);
    }
  }, 60_000);

  it("las hojas de fichas solo aprueban con cada ficha en su hueco", () => {
    for (const [id, Lesson, dianas] of [["egr7-03", G03, DIANAS3], ["egr7-07", G07, DIANAS7]] as const) {
      openAt(id, 4);
      render(<Lesson />);
      const check = () => {
        fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
        return screen.getByRole("status").getAttribute("data-correct");
      };
      expect(check(), id).toBe("false");
      dianas.forEach((d, k) => {
        fireEvent.click(screen.getByRole("button", { name: `Ficha: ${d.buena}` }));
        fireEvent.click(screen.getByRole("button", { name: new RegExp(`^Hueco ${k + 1}:`) }));
      });
      expect(check(), id).toBe("true");
      cleanup();
    }
  }, 60_000);

  it("las cuentas salen de los datos", () => {
    expect(R4).toEqual({ dp: 60, de: 64, df: 55 });
    expect(rueda(3, 20)).toEqual({ dp: 60, de: 66, df: 52.5 });
    expect(8 - 1.25).toBe(6.75); // broca M8
    expect(20 - 16).toBe(4);
    expect(12 + 2 + 16).toBe(30); // largo del tornillo
    expect(20 + 2.8).toBeCloseTo(22.8); // chavetero del cubo
    expect(182 - (24 + 92 + 22 + 28)).toBe(16);
    expect(24 + 16 + 92 + 22 + 28).toBe(182);
    expect(33 - 11).toBe(22);
    expect(juego(ISO.F8, ISO.h6)).toEqual({ max: 66, min: 20 });
    expect(juego(ISO.H7, ISO.g6)).toEqual({ max: 41, min: 7 });
    expect(juego(ISO.H7, ISO.p6).max).toBeLessThan(0);
  });

  it("ejercicios: trazos, dibujos y una duda por paso", () => {
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          expect(renderHandKatex(p.tex), `${e.title}: ${tex}`).not.toContain("katex-error");
        }
      const dudas = DUDAS_UNI_EGR7.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k]!;
      for (let beat = 0; beat <= e.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML, `${e.title} ${beat}`).not.toMatch(/NaN|undefined/);
        cleanup();
      }
    });
  }, 60_000);
});
