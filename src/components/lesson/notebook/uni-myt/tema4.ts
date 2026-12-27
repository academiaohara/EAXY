/**
 * Mecánica y Termodinámica; Tema 4 (sólido rígido): datos y corrección de los retos de las ocho lecciones.
 * Los retos se resuelven solo manipulando el dibujo. En ellos g = 10 m/s².
 */

export const LEVEL = "Mecánica y Termodinámica; Tema 4";

export type Check = { ok: boolean; message: string };
type Par = [number, number];
const G = 10;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
const coma = (v: number, d = 2) => String(Number(v.toFixed(d))).replace(".", ",").replace("-", "−");

// ── 1. Centro de masas ──────────────────────────────────────────────────
/** 3 kg en (0; 0), 1 kg en (4; 0) y 2 kg que se colocan para que el centro de masas sea (2; 1): en (4; 3). */
export const R1 = { fijas: [{ m: 3, p: [0, 0] as Par }, { m: 1, p: [4, 0] as Par }], m: 2, c: [2, 1] as Par, initial: [1, 2] as Par, min: [0, 0] as Par, max: [6, 4] as Par } as const;
export function centro(p: Par): Par {
  const M = R1.m + R1.fijas.reduce((s, f) => s + f.m, 0);
  const de = (k: 0 | 1) => (R1.m * p[k] + R1.fijas.reduce((s, f) => s + f.m * f.p[k], 0)) / M;
  return [de(0), de(1)];
}
export function checkR1(p: Par): Check {
  const c = centro(p);
  const bien = [near(c[0], R1.c[0]), near(c[1], R1.c[1])];
  if (bien[0] && bien[1]) return { ok: true, message: "En x: (0 + 4 + 2 · 4) / 6 = 2. En y: 2 · 3 / 6 = 1. Cada coordenada se calcula por separado." };
  const donde = `Así el centro de masas queda en (${coma(c[0])}; ${coma(c[1])}).`;
  if (bien[0]) return { ok: false, message: `${donde} La x ya está; cambia la altura.` };
  if (bien[1]) return { ok: false, message: `${donde} La altura ya está; muévela en horizontal.` };
  return { ok: false, message: `${donde} La masa total es 6 kg: la suma de m · x tiene que dar 12.` };
}

// ── 2. Guldin ───────────────────────────────────────────────────────────
/** Rectángulo de 1 m de ancho y 2 m de alto que gira alrededor de un eje: V = 2π y_c S = 12π m³ con y_c = 3 m. */
export const R2 = { ancho: 1, alto: 2, V: 12, min: 0.5, max: 5, step: 0.5, initial: 1.5 } as const;
export const volumenPi = (c: number) => 2 * c * R2.ancho * R2.alto;
export function checkR2(c: number): Check {
  const V = volumenPi(c);
  if (near(V, R2.V)) return { ok: true, message: "2π · 3 · 2 = 12π m³: el centro recorre 6π m y el área es 2 m²." };
  return { ok: false, message: `Así sale un volumen de ${coma(V)}π m³. ${V < R2.V ? "El centro del rectángulo tiene que dar una vuelta más larga." : "El centro del rectángulo tiene que estar más cerca del eje."}` };
}

// ── 3. Cantidad de movimiento ───────────────────────────────────────────
/** 3 kg a 4 m/s y 1 kg a v quedan pegados a 2 m/s: 12 + v = 8, v = −4 m/s. */
export const R3 = { m1: 3, v1: 4, m2: 1, vf: 2, min: -6, max: 6, step: 1, initial: 2 } as const;
export function checkR3(v: number): Check {
  const vf = (R3.m1 * R3.v1 + R3.m2 * v) / (R3.m1 + R3.m2);
  if (near(vf, R3.vf)) return { ok: true, message: "Antes: 3 · 4 − 1 · 4 = 8 kg m/s. Después: 4 kg a 2 m/s, también 8." };
  if (v >= 0) return { ok: false, message: `Quedarían a ${coma(vf)} m/s. Para frenar tanto al primero, el segundo tiene que venir de frente.` };
  return { ok: false, message: `Quedarían a ${coma(vf)} m/s. La cantidad de movimiento total tiene que ser 4 · 2 = 8 kg m/s.` };
}

// ── 4. Equilibrio ───────────────────────────────────────────────────────
/** Tablón de 8 m y 10 kg apoyado en x = 3 m, con 30 kg en x = 1 m: los 25 kg van en x = 5 m. */
export const R4 = { L: 8, m: 10, apoyo: 3, m1: 30, x1: 1, m2: 25, min: 0, max: 8, step: 1, initial: 7 } as const;
/** Momento respecto del apoyo, positivo si el tablón baja por la derecha. */
export const momentoApoyo = (x: number) => G * (R4.m2 * (x - R4.apoyo) + R4.m * (R4.L / 2 - R4.apoyo) - R4.m1 * (R4.apoyo - R4.x1));
export function checkR4(x: number): Check {
  const M = momentoApoyo(x);
  if (near(M, 0)) return { ok: true, message: "Izquierda: 300 · 2 = 600 N m. Derecha: 100 · 1 del tablón y 250 · 2 del bloque, otros 600." };
  return { ok: false, message: M > 0 ? "El tablón cae por la derecha. Cuenta también su propio peso, aplicado en el centro." : "El tablón cae por la izquierda: el bloque necesita más brazo." };
}

// ── 5. Vuelco ───────────────────────────────────────────────────────────
/** Caja de 1 m de ancho y 3 m de alto con μ = 0,25: se puede empujar sin que vuelque hasta h = b/(2μ) = 2 m. */
export const R5 = { b: 1, alto: 3, mu: 0.25, min: 0.5, max: 3, step: 0.5, initial: 0.5 } as const;
export const alturaLimite = () => R5.b / (2 * R5.mu);
export function checkR5(h: number): Check {
  if (near(h, alturaLimite())) return { ok: true, message: "F = μmg y el momento límite es mg · 0,5 m: h = 0,5 / 0,25 = 2 m. No depende de la masa." };
  return h < alturaLimite() ? { ok: false, message: "Ahí desliza sin volcar, pero aún se puede empujar más arriba." } : { ok: false, message: "Ahí vuelca antes de deslizar: la normal ya no puede compensar el momento." };
}

// ── 6. Momento de inercia ───────────────────────────────────────────────
/** Barra de 12 kg y 2 m: I_c = 4 kg m². El eje se coloca para que I = 7 kg m²: a 50 cm del centro, a cualquier lado. */
export const R6 = { m: 12, L: 2, I: 7, min: -100, max: 100, step: 25, initial: 0 } as const;
export const inerciaBarra = (cm: number) => (R6.m * R6.L ** 2) / 12 + R6.m * (cm / 100) ** 2;
export function checkR6(cm: number): Check {
  const I = inerciaBarra(cm);
  if (near(I, R6.I)) return { ok: true, message: "4 + 12 · 0,5² = 7 kg m². Al otro lado del centro, a la misma distancia, vale lo mismo." };
  return { ok: false, message: `Ahí el momento de inercia es ${coma(I)} kg m². ${I < R6.I ? "Aleja el eje del centro de masas." : "Acerca el eje al centro de masas."}` };
}

// ── 7. Rotación con eje fijo ────────────────────────────────────────────
/** Disco con I = 3 kg m² y freno de 2 N m: para α = 2 rad/s², la fuerza de 20 N va a 40 cm del eje. */
export const R7 = { I: 3, alfa: 2, freno: 2, F: 20, min: 10, max: 100, step: 10, initial: 80 } as const;
export const alfaDisco = (cm: number) => (R7.F * (cm / 100) - R7.freno) / R7.I;
export function checkR7(cm: number): Check {
  const a = alfaDisco(cm);
  if (near(a, R7.alfa)) return { ok: true, message: "20 · 0,4 = 8 N m. Menos los 2 del freno quedan 6, y 6 / 3 = 2 rad/s²." };
  if (cm === 30) return { ok: false, message: "Con 6 N m bastaría si no hubiera freno: hay que vencer también sus 2 N m." };
  if (a <= 0) return { ok: false, message: "Ahí la fuerza no vence al freno y el disco no arranca." };
  return { ok: false, message: `Ahí la aceleración angular es ${coma(a)} rad/s². ${a < R7.alfa ? "Hace falta más brazo." : "Sobra brazo."}` };
}

// ── 8. Rodadura ─────────────────────────────────────────────────────────
/** Cilindro macizo que rueda sin deslizar y llega abajo a 4 m/s: gh = ¾v², h = 1,2 m. Altura en cm. */
export const R8 = { v: 4, min: 40, max: 240, step: 20, initial: 200 } as const;
export const alturaRodadura = () => (100 * 0.75 * R8.v ** 2) / G;
export function checkR8(cm: number): Check {
  if (near(cm, alturaRodadura())) return { ok: true, message: "gh = ½v² + ¼v² = 12: h = 1,2 m. Un tercio de la energía se va en girar." };
  if (cm === 80) return { ok: false, message: "Con 0,8 m bastaría si deslizara sin girar. Aquí parte de la energía va a la rotación." };
  return cm < alturaRodadura() ? { ok: false, message: "Llega más despacio: falta energía para moverse y girar a la vez." } : { ok: false, message: "Llega más deprisa de 4 m/s. Baja la altura de salida." };
}
