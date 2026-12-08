/**
 * Máquinas Eléctricas (University) · Tema 3. Motores I: motor de inducción de jaula.
 * Modelo puro (sin React) y corrección de los retos.
 *
 * n₁ = 60·f/p (sincronismo), s = (n₁ − n)/n₁, f₂ = s·f.
 * Circuito equivalente por fase con R₁, X₁, X_μ, R₂′/s y X₂′ (sin R_Fe), reducido a Thévenin para el par.
 */

import { es, type Check } from "./transformador";

const EPS = 1e-9;

export const syncSpeed = (f: number, pairs: number) => (60 * f) / pairs;
export const slip = (n1: number, n: number) => (n1 - n) / n1;

// ── Lección 1 · Campo giratorio y deslizamiento ──────────────────────────
/** Motor de 4 polos a 50 Hz: la frecuencia de las corrientes del rotor debe ser 2 Hz. */
export const M31 = { f: 50, pairs: 2, f2: 2, step: 10, min: 1300, max: 1500 } as const;
export const m31N1 = syncSpeed(M31.f, M31.pairs);
export const rotorFreq = (n: number) => slip(m31N1, n) * M31.f;
export function checkM1(n: number): Check {
  const f2 = rotorFreq(n);
  if (Math.abs(f2 - M31.f2) < 1e-6)
    return { ok: true, message: `Conseguido: a ${es(n, 0)} r/min el deslizamiento es ${es(slip(m31N1, n) * 100, 1)} % y el rotor ve el campo pasar a 0,04 · 50 = 2 Hz.` };
  if (n >= m31N1 - EPS)
    return { ok: false, message: "A la velocidad de sincronismo el rotor no corta el campo: no se induce nada y no hay par. Un motor de inducción siempre gira algo más despacio." };
  return f2 > M31.f2
    ? { ok: false, message: `Las corrientes del rotor van a ${es(f2, 1)} Hz: el rotor va demasiado lento respecto al campo. Acércalo al sincronismo.` }
    : { ok: false, message: `Las corrientes del rotor van a ${es(f2, 1)} Hz: el rotor va demasiado cerca del campo. Frénalo un poco.` };
}

// ── Lección 2 · Circuito equivalente y par ───────────────────────────────
/** Motor de 400 V en estrella, 4 polos, 50 Hz. Valores por fase en ohmios. */
export const MOTOR = { u: 400 / Math.sqrt(3), r1: 0.4, x1: 1.0, r2: 0.35, x2: 1.0, xm: 30, n1: 1500 } as const;

type Cx = { re: number; im: number };
const cx = (re: number, im = 0): Cx => ({ re, im });
const add = (a: Cx, b: Cx): Cx => cx(a.re + b.re, a.im + b.im);
const mul = (a: Cx, b: Cx): Cx => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a: Cx, b: Cx): Cx => {
  const d = b.re * b.re + b.im * b.im;
  return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
};
const abs = (a: Cx) => Math.hypot(a.re, a.im);

/** Equivalente Thévenin visto desde el rotor (sin R_Fe). */
export function thevenin(m = MOTOR) {
  const zs = cx(m.r1, m.x1);
  const zm = cx(0, m.xm);
  const z = div(mul(zm, zs), add(zm, zs));
  const u = m.u * abs(div(zm, add(zm, zs)));
  return { u, r: z.re, x: z.im };
}

const omega1 = (n1: number) => (2 * Math.PI * n1) / 60;

/** Par (N·m) a la velocidad n (r/min); con tensión relativa k = U/Un. */
export function torque(n: number, k = 1, m = MOTOR) {
  const s = Math.max(slip(m.n1, n), 1e-9);
  const th = thevenin(m);
  const r2s = m.r2 / s;
  return (3 * (k * th.u) ** 2 * r2s) / (omega1(m.n1) * ((th.r + r2s) ** 2 + (th.x + m.x2) ** 2));
}

/** Corriente de línea (A) a la velocidad n. */
export function lineCurrent(n: number, m = MOTOR) {
  const s = Math.max(slip(m.n1, n), 1e-9);
  const z2 = cx(m.r2 / s, m.x2);
  const zm = cx(0, m.xm);
  const z = add(cx(m.r1, m.x1), div(mul(zm, z2), add(zm, z2)));
  return m.u / abs(z);
}

/** Carga de ventilador: par cuadrático con la velocidad, 82 N·m a 1 450 r/min. */
export const M32 = { load: 82, at: 1450, step: 5, min: 1000, max: 1495 } as const;
export const fanTorque = (n: number) => M32.load * (n / M32.at) ** 2;
export function checkM2(n: number): Check {
  const diff = torque(n) - fanTorque(n);
  if (Math.abs(n - M32.at) < EPS)
    return { ok: true, message: `Conseguido: a ${es(n, 0)} r/min el motor da ${es(torque(n), 1)} N·m y el ventilador pide ${es(fanTorque(n), 1)} N·m. Absorbe ${es(lineCurrent(n), 1)} A.` };
  return diff > 0
    ? { ok: false, message: `Aquí el motor da ${es(torque(n), 1)} N·m y la carga solo pide ${es(fanTorque(n), 1)} N·m: sobra par y el grupo acelera.` }
    : { ok: false, message: `Aquí el motor da ${es(torque(n), 1)} N·m y la carga pide ${es(fanTorque(n), 1)} N·m: falta par y el grupo frena.` };
}

// ── Lección 3 · Balance de potencias ─────────────────────────────────────
/** P_a = 12 kW en el entrehierro, motor de 4 polos a 1 440 r/min: s = 4 %. */
export const M33 = { pa: 12000, n1: 1500, n: 1440, step: 0.01, min: 0, max: 0.2 } as const;
export const m33Slip = slip(M33.n1, M33.n);
export function checkM3(cut: number): Check {
  const pcu2 = cut * M33.pa;
  if (Math.abs(cut - m33Slip) < 1e-6)
    return { ok: true, message: `Conseguido: s · Pa = 0,04 · 12 000 = ${es(pcu2, 0)} W se pierden en el cobre de la jaula y ${es(M33.pa - pcu2, 0)} W se convierten en potencia mecánica.` };
  return cut > m33Slip
    ? { ok: false, message: `Con ese reparto el rotor perdería ${es(pcu2, 0)} W: eso corresponde a un deslizamiento del ${es(cut * 100, 0)} %, y este motor va al 4 %.` }
    : { ok: false, message: `Con ese reparto el rotor perdería solo ${es(pcu2, 0)} W: correspondería a un deslizamiento del ${es(cut * 100, 0)} %. Va al 4 %.` };
}

// ── Lección 4 · Característica lineal y tensión ──────────────────────────
/** Zona lineal: M = Mn · (s/sn) · (U/Un)². Par de carga constante igual al nominal. */
export const M34 = { n1: 1500, nN: 1452, k: 0.8, step: 5, min: 1350, max: 1500 } as const;
export const m34SlipN = slip(M34.n1, M34.nN);
/** Par relativo (M/Mn) a la velocidad n con tensión relativa k. */
export const linearTorque = (n: number, k: number) => (slip(M34.n1, n) / m34SlipN) * k * k;
export const m34Target = M34.n1 * (1 - m34SlipN / (M34.k * M34.k));
export function checkM4(n: number): Check {
  if (Math.abs(n - m34Target) < 1e-6)
    return { ok: true, message: `Conseguido: con el 80 % de tensión el par cae al 64 %, así que el deslizamiento sube de 3,2 % a 3,2 / 0,64 = 5 %: ${es(n, 0)} r/min.` };
  const m = linearTorque(n, M34.k);
  return m < 1
    ? { ok: false, message: `A ${es(n, 0)} r/min, con el 80 % de tensión, el motor da el ${es(m * 100, 0)} % del par nominal: no basta para la carga y frena.` }
    : { ok: false, message: `A ${es(n, 0)} r/min, con el 80 % de tensión, el motor da el ${es(m * 100, 0)} % del par nominal: sobra par y acelera.` };
}

// ── Lección 5 · Estrella, triángulo y arranque ───────────────────────────
export type Conn = "Y" | "D";
/** Motor de 400/690 V en una red de 400 V de línea: marcha en triángulo, arranque en estrella. */
export function checkM5(start: Conn, run: Conn): Check {
  if (run === "Y")
    return { ok: false, message: "En marcha en estrella, cada bobina recibe 400/√3 ≈ 231 V en vez de sus 400 V: el par cae a un tercio y el motor se calienta con la carga nominal." };
  if (start === "D")
    return { ok: false, message: "Arrancando en triángulo el motor funciona, pero la punta de corriente es la del arranque directo. Para reducirla hay que arrancar en estrella." };
  return { ok: true, message: "Conseguido: arranca en estrella, con un tercio de la corriente y del par del arranque directo, y pasa a triángulo con cada bobina a sus 400 V." };
}
