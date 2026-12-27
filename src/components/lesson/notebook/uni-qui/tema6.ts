/** Química; Tema 6 (cinética): datos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Química; Tema 6";

/** Lección 1: v = k[A]²[B]; por cuánto se multiplica cada concentración. */
export const R1 = { factores: [1, 2, 3], inicial: [0, 0], meta: 12 } as const;
export function checkR1(a: number, b: number): Check {
  const v = a * a * b;
  if (v === R1.meta) return { ok: true, message: "Eso es: 2² · 3 = 12. El factor de [A] va al cuadrado y el de [B] no." };
  if (a === 3 && b === 2) return { ok: false, message: "Están cambiados: el que va al cuadrado es el factor de [A]." };
  return { ok: false, message: `Con esos factores la velocidad se multiplica por ${v}. Eleva el de [A] al cuadrado y multiplica por el de [B].` };
}

/** Lección 2: elegir los dos experimentos que aíslan el orden de A. */
export const R2 = {
  filas: [
    { a: "0,10", b: "0,10" },
    { a: "0,20", b: "0,20" },
    { a: "0,30", b: "0,10" },
    { a: "0,20", b: "0,30" },
  ],
} as const;
export function checkR2(sel: readonly number[]): Check {
  if (sel.length !== 2) return { ok: false, message: "Hay que marcar dos experimentos." };
  const x = R2.filas[sel[0]!]!;
  const y = R2.filas[sel[1]!]!;
  if (x.b === y.b && x.a !== y.a) return { ok: true, message: "Eso es: [B] no cambia, así que la diferencia de velocidad se debe solo a A." };
  if (x.a === y.a) return { ok: false, message: "En esa pareja lo que no cambia es [A]: sirve para el orden de B." };
  return { ok: false, message: "En esa pareja cambian [A] y [B] a la vez: no se sabe cuál de las dos mueve la velocidad." };
}

/** Lección 3: perfil con reactivos a 80 kJ; colocar la cima y los productos. */
export const R3 = { reactivos: 80, Ea: 100, dH: -40, min: 0, max: 220, paso: 20, cima: 140, productos: 100 } as const;
export function checkR3(cima: number, productos: number): Check {
  const Ea = cima - R3.reactivos;
  const dH = productos - R3.reactivos;
  if (Ea === R3.Ea && dH === R3.dH) return { ok: true, message: "Eso es: la cima queda 100 por encima de los reactivos y los productos 40 por debajo." };
  if (Ea !== R3.Ea && cima === R3.Ea) return { ok: false, message: "La Ea se mide desde los reactivos, no desde el cero del eje." };
  if (dH === -R3.dH) return { ok: false, message: "ΔH es negativa: los productos quedan por debajo de los reactivos." };
  return { ok: false, message: Ea !== R3.Ea ? "Revisa la cima: es la altura de los reactivos más la Ea." : "La cima está bien. Los productos están a ΔH de los reactivos." };
}

/** Lecciones 4 y 5: exponentes de la ecuación de velocidad. */
export const EXPONENTES = ["0", "1/2", "1", "2"] as const;
export const R4 = { inicial: [0, 0], objetivo: [3, 0] } as const;
export function checkR4(a: number, b: number): Check {
  if (a === R4.objetivo[0] && b === R4.objetivo[1]) return { ok: true, message: "Eso es: manda la etapa lenta, NO₂ + NO₂, así que v = k[NO₂]². El CO no aparece." };
  if (a === 2 && b === 2) return { ok: false, message: "Has usado la reacción global. Solo cuentan los reactivos de la etapa lenta." };
  return { ok: false, message: "Mira la etapa lenta: cuántas moléculas de cada especie chocan en ella." };
}

export const R5 = { inicial: [0, 0], objetivo: [3, 2] } as const;
export function checkR5(a: number, b: number): Check {
  if (a === R5.objetivo[0] && b === R5.objetivo[1]) return { ok: true, message: "Eso es: [N₂O₂] = K[NO]², así que v = k₂K[NO]²[O₂]." };
  if (a === 2 && b === 2) return { ok: false, message: "[N₂O₂] no vale K[NO]: en el equilibrio se gastan dos moléculas de NO." };
  if (a === 0) return { ok: false, message: "La etapa lenta usa N₂O₂, que sale de NO: el NO tiene que aparecer." };
  return { ok: false, message: "Despeja [N₂O₂] del equilibrio y mételo en la velocidad de la etapa lenta." };
}
