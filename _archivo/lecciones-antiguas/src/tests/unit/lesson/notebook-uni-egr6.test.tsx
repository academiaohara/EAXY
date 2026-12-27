import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import F01 from "@/components/lesson/notebook/uni-egr/F01CotasNecesarias";
import F02 from "@/components/lesson/notebook/uni-egr/F02Simbolos";
import F03 from "@/components/lesson/notebook/uni-egr/F03DondePonerlas";
import F04 from "@/components/lesson/notebook/uni-egr/F04LaminaCompleta";
import { clave, corregirAcotar, grupos, type Acotar } from "@/components/lesson/notebook/uni-egr/acotar-datos";
import { L1, L2, L3, L4, LAMINAS, PALANCA_SOL } from "@/components/lesson/notebook/uni-egr/tema6";
import { F01_DOUBTS, F02_DOUBTS, F03_DOUBTS, F04_DOUBTS } from "@/components/lesson/notebook/uni-egr/tema6-dudas";
import { limites } from "@/components/lesson/notebook/uni-egr/pieza";
import type { CotaDe } from "@/components/lesson/notebook/uni-egr/vistas";
import { EXERCISES, FIGURES } from "@/components/lesson/notebook/ejercicios/uni-egr/AcotacionEjercicios";
import { DUDAS_UNI_EGR6 } from "@/lib/tutor/dudas/uni-egr6";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));
const LESSONS = [["egr6-01", F01, F01_DOUBTS], ["egr6-02", F02, F02_DOUBTS], ["egr6-03", F03, F03_DOUBTS], ["egr6-04", F04, F04_DOUBTS]] as const;

/** Solución de cada lámina: id de medida (con su primer sitio). La misma va al manifiesto. */
const SOL: [string, Acotar, string[]][] = [
  ["egr6-01", L1, ["x90", "x30", "x65", "z40", "z15", "y50", "d14"]],
  ["egr6-02", L2, ["x40", "x14", "d80", "d44", "d20", "D62", "t4", "ch"]],
  ["egr6-03", L3, ["x100", "x76", "d36", "d20", "d10", "z45", "z12", "y60"]],
  ["egr6-04", L4, PALANCA_SOL],
];
const puestas = (a: Acotar, ids: string[]) => ids.map((id) => clave(a.medidas.find((m) => m.id === id)!, 0));
const texto = (c: CotaDe) => {
  if ("r" in c) return c.texto ?? `${c.t === "diam" ? "Ø" : "R"}${c.t === "diam" ? 2 * c.r : c.r}`;
  return c.texto ?? `${c.pre ?? ""}${Math.round(Math.abs(c.t === "h" ? c.a[0] - c.de[0] : c.a[1] - c.de[1]) * 10) / 10}`;
};

describe("University; Expresión Gráfica; Tema 6", () => {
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

  it("la corrección: falta, sobra, repetida, cadena cerrada y mal puesta", () => {
    for (const [id, a, sol] of SOL) {
      const bien = puestas(a, sol);
      expect(corregirAcotar(a, { cotas: bien }).ok, id).toBe(true);
      expect(corregirAcotar(a, { cotas: [] }).ok, id).toBe(false);
      for (const c of bien) expect(corregirAcotar(a, { cotas: bien.filter((x) => x !== c) }).ok, `${id} sin ${c}`).toBe(false);
      for (const m of a.medidas)
        m.lados.forEach((l, k) => {
          const c = clave(m, k);
          if (bien.includes(c)) return;
          if (m.mal || l.mal) {
            const otra = [...bien.filter((x) => !x.startsWith(`${m.id}@`)), c];
            expect(corregirAcotar(a, { cotas: otra }).juicio[c], `${id} ${c}`).toBe(m.mal ? "sobra" : "mal");
          } else if (sol.includes(m.id)) {
            expect(corregirAcotar(a, { cotas: [...bien, c] }).ok, `${id} repetida ${c}`).toBe(false);
            expect(corregirAcotar(a, { cotas: [...bien.filter((x) => !x.startsWith(`${m.id}@`)), c] }).ok, `${id} otro sitio ${c}`).toBe(true);
          } else expect(corregirAcotar(a, { cotas: [...bien, c] }).juicio, `${id} cadena ${c}`).toSatisfy((j: Record<string, string>) => Object.values(j).includes("sobra"));
        });
    }
  });

  it("la lámina se resuelve poniendo cotas", () => {
    for (const [k, [id, a, sol]] of SOL.entries()) {
      const [, Lesson, doubts] = LESSONS[k]!;
      openAt(id, doubts.length - (id === "egr6-04" ? 2 : 1));
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      const check = () => {
        fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
        return screen.getByRole("status").getAttribute("data-correct");
      };
      expect(check(), id).toBe("false");
      for (const medida of sol) {
        const m = a.medidas.find((x) => x.id === medida)!;
        fireEvent.click(screen.getByRole("button", { name: `Medida: ${m.nombre}` }));
        fireEvent.click(screen.getByRole("button", { name: `Poner en: ${m.lados[0]!.donde}` }));
      }
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    }
  }, 120_000);

  it("ejercicios: cotas recalculadas, sin cadenas cerradas, dibujos y una duda por paso", () => {
    const ESPERADO = [
      ["80", "36", "44", "14", "36", "20"],
      ["70", "50", "40", "12", "14", "48", "Ø12"],
      ["30", "12", "Ø100", "Ø60", "Ø36", "10", "Ø24", "Ø80", "6 × Ø11"],
      ["Ø46", "40", "M16", "18", "30"],
      ["34", "12", "Ø40", "Ø22", "84", "2 × Ø12", "R14", "R28"],
      ["60", "12", "50", "16", "50", "R22", "Ø24", "36", "34", "2 × Ø10"],
      ["108", "16", "Ø76", "Ø52", "Ø32"],
      ["100", "Ø48", "Ø24", "Ø28", "Ø12", "36", "20", "12"],
      ["90", "56", "52", "16", "Ø48", "Ø32", "Ø18", "18", "66", "2 × Ø11"],
    ];
    expect(54 / 108).toBe(0.5);
    expect([38, 26, 16].map((v) => v * 2)).toEqual([76, 52, 32]);
    LAMINAS.forEach((l, k) => {
      const cotas = l.pasos.flatMap((p) => p.cotas ?? []);
      expect(cotas.map(texto), EXERCISES[k]!.title).toEqual(ESPERADO[k]);
      // Cada cota lineal (no diámetro) une dos niveles de un eje: no puede haber ciclos.
      const u = grupos();
      for (const c of cotas) {
        if ("r" in c || c.pre || c.texto) continue;
        const eje = c.t === "h" ? (c.vista === "perfil" ? "y" : "x") : c.vista === "planta" ? "y" : "z";
        const i = c.t === "h" ? 0 : 1;
        const signo = c.vista === "perfil" && c.t === "h" ? -1 : 1;
        expect(u.une(`${eje}:${signo * c.de[i]}`, `${eje}:${signo * c.a[i]}`), `${EXERCISES[k]!.title} ${texto(c)}`).toBe(true);
      }
      expect(limites(l.modelo)[0].every(Number.isFinite)).toBe(true);
    });
    EXERCISES.forEach((e, k) => {
      for (const { tex = "" } of e.steps)
        for (const p of splitHandMath(tex)) if ("tex" in p) expect(renderHandKatex(p.tex)).not.toContain("katex-error");
      const dudas = DUDAS_UNI_EGR6.find((d) => d.index === k);
      expect(dudas?.sections.map((x) => x.at), e.title).toEqual(e.steps.map((_, i) => i + 1));
      dudas!.sections.forEach((x) => x.doubts.forEach((d) => d.steps.forEach((p) => expect(p.say, d.id).toMatch(/(?<!\p{L})(nos|\p{L}+(amos|emos|imos))(?!\p{L})/iu))));
      const Figure = FIGURES[k]!;
      for (let beat = 0; beat <= e.steps.length; beat += 1) {
        expect(render(<Figure beat={beat} />).container.innerHTML).not.toMatch(/NaN|undefined/);
        cleanup();
      }
    });
  }, 120_000);
});
