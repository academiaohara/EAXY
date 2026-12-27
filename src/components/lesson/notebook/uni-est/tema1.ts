/** Estadística; Tema 1: datos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Estadística; Tema 1";

export const CLASES = ["nominal", "ordinal", "discreta", "continua"] as const;
export const ENCARGOS_1 = [
  { t: "Peso de una pieza (g)", c: "continua", pista: "El peso se mide: entre dos valores siempre cabe otro." },
  { t: "Color de un coche", c: "nominal", pista: "Los colores no son números y no tienen un orden natural." },
  { t: "Averías en un mes", c: "discreta", pista: "Las averías se cuentan: 0, 1, 2…" },
  { t: "Calificación de A a D", c: "ordinal", pista: "Son categorías, pero van en orden." },
] as const;
export const INICIAL_1: string[] = ["?", "?", "?", "?"];
export function checkR1(v: readonly string[]): Check {
  const k = ENCARGOS_1.findIndex((e, i) => v[i] !== e.c);
  if (k < 0) return { ok: true, message: "Las cuatro bien: primero se mira si es un número y después si se cuenta, se mide o tiene orden." };
  return { ok: false, message: `Revisa «${ENCARGOS_1[k]!.t}». ${ENCARGOS_1[k]!.pista}` };
}

/** Reto de media y mediana: cuatro datos fijos y uno que se arrastra. */
export const R3 = { fijos: [2, 3, 4, 5], media: 6, objetivo: 16, inicial: 6, min: 0, max: 20 } as const;
export const media = (datos: readonly number[]) => datos.reduce((a, b) => a + b, 0) / datos.length;
export const mediana = (datos: readonly number[]) => {
  const s = [...datos].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
};
export const cuasivarianza = (datos: readonly number[]) => {
  const m = media(datos);
  return datos.reduce((a, x) => a + (x - m) ** 2, 0) / (datos.length - 1);
};
export function checkR3(x: number): Check {
  if (x === R3.objetivo) return { ok: true, message: "Eso es: la media sube hasta 6, pero la mediana sigue en 4." };
  const m = media([...R3.fijos, x]);
  return { ok: false, message: `Con el quinto dato en ${x}, la media es ${String(m).replace(".", ",")}. Para que sea 6, los cinco datos deben sumar 5 · 6.` };
}

/** Reto de los bigotes: datos ordenados y cuartiles dados. */
export const R6 = { datos: [1, 7, 8, 8, 10, 11, 12, 12, 17, 21], q1: 8, me: 10.5, q3: 12, lo: 7, hi: 17, min: 0, max: 22 } as const;
export function checkR6(lo: number, hi: number): Check {
  if (lo === R6.lo && hi === R6.hi) return { ok: true, message: "Eso es: los bigotes acaban en 7 y en 17; el 1 y el 21 quedan fuera como atípicos." };
  if (lo === 2 || hi === 18) return { ok: false, message: "Has puesto el bigote en la valla. El bigote acaba en un dato: el último que queda dentro." };
  if (lo === 1 || hi === 21) return { ok: false, message: "Has llegado al mínimo o al máximo. Ese dato pasa la valla: es atípico y se dibuja suelto." };
  return { ok: false, message: "Calcula primero las vallas: resta y suma 1,5 veces el RIC a los cuartiles." };
}
