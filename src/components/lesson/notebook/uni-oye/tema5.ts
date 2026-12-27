/** Ondas y Electromagnetismo; Tema 5: datos, cuentas y corrección de los retos. */

import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Ondas y Electromagnetismo; Tema 5";

export const num = (v: number) => String(v).replace(".", ",").replace("-", "−");

/** 5.1: un hilo saliente en el origen; A está en (1, 0). Colocar P. */
export const R1 = { inicial: { x: 0, y: 1 }, solucion: { x: -2, y: 0 }, xMax: 3, yMax: 2 } as const;
export function checkR1(x: number, y: number): Check {
  if (x === R1.solucion.x && y === R1.solucion.y) return { ok: true, message: "Eso es: a la izquierda B apunta hacia abajo y, al doble de distancia, vale la mitad." };
  const d = Math.hypot(x, y);
  if (d === 0) return { ok: false, message: "Ahí está el hilo. Separa P de él." };
  if (Math.abs(d - 2) > 1e-9) return { ok: false, message: "Para que B valga la mitad, la distancia al hilo debe ser el doble que la de A." };
  if (y !== 0) return { ok: false, message: "La distancia está bien, pero ahí B está tumbado. Busca dónde apunta justo hacia abajo." };
  return { ok: false, message: "A ese lado B apunta hacia arriba, igual que en A." };
}

/** 5.2: hilo 1 (I, saliente) en x = −2; colocar el hilo 2 (2I) a la derecha de P. */
export type Sale = "saliente" | "entrante";
export const R2 = { x1: -2, min: 1, max: 5, inicial: { x: 2, sentido: "entrante" as Sale }, solucion: { x: 4, sentido: "saliente" as Sale } } as const;
/** B en P (hacia arriba positivo), en unidades de μ₀I/2π. */
export const campoR2 = (x: number, sentido: Sale) => 1 / -R2.x1 + ((sentido === "saliente" ? 2 : -2) * -1) / x;
export function checkR2(x: number, sentido: Sale): Check {
  if (Math.abs(campoR2(x, sentido)) < 1e-9) return { ok: true, message: "Eso es: doble de corriente al doble de distancia, y en sentido opuesto en P." };
  if (sentido === "entrante") return { ok: false, message: "Con el hilo 2 entrante su campo en P apunta hacia arriba, como el del hilo 1: se suman." };
  return { ok: false, message: x < 4 ? "El hilo 2 está demasiado cerca: su campo gana al del hilo 1." : "El hilo 2 está demasiado lejos: gana el campo del hilo 1." };
}

/** 5.3: semicircunferencias de radios R y kR. */
export type Lado = "mismo" | "opuesto";
export const R3 = { min: 2, max: 4, inicial: { k: 3, lado: "opuesto" as Lado }, solucion: { k: 2, lado: "mismo" as Lado } } as const;
/** B en O en unidades de μ₀I/R. */
export const campoR3 = (k: number, lado: Lado) => (1 + (lado === "mismo" ? -1 : 1) / k) / 4;
export function checkR3(k: number, lado: Lado): Check {
  if (Math.abs(campoR3(k, lado) - 1 / 8) < 1e-9) return { ok: true, message: "Eso es: los dos arcos se restan y queda 1/4 − 1/8 = 1/8." };
  if (lado === "opuesto") return { ok: false, message: "Con los arcos a lados opuestos los dos campos tienen el mismo sentido y se suman: sale demasiado." };
  return { ok: false, message: "Los campos ya se restan. Ajusta el radio grande: debe quitar justo la mitad del campo del pequeño." };
}

/** 5.4: coaxial de radios 1, 2 y 3 con corrientes opuestas. B en unidades de μ₀I/2π. */
export const campoCoaxial = (r: number) => (r <= 1 ? r : r <= 2 ? 1 / r : r <= 3 ? (9 - r * r) / (5 * r) : 0);
export const R4 = { inicial: 1, min: 0.25, max: 4, paso: 0.25, solucion: 2 } as const;
export function checkR4(r: number): Check {
  if (r === R4.solucion) return { ok: true, message: "Eso es: entre los dos conductores B cae como 1/r, así que al doble de radio vale la mitad." };
  if (r < 1) return { ok: false, message: "Ahí estás dentro del conductor interior. Busca fuera de él." };
  if (r >= 3) return { ok: false, message: "Fuera del coaxial las corrientes se anulan y B = 0." };
  return { ok: false, message: campoCoaxial(r) > 0.5 ? "Todavía B es mayor que la mitad: sal un poco más." : "Ahí B ya es menor que la mitad: acércate." };
}

/** 5.5: toroide de radios 2 y 4. B en unidades de μ₀NI/2π. */
export const campoToroide = (r: number) => (r >= 2 && r <= 4 ? 1 / r : 0);
export const R5 = { inicial: 1, min: 0.5, max: 5, paso: 0.5, solucion: 3 } as const;
export function checkR5(r: number): Check {
  if (r === R5.solucion) return { ok: true, message: "Eso es: B va como 1/r dentro del núcleo, y 2/3 del valor en r = 2 se tiene en r = 3." };
  if (r < 2) return { ok: false, message: "En el agujero la curva no encierra corriente: B = 0." };
  if (r > 4) return { ok: false, message: "Por fuera entran y salen las mismas corrientes: B = 0." };
  return { ok: false, message: campoToroide(r) > 1 / 3 ? "Ahí B es mayor de lo pedido: aléjate del eje." : "Ahí B ya es menor de lo pedido: acércate al eje." };
}

/** 5.6: hilo 1 a la izquierda (mismo sentido) e hilo 3 debajo (opuesto): fuerza sobre el 2. */
export const DIRECCIONES = ["derecha", "arriba a la derecha", "arriba", "arriba a la izquierda", "izquierda", "abajo a la izquierda", "abajo", "abajo a la derecha"] as const;
export const R6 = { inicial: 0, solucion: 3 } as const;
export function checkR6(k: number): Check {
  if (k === R6.solucion) return { ok: true, message: "Eso es: el 1 lo atrae hacia la izquierda, el 3 lo repele hacia arriba y, con igual valor, la suma va en diagonal." };
  if (k === 4) return { ok: false, message: "Esa es solo la fuerza del hilo 1. Falta la del hilo 3." };
  if (k === 2) return { ok: false, message: "Esa es solo la fuerza del hilo 3. Falta la del hilo 1." };
  if (k === 5) return { ok: false, message: "El hilo 3 lleva la corriente contraria: repele al 2, no lo atrae." };
  if (k === 1) return { ok: false, message: "El hilo 1 lleva la corriente en el mismo sentido: atrae al 2, no lo repele." };
  return { ok: false, message: "Dibuja por separado la fuerza de cada hilo y súmalas." };
}
