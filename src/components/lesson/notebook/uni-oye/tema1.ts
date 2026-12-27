/** Ondas y Electromagnetismo; Tema 1: cuentas y corrección de los retos (con k = 1). */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Ondas y Electromagnetismo; Tema 1";

/** Carga puntual en unidades de la rejilla. */
export type Fuente = { x: number; y: number; q: number };
type Pt = readonly [number, number];

/** Campo de una carga en el punto p (k = 1): sale de las positivas y entra en las negativas. */
export function campoDe(f: Fuente, p: Pt): [number, number] {
  const dx = p[0] - f.x;
  const dy = p[1] - f.y;
  const r = Math.hypot(dx, dy);
  return r === 0 ? [0, 0] : [(f.q * dx) / r ** 3, (f.q * dy) / r ** 3];
}
export const campoTotal = (fs: readonly Fuente[], p: Pt): [number, number] =>
  fs.reduce<[number, number]>((t, f) => {
    const e = campoDe(f, p);
    return [t[0] + e[0], t[1] + e[1]];
  }, [0, 0]);
export const potencialTotal = (fs: readonly Fuente[], p: Pt) => fs.reduce((t, f) => t + f.q / Math.hypot(p[0] - f.x, p[1] - f.y), 0);

const num = (v: number) => String(v).replace(".", ",").replace("-", "−");

/* 1. Colocar la tercera carga. */
export const R1 = { fija: { x: -2, y: -2, q: 4 }, q: 1, min: -3, max: 3, inicial: [2, -1] as Pt, objetivo: [1, 1] as Pt } as const;
export function checkR1([x, y]: Pt): Check {
  if (x === R1.objetivo[0] && y === R1.objetivo[1]) return { ok: true, message: "Eso es: a la mitad de distancia, una carga cuatro veces menor crea el mismo campo, en sentido contrario." };
  if (x === 0 && y === 0) return { ok: false, message: "Ahí está P: la carga no puede ir en el mismo punto." };
  if (x !== y) return { ok: false, message: "Los dos campos no están en la misma recta, así que no pueden anularse. Pon la carga en la recta que une la otra carga con P." };
  if (x < 0) return { ok: false, message: "En ese lado las dos cargas positivas empujan en el mismo sentido: se suman. Prueba al otro lado de P." };
  return { ok: false, message: "La dirección está bien, pero la distancia no: los módulos no son iguales. Compara q/r² de cada carga." };
}

/* 2. Potencial nulo. */
export const R2 = { a: { x: -4, q: 3 }, b: { x: 4, q: -1 }, min: -3, max: 3, inicial: -1, objetivo: 2 } as const;
export function checkR2(x: number): Check {
  if (x === R2.objetivo) return { ok: true, message: "Eso es: 3q/6 − q/2 = 0. Está tres veces más lejos de la carga tres veces mayor." };
  if (x === 0) return { ok: false, message: "En el punto medio las distancias son iguales y las cargas no: el potencial sale positivo." };
  if (x < 0) return { ok: false, message: "Ahí estás más cerca de la carga positiva y mayor: V sale positivo. Acércate a la negativa." };
  return { ok: false, message: `En x = ${num(x)} los dos potenciales no se compensan. Hace falta 3/r₁ = 1/r₂.` };
}

/* 4. Flujo que se pide. */
export const R4 = {
  cargas: [{ r: 1, ang: 130, q: 3 }, { r: 2, ang: 240, q: -1 }, { r: 3, ang: 55, q: 2 }],
  radios: [0.5, 1.5, 2.5, 3.5],
  inicial: 0.5,
  objetivo: 2.5,
  flujo: 2,
} as const;
export const encerradaR4 = (r: number) => R4.cargas.reduce((t, c) => (c.r < r ? t + c.q : t), 0);
export function checkR4(r: number): Check {
  if (r === R4.objetivo) return { ok: true, message: "Eso es: dentro quedan +3q y −q, que suman +2q. La carga de fuera no cuenta." };
  const q = encerradaR4(r);
  if (q === 4) return { ok: false, message: "Así encierras las tres cargas: la suma es +4q. Alguna tiene que quedar fuera." };
  if (q === 0) return { ok: false, message: "No encierras ninguna carga: el flujo es cero." };
  return { ok: false, message: `Dentro solo hay ${num(q)}q. Suma las cargas interiores con su signo.` };
}

/* 5. Mismo campo dentro y fuera. */
export const R5 = { R: 2, dato: 0.5, min: 0.5, max: 4.5, paso: 0.5, inicial: 1.5, objetivo: 4 } as const;
/** E de la esfera uniforme de radio R y carga 1. */
export const campoUniforme = (r: number, R = R5.R) => (r <= R ? r / R ** 3 : 1 / r ** 2);
export function checkR5(r: number): Check {
  if (r === R5.objetivo) return { ok: true, message: "Eso es: en r = 2R el campo de fuera, Q/r², vale lo mismo que dentro en R/4." };
  if (r === R5.dato) return { ok: false, message: "Ese es el punto de partida. Busca otro fuera de la esfera." };
  if (r <= R5.R) return { ok: false, message: "Dentro de la esfera E crece con r: ningún otro punto interior repite el valor. Sal fuera." };
  return { ok: false, message: r < R5.objetivo ? "Todavía el campo es mayor que en R/4: aléjate más." : "Te has pasado: el campo ya es menor que en R/4." };
}

/* 6. Dos láminas. E en unidades de σ/(2ε0), positivo hacia la derecha. */
export const R6 = { s1: 3, min: -3, max: 3, inicial: 2, objetivo: -1, entre: 4, derecha: 2 } as const;
export const camposLaminas = (s1: number, s2: number) => ({ izq: -(s1 + s2), entre: s1 - s2, der: s1 + s2 });
export function checkR6(s2: number): Check {
  const c = camposLaminas(R6.s1, s2);
  if (c.entre === R6.entre && c.der === R6.derecha) return { ok: true, message: "Eso es: entre ellas los campos dan 3 − (−1) = 4 y fuera, 3 + (−1) = 2." };
  if (s2 === 1) return { ok: false, message: "Te falta el signo: con +σ, la segunda lámina empuja hacia la izquierda en la zona intermedia." };
  return { ok: false, message: `Entre las láminas sale ${num(c.entre)} y a la derecha ${num(c.der)}. Entre ellas se restan y fuera se suman.` };
}

/* 7. Potencial como área. E = x hasta x = 2 y después constante. */
export const R7 = { min: 0.5, max: 5, paso: 0.5, inicial: 1, objetivo: 4, dv: 6 } as const;
export const campoR7 = (x: number) => Math.min(x, 2);
export const areaR7 = (x: number) => (x <= 2 ? (x * x) / 2 : 2 + 2 * (x - 2));
export function checkR7(x: number): Check {
  if (x === R7.objetivo) return { ok: true, message: "Eso es: el triángulo vale 2 y el rectángulo, 4. En total, 6." };
  if (x === 3) return { ok: false, message: "Has contado como si E valiera 2 desde el principio. Al principio crece: esa parte es un triángulo." };
  return { ok: false, message: `El área bajo E desde O hasta B es ${num(areaR7(x))}, no 6.` };
}

/* 8. Dos esferas: punto de campo nulo. */
export const R8 = { a: { x: -3, R: 2, rho: 1 }, b: { x: 3, R: 1, rho: 2 }, min: -1, max: 2, paso: 0.5, inicial: -0.5, objetivo: 1 } as const;
const qa = R8.a.rho * R8.a.R ** 3;
const qb = R8.b.rho * R8.b.R ** 3;
/** E sobre el eje, fuera de las dos esferas. */
export const campoR8 = (x: number) => qa / (x - R8.a.x) ** 2 - qb / (R8.b.x - x) ** 2;
export function checkR8(x: number): Check {
  if (x === R8.objetivo) return { ok: true, message: "Eso es: la carga de A es cuatro veces la de B y P está al doble de distancia de A." };
  if (x === 0) return { ok: false, message: "En el punto medio las distancias son iguales, pero A tiene más carga: gana A." };
  return { ok: false, message: campoR8(x) > 0 ? "Gana el campo de A: acércate a B." : "Gana el campo de B: aléjate de B." };
}
