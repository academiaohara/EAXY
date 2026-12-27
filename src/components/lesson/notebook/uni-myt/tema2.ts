/**
 * Mecánica y Termodinámica; Tema 2 (dinámica de la partícula): datos y corrección de los retos de las ocho lecciones.
 * Los retos se resuelven solo manipulando el dibujo. En ellos g = 10 m/s².
 */

export const LEVEL = "Mecánica y Termodinámica; Tema 2";

export type Check = { ok: boolean; message: string };
type Par = [number, number];
const G = 10;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;

// ── 1. Segunda ley ──────────────────────────────────────────────────────
/** m = 2 kg y a = (1; 0): la suma de fuerzas es (2; 0), así que la tercera es (−2; 2). */
export const R1 = { m: 2, a: [1, 0] as Par, f1: [3, 1] as Par, f2: [1, -3] as Par, punta: [-1, -1] as Par, min: [-5, -3] as Par, max: [5, 3] as Par } as const;
export const tercera = (): Par => [R1.m * R1.a[0] - R1.f1[0] - R1.f2[0], R1.m * R1.a[1] - R1.f1[1] - R1.f2[1]];
export function checkR1(f: Par): Check {
  const [x, y] = tercera();
  if (f[0] === x && f[1] === y) return { ok: true, message: "Las tres fuerzas suman (2; 0) N, que es la masa, 2 kg, por la aceleración, (1; 0) m/s²." };
  if (f[0] === -R1.f1[0] - R1.f2[0] && f[1] === y) return { ok: false, message: "Así las fuerzas se anulan y la aceleración sería nula. Tienen que sumar masa por aceleración." };
  if (f[1] !== y) return { ok: false, message: "En el eje y no hay aceleración: las componentes verticales de las tres fuerzas tienen que sumar cero." };
  return { ok: false, message: "El eje y está bien. En el eje x, las tres componentes tienen que sumar masa por aceleración." };
}

// ── 2. Plano inclinado ──────────────────────────────────────────────────
/** Sin rozamiento, a = g·sen α: 5 m/s² con α = 30°. */
export const R2 = { a: 5, min: 10, max: 60, step: 5, initial: 45 } as const;
export const aPlano = (ang: number) => G * Math.sin((ang * Math.PI) / 180);
export function checkR2(ang: number): Check {
  const a = aPlano(ang);
  if (near(a, R2.a)) return { ok: true, message: "sen 30° = 0,5, así que la aceleración es la mitad de g. La masa del bloque no influye." };
  return { ok: false, message: a > R2.a ? "Baja demasiado deprisa: la componente del peso paralela al plano es mayor de la que hace falta." : "Baja demasiado despacio: la componente del peso paralela al plano es menor de la que hace falta." };
}

// ── 3. Rozamiento ───────────────────────────────────────────────────────
/** 5 kg, μe = 0,4 y μd = 0,3: máximo estático 20 N; con 10 N no se mueve (10 N) y con 30 N desliza (15 N). */
export const R3 = { m: 5, mue: 0.4, mud: 0.3, Fa: 10, Fb: 30, min: 0, max: 30, step: 5, initial: { a: 20, b: 20 } } as const;
export const rozamiento = (F: number) => (F <= R3.mue * R3.m * G + 1e-9 ? F : R3.mud * R3.m * G);
export function checkR3(a: number, b: number): Check {
  if (!near(a, rozamiento(R3.Fa))) return { ok: false, message: a > R3.Fa ? "Con 10 N: el rozamiento no puede superar a la fuerza que empuja, o la caja se movería hacia atrás." : "Con 10 N: la caja sigue en reposo, así que las dos fuerzas horizontales se anulan." };
  if (!near(b, rozamiento(R3.Fb))) return { ok: false, message: "Con 10 N está bien. Con 30 N se supera el máximo estático y la caja desliza: actúa el rozamiento dinámico." };
  return { ok: true, message: "Con 10 N la caja no se mueve y el rozamiento vale lo justo, 10 N. Con 30 N desliza y vale 0,3 · 50 = 15 N." };
}

// ── 4. Polea móvil ──────────────────────────────────────────────────────
/** B baja 4 m; la cuerda que recoge se reparte entre los dos tramos de la polea móvil: A sube 2 m. */
export const R4 = { baja: 4, min: -4, max: 4, step: 1, initial: 0 } as const;
export function checkR4(sube: number): Check {
  if (sube === R4.baja / 2) return { ok: true, message: "Los 4 m de cuerda se reparten entre los dos tramos que sujetan la polea móvil: A sube 2 m, y su aceleración también es la mitad." };
  if (sube === 0) return { ok: false, message: "Si B baja y la cuerda no se estira, A no puede quedarse quieto." };
  if (sube < 0) return { ok: false, message: "Va al revés: al bajar B, la cuerda tira de la polea móvil hacia arriba." };
  if (sube === R4.baja) return { ok: false, message: "Subiría lo mismo si colgara directamente de la cuerda. Aquí la polea móvil cuelga de dos tramos." };
  return { ok: false, message: "La cuerda tendría que cambiar de longitud. Cuenta cuánto se acorta cada uno de los dos tramos de la polea móvil." };
}

// ── 5. Bloques apilados ─────────────────────────────────────────────────
/** 2 kg sobre 3 kg, μe = 0,4 y suelo liso: a máxima = μe·g = 4 y F = 5 · 4 = 20 N. */
export const R5 = { arriba: 2, abajo: 3, mu: 0.4, min: 2, max: 40, step: 2, initial: 8 } as const;
export const fuerzaMaxima = () => (R5.arriba + R5.abajo) * R5.mu * G;
export function checkR5(F: number): Check {
  if (near(F, fuerzaMaxima())) return { ok: true, message: "El rozamiento puede acelerar el bloque de arriba hasta 4 m/s². Para que los 5 kg lleven esa aceleración hacen falta 20 N." };
  if (F > fuerzaMaxima()) return { ok: false, message: "El de abajo se escapa: el rozamiento no basta para dar al de arriba esa aceleración." };
  return { ok: false, message: "Van juntos, pero se puede tirar con más fuerza. Busca la aceleración máxima que el rozamiento da al bloque de arriba." };
}

// ── 6. Rizo ─────────────────────────────────────────────────────────────
/** m = 1 kg, v = 6 m/s, R = 2 m: hacen falta 18 N hacia el centro; el peso pone 10 y la pista, 8. */
export const R6 = { m: 1, v: 6, R: 2, min: -10, max: 28, step: 2, initial: 4 } as const;
export const normalArriba = () => (R6.m * R6.v * R6.v) / R6.R - R6.m * G;
export function checkR6(N: number): Check {
  const c = (R6.m * R6.v * R6.v) / R6.R;
  if (near(N, normalArriba())) return { ok: true, message: "Hacia el centro hacen falta 18 N: el peso pone 10 y la pista, los otros 8." };
  if (N < 0) return { ok: false, message: "La pista solo puede empujar hacia dentro: en el punto más alto, hacia abajo." };
  if (near(N, c)) return { ok: false, message: "18 N es la suma de fuerzas hacia el centro, no la normal: el peso también apunta al centro." };
  if (near(N, c + R6.m * G)) return { ok: false, message: "Ese valor sería el del punto más bajo. Arriba, el peso y la normal apuntan los dos hacia el centro." };
  return { ok: false, message: "La normal y el peso tienen que sumar la masa por la aceleración normal, v²/R." };
}

// ── 7. Muelle vertical ──────────────────────────────────────────────────
/** k = 200 N/m y m = 3 kg: equilibrio a 15 cm; soltada desde la longitud natural, baja hasta 30 cm. */
export const R7 = { k: 200, m: 3, min: 0, max: 40, step: 5, initial: { eq: 5, bajo: 20 } } as const;
export const equilibrio = () => ((R7.m * G) / R7.k) * 100;
export function checkR7(eq: number, bajo: number): Check {
  if (!near(eq, equilibrio())) return { ok: false, message: "En el equilibrio, la fuerza del muelle compensa el peso, 30 N: despeja el alargamiento de la ley de Hooke." };
  if (!near(bajo, 2 * equilibrio())) return { ok: false, message: "El equilibrio está bien. Ahora oscila alrededor de él y baja tanto como la distancia desde la que se soltó." };
  return { ok: true, message: "Equilibrio a 15 cm. Se suelta 15 cm por encima, que es la amplitud, y baja otros 15 cm por debajo: 30 cm." };
}

// ── 8. Fuerza central ───────────────────────────────────────────────────
/** En (2; 0) la velocidad es (0; 4). En (−4; 0), al doble de distancia, vale la mitad: (0; −2). */
export const R8 = { cerca: [2, 0] as Par, vCerca: [0, 4] as Par, lejos: [-4, 0] as Par, punta: [-3, 2] as Par, min: [-7, -4] as Par, max: [-2, 4] as Par } as const;
export function checkR8(punta: Par): Check {
  const v: Par = [punta[0] - R8.lejos[0], punta[1] - R8.lejos[1]];
  if (v[0] === 0 && v[1] === -2) return { ok: true, message: "Al doble de distancia, la mitad de velocidad: el producto r · v es 8 en los dos puntos y el sentido de giro es el mismo." };
  if (v[0] !== 0) return { ok: false, message: "La velocidad es tangente a la trayectoria: en ese extremo es vertical." };
  if (v[1] >= 0) return { ok: false, message: "La partícula gira en sentido antihorario: por el lado izquierdo pasa hacia abajo." };
  return { ok: false, message: "La dirección y el sentido están bien. El módulo sale de que r · v se conserva entre los dos puntos." };
}
