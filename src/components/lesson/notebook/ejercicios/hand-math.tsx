"use client";

import katex from "katex";
import { Fragment, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { hasEquationRelation, peekImmediateClause } from "../formula-split";

/**
 * Cuentas de la pizarra con todos los signos «a mano». La letra manuscrita
 * (Caveat) no trae flechas, letras griegas, conjuntos ni signos matemáticos
 * como ≤, ≈, ≠, ∈, ∉, ∩, ∪, ∞, ⊥, ∘, ±, ∼, ⇌, ∝, ℝ, α, β, χ, π, Δ, λ, μ, σ, ′, ∗, ∑, ∏ o ∫:
 * los operadores sueltos se sustituyen por `<HandSign>`, □/·/×/÷/| se
 * reescriben en TeX y cualquier otro símbolo dentro de KaTeX se sustituye por
 * su glifo SVG manuscrito en `renderHandKatex`.
 *
 * `\cancel{…}` tacha en rojo, con una raya diagonal a mano, lo que se va arriba y abajo.
 * `\paso{texto}` entre dos expresiones dibuja una flecha morada de paso
 * («de esto sale esto»); al pasar por encima o pulsarla dice qué se ha hecho.
 */

export type HandSymbol = "implies" | "to" | "iff" | "approx" | "le" | "ge" | "neq" | "in" | "notin";

const COMMANDS: Record<string, HandSymbol> = {
  Rightarrow: "implies",
  Longrightarrow: "implies",
  implies: "implies",
  rightarrow: "to",
  to: "to",
  longrightarrow: "to",
  Leftrightarrow: "iff",
  iff: "iff",
  approx: "approx",
  le: "le",
  leq: "le",
  ge: "ge",
  geq: "ge",
  ne: "neq",
  neq: "neq",
  in: "in",
  notin: "notin",
};

export type HandPiece = { tex: string } | { symbol: HandSymbol } | { step: string };

const DELIMITER_PREFIXES = new Set([
  "left",
  "right",
  "middle",
  "big",
  "Big",
  "bigg",
  "Bigg",
  "bigl",
  "bigr",
  "Bigl",
  "Bigr",
  "biggl",
  "biggr",
  "Biggl",
  "Biggr",
]);

function readBraced(tex: string, start: number): number {
  let depth = 0;
  for (let i = start; i < tex.length; i++) {
    if (tex[i] === "\\") {
      i += 1;
      continue;
    }
    if (tex[i] === "{") depth += 1;
    else if (tex[i] === "}" && --depth === 0) return i + 1;
  }
  return tex.length;
}

/**
 * Reescribe barras `|`, `\lvert`, `\rvert`, `\vert` y `\mid` a `\text{|}` para
 * que usen la barra ASCII de Caveat en lugar de `∣` (U+2223), respetando
 * `\begin{array}{...}`, delimitadores con tamaño (`\left|`, `\big|`), `\|` y
 * bloques `\text{...}` / `\textrm{...}` ya existentes.
 */
function replaceHandBars(tex: string): string {
  let out = "";
  for (let i = 0; i < tex.length; i++) {
    const ch = tex[i]!;
    if (ch === "\\") {
      const name = /^[a-zA-Z]+/.exec(tex.slice(i + 1))?.[0];
      if (!name) {
        out += ch + (tex[i + 1] ?? "");
        i += 1;
        continue;
      }
      const afterName = i + 1 + name.length;

      if (name === "begin" && tex.slice(afterName).startsWith("{array}")) {
        let j = afterName + "{array}".length;
        while (tex[j] === " ") j += 1;
        if (tex[j] === "{") j = readBraced(tex, j);
        out += tex.slice(i, j);
        i = j - 1;
        continue;
      }

      if (name === "text" || name === "textrm") {
        let j = afterName;
        while (tex[j] === " ") j += 1;
        if (tex[j] === "{") {
          j = readBraced(tex, j);
          out += tex.slice(i, j);
          i = j - 1;
          continue;
        }
      }

      if (DELIMITER_PREFIXES.has(name)) {
        let j = afterName;
        while (tex[j] === " ") j += 1;
        if (tex[j] === "\\") {
          const delimName = /^[a-zA-Z]+/.exec(tex.slice(j + 1))?.[0];
          j += delimName ? 1 + delimName.length : Math.min(2, tex.length - j);
        } else if (j < tex.length) {
          j += 1;
        }
        out += tex.slice(i, j);
        i = j - 1;
        continue;
      }

      if (name === "mid") {
        out += String.raw`\mathrel{\text{|}}`;
        i = afterName - 1;
        continue;
      }

      if (name === "lvert" || name === "rvert" || name === "vert") {
        out += String.raw`\text{|}`;
        i = afterName - 1;
        continue;
      }

      out += `\\${name}`;
      i = afterName - 1;
      continue;
    }

    if (ch === "|") {
      out += String.raw`\text{|}`;
      continue;
    }

    out += ch;
  }
  return out;
}

/** □ como hueco recuadrado, ° de Caveat, punto de multiplicar dibujado, ×/÷ y barras | con el trazo de la letra manuscrita. */
export function handTex(tex: string): string {
  return replaceHandBars(tex)
    .replace(/\^(?:\{\\circ\}|\\circ(?![a-zA-Z]))/g, String.raw`\text{°}`)
    .replace(/\\square(?![a-zA-Z])/g, String.raw`\boxed{\phantom{0}}`)
    .replace(/\\cdot(?![a-zA-Z])/g, String.raw`\mathbin{⋅}`)
    .replace(/\\times(?![a-zA-Z])/g, String.raw`\mathbin{\text{×}}`)
    .replace(/\\div(?![a-zA-Z])/g, String.raw`\mathbin{\text{÷}}`);
}

/**
 * Sumatorio (o producto, integral, unión…) con índices debajo: `\sum_j x_{ij} \le a_i`. Su caja es alta por abajo y,
 * si el ≤ y lo de la derecha se dibujaran aparte, quedarían centrados con ella y no en la línea de la letra. En ese
 * caso la expresión entera va en un solo KaTeX y los signos se cambian por sus glifos a mano dentro de él.
 */
const BIG_OPERATOR_WITH_LIMITS = /\\(?:sum|prod|coprod|int|iint|oint|bigcup|bigcap)(?![a-zA-Z])\s*(?:\\limits\s*)?[_^]/;

/** Parte la cuenta por los signos sueltos (fuera de llaves y de entornos) que hay que dibujar a mano. */
export function splitHandMath(tex: string): HandPiece[] {
  const pieces: HandPiece[] = [];
  const keepRelations = BIG_OPERATOR_WITH_LIMITS.test(tex);
  let depth = 0;
  let env = 0;
  let current = "";
  for (let i = 0; i < tex.length; i++) {
    const ch = tex[i]!;
    if (ch === "\\") {
      const name = /^[a-zA-Z]+/.exec(tex.slice(i + 1))?.[0];
      if (name === "paso" && depth === 0) {
        // \paso{explicación}: flecha de paso con su explicación (las llaves son texto, no TeX).
        let j = i + 1 + name.length;
        while (tex[j] === " ") j += 1;
        let note = "";
        if (tex[j] === "{") {
          let level = 0;
          let k = j;
          for (; k < tex.length; k++) {
            if (tex[k] === "{") level += 1;
            if (tex[k] === "}" && --level === 0) break;
          }
          note = tex.slice(j + 1, k).trim();
          j = k + 1;
        }
        if (current.trim()) pieces.push({ tex: current });
        pieces.push({ step: note });
        current = "";
        i = j - 1;
        continue;
      }
      if (name) {
        if (name === "begin") env += 1;
        if (name === "end") env = Math.max(0, env - 1);
        const symbol = COMMANDS[name];
        if (symbol && depth === 0 && env === 0 && !keepRelations) {
          if (current.trim()) pieces.push({ tex: current });
          pieces.push({ symbol });
          current = "";
        } else current += `\\${name}`;
        i += name.length;
        continue;
      }
      current += ch + (tex[i + 1] ?? "");
      i += 1;
      continue;
    }
    if (ch === "{") depth += 1;
    if (ch === "}") depth -= 1;
    current += ch;
  }
  if (current.trim()) pieces.push({ tex: current });
  return pieces.map((piece) => ("tex" in piece ? { tex: handTex(piece.tex) } : piece));
}

const HAND_STROKE = 1.7;

const SHAPES: Record<HandSymbol, { w: number; d: string; label: string }> = {
  implies: {
    w: 32,
    d: "M2.5,7.9 Q14,7.1 25,7.5 M2.5,13.1 Q14,12.4 25,12.8 M21,4 Q25.2,7.1 29.2,10.2 Q25.2,13.2 20.6,16.4",
    label: "implica",
  },
  to: {
    w: 30,
    d: "M2.5,11.6 Q14.5,10.1 26.8,9.8 M20.8,5.8 Q24.2,8.1 27.3,9.7 M27.2,9.8 Q23.8,12.1 20.4,14.9",
    label: "da",
  },
  iff: {
    w: 38,
    d: "M8.2,7.9 Q19,7.1 29.8,7.5 M8.2,13.1 Q19,12.4 29.8,12.8 M11.4,4 Q7.1,7.1 3.2,10.2 Q7.1,13.2 11.6,16.4 M26.6,4 Q30.9,7.1 34.8,10.2 Q30.9,13.2 26.4,16.4",
    label: "equivale a",
  },
  approx: { w: 26, d: "M3,8 Q7.5,3.6 12.5,7.6 T23,7.2 M3,14.2 Q7.5,9.8 12.5,13.8 T23,13.4", label: "aproximadamente" },
  le: { w: 22, d: "M18.5,2.8 L4,8.6 L18.5,13.6 M4,17.6 Q11,17 18.5,17.3", label: "menor o igual que" },
  ge: { w: 22, d: "M3.5,2.8 L18,8.6 L3.5,13.6 M3.5,17.3 Q11,17 18,17.6", label: "mayor o igual que" },
  neq: { w: 24, d: "M3,7.6 Q12,7 21,7.4 M3,13.4 Q12,12.9 21,13.2 M15.5,2.5 Q12.4,10 8.6,18", label: "distinto de" },
  in: {
    w: 20,
    d: "M16.5,4.2 C10,3.6 3.8,5.8 3.6,10.3 C3.4,15.2 9.5,16.9 16.2,16.2 M4.2,10.3 Q10,9.7 15.5,10.1",
    label: "pertenece a",
  },
  notin: {
    w: 22,
    d: "M17.5,4.2 C11,3.6 4.8,5.8 4.6,10.3 C4.4,15.2 10.5,16.9 17.2,16.2 M5.2,10.3 Q11,9.7 16.5,10.1 M15.2,2.2 Q11.2,10.2 6.8,18.2",
    label: "no pertenece a",
  },
};

type InlineGlyph = { name: string; w: number; h: number; va: number; d: string };

const INLINE_GLYPHS: Record<string, InlineGlyph> = {
  "∩": { name: "cap", w: 18, h: 0.78, va: -0.08, d: "M3.2,16.4 L3.8,9.2 C4.2,4.4 13.8,4.2 14.4,9.2 L14.8,16.2" },
  "∪": { name: "cup", w: 18, h: 0.78, va: -0.08, d: "M3.2,4.2 L3.8,11.2 C4.3,16.2 13.7,16.4 14.4,11.2 L14.8,4.0" },
  "⟨": { name: "langle", w: 10, h: 1.05, va: -0.22, d: "M7.6,1.6 Q4.6,6.4 2.6,10.2 Q4.8,14.0 7.8,18.6" },
  "⟩": { name: "rangle", w: 10, h: 1.05, va: -0.22, d: "M2.4,1.6 Q5.4,6.4 7.4,10.2 Q5.2,14.0 2.2,18.6" },
  "⊕": { name: "oplus", w: 20, h: 0.86, va: -0.12, d: "M10,3.4 C5.6,3.2 3.2,6.6 3.4,10.2 C3.6,14.2 6.6,16.8 10.2,16.6 C14.2,16.4 16.8,13.4 16.6,9.8 C16.4,6.0 13.6,3.4 10,3.4 M10,4.2 L10.1,15.8 M4.2,10.1 L15.8,9.9" },
  "∞": {
    name: "infty",
    w: 28,
    h: 0.68,
    va: -0.06,
    d: "M14,10.2 C10.8,5.2 4.2,5.0 3.6,10.0 C3.2,14.8 9.8,15.2 14,10.2 C17.8,5.4 24.4,5.0 24.6,9.8 C24.8,14.8 18.2,15.0 14,10.2",
  },
  // Ángulo de un fasor (1,9 ∠ 28°): trazo inclinado y base, como se escribe a mano.
  "∠": { name: "angle", w: 18, h: 0.84, va: -0.06, d: "M15.4,3.0 Q9.2,9.6 2.8,16.4 Q9.4,16.0 16.2,16.5" },
  "⊥": { name: "perp", w: 18, h: 0.84, va: -0.06, d: "M9.4,3.2 Q9,9.6 8.8,16.4 M2.5,16.6 Q9,16.1 15.6,16.5" },
  "∘": {
    name: "circ",
    w: 14,
    h: 0.56,
    va: 0.04,
    d: "M7.4,5.2 C4.0,5.0 3.2,10.8 5.2,13.4 C7.4,15.6 11.4,13.6 11.2,9.4 C11.0,6.2 9.2,5.3 7.4,5.2",
  },
  "±": {
    name: "pm",
    w: 18,
    h: 0.88,
    va: -0.1,
    d: "M9.3,3.2 Q9,7.6 8.8,12.0 M3.4,7.8 Q9,7.3 14.8,7.6 M3.4,15.8 Q9,15.2 14.8,15.6",
  },
  "∼": { name: "sim", w: 24, h: 0.62, va: 0.02, d: "M2.5,11.4 Q7.2,5.4 12.0,10.2 T21.6,9.4" },
  "′": { name: "prime", w: 8, h: 0.72, va: 0.05, d: "M5.4,3.2 Q4.2,8.4 2.8,13.4" },
  "∗": { name: "ast", w: 16, h: 0.72, va: 0.02, d: "M8.2,3.4 L7.8,16.6 M2.8,6.8 L13.2,13.2 M13.2,6.8 L2.8,13.2" },
  "∑": { name: "sum", w: 18, h: 1.45, va: -0.35, d: "M15.4,3.4 Q9.4,2.8 3.0,3.2 L10.2,10.0 L2.8,16.8 Q9.6,16.4 15.6,16.8" },
  "∫": {
    name: "int",
    w: 14,
    h: 1.85,
    va: -0.45,
    d: "M11.6,3.0 C9.6,1.8 7.8,3.6 7.4,7.6 L6.2,13.6 C5.8,17.2 4.2,18.4 2.4,17.2",
  },
  // «Para todo» de las restricciones con índices (∀ i): una V con su raya.
  "∀": { name: "forall", w: 18, h: 0.94, va: -0.06, d: "M2.8,3.0 Q6.2,10.0 9.2,16.8 Q12.2,10.0 15.4,3.0 M5.2,8.6 Q9.2,8.2 13.0,8.4" },
  // «Existe» (∃ c): una E al revés, como se escribe a mano.
  // Gamma mayúscula (función Γ de Euler): palo vertical con la barra de arriba hacia la derecha.
  "Γ": { name: "Gamma", w: 15, h: 0.94, va: -0.06, d: "M5.0,16.8 Q4.6,10.0 5.2,3.4 Q9.6,2.8 13.6,3.4" },
  // Nabla del gradiente (∇f): triángulo con la punta abajo, trazado de una vez.
  "∇": { name: "nabla", w: 19, h: 0.94, va: -0.06, d: "M2.6,3.4 Q9.4,3.0 16.2,3.2 Q12.6,10.0 9.4,16.8 Q6.0,10.2 2.6,3.4" },
  // Derivada parcial (∂f/∂x): un seis al revés, con el bucle abajo.
  "∂": {
    name: "partial",
    w: 17,
    h: 0.94,
    va: -0.06,
    d: "M5.2,5.0 C7.6,2.0 13.4,2.4 13.6,8.4 C13.8,14.0 10.4,17.0 7.2,16.6 C3.8,16.2 3.6,11.2 6.8,9.8 C9.4,8.8 12.4,9.6 13.4,11.4",
  },
  "∃": { name: "exists", w: 16, h: 0.94, va: -0.06, d: "M3.2,3.4 Q8.4,3.0 13.2,3.2 L13.0,16.6 Q8.2,16.2 3.0,16.6 M5.0,9.8 Q9.0,9.4 12.8,9.6" },
  // Puntos suspensivos centrados de los desarrollos (+ ⋯): tres puntos gordos con aire.
  "⋯": {
    name: "cdots",
    w: 24,
    h: 0.72,
    va: -0.06,
    d: "M4.0,10.0 a1.2,1.2 0 1,0 2.4,0 a1.2,1.2 0 1,0 -2.4,0 Z M10.8,10.0 a1.2,1.2 0 1,0 2.4,0 a1.2,1.2 0 1,0 -2.4,0 Z M17.6,10.0 a1.2,1.2 0 1,0 2.4,0 a1.2,1.2 0 1,0 -2.4,0 Z",
  },
  // Diferencia de conjuntos (ℝ ∖ {1}): barra inclinada hacia la derecha.
  "∖": { name: "setminus", w: 14, h: 0.94, va: -0.06, d: "M3.0,3.0 Q7.0,10.0 11.2,17.0" },
  // Punto de multiplicar: gordo y con aire a los lados; el de Caveat es diminuto y queda pegado a las letras.
  "⋅": { name: "cdot", w: 11, h: 0.72, va: -0.06, d: "M4.3,10.0 a1.2,1.2 0 1,0 2.4,0 a1.2,1.2 0 1,0 -2.4,0 Z" },
  "α": {
    name: "alpha",
    w: 17,
    h: 0.76,
    va: -0.08,
    d: "M15.0,4.6 C12.4,11.6 8.0,16.6 4.6,15.8 C1.8,15.0 2.4,7.8 6.8,4.8 C10.6,2.4 11.4,10.2 13.0,14.8 Q13.9,16.4 15.6,14.8",
  },
  "π": {
    name: "pi",
    w: 19,
    h: 0.76,
    va: -0.08,
    d: "M2.6,6.4 Q10.6,4.2 17.8,4.8 M7.8,5.8 Q6.4,11.2 4.4,16.4 M13.6,5.2 Q12.2,11.4 13.0,15.2 Q13.8,16.6 15.6,15.0",
  },
  "Δ": {
    name: "Delta",
    w: 19,
    h: 0.94,
    va: -0.06,
    d: "M11.8,2.4 Q7.0,9.8 2.4,16.8 Q9.6,16.2 16.4,16.2 Q14.2,9.2 11.8,2.4",
  },
  "λ": {
    name: "lambda",
    w: 16,
    h: 0.98,
    va: -0.06,
    d: "M5.6,3.0 Q8.4,2.4 9.6,7.0 L13.4,16.4 M9.4,8.6 Q6.2,12.8 2.6,16.8",
  },
  "μ": {
    name: "mu",
    w: 17,
    h: 0.9,
    va: -0.24,
    d: "M6.6,4.2 Q4.6,11.2 2.4,18.4 M5.4,9.8 C5.0,13.6 9.4,14.2 12.6,9.0 M13.8,4.6 Q12.2,10.2 12.6,13.2 Q13.2,14.4 15.2,13.2",
  },
  "γ": {
    name: "gamma",
    w: 17,
    h: 0.98,
    va: -0.3,
    d: "M2.4,7.2 C4.4,3.6 7.0,5.2 8.2,12.6 M14.2,4.6 Q10.8,10.0 8.2,12.6 C6.4,15.6 6.0,19.0 7.6,19.0 C9.4,19.0 9.0,15.4 8.2,12.6",
  },
  "ν": {
    name: "nu",
    w: 15,
    h: 0.8,
    va: -0.12,
    d: "M2.6,5.6 Q4.6,5.0 5.2,7.6 L6.4,14.6 C10.0,12.4 12.2,8.8 12.4,5.0",
  },
  "ψ": {
    name: "psi",
    w: 19,
    h: 0.98,
    va: -0.3,
    d: "M2.6,6.0 Q4.4,5.0 4.4,8.0 C4.2,13.0 6.6,14.4 9.2,14.2 C13.0,13.8 15.4,9.8 15.6,5.2 M10.8,2.0 Q9.4,10.6 7.6,19.0",
  },
  "ρ": {
    name: "rho",
    w: 17,
    h: 0.98,
    va: -0.3,
    d: "M2.6,18.8 Q4.0,13.6 4.8,9.6 C5.8,4.6 13.8,3.6 14.0,8.4 C14.2,12.6 8.0,14.6 4.8,11.4",
  },
  "σ": {
    name: "sigma",
    w: 17,
    h: 0.76,
    va: -0.08,
    d: "M15.8,4.6 Q11.8,4.0 8.8,4.6 C4.4,5.4 2.4,11.4 4.4,15.0 C6.4,17.4 11.0,15.6 11.8,10.4 C12.4,7.4 11.0,5.2 8.8,4.6",
  },
  // Máquinas Eléctricas (University): tensiones de cortocircuito, ángulos, rendimiento, ohmios y paralelo.
  "ε": {
    name: "epsilon",
    w: 16,
    h: 0.76,
    va: -0.08,
    d: "M14.0,5.4 C10.6,3.6 4.8,4.4 5.0,7.8 C5.2,9.6 7.8,10.0 10.2,10.0 M10.2,10.0 C6.4,10.0 3.4,11.6 3.8,14.0 C4.4,16.8 10.4,16.8 14.0,14.6",
  },
  "φ": {
    name: "phi",
    w: 18,
    h: 1.0,
    va: -0.26,
    d: "M5.2,6.2 C1.8,9.6 3.4,15.6 9.6,15.4 C15.0,15.2 16.6,8.4 13.0,5.6 C10.8,4.0 9.0,8.2 8.6,12.0 Q8.0,16.6 7.0,20.4",
  },
  "η": {
    name: "eta",
    w: 16,
    h: 1.0,
    va: -0.26,
    d: "M2.8,6.4 Q4.0,4.2 5.0,6.2 L4.0,15.8 M4.6,10.2 C6.4,4.6 12.8,3.2 13.0,8.0 Q12.8,14.0 12.0,20.0",
  },
  "Ω": {
    name: "Omega",
    w: 20,
    h: 0.94,
    va: -0.06,
    d: "M3.8,16.6 L7.6,16.6 Q3.2,13.0 3.6,8.6 C4.2,3.4 15.4,3.0 15.8,8.6 Q16.2,13.0 11.8,16.6 L15.6,16.6",
  },
  "δ": {
    name: "delta",
    w: 16,
    h: 0.98,
    va: -0.06,
    d: "M12.8,3.4 C10.4,1.8 5.6,2.4 6.2,5.0 C6.8,7.4 12.8,8.0 13.0,12.2 C13.2,15.6 9.6,17.2 6.6,16.4 C3.2,15.4 3.0,10.4 6.6,8.6 Q8.0,7.8 9.4,7.6",
  },
  "Φ": {
    // Óvalo a mano, algo inclinado y sin cerrar del todo, cruzado por un palo que sobresale arriba y abajo.
    name: "Phi",
    w: 16,
    h: 0.98,
    va: -0.06,
    d: "M8.9,1.6 Q8.4,9.8 7.6,18.4 M9.6,5.6 C4.2,5.0 1.4,8.8 2.2,11.8 C3.0,14.6 7.8,14.6 10.8,13.0 C14.2,11.0 14.4,6.6 10.6,5.6 Q9.4,5.3 8.2,5.5",
  },
  "ω": {
    name: "omega",
    w: 19,
    h: 0.76,
    va: -0.08,
    d: "M5.2,5.0 C2.0,8.4 2.6,16.0 6.4,15.8 C8.8,15.6 9.4,12.6 9.6,9.6 C9.8,12.6 10.6,15.8 13.0,15.8 C16.8,15.6 17.2,8.0 14.0,5.0",
  },
  "θ": {
    name: "theta",
    w: 15,
    h: 0.98,
    va: -0.06,
    d: "M8.0,2.4 C3.2,2.8 2.6,16.6 7.6,16.8 C12.8,16.8 12.8,2.4 8.0,2.4 M3.6,9.6 Q7.8,9.4 11.8,9.4",
  },
  "∥": { name: "parallel", w: 19, h: 0.94, va: -0.12, d: "M7.0,2.6 Q6.8,10.0 6.6,17.6 M12.6,2.6 Q12.4,10.0 12.2,17.6" },
  "→": { name: "to", w: SHAPES.to.w, h: 0.92, va: -0.14, d: SHAPES.to.d },
  "⇒": { name: "implies", w: SHAPES.implies.w, h: 0.92, va: -0.14, d: SHAPES.implies.d },
  "⇔": { name: "iff", w: SHAPES.iff.w, h: 0.92, va: -0.14, d: SHAPES.iff.d },
  "⟺": { name: "iff", w: SHAPES.iff.w, h: 0.92, va: -0.14, d: SHAPES.iff.d },
  "≈": { name: "approx", w: SHAPES.approx.w, h: 0.86, va: -0.12, d: SHAPES.approx.d },
  "≤": { name: "le", w: SHAPES.le.w, h: 0.9, va: -0.14, d: SHAPES.le.d },
  "≥": { name: "ge", w: SHAPES.ge.w, h: 0.9, va: -0.14, d: SHAPES.ge.d },
  "≠": { name: "neq", w: SHAPES.neq.w, h: 0.88, va: -0.12, d: SHAPES.neq.d },
  "∈": { name: "in", w: SHAPES.in.w, h: 0.88, va: -0.12, d: SHAPES.in.d },
  "∉": { name: "notin", w: SHAPES.notin.w, h: 0.88, va: -0.12, d: SHAPES.notin.d },
  // Estadística, Química, Ondas y Métodos Numéricos (University): griegas, productos, integrales y relaciones.
  "β": { name: "beta", w: 16, h: 1, va: -0.26, d: "M2.4,19.4 Q4.6,12.0 5.8,6.4 C6.8,1.8 13.4,1.4 13.0,5.0 C12.8,7.4 10.0,8.2 8.2,8.2 C12.0,8.0 14.0,9.6 13.4,12.0 C12.6,15.4 6.6,15.6 4.6,12.2" },
  "χ": { name: "chi", w: 17, h: 0.98, va: -0.3, d: "M2.8,6.0 Q4.8,4.6 6.2,7.2 L10.6,17.4 Q11.8,19.4 13.8,18.0 M14.0,5.2 Q8.4,11.8 2.6,18.8" },
  "τ": { name: "tau", w: 16, h: 0.76, va: -0.08, d: "M2.4,7.0 Q3.6,4.8 7.4,5.0 Q11.0,5.2 14.4,4.4 M8.8,5.0 Q6.8,11.4 7.4,14.6 Q8.2,16.6 11.2,15.0" },
  "κ": { name: "kappa", w: 16, h: 0.76, va: -0.08, d: "M5.0,4.6 Q4.0,10.4 2.8,16.2 M13.4,4.8 Q8.6,8.6 4.2,11.0 Q8.6,12.0 10.2,14.8 Q11.4,16.8 13.8,15.4" },
  "ξ": { name: "xi", w: 15, h: 1, va: -0.26, d: "M12.0,2.4 C8.0,1.4 4.6,2.6 5.0,4.8 C5.4,6.8 8.6,7.0 11.0,6.8 C6.4,6.8 2.8,8.6 3.2,11.4 C3.6,14.4 11.6,13.6 11.8,16.4 C12.0,18.4 9.4,19.2 7.4,18.4" },
  "ζ": { name: "zeta", w: 15, h: 1, va: -0.26, d: "M4.6,2.6 Q8.4,3.6 12.8,2.4 C7.0,5.6 2.4,10.0 3.0,13.0 C3.6,15.4 11.4,14.0 11.6,16.8 C11.6,18.6 9.4,19.2 7.4,18.4" },
  "ϕ": { name: "phi", w: 18, h: 1, va: -0.26, d: "M5.2,6.2 C1.8,9.6 3.4,15.6 9.6,15.4 C15.0,15.2 16.6,8.4 13.0,5.6 C10.8,4.0 9.0,8.2 8.6,12.0 Q8.0,16.6 7.0,20.4" },
  "ϵ": { name: "epsilon", w: 16, h: 0.76, va: -0.08, d: "M14.0,5.4 C10.6,3.6 4.8,4.4 5.0,7.8 C5.2,9.6 7.8,10.0 10.2,10.0 M10.2,10.0 C6.4,10.0 3.4,11.6 3.8,14.0 C4.4,16.8 10.4,16.8 14.0,14.6" },
  "Σ": { name: "Sigma", w: 17, h: 0.94, va: -0.06, d: "M14.4,4.8 Q14.2,3.4 13.4,3.2 Q8.4,2.9 3.2,3.4 L9.6,9.8 L2.8,16.6 Q8.8,16.2 14.0,16.6 Q14.6,16.0 14.8,14.6" },
  "Λ": { name: "Lambda", w: 17, h: 0.94, va: -0.06, d: "M2.6,16.8 Q6.8,9.8 9.8,2.8 Q12.2,9.8 15.0,16.8" },
  "Θ": { name: "Theta", w: 19, h: 0.94, va: -0.06, d: "M9.8,3.0 C4.8,3.2 2.8,7.4 3.0,10.8 C3.2,14.6 6.0,17.0 9.4,16.8 C13.8,16.6 16.4,12.6 16.2,8.8 C16.0,5.2 13.2,2.8 9.8,3.0 M6.4,10.2 Q9.6,9.6 12.8,9.8" },
  "Π": { name: "Pi", w: 18, h: 0.94, va: -0.06, d: "M2.8,3.6 Q9.4,3.0 16.0,3.4 M5.6,3.6 Q5.2,10.0 4.6,16.8 M13.2,3.4 Q13.0,10.0 13.0,16.8" },
  "Ψ": { name: "Psi", w: 19, h: 0.94, va: -0.06, d: "M3.0,4.0 C3.0,10.4 5.0,12.8 9.4,12.6 C13.8,12.4 16.2,9.4 16.2,3.6 M10.0,2.6 Q9.4,10.0 8.8,17.0" },
  "ℓ": { name: "ell", w: 13, h: 0.98, va: -0.06, d: "M2.4,12.6 C6.4,11.0 11.0,6.6 10.4,3.4 C10.0,1.4 7.4,2.2 6.2,6.0 C5.0,9.8 4.2,16.6 7.2,16.8 C9.0,16.8 10.4,15.2 11.4,13.4" },
  "µ": { name: "mu", w: 17, h: 0.9, va: -0.24, d: "M6.6,4.2 Q4.6,11.2 2.4,18.4 M5.4,9.8 C5.0,13.6 9.4,14.2 12.6,9.0 M13.8,4.6 Q12.2,10.2 12.6,13.2 Q13.2,14.4 15.2,13.2" },
  "∏": { name: "prod", w: 18, h: 1.45, va: -0.35, d: "M2.6,3.6 Q9.2,3.0 16.0,3.4 M5.4,3.6 Q5.0,10.0 4.4,16.8 M13.2,3.4 Q13.0,10.0 13.0,16.8" },
  "∮": { name: "oint", w: 14, h: 1.85, va: -0.45, d: "M11.6,3.0 C9.6,1.8 7.8,3.6 7.4,7.6 L6.2,13.6 C5.8,17.2 4.2,18.4 2.4,17.2 M7.0,7.6 C4.8,7.4 3.8,9.0 3.8,10.4 C3.9,12.2 5.2,13.2 6.9,13.0 C8.8,12.9 9.9,11.6 9.8,9.9 C9.7,8.4 8.6,7.6 7.0,7.6" },
  "∬": { name: "iint", w: 20, h: 1.85, va: -0.45, d: "M11.6,3.0 C9.6,1.8 7.8,3.6 7.4,7.6 L6.2,13.6 C5.8,17.2 4.2,18.4 2.4,17.2 M17.6,3.0 C15.6,1.8 13.8,3.6 13.4,7.6 L12.2,13.6 C11.8,17.2 10.2,18.4 8.4,17.2" },
  "⇌": { name: "rightleftharpoons", w: 34, h: 0.92, va: -0.14, d: "M3.0,7.6 Q16.0,7.0 30.6,7.2 Q27.6,5.6 24.6,3.2 M31.0,12.8 Q18.0,13.2 3.2,12.8 Q6.4,14.6 9.4,17.0" },
  "∝": { name: "propto", w: 24, h: 0.68, va: -0.02, d: "M21.4,5.2 C17.6,5.0 14.6,8.0 12.2,10.8 C9.6,13.8 7.6,15.4 5.4,15.0 C2.4,14.4 2.2,6.2 5.6,5.6 C8.4,5.2 10.6,8.2 12.6,10.4 C15.0,13.2 17.8,15.6 21.4,15.2" },
  "≡": { name: "equiv", w: 24, h: 0.88, va: -0.12, d: "M3.0,5.2 Q12.0,4.6 21.0,5.0 M3.0,10.4 Q12.0,9.8 21.0,10.2 M3.0,15.6 Q12.0,15.0 21.0,15.4" },
  "∓": { name: "mp", w: 18, h: 0.88, va: -0.1, d: "M9.0,8.6 Q8.9,12.6 8.7,17.0 M3.4,4.4 Q9.0,3.9 14.8,4.2 M3.2,12.8 Q9.0,12.2 14.8,12.6" },
  "≪": { name: "ll", w: 26, h: 0.88, va: -0.12, d: "M13.2,3.4 L3.6,10.0 L13.0,16.4 M22.6,3.2 L13.0,10.0 L22.4,16.6" },
  "≫": { name: "gg", w: 26, h: 0.88, va: -0.12, d: "M3.4,3.4 L13.0,10.0 L3.6,16.4 M12.8,3.2 L22.4,10.0 L13.0,16.6" },
  "↑": { name: "uparrow", w: 14, h: 0.96, va: -0.1, d: "M7.2,17.8 Q6.9,10.0 7.2,2.8 M2.8,7.6 Q5.2,5.4 7.2,2.6 Q8.9,5.4 11.6,7.4" },
  "↓": { name: "downarrow", w: 14, h: 0.96, va: -0.1, d: "M7.2,2.4 Q7.4,10.0 7.0,17.2 M2.6,12.8 Q5.2,14.8 7.0,17.6 Q9.0,14.6 11.6,12.6" },
  "←": { name: "leftarrow", w: 30, h: 0.92, va: -0.14, d: "M27.5,10.0 Q15.0,10.2 3.2,10.6 M9.4,6.0 Q6.0,8.4 2.8,10.6 Q6.2,12.6 9.8,15.4" },
  // Derivadas respecto del tiempo (\dot x, \ddot x): puntos gordos, del ancho que KaTeX reserva al acento.
  "˙": { name: "dot", w: 11.6, h: 0.48, va: 0.32, d: "M4.6,12.0 a1.2,1.2 0 1,0 2.4,0 a1.2,1.2 0 1,0 -2.4,0 Z" },
  "¨": { name: "ddot", w: 20.8, h: 0.48, va: 0.32, d: "M5.2,12.0 a1.2,1.2 0 1,0 2.4,0 a1.2,1.2 0 1,0 -2.4,0 Z M13.4,11.6 a1.2,1.2 0 1,0 2.4,0 a1.2,1.2 0 1,0 -2.4,0 Z" },
  "ˉ": { name: "bar", w: 18, h: 0.48, va: 0.32, d: "M1.8,13.4 Q9.4,8.6 16.4,8.2" },
  "√": {
    name: "sqrt-inline",
    w: 21,
    h: 0.98,
    va: -0.14,
    d: "M1.6,12.2 Q4.2,9.8 5.6,11.6 Q7.0,14.8 8.0,17.6 Q11.8,8.4 16.4,2.6 Q17.8,2.2 19.6,2.4",
  },
};

/** Z, z y q de fórmula, con la rayita como se escriben a mano para no confundirlas con un 2 o un 9. */
const CROSSED_GLYPHS: Record<string, InlineGlyph> = {
  Z: {
    name: "Z-crossed",
    w: 18,
    h: 0.94,
    va: -0.06,
    d: "M3.0,3.6 Q9.4,2.8 15.6,3.2 Q9.0,10.0 2.8,16.6 Q9.6,15.8 16.2,16.4 M5.0,10.4 Q9.2,9.8 13.4,9.8",
  },
  z: {
    name: "z-crossed",
    w: 16,
    h: 0.76,
    va: -0.08,
    d: "M3.2,5.6 Q8.4,4.8 13.4,5.2 Q8.2,10.6 2.8,15.8 Q8.4,15.2 13.8,15.8 M4.8,10.8 Q8.2,10.2 11.6,10.2",
  },
  q: {
    name: "q-crossed",
    w: 15,
    h: 0.96,
    va: -0.34,
    d: "M11.8,3.6 C8.2,2.2 3.4,5.2 3.0,9.2 C2.6,12.2 6.8,12.8 10.6,9.2 Q11.4,6.4 11.8,3.6 Q9.8,10.4 7.8,18.8 M4.6,15.4 Q8.4,15.0 12.4,15.0",
  },
};

const MATHBB_GLYPHS: Record<string, InlineGlyph> = {
  R: {
    name: "mathbb-R",
    w: 22,
    h: 0.94,
    va: -0.06,
    d: "M5.0,3.2 Q4.2,10.0 3.6,16.8 M8.2,3.4 Q7.4,10.0 6.8,16.8 M4.8,3.4 C11.4,2.8 16.2,4.4 15.8,7.8 C15.4,10.6 11.2,11.2 7.6,10.8 M10.6,10.9 Q13.4,13.8 17.4,16.8",
  },
  N: {
    name: "mathbb-N",
    w: 22,
    h: 0.94,
    va: -0.06,
    d: "M4.2,16.8 L5.6,3.4 L14.4,16.4 L16.0,3.2 M7.6,4.0 L16.2,16.0",
  },
  Z: {
    name: "mathbb-Z",
    w: 20,
    h: 0.94,
    va: -0.06,
    d: "M4.2,3.8 Q10.4,3.2 16.4,3.6 L4.2,16.4 Q10.4,16.0 16.6,16.4 M13.4,4.0 L6.8,16.0",
  },
  Q: {
    name: "mathbb-Q",
    w: 22,
    h: 0.94,
    va: -0.06,
    d: "M11.6,3.4 C5.4,3.4 3.2,9.2 4.4,13.6 C5.8,17.4 12.2,17.6 15.6,14.2 C18.4,11.2 17.4,3.6 11.6,3.4 M7.8,5.2 Q6.6,10.2 7.8,15.2 M12.2,12.6 Q15.2,15.2 18.2,17.4",
  },
  // Complejos: una C con una segunda curva por dentro, como se escribe a mano la ℂ.
  C: {
    name: "mathbb-C",
    w: 22,
    h: 0.94,
    va: -0.06,
    d: "M16.6,5.0 C13.2,2.4 5.6,3.0 4.0,9.0 C2.8,14.0 7.4,17.6 12.4,16.6 Q14.8,16.0 16.8,14.6 M8.4,4.4 Q6.4,10.0 8.6,15.8",
  },
  I: {
    name: "mathbb-I",
    w: 14,
    h: 0.94,
    va: -0.06,
    d: "M3.2,3.6 Q7.0,3.2 10.8,3.6 M5.6,3.6 Q5.4,10.0 5.2,16.4 M8.6,3.6 Q8.4,10.0 8.2,16.4 M3.0,16.6 Q7.0,16.2 11.0,16.6",
  },
};

const UNICODE_MATHBB: Record<string, keyof typeof MATHBB_GLYPHS> = {
  "ℝ": "R",
  "ℕ": "N",
  "ℤ": "Z",
  "ℚ": "Q",
  "𝕀": "I",
  "ℂ": "C",
};

const SUPERSCRIPT_MAP: Record<string, string> = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁻": "-",
  "⁺": "+",
  "ⁿ": "n",
};

const SUBSCRIPT_MAP: Record<string, string> = {
  "₀": "0",
  "₁": "1",
  "₂": "2",
  "₃": "3",
  "₄": "4",
  "₅": "5",
  "₆": "6",
  "₇": "7",
  "₈": "8",
  "₉": "9",
  "₊": "+",
  "₋": "-",
  "ₙ": "n",
};

const DELIM_SHAPES: Record<string, { name: string; vbW: number; d: string }> = {
  "(": { name: "lparen", vbW: 18, d: "M15.4,1.6 C6.8,10.2 3.8,23.6 6.2,33.2 Q7.4,36.8 11.4,38.6" },
  ")": { name: "rparen", vbW: 18, d: "M6.8,1.6 C12.8,8.4 13.2,22.4 6.2,33.8 Q4.2,36.8 2.4,38.6" },
  "[": { name: "lbrack", vbW: 16, d: "M14.4,2.8 Q9.8,2.0 7.2,3.4 Q5.6,19.4 3.4,36.6 Q7.2,37.8 11.8,36.2" },
  "]": { name: "rbrack", vbW: 16, d: "M4.4,3.4 Q8.4,2.0 12.2,2.8 Q10.2,19.4 8.2,36.6 Q5.4,37.8 1.8,37.0" },
  "{": {
    name: "lbrace",
    vbW: 20,
    d: "M16.4,2.0 C11.2,1.4 9.6,5.2 9.0,11.6 C8.4,16.2 7.2,18.6 3.0,20.2 C6.8,21.4 7.6,24.8 6.6,30.8 C5.8,36.2 7.4,38.6 12.6,37.6",
  },
  "}": {
    name: "rbrace",
    vbW: 20,
    d: "M5.4,2.4 C10.4,1.6 12.0,4.8 11.2,11.2 C10.4,16.0 11.4,18.4 15.8,19.8 C11.6,21.2 10.0,24.6 9.2,30.8 C8.4,36.2 6.8,38.6 2.2,37.8",
  },
};

/** Anchura del gancho de la raíz respecto a la de KaTeX. */
const SQRT_HOOK_SCALE = 0.82;

const FRAC_LINES = [
  "M1,5.8 C24,4.2 52,6.4 76,4.8 Q88,4.1 99,5.3",
  "M1,5.1 C28,6.3 56,4.1 80,5.6 Q90,6.1 99,4.8",
] as const;

const RULE_LINES = ["M1,7.8 Q44,3.4 99,3.6", "M1,7.2 C34,4.2 68,5.6 99,3.2"] as const;

function inlineGlyphSvg(glyph: InlineGlyph): string {
  const width = ((glyph.w / 20) * glyph.h).toFixed(3);
  return `<svg class="pz-glyph" data-hand-glyph="${glyph.name}" aria-hidden="true" viewBox="0 0 ${glyph.w} 20" style="height:${glyph.h}em;width:${width}em;vertical-align:${glyph.va}em"><path d="${glyph.d}" fill="none" stroke="currentColor" stroke-width="${HAND_STROKE}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
}

/** Trazo de ∫ en la caja de 20 × 44,4 del tamaño display. */
const LARGE_INT_PATH = "M18.4,5.6 C18.2,2.2 14.6,1.2 13.2,5.4 C11.8,10.4 9.6,29.6 8.2,37.6 C7.4,42.0 3.4,43.0 1.6,39.6";

/**
 * ∫, ∮ y ∬ de tamaño display: la altura de los de KaTeX (1,36 em por encima de la base y 0,86 por debajo).
 */
const LARGE_INTEGRALS: Record<string, { name: string; w: number; d: string }> = {
  "∫": { name: "int", w: 20, d: LARGE_INT_PATH },
  "∮": {
    name: "oint",
    w: 20,
    d: `${LARGE_INT_PATH} M11.0,16.0 C6.8,15.8 4.8,18.8 5.0,21.8 C5.2,25.2 7.8,27.0 10.9,26.8 C14.4,26.6 16.4,24.0 16.2,20.9 C16.0,17.8 13.8,16.0 11.0,16.0`,
  },
  "∬": {
    name: "iint",
    w: 31,
    d: `${LARGE_INT_PATH} M29.4,5.6 C29.2,2.2 25.6,1.2 24.2,5.4 C22.8,10.4 20.6,29.6 19.2,37.6 C18.4,42.0 14.4,43.0 12.6,39.6`,
  },
};

function largeIntegralSvg(sign: string): string {
  const { name, w, d } = LARGE_INTEGRALS[sign]!;
  return `<svg class="pz-glyph" data-hand-glyph="${name}" aria-hidden="true" viewBox="0 0 ${w} 44.4" style="height:2.22em;width:${w / 20}em;vertical-align:-0.862em"><path d="${d}" fill="none" stroke="currentColor" stroke-width="${HAND_STROKE}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
}

/**
 * ∑ de tamaño display: la caja del de KaTeX (1,05 em por encima de la base y 0,55 por debajo), para que los índices
 * de debajo (`\sum_j`) queden pegados al signo y no flotando lejos de él.
 */
const LARGE_SUM_SVG = `<svg class="pz-glyph" data-hand-glyph="sum" aria-hidden="true" viewBox="0 0 24 32" style="height:1.6em;width:1.2em;vertical-align:-0.55em"><path d="M20.6,4.6 Q12.2,3.0 3.6,3.8 L13.4,16.0 L3.2,28.4 Q12.0,27.6 21.0,28.6" fill="none" stroke="currentColor" stroke-width="${HAND_STROKE}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;

/** ∏ de tamaño display, en la misma caja que ∑. */
const LARGE_PROD_SVG = LARGE_SUM_SVG.replace('data-hand-glyph="sum"', 'data-hand-glyph="prod"').replace(
  / d="[^"]*"/,
  ' d="M2.8,4.4 Q12.0,3.4 21.6,4.0 M6.8,4.2 Q6.4,16.0 5.6,28.6 M17.8,4.0 Q17.6,16.0 17.4,28.6"',
);

/** Sustituye en `<span class="katex-html">` los glifos que Caveat no trae, delimitadores grandes, flechas y rayas por trazos SVG manuscritos. */
function replaceHandGlyphsInHtml(html: string): string {
  const htmlStart = html.indexOf('<span class="katex-html"');
  if (htmlStart === -1) return html;
  const head = html.slice(0, htmlStart);
  let body = html.slice(htmlStart);
  body = body.replace(
    /<span class="([^"]*\bmathbb\b[^"]*)"([^>]*)>([RNZQIC])<\/span>/g,
    (full, cls, attrs, letter: string) => {
      const glyph = MATHBB_GLYPHS[letter];
      return glyph ? `<span class="${cls}"${attrs}>${inlineGlyphSvg(glyph)}</span>` : full;
    },
  );
  // Z, z y q de fórmula (letra matemática, no la de \text{…}): con la rayita para no confundirlas con 2 o 9.
  body = body.replace(
    /<span class="(mord mathnormal[^"]*)"[^>]*>([Zzq])<\/span>/g,
    (_full, cls: string, letter: string) => `<span class="${cls}">${inlineGlyphSvg(CROSSED_GLYPHS[letter]!)}</span>`,
  );
  // ∫ grande (con límites): trazo alto e inclinado que ocupa la altura del de KaTeX. Arriba el gancho a la derecha,
  // junto al límite superior; abajo, a la izquierda, con el inferior metido debajo como en una integral escrita a mano.
  body = body.replace(
    /<span class="mop op-symbol large-op" style="margin-right:([0-9.]+)em;([^"]*)">([∫∮∬])<\/span>(<span class="msupsub"><span class="vlist-t vlist-t2"><span class="vlist-r"><span class="vlist"[^>]*><span style="top:[-0-9.]+em;)margin-left:-[0-9.]+em;/g,
    (_full, _italic: string, rest: string, sign: string, limits: string) =>
      `<span class="mop op-symbol large-op" style="margin-right:0.06em;${rest}">${largeIntegralSvg(sign)}</span>${limits}margin-left:-0.5em;`,
  );
  body = body.replace(
    /<span class="mop op-symbol large-op" style="margin-right:([0-9.]+)em;([^"]*)">([∫∮∬])<\/span>/g,
    (_full, _italic: string, rest: string, sign: string) => `<span class="mop op-symbol large-op" style="margin-right:0.06em;${rest}">${largeIntegralSvg(sign)}</span>`,
  );
  body = body.replace(
    /<span class="mop op-symbol large-op"( style="[^"]*")?>([∑∏])<\/span>/g,
    (_full, style: string | undefined, sign: string) => `<span class="mop op-symbol large-op"${style ?? ""}>${sign === "∑" ? LARGE_SUM_SVG : LARGE_PROD_SVG}</span>`,
  );
  body = body.replace(/>([^<]+)</g, (full, text: string) => {
    let out = "";
    let changed = false;
    for (const ch of text) {
      const glyph = INLINE_GLYPHS[ch];
      if (glyph) {
        out += inlineGlyphSvg(glyph);
        changed = true;
      } else {
        out += ch;
      }
    }
    return changed ? `>${out}<` : full;
  });
  let lineIndex = 0;
  body = body.replace(/<span class="frac-line"([^>]*)><\/span>/g, (_full, attrs: string) => {
    const d = FRAC_LINES[lineIndex++ % FRAC_LINES.length]!;
    return `<span class="frac-line"${attrs}><svg class="pz-frac-line" data-hand-glyph="frac-line" aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="currentColor" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></span>`;
  });
  body = body.replace(/<span class="(overline-line|underline-line)"([^>]*)><\/span>/g, (_full, cls: string, attrs: string) => {
    const kind = cls === "overline-line" ? "overline" : "underline";
    const d = RULE_LINES[lineIndex++ % RULE_LINES.length]!;
    return `<span class="${cls}"${attrs}><svg class="pz-rule-line" data-hand-glyph="${kind}" aria-hidden="true" viewBox="0 0 100 12" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="currentColor" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></span>`;
  });
  body = body.replace(/<span class="vertical-separator"([^>]*)><\/span>/g, (_full, attrs: string) => {
    return `<span class="vertical-separator"${attrs}><svg class="pz-vsep-line" data-hand-glyph="vertical-separator" aria-hidden="true" viewBox="0 0 14 100" preserveAspectRatio="none"><path d="M9.6,1.5 Q7.4,48 4.6,98.5" fill="none" stroke="currentColor" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></span>`;
  });
  // \cancel{…}: lo que se simplifica arriba y abajo, tachado con una raya diagonal a mano, en rojo.
  body = body.replace(
    /<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="100%" height="([0-9.]+em)"><line x1="0" y1="100%" x2="100%" y2="0"[^>]*\/><\/svg>/g,
    (_full, height: string) =>
      `<svg class="pz-cancel" data-hand-glyph="cancel" aria-hidden="true" width="100%" height="${height}" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M2,96 Q40,62 98,4" fill="none" stroke="currentColor" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`,
  );
  // \widehat{…}: gorro ancho que cubre la expresión entera.
  body = body.replace(
    /<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="100%" height="([0-9.]+em)" viewBox="0 0 (?:1062|2364) \d+" preserveAspectRatio="none">[\s\S]*?<\/svg>/g,
    (_full, height: string) =>
      `<svg class="pz-widehat" data-hand-glyph="widehat" aria-hidden="true" width="100%" height="${height}" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M4,17 Q30,9 52,3 Q74,9 97,16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`,
  );
  body = body.replace(
    /<span class="katex-overlay"([^>]*)><svg[^>]*viewBox="0 0 471 714"[\s\S]*?<\/svg><\/span>/g,
    (_full, attrs: string) =>
      `<span class="katex-overlay"${attrs}><svg class="pz-vec-arrow" data-hand-glyph="vec" aria-hidden="true" viewBox="0 0 24 12" preserveAspectRatio="none"><path d="M1.4,7.0 Q11.6,5.6 21.8,6.0 M16.4,2.2 Q19.4,4.4 22.0,6.0 Q19.0,7.8 16.0,10.2" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg></span>`,
  );
  body = body.replace(
    /<span class="(hide-tail(?:\s+[^"]*)?)"([^>]*)><svg([^>]*)width="400em"([\s\S]*?)<\/svg><\/span>/g,
    (_full, cls: string, attrs: string, svgAttrs: string, svgBody: string) => {
      const isOverArrow = /viewBox="0 0 400000 522"/.test(svgAttrs) || svgBody.includes("M0 241v40h399891");
      if (isOverArrow) {
        return `<span class="${cls}"${attrs}><svg class="pz-overarrow-shaft" data-hand-glyph="overrightarrow" aria-hidden="true" viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M1,8.2 Q36,5.2 98,4.0" fill="none" stroke="currentColor" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><svg class="pz-overarrow-head" aria-hidden="true" viewBox="0 0 14 14" preserveAspectRatio="xMaxYMid meet"><path d="M3.2,1.6 Q7.4,3.8 11.8,5.2 M11.6,5.4 Q7.2,8.0 2.6,11.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg></span>`;
      }
      // El gancho, algo más estrecho que el de KaTeX: el radicando se arrima al palo (más abajo, su `padding-left`).
      const minW = parseFloat(/min-width:\s*([0-9.]+)em/.exec(attrs)?.[1] ?? "0.853");
      const hookW = `${(minW * SQRT_HOOK_SCALE).toFixed(3)}em`;
      return `<span class="${cls}"${attrs}><svg class="pz-sqrt-hook" data-hand-glyph="sqrt" aria-hidden="true" viewBox="0 0 18 24" preserveAspectRatio="none" style="width:${hookW}"><path d="M1.0,15.2 Q3.6,11.8 5.2,13.6 Q7.0,18.2 8.2,23.2 Q12.6,11.2 18,1.0" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><svg class="pz-sqrt-bar" aria-hidden="true" viewBox="0 0 100 12" preserveAspectRatio="none" style="left:${hookW};width:calc(100% - ${hookW})"><path d="M0,4.2 Q42,1.8 97.5,2.6 Q99.2,3.4 98.4,5.4" fill="none" stroke="currentColor" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></span>`;
    },
  );
  // Radicando: más pegado al gancho y con sitio a la derecha para que la raya le pase por encima entero.
  body = body.replace(
    /(<span class="svg-align"[^>]*><span class="pstrut"[^>]*><\/span><span class="mord" style="padding-left:)([0-9.]+)em;/g,
    (_full, pre: string, pad: string) =>
      `${pre}${(parseFloat(pad) * SQRT_HOOK_SCALE + 0.03).toFixed(3)}em;padding-right:0.14em;`,
  );
  body = body.replace(
    /<span class="delimsizing (size[1-4])"([^>]*)>([()\[\]{}])<\/span>/g,
    (full, size: string, attrs: string, ch: string) => {
      const shape = DELIM_SHAPES[ch];
      if (!shape) return full;
      return `<span class="delimsizing ${size}"${attrs}><svg class="pz-delim pz-delim-${size}" data-hand-glyph="delim-${shape.name}" aria-hidden="true" viewBox="0 0 ${shape.vbW} 40" preserveAspectRatio="none"><path d="${shape.d}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg></span>`;
    },
  );
  body = body.replace(
    /<svg([^>]*?)viewBox="0 0 (333|875) (\d+)"([^>]*)>([\s\S]*?)<\/svg>/g,
    (_full, pre: string, vbW: string, _vbH: string, post: string, inner: string) => {
      const attrs = `${pre} ${post}`;
      const width = /\bwidth="([^"]+)"/.exec(attrs)?.[1] ?? (vbW === "333" ? "0.333em" : "0.875em");
      const height = /\bheight="([^"]+)"/.exec(attrs)?.[1] ?? "2.4em";
      if (vbW === "333") {
        return `<svg class="pz-delim-svg" data-hand-glyph="delim-bar" aria-hidden="true" width="${width}" height="${height}" viewBox="0 0 14 100" preserveAspectRatio="none"><path d="M9.8,1.5 Q7.2,48 4.4,98.5" fill="none" stroke="currentColor" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
      }
      const isLeft = inner.includes("M863");
      const name = isLeft ? "delim-lparen" : "delim-rparen";
      const d = isLeft
        ? "M21.4,1.6 C9.4,22 4.2,64 8.6,86 Q10.8,95 16.4,98.6"
        : "M8.6,1.6 C18.2,18 19.6,58 10.8,84 Q7.4,93 3.2,98.6";
      return `<svg class="pz-delim-svg" data-hand-glyph="${name}" aria-hidden="true" width="${width}" height="${height}" viewBox="0 0 24 100" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
    },
  );
  return head + body;
}

/**
 * Letras con tilde o diéresis del castellano. KaTeX las monta como letra sin punto más una tilde suelta (`ı` + `ˊ`),
 * y con la letra a mano la tilde queda separada («´ındice»). Antes de KaTeX se cambian por letras cirílicas, que KaTeX
 * deja tal cual, y en el HTML se vuelven a poner las originales: así sale la letra entera de Caveat.
 */
// También Å (ångström) y µ (micro), que KaTeX descompone o no conoce.
const ACCENTED = "áéíóúÁÉÍÓÚñÑüÜÅµ";
const ACCENT_STANDINS = "жзийкЖЗИЙКлЛмМФф";

function protectAccents(tex: string): string {
  return tex.replace(/[áéíóúÁÉÍÓÚñÑüÜÅµ]/g, (ch) => ACCENT_STANDINS[ACCENTED.indexOf(ch)]!);
}

function restoreAccents(html: string): string {
  return html.replace(/[жзийкЖЗИЙКлЛмМФф]/g, (ch) => ACCENTED[ACCENT_STANDINS.indexOf(ch)]!);
}

/** Renderiza TeX con KaTeX sustituyendo todos los símbolos ausentes en Caveat por trazos a mano. */
export function renderHandKatex(tex: string, displayMode = true): string {
  try {
    const raw = katex.renderToString(protectAccents(tex), {
      displayMode,
      // En línea, dentro de la prosa, solo el dibujo: el texto para lectores de pantalla lo pone quien la llama.
      ...(displayMode ? {} : { output: "html" as const }),
      throwOnError: false,
      strict: "ignore",
    });
    // Primero las letras originales: µ también se dibuja a mano.
    return replaceHandGlyphsInHtml(restoreAccents(raw));
  } catch {
    return tex;
  }
}

function HandKatex({ tex }: { tex: string }) {
  const html = useMemo(() => renderHandKatex(tex), [tex]);
  return (
    <div
      className="math-display py-1 text-center"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Signo dibujado a mano, del color y tamaño de la cuenta. */
export function HandSign({ symbol }: { symbol: HandSymbol }) {
  const shape = SHAPES[symbol];
  return (
    <svg
      className="pz-sign"
      viewBox={`0 0 ${shape.w} 20`}
      style={{ width: `${(shape.w / 20) * 0.95}em` }}
      role="img"
      aria-label={shape.label}
      data-symbol={symbol}
    >
      <path d={shape.d} fill="none" stroke="currentColor" strokeWidth={HAND_STROKE} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Flecha de paso: al pasar por encima, enfocarla o pulsarla, explica qué se ha hecho para llegar a lo siguiente. */
export function StepArrow({ note }: { note: string }) {
  const [open, setOpen] = useState(false);
  if (!note) {
    return (
      <span className="pz-step" data-testid="step-arrow">
        <HandSign symbol="to" />
      </span>
    );
  }
  return (
    <button
      type="button"
      className="pz-step"
      aria-label={`Paso: ${note.replace(/_(?=[\p{L}\p{N}])/gu, "")}`}
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
      onBlur={() => setOpen(false)}
      data-notebook-interactive="true"
      data-testid="step-arrow"
    >
      <HandSign symbol="to" />
      <span className="pz-step-note" role="tooltip">
        <HandText text={note} />
      </span>
    </button>
  );
}

function handGlyphNode(glyph: InlineGlyph, key: number, label: string): ReactNode {
  const width = ((glyph.w / 20) * glyph.h).toFixed(3);
  return (
    <span key={key} className="pz-hand-char">
      <svg
        className="pz-glyph"
        data-hand-glyph={glyph.name}
        aria-hidden="true"
        viewBox={`0 0 ${glyph.w} 20`}
        style={{ height: `${glyph.h}em`, width: `${width}em`, verticalAlign: `${glyph.va}em` }}
      >
        <path
          d={glyph.d}
          fill="none"
          stroke="currentColor"
          strokeWidth={HAND_STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}

/**
 * Texto en prosa escrito con letra manuscrita (Caveat): sustituye cualquier
 * símbolo que Caveat no trae (π, √, ℝ, α, Δ, ≤, ≥, ≈, ∘, ∩…) por su glifo
 * SVG a mano y convierte superíndices/subíndices Unicode (², ⁻¹, ₀, ₁…) a
 * `<sup>`/`<sub>` con caracteres de Caveat, conservando el `textContent`.
 * Un subíndice de varias letras o con griegas se escribe con `_`: «R_Fe», «X_μ», «Φ_máx», «R′_2» (sin el `_`
 * en pantalla).
 */
export function HandText({ text }: { text: string }) {
  // Trozos que no se pueden partir al final de la línea: una palabra con glifos o subíndices (Φr, Φmáx, U₁) y una
  // expresión con operadores (Φr + 2 · Φmáx, t = 0). Si no caben, bajan enteros a la línea siguiente.
  const parts = text.split(/(\s+)/);
  const segments: string[] = [];
  let current = parts[0] ?? "";
  let lastToken = current;
  for (let k = 1; k < parts.length; k += 2) {
    const space = parts[k]!;
    const next = parts[k + 1] ?? "";
    const joins = HAND_OPERATOR.test(lastToken) || HAND_OPERATOR.test(next) || HAND_FUNCTION.test(lastToken);
    if (space === " " && lastToken && next && joins) {
      current += space + next;
    } else {
      segments.push(current, space);
      current = next;
    }
    lastToken = next;
  }
  segments.push(current);

  let wrapped = false;
  const nodes = segments.map((segment, index) => {
    if (!segment.trim()) return segment;
    const special = Array.from(segment).some(isHandSpecialChar);
    if (!special && !segment.includes(" ")) return segment;
    wrapped = true;
    return (
      <span key={index} className="pz-hand-nowrap" style={{ whiteSpace: "nowrap" }}>
        {special ? handChars(segment) : segment}
      </span>
    );
  });
  return wrapped ? <>{nodes}</> : text;
}

/** Signos que unen lo que tienen a los lados: con ellos alrededor, la expresión no se parte. */
const HAND_OPERATOR = /^[+\-−=≠·×÷/≈≡≤≥≪≫<>±∓∝∈∼→←⇌⇒⇔]+$/;
/** Funciones que van pegadas a su argumento: «cos 0», «sen 30°». */
const HAND_FUNCTION = /^(?:sen|cos|tg|tan|ln|log)$/;

/** Signos que `HandText` escribe a mano aunque Caveat no los traiga (los tests de la prosa lo consultan). */
export const isHandSpecialChar = (ch: string) =>
  Boolean(ch === "_" || INLINE_GLYPHS[ch] || UNICODE_MATHBB[ch] || SUPERSCRIPT_MAP[ch] || SUBSCRIPT_MAP[ch]);

/** Letras que puede llevar un subíndice escrito con `_` (R_Fe, X_μ, Φ_máx, ε_Rcc, U_1n). */
const HAND_SUB_CHAR = /[\p{L}\p{N}]/u;

/** Letras de un trozo de prosa: glifos a mano para lo que Caveat no trae y `<sup>`/`<sub>` para los índices. */
function handChars(text: string): ReactNode[] {
  const chars = Array.from(text);
  const nodes: ReactNode[] = [];
  let buffer = "";
  let key = 0;

  const flush = () => {
    if (buffer) {
      nodes.push(<Fragment key={key++}>{buffer}</Fragment>);
      buffer = "";
    }
  };

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i]!;
    if (ch === "_" && HAND_SUB_CHAR.test(chars[i + 1] ?? "")) {
      flush();
      let run = "";
      while (i + 1 < chars.length && HAND_SUB_CHAR.test(chars[i + 1]!)) {
        run += chars[i + 1]!;
        i += 1;
      }
      nodes.push(
        <sub key={key++} className="pz-hand-sub" data-digits={/^\d+$/.test(run) || undefined}>
          {handChars(run)}
        </sub>,
      );
      continue;
    }
    if (SUPERSCRIPT_MAP[ch]) {
      flush();
      let mapped = "";
      while (i < chars.length && SUPERSCRIPT_MAP[chars[i]!]) {
        mapped += SUPERSCRIPT_MAP[chars[i]!]!;
        i += 1;
      }
      i -= 1;
      nodes.push(
        <sup key={key++} className="pz-hand-sup">
          {mapped}
        </sup>,
      );
      continue;
    }
    if (SUBSCRIPT_MAP[ch]) {
      flush();
      let mapped = "";
      while (i < chars.length && SUBSCRIPT_MAP[chars[i]!]) {
        mapped += SUBSCRIPT_MAP[chars[i]!]!;
        i += 1;
      }
      i -= 1;
      nodes.push(
        <sub key={key++} className="pz-hand-sub" data-digits={/^\d+$/.test(mapped) || undefined}>
          {mapped}
        </sub>,
      );
      continue;
    }
    if (ch === "√" && HAND_SUB_CHAR.test(chars[i + 1] ?? "")) {
      // Raíz con su número dentro, igual que en las cuentas: KaTeX con el gancho y la raya a mano (√3, √2,5, √x).
      flush();
      // Lo que va dentro: un número (con coma decimal: √2,5) o una sola letra (√x).
      const radicand = /^(?:\p{N}+(?:,\p{N}+)?|\p{L})/u.exec(chars.slice(i + 1).join(""))![0];
      i += Array.from(radicand).length;
      nodes.push(
        <span key={key++} className="pz-math pz-math-inline">
          <span className="sr-only">{`√${radicand}`}</span>
          <span
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: renderHandKatex(String.raw`\sqrt{${radicand.replace(",", "{,}")}}`, false) }}
          />
        </span>,
      );
      continue;
    }
    const bbKey = UNICODE_MATHBB[ch];
    const glyph = bbKey ? MATHBB_GLYPHS[bbKey] : INLINE_GLYPHS[ch];
    if (glyph) {
      flush();
      nodes.push(handGlyphNode(glyph, key++, ch));
      continue;
    }
    buffer += ch;
  }
  flush();
  return nodes;
}

/** Glifo manuscrito dentro de una figura SVG (`<g>`), en coordenadas del dibujo. */
export function HandSvgGlyph({
  glyph,
  x,
  y,
  size = 15,
  color,
  anchor = "start",
}: {
  glyph: "pi" | "alpha";
  x: number;
  y: number;
  size?: number;
  color: string;
  anchor?: "start" | "middle" | "end";
}) {
  const g = glyph === "pi" ? INLINE_GLYPHS["π"]! : INLINE_GLYPHS["α"]!;
  const scale = (size * g.h) / 20;
  const width = g.w * scale;
  const dx = anchor === "middle" ? -width / 2 : anchor === "end" ? -width : 0;
  const dy = -(16 + g.va * 20) * scale;
  return (
    <g transform={`translate(${(x + dx).toFixed(2)}, ${(y + dy).toFixed(2)}) scale(${scale.toFixed(4)})`} data-hand-glyph={g.name}>
      <path
        d={g.d}
        fill="none"
        stroke={color}
        strokeWidth={HAND_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}

const CLAUSE_BREAK_BEFORE = new Set(["Rightarrow", "Longrightarrow", "implies", "paso"]);
const CLAUSE_GAP = new Set(["quad", "qquad"]);
const TIGHT_SPACING_RE = /^(?:\s*(?:\\ |\\;))+\s*/;

/**
 * Parte una cuenta en expresiones completas: la línea solo puede bajar entre ellas, nunca en medio de una
 * (`I_{2cc} ≈ 4 831 A` no se separa del `≈`). Se corta tras `;`, `,\ ` o `,\quad` fuera de llaves, paréntesis,
 * corchetes y conjuntos, convirtiendo en `;` la coma que separa ecuaciones o relaciones, y antes de una flecha de
 * paso (⇒). Dentro de un entorno (`\begin{aligned}`) no se corta.
 */
export function splitHandClauses(tex: string): string[] {
  const clauses: string[] = [];
  let braceDepth = 0;
  let groupDepth = 0;
  let env = 0;
  let current = "";
  const push = () => {
    // Un espacio TeX al final (`10\ ` antes de ⇒) se quita entero: al recortar solo el blanco quedaba un `\` suelto.
    const clause = current.replace(/(?:\s|(?<!\\)\\(?=\s))+$/, "").trim();
    if (clause) clauses.push(clause);
    current = "";
  };
  // Tras un separador, el espacio TeX que lo sigue sobra: el hueco entre expresiones lo pone la pizarra.
  const skipSpace = (from: number) => {
    let j = from;
    for (;;) {
      if (tex[j] === " ") j += 1;
      else if (tex.startsWith(String.raw`\ `, j) || tex.startsWith(String.raw`\;`, j)) j += 2;
      else if (/^\\q?quad(?![a-zA-Z])/.test(tex.slice(j))) j += tex.startsWith(String.raw`\qquad`, j) ? 6 : 5;
      else return j;
    }
  };
  for (let i = 0; i < tex.length; i++) {
    const ch = tex[i]!;
    if (ch === "\\") {
      const nextCh = tex[i + 1];
      if (nextCh === "{") {
        groupDepth += 1;
        current += String.raw`\{`;
        i += 1;
        continue;
      }
      if (nextCh === "}") {
        groupDepth = Math.max(0, groupDepth - 1);
        current += String.raw`\}`;
        i += 1;
        continue;
      }
      const name = /^[a-zA-Z]+/.exec(tex.slice(i + 1))?.[0];
      if (name === "begin") env += 1;
      if (name === "end") env = Math.max(0, env - 1);
      if (name && braceDepth === 0 && groupDepth === 0 && env === 0) {
        if (CLAUSE_GAP.has(name)) {
          push();
          i = skipSpace(i) - 1;
          continue;
        }
        if (CLAUSE_BREAK_BEFORE.has(name)) push();
      }
      if (name) {
        current += `\\${name}`;
        i += name.length;
      } else {
        current += ch + (tex[i + 1] ?? "");
        i += 1;
      }
      continue;
    }
    if (ch === "{") {
      braceDepth += 1;
      current += ch;
      continue;
    }
    if (ch === "}") {
      braceDepth = Math.max(0, braceDepth - 1);
      current += ch;
      continue;
    }
    if (ch === "(" || ch === "[") {
      groupDepth += 1;
      current += ch;
      continue;
    }
    if (ch === ")" || ch === "]") {
      groupDepth = Math.max(0, groupDepth - 1);
      current += ch;
      continue;
    }
    if (braceDepth === 0 && groupDepth === 0 && env === 0) {
      if (ch === ";") {
        current += ";";
        push();
        i = skipSpace(i + 1) - 1;
        continue;
      }
      if (ch === ",") {
        const rest = tex.slice(i + 1);
        if (/^\s*\\q?quad(?![a-zA-Z])/.test(rest) && current.trim()) {
          current += ";";
          push();
          i = skipSpace(i + 1) - 1;
          continue;
        }
        const tight = TIGHT_SPACING_RE.exec(rest);
        if (tight) {
          const next = peekImmediateClause(tex, i + 1 + tight[0].length);
          const isEq = hasEquationRelation(current) && hasEquationRelation(next);
          current += isEq ? ";" : ",";
          push();
          i = skipSpace(i + 1) - 1;
          continue;
        }
      }
    }
    current += ch;
  }
  push();
  return clauses.length ? clauses : [tex];
}

/**
 * Parte una expresión delante de cada `=`, `<` o `>` suelto (fuera de llaves, paréntesis, `\left…\right` y
 * entornos): «a = b = c» → «a», «= b», «= c». Solo se usa cuando la expresión entera no cabe en la pizarra.
 */
export function splitAtRelations(tex: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";
  for (let i = 0; i < tex.length; i++) {
    const ch = tex[i]!;
    if (ch === "\\") {
      const name = /^[a-zA-Z]+/.exec(tex.slice(i + 1))?.[0];
      if (name === "begin" || name === "left") depth += 1;
      if (name === "end" || name === "right") depth = Math.max(0, depth - 1);
      let end = i + 1 + (name?.length ?? 1);
      // El delimitador de `\left(` o `\right]` y el signo de `\not=` van con su orden: no cuentan por su cuenta.
      if (name === "left" || name === "right" || name === "not") {
        while (tex[end] === " ") end += 1;
        end += tex[end] === "\\" ? 1 + (/^(?:[a-zA-Z]+|.)/.exec(tex.slice(end + 1))?.[0].length ?? 0) : 1;
      }
      current += tex.slice(i, end);
      i = end - 1;
      continue;
    }
    if (ch === "{" || ch === "(" || ch === "[") depth += 1;
    if (ch === "}" || ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
    if (depth === 0 && (ch === "=" || ch === "<" || ch === ">") && current.trim()) {
      parts.push(current);
      current = "";
    }
    current += ch;
  }
  if (current.trim()) parts.push(current);
  return parts;
}

/** Frases sueltas (`\text{…}` o una tabla de una columna de `\text{…}`): sus líneas, o `null` si lleva algo de cuentas. */
export function handProseLines(tex: string): string[] | null {
  const inner = /^\s*\\begin\{array\}\{l\}([\s\S]*)\\end\{array\}\s*$/.exec(tex)?.[1] ?? tex;
  const lines: string[] = [];
  for (const row of inner.split(String.raw`\\`)) {
    const text = /^\s*\\text\{((?:[^{}\\]|\\[%&#$_])*)\}\s*([;,.:]?)\s*$/.exec(row);
    if (!text) return null;
    lines.push(text[1]!.replace(/\\([%&#$_])/g, "$1") + text[2]!);
  }
  return lines;
}

/** Sitios donde KaTeX puede bajar además de línea: tras la coma de una lista y antes de una frase. */
const withBreaks = (tex: string) =>
  // El signo que abre la línea no se separa de lo que le sigue.
  tex.replace(/^\s*([=<>])/, String.raw`$1\nobreak `).replace(/([,;])\\ /g, String.raw`$1\ \allowbreak `).replace(/\\ (?=\\text\{)/g, String.raw`\ \allowbreak `);

/** Una expresión completa: sus trozos en KaTeX, signos dibujados y flechas de paso, sin cortes por dentro. */
function HandClause({ tex, mode }: { tex: string; mode: HandFit["mode"] }) {
  const prose = mode === "whole" ? null : handProseLines(tex);
  if (prose) {
    return (
      <span className="pz-math-prose">
        {prose.map((line, index) => (
          <span key={index}>
            {/* En un nombre de campo (DNI_empleado) el `_` se escribe; HandText lo tomaría por un subíndice. */}
            {line.includes("_") ? line : <HandText text={line} />}
          </span>
        ))}
      </span>
    );
  }
  const whole = splitHandMath(tex);
  const pieces = mode !== "whole"
    ? whole.flatMap<HandPiece>((piece) => ("tex" in piece ? splitAtRelations(piece.tex).map((part) => ({ tex: mode === "anywhere" ? withBreaks(part) : part })) : [piece]))
    : whole;
  const render = (piece: (typeof pieces)[number], index: number) =>
    "tex" in piece ? (
      <HandKatex key={index} tex={piece.tex} />
    ) : "step" in piece ? (
      <StepArrow key={index} note={piece.step} />
    ) : (
      <HandSign key={index} symbol={piece.symbol} />
    );
  // Una flecha de paso o un signo suelto va con la expresión que le sigue: si no cabe, bajan juntos a la línea
  // siguiente y la flecha nunca se queda colgando al final.
  const groups: number[][] = [];
  let pending: number[] = [];
  pieces.forEach((piece, index) => {
    pending.push(index);
    if ("tex" in piece) {
      groups.push(pending);
      pending = [];
    }
  });
  if (pending.length) groups.push(pending);
  return (
    <span className="pz-math-clause">
      {groups.map((group) =>
        group.length === 1 ? (
          render(pieces[group[0]!]!, group[0]!)
        ) : (
          <span key={group[0]} className="pz-math-group">
            {group.map((index) => render(pieces[index]!, index))}
          </span>
        ),
      )}
    </span>
  );
}

/**
 * Cómo se acomoda una cuenta que no cabe a lo ancho:
 * - `whole`: cada expresión en una línea (lo normal);
 * - `relations`: baja de línea delante de `=`, `≈`, `≤`…, y el signo empieza la línea siguiente;
 * - `anywhere`: además, tras un `+` o un `−`.
 * `scale` encoge la letra cuando un trozo que no se puede partir (una matriz, una frase) sigue sin caber.
 */
type HandFit = { mode: "whole" | "relations" | "anywhere"; scale: number };

const WHOLE: HandFit = { mode: "whole", scale: 1 };
/** Antes de partir por un `+` se prefiere encoger un poco la letra; nunca por debajo del mínimo. */
const SLIGHT_SCALE = 0.85;
const MIN_SCALE = 0.55;
/** Lo que puede sobresalir el trazo de la última letra sin que se note, en píxeles. */
const FIT_TOLERANCE = 2;

/** El siguiente intento para una cuenta de ancho `needed` en un hueco de ancho `room`. */
export function nextHandFit(fit: HandFit, needed: number, room: number): HandFit {
  if (needed <= room + FIT_TOLERANCE) return fit;
  if (fit.mode === "whole") return { mode: "relations", scale: 1 };
  const scale = Math.floor(((fit.scale * room) / needed) * 100) / 100;
  if (fit.mode === "relations" && scale < SLIGHT_SCALE) return { mode: "anywhere", scale: 1 };
  const next = Math.max(MIN_SCALE, Math.min(scale, fit.scale - 0.01));
  return next < fit.scale ? { ...fit, scale: next } : fit;
}

/** Ancho del que dispone la cuenta en su paso o en la caja de la solución; `null` fuera de la pizarra. */
function handRoom(el: HTMLElement): { box: HTMLElement; room: number } | null {
  const holder = el.parentElement;
  if (!holder?.matches(".pz-line, .pz-answer, .pz-walk-sym, .pz-walk-num")) return null;
  // La caja de la solución crece con lo que lleva dentro: el límite es el de la fila que la contiene.
  const box = holder.matches(".pz-answer") ? holder.parentElement : holder;
  if (!box?.clientWidth) return null;
  const px = (node: Element, ...names: string[]) => {
    const style = getComputedStyle(node);
    return names.reduce((sum, name) => sum + (Number.parseFloat(style.getPropertyValue(name)) || 0), 0);
  };
  let room = box.clientWidth - px(box, "padding-left", "padding-right") - px(el, "margin-left", "margin-right");
  if (box !== holder) room -= px(holder, "padding-left", "padding-right", "border-left-width", "border-right-width");
  return { box, room };
}

/** Ancho que ocupan los trazos. No sirve `scrollWidth`: cuenta también el MathML oculto que KaTeX deja para lectores de pantalla. */
function handWidth(el: HTMLElement): number {
  const own = el.getBoundingClientRect();
  const zoom = el.offsetWidth ? own.width / el.offsetWidth : 1;
  let right = own.left;
  for (const mark of el.querySelectorAll(".katex-base, .pz-sign, .pz-step, .pz-math-prose")) {
    right = Math.max(right, mark.getBoundingClientRect().right);
  }
  return (right - own.left) / (zoom || 1);
}

/** Cuenta de la pizarra: expresiones completas que bajan de línea enteras; si una no cabe entera, se parte por sus signos. */
export function HandMath({ tex }: { tex: string }) {
  return <FittedHandMath key={tex} tex={tex} />;
}

function FittedHandMath({ tex }: { tex: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<HandFit>(WHOLE);
  // Hueco en el que hubo que partir la cuenta: solo si crece se vuelve a probar entera.
  const triedRoom = useRef(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let live = true;
    const measure = () => {
      const space = live ? handRoom(el) : null;
      if (!space) return;
      if (fit.mode !== "whole" && space.room > triedRoom.current + FIT_TOLERANCE) {
        triedRoom.current = 0;
        setFit(WHOLE);
        return;
      }
      const next = nextHandFit(fit, handWidth(el), space.room);
      if (next === fit) return;
      triedRoom.current = Math.max(triedRoom.current, space.room);
      setFit(next);
    };
    measure();
    // La letra manuscrita puede llegar después de pintar, y cambia los anchos.
    document.fonts?.addEventListener?.("loadingdone", measure);
    const box = handRoom(el)?.box;
    const observer = box && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (box) observer?.observe(box);
    return () => {
      live = false;
      document.fonts?.removeEventListener?.("loadingdone", measure);
      observer?.disconnect();
    };
  }, [fit]);

  return (
    <div
      ref={ref}
      className="pz-math"
      data-testid="hand-math"
      data-fit={fit.mode === "whole" ? undefined : fit.mode}
      style={fit.scale < 1 ? ({ "--pz-fit": fit.scale } as CSSProperties) : undefined}
    >
      {splitHandClauses(tex).map((clause, index) => (
        <HandClause key={index} tex={clause} mode={fit.mode} />
      ))}
    </div>
  );
}
