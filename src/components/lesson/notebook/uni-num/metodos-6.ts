/** Métodos Numéricos; Tema 6: Euler, Heun, punto medio y estimación del error. Sin React ni redondeos. */

export type Edo = (t: number, y: number) => number;
/** Fila n: punto (t, y), pendiente al principio (k1), punto auxiliar (ta, ya) y pendiente allí (k2). */
export type FilaPaso = { n: number; t: number; y: number; k1: number; ta: number; ya: number; k2: number; m: number };
export type Metodo = "euler" | "heun" | "medio";

export function resolver(f: Edo, t0: number, y0: number, h: number, pasos: number, metodo: Metodo = "euler"): FilaPaso[] {
  const filas: FilaPaso[] = [];
  let y = y0;
  for (let n = 0; n <= pasos; n += 1) {
    const t = t0 + n * h;
    const k1 = f(t, y);
    const salto = metodo === "medio" ? h / 2 : h;
    const ta = t + salto;
    const ya = y + salto * k1;
    const k2 = f(ta, ya);
    const m = metodo === "euler" ? k1 : metodo === "heun" ? (k1 + k2) / 2 : k2;
    filas.push({ n, t, y, k1, ta, ya, k2, m });
    y += h * m;
  }
  return filas;
}

export const ultimo = (f: Edo, t0: number, y0: number, h: number, pasos: number, metodo: Metodo = "euler") =>
  resolver(f, t0, y0, h, pasos, metodo)[pasos]!.y;

export type EdoV = (t: number, u: readonly number[]) => number[];
/** Un paso de un sistema: K = h·F. `medio`: u + K2; `heun`: u + (K1 + K2)/2. */
export function pasoSistema(F: EdoV, t: number, u: readonly number[], h: number, metodo: "medio" | "heun") {
  const k1 = F(t, u).map((v) => h * v);
  const s = metodo === "medio" ? 0.5 : 1;
  const ua = u.map((v, i) => v + s * k1[i]!);
  const k2 = F(t + s * h, ua).map((v) => h * v);
  const sig = u.map((v, i) => v + (metodo === "medio" ? k2[i]! : (k1[i]! + k2[i]!) / 2));
  return { k1, ua, k2, u: sig };
}

/** Error con paso H si con paso h vale `error` y el método es de orden p. */
export const errorEscalado = (error: number, h: number, H: number, p: number) => error * (H / h) ** p;

/** Pasos para bajar de `tol` en un intervalo de longitud L. */
export function pasosNecesarios(error: number, h: number, tol: number, p: number, L: number) {
  const hMax = h * (tol / error) ** (1 / p);
  return Math.ceil(L / hMax);
}
