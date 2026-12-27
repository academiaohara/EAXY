/** Ondas y Electromagnetismo; Tema 4: datos y corrección de los retos. */

import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Ondas y Electromagnetismo; Tema 4";

const num = (v: number) => String(v).replace(".", ",").replace("-", "−");

export type Rumbo = "derecha" | "arriba" | "izquierda" | "abajo";
export const RUMBOS: readonly Rumbo[] = ["derecha", "arriba", "izquierda", "abajo"];
/** Vector en ejes matemáticos (y hacia arriba). */
export const VEC: Record<Rumbo, readonly [number, number]> = { derecha: [1, 0], arriba: [0, 1], izquierda: [-1, 0], abajo: [0, -1] };

/** Sentido de q v × B con B perpendicular al papel (bz = −1 entrante, +1 saliente). */
export function fuerzaPlana(q: number, v: readonly [number, number], bz: number): [number, number] {
  return [q * v[1] * bz + 0, -q * v[0] * bz + 0];
}

/** 4.1: electrón en B entrante; la fuerza debe ir hacia arriba. */
export const R1 = { q: -1, bz: -1, inicial: "arriba" as Rumbo, objetivo: "izquierda" as Rumbo };
export function checkR1(v: Rumbo): Check {
  if (v === R1.objetivo) return { ok: true, message: "Eso es: v × B va hacia abajo y, como el electrón es negativo, la fuerza va hacia arriba." };
  if (v === "derecha") return { ok: false, message: "Así v × B va hacia arriba: esa sería la fuerza de una carga positiva. El electrón la tiene al revés." };
  return { ok: false, message: `Con v hacia ${v} la fuerza sale horizontal. La fuerza es siempre perpendicular a v.` };
}

/** 4.2: salida de una partícula de carga −2e y masa 4 m_p (el protón sale en −2 cuadros). */
export const R2 = { min: -5, max: 5, inicial: 0, objetivo: 4 } as const;
export function checkR2(c: number): Check {
  if (c === R2.objetivo) return { ok: true, message: "Eso es: r = m v / (|q| B) se multiplica por 4 / 2 = 2, y al ser negativa gira al otro lado." };
  if (c === -R2.objetivo) return { ok: false, message: "La distancia está bien, pero esa carga es negativa: gira al lado contrario que el protón." };
  if (c === 0) return { ok: false, message: "La partícula no sale por donde entró. Arrastra el punto de salida." };
  if (Math.abs(c) === 2) return { ok: false, message: "Ese es el diámetro del protón. Aquí la masa es 4 veces mayor y la carga, 2 veces." };
  return { ok: false, message: `Sales a ${Math.abs(c)} cuadros. Calcula cómo cambia r con m y con |q|; la salida está a un diámetro.` };
}

/** 4.3: selector con E = 6·10⁴ V/m hacia abajo y v = 3·10⁵ m/s. B = k / 10 T, positivo = entrante. */
export const R3 = { E: 6e4, v: 3e5, min: -4, max: 4, inicial: 0, objetivo: 2 } as const;
export function checkR3(k: number): Check {
  if (k === R3.objetivo) return { ok: true, message: "Eso es: B = E / v = 0,2 T y entrante, para que la fuerza magnética suba." };
  if (k === -R3.objetivo) return { ok: false, message: "El módulo está bien, pero con B saliente las dos fuerzas empujan hacia abajo." };
  if (k === 0) return { ok: false, message: "Sin campo magnético solo actúa la fuerza eléctrica y el protón baja." };
  if (k < 0) return { ok: false, message: "Con B saliente la fuerza magnética también baja. Cambia el sentido." };
  return { ok: false, message: `Con ${num(k / 10)} T la fuerza magnética es ${k > R3.objetivo ? "mayor" : "menor"} que la eléctrica. Iguala q v B con q E.` };
}

/** 4.4: extremo C (en metros desde A) para que F = (−2, 3) N con I = 2 A y B = 0,5 T entrante. */
export const R4 = { I: 2, B: 0.5, inicial: { x: 1, y: 0 }, objetivo: { x: 3, y: 2 }, minX: 0, maxX: 6, minY: -1, maxY: 4 } as const;
export function fuerzaTramo(x: number, y: number): [number, number] {
  return [-R4.I * y * R4.B + 0, R4.I * x * R4.B + 0];
}
export function checkR4(c: { x: number; y: number }): Check {
  if (c.x === R4.objetivo.x && c.y === R4.objetivo.y) return { ok: true, message: "Eso es: solo cuenta el vector AC. La forma del cable no interviene." };
  if (c.x === 2 && c.y === 3) return { ok: false, message: "Has cambiado las componentes: con B entrante, la L horizontal da fuerza vertical." };
  const [fx, fy] = fuerzaTramo(c.x, c.y);
  return { ok: false, message: `Ahora F tiene componentes ${num(fx)} en x y ${num(fy)} en y. La fuerza es I L × B, con L = AC.` };
}

/** 4.5: ángulo entre m y B con la mitad del momento máximo y del lado obtuso. */
export const R5 = { min: 0, max: 180, paso: 30, inicial: 90, objetivo: 150 } as const;
export function checkR5(a: number): Check {
  if (a === R5.objetivo) return { ok: true, message: "Eso es: sen 150° = 0,5, y m apunta en parte contra B." };
  if (a === 30) return { ok: false, message: "El momento es la mitad, pero con 30° m apunta a favor de B. Se pide en contra." };
  if (a === 90) return { ok: false, message: "A 90° el momento es el máximo." };
  if (a === 0 || a === 180) return { ok: false, message: "Aquí m es paralelo a B: el momento es nulo." };
  return { ok: false, message: `Con ${a}° el seno vale 0,87. Busca el que vale 0,5.` };
}
