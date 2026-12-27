/** Ondas y Electromagnetismo; Tema 6: datos y corrección de los retos. */

import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Ondas y Electromagnetismo; Tema 6";

export const num = (v: number) => String(v).replace(".", ",").replace("-", "−");

export type Sentido3 = "ninguna" | "horaria" | "antihoraria";
export const SENTIDOS: readonly Sentido3[] = ["ninguna", "horaria", "antihoraria"];

/** 6.1: girar la normal hasta que el flujo sea la mitad del máximo. */
export const R1 = { inicial: 0, min: 0, max: 90, paso: 15, objetivo: 60 } as const;
export function checkR1(ang: number): Check {
  if (ang === R1.objetivo) return { ok: true, message: "Eso es: cos 60° = 0,5, así que pasa la mitad del flujo máximo." };
  if (ang === 30) return { ok: false, message: "Con 30° el coseno vale 0,87. El ángulo se mide desde la normal, no desde el plano." };
  if (ang === 45) return { ok: false, message: "Con 45° el coseno vale 0,71: todavía pasa más de la mitad." };
  return { ok: false, message: `Con ${ang}° no queda la mitad. Busca el ángulo cuyo coseno vale 0,5.` };
}

/** 6.2: sentido de la corriente en cuatro espiras. */
export const R2 = {
  casos: [
    { campo: "saliente", cambio: "B aumenta", bien: "horaria" },
    { campo: "entrante", cambio: "B aumenta", bien: "antihoraria" },
    { campo: "entrante", cambio: "B disminuye", bien: "horaria" },
    { campo: "saliente", cambio: "B constante", bien: "ninguna" },
  ],
  inicial: ["ninguna", "ninguna", "ninguna", "ninguna"] as readonly Sentido3[],
} as const;
export function checkR2(v: readonly Sentido3[]): Check {
  const mal = R2.casos.findIndex((c, k) => v[k] !== c.bien);
  if (mal < 0) return { ok: true, message: "Las cuatro bien: la corriente siempre se opone al cambio de flujo, no al campo." };
  if (mal === 3) return { ok: false, message: "En la espira 4 el flujo no cambia: sin cambio no hay corriente." };
  return { ok: false, message: `Revisa la espira ${mal + 1}: mira si el flujo crece o decrece y qué campo tiene que crear la corriente.` };
}

/** 6.3: velocidad de la varilla (B = 2 T entrante, L = 0,5 m). */
export const R3 = { B: 2, L: 0.5, min: -5, max: 5, inicial: 0, objetivo: -3, fem: 3 } as const;
export function checkR3(v: number): Check {
  if (v === R3.objetivo) return { ok: true, message: "Eso es: 2 · 0,5 · 3 = 3 V y, al ir a la izquierda, v × B apunta hacia abajo." };
  if (v === -R3.objetivo) return { ok: false, message: "La fem vale 3 V, pero así el extremo a más potencial es el de arriba." };
  if (v === 0) return { ok: false, message: "La varilla está quieta: no hay fem." };
  return { ok: false, message: `Ahora la fem es de ${Math.abs(v)} V. Usa |ε| = B L v.` };
}

/** 6.4: ordenar cuatro espiras de mayor a menor fem. */
export const R4 = { ids: ["1", "2", "3", "4"] as const, orden: ["4", "3", "1", "2"] as const };
export function checkR4(v: readonly string[]): Check {
  if (v.length < 4) return { ok: false, message: "Pulsa las cuatro espiras, de la fem mayor a la menor." };
  if (R4.orden.every((id, k) => v[k] === id)) return { ok: true, message: "Eso es: |ε| = B ℓ v, con ℓ el lado que corta el borde; dentro del campo, cero." };
  if (v[3] !== "2") return { ok: false, message: "La espira 2 está entera dentro del campo: su flujo no cambia y va la última." };
  return { ok: false, message: "Compara B ℓ: el campo de la región y el lado que cruza el borde." };
}

/** 6.5: colocar la espira (ancho b = 2 cm, a distancia d del hilo) donde Φ = (μ₀ I c / 2π) ln 2. */
export const R5 = { b: 2, min: 0.5, max: 5, paso: 0.5, inicial: 1, objetivo: 2 } as const;
export function checkR5(d: number): Check {
  if (d === R5.objetivo) return { ok: true, message: "Eso es: (d + b) / d = 4 / 2 = 2, así que el flujo lleva ln 2." };
  return { ok: false, message: `Con d = ${num(d)} cm el cociente (d + b) / d vale ${num(Math.round(((d + R5.b) / d) * 100) / 100)}. Tiene que valer 2.` };
}

/** 6.6: espira que se aleja del hilo. */
export type Dir = "arriba" | "derecha" | "abajo" | "izquierda";
export const DIRS: readonly Dir[] = ["arriba", "derecha", "abajo", "izquierda"];
export type Estado6 = { i: Sentido3; f: Dir };
export const R6: { inicial: Estado6; objetivo: Estado6 } = { inicial: { i: "ninguna", f: "arriba" }, objetivo: { i: "horaria", f: "izquierda" } };
export function checkR6(v: Estado6): Check {
  if (v.i === "ninguna") return { ok: false, message: "El flujo cambia al alejarse, así que hay corriente. Elige su sentido." };
  if (v.i !== R6.objetivo.i) return { ok: false, message: "El flujo entrante disminuye: la corriente debe crear campo entrante." };
  if (v.f !== R6.objetivo.f) return { ok: false, message: "La corriente está bien. La fuerza total se opone a que la espira se aleje." };
  return { ok: true, message: "Eso es: corriente horaria y fuerza hacia el hilo, frenando el alejamiento." };
}

/** 6.8: duplicar M = μ₀ n N π a². */
export type Estado8 = { a: number; b: number; N: number };
export const R8 = { a: [1, 2, 3], b: [4, 5, 6], N: [10, 20, 30, 40], inicial: { a: 2, b: 4, N: 10 }, objetivo: { a: 2, b: 4, N: 20 } } as const;
export function checkR8(v: Estado8): Check {
  const razon = (v.N * v.a * v.a) / (R8.inicial.N * R8.inicial.a ** 2);
  if (razon === 2) return { ok: true, message: "Eso es: M crece en proporción a N, y el radio b de la bobina no interviene." };
  return { ok: false, message: `Ahora el cociente entre M y la inicial es ${num(Math.round(razon * 100) / 100)}; tiene que ser 2. Cuentan N y el radio a del solenoide, no b.` };
}
