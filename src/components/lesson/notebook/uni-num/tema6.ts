/** Métodos Numéricos; Tema 6: datos de las figuras y corrección del reto. */
import type { Check } from "../uni-inf/tema1";
import { num } from "./metodos";
import { resolver, type Edo } from "./metodos-6";

export const LEVEL = "Métodos Numéricos; Tema 6";

export const crece: Edo = (_t, y) => y;

const fReto: Edo = (t, y) => t - y;
export const R2 = { f: fReto, y0: 2, h: 0.5, min: 0, max: 3, paso: 0.125 } as const;
export const R2_SOLUCION = resolver(fReto, 0, 2, 0.5, 3).slice(1).map((r) => r.y); // 1; 0,75; 0,875

export function checkR2(ys: readonly number[]): Check {
  const k = R2_SOLUCION.findIndex((v, i) => Math.abs(v - (ys[i] ?? NaN)) > 1e-9);
  if (k < 0) return { ok: true, message: "Eso es: cada tramo sale con la pendiente f(t, y) de su punto de partida." };
  const t = k * R2.h;
  const yn = k === 0 ? R2.y0 : ys[k - 1]!;
  if (Math.abs(ys[k]! - (yn + R2.h * fReto(t + R2.h, yn))) < 1e-9)
    return { ok: false, message: `En el tramo ${k + 1} has usado el tiempo del final. Euler usa el del principio: t = ${num(t)}.` };
  if (Math.abs(ys[k]! - (yn + fReto(t, yn))) < 1e-9)
    return { ok: false, message: `En el tramo ${k + 1} has sumado la pendiente entera. Hay que sumar h por la pendiente.` };
  return { ok: false, message: `Revisa el punto ${k + 1}: sale del punto anterior sumando h por t − y, calculado allí.` };
}
