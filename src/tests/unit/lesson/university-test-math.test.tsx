import { describe, expect, it } from "vitest";
import { renderHandKatex, splitHandMath } from "@/components/lesson/notebook/ejercicios/hand-math";
import katex from "katex";
import { MAQUINAS_ELECTRICAS_DUDAS, MAQUINAS_ELECTRICAS_OPCIONES, MAQUINAS_ELECTRICAS_TEST } from "@/content/university/tests/maquinas-electricas";

const QUESTIONS = Object.values(MAQUINAS_ELECTRICAS_TEST).flat();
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
  return " ​¡¿ÁÉÍÓÚÜÑáéíóúüñ°·×÷ªº«»ıˊ…€−".includes(ch);
}

describe("University · fórmulas del test", () => {
  it("frases, dudas y flechas de paso solo usan letras que se escriben a mano", () => {
    // HandText dibuja a mano estas griegas, signos y subíndices; las flechas de paso, solo letras de Caveat.
    const handText = (ch: string) => isCaveatChar(ch) || "ΦφδεημλωΔσπαθΩ√≈≤≥→⇒′₀₁₂₃₄₅₆₇₈₉²³".includes(ch);
    const bad: string[] = [];
    for (const { id, say, tex } of TEXTS) {
      for (const ch of say) if (!handText(ch)) bad.push(`${id}: '${ch}' en «${say}»`);
      for (const m of (tex ?? "").matchAll(/\\paso\{([^}]*)\}/g))
        for (const ch of m[1]!) if (!isCaveatChar(ch)) bad.push(`${id}: '${ch}' en la flecha «${m[1]}»`);
    }
    expect(bad).toEqual([]);
  });

  it("cada pregunta tiene sus «¿por qué?», en pasos que existen y con ids únicos", () => {
    const bad: string[] = [];
    for (const [tema, doubts] of Object.entries(MAQUINAS_ELECTRICAS_DUDAS)) {
      const ids = new Set(MAQUINAS_ELECTRICAS_TEST[tema]!.map((q) => q.id));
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
    for (const [tema, why] of Object.entries(MAQUINAS_ELECTRICAS_OPCIONES)) {
      const ids = new Set(MAQUINAS_ELECTRICAS_TEST[tema]!.map((q) => q.id));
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
