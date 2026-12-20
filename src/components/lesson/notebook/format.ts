/**
 * Números del cuaderno escritos como en un libro español: coma decimal,
 * «=» cuando el valor es exacto y «≈» solo cuando de verdad se redondea.
 * Los cocientes sencillos (4/3, −2/3…) se escriben como fracción.
 */

import { formatCalculusNumber } from "./calculus";

const EPS = 1e-9;
const MAX_DENOMINATOR = 12;

export type NotebookNumber = {
  /** Texto plano con coma decimal y signo menos tipográfico. */
  plain: string;
  /** El mismo valor en TeX ({,} para la coma). */
  tex: string;
  /** true si `plain`/`tex` representan el valor sin redondear. */
  exact: boolean;
};

function decimal(value: number, digits: number): NotebookNumber {
  const rounded = Number(value.toFixed(digits));
  const exact = Math.abs(value - rounded) <= EPS * Math.max(1, Math.abs(value));
  const text = (Object.is(rounded, -0) ? 0 : rounded).toLocaleString("es-ES", {
    maximumFractionDigits: digits,
    useGrouping: false,
  });
  return {
    plain: text.replace("-", "−"),
    tex: text.replace(",", "{,}"),
    exact,
  };
}

function fraction(value: number): NotebookNumber | null {
  for (let q = 2; q <= MAX_DENOMINATOR; q += 1) {
    const p = Math.round(value * q);
    if (p !== 0 && Math.abs(value * q - p) < 1e-7) {
      const sign = p < 0 ? "-" : "";
      return {
        plain: `${sign ? "−" : ""}${Math.abs(p)}/${q}`,
        tex: String.raw`${sign}\frac{${Math.abs(p)}}{${q}}`,
        exact: true,
      };
    }
  }
  return null;
}

/** Valor para leer: decimal exacto, fracción sencilla o decimal redondeado. */
export function notebookNumber(value: number, digits = 2): NotebookNumber {
  if (!Number.isFinite(value))
    return {
      plain: "no definido",
      tex: String.raw`\text{no definido}`,
      exact: true,
    };
  const asDecimal = decimal(value, digits);
  if (asDecimal.exact) return asDecimal;
  return fraction(value) ?? asDecimal;
}

/** Solo decimal (para rótulos del dibujo, donde una fracción estorba). */
export function decimalNumber(value: number, digits = 2): NotebookNumber {
  return decimal(value, digits);
}

/** «= 4» o «≈ 1,33» en TeX, según el valor sea exacto o no. */
export function texRelation(value: number, digits = 2): string {
  const n = notebookNumber(value, digits);
  return `${n.exact ? "=" : String.raw`\approx`}${n.tex}`;
}

/** «= 4» o «≈ 1,33» en texto plano (rótulos SVG). */
export function plainRelation(value: number, digits = 2): string {
  const n = decimalNumber(value, digits);
  return `${n.exact ? "=" : "≈"}\u00A0${n.plain}`;
}

/**
 * Como `texRelation`, con 4 decimales y notación científica para incrementos
 * diminutos (un h ≠ 0 nunca se escribe como 0).
 */
export function texRelationFine(value: number): string {
  if (value !== 0 && Number.isFinite(value) && Math.abs(value) < 1e-3) {
    const exact = Number(value.toPrecision(7)) === value;
    return `${exact ? "=" : String.raw`\approx`}${formatCalculusNumber(value).tex}`;
  }
  return texRelation(value, 4);
}

/** Versión en texto plano de `texRelationFine`. */
export function plainRelationFine(value: number): string {
  if (value !== 0 && Number.isFinite(value) && Math.abs(value) < 1e-3) {
    const exact = Number(value.toPrecision(7)) === value;
    return `${exact ? "=" : "≈"}\u00A0${formatCalculusNumber(value).plain}`;
  }
  const n = notebookNumber(value, 4);
  return `${n.exact ? "=" : "≈"}\u00A0${n.plain}`;
}
