/**
 * Cálculo; Tema 1 (funciones de una variable): funciones de los dibujos y corrección de los retos de las 12 lecciones.
 * Los retos se resuelven solo manipulando el dibujo; aquí se comprueba el valor al que se ha llevado.
 */

export type Check = { ok: boolean; message: string };

const near = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol;

// ── 1. Números reales ───────────────────────────────────────────────────
/** Entorno de centro 2 dentro de (1; 4): el radio mayor es 1 (lo frena el extremo más cercano). */
export const L1 = { center: 2, a: 1, b: 4, rMin: 0.1, rMax: 2, step: 0.1, initial: 0.4 } as const;
export function checkL1(r: number): Check {
  if (near(r, 1)) return { ok: true, message: "Eso es: con r = 1 el entorno (1; 3) cabe y no se puede agrandar sin salirse por la izquierda." };
  if (r > 1) return { ok: false, message: "El entorno se sale del intervalo por la izquierda: 2 − r queda por debajo de 1." };
  return { ok: false, message: "Cabe, pero aún se puede agrandar: el radio mayor es la distancia al extremo más cercano." };
}

// ── 2. Funciones e inversa ──────────────────────────────────────────────
/** (x − 1)² en [a; 3]: es inyectiva si a ≥ 1, y el dominio más grande es con a = 1. */
export const L2 = { f: (x: number) => (x - 1) ** 2, b: 3, aMin: -1, aMax: 2.5, step: 0.25, initial: -0.5 } as const;
export function checkL2(a: number): Check {
  if (near(a, 1)) return { ok: true, message: "Con a = 1 cada altura se alcanza una sola vez y no se puede ampliar más el tramo: ya tiene inversa, 1 + √y." };
  if (a < 1) return { ok: false, message: "Aún hay horizontales que cortan dos veces: a la izquierda del vértice la parábola baja y luego sube." };
  return { ok: false, message: "Es inyectiva, pero has quitado más de lo necesario: se puede empezar más a la izquierda." };
}

// ── 3. Funciones elementales ────────────────────────────────────────────
/** Ventana de anchura π para el coseno, que contenga x = 1: solo vale [0; π]. */
export const L3 = { step: Math.PI / 12, kMin: -12, kMax: 12, initial: -6 } as const;
/** El extremo izquierdo de la ventana es k · π/12. */
export const ventanaInicio = (k: number) => (k * Math.PI) / 12;
export function checkL3(k: number): Check {
  const a = ventanaInicio(k);
  const contains = a <= 1 && 1 <= a + Math.PI;
  const injective = k % 12 === 0;
  if (contains && injective) return { ok: true, message: "En [0; π] el coseno baja de 1 a −1 sin repetir ningún valor: esa es la ventana del arcocoseno." };
  if (!contains) return { ok: false, message: "La ventana tiene que contener x = 1." };
  return { ok: false, message: "En esa ventana el coseno sube y baja: hay alturas que se repiten y no tendría inversa." };
}

// ── 4. Límite ε–δ ───────────────────────────────────────────────────────
/** f(x) = x² en x₀ = 1 con ε = 0,5: valen los δ con (1 + δ)² ≤ 1,5, es decir, δ ≤ √1,5 − 1 ≈ 0,22. */
export const L4 = { x0: 1, L: 1, eps: 0.5, dMin: 0.05, dMax: 0.8, step: 0.05, initial: 0.5 } as const;
export const deltaMax = Math.min(Math.sqrt(L4.L + L4.eps) - L4.x0, L4.x0 - Math.sqrt(L4.L - L4.eps));
export function checkL4(delta: number): Check {
  if (delta > 0 && delta <= deltaMax + 1e-9)
    return { ok: true, message: "Toda la curva sobre (1 − δ; 1 + δ) queda dentro de la banda: ese δ sirve para ε = 0,5." };
  return { ok: false, message: "La curva se sale de la banda por algún lado: estrecha el intervalo alrededor de 1." };
}

// ── 5. Infinitésimos equivalentes ──────────────────────────────────────
/** 1 − cos x frente a k·x²: solo con k = 1/2 el cociente tiende a 1 en 0. */
export const L5 = { kMin: 0.1, kMax: 1.5, step: 0.05, initial: 1 } as const;
export const cosResto = (x: number) => 1 - Math.cos(x);
export function checkL5(k: number): Check {
  if (near(k, 0.5)) return { ok: true, message: "Con k = 1/2 las dos curvas se pegan cerca de 0: 1 − cos x ~ x²/2." };
  return { ok: false, message: k > 0.5 ? "La parábola va por encima cerca de 0: el cociente no tiende a 1." : "La parábola va por debajo cerca de 0: el cociente no tiende a 1." };
}

// ── 6. Continuidad ──────────────────────────────────────────────────────
/** (1 − cos x)/x² si x < 0 y x + b si x ≥ 0: continua con b = 1/2. */
export const L6 = { bMin: -1, bMax: 2, step: 0.1, initial: 1.4 } as const;
export const izquierdaL6 = (x: number) => (x === 0 ? 0.5 : (1 - Math.cos(x)) / (x * x));
export function checkL6(b: number): Check {
  if (near(b, 0.5)) return { ok: true, message: "Los dos trozos llegan a 1/2: el límite por la izquierda coincide con f(0) = b." };
  return { ok: false, message: "Queda un salto en x = 0: el trozo de la derecha empieza a otra altura que aquella a la que llega el de la izquierda." };
}

// ── 7. Derivabilidad ────────────────────────────────────────────────────
/** x² si x ≤ 1 y ax + b si x > 1, dada por dos alturas: y₁ en x = 1 e y₂ en x = 2. Derivable: y₁ = 1, y₂ = 3. */
export const L7 = { yMin: -2, yMax: 6, step: 0.5, initial: { y1: 2, y2: 2 } } as const;
export const rectaL7 = (y1: number, y2: number) => ({ a: y2 - y1, b: 2 * y1 - y2 });
export function checkL7(y1: number, y2: number): Check {
  const { a } = rectaL7(y1, y2);
  if (!near(y1, 1)) return { ok: false, message: "Primero tiene que ser continua: la recta tiene que salir del punto (1; 1) de la parábola." };
  if (!near(a, 2)) return { ok: false, message: "Ya es continua, pero hace pico: la pendiente de la recta tiene que ser la de la parábola en 1, que es 2." };
  return { ok: true, message: "Continua y sin pico: a = 2 y b = −1. La recta es la tangente a la parábola en x = 1." };
}

// ── 8. Derivada de la inversa ──────────────────────────────────────────
/** f(x) = x³ + x pasa por (1; 2); su inversa pasa por (2; 1) con pendiente 1/f′(1) = 1/4. Asa en x = 4. */
export const L8 = { f: (x: number) => x ** 3 + x, yMin: 0, yMax: 4, step: 0.05, initial: 2.5, handleX: 4 } as const;
export const pendienteL8 = (y: number) => (y - 1) / (L8.handleX - 2);
export function checkL8(y: number): Check {
  const m = pendienteL8(y);
  if (near(m, 0.25)) return { ok: true, message: "Pendiente 1/4: la inversa en 2 tiene la pendiente inversa de la de f en 1, que es 4." };
  return { ok: false, message: m > 0.25 ? "Demasiado empinada: es la recta simétrica de la tangente de f respecto a y = x." : "Demasiado plana: es la recta simétrica de la tangente de f respecto a y = x." };
}
/** Inversa de x³ + x por bisección (es creciente). */
export function inversaL8(y: number) {
  let lo = -3;
  let hi = 3;
  for (let i = 0; i < 60; i += 1) {
    const mid = (lo + hi) / 2;
    if (L8.f(mid) < y) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

// ── 9. Teorema del valor medio ─────────────────────────────────────────
/** x³ en [0; 2]: la secante tiene pendiente 4 y la tangente es paralela en c = 2/√3 ≈ 1,15. */
export const L9 = { f: (x: number) => x ** 3, a: 0, b: 2, cMin: 0.05, cMax: 1.95, step: 0.01, initial: 0.5 } as const;
export const cLagrange = 2 / Math.sqrt(3);
export function checkL9(c: number): Check {
  if (Math.abs(c - cLagrange) <= 0.006) return { ok: true, message: "Ahí la tangente es paralela a la secante: 3c² = 4, c = 2/√3 ≈ 1,15." };
  return { ok: false, message: c < cLagrange ? "La tangente aún es menos empinada que la secante: avanza hacia la derecha." : "La tangente ya es más empinada que la secante: retrocede." };
}

// ── 10. Taylor ──────────────────────────────────────────────────────────
/** e¹ con el polinomio de grado n en 0: cota del error 3/(n + 1)!. El menor grado con cota < 0,001 es 6. */
export const L10 = { nMin: 1, nMax: 8, initial: 2, tol: 0.001 } as const;
export const factorial = (k: number): number => (k <= 1 ? 1 : k * factorial(k - 1));
export const cotaL10 = (n: number) => 3 / factorial(n + 1);
export const taylorExp = (n: number) => (x: number) => {
  let s = 0;
  for (let k = 0; k <= n; k += 1) s += x ** k / factorial(k);
  return s;
};
export function checkL10(n: number): Check {
  if (cotaL10(n) >= L10.tol) return { ok: false, message: "La cota del resto aún pasa de 0,001: sube el grado." };
  if (cotaL10(n - 1) < L10.tol) return { ok: false, message: "La cota ya se cumple, pero con un grado menor también: busca el menor." };
  return { ok: true, message: "Grado 6: la cota 3/7! ≈ 0,0006 ya es menor que 0,001 y con grado 5 (3/6! ≈ 0,004) no lo era." };
}

// ── 11. Optimización ───────────────────────────────────────────────────
/** Viga de un tronco de 16 cm de diámetro: resistencia ∝ b·h³ con b² + h² = 16². Máxima con b = 8. */
export const L11 = { d: 16, bMin: 1, bMax: 15, step: 0.5, initial: 11 } as const;
export const alturaViga = (b: number) => Math.sqrt(Math.max(0, L11.d ** 2 - b * b));
export const resistencia = (b: number) => b * alturaViga(b) ** 3;
export const bOptimo = L11.d / 2;
export function checkL11(b: number): Check {
  if (near(b, bOptimo)) return { ok: true, message: "b = 8 cm y h = 8√3 ≈ 13,9 cm: la derivada de b·h³ se anula ahí y la resistencia es máxima." };
  return { ok: false, message: b > bOptimo ? "Una viga más baja pierde mucho: la altura cuenta al cubo. Estrecha la base." : "Aún se gana ensanchando la base." };
}

// ── 12. Asíntota oblicua ───────────────────────────────────────────────
/** (x² + 1)/(x − 1) tiene la asíntota oblicua y = x + 1. Se coloca con dos asas en x = −4 y x = 6. */
export const L12 = { f: (x: number) => (x * x + 1) / (x - 1), xa: -4, xb: 6, yMin: -8, yMax: 10, step: 0.5, initial: { ya: 0, yb: 3 } } as const;
export const rectaL12 = (ya: number, yb: number) => {
  const m = (yb - ya) / (L12.xb - L12.xa);
  return { m, n: ya - m * L12.xa };
};
export function checkL12(ya: number, yb: number): Check {
  const { m, n } = rectaL12(ya, yb);
  if (near(m, 1) && near(n, 1)) return { ok: true, message: "y = x + 1: m = lím f(x)/x = 1 y n = lím (f(x) − x) = 1. La curva se pega a la recta a los dos lados." };
  if (!near(m, 1)) return { ok: false, message: "La inclinación no es la de la curva lejos del origen: m = lím f(x)/x." };
  return { ok: false, message: "La inclinación ya es buena, pero la recta está desplazada: n = lím (f(x) − m·x)." };
}
