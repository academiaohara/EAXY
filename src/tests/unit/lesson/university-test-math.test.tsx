import { describe, expect, it } from "vitest";
import { isHandSpecialChar, renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import katex from "katex";
import { MAQUINAS_ELECTRICAS_DUDAS, MAQUINAS_ELECTRICAS_OPCIONES, MAQUINAS_ELECTRICAS_TEST } from "@/content/university/tests/maquinas-electricas";
import { CALCULO_DUDAS, CALCULO_OPCIONES, CALCULO_TEST } from "@/content/university/tests/calculo";
import { ALGEBRA_LINEAL_DUDAS, ALGEBRA_LINEAL_OPCIONES, ALGEBRA_LINEAL_TEST } from "@/content/university/tests/algebra-lineal";
import { EMPRESA_DUDAS, EMPRESA_OPCIONES, EMPRESA_TEST } from "@/content/university/tests/empresa";
import { FUNDAMENTOS_INFORMATICA_DUDAS, FUNDAMENTOS_INFORMATICA_OPCIONES, FUNDAMENTOS_INFORMATICA_TEST } from "@/content/university/tests/fundamentos-informatica";
import { ESTADISTICA_DUDAS, ESTADISTICA_OPCIONES, ESTADISTICA_TEST } from "@/content/university/tests/estadistica";
import { QUIMICA_DUDAS, QUIMICA_OPCIONES, QUIMICA_TEST } from "@/content/university/tests/quimica";

/** Cada asignatura con su test, sus dudas y sus «¿por qué no?», por tema. */
const SUBJECTS = [
  { test: MAQUINAS_ELECTRICAS_TEST, dudas: MAQUINAS_ELECTRICAS_DUDAS, opciones: MAQUINAS_ELECTRICAS_OPCIONES },
  { test: CALCULO_TEST, dudas: CALCULO_DUDAS, opciones: CALCULO_OPCIONES },
  { test: ALGEBRA_LINEAL_TEST, dudas: ALGEBRA_LINEAL_DUDAS, opciones: ALGEBRA_LINEAL_OPCIONES },
  { test: EMPRESA_TEST, dudas: EMPRESA_DUDAS, opciones: EMPRESA_OPCIONES },
  { test: FUNDAMENTOS_INFORMATICA_TEST, dudas: FUNDAMENTOS_INFORMATICA_DUDAS, opciones: FUNDAMENTOS_INFORMATICA_OPCIONES },
  { test: ESTADISTICA_TEST, dudas: ESTADISTICA_DUDAS, opciones: ESTADISTICA_OPCIONES },
  { test: QUIMICA_TEST, dudas: QUIMICA_DUDAS, opciones: QUIMICA_OPCIONES },
];
const QUESTIONS = SUBJECTS.flatMap((s) => Object.values(s.test).flat());
const DOUBTS = QUESTIONS.flatMap((q) => (q.doubts ?? []).flatMap((section) => section.doubts.map((doubt) => ({ q, at: section.at, doubt }))));

/** Todo lo que se escribe a mano en la pizarra: pasos de la explicación y de cada duda, con su id. */
const TEXTS = [
  ...QUESTIONS.flatMap((q) => q.steps.map((step) => ({ id: q.id, say: step.say, tex: step.tex }))),
  ...DOUBTS.flatMap(({ doubt }) => [
    { id: doubt.id, say: doubt.question, tex: undefined },
    ...doubt.steps.map((step) => ({ id: doubt.id, say: step.say, tex: step.tex })),
    { id: doubt.id, say: doubt.result.say, tex: doubt.result.tex },
  ]),
  ...QUESTIONS.flatMap((q) => (q.optionWhy ?? []).flatMap((why, k) => (why ? [{ id: `${q.id}[${k}]`, say: why, tex: undefined }] : []))),
];

/** Letras que trae Caveat (latin) y signos que la pizarra ya escribe a mano en prosa. */
function isCaveatChar(ch: string): boolean {
  const cp = ch.codePointAt(0)!;
  if (cp >= 0x20 && cp <= 0x7e) return true;
  return " ​¡¿ÁÉÍÓÚÜÑÅØáéíóúüñ°·×÷ªº«»ıˊ…€−".includes(ch);
}

describe("University; fórmulas del test", () => {
  it("frases, dudas y flechas de paso solo usan letras que se escriben a mano", () => {
    // Lo que HandText dibuja a mano (griegas, signos, índices y cargas) lo dice él mismo; las flechas de paso, solo letras de Caveat.
    const handText = (ch: string) => isCaveatChar(ch) || isHandSpecialChar(ch);
    const bad: string[] = [];
    for (const { id, say, tex } of TEXTS) {
      for (const ch of say) if (!handText(ch)) bad.push(`${id}: '${ch}' en «${say}»`);
      for (const m of (tex ?? "").matchAll(/\\paso\{([^}]*)\}/g))
        for (const ch of m[1]!) if (!isCaveatChar(ch)) bad.push(`${id}: '${ch}' en la flecha «${m[1]}»`);
    }
    expect(bad).toEqual([]);
  });

  it("las variables con subíndice en la prosa llevan `_` (R_Fe, X_μ, Φ_máx), para que se escriban como subíndice", () => {
    // Letra o griega, con prima opcional, pegada a un subíndice típico. Las palabras corrientes que encajan se saltan.
    const SUB = "máx|mín|Fe|cc|Rcc|Xcc|cu|Cu|mi|a|μ|σ|0|1|2|3|1n|2n|n|r|s|d|q|m|e|f|L|N|i|ab|bc|ca|2s|20|0n";
    const VARIABLE = new RegExp(`(?<![\\p{L}\\p{N}′'_])[A-ZΦεωσηδλφθ][′']?(?:${SUB})(?![\\p{L}\\p{N}′'])`, "gu");
    const WORDS = new Set(["En", "Un", "Es", "Ese", "Ir", "Ya", "Le", "Se", "Si", "Mi", "Ni", "La", "De", "Da", "Va", "ωs"]);
    // En la hoja de cálculo (tema 7 de Informática), B2 o C3 son celdas: letra y fila, sin subíndice.
    const isCell = (id: string, name: string) => id.startsWith("i7-") && /^[A-Z]\d+$/.test(name);
    const prose = [
      ...TEXTS.map(({ id, say }) => ({ id, text: say })),
      ...TEXTS.flatMap(({ id, tex }) => [...(tex ?? "").matchAll(/\\paso\{([^}]*)\}/g)].map((m) => ({ id, text: m[1]! }))),
    ];
    const bad: string[] = [];
    for (const { id, text } of prose)
      for (const m of text.replace(/\$[^$]*\$/g, "").matchAll(VARIABLE)) if (!WORDS.has(m[0]) && !isCell(id, m[0])) bad.push(`${id}: «${m[0]}» en «${text}»`);
    expect(bad).toEqual([]);
  });

  it("cada pregunta tiene sus «¿por qué?», en pasos que existen y con ids únicos", () => {
    const bad: string[] = [];
    for (const { test, dudas } of SUBJECTS)
      for (const [tema, doubts] of Object.entries(dudas)) {
        const ids = new Set(test[tema]!.map((q) => q.id));
        for (const key of Object.keys(doubts)) if (!ids.has(key)) bad.push(`${tema}: dudas de una pregunta que no existe (${key})`);
      }
    for (const q of QUESTIONS) if (!q.doubts?.some((section) => section.doubts.length > 0)) bad.push(`${q.id}: sin dudas`);
    const seen = new Set<string>();
    for (const { q, at, doubt } of DOUBTS) {
      if (typeof at === "number" && (at < 1 || at > q.steps.length)) bad.push(`${doubt.id}: paso ${at} fuera de la explicación`);
      if (seen.has(doubt.id)) bad.push(`${doubt.id}: id repetido`);
      seen.add(doubt.id);
      if (!doubt.question.startsWith("¿") || !doubt.question.endsWith("?")) bad.push(`${doubt.id}: la duda no es una pregunta`);
      if (doubt.steps.length < 2 || doubt.steps.length > 5) bad.push(`${doubt.id}: ${doubt.steps.length} pasos`);
      if (!doubt.result.say) bad.push(`${doubt.id}: sin conclusión`);
    }
    expect(bad).toEqual([]);
  });

  it("cada opción que no vale tiene su «¿por qué no?», y la correcta no", () => {
    const bad: string[] = [];
    for (const { test, opciones } of SUBJECTS)
      for (const [tema, why] of Object.entries(opciones)) {
        const ids = new Set(test[tema]!.map((q) => q.id));
        for (const key of Object.keys(why)) if (!ids.has(key)) bad.push(`${tema}: opciones de una pregunta que no existe (${key})`);
      }
    for (const q of QUESTIONS) {
      if (!q.optionWhy) {
        bad.push(`${q.id}: sin «¿por qué no?»`);
        continue;
      }
      q.optionWhy.forEach((why, k) => {
        if (k === q.answer && why !== null) bad.push(`${q.id}: la correcta lleva «¿por qué no?»`);
        if (k !== q.answer && !why?.trim()) bad.push(`${q.id}: falta el «¿por qué no?» de la opción ${k}`);
      });
    }
    expect(bad).toEqual([]);
  });

  it("la explicación no añade un paso final que solo repita cuál es la respuesta correcta", () => {
    const bad = QUESTIONS.filter((q) =>
      q.steps.some((step) => /^Por eso, la respuesta correcta es\b/i.test(step.say)),
    ).map((q) => q.id);
    expect(bad).toEqual([]);
  });

  it("todo símbolo de las fórmulas de la explicación y de las dudas tiene trazo manuscrito", () => {
    const bad: string[] = [];
    for (const { id, tex } of TEXTS) {
      {
        if (!tex) continue;
        const q = { id };
        for (const piece of splitHandMath(tex)) {
          if (!("tex" in piece)) continue;
          const html = renderHandKatex(piece.tex);
          if (html.includes("katex-error")) bad.push(`${q.id}: TeX con error \`${piece.tex}\``);
          const start = html.indexOf('<span class="katex-html"');
          if (start === -1) continue;
          const visual = html.slice(start);
          for (const svg of visual.matchAll(/<svg\b([^>]*)>/g)) {
            if (!/data-hand-glyph=|pz-sqrt-bar|pz-overarrow-head/.test(svg[1]!)) bad.push(`${q.id}: SVG de imprenta en \`${piece.tex}\``);
          }
          if (/<span class="delimsizing size[1-4]"[^>]*>[^<]+<\/span>/.test(visual)) bad.push(`${q.id}: delimitador de imprenta en \`${piece.tex}\``);
          const plain = visual.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, "");
          for (const ch of plain) if (!isCaveatChar(ch)) bad.push(`${q.id}: '${ch}' sin trazo en \`${piece.tex}\``);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("enunciados y opciones: fórmulas entre $…$ que compilan y sin símbolos sueltos fuera de ellas", () => {
    const bad: string[] = [];
    for (const q of QUESTIONS) {
      for (const text of [q.q, ...q.options]) {
        const parts = text.split("$");
        if (parts.length % 2 === 0) {
          bad.push(`${q.id}: $ sin cerrar en «${text}»`);
          continue;
        }
        parts.forEach((part, k) => {
          if (k % 2 === 1) {
            try {
              katex.renderToString(part, { throwOnError: true });
            } catch {
              bad.push(`${q.id}: TeX con error «${part}»`);
            }
          } else if (/[₀-₉²³√Φφδμσεηλω≈≤≥]|\b[A-Z]_[A-Za-z0-9{]/.test(part)) {
            bad.push(`${q.id}: fórmula fuera de $…$ en «${part}»`);
          }
        });
      }
    }
    expect(bad).toEqual([]);
  });
});
