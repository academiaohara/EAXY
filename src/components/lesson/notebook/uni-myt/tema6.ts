/**
 * Mecánica y Termodinámica; Tema 6 (gases ideales y primer principio): datos y corrección de los retos de las ocho
 * lecciones. Los retos se resuelven solo manipulando el dibujo. En los diagramas, V en litros y p en bar: 1 bar·L = 100 J.
 */

export const LEVEL = "Mecánica y Termodinámica; Tema 6";

export type Check = { ok: boolean; message: string };
/** Punto del diagrama p-V: volumen y presión. */
export type EstadoVp = [number, number];
const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
const coma = (v: number, d = 2) => String(Number(v.toFixed(d))).replace(".", ",").replace("-", "−");

// ── 1. Ecuación de estado ───────────────────────────────────────────────
/** 6 L a 1 bar y 300 K que pasan a 2 bar y 400 K: ocupan 4 L. */
export const R1 = { V1: 6, p1: 1, T1: 300, p2: 2, T2: 400, min: 2, max: 8, step: 1, initial: 6 } as const;
export const volumen2 = () => (((R1.p1 * R1.V1) / R1.T1) * R1.T2) / R1.p2;
export function checkR1(V: number): Check {
  if (near(V, volumen2())) return { ok: true, message: "1 · 6 / 300 = 2 · 4 / 400. El doble de presión divide el volumen entre 2, y la temperatura lo multiplica por 4/3." };
  if (V === 3) return { ok: false, message: "3 L sale si solo cambia la presión. La temperatura también ha subido." };
  if (V === 8) return { ok: false, message: "8 L sale si solo cambia la temperatura. La presión también ha subido." };
  return { ok: false, message: `Con ${V} L y 400 K la presión sería ${coma((R1.p1 * R1.V1 * R1.T2) / R1.T1 / V)} bar, y el manómetro marca 2.` };
}

// ── 2. Trabajo ──────────────────────────────────────────────────────────
/** De A (1 L, 3 bar) a B (5 L, 1 bar) por dos isobaras y una isócora en V. W = 200V + 200 J; para 1000 J, V = 4 L. */
export const R2 = { A: [1, 3] as EstadoVp, B: [5, 1] as EstadoVp, W: 1000, min: 1, max: 5, step: 1, initial: 2 } as const;
export const trabajo2 = (V: number) => 100 * (R2.A[1] * (V - R2.A[0]) + R2.B[1] * (R2.B[0] - V));
export function checkR2(V: number): Check {
  const W = trabajo2(V);
  if (near(W, R2.W)) return { ok: true, message: "3 bar · 3 L + 1 bar · 1 L = 10 bar·L, que son 1000 J." };
  return { ok: false, message: `El área son ${coma(W / 100)} bar·L: ${W} J. ${W < R2.W ? "Hace falta más superficie." : "Sobra superficie."}` };
}

// ── 3. Primer principio ─────────────────────────────────────────────────
/** Recibe 500 J de calor y su energía interna baja 200 J: ha realizado 700 J de trabajo. */
export const R3 = { Q: 500, dU: -200, min: -800, max: 800, step: 100, initial: 100 } as const;
export function checkR3(W: number): Check {
  if (near(W, R3.Q - R3.dU)) return { ok: true, message: "W = Q − ΔU = 500 − (−200) = 700 J. El gas da los 500 que recibe y 200 más, que salen de su energía interna." };
  if (W === R3.Q + R3.dU) return { ok: false, message: "Cuidado con el signo: ΔU es negativa y se resta. W = Q − ΔU." };
  if (W === -(R3.Q - R3.dU)) return { ok: false, message: "La cantidad es correcta, pero no el signo: aquí el gas se expande." };
  return { ok: false, message: `Con W = ${coma(W)} J quedaría ΔU = 500 − ${W < 0 ? `(${coma(W)})` : W} = ${coma(R3.Q - W)} J, y tiene que ser −200.` };
}

// ── 4. Calores molares ──────────────────────────────────────────────────
/** Gas diatómico que recibe 2800 J a presión constante: 2000 J son energía interna y 800 J, trabajo. */
export const R4 = { Q: 2800, min: 0, max: 2800, step: 100, initial: 1400 } as const;
export function checkR4(W: number): Check {
  if (near(W / R4.Q, 2 / 7)) return { ok: true, message: "De cada 7 partes de calor, 5 suben la energía interna y 2 son trabajo: 2000 y 800 J." };
  if (W === 0) return { ok: false, message: "Sin trabajo, el proceso sería a volumen constante. A presión constante el gas se expande." };
  if (W === 1100) return { ok: false, message: "Te acercas al reparto de un gas monoatómico, 3 y 2 partes. Este es diatómico." };
  return { ok: false, message: `Así ΔU/W = ${coma((R4.Q - W) / W)}. Ese cociente tiene que ser el del calor molar a volumen constante entre R.` };
}

// ── 5. Isobárico e isócoro ──────────────────────────────────────────────
/** A (2 L, 3 bar, 300 K); isobárico hasta 600 K, B (4 L, 3 bar), e isócoro hasta 300 K, C (4 L; 1,5 bar). [V, p_C]. */
export const R5 = { A: [2, 3] as EstadoVp, T: 300, TB: 600, TC: 300, V: { min: 1, max: 7 }, p: { min: 0.5, max: 3.5, step: 0.5 }, initial: [3, 2.5] as EstadoVp } as const;
const temp5 = (V: number, p: number) => (R5.T * p * V) / (R5.A[0] * R5.A[1]);
export function checkR5([V, p]: EstadoVp): Check {
  const TB = temp5(V, R5.A[1]);
  if (!near(TB, R5.TB)) return { ok: false, message: `En B habría ${coma(TB, 0)} K. A presión constante, el volumen crece igual que la temperatura.` };
  const TC = temp5(V, p);
  if (!near(TC, R5.TC)) return { ok: false, message: `B está bien. En C habría ${coma(TC, 0)} K: a volumen constante, la presión baja igual que la temperatura.` };
  return { ok: true, message: "La temperatura se duplica y el volumen también: 4 L. Después vuelve a la mitad y la presión también: 1,5 bar." };
}

// ── 6. Isotermo ─────────────────────────────────────────────────────────
/** Expansión isoterma de A (2 L, 6 bar) hasta el triple de volumen: B (6 L, 2 bar). */
export const R6 = { A: [2, 6] as EstadoVp, k: 3, V: { min: 1, max: 8 }, p: { min: 1, max: 7 }, initial: [4, 4] as EstadoVp } as const;
export function checkR6([V, p]: EstadoVp): Check {
  const c = R6.A[0] * R6.A[1];
  if (V !== R6.A[0] * R6.k) return { ok: false, message: `El volumen final tiene que ser el triple de 2 L, y B está en ${V} L.` };
  if (!near(p * V, c)) return { ok: false, message: `En B, p·V = ${p * V} bar·L y en A son ${c}. A temperatura constante no puede cambiar.` };
  return { ok: true, message: "p·V = 12 bar·L en los dos estados: con el triple de volumen, un tercio de la presión." };
}

// ── 7. Adiabático ───────────────────────────────────────────────────────
/** Gas diatómico que pasa de 1 L y 4 bar a 2 L sin calor: 4/2^1,4 = 1,52 bar. Presión en décimas de bar: 15. */
export const R7 = { A: [1, 4] as EstadoVp, V: 2, gamma: 1.4, min: 5, max: 38, step: 1, initial: 30 } as const;
export const presion7 = () => R7.A[1] * (R7.A[0] / R7.V) ** R7.gamma;
export function checkR7(d: number): Check {
  if (d === Math.round(10 * presion7())) return { ok: true, message: "4 entre 2 elevado a 1,4 son 1,5 bar. Queda por debajo de la isoterma (2 bar) porque el gas se ha enfriado." };
  if (d === 20) return { ok: false, message: "2 bar sale en una isoterma. Sin calor, el gas se enfría y la presión baja más." };
  return { ok: false, message: d > 20 ? "Por encima de 2 bar el gas se habría calentado, y al expandirse sin recibir calor se enfría." : `Con ${coma(d / 10)} bar, el producto de p por V elevado a γ vale ${coma((d / 10) * R7.V ** R7.gamma)}, y en A vale 4.` };
}

// ── 8. Ciclos ───────────────────────────────────────────────────────────
/** Ciclo rectangular con A (2 L, 1 bar, 300 K) y C opuesto: T_C = 1200 K y W = 200 J solo con C (4 L, 2 bar). */
export const R8 = { A: [2, 1] as EstadoVp, T: 300, TC: 1200, W: 200, V: { min: 3, max: 8 }, p: { min: 1.5, max: 4, step: 0.5 }, initial: [6, 3] as EstadoVp } as const;
export const neto = ([V, p]: EstadoVp) => 100 * (V - R8.A[0]) * (p - R8.A[1]);
export const tempC = ([V, p]: EstadoVp) => (R8.T * V * p) / (R8.A[0] * R8.A[1]);
export function checkR8(c: EstadoVp): Check {
  const [w, t] = [near(neto(c), R8.W), near(tempC(c), R8.TC)];
  if (w && t) return { ok: true, message: "El rectángulo mide 2 L por 1 bar: 200 J. Y en C, p·V es cuatro veces el de A: 1200 K." };
  if (w) return { ok: false, message: `El trabajo es correcto, pero en C habría ${coma(tempC(c), 0)} K.` };
  if (t) return { ok: false, message: `La temperatura es correcta, pero el ciclo daría ${coma(neto(c), 0)} J.` };
  return { ok: false, message: `Así el ciclo daría ${coma(neto(c), 0)} J y en C habría ${coma(tempC(c), 0)} K.` };
}
