/**
 * Máquinas Eléctricas (University) · Tema 4. Generadores II.
 * Modelo puro (sin React) y corrección de los retos: límites del generador síncrono, elección de la placa,
 * pérdida de una línea, generador de inducción (SCIG), doblemente alimentado (DFIG) y turbina eólica.
 * Todo en valores por unidad salvo donde se indica; U = 1 en la red.
 */

import { es, type Check } from "./transformador";

const EPS = 1e-9;

/** E₀ (p.u.) necesaria para entregar P + jQ a una red de 1 p.u. a través de X. */
export const excitation = (p: number, q: number, x: number) => Math.hypot(1 + x * q, x * p);

// ── Lección 1 · Diagrama de capacidad ────────────────────────────────────
/** X_s = 1,2 p.u.; placa: S = 1 p.u. con factor de potencia 0,85 inductivo. P de la turbina = 0,6. */
export const W41 = { xs: 1.2, fp: 0.85, p: 0.6, step: 0.01, min: -0.4, max: 0.9 } as const;
export const w41Emax = excitation(W41.fp, Math.sqrt(1 - W41.fp ** 2), W41.xs);
/** Q máxima por el inducido (|S| ≤ 1) y por el inductor (E₀ ≤ E₀máx) para una P dada. */
export const armatureQ = (p: number) => Math.sqrt(Math.max(0, 1 - p * p));
export const fieldQ = (p: number) => Math.sqrt((w41Emax / W41.xs) ** 2 - p * p) - 1 / W41.xs;
export function checkW1(q: number): Check {
  const qa = armatureQ(W41.p);
  const qf = fieldQ(W41.p);
  const limit = Math.min(qa, qf);
  if (q > qf + EPS)
    return { ok: false, message: `Con Q = ${es(q)} la excitación necesaria pasa de la nominal: se calentaría el devanado del rotor. Baja hasta el círculo del inductor.` };
  if (q > qa + EPS) return { ok: false, message: `Con Q = ${es(q)} la corriente del estátor pasa de la nominal. Baja hasta el círculo del inducido.` };
  if (limit - q < 0.01 - EPS)
    return { ok: true, message: `Conseguido: con P = 0,6 el generador puede ceder hasta Q ≈ ${es(qf, 3)}. Manda el inductor: el inducido aún admitiría 0,8.` };
  return { ok: false, message: `Con Q = ${es(q)} aún no estás en ningún límite: puedes ceder más reactiva.` };
}

// ── Lección 2 · Elegir la placa ──────────────────────────────────────────
/** Hacen falta 80 MW con 45 Mvar; X_s = 1,2 p.u. en la base de la máquina. */
export const W42 = { p: 80, q: 45, xs: 1.2, sizes: [80, 90, 100, 110], fps: [0.8, 0.85, 0.9, 0.95] } as const;
export const w42Need = (s: number) => excitation(W42.p / s, W42.q / s, W42.xs);
export const w42Rated = (fp: number) => excitation(fp, Math.sqrt(1 - fp * fp), W42.xs);
export const w42Covers = (s: number, fp: number) => Math.hypot(W42.p, W42.q) <= s + EPS && w42Need(s) <= w42Rated(fp) + EPS;
export function checkW2(s: number, fp: number): Check {
  const sNeed = Math.hypot(W42.p, W42.q);
  if (s < sNeed - EPS) return { ok: false, message: `El punto pedido es de ${es(sNeed, 1)} MVA: con ${s} MVA el estátor se sobrecarga.` };
  if (!w42Covers(s, fp)) return { ok: false, message: `Con factor de potencia nominal ${es(fp, 2)}, la excitación nominal (${es(w42Rated(fp), 3)} p.u.) no llega a la que hace falta (${es(w42Need(s), 3)} p.u.).` };
  const smaller = W42.sizes.some((x) => x < s && x >= sNeed - EPS);
  if (smaller) return { ok: false, message: `${s} MVA sirve, pero hay una máquina más pequeña que también cubre el punto.` };
  const better = W42.fps.some((f) => f > fp && w42Covers(s, f));
  if (better) return { ok: false, message: `Con fp ${es(fp, 2)} sirve, pero un factor de potencia nominal más alto también cubre el punto y pide un rotor menor.` };
  return { ok: true, message: `Conseguido: ${s} MVA con fp ${es(fp, 2)}. Hace falta E₀ ≈ ${es(w42Need(s), 3)} y la nominal es ${es(w42Rated(fp), 3)}: la máquina más pequeña que basta.` };
}

// ── Lección 3 · Perder una línea ─────────────────────────────────────────
/** Generador (con su transformador) X = 1 p.u., dos líneas en paralelo de 0,4 p.u. cada una, E₀ = 1,6. */
export const W43 = { xg: 1.0, xl: 0.4, e: 1.6, step: 0.05, min: 0.3, max: 1.5 } as const;
export const w43X = (lines: 1 | 2) => W43.xg + W43.xl / lines;
export const w43Pmax = (lines: 1 | 2) => W43.e / w43X(lines);
export const w43Delta = (p: number, lines: 1 | 2) => {
  const s = (p * w43X(lines)) / W43.e;
  return s > 1 ? null : (Math.asin(s) * 180) / Math.PI;
};
export function checkW3(p: number): Check {
  const after = w43Delta(p, 1);
  if (after === null)
    return { ok: false, message: `Con P = ${es(p)} y una sola línea, la potencia máxima es ${es(w43Pmax(1), 3)}: si se abre una, pierde el sincronismo. Baja la turbina.` };
  if (p + W43.step <= w43Pmax(1) + EPS)
    return { ok: false, message: `Con P = ${es(p)} aguanta (δ ≈ ${es(after, 1)}° con una línea), pero aún podrías dar más.` };
  return { ok: true, message: `Conseguido: con P = ${es(p)} y una línea abierta, δ ≈ ${es(after, 1)}°. Un paso más pasaría de la máxima, ${es(w43Pmax(1), 3)}.` };
}

// ── Lección 4 · Generador de inducción de jaula (SCIG) ───────────────────
/** 4 polos, 50 Hz; da 2 MW a 1 530 r/min (s = −2 %). Zona lineal: P ∝ −s. */
export const W44 = { n1: 1500, nRated: 1530, pRated: 2, target: 1, step: 5, min: 1485, max: 1545 } as const;
export const scigSlip = (n: number) => (W44.n1 - n) / W44.n1;
/** Potencia entregada (MW, positiva si genera) con la característica lineal. */
export const scigPower = (n: number) => W44.pRated * (scigSlip(n) / scigSlip(W44.nRated));
export function checkW4(n: number): Check {
  const p = scigPower(n);
  if (Math.abs(p - W44.target) < 1e-6)
    return { ok: true, message: `Conseguido: a ${es(n, 0)} r/min el deslizamiento es ${es(scigSlip(n) * 100, 1)} % y entrega 1 MW. Sigue absorbiendo reactiva de la red para magnetizarse.` };
  if (p < 0) return { ok: false, message: `Por debajo de 1 500 r/min la máquina es motor: consume ${es(-p, 2)} MW. Para generar, la turbina tiene que pasar del sincronismo.` };
  return p < W44.target
    ? { ok: false, message: `A ${es(n, 0)} r/min entrega ${es(p, 2)} MW: falta. Acelera un poco más.` }
    : { ok: false, message: `A ${es(n, 0)} r/min entrega ${es(p, 2)} MW: te has pasado.` };
}

// ── Lección 5 · Generador doblemente alimentado (DFIG) ───────────────────
/** 4 polos, 50 Hz. El convertidor del rotor debe trabajar a 10 Hz entregando potencia a la red. */
export const W45 = { n1: 1500, f: 50, f2: 10, step: 10, min: 1000, max: 2000 } as const;
export const dfigSlip = (n: number) => (W45.n1 - n) / W45.n1;
/** Con potencia por el estátor Ps: por el rotor −s·Ps (positiva si va a la red) y en total (1 − s)·Ps. */
export const dfigSplit = (n: number, ps = 1) => ({ rotor: -dfigSlip(n) * ps, total: (1 - dfigSlip(n)) * ps });
export function checkW5(n: number): Check {
  const s = dfigSlip(n);
  const f2 = Math.abs(s) * W45.f;
  if (Math.abs(f2 - W45.f2) > 1e-6)
    return { ok: false, message: `A ${es(n, 0)} r/min el rotor trabaja a ${es(f2, 1)} Hz, no a 10 Hz.` };
  if (s > 0)
    return { ok: false, message: "A 1 200 r/min el rotor trabaja a 10 Hz, pero por debajo del sincronismo el convertidor tiene que meter potencia en el rotor, no sacarla." };
  return { ok: true, message: `Conseguido: a ${es(n, 0)} r/min, s = −0,2: el rotor da a la red el 20 % de lo que da el estátor, a 10 Hz.` };
}

// ── Lección 6 · Turbina eólica ───────────────────────────────────────────
/** Pala de 50 m con viento de 10 m/s. Coeficiente de potencia de una curva típica sin ángulo de pala. */
export const W46 = { r: 50, v: 10, rho: 1.225, step: 0.5, min: 5, max: 30 } as const;
export const tsr = (n: number) => ((2 * Math.PI * n) / 60) * (W46.r / W46.v);
export function cp(lambda: number) {
  const inv = 1 / lambda - 0.035;
  return Math.max(0, 0.5176 * (116 * inv - 5) * Math.exp(-21 * inv) + 0.0068 * lambda);
}
export const windPower = (n: number) => 0.5 * W46.rho * Math.PI * W46.r ** 2 * W46.v ** 3 * cp(tsr(n));
const grid = Array.from({ length: Math.round((W46.max - W46.min) / W46.step) + 1 }, (_, k) => W46.min + k * W46.step);
export const w46Best = grid.reduce((best, n) => (cp(tsr(n)) > cp(tsr(best)) ? n : best), W46.min);
export function checkW6(n: number): Check {
  if (Math.abs(n - w46Best) < EPS)
    return { ok: true, message: `Conseguido: a ${es(n, 1)} r/min la velocidad específica es ${es(tsr(n), 2)} y Cp ≈ ${es(cp(tsr(n)), 3)}: la turbina saca ${es(windPower(n) / 1e6, 2)} MW del viento.` };
  return n < w46Best
    ? { ok: false, message: `A ${es(n, 1)} r/min la pala va demasiado lenta para este viento (velocidad específica ${es(tsr(n), 2)}): Cp ≈ ${es(cp(tsr(n)), 3)}.` }
    : { ok: false, message: `A ${es(n, 1)} r/min la pala va demasiado rápida (velocidad específica ${es(tsr(n), 2)}): Cp ≈ ${es(cp(tsr(n)), 3)}.` };
}
