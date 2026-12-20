import { describe, expect, it } from "vitest";
import { MAQUINAS_ELECTRICAS_TEST } from "@/content/university/tests/maquinas-electricas";
import { CALCULO_TEST } from "@/content/university/tests/calculo";
import type { TestQuestion } from "@/content/university/tests/types";

const QUESTIONS = [MAQUINAS_ELECTRICAS_TEST, CALCULO_TEST].flatMap((test) => Object.values(test).flat());

/** Longitud que se ve: sin los `$` de las fórmulas y con cada orden de TeX como una letra. */
const visible = (s: string) => s.replace(/\$/g, "").replace(/\\[a-zA-Z]+/g, "x").length;
const firstWord = (s: string) => s.trim().split(/\s+/)[0]!.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
/** Forma de una opción: cada número es «9» y cada palabra «a» (para ver «Unos 173 kVA» entre «200 kVA», «150 kVA»…). */
const shape = (s: string) => s.replace(/\d+([.,]\d+)?/g, "9").replace(/\s+/g, " ").replace(/\p{L}+/gu, "a");

const distractors = (q: TestQuestion) => q.options.filter((_, i) => i !== q.answer);

/** La correcta es la única distinta y las otras tres son iguales entre sí. */
const oddOneOut = (q: TestQuestion, f: (s: string) => string) => {
  const others = distractors(q).map(f);
  return others.every((x) => x === others[0]) && f(q.options[q.answer]) !== others[0];
};

describe("University; las opciones del test no delatan la correcta", () => {
  it("la correcta no es claramente más larga que todas las demás", () => {
    const bad = QUESTIONS.filter((q) => {
      const right = visible(q.options[q.answer]);
      const longest = Math.max(...distractors(q).map(visible));
      return right > longest * 1.3 && right - longest >= 12;
    }).map((q) => q.id);
    expect(bad).toEqual([]);
  });

  it("la correcta es la más larga en pocas más preguntas de las que tocaría por azar (una de cada cuatro)", () => {
    const longest = QUESTIONS.filter((q) => visible(q.options[q.answer]) > Math.max(...distractors(q).map(visible))).length;
    expect(longest / QUESTIONS.length).toBeLessThanOrEqual(0.35);
  });

  it("la correcta no empieza distinto que las otras tres («Al…, Al…, Al…, Un…»)", () => {
    expect(QUESTIONS.filter((q) => oddOneOut(q, firstWord)).map((q) => q.id)).toEqual([]);
  });

  it("en las numéricas, la correcta se escribe igual que las demás (mismas unidades y forma)", () => {
    const numeric = QUESTIONS.filter((q) => q.options.every((o) => /\d/.test(o)));
    expect(numeric.filter((q) => oddOneOut(q, shape)).map((q) => q.id)).toEqual([]);
  });
});
