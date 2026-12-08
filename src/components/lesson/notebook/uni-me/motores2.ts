/**
 * Máquinas Eléctricas (University) · Tema 5. Motores II.
 * Modelo puro (sin React) y corrección de los retos: variador U/f, variador con estrella o triángulo y ventilador,
 * motor síncrono en red, corrección del factor de potencia, grupo motor de inducción → generador síncrono y control vectorial.
 *
 * Motor de inducción de 4 polos (n₁ = 30·f) con la característica lineal: el par es proporcional a lo que el
 * rotor se retrasa del campo (n₁ − n) y al cuadrado del flujo. Par nominal con 75 r/min de retraso (1 425 r/min a 50 Hz).
 */

import { es, type Check } from "./transformador";

const EPS = 1e-9;

export const LEVEL5 = "Máquinas Eléctricas · Tema 5";

/** Retraso del rotor (r/min) con par nominal y flujo nominal. */
export const SLIP_N = 75;
/** Velocidad del campo de un motor de 4 polos. */
export const field = (f: number) => 30 * f;
/** Par en p.u. del nominal a la velocidad n, con frecuencia f y flujo relativo phi. */
export const uf = (n: number, f: number, phi = 1) => (phi * phi * (field(f) - n)) / SLIP_N;

// ── Lección 1 · Variador U/f ─────────────────────────────────────────────
/** Carga de par constante 0,8·Mn; hay que llevarla a 1 050 r/min. */
export const V51 = { load: 0.8, target: 1050, un: 400, fn: 50, step: 0.5, min: 10, max: 50 } as const;
export const v51Speed = (f: number) => field(f) - V51.load * SLIP_N;
export const v51Volt = (f: number) => (V51.un * f) / V51.fn;
export function checkV1(f: number): Check {
  const n = v51Speed(f);
  if (Math.abs(n - V51.target) < 1e-6)
    return { ok: true, message: `Conseguido: a ${es(f, 1)} Hz el campo gira a ${es(field(f), 0)} r/min y el rotor, con su retraso de ${es(V51.load * SLIP_N, 0)} r/min, a ${es(n, 0)}. El variador da ${es(v51Volt(f), 0)} V.` };
  return n < V51.target
    ? { ok: false, message: `A ${es(f, 1)} Hz el motor gira a ${es(n, 0)} r/min: le falta velocidad. Sube la frecuencia.` }
    : { ok: false, message: `A ${es(f, 1)} Hz el motor gira a ${es(n, 0)} r/min: te has pasado. Baja la frecuencia.` };
}

// ── Lección 2 · Variador con estrella o triángulo y ventilador ───────────
/** Motor 230/400 V; el variador da como mucho 400 V. Ventilador que pide el par nominal a 2 325 r/min. */
export type Conn = "Y" | "D";
export const V52 = { target: 2325, step: 1, min: 25, max: 100 } as const;
/** Frecuencia hasta la que se mantiene el flujo nominal con 400 V en la salida del variador. */
export const baseFreq = (c: Conn) => (c === "Y" ? 50 : (400 / 230) * 50);
export const flux = (f: number, c: Conn) => Math.min(1, baseFreq(c) / f);
export const fanTorque = (n: number) => (n / V52.target) ** 2;
/** Velocidad de equilibrio motor–ventilador (bisección: el par del motor baja y el del ventilador sube con n). */
export function v52Speed(f: number, c: Conn) {
  const phi = flux(f, c);
  let lo = 0;
  let hi = field(f);
  for (let k = 0; k < 60; k += 1) {
    const mid = (lo + hi) / 2;
    if (uf(mid, f, phi) > fanTorque(mid)) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
/** Corriente del devanado respecto a la nominal: proporcional al flujo y al retraso. */
export const v52Current = (f: number, c: Conn) => (flux(f, c) * (field(f) - v52Speed(f, c))) / SLIP_N;
export function checkV2(c: Conn, f: number): Check {
  const n = v52Speed(f, c);
  const i = v52Current(f, c);
  if (c === "Y" && f > 50 + EPS && n < V52.target + 1)
    return { ok: false, message: `En estrella, por encima de 50 Hz el variador ya no puede subir la tensión: el flujo baja al ${es(flux(f, c) * 100, 0)} %. El ventilador se queda en ${es(n, 0)} r/min y la corriente sube a ${es(i, 2)} veces la nominal.` };
  if (Math.abs(n - V52.target) < 0.5)
    return { ok: true, message: `Conseguido: en triángulo y a ${es(f, 0)} Hz el flujo sigue siendo el nominal (hasta unos 87 Hz). El ventilador gira a ${es(n, 0)} r/min con par y corriente nominales: el motor da √3 veces su potencia de 50 Hz.` };
  return n < V52.target
    ? { ok: false, message: `A ${es(f, 0)} Hz el ventilador se queda en ${es(n, 0)} r/min: falta frecuencia.` }
    : { ok: false, message: `A ${es(f, 0)} Hz el ventilador va a ${es(n, 0)} r/min y el motor pasa de su par nominal (corriente ${es(i, 2)} veces la nominal). Baja la frecuencia.` };
}

// ── Lección 3 · Motor síncrono en red ────────────────────────────────────
/** X_s = 1,2 p.u.; absorbe P = 0,6 de una red de 1 p.u.; se quiere que ceda Q = 0,3. E₀ = ex + j·ey, ey = −P·X. */
export const V53 = { xs: 1.2, p: 0.6, q: 0.3, step: 0.02, min: 0.6, max: 1.8 } as const;
export const v53Ey = -V53.p * V53.xs;
/** Reactiva cedida a la red y corriente (módulo) con excitación ex. */
export const v53Q = (ex: number) => (ex - 1) / V53.xs;
export const v53I = (ex: number) => Math.hypot(ex - 1, v53Ey) / V53.xs;
export const v53Target = 1 + V53.q * V53.xs;
export function checkV3(ex: number): Check {
  const q = v53Q(ex);
  const e = Math.hypot(ex, v53Ey);
  if (Math.abs(ex - v53Target) < 1e-6)
    return { ok: true, message: `Conseguido: con E₀ ≈ ${es(e, 3)} el motor absorbe 0,6 y cede Q = 0,3: está sobreexcitado y trabaja con fp ${es(V53.p / Math.hypot(V53.p, V53.q), 3)} capacitivo.` };
  if (q < -EPS) return { ok: false, message: `Con esta excitación el motor absorbe ${es(-q, 2)} de reactiva: está subexcitado. Sube E₀.` };
  return q < V53.q
    ? { ok: false, message: `Cede Q = ${es(q, 2)}: aún falta. Sube la excitación.` }
    : { ok: false, message: `Cede Q = ${es(q, 2)}: te has pasado. Baja la excitación.` };
}

// ── Lección 4 · Corregir el factor de potencia ───────────────────────────
/** Instalación de 600 kW con fp 0,75 inductivo y motor síncrono de 250 kVA que absorbe 150 kW. q: kvar cedidos por el motor. */
export const V54 = { p1: 600, fp1: 0.75, s2: 250, p2: 150, step: 10, min: -250, max: 250 } as const;
export const v54Q1 = V54.p1 * Math.tan(Math.acos(V54.fp1));
export const v54Qmax = Math.sqrt(V54.s2 ** 2 - V54.p2 ** 2);
/** Factor de potencia de toda la instalación con el motor cediendo q kvar. */
export const v54Fp = (q: number) => {
  const p = V54.p1 + V54.p2;
  return p / Math.hypot(p, v54Q1 - q);
};
export function checkV4(q: number): Check {
  const s = Math.hypot(V54.p2, q);
  if (s > V54.s2 + EPS) return { ok: false, message: `El motor tendría que dar ${es(s, 0)} kVA y su placa dice 250: se sobrecarga. Baja la excitación.` };
  if (Math.abs(q - v54Qmax) < 1e-6)
    return { ok: true, message: `Conseguido: el motor cede ${es(q, 0)} kvar, justo lo que su placa permite con 150 kW. La instalación pasa de fp 0,75 a ${es(v54Fp(q), 3)}.` };
  if (q < 0) return { ok: false, message: `Subexcitado, el motor absorbe ${es(-q, 0)} kvar y empeora el fp (${es(v54Fp(q), 3)}). Sube la excitación.` };
  return { ok: false, message: `Con ${es(q, 0)} kvar el fp es ${es(v54Fp(q), 3)}; el motor aún puede ceder más.` };
}

// ── Lección 5 · Grupo motor de inducción → generador síncrono ────────────
/** Motor de 4 polos, 30 kW a 1 460 r/min (40 r/min de retraso); generador de 6 polos en una red de 50 Hz: el grupo gira a 1 000 r/min. */
export const V55 = { pn: 30000, nn: 1460, slip: 40, nGrid: 1000, target: 0.5, step: 0.5, min: 30, max: 40 } as const;
export const v55Mn = V55.pn / ((2 * Math.PI * V55.nn) / 60);
/** Par del motor (p.u.) y potencia que llega a la red (kW, sin pérdidas) con el variador a f. */
export const v55Torque = (f: number) => (field(f) - V55.nGrid) / V55.slip;
export const v55Power = (f: number) => (v55Torque(f) * v55Mn * 2 * Math.PI * V55.nGrid) / 60 / 1000;
export function checkV5(f: number): Check {
  const m = v55Torque(f);
  if (m < -EPS) return { ok: false, message: `A ${es(f, 1)} Hz el campo del motor va más despacio que el grupo: el motor frena y el generador toma potencia de la red.` };
  if (Math.abs(m - V55.target) < 1e-6)
    return { ok: true, message: `Conseguido: a ${es(f, 1)} Hz el campo gira a ${es(field(f), 0)} r/min, 20 por delante del grupo. El motor da medio par nominal y llegan a la red unos ${es(v55Power(f), 1)} kW.` };
  return m < V55.target
    ? { ok: false, message: `A ${es(f, 1)} Hz llegan ${es(v55Power(f), 1)} kW: falta. Sube un poco la frecuencia.` }
    : { ok: false, message: `A ${es(f, 1)} Hz llegan ${es(v55Power(f), 1)} kW: te has pasado. Baja un poco la frecuencia.` };
}

// ── Lección 6 · Control vectorial ────────────────────────────────────────
/** Ejes d–q del rotor; par = Iq (p.u.). Se pide M = 0,8 con la mínima corriente. Rejilla de 0,1. */
export const V56 = { target: 0.8, step: 0.1, dMin: -1, dMax: 1, qMin: 0, qMax: 1.2 } as const;
export function checkV6(id: number, iq: number): Check {
  const i = Math.hypot(id, iq);
  if (Math.abs(iq - V56.target) > 1e-6)
    return { ok: false, message: `Con Iq = ${es(iq, 1)} el par es ${es(iq, 1)}, no 0,8. El par solo depende de la componente q.` };
  if (Math.abs(id) > 1e-6)
    return { ok: false, message: `El par es 0,8, pero la componente Id = ${es(id, 1)} no da par y sube la corriente a ${es(i, 2)}. Llévala a cero.` };
  return { ok: true, message: "Conseguido: toda la corriente en el eje q. Es el máximo par por amperio: 0,8 de par con 0,8 de corriente." };
}
