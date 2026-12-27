/**
 * Cálculo; Tema 2 (la integral): funciones de los dibujos y corrección de los retos. Los retos se resuelven solo
 * manipulando el dibujo; aquí se comprueba el valor al que se ha llevado.
 */

import type { Check } from "./tema1";

export type { Check };

const near = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol;

// ── 1. Primitivas ───────────────────────────────────────────────────────
/** Primitiva de 2x que pasa por (2; 1): x² + c con c = −3. Se elige c arrastrando el corte con el eje y. */
export const M1 = { punto: [2, 1] as const, cMin: -5, cMax: 3, step: 0.5, initial: 1 } as const;
export const primitivaM1 = (c: number) => (x: number) => x * x + c;
export function checkM1(c: number): Check {
  if (near(c, -3)) return { ok: true, message: "Eso es: x² − 3 tiene derivada 2x y vale 1 en x = 2. De toda la familia, solo esa pasa por el punto." };
  if (c > -3) return { ok: false, message: "La primitiva pasa por encima del punto: en x = 2 vale más de 1. Bájala." };
  return { ok: false, message: "La primitiva pasa por debajo del punto: en x = 2 vale menos de 1. Súbela." };
}

// ── 2. Cambio de variable ───────────────────────────────────────────────
/** ∫₀^1,2 2x·cos(x²) dx = ∫₀^T cos t dt con T = 1,2² = 1,44. Se arrastra el límite superior T sobre cos t. */
export const M2 = { b: 1.2, tMin: 0, tMax: 2.4, step: 0.04, initial: 0.4 } as const;
export const T_M2 = M2.b * M2.b;
export const areaM2 = (t: number) => Math.sin(t);
export function checkM2(t: number): Check {
  if (Math.abs(t - T_M2) <= 0.021)
    return { ok: true, message: "Con t = x², el límite x = 1,2 pasa a t = 1,44: las dos áreas valen sen 1,44 ≈ 0,99." };
  if (t < T_M2) return { ok: false, message: "Te quedas corto: el nuevo límite es lo que vale t = x² cuando x llega a 1,2." };
  return { ok: false, message: "Te pasas: el nuevo límite es lo que vale t = x² cuando x llega a 1,2, ni más ni menos." };
}

// ── 4. Racionales ───────────────────────────────────────────────────────
/** 3x/((x − 1)(x + 2)) = A/(x − 1) + B/(x + 2) con A = 1 y B = 2. A y B se suben y bajan con botones. */
export const M4 = { min: -3, max: 3, initial: [-1, 1] as const } as const;
export const racionalM4 = (x: number) => (3 * x) / ((x - 1) * (x + 2));
export const simplesM4 = (a: number, b: number) => (x: number) => a / (x - 1) + b / (x + 2);
export function checkM4(a: number, b: number): Check {
  if (a === 1 && b === 2) return { ok: true, message: "La suma de las dos fracciones simples coincide con la función en todos los puntos: A = 1 y B = 2." };
  if (a === 1) return { ok: false, message: "Cerca de x = 1 ya encaja; falla cerca de x = −2: ajusta B." };
  if (b === 2) return { ok: false, message: "Cerca de x = −2 ya encaja; falla cerca de x = 1: ajusta A." };
  return { ok: false, message: "Las dos curvas no coinciden. Mira cada asíntota: A decide cómo es cerca de x = 1 y B cerca de x = −2." };
}

// ── 5. Sumas de Riemann ─────────────────────────────────────────────────
/** x² en [0; 1]: S − s = 1/n. La partición más gruesa con S − s < 0,1 tiene n = 11 trozos. */
export const M5 = { a: 0, b: 1, nMin: 1, nMax: 20, initial: 3, tol: 0.1 } as const;
export const fM5 = (x: number) => x * x;
const sumaM5 = (n: number, alto: (i: number) => number) =>
  Array.from({ length: n }, (_, i) => alto(i) * (1 / n)).reduce((s, v) => s + v, 0);
export const superiorM5 = (n: number) => sumaM5(n, (i) => fM5((i + 1) / n));
export const inferiorM5 = (n: number) => sumaM5(n, (i) => fM5(i / n));
export function checkM5(n: number): Check {
  if (n === 11) return { ok: true, message: "Con 11 trozos la diferencia es 1/11 ≈ 0,091 < 0,1; con 10 sería justo 0,1, que no es menor." };
  if (n > 11) return { ok: false, message: "La diferencia ya es menor que 0,1, pero se puede con menos trozos: busca la partición más gruesa." };
  return { ok: false, message: "Aún hay demasiada diferencia entre la suma superior y la inferior: haz la partición más fina." };
}

// ── 6. Valor promedio ───────────────────────────────────────────────────
/** x² en [0; 3]: la integral es 9 y el valor promedio 9/3 = 3. Se sube o baja la altura del rectángulo. */
export const M6 = { a: 0, b: 3, hMin: 0, hMax: 9, step: 0.25, initial: 6 } as const;
export const fM6 = (x: number) => x * x;
export function checkM6(h: number): Check {
  if (near(h, 3)) return { ok: true, message: "Con altura 3 el rectángulo tiene área 3 · 3 = 9, la misma que bajo la parábola: el valor promedio es 3." };
  if (h > 3) return { ok: false, message: "El rectángulo tiene más área que la región bajo la curva: bájalo." };
  return { ok: false, message: "El rectángulo tiene menos área que la región bajo la curva: súbelo." };
}

// ── 7. Teorema fundamental ──────────────────────────────────────────────
/** F(x) = ∫₀^x (2 − t) dt es máxima donde F′ = 2 − x cambia de signo: x = 2. */
export const M7 = { xMin: 0, xMax: 4, step: 0.25, initial: 0.5 } as const;
export const fM7 = (t: number) => 2 - t;
export const integralM7 = (x: number) => 2 * x - (x * x) / 2;
export function checkM7(x: number): Check {
  if (near(x, 2)) return { ok: true, message: "Hasta 2 se suma área positiva y desde 2, negativa: F′(x) = 2 − x se anula ahí y F es máxima, F(2) = 2." };
  if (x < 2) return { ok: false, message: "Aún sigue subiendo: f es positiva, así que cada trozo más suma área." };
  return { ok: false, message: "Ya baja: a la derecha de 2 la función es negativa y resta área." };
}

// ── 8. Impropias de primera especie ─────────────────────────────────────
/** ∫₁^t dx/x² = 1 − 1/t: vale 0,9 en t = 10 (y tiende a 1). */
export const M8 = { tMin: 1, tMax: 14, step: 0.5, initial: 2 } as const;
export const fM8 = (x: number) => 1 / (x * x);
export const areaM8 = (t: number) => 1 - 1 / t;
export function checkM8(t: number): Check {
  if (near(t, 10)) return { ok: true, message: "1 − 1/10 = 0,9. Y aunque t siga creciendo, el área nunca pasa de 1: la integral impropia converge a 1." };
  if (t < 10) return { ok: false, message: "El área aún no llega a 0,9: lleva t más a la derecha." };
  return { ok: false, message: "El área pasa de 0,9: vuelve un poco hacia la izquierda." };
}

// ── 9. Impropias de segunda especie ─────────────────────────────────────
/** ∫_ε^1 dx/√x = 2 − 2√ε: vale 1,6 en ε = 0,04 (y tiende a 2 al acercar ε a 0). */
export const M9 = { eMin: 0.01, eMax: 1, step: 0.01, initial: 0.5 } as const;
export const fM9 = (x: number) => 1 / Math.sqrt(x);
export const areaM9 = (eps: number) => 2 - 2 * Math.sqrt(eps);
export function checkM9(eps: number): Check {
  if (near(eps, 0.04, 1e-4)) return { ok: true, message: "2 − 2 · 0,2 = 1,6. Al acercar ε a 0 el área tiende a 2: la integral converge aunque la función no esté acotada." };
  if (eps > 0.04) return { ok: false, message: "El área aún no llega a 1,6: acerca más el límite inferior a 0." };
  return { ok: false, message: "El área pasa de 1,6: aleja un poco el límite inferior de 0." };
}

// ── 10. Áreas ───────────────────────────────────────────────────────────
/** Región entre y = x e y = x² (área 1/6): la vertical x = k la parte en dos mitades con k = 1/2. */
export const M10 = { kMin: 0, kMax: 1, step: 0.05, initial: 0.8 } as const;
export const areaIzqM10 = (k: number) => (k * k) / 2 - (k * k * k) / 3;
export function checkM10(k: number): Check {
  if (near(k, 0.5)) return { ok: true, message: "Con k = 0,5 cada lado tiene 1/12 de área: la mitad de 1/6." };
  if (k > 0.5) return { ok: false, message: "La parte de la izquierda tiene más área: mueve la recta hacia la izquierda." };
  return { ok: false, message: "La parte de la derecha tiene más área: mueve la recta hacia la derecha." };
}

// ── 11. Volúmenes ───────────────────────────────────────────────────────
/** Cono al girar y = r·x/4 en [0; 4] alrededor de OX: V = π r² · 4/3. Con V = 12π, r = 3. */
export const M11 = { h: 4, rMin: 0.5, rMax: 4, step: 0.25, initial: 1.5 } as const;
export const volumenM11 = (r: number) => (Math.PI * r * r * M11.h) / 3;
export function checkM11(r: number): Check {
  if (near(r, 3)) return { ok: true, message: "π · 3² · 4/3 = 12π: el disco de cada x tiene radio 3x/4 y los discos suman ese volumen." };
  if (r < 3) return { ok: false, message: "El cono tiene menos de 12π de volumen: abre más la generatriz." };
  return { ok: false, message: "El cono tiene más de 12π de volumen: cierra la generatriz." };
}
