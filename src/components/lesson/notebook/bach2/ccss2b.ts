/**
 * Matemáticas CCSS II · lecciones sueltas sin gemela (n2b-160 en adelante).
 * Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };
type P2 = [number, number];

/** n2b-160 · Dibujar x − y = 2 con dos puntos: el sistema con 2x + y = 7 tiene solución (3, 1). */
export function checkRecta2x2(a: P2, b: P2): Check {
  const on = (p: P2) => p[0] - p[1] === 2;
  if (a[0] === b[0] && a[1] === b[1]) return { ok: false, message: "Los dos puntos coinciden: hacen falta dos puntos distintos para una recta." };
  const bad = [a, b].find((p) => !on(p));
  if (bad) return { ok: false, message: `(${es(bad[0])}, ${es(bad[1])}) no cumple x − y = 2: ${es(bad[0])} − ${es(bad[1])} = ${es(bad[0] - bad[1])}.` };
  return { ok: true, message: "Conseguido: las dos rectas se cortan en (3, 1). Sumando las ecuaciones: 3x = 9, x = 3 e y = 1." };
}

/** n2b-161 · E₂ → E₂ + k·E₁ en 2x + y = 7, x − y = 2. Con k = 1 desaparece la y: 3x = 9. */
export function checkEquivalente(k: number): Check {
  if (k === 1) return { ok: true, message: "Conseguido: E₂ + E₁ da 3x = 9. El sistema es equivalente (misma solución (3, 1)) y ya se resuelve de inmediato." };
  if (k === 0) return { ok: false, message: "Con k = 0 el sistema no cambia." };
  return { ok: false, message: `E₂ + (${es(k)})·E₁ da ${es(1 + 2 * k)}x ${k - 1 < 0 ? "−" : "+"} ${es(Math.abs(k - 1))}y = ${es(2 + 7 * k)}: la y no desaparece. La nueva recta sigue pasando por (3, 1).` };
}

/** n2b-162 · F = A·eˣ + B·cos x primitiva de 3eˣ − 2 sen x: A = 3, B = 2. */
export function checkExpTrig(a: number, b: number): Check {
  if (a === 3 && b === 2) return { ok: true, message: "Conseguido: F = 3eˣ + 2 cos x y F′ = 3eˣ − 2 sen x." };
  return { ok: false, message: `F′ = ${es(a)}eˣ ${b < 0 ? "+" : "−"} ${es(Math.abs(b))} sen x: tiene que ser 3eˣ − 2 sen x. Recuerda (cos x)′ = −sen x.` };
}
