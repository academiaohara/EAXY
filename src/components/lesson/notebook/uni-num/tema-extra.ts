/** Métodos Numéricos: datos y corrección de los retos de las lecciones 2.9, 4.9 y 4.10. */
import type { Check } from "../uni-inf/tema1";

/** Sistema x² + y² = 5; y = x² − 3, con raíz (2; 1). Primer paso de Newton desde (1; 1). */
export const NEWTON2 = { inicial: [1, 1], objetivo: [2.5, 1], paso: 0.5, min: 0, max: 3 } as const;
export function checkNewton2(x: number, y: number): Check {
  const [ox, oy] = NEWTON2.objetivo;
  if (x === ox && y === oy) return { ok: true, message: "Eso es: (2,5; 1) es donde se cortan las dos rectas tangentes, el siguiente punto de Newton." };
  if (x === 2 && y === 1) return { ok: false, message: "Esa es la solución exacta. Un paso de Newton llega al corte de las rectas, no al de las curvas." };
  if (x + y === 3.5) return { ok: false, message: "Cumples la recta del círculo, pero no la de la parábola." };
  if (y === 2 * x - 4) return { ok: false, message: "Cumples la recta de la parábola, pero no la del círculo." };
  return { ok: false, message: "El punto tiene que estar sobre las dos rectas discontinuas a la vez." };
}

/** Datos en x = 0, π/2, π y 3π/2. */
export const FOURIER = { datos: [3, 3, -1, -1], objetivo: [1, 2, 2], min: -3, max: 3 } as const;
export const trig = ([a0, a1, b1]: readonly number[], x: number) => a0! + a1! * Math.cos(x) + b1! * Math.sin(x);
export function checkFourier(c: readonly number[]): Check {
  if (FOURIER.objetivo.every((v, k) => c[k] === v)) return { ok: true, message: "Eso es: a₀/2 = 1 es la media y a₁ = b₁ = 2 recogen la oscilación." };
  if (c[0] !== FOURIER.objetivo[0]) return { ok: false, message: "Empieza por el término constante: es la media de los cuatro datos." };
  if (c[1] !== FOURIER.objetivo[1]) return { ok: false, message: "Para el coseno compara x = 0 con x = π: la mitad de su diferencia." };
  return { ok: false, message: "Para el seno compara x = π/2 con x = 3π/2: la mitad de su diferencia." };
}

/** Mejor recta k·x para x³ en [−1; 1]. */
export const LEGENDRE = { objetivo: 0.6, inicial: 0.2, min: 0, max: 1.2, paso: 0.1 } as const;
export const errorRecta = (k: number) => 2 / 7 - (4 * k) / 5 + (2 * k * k) / 3;
export function checkLegendre(k: number): Check {
  if (Math.abs(k - LEGENDRE.objetivo) < 1e-9) return { ok: true, message: "Eso es: a₁ = 3/5. Es el valor de k con el error más pequeño." };
  if (Math.abs(k - 1) < 1e-9) return { ok: false, message: "Con k = 1 coincide en los extremos, pero el error total no es el mínimo." };
  if (k < LEGENDRE.objetivo) return { ok: false, message: "El error todavía baja si subes la pendiente." };
  return { ok: false, message: "Te has pasado: el error ha vuelto a subir." };
}
