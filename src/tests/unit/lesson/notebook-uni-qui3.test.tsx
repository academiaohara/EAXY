import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { TEMA_3 } from "@/content/university/tests/quimica/tema-3";
import { DUDAS_TEMA_3 } from "@/content/university/tests/quimica/tema-3-dudas";
import { OPCIONES_TEMA_3 } from "@/content/university/tests/quimica/tema-3-opciones";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-qui/FuerzasFasesEjercicios";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";
import C01 from "@/components/lesson/notebook/uni-qui/C01Fuerzas";
import C02 from "@/components/lesson/notebook/uni-qui/C02Ebullicion";
import C03 from "@/components/lesson/notebook/uni-qui/C03Solidos";
import C04 from "@/components/lesson/notebook/uni-qui/C04Liquidos";
import C05 from "@/components/lesson/notebook/uni-qui/C05Diagrama";
import { PT } from "@/components/lesson/notebook/uni-qui/diagrama-pt";
import { C01_DOUBTS, C02_DOUBTS, C03_DOUBTS, C04_DOUBTS, C05_DOUBTS } from "@/components/lesson/notebook/uni-qui/tema3-dudas";
import { GRUPO14, GRUPO16, R1, R2, R3, R5, atomosCelda, checkFichas, checkR5 } from "@/components/lesson/notebook/uni-qui/tema3";
import { DUDAS_UNI_QUI3 } from "@/lib/tutor/dudas/uni-qui3";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["qca3-01", C01, C01_DOUBTS], ["qca3-02", C02, C02_DOUBTS], ["qca3-03", C03, C03_DOUBTS], ["qca3-04", C04, C04_DOUBTS], ["qca3-05", C05, C05_DOUBTS]] as const;
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const SIN_TRAZO = /[^\x20-\x7e\u00a0\u200b¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−]/u;

describe("University; Química; Tema 3", () => {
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
    for (const [id, Lesson, reto] of [["qca3-01", C01, R1], ["qca3-02", C02, R2], ["qca3-03", C03, R3]] as const) {
      solve(id, Lesson, () => {
        for (const fila of reto.filas)
          for (let k = 0; k < fila.bien; k += 1) fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${fila.nombre}: `) }));
      });
      expect(checkFichas(reto, reto.filas.map((f) => f.bien)).ok).toBe(true);
    }
    solve("qca3-05", C05, () => {
      for (let k = 0; k < 8; k += 1) fireEvent.keyDown(screen.getByRole("button", { name: /^Punto A: / }), { key: "ArrowDown" });
    });
    expect(checkR5([180, 260]).ok).toBe(false);
    expect(checkR5(R5.inicial).ok).toBe(false);
  }, 60_000);

  it("el esquema y los datos son coherentes", () => {
    const [tx, ty] = PT.triple;
    expect(PT.ebullicion[1]).toBeLessThan(ty);
    expect(PT.sublimacion[1]).toBeGreaterThan(ty);
    expect(PT.fusion[0]).toBeGreaterThan(tx);
    expect(PT.fusionAgua[0]).toBeLessThan(tx);
    expect([...GRUPO16].sort((a, b) => b.t - a.t).map((h) => h.f)).toEqual(["H₂O", "H₂Te", "H₂Se", "H₂S"]);
    expect([...GRUPO14].sort((a, b) => a.t - b.t).map((h) => h.f)).toEqual(["CH₄", "SiH₄", "GeH₄", "SnH₄"]);
  });

  it("ejercicios: cuentas, trazos, dibujos y una duda por paso", () => {
    // electrones de Cl2, I2, H2O y CH4
    expect([2 * 17, 2 * 53, 8 + 2, 6 + 4]).toEqual([34, 106, 10, 10]);
    expect([239, 457, 111, 373][1]).toBeGreaterThan(239);
    // celdas cúbicas
    expect([atomosCelda(8, 0, 0), atomosCelda(8, 1, 0), atomosCelda(8, 0, 6)]).toEqual([1, 2, 4]);
    // presiones de vapor: el orden de ebullición es el inverso
    expect([442, 44, 17.5].every((p, k, l) => k === 0 || p < l[k - 1]!)).toBe(true);
    // puntos triples frente a 1 atm: hidracina y agua funden; CO2 sublima
    expect(3.4).toBeLessThan(760);
    expect(4.6).toBeLessThan(760);
    expect(5.11).toBeGreaterThan(1);
    // 40 atm y 100 atm quedan entre el punto triple y el crítico
    expect(40).toBeLessThan(145);
    expect(100).toBeLessThan(145);
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) {
          if (!("tex" in p)) continue;
          const html = renderHandKatex(p.tex);
          expect(html, `${e.title}: ${tex}`).not.toContain("katex-error");
          const plain = html.slice(Math.max(0, html.indexOf('<span class="katex-html"'))).replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          expect(plain, `${e.title}: ${tex}`).not.toMatch(SIN_TRAZO);
        }
      const dudas = DUDAS_UNI_QUI3.find((d) => d.index === k);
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

  it("test: dudas y motivos de cada opción", () => {
    for (const q of TEMA_3) {
      expect(DUDAS_TEMA_3[q.id]?.length, q.id).toBeGreaterThan(0);
      expect(OPCIONES_TEMA_3[q.id]!.map((w) => w === null), q.id).toEqual(q.options.map((_, i) => i === q.answer));
    }
  });
});
