/**
 * Álgebra Lineal; Tema 1 (números reales y complejos): cuentas con complejos para los dibujos y corrección de los
 * retos de las 7 lecciones. Los retos se resuelven solo manipulando el dibujo; aquí se comprueba dónde se ha dejado.
 */

import { decimalNumber } from "../format";
import { principalK, type Cx } from "./plano";

export const LEVEL = "Álgebra Lineal; Tema 1";

export type Check = { ok: boolean; message: string };

const near = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol;

// ── Cuentas con complejos ────────────────────────────────────────────────
export const suma = (z: Cx, w: Cx): Cx => [z[0] + w[0], z[1] + w[1]];
export const resta = (z: Cx, w: Cx): Cx => [z[0] - w[0], z[1] - w[1]];
export const producto = (z: Cx, w: Cx): Cx => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
export const conjugado = (z: Cx): Cx => [z[0], -z[1]];
export const modulo = (z: Cx) => Math.hypot(z[0], z[1]);
export const argumento = (z: Cx) => Math.atan2(z[1], z[0]);
export const polar = (r: number, t: number): Cx => [r * Math.cos(t), r * Math.sin(t)];
export function cociente(z: Cx, w: Cx): Cx {
  const d = w[0] * w[0] + w[1] * w[1];
  return [(z[0] * w[0] + z[1] * w[1]) / d, (z[1] * w[0] - z[0] * w[1]) / d];
}
export function potencia(z: Cx, n: number): Cx {
  let p: Cx = [1, 0];
  for (let k = 0; k < n; k += 1) p = producto(p, z);
  return p;
}

/** Número con coma decimal y signo menos tipográfico, sin ceros de más. */
const num = (v: number, digits = 2) => decimalNumber(Math.abs(v) < 1e-9 ? 0 : v, digits).plain;

/** Complejo en binómica para rótulos: «3 + 2i», «−1 − i», «2i», «0». */
export function binomica(z: Cx, digits = 2): string {
  const [a, b] = z.map((v) => (Math.abs(v) < 1e-9 ? 0 : v)) as [number, number];
  const im = (v: number) => (near(Math.abs(v), 1) ? "i" : `${num(Math.abs(v), digits)}i`);
  if (b === 0) return num(a, digits);
  if (a === 0) return `${b < 0 ? "−" : ""}${im(b)}`;
  return `${num(a, digits)} ${b < 0 ? "−" : "+"} ${im(b)}`;
}

/** Rótulo de k·π/12 simplificado: 0, π/4, −2π/3… */
export function piLabel(k: number, vuelta = 24) {
  if (k === 0) return "0";
  const den0 = vuelta / 2;
  const g = (a: number, b: number): number => (b === 0 ? a : g(b, a % b));
  const d = g(Math.abs(k), den0);
  const num0 = k / d;
  const den = den0 / d;
  const top = Math.abs(num0) === 1 ? "π" : `${Math.abs(num0)}π`;
  return `${num0 < 0 ? "−" : ""}${top}${den === 1 ? "" : `/${den}`}`;
}

// ── 1. Números reales ───────────────────────────────────────────────────
/** x² − |x − 1| = 1: las soluciones son −2 y 1 (una en cada tramo). */
export const R1 = { f: (x: number) => x * x - Math.abs(x - 1), min: -3, max: 3, step: 0.25, a: -1, b: 2 } as const;
export function checkR1(a: number, b: number): Check {
  const [lo, hi] = a <= b ? [a, b] : [b, a];
  if (near(lo, -2) && near(hi, 1)) return { ok: true, message: "Eso es: en x = −2 y en x = 1 la curva toca la recta y = 1. Cada solución sale de un tramo distinto." };
  const ok = [lo, hi].filter((x) => near(R1.f(x), 1)).length;
  if (ok === 1) return { ok: false, message: "Una de las dos asas ya está en un corte; falta llevar la otra al segundo punto donde la curva vale 1." };
  return { ok: false, message: "La curva aún no vale 1 en las asas: llévalas a los dos puntos donde corta a la recta y = 1." };
}

// ── 2. Forma binómica ───────────────────────────────────────────────────
/** (1 + i)·w = 1 + 5i: la única w es 3 + 2i. */
export const R2 = { z: [1, 1] as Cx, objetivo: [1, 5] as Cx, w: [1, 0] as Cx, min: [-3, -1] as Cx, max: [5, 4] as Cx } as const;
export function checkR2(w: Cx): Check {
  const p = producto(R2.z, w);
  if (near(p[0], 1) && near(p[1], 5)) return { ok: true, message: "Eso es: (1 + i)(3 + 2i) = 3 + 2i + 3i + 2i² = 1 + 5i." };
  if (near(p[1], 5)) return { ok: false, message: "La parte imaginaria del producto ya es 5; falta que la real sea 1." };
  if (near(p[0], 1)) return { ok: false, message: "La parte real del producto ya es 1; falta que la imaginaria sea 5." };
  return { ok: false, message: "El producto todavía no cae en 1 + 5i: mueve w y mira cómo se mueve el punto morado." };
}

// ── 3. Módulo y argumento ───────────────────────────────────────────────
/** Complejo de módulo 2 y argumento principal −2π/3 (tercer cuadrante): −1 − √3·i. */
export const R3 = { r: 1, k: 2, rObjetivo: 2, kObjetivo: -8 } as const;
export function checkR3(r: number, k: number): Check {
  const kp = principalK(k);
  if (near(r, 2) && kp === -8) return { ok: true, message: "Eso es: 2(cos(−2π/3) + i sen(−2π/3)) = −1 − √3·i, en el tercer cuadrante." };
  if (near(r, 2) && kp === 8) return { ok: false, message: "Es su conjugado: el ángulo 2π/3 es antihorario. Gira hacia abajo, en sentido horario." };
  if (near(r, 2)) return { ok: false, message: "El módulo ya es 2; falta el ángulo: −2π/3 se mide desde el semieje real positivo en sentido horario." };
  return { ok: false, message: "El módulo es la distancia al origen y tiene que valer 2." };
}

// ── 4. Producto y potencias ─────────────────────────────────────────────
/** Girar 3 + i un ángulo π/4 antihorario: multiplicar por e^{iπ/4}. */
export const R4 = { z: [3, 1] as Cx, k: 0, kObjetivo: 3 } as const;
export function checkR4(k: number): Check {
  const kp = principalK(k);
  if (kp === 3) return { ok: true, message: "Eso es: multiplicar por e^(iπ/4) suma π/4 al argumento y no cambia el módulo. Sale √2 + 2√2·i." };
  if (kp === -3) return { ok: false, message: "Has girado π/4 en sentido horario: el giro antihorario es con ángulo positivo." };
  return { ok: false, message: kp === 0 ? "Multiplicar por 1 no gira nada: mueve w por la circunferencia." : `Has girado ${piLabel(kp)}; hace falta π/4.` };
}

// ── 5. Raíces n-ésimas ──────────────────────────────────────────────────
/** Raíces cúbicas de 8i: módulo 2 y argumentos π/6, 5π/6 y −π/2 (k = 2, 10, −6 en pasos de π/12). */
export const R5 = { r: 1, k: 0, raices: [2, 10, -6] } as const;
/** w³ en polares: módulo r³ y ángulo 3k (en pasos de π/12). */
export const cuboR5 = (r: number, k: number) => ({ r: r ** 3, k: principalK(3 * k) });
export function checkR5(r: number, k: number): Check {
  const kp = principalK(k);
  const c = cuboR5(r, k);
  if (near(r, 2) && (R5.raices as readonly number[]).includes(kp)) return { ok: true, message: "Eso es: las tres puntas del triángulo elevadas al cubo dan 8i. Da igual cuál de ellas arrastres." };
  if (near(r, 2)) return { ok: false, message: `El módulo ya vale: 2³ = 8. Falta el ángulo: tres veces el de w tiene que ser π/2, y ahora es ${piLabel(c.k)}.` };
  if (c.k === 6) return { ok: false, message: "El ángulo ya vale; el módulo de w³ es el cubo del de w y tiene que dar 8." };
  return { ok: false, message: "w³ tiene módulo r³ y ángulo triple: busca r con r³ = 8 y un ángulo que, triplicado, dé π/2." };
}

// ── 6. Real e imaginario puro ───────────────────────────────────────────
/** z₁ = 1 − 3i y z₂ = a + 2i: z₁/z₂ es imaginario puro si z₁ ⟂ z₂, es decir, a = 6. */
export const R6 = { z1: [1, -3] as Cx, b: 2, a: 1, min: -2, max: 8, step: 0.5 } as const;
export function checkR6(a: number): Check {
  if (near(a, 6)) return { ok: true, message: "Eso es: con a = 6 los dos vectores forman un ángulo recto y z₁/z₂ = −i/2." };
  const c = cociente(R6.z1, [a, R6.b]);
  return { ok: false, message: `El cociente aún tiene parte real (${num(c[0])}): los argumentos tienen que diferir en π/2.` };
}

// ── 7. Polinomios con coeficientes reales ───────────────────────────────
/** Raíces −3 y 2 + i: la tercera, para que los coeficientes sean reales, es 2 − i. */
export const R7 = { fijas: [[-3, 0], [2, 1]] as Cx[], w: [0, 2] as Cx, min: [-4, -3] as Cx, max: [4, 2] as Cx } as const;
/** Coeficientes de (x − r₁)(x − r₂)(x − r₃) de mayor a menor grado (complejos). */
export function coeficientes(raices: readonly Cx[]): Cx[] {
  let c: Cx[] = [[1, 0]];
  for (const r of raices) {
    const next: Cx[] = c.map(() => [0, 0] as Cx).concat([[0, 0]]);
    c.forEach((ck, i) => {
      next[i] = suma(next[i]!, ck);
      next[i + 1] = resta(next[i + 1]!, producto(ck, r));
    });
    c = next;
  }
  return c;
}
export function checkR7(w: Cx): Check {
  if (near(w[0], 2) && near(w[1], -1)) return { ok: true, message: "Eso es: con 2 − i el polinomio es x³ − x² − 7x + 15, todos los coeficientes reales." };
  if (near(w[1], 0)) return { ok: false, message: "Con una tercera raíz real, 2 + i queda sola y los coeficientes siguen teniendo parte imaginaria." };
  return { ok: false, message: "Algún coeficiente tiene parte imaginaria: las raíces no reales tienen que ir en parejas conjugadas." };
}
