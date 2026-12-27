/** Química; Tema 3: fuerzas intermoleculares, sólidos y cambios de fase. Datos y corrección de los retos. */

import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Química; Tema 3";

export type FichasReto = {
  opciones: readonly string[];
  filas: readonly { nombre: string; pie: string; bien: number; pista: string }[];
};

export const R1: FichasReto = {
  opciones: ["elegir", "London", "dipolo-dipolo", "puente de H"],
  filas: [
    { nombre: "CF₄", pie: "tetraédrica", bien: 1, pista: "CF₄ tiene enlaces polares, pero es simétrica: los dipolos se anulan y queda London." },
    { nombre: "PH₃", pie: "piramidal", bien: 2, pista: "PH₃ es polar, pero el H está unido a P, no a F, O ni N: llega hasta dipolo-dipolo." },
    { nombre: "CH₃OH", pie: "tiene un grupo O-H", bien: 3, pista: "En el metanol hay H unido a O: forma puentes de hidrógeno." },
    { nombre: "CO₂", pie: "lineal", bien: 1, pista: "CO₂ es lineal y sus dos dipolos se anulan: solo London." },
  ],
};

export const R2: FichasReto = {
  opciones: ["elegir", "1.º", "2.º", "3.º", "4.º"],
  filas: [
    { nombre: "HF", pie: "molecular", bien: 3, pista: "HF tiene puentes de H: hierve más alto que HCl, pero muy por debajo de un sólido iónico." },
    { nombre: "CH₄", pie: "molecular", bien: 1, pista: "CH₄ es apolar y pequeña: solo London débiles, es la que antes hierve." },
    { nombre: "NaCl", pie: "iónico", bien: 4, pista: "En NaCl hay que romper enlaces iónicos, no fuerzas entre moléculas: es el último." },
    { nombre: "HCl", pie: "molecular", bien: 2, pista: "HCl es polar, sin puentes de H: queda entre CH₄ y HF." },
  ],
};

export const R3: FichasReto = {
  opciones: ["elegir", "iónico", "molecular", "red covalente", "metálico"],
  filas: [
    { nombre: "Sólido A", pie: "muy duro; no conduce ni fundido", bien: 3, pista: "A no conduce ni fundido y es muy duro: átomos unidos en red." },
    { nombre: "Sólido B", pie: "conduce fundido, no sólido", bien: 1, pista: "B solo conduce cuando los iones pueden moverse." },
    { nombre: "Sólido C", pie: "conduce sólido; se deforma", bien: 4, pista: "C conduce en estado sólido y es maleable: electrones libres." },
    { nombre: "Sólido D", pie: "blando; funde a 80 °C", bien: 2, pista: "D funde muy pronto: solo hay que vencer fuerzas entre moléculas." },
  ],
};

export function checkFichas(reto: FichasReto, valor: readonly number[]): Check {
  if (valor.some((v) => v === 0)) return { ok: false, message: "Quedan fichas sin elegir." };
  const fallo = reto.filas.find((f, k) => valor[k] !== f.bien);
  if (fallo) return { ok: false, message: fallo.pista };
  return { ok: true, message: "Eso es: las cuatro fichas están bien." };
}

/** Punto del reto del diagrama, en píxeles del dibujo (esquema sin escala). */
export type Punto = [number, number];
export const R5 = { inicial: [160, 100] as Punto, x: { min: 100, max: 440 }, y: { min: 40, max: 260 }, paso: 20 } as const;

export function checkR5([x, y]: Punto): Check {
  if (x !== R5.inicial[0]) return { ok: false, message: "Has cambiado la temperatura. El punto tiene que bajar en vertical." };
  if (y < 260) return { ok: false, message: "Aún es sólido. Baja la presión hasta cruzar la curva sólido-gas." };
  return { ok: true, message: "Eso es: a temperatura constante, bajando la presión, el sólido sublima." };
}

/** Puntos de ebullición a 1 atm (°C) y masa molar (g/mol) de los hidruros. */
export const GRUPO16 = [
  { f: "H₂O", M: 18, t: 100 },
  { f: "H₂S", M: 34, t: -60 },
  { f: "H₂Se", M: 81, t: -41.25 },
  { f: "H₂Te", M: 130, t: -2 },
] as const;
export const GRUPO14 = [
  { f: "CH₄", M: 16, t: -161.6 },
  { f: "SiH₄", M: 32, t: -112 },
  { f: "GeH₄", M: 77, t: -88 },
  { f: "SnH₄", M: 123, t: -52 },
] as const;

/** Átomos que pertenecen a una celda cúbica. */
export const atomosCelda = (vertices: number, centro: number, caras: number) => vertices / 8 + centro + caras / 2;
