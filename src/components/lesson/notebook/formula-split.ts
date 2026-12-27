/**
 * Parte una línea de fórmulas en fórmulas sueltas para que, si no caben a lo ancho, salten de línea en vez de quedar
 * cortadas con barra de desplazamiento lateral (parece que la ecuación está incompleta).
 *
 * Se parte en los separadores del nivel de arriba (fuera de llaves, paréntesis, corchetes, conjuntos `\{…\}` y
 * entornos `\begin…\end`):
 * - `,\quad`, `;\quad`, `,\qquad`, `;\qquad` (con o sin espacios);
 * - `,\ `, `,\;`, `;\ `, `;\;` entre dos ecuaciones o relaciones (`hasEquationRelation` a ambos lados);
 * - `\qquad` solo, salvo que lo que sigue sea una aclaración de la fórmula anterior: `(x \neq 4)`, `\text{…}`, `\to`,
 *   `\Rightarrow`… En ese caso se queda junto.
 *
 * Cada fórmula, salvo la última, termina en «;» (separador de la plataforma, en lugar de la coma).
 */
const ANNOTATION = /^(\(|\\(text|mathrm|to|rightarrow|Rightarrow|Longrightarrow|implies|iff|Leftrightarrow|leftarrow|Leftarrow)(?![a-zA-Z]))/;

const RELATION_COMMANDS = new Set([
  "approx",
  "neq",
  "ne",
  "le",
  "leq",
  "ge",
  "geq",
  "equiv",
  "sim",
  "simeq",
  "cong",
  "propto",
  "in",
  "notin",
  "subset",
  "subseteq",
  "supset",
  "supseteq",
  "perp",
  "parallel",
]);

const CLAUSE_BOUNDARY_COMMANDS = new Set([
  "quad",
  "qquad",
  "to",
  "rightarrow",
  "Rightarrow",
  "Longrightarrow",
  "implies",
  "iff",
  "Leftrightarrow",
  "paso",
]);

/** Indica si el fragmento contiene una relación (=, <, >, \approx, \neq, \in…) al nivel principal de llaves. */
export function hasEquationRelation(segment: string): boolean {
  let braceDepth = 0;
  for (let i = 0; i < segment.length; i++) {
    const ch = segment[i]!;
    if (ch === "\\") {
      const name = /^[a-zA-Z]+/.exec(segment.slice(i + 1))?.[0];
      if (name) {
        if (braceDepth === 0 && RELATION_COMMANDS.has(name)) return true;
        i += name.length;
      } else {
        i += 1;
      }
      continue;
    }
    if (ch === "{") braceDepth += 1;
    else if (ch === "}") braceDepth = Math.max(0, braceDepth - 1);
    else if (braceDepth === 0 && (ch === "=" || ch === "<" || ch === ">")) return true;
  }
  return false;
}

/** Lee desde `from` hasta la siguiente frontera de cláusula al nivel principal (coma, `;`, `\quad`, flecha…). */
export function peekImmediateClause(tex: string, from: number): string {
  let braceDepth = 0;
  let groupDepth = 0;
  let env = 0;
  for (let i = from; i < tex.length; i++) {
    const ch = tex[i]!;
    if (ch === "\\") {
      const nextCh = tex[i + 1];
      if (nextCh === "{") {
        groupDepth += 1;
        i += 1;
        continue;
      }
      if (nextCh === "}") {
        groupDepth = Math.max(0, groupDepth - 1);
        i += 1;
        continue;
      }
      const name = /^[a-zA-Z]+/.exec(tex.slice(i + 1))?.[0];
      if (name) {
        if (name === "begin") env += 1;
        else if (name === "end") env = Math.max(0, env - 1);
        else if (
          braceDepth === 0 &&
          groupDepth === 0 &&
          env === 0 &&
          CLAUSE_BOUNDARY_COMMANDS.has(name)
        ) {
          return tex.slice(from, i);
        }
        i += name.length;
      } else {
        i += 1;
      }
      continue;
    }
    if (ch === "{") braceDepth += 1;
    else if (ch === "}") braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === "(" || ch === "[") groupDepth += 1;
    else if (ch === ")" || ch === "]") groupDepth = Math.max(0, groupDepth - 1);
    else if ((ch === "," || ch === ";") && braceDepth === 0 && groupDepth === 0 && env === 0) {
      return tex.slice(from, i);
    }
  }
  return tex.slice(from);
}

const TIGHT_SPACING_RE = /^(?:\s*(?:\\ |\\;))+\s*/;

export function splitFormula(tex: string): string[] {
  if (tex.includes("\\begin")) return [tex];
  const parts: string[] = [];
  let braceDepth = 0;
  let groupDepth = 0;
  let start = 0;
  let i = 0;

  const cut = (end: number, next: number) => {
    const part = tex.slice(start, end).trim();
    if (part) parts.push(part);
    start = next;
  };

  /** ¿En `at` (tras espacios) empieza `\quad` o `\qquad`? Devuelve el comando y dónde acaba (con los espacios). */
  const quadSpacing = (at: number) => {
    const match = /^\s*\\(qquad|quad)(?![a-zA-Z])\s*/.exec(tex.slice(at));
    return match ? { command: match[1], end: at + match[0].length } : null;
  };

  /** ¿En `at` empieza espacio TeX corto (`\ ` o `\;`)? Devuelve dónde acaba. */
  const tightSpacing = (at: number) => {
    const match = TIGHT_SPACING_RE.exec(tex.slice(at));
    return match ? { end: at + match[0].length } : null;
  };

  while (i < tex.length) {
    const ch = tex[i]!;
    if (ch === "\\") {
      const nextCh = tex[i + 1];
      if (nextCh === "{") {
        groupDepth += 1;
        i += 2;
        continue;
      }
      if (nextCh === "}") {
        groupDepth = Math.max(0, groupDepth - 1);
        i += 2;
        continue;
      }
      const name = /^\\([a-zA-Z]+)/.exec(tex.slice(i));
      if (!name) {
        i += 2; // `\,`, `\;`…: un solo carácter escapado.
        continue;
      }
      if (braceDepth === 0 && groupDepth === 0 && name[1] === "qquad") {
        const end = quadSpacing(i)!.end;
        if (!ANNOTATION.test(tex.slice(end)) && tex.slice(start, i).trim()) {
          cut(i, end);
          i = end;
          continue;
        }
      }
      i += name[0].length;
      continue;
    }
    // Llaves, paréntesis y corchetes: dentro de `(1,\quad 2)` o de `\frac{…}{…}` no se parte.
    if (ch === "{") braceDepth++;
    else if (ch === "}") braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === "(" || ch === "[") groupDepth++;
    else if (ch === ")" || ch === "]") groupDepth = Math.max(0, groupDepth - 1);
    else if (braceDepth === 0 && groupDepth === 0 && (ch === "," || ch === ";")) {
      const gap = quadSpacing(i + 1);
      if (gap && tex.slice(start, i).trim()) {
        cut(i, gap.end);
        i = gap.end;
        continue;
      }
      const tight = tightSpacing(i + 1);
      if (tight) {
        const prev = tex.slice(start, i).trim();
        if (ch === ";") {
          if (prev && tex.slice(tight.end).trim()) {
            cut(i, tight.end);
            i = tight.end;
            continue;
          }
        } else if (prev) {
          const next = peekImmediateClause(tex, tight.end);
          if (hasEquationRelation(prev) && hasEquationRelation(next)) {
            cut(i, tight.end);
            i = tight.end;
            continue;
          }
        }
      }
    }
    i++;
  }
  cut(tex.length, tex.length);
  if (parts.length <= 1) return [tex];
  return parts.map((part, index) => (index < parts.length - 1 ? `${part};` : part));
}
