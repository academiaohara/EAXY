/**
 * 4.º ESO B · 01 Números reales: intervalos y semirrectas (n4b-01 y n4b-02).
 * Modelo de un tramo de la recta y correcciones de los retos, sin React.
 */

export type Check = { ok: boolean; message: string };

/** Tramo de la recta: `a` y `b` son los extremos (null = infinito); `ca`/`cb`, si el extremo entra. */
export type Interval = { a: number | null; b: number | null; ca: boolean; cb: boolean };

export const es = (n: number) => n.toLocaleString("es-ES", { maximumFractionDigits: 2 }).replace("-", "−");

/** Notación de intervalo: [−2, 3), (−∞, 1]… El infinito siempre con paréntesis. */
export function notation(iv: Interval) {
  const left = iv.a === null ? "(−∞" : `${iv.ca ? "[" : "("}${es(iv.a)}`;
  const right = iv.b === null ? "+∞)" : `${es(iv.b)}${iv.cb ? "]" : ")"}`;
  return `${left}, ${right}`;
}

/** Desigualdad equivalente: −2 < x ≤ 3, x ≥ 1, ℝ… */
export function inequality(iv: Interval) {
  if (iv.a === null && iv.b === null) return "todos los números reales";
  if (iv.a === null) return `x ${iv.cb ? "≤" : "<"} ${es(iv.b!)}`;
  if (iv.b === null) return `x ${iv.ca ? "≥" : ">"} ${es(iv.a)}`;
  return `${es(iv.a)} ${iv.ca ? "≤" : "<"} x ${iv.cb ? "≤" : "<"} ${es(iv.b)}`;
}

/** ¿El número x está en el intervalo? */
export function contains(iv: Interval, x: number) {
  const okA = iv.a === null || (iv.ca ? x >= iv.a : x > iv.a);
  const okB = iv.b === null || (iv.cb ? x <= iv.b : x < iv.b);
  return okA && okB;
}

/** Explica qué falla al comparar el intervalo construido con el pedido. */
function compare(got: Interval, want: Interval, wantText: string): Check {
  if (got.a !== null && got.b !== null && got.a >= got.b) {
    return { ok: false, message: "El extremo izquierdo tiene que quedar a la izquierda del derecho." };
  }
  const issues: string[] = [];
  if (got.a !== want.a) {
    issues.push(want.a === null ? "por la izquierda no tiene final: lleva ese extremo hasta −∞" : `el extremo izquierdo es ${es(want.a)}, no ${got.a === null ? "−∞" : es(got.a)}`);
  } else if (want.a !== null && got.ca !== want.ca) {
    issues.push(`el ${es(want.a)} ${want.ca ? "sí entra (≤ o ≥): corchete" : "no entra (< o >): paréntesis"}`);
  }
  if (got.b !== want.b) {
    issues.push(want.b === null ? "por la derecha no tiene final: lleva ese extremo hasta +∞" : `el extremo derecho es ${es(want.b)}, no ${got.b === null ? "+∞" : es(got.b)}`);
  } else if (want.b !== null && got.cb !== want.cb) {
    issues.push(`el ${es(want.b)} ${want.cb ? "sí entra (≤ o ≥): corchete" : "no entra (< o >): paréntesis"}`);
  }
  if (issues.length === 0) return { ok: true, message: `Conseguido: ${wantText} es el intervalo ${notation(want)}.` };
  return { ok: false, message: `Tienes ${notation(got)}. ${issues[0]![0]!.toUpperCase()}${issues[0]!.slice(1)}.` };
}

/** n4b-01 · Construir −2 < x ≤ 3. */
export const WANT_01: Interval = { a: -2, b: 3, ca: false, cb: true };
export const checkIntervalo = (iv: Interval) => compare(iv, WANT_01, "−2 < x ≤ 3");

/** n4b-02 · Construir la parte común de x > −2 y x ≥ 1, que es x ≥ 1. */
export const WANT_02: Interval = { a: 1, b: null, ca: true, cb: false };
export const checkComun = (iv: Interval) => compare(iv, WANT_02, "la parte común de x > −2 y x ≥ 1, x ≥ 1,");
