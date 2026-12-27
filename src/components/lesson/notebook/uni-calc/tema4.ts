/**
 * Cálculo; Tema 4 (funciones de varias variables): funciones de los dibujos y corrección de los retos. Los retos se
 * resuelven solo manipulando el dibujo; aquí se comprueba el valor al que se ha llevado.
 */

import { n } from "./dibujo";
import type { Check } from "./tema1";

export type { Check };

const near = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol;

// ── 1. Funciones de dos variables ───────────────────────────────────────
/** f = x² + y²: la curva de nivel c es la circunferencia de radio √c; la que pasa por P(1; 2) es c = 5. */
export const V1 = { px: 1, py: 2, cMin: 0.5, cMax: 8, step: 0.5, initial: 2, solucion: 5 } as const;
export const fV1 = (x: number, y: number) => x * x + y * y;
export function checkV1(c: number): Check {
  if (near(c, V1.solucion)) return { ok: true, message: "Eso es: f(1; 2) = 1 + 4 = 5, así que P está en la curva de nivel 5, la circunferencia de radio √5." };
  if (c < V1.solucion) return { ok: false, message: `La curva de nivel ${n(c)} es una circunferencia de radio ${n(Math.sqrt(c))}: pasa por dentro de P. Sube el plano.` };
  return { ok: false, message: `La curva de nivel ${n(c)} pasa por fuera de P: el plano corta la superficie demasiado arriba. Bájalo.` };
}

// ── 2. Límites dobles ───────────────────────────────────────────────────
/** f = (x² − y²)/(x² + y²): por la recta y = mx tiende a (1 − m²)/(1 + m²); vale 0 con m = ±1. */
export const V2 = { mMin: -2, mMax: 2, step: 0.25, initial: 0.25 } as const;
export const fV2 = (x: number, y: number) => (x * x - y * y) / (x * x + y * y);
export const limiteV2 = (m: number) => (1 - m * m) / (1 + m * m);
export function checkV2(m: number): Check {
  if (near(Math.abs(m), 1)) return { ok: true, message: "Eso es: por y = ±x el numerador es 0 y f vale 0 en toda la recta. Por y = 0 vale 1: dos límites distintos, así que el límite doble no existe." };
  return { ok: false, message: `Por la recta y = ${n(m)}x, f tiende a ${n(limiteV2(m))}, no a 0. Gira la recta.` };
}

// ── 3. Derivadas parciales ──────────────────────────────────────────────
/** f = x²y en P(1; 2): el corte y = 2 es g(x) = 2x², con pendiente ∂f/∂x(1; 2) = 2xy = 4. */
export const V3 = { x0: 1, y0: 2, mMin: -2, mMax: 8, step: 0.5, initial: 1, solucion: 4 } as const;
export const fV3 = (x: number, y: number) => x * x * y;
export function checkV3(m: number): Check {
  if (near(m, V3.solucion)) return { ok: true, message: "Eso es: con y = 2 fija, f = 2x² y su derivada en x = 1 es 4x = 4. Esa pendiente es ∂f/∂x(1; 2)." };
  if (m < V3.solucion) return { ok: false, message: "La recta corta la curva y se queda por debajo a la derecha: le falta pendiente." };
  return { ok: false, message: "La recta corta la curva y se mete por encima a la derecha: le sobra pendiente." };
}

// ── 4. Diferenciabilidad y plano tangente ───────────────────────────────
/** f = 4 − x² − y²/2 en P(−1; −1): f = 2,5; fx = −2x = 2; fy = −y = 1. */
export const V4 = { x0: -1, y0: -1, min: -3, max: 3, step: 0.5, initialA: 0, initialB: 0, a: 2, b: 1 } as const;
export const fV4 = (x: number, y: number) => 4 - x * x - (y * y) / 2;
export function checkV4(a: number, b: number): Check {
  if (near(a, V4.a) && near(b, V4.b)) return { ok: true, message: "Eso es: las pendientes del plano son las parciales, fx(−1; −1) = 2 y fy(−1; −1) = 1. El plano toca la superficie en P sin cortarla." };
  if (!near(a, V4.a) && !near(b, V4.b)) return { ok: false, message: "El plano corta la superficie en las dos direcciones: ninguna de sus pendientes coincide todavía con la parcial." };
  if (!near(a, V4.a)) return { ok: false, message: "En la dirección y ya encaja; en la dirección x el plano se separa de la superficie. Ajusta la pendiente en x." };
  return { ok: false, message: "En la dirección x ya encaja; en la dirección y el plano se separa de la superficie. Ajusta la pendiente en y." };
}

// ── 5. Gradiente y derivada direccional ─────────────────────────────────
/** f = x² + y² en P(−1; 1): ∇f = (−2; 2), que apunta a 135°; la derivada direccional máxima vale 2√2. */
export const V5 = { px: -1, py: 1, step: 15, initial: 0, solucion: 135 } as const;
export const fV5 = (x: number, y: number) => x * x + y * y;
export const angulo = (deg: number) => (((deg % 360) + 360) % 360);
export const direccionalV5 = (deg: number) => {
  const t = (deg * Math.PI) / 180;
  return -2 * Math.cos(t) + 2 * Math.sin(t);
};
export function checkV5(deg: number): Check {
  const a = angulo(deg);
  if (a === V5.solucion) return { ok: true, message: "Eso es: la flecha va como el gradiente (−2; 2), perpendicular a la circunferencia de nivel. Ahí la derivada direccional es máxima, |∇f| = 2√2 ≈ 2,83." };
  if (a === 315) return { ok: false, message: "Es la dirección de máxima bajada: la contraria al gradiente. Ahí la derivada direccional es mínima." };
  if (near(direccionalV5(a), 0, 1e-9)) return { ok: false, message: "Esa dirección es tangente a la curva de nivel: f no cambia y la derivada direccional vale 0." };
  return { ok: false, message: `En esa dirección f sube ${n(direccionalV5(a))} por unidad; hay una dirección en la que sube más.` };
}

// ── 7. Regla de la cadena ───────────────────────────────────────────────
/** f = x + y por el camino r(t) = (t; t²): h(t) = t + t², h′(t) = ∇f · r′ = 1 + 2t, que se anula en t = −1/2. */
export const V7 = { tMin: -2, tMax: 1.5, step: 0.25, initial: 1, solucion: -0.5 } as const;
export const fV7 = (x: number, y: number) => x + y;
export const derivadaV7 = (t: number) => 1 + 2 * t;
export function checkV7(t: number): Check {
  if (near(t, V7.solucion)) return { ok: true, message: "Eso es: r′(−1/2) = (1; −1) es perpendicular a ∇f = (1; 1), así que (f ∘ r)′ = 1 + 2t = 0. El camino toca ahí la curva de nivel sin cruzarla." };
  return { ok: false, message: `En t = ${n(t)}, (f ∘ r)′ = ∇f · r′ = ${n(derivadaV7(t))}: el camino cruza las curvas de nivel. Busca donde las toque.` };
}

// ── 8. Extremos relativos ───────────────────────────────────────────────
/** f = x² + kxy + y²: el origen es crítico; hessiano 4 − k². Silla si k > 2; el primer k de la rejilla es 2,5. */
export const V8 = { kMin: 0, kMax: 4, step: 0.5, initial: 1, solucion: 2.5 } as const;
export const fV8 = (k: number) => (x: number, y: number) => x * x + k * x * y + y * y;
export const hessianoV8 = (k: number) => 4 - k * k;
export function checkV8(k: number): Check {
  if (near(k, V8.solucion)) return { ok: true, message: "Eso es: con k = 2,5 el hessiano es 4 − 6,25 < 0, y el origen es un punto de silla. Por debajo de 2 era mínimo; con 2 justo, el criterio no decide." };
  if (near(k, 2)) return { ok: false, message: "Con k = 2 el hessiano vale 0: el criterio no decide (f = (x + y)² tiene un valle de mínimos, no una silla)." };
  if (k < 2) return { ok: false, message: `Con k = ${n(k)} el hessiano es ${n(hessianoV8(k))} > 0 y fxx = 2 > 0: el origen es un mínimo. Sube k.` };
  return { ok: false, message: "Ahí también es silla, pero hay un k menor de la rejilla con el que ya lo es." };
}

// ── 9. Extremos absolutos ───────────────────────────────────────────────
/** f = x² + y² − x en el disco x² + y² ≤ 4: en el borde vale 4 − 2cos θ, máximo 6 en θ = 180°. */
export const V9 = { r: 2, step: 15, initial: 45, solucion: 180 } as const;
export const fV9 = (x: number, y: number) => x * x + y * y - x;
export const bordeV9 = (deg: number) => 4 - 2 * Math.cos((deg * Math.PI) / 180);
export function checkV9(deg: number): Check {
  const a = angulo(deg);
  if (a === V9.solucion) return { ok: true, message: "Eso es: en el borde f = 4 − x vale como mucho 6, en (−2; 0). Dentro solo hay un punto crítico, (1/2; 0), que es el mínimo absoluto, −1/4." };
  if (a === 0) return { ok: false, message: "En (2; 0) f vale 2: es el menor valor del borde, no el mayor." };
  return { ok: false, message: `Ahí f vale ${n(bordeV9(a))}; en el borde f = 4 − x, así que crece cuanto más a la izquierda.` };
}

// ── 10. Extremos condicionados ──────────────────────────────────────────
/** f = x² + y² con x + y = 2: la circunferencia de nivel tangente a la recta es c = 2, en (1; 1). */
export const V10 = { cMin: 0.5, cMax: 5, step: 0.5, initial: 0.5, solucion: 2 } as const;
export const fV10 = (x: number, y: number) => x * x + y * y;
export function checkV10(c: number): Check {
  if (near(c, V10.solucion)) return { ok: true, message: "Eso es: la circunferencia x² + y² = 2 toca la recta en (1; 1), donde ∇f = (2; 2) es paralelo a ∇g = (1; 1). Es el mínimo condicionado, f = 2." };
  if (c < V10.solucion) return { ok: false, message: "La curva de nivel no llega a la recta: ningún punto de la restricción tiene ese valor. Sube c." };
  return { ok: false, message: "La curva de nivel corta la recta en dos puntos: entre ellos f es menor. Baja c hasta que solo la toque." };
}
