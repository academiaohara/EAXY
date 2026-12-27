/** Química; Tema 8: ácidos y bases. Datos, cuentas y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Química; Tema 8";
export const KW = 1e-14;
export const KA_ACETICO = 1.8e-5;

export const pHde = (h: number) => -Math.log10(h);
/** [H⁺] de un ácido débil (o [OH⁻] de una base débil), sin aproximar. */
export const raizDebil = (k: number, c: number) => (-k + Math.sqrt(k * k + 4 * k * c)) / 2;

export interface Valoracion { ca: number; va: number; cb: number; ka: number }
export const FUERTE: Valoracion = { ca: 0.1, va: 20, cb: 0.1, ka: 1e7 };
export const DEBIL: Valoracion = { ca: 0.1, va: 20, cb: 0.1, ka: KA_ACETICO };

/** pH al añadir vb mL de base fuerte a un ácido (balance de cargas por bisección). */
export function pHValoracion(vb: number, { ca, va, cb, ka }: Valoracion): number {
  const a = (ca * va) / (va + vb);
  const na = (cb * vb) / (va + vb);
  let lo = 0;
  let hi = 14;
  for (let i = 0; i < 50; i += 1) {
    const m = (lo + hi) / 2;
    const h = 10 ** -m;
    if (na + h - KW / h - (a * ka) / (ka + h) > 0) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

export const ROLES = ["?", "ácido", "base", "ác. conjugado", "base conj."] as const;
export const R1 = { especies: ["HCO₃⁻", "H₂O", "H₂CO₃", "OH⁻"], solucion: [2, 1, 3, 4], inicial: [0, 0, 0, 0] } as const;
export function checkR1(v: readonly number[]): Check {
  if (R1.solucion.every((s, i) => v[i] === s)) return { ok: true, message: "Eso es: el HCO₃⁻ capta el H⁺ que cede el agua." };
  if (v.includes(0)) return { ok: false, message: "Aún quedan especies sin etiqueta." };
  if (v[0] === 1) return { ok: false, message: "Mira el HCO₃⁻: a la derecha tiene un H más, así que ha captado H⁺." };
  if (v[0] !== 2 || v[1] !== 1) return { ok: false, message: "A la izquierda hay un ácido y una base: quién pierde el H⁺ y quién lo gana." };
  return { ok: false, message: "A la derecha, el ácido conjugado sale de la base que ganó el H⁺." };
}

export const R2 = { c: 0.005, objetivo: 12, inicial: 7 } as const;
export function checkR2(pH: number): Check {
  if (pH === R2.objetivo) return { ok: true, message: "Eso es: [OH⁻] = 2 · 0,005 = 0,01 M; pOH = 2 y pH = 12." };
  if (pH === 2) return { ok: false, message: "Ese es el pOH. Falta restarlo de 14." };
  if (pH === 11.5) return { ok: false, message: "Has usado 0,005 M de OH⁻: cada Ca(OH)₂ suelta dos." };
  if (pH < 7) return { ok: false, message: "Es una base: el pH tiene que ser mayor que 7." };
  return { ok: false, message: "Calcula primero [OH⁻], después pOH y por último pH = 14 − pOH." };
}

export const FICHAS = ["0", "−x", "+x", "+2x"] as const;
export const R3 = { solucion: [1, 2, 2], inicial: [0, 0, 0] } as const;
export function checkR3(v: readonly number[]): Check {
  if (R3.solucion.every((s, i) => v[i] === s)) return { ok: true, message: "Eso es: se gasta x de base y aparecen x de cada ion." };
  if (v[0] !== 1) return { ok: false, message: "La base B se gasta: su cambio lleva signo menos." };
  return { ok: false, message: "Los coeficientes son 1: cada B que reacciona da un BH⁺ y un OH⁻." };
}

export const CARACTER = ["?", "ácida", "neutra", "básica"] as const;
export const SALES = ["NaNO₃", "NH₄Cl", "NaCN", "CH₃COOK"] as const;
export const R4 = { solucion: [2, 1, 3, 3], inicial: [0, 0, 0, 0] } as const;
export function checkR4(v: readonly number[]): Check {
  const mal = R4.solucion.findIndex((s, i) => v[i] !== s);
  if (mal < 0) return { ok: true, message: "Eso es: solo reacciona con el agua el ion que viene de un débil." };
  if (v[mal] === 0) return { ok: false, message: "Aún quedan sales sin clasificar." };
  const pista = ["Na⁺ viene de NaOH y NO₃⁻ de HNO₃: los dos fuertes.", "NH₄⁺ es el ácido conjugado de una base débil.", "CN⁻ es la base conjugada de un ácido débil.", "CH₃COO⁻ es la base conjugada de un ácido débil."];
  return { ok: false, message: `Revisa ${SALES[mal]}: ${pista[mal]}` };
}

export const R5 = { ca: 0.2, va: 25, cb: 0.1, objetivo: 50, paso: 5, max: 80, inicial: 0 } as const;
export function checkR5(vb: number): Check {
  if (vb === R5.objetivo) return { ok: true, message: "Eso es: 5 mmol de OH⁻ para 5 mmol de H⁺." };
  if (vb === R5.va) return { ok: false, message: "Has igualado volúmenes, y las concentraciones son distintas: iguala los moles." };
  if (vb < R5.objetivo) return { ok: false, message: "Todavía sobra H⁺: falta base." };
  return { ok: false, message: "Te has pasado: ahora sobra OH⁻." };
}

export const R6 = { medio: 0.8, min: 3, max: 11, paso: 0.5, inicial: 4 } as const;
export function checkR6(c: number): Check {
  const abajo = pHValoracion(DEBIL.va * 0.99, DEBIL);
  const arriba = pHValoracion(DEBIL.va * 1.01, DEBIL);
  if (c - R6.medio >= abajo && c + R6.medio <= arriba) return { ok: true, message: "Eso es: todo el viraje cae dentro del salto, así que cambia de color justo en la equivalencia." };
  if (c < 7) return { ok: false, message: "Ahí cambiaría de color mucho antes de la equivalencia: aún queda ácido sin neutralizar." };
  if (c < 8) return { ok: false, message: "Parte del viraje queda por debajo del salto: súbelo un poco." };
  return { ok: false, message: "Parte del viraje queda por encima del salto: bájalo." };
}

/** Henderson y Hasselbalch para acético y acetato. */
export const pHRegulador = (acido: number, base: number) => -Math.log10(KA_ACETICO) + Math.log10(base / acido);
export const R7 = { acido: 10, min: 0, max: 30, paso: 2, inicial: 4, objetivo: 20 } as const;
export function checkR7(b: number): Check {
  if (b === R7.objetivo) return { ok: true, message: "Eso es: con el doble de base que de ácido, pH = 4,74 + log 2 = 5,04." };
  if (b === R7.acido) return { ok: false, message: "Con moles iguales el pH es el pKa, 4,74. Hace falta subir 0,30." };
  if (b < R7.objetivo) return { ok: false, message: "Todavía queda por debajo: añade más base conjugada." };
  return { ok: false, message: "Te has pasado: hay demasiada base para ese pH." };
}
