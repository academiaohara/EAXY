/**
 * Mecánica y Termodinámica; Tema 3 (trabajo y energía): datos y corrección de los retos de las ocho lecciones.
 * Los retos se resuelven solo manipulando el dibujo. En ellos g = 10 m/s².
 */

export const LEVEL = "Mecánica y Termodinámica; Tema 3";

export type Check = { ok: boolean; message: string };
type Par = [number, number];
const G = 10;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;

// ── 1. Trabajo ──────────────────────────────────────────────────────────
/** Desplazamiento de 4 m hacia la derecha, W = −12 J y módulo 5 N hacia arriba: F = (−3; 4). */
export const R1 = { d: 4, W: -12, F: 5, initial: [2, 2] as Par, min: [-6, -2] as Par, max: [6, 5] as Par } as const;
export function checkR1(f: Par): Check {
  const W = f[0] * R1.d;
  const modulo = Math.hypot(f[0], f[1]);
  if (W > 0) return { ok: false, message: "Así el trabajo es positivo. Para que sea negativo, la fuerza tiene que oponerse al movimiento." };
  if (W !== R1.W) return { ok: false, message: "Solo trabaja la componente horizontal: multiplicada por los 4 m, tiene que dar −12 J." };
  if (f[1] < 0) return { ok: false, message: "La componente horizontal está bien. Ahora la fuerza tiene que apuntar hacia arriba." };
  if (!near(modulo, R1.F)) return { ok: false, message: "El trabajo ya es −12 J. Falta que el módulo sea 5 N: cambia la componente vertical, que no trabaja." };
  return { ok: true, message: "−3 · 4 = −12 J. La componente vertical, 4 N, es perpendicular al desplazamiento y no trabaja." };
}

// ── 2. Potencia ─────────────────────────────────────────────────────────
/** Motor que consume 8 kW con rendimiento del 75 %: 6 kW útiles para subir 200 kg, a 3 m/s. */
export const R2 = { P: 8000, eta: 0.75, m: 200, min: 0, max: 6, step: 1, initial: 1 } as const;
export const velocidadSubida = () => (R2.P * R2.eta) / (R2.m * G);
export function checkR2(v: number): Check {
  if (near(v, velocidadSubida())) return { ok: true, message: "De los 8 kW se aprovechan 6 kW. Entre los 2000 N del peso salen 3 m/s." };
  if (near(v, R2.P / (R2.m * G))) return { ok: false, message: "4 m/s saldría si se aprovecharan los 8 kW. El motor solo entrega el 75 %." };
  return { ok: false, message: v > velocidadSubida() ? "Demasiado deprisa: harían falta más vatios de los que entrega el motor." : "Puede subir más deprisa: a esa velocidad sobra potencia." };
}

// ── 3. Energía potencial ────────────────────────────────────────────────
/** Ep con un máximo en x = 2 (equilibrio inestable) y un mínimo en x = 6 (estable). */
export const R3 = { min: 0, max: 8, step: 0.5, initial: { estable: 4, inestable: 1 } } as const;
export const potencial = (x: number) => ((x - 4) ** 3 - 12 * (x - 4)) / 4 + 5;
export function checkR3(estable: number, inestable: number): Check {
  if (estable === 2 && inestable === 6) return { ok: false, message: "Están cambiados. En el mínimo, si la partícula se aparta, la fuerza la devuelve." };
  if (estable !== 6) return { ok: false, message: "El equilibrio estable está en el fondo de un valle: pendiente nula y energía mínima." };
  if (inestable !== 2) return { ok: false, message: "El estable está bien. El inestable también tiene pendiente nula, pero en lo alto de una loma." };
  return { ok: true, message: "En los dos puntos la pendiente es nula y no hay fuerza. En x = 6 la fuerza devuelve la partícula; en x = 2 la aleja." };
}

// ── 4. Energía cinética ─────────────────────────────────────────────────
/** 2 kg a 2 m/s (4 J); 6 N en los 2 primeros metros (12 J). Para pararse en x = 6, −16 J en 4 m: −4 N. */
export const R4 = { m: 2, v0: 2, F1: 6, x1: 2, x2: 6, min: -8, max: 8, step: 1, initial: 3 } as const;
export const segundaFuerza = () => -(0.5 * R4.m * R4.v0 ** 2 + R4.F1 * R4.x1) / (R4.x2 - R4.x1);
export function checkR4(F: number): Check {
  if (near(F, segundaFuerza())) return { ok: true, message: "Tenía 4 J y gana 12 J: 16 J. En los 4 m siguientes hay que quitárselos: −4 N." };
  if (near(F, -3)) return { ok: false, message: "Con −3 N se compensan los 12 J del primer tramo, pero el bloque ya llevaba 4 J al empezar." };
  if (F >= 0) return { ok: false, message: "Con esa fuerza no frena. En el segundo tramo el trabajo tiene que ser negativo." };
  return { ok: false, message: F < segundaFuerza() ? "Frena demasiado: se pararía antes de x = 6 m." : "Aún le queda energía cinética en x = 6 m." };
}

// ── 5. Energía mecánica ─────────────────────────────────────────────────
/** 2 kg soltados a 5 m: 100 J. A 2 m de altura, 40 J de potencial y 60 J de cinética. */
export const R5 = { m: 2, hA: 5, hB: 2, min: 0, max: 100, step: 10, initial: { ec: 20, ep: 20 } } as const;
export function checkR5(ec: number, ep: number): Check {
  const total = R5.m * G * R5.hA;
  const epB = R5.m * G * R5.hB;
  if (!near(ep, epB)) return { ok: false, message: "La energía potencial en B solo depende de su altura: mgh con h = 2 m." };
  if (!near(ec, total - epB)) return { ok: false, message: "La potencial está bien. Sin rozamiento, las dos barras de B tienen que sumar lo mismo que en A." };
  return { ok: true, message: "En B quedan 40 J de potencial y los otros 60 J son cinética: siguen sumando 100 J." };
}

// ── 6. Rozamiento ───────────────────────────────────────────────────────
/** Baja 3 m por una rampa lisa y se para en un suelo con μ = 0,5: d = h/μ = 6 m. */
export const R6 = { h: 3, mu: 0.5, min: 0, max: 10, step: 1, initial: 2 } as const;
export const frenada = () => R6.h / R6.mu;
export function checkR6(d: number): Check {
  if (near(d, frenada())) return { ok: true, message: "mgh = μmgd: la masa se va y quedan 3 / 0,5 = 6 m." };
  return { ok: false, message: d < frenada() ? "Ahí aún se mueve: el rozamiento no ha gastado toda la energía que tenía arriba." : "No llega tan lejos: el rozamiento habría gastado más energía de la que tenía." };
}

// ── 7. Rizo ─────────────────────────────────────────────────────────────
/** Rizo de radio 2 m: arriba v² = gR, y la energía da h = 5R/2 = 5 m. */
export const R7 = { R: 2, min: 2, max: 8, step: 0.5, initial: 3 } as const;
export const alturaRizo = () => (5 * R7.R) / 2;
export function checkR7(h: number): Check {
  if (near(h, alturaRizo())) return { ok: true, message: "Arriba necesita v² = gR = 20. Eso pide 1 m más de altura que los 4 m del rizo: 5 m." };
  if (near(h, 2 * R7.R)) return { ok: false, message: "Desde 4 m llegaría arriba con velocidad nula, y se habría despegado antes." };
  if (h < 2 * R7.R) return { ok: false, message: "No tiene energía ni para subir los 4 m del rizo." };
  return { ok: false, message: h < alturaRizo() ? "Llega con poca velocidad: se despega antes del punto más alto." : "Da la vuelta, pero se puede soltar desde más abajo." };
}

// ── 8. Encadenado ───────────────────────────────────────────────────────
/** k = 500 N/m, m = 1 kg; 2 m con μ = 0,5 (10 J) y subir 3 m (30 J): 40 J, x = 0,4 m. La compresión se guarda en cm. */
export const R8 = { k: 500, m: 1, mu: 0.5, L: 2, h: 3, min: 0, max: 60, step: 10, initial: 20 } as const;
export const compresion = () => 100 * Math.sqrt((2 * (R8.mu * R8.m * G * R8.L + R8.m * G * R8.h)) / R8.k);
export function checkR8(x: number): Check {
  if (near(x, compresion())) return { ok: true, message: "10 J se van en el tramo rugoso y 30 J en subir. Los 40 J salen del muelle: ½ · 500 · 0,4² = 40 J." };
  if (x < compresion()) return { ok: false, message: "Se queda corto. El muelle tiene que pagar el tramo rugoso y la subida." };
  return { ok: false, message: "Llega a la plataforma con velocidad: se puede comprimir menos." };
}
