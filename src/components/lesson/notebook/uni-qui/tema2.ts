/** Química; Tema 2: datos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Química; Tema 2";

/** Reto 2: cajas de la capa 3 (y 4s) del azufre. 0 vacía; 1 ↑; 2 ↓; 3 ↑↓. */
export const R2 = { Z: 16, cajas: ["3s", "3p", "3p", "3p", "4s"] } as const;
export function checkR2(c: number[]): Check {
  const n = c.map((b) => (b === 0 ? 0 : b === 3 ? 2 : 1));
  const total = n.reduce<number>((a, b) => a + b, 0);
  if (total !== 6) return { ok: false, message: `Has puesto ${total} electrones y faltan por colocar 16 − 10 = 6.` };
  if (n[0] !== 2) return { ok: false, message: "El 3s tiene menos energía que el 3p: se llena primero." };
  if (n[4] !== 0) return { ok: false, message: "El 4s no se usa hasta que el 3p esté completo." };
  if (n.slice(1, 4).some((k) => k === 0)) return { ok: false, message: "Regla de Hund: primero un electrón en cada orbital p; después se emparejan." };
  const sueltos = c.slice(1, 4).filter((b) => b === 1 || b === 2);
  if (new Set(sueltos).size > 1) return { ok: false, message: "Los electrones desapareados van con el mismo espín." };
  return { ok: true, message: "Eso es: 1s² 2s² 2p⁶ 3s² 3p⁴, con dos electrones desapareados." };
}

/** Reto 3: de menor a mayor radio atómico. */
export const R3 = { opciones: ["K", "S", "O", "Mg"], orden: ["O", "S", "Mg", "K"] } as const;
export function checkR3(o: string[]): Check {
  if (o.length < 4) return { ok: false, message: "Pulsa los cuatro átomos, del más pequeño al más grande." };
  if (o.join() === R3.orden.join()) return { ok: true, message: "Eso es: O < S < Mg < K." };
  if (o.join() === [...R3.orden].reverse().join()) return { ok: false, message: "Está al revés: se pide empezar por el más pequeño." };
  if (o.indexOf("O") > o.indexOf("S")) return { ok: false, message: "O y S son del grupo 16: el de abajo tiene una capa más y es mayor." };
  if (o.indexOf("S") > o.indexOf("Mg")) return { ok: false, message: "Mg y S son del mismo periodo: hacia la derecha el radio disminuye." };
  return { ok: false, message: "El K está abajo y a la izquierda: es el que más capas tiene." };
}

/** Reto 5: CO₂. b = orden de cada enlace; p = pares libres. */
export type R5Estado = { b1: number; b2: number; p1: number; pc: number; p2: number };
export const R5_INICIAL: R5Estado = { b1: 1, b2: 1, p1: 0, pc: 0, p2: 0 };
export const electronesR5 = (s: R5Estado) => 2 * (s.b1 + s.b2 + s.p1 + s.pc + s.p2);
export function checkR5(s: R5Estado): Check {
  const e = electronesR5(s);
  if (e !== 16) return { ok: false, message: `Has repartido ${e} electrones y el CO₂ tiene 4 + 2 · 6 = 16.` };
  const octetos = [2 * (s.b1 + s.p1), 2 * (s.b1 + s.b2 + s.pc), 2 * (s.b2 + s.p2)];
  if (octetos.some((k) => k !== 8)) return { ok: false, message: `Hay átomos sin octeto: O ${octetos[0]}, C ${octetos[1]}, O ${octetos[2]} electrones.` };
  if (s.b1 !== 2 || s.b2 !== 2) return { ok: false, message: "Los octetos salen, pero quedan cargas formales +1 y −1. Hay otra con todas a cero." };
  return { ok: true, message: "Eso es: O=C=O, dos pares libres en cada O y cargas formales nulas." };
}

/** Reto 6: forma del SF₄. b = átomos unidos; l = pares libres del S. */
export function checkR6(b: number, l: number): Check {
  if (b === 4 && l === 1) return { ok: true, message: "Eso es: AB₄E, forma de balancín y molécula polar." };
  if (b !== 4) return { ok: false, message: "Mira la fórmula: el S está unido a cuatro flúor." };
  if (l === 0) return { ok: false, message: "Sería tetraédrica. Cuenta: 34 electrones, 32 en los flúor y sus enlaces; sobra un par." };
  return { ok: false, message: "El S tiene 6 electrones y usa 4 en los enlaces: quedan 2, es decir, un solo par." };
}
