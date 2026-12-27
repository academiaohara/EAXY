/** Ondas y Electromagnetismo; Tema 3: corriente continua. Corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Ondas y Electromagnetismo; Tema 3";

export type Union = "serie" | "paralelo";
export type Montaje = { pareja: Union; resto: Union };
export const R2 = { inicial: { pareja: "serie", resto: "serie" } as Montaje } as const;

/** Resistencia entre A y B en unidades de R: R1 con la pareja (R2, R3). */
export function equivalente({ pareja, resto }: Montaje): number {
  const p = pareja === "serie" ? 2 : 0.5;
  return resto === "serie" ? 1 + p : p / (1 + p);
}

export function checkR2(m: Montaje): Check {
  if (Math.abs(equivalente(m) - 2 / 3) < 1e-9) return { ok: true, message: "Eso es: 2R en paralelo con R dan 2R/3." };
  if (m.pareja === "serie" && m.resto === "serie") return { ok: false, message: "Con todo en serie salen 3R. Para bajar de R hace falta un paralelo." };
  if (m.resto === "serie") return { ok: false, message: "Al poner R_1 en serie sumas R entera: el total pasa de R." };
  return { ok: false, message: "Con todo en paralelo sale R/3. La pareja debe valer más antes de ponerla en paralelo." };
}

/** Sentido de cada pila: 1 empuja en sentido horario, −1 en antihorario. */
export type Sentidos = readonly [number, number, number];
export const R3 = { pilas: [12, 6, 3] as const, resistencia: 3, objetivo: 1, inicial: [1, 1, 1] as Sentidos } as const;

export const corrienteMalla = (s: Sentidos) => (s[0] * R3.pilas[0] + s[1] * R3.pilas[1] + s[2] * R3.pilas[2]) / R3.resistencia;

export function checkR3(s: Sentidos): Check {
  const i = corrienteMalla(s);
  if (i === R3.objetivo) return { ok: true, message: "Eso es: (12 − 6 − 3) / 3 = 1 A en sentido horario." };
  if (i === -R3.objetivo) return { ok: false, message: "La intensidad es 1 A, pero gira al revés: se pide sentido horario." };
  return { ok: false, message: `Ahora circulan ${Math.abs(i)} A en sentido ${i > 0 ? "horario" : "antihorario"}. Las pilas enfrentadas se restan.` };
}

export type Salto = "sube" | "baja";
export type Saltos = readonly [Salto, Salto, Salto];
export const R4 = { inicial: ["sube", "sube", "sube"] as Saltos, objetivo: ["baja", "sube", "sube"] as Saltos } as const;

export function checkR4(s: Saltos): Check {
  if (s.every((v, k) => v === R4.objetivo[k])) return { ok: true, message: "Eso es: V_B = V_A − I_1 R_1 + ε + I_2 R_2." };
  if (s[0] !== R4.objetivo[0]) return { ok: false, message: "En R_1 vas a favor de la corriente: el potencial baja." };
  if (s[1] !== R4.objetivo[1]) return { ok: false, message: "En la pila pasas del borne − al +: el potencial sube, sea cual sea la corriente." };
  return { ok: false, message: "En R_2 vas en contra de la corriente: el potencial sube." };
}

export type Marcas = readonly [boolean, boolean, boolean, boolean];
export const R5 = { inicial: [false, false, false, false] as Marcas, objetivo: [true, true, false, true] as Marcas } as const;

export function checkR5(m: Marcas): Check {
  if (m.every((v, k) => v === R5.objetivo[k])) return { ok: true, message: "Eso es: la rama del condensador no lleva corriente; las demás resistencias, sí." };
  if (m[2]) return { ok: false, message: "R_3 está en serie con el condensador cargado: por ahí no pasa corriente." };
  return { ok: false, message: "Falta alguna resistencia de la malla que sigue cerrada por la pila." };
}
