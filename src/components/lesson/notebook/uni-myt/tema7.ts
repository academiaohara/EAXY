/**
 * Mecánica y Termodinámica; Tema 7 (segundo principio y máquinas térmicas): datos y corrección de los retos de las ocho
 * lecciones. Los retos se resuelven solo manipulando el dibujo. Q_C y Q_F se dan aquí como cantidades positivas.
 */

export const LEVEL = "Mecánica y Termodinámica; Tema 7";

export type Check = { ok: boolean; message: string };
const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
const coma = (v: number, d = 2) => String(Number(v.toFixed(d))).replace(".", ",").replace("-", "−");

// ── 1. Motor ────────────────────────────────────────────────────────────
/** Cede 600 J con rendimiento 0,25: absorbe 800 J. */
export const R1 = { F: 600, eta: 0.25, min: 600, max: 2400, step: 100, initial: 1600 } as const;
export function checkR1(Q: number): Check {
  const W = Q - R1.F;
  if (near(W / Q, R1.eta)) return { ok: true, message: "Si aprovecha el 25 %, cede el 75 %: 600 = 0,75 · 800. El trabajo son 200 J." };
  if (Q === 2400) return { ok: false, message: "2400 es 600 entre 0,25, pero los 600 J son calor cedido, no trabajo." };
  if (Q === R1.F) return { ok: false, message: "Así cede todo lo que absorbe y no hace trabajo." };
  return { ok: false, message: `Así el trabajo sería ${W} J y el rendimiento, ${W}/${Q} = ${coma(W / Q)}.` };
}

// ── 2. Frigorífico ──────────────────────────────────────────────────────
/** Extrae 600 J con eficiencia 3: consume 200 J y cede 800 J. */
export const R2 = { F: 600, eps: 3, min: 600, max: 1200, step: 50, initial: 1000 } as const;
export function checkR2(Q: number): Check {
  const W = Q - R2.F;
  if (W === 0) return { ok: false, message: "Así no consume trabajo, y sin trabajo el calor no pasa de la nevera a la cocina." };
  if (near(R2.F / W, R2.eps)) return { ok: true, message: "W = 600/3 = 200 J. A la cocina llegan los 600 J de la nevera y los 200 J del compresor." };
  return { ok: false, message: `Así el compresor daría ${W} J y la eficiencia sería 600/${W} = ${coma(R2.F / W)}.` };
}

// ── 3. Segundo principio ────────────────────────────────────────────────
/** Cada flecha entra en la máquina (true) o sale de ella: foco caliente, trabajo y foco frío. */
export type Sentidos = [boolean, boolean, boolean];
export const R3 = { initial: [true, false, false] as Sentidos } as const;
export function checkR3([c, w, f]: Sentidos): Check {
  if (c && w && f) return { ok: false, message: "Todo entra y nada sale: la energía se acumularía en la máquina, y en un ciclo no puede." };
  if (!c && !w && !f) return { ok: false, message: "Todo sale y nada entra: crearía energía. Va contra el primer principio." };
  if (!f) return { ok: false, message: c && !w ? "Esto es un motor: cede calor a la cámara. Hay que sacarlo de ella." : "La flecha de abajo mete calor en la cámara, y la queremos enfriar." };
  if (c) return { ok: false, message: "Convierte en trabajo todo el calor que toma. El segundo principio no lo permite: siempre hay que ceder una parte." };
  if (!w) return { ok: false, message: "El calor pasaría de la cámara fría a la cocina sin aportar nada, y además daría trabajo. Va contra el segundo principio." };
  return { ok: true, message: "Toma calor de la cámara, recibe trabajo y cede la suma a la cocina: es un frigorífico." };
}

// ── 4. Ciclo de Carnot ──────────────────────────────────────────────────
/** Carnot de un gas monoatómico con V_A = 1 L, V_B = 2 L y V_C = 6 L: V_D = 3 L. Presiones en bar. */
export const R4 = { VA: 1, VB: 2, VC: 6, pA: 6, gamma: 5 / 3, min: 1.5, max: 5.5, step: 0.5, initial: 4.5 } as const;
export const pC4 = () => (R4.pA * R4.VA * (R4.VB / R4.VC) ** (R4.gamma - 1)) / R4.VC;
export const pD4 = (V: number) => (pC4() * R4.VC) / V;
export function checkR4(V: number): Check {
  const vuelve = (V * R4.VB) / R4.VC;
  if (near(vuelve, R4.VA)) return { ok: true, message: "De B a C el volumen se multiplica por 3, así que de A a D también: 3 L. La adiabática llega justo a A y el ciclo se cierra." };
  return { ok: false, message: `Desde ${coma(V)} L, la adiabática llega a la isoterma caliente en ${coma(vuelve)} L y A está en 1 L. ${vuelve > R4.VA ? "Sigue comprimiendo antes de aislar el gas." : "Has comprimido demasiado."}` };
}

// ── 5. Teorema de Carnot ────────────────────────────────────────────────
/** Foco frío a 300 K y rendimiento máximo 0,40: el foco caliente está a 500 K. */
export const R5 = { TF: 300, eta: 0.4, min: 310, max: 900, step: 10, initial: 650 } as const;
export function checkR5(t: number): Check {
  if (near(1 - R5.TF / t, R5.eta)) return { ok: true, message: "300/500 = 0,60: como mínimo se cede el 60 % y como mucho se aprovecha el 40 %." };
  if (t === 750) return { ok: false, message: "300/750 = 0,40 es la parte que se cede. Lo que tiene que valer 0,40 es el rendimiento." };
  if (t === 420) return { ok: false, message: "420 K es un 40 % más que 300, pero el rendimiento se refiere a la temperatura del foco caliente." };
  return { ok: false, message: `Con ${t} K, el rendimiento máximo es 1 − 300/${t} = ${coma(1 - R5.TF / t)}.` };
}

// ── 6. Carnot inverso ───────────────────────────────────────────────────
/** Cámara a −3 °C (270 K) y exterior a 27 °C (300 K): para extraer 900 J hacen falta al menos 100 J. */
export const R6 = { Q: 900, TF: 270, TC: 300, min: 10, max: 400, step: 10, initial: 300 } as const;
export const minimo6 = () => (R6.Q * (R6.TC - R6.TF)) / R6.TF;
export function checkR6(W: number): Check {
  if (near(W, minimo6())) return { ok: true, message: "La eficiencia máxima es 270/30 = 9, y 900/9 = 100 J. Con menos trabajo no lo hace ninguna máquina." };
  if (W === 90) return { ok: false, message: "90 sale al dividir entre 300 K. Los 900 J se toman del foco frío, que está a 270 K." };
  const eps = coma(R6.Q / W);
  return { ok: false, message: W < minimo6() ? `Con ${W} J la eficiencia sería ${eps}, mayor que la de Carnot: imposible.` : `Con ${W} J funcionaría, con eficiencia ${eps}, pero se puede gastar menos.` };
}

// ── 7. Potencia ─────────────────────────────────────────────────────────
/** 1200 vueltas por minuto y un ciclo por vuelta: 20 ciclos/s. Para 6 kW, 300 J por ciclo: 2 L por 1,5 bar. */
export const R7 = { V1: 1, V2: 3, p1: 1, f: 20, P: 6000, min: 1.5, max: 5, step: 0.5, initial: 4 } as const;
export const trabajo7 = (p: number) => 100 * (R7.V2 - R7.V1) * (p - R7.p1);
export function checkR7(p: number): Check {
  const W = trabajo7(p);
  if (near(W * R7.f, R7.P)) return { ok: true, message: "1200 vueltas por minuto son 20 ciclos por segundo. 6000/20 = 300 J por ciclo: 2 L por 1,5 bar." };
  return { ok: false, message: `Cada ciclo daría ${W} J. Con 20 ciclos por segundo son ${coma((W * R7.f) / 1000)} kW.` };
}

// ── 8. Ciclo de Otto ────────────────────────────────────────────────────
/** Otto con gas monoatómico y 800 cm³ de volumen máximo: para rendimiento 0,75, r = 8 y el mínimo es 100 cm³. */
export const R8 = { V: 800, gamma: 5 / 3, eta: 0.75, min: 50, max: 600, step: 50, initial: 400 } as const;
export const eta8 = (V: number) => 1 - (V / R8.V) ** (R8.gamma - 1);
export function checkR8(V: number): Check {
  if (near(eta8(V), R8.eta)) return { ok: true, message: "r = 800/100 = 8. Como 8 elevado a 2/3 es 4, el rendimiento es 1 − 1/4 = 0,75." };
  if (V === 200) return { ok: false, message: "Con 200 cm³, r = 4. Falta el exponente: lo que tiene que valer 4 es r elevado a 2/3." };
  return { ok: false, message: `r = 800/${V} = ${coma(R8.V / V)} y el rendimiento sería ${coma(eta8(V))}.` };
}
