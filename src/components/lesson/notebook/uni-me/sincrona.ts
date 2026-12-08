/**
 * Máquinas Eléctricas (University) · Tema 2. Generadores I: generador síncrono en red.
 * Modelo puro (sin React), por fase y en valores por unidad, y corrección de los retos.
 *
 * La tensión de red U va sobre el eje real. Con E₀ = Ex + j·Ey:
 *   P = U·Ey / X      (P = E₀·U·sen δ / X)
 *   Q = U·(Ex − U) / X (Q = (E₀·U·cos δ − U²) / X), Q > 0: el generador cede reactiva.
 * Así, en el diagrama, la altura de la punta de E₀ es la potencia activa y su avance la reactiva.
 */

import { es, type Check } from "./transformador";

const EPS = 1e-9;
const deg = (r: number) => (r * 180) / Math.PI;

export function powers(ex: number, ey: number, x: number, u = 1) {
  const e = Math.hypot(ex, ey);
  return { p: (u * ey) / x, q: (u * (ex - u)) / x, e, delta: deg(Math.atan2(ey, ex)) };
}

/** Corriente (fasor) con E₀ = ex + j·ey, U = u y reactancia total x: I = (E₀ − U)/(jX). */
export function current(ex: number, ey: number, x: number, u = 1) {
  return { re: ey / x, im: -(ex - u) / x };
}

// ── Lección 1 · La máquina síncrona ──────────────────────────────────────
export const syncSpeed = (f: number, pairs: number) => (60 * f) / pairs;
export const L21 = { f: 50, target: 300, min: 1, max: 24 } as const;
export function checkS1(pairs: number): Check {
  const n = syncSpeed(L21.f, pairs);
  if (Math.abs(n - L21.target) < EPS)
    return { ok: true, message: `Conseguido: con ${pairs} pares (${2 * pairs} polos) gira a 60 · 50 / ${pairs} = 300 r/min, la velocidad de la turbina.` };
  if (n > L21.target)
    return { ok: false, message: `Con ${pairs} ${pairs === 1 ? "par" : "pares"} el rotor tendría que girar a ${es(n, 1)} r/min: demasiado rápido para la turbina. Faltan polos.` };
  return { ok: false, message: `Con ${pairs} pares giraría a ${es(n, 1)} r/min: más lento que la turbina. Sobran polos.` };
}

// ── Lección 2 · Circuito equivalente y diagrama fasorial ─────────────────
/** U = 1, X_s = 1,25, I = 0,8 con cos φ = 0,8 inductivo → E₀ = 1,6 + j0,8. */
export const L22 = { xs: 1.25, i: 0.8, cos: 0.8 } as const;
export const l22Target = () => {
  const sin = Math.sqrt(1 - L22.cos ** 2);
  return { ex: 1 + L22.xs * L22.i * sin, ey: L22.xs * L22.i * L22.cos };
};
export function checkS2(ex: number, ey: number): Check {
  const t = l22Target();
  const d = Math.hypot(ex - t.ex, ey - t.ey);
  if (d <= 0.021)
    return { ok: true, message: `Conseguido: E₀ = U + jX·I llega a (${es(t.ex)} ; ${es(t.ey)}). Su módulo es ${es(Math.hypot(t.ex, t.ey))} y δ = ${es(powers(t.ex, t.ey, L22.xs).delta, 1)}°.` };
  if (Math.abs(ey - t.ey) > 0.021)
    return { ok: false, message: `La altura de E₀ no cuadra: la componente de jX·I perpendicular a U vale X·I·cos φ = 1,25 · 0,8 · 0,8 = ${es(t.ey)}.` };
  return { ok: false, message: `La altura está bien, pero el avance no: la componente de jX·I paralela a U vale X·I·sen φ = 1,25 · 0,8 · 0,6 = ${es(t.ex - 1)}.` };
}

// ── Lección 3 · Potencia activa y reactiva ───────────────────────────────
/** X_s = 1,25 y la turbina da P = 0,8: la punta de E₀ se mueve sobre la recta Ey = 1. */
export const L23 = { xs: 1.25, p: 0.8, step: 0.02, min: 0.6, max: 2.2 } as const;
export const l23Ey = L23.p * L23.xs;
export function checkS3(ex: number): Check {
  const { q, e, delta } = powers(ex, l23Ey, L23.xs);
  if (Math.abs(q) < 1e-6)
    return { ok: true, message: `Conseguido: con E₀ = ${es(e, 3)} (δ = ${es(delta, 0)}°) el generador da los 0,8 de activa sin intercambiar reactiva: factor de potencia 1.` };
  if (q > 0)
    return { ok: false, message: `Q = ${es(q, 3)} > 0: el generador está sobreexcitado y cede reactiva. Baja la excitación.` };
  return { ok: false, message: `Q = ${es(q, 3)} < 0: está subexcitado y absorbe reactiva de la red. Sube la excitación.` };
}

// ── Lección 4 · Generador conectado a través de una reactancia ───────────
/** X_s = 1,25 y X_ext = 0,25 (transformador y línea); red de 1 p.u.; P = 0,8. */
export const L24 = { xs: 1.25, xe: 0.25, p: 0.8, step: 0.01, min: 0.8, max: 1.6, target: 1.05 } as const;
export const l24X = L24.xs + L24.xe;
export const l24Ey = L24.p * l24X;
/** Tensión en bornes del generador: U_b = U + jX_ext·I. */
export function terminal(ex: number, ey = l24Ey) {
  const i = current(ex, ey, l24X);
  const re = 1 - L24.xe * i.im;
  const im = L24.xe * i.re;
  return { ub: Math.hypot(re, im), i: Math.hypot(i.re, i.im) };
}
export function l24Reactive(ex: number) {
  const { q } = powers(ex, l24Ey, l24X);
  const { i } = terminal(ex);
  return { qNet: q, qTerm: q + L24.xe * i * i };
}
export function checkS4(ex: number): Check {
  const { ub } = terminal(ex);
  if (Math.abs(ub - L24.target) <= 0.005)
    return { ok: true, message: `Conseguido: en bornes hay ${es(ub, 3)} p.u. El generador cede ${es(l24Reactive(ex).qTerm, 3)} de reactiva; la línea se queda parte y a la red llega ${es(l24Reactive(ex).qNet, 3)}.` };
  return ub < L24.target
    ? { ok: false, message: `En bornes hay ${es(ub, 3)} p.u.: falta tensión. Sube la excitación.` }
    : { ok: false, message: `En bornes hay ${es(ub, 3)} p.u.: te has pasado. Baja la excitación.` };
}

// ── Lección 5 · Motor y límite de estabilidad ────────────────────────────
/** X_s = 1,25 y P = 0,6: la punta de E₀ va sobre Ey = 0,75; δ = 90° cuando Ex = 0. */
export const L25 = { xs: 1.25, p: 0.6, step: 0.05, min: -0.5, max: 1.5 } as const;
export const l25Ey = L25.p * L25.xs;
export function checkS5(ex: number): Check {
  const { e, delta } = powers(ex, l25Ey, L25.xs);
  if (ex < -EPS)
    return { ok: false, message: `δ = ${es(delta, 0)}°: has pasado de 90°. Con tan poca excitación la potencia máxima es menor que la de la turbina y el generador pierde el sincronismo.` };
  if (Math.abs(ex) < EPS)
    return { ok: true, message: `Conseguido: E₀ = ${es(e, 2)} con δ = 90°. Es la mínima excitación: con P = E₀·U/X = 0,6 se está justo en el límite de estabilidad estática.` };
  return { ok: false, message: `δ = ${es(delta, 0)}°: aún queda margen. Puedes bajar más la excitación.` };
}
