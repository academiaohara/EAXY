/**
 * 1.º Bachillerato · 09 Probabilidad (n1b-91 a n1b-102). Las gemelas de
 * CCSS I · 08 abren las mismas libretas. Correcciones sin React.
 */

import { es } from "./algebra";

export { es };
export type Check = { ok: boolean; message: string };

const sameSet = <T,>(a: T[], b: T[]) => a.length === b.length && a.every((x) => b.includes(x));

/** n1b-91 · Moneda y dado: el suceso «cara y par» es {C2, C4, C6}. */
export const TARGET91 = ["C2", "C4", "C6"];
export function checkCaraPar(sel: string[]): Check {
  if (sameSet(sel, TARGET91)) return { ok: true, message: "Conseguido: el espacio muestral tiene 2 · 6 = 12 resultados y el suceso «cara y par» está formado por 3 de ellos: C2, C4 y C6." };
  const wrong = sel.filter((x) => !TARGET91.includes(x));
  if (wrong.length > 0) return { ok: false, message: `${wrong[0]} no cumple las dos condiciones a la vez: hace falta cara y número par.` };
  return { ok: false, message: `Te faltan resultados: llevas ${es(sel.length)} y el suceso tiene 3.` };
}

/** n1b-92 · Dado con A = par y B = múltiplo de 3: (A ∪ B)ᶜ = {1, 5}. */
export function checkNiNi(sel: number[]): Check {
  if (sameSet(sel, [1, 5])) return { ok: true, message: "Conseguido: A ∪ B = {2, 3, 4, 6}, y su contrario son los que no están en ninguno: {1, 5}. Es Aᶜ ∩ Bᶜ, como dice De Morgan." };
  const wrong = sel.find((x) => ![1, 5].includes(x));
  if (wrong !== undefined) return { ok: false, message: `El ${es(wrong)} está dentro de A o de B: no pertenece a (A ∪ B)ᶜ.` };
  return { ok: false, message: "Falta algún número: busca los que quedan fuera de los dos círculos." };
}

/** n1b-93 · Urna con P(roja) = 3/8. */
export function checkUrna38(r: number, b: number): Check {
  const n = r + b;
  if (n > 0 && r * 8 === n * 3) return { ok: true, message: `Conseguido: ${es(r)} rojas de ${es(n)} bolas, y ${es(r)}/${es(n)} = 3/8. Todas las bolas son iguales al tacto: vale la regla de Laplace.` };
  if (n === 0) return { ok: false, message: "La urna está vacía: no hay casos posibles." };
  return { ok: false, message: `Ahora P(roja) = ${es(r)}/${es(n)}. Tiene que valer 3/8: 3 rojas por cada 8 bolas.` };
}

/** n1b-94 · Dado cargado: P(1..5) = 0,1; 0,1; 0,2; 0,1; 0,2 (en vigésimos: 2, 2, 4, 2, 4). P(6) = 6/20 = 0,3. */
export const LOADED = [2, 2, 4, 2, 4];
export function checkDadoCargado(k: number): Check {
  const rest = LOADED.reduce((a, b) => a + b, 0);
  if (k === 20 - rest) return { ok: true, message: "Conseguido: 0,1 + 0,1 + 0,2 + 0,1 + 0,2 + 0,3 = 1. P(6) = 1 − P(no 6) = 1 − 0,7 = 0,3." };
  const total = (rest + k) / 20;
  return { ok: false, message: `Ahora las seis caras suman ${es(total)}. Por el primer axioma, P(E) = 1.` };
}

/** n1b-95 · Baraja de 40: «basto o figura». Filas: oros, bastos, copas, espadas. Columnas: A, 2…7, S, C, R. */
export const FIGURAS = [0, 7, 8, 9];
export function checkBastoFigura(rows: number[], cols: number[]): Check {
  if (sameSet(rows, [1]) && sameSet(cols, FIGURAS)) return { ok: true, message: "Conseguido: 10 bastos + 16 figuras − 4 bastos que son figuras = 22 cartas. P = 22/40 = 11/20." };
  if (!sameSet(rows, [1])) return { ok: false, message: "Para «basto» marca el palo entero de bastos, y solo ese." };
  return { ok: false, message: "Las figuras son el as, la sota, el caballo y el rey de cada palo: marca esas cuatro columnas." };
}

/** n1b-96 · Cuadrado de área 1: A son las 4 columnas de la izquierda. B ocupa `ha` filas en A y `hn` en Aᶜ. Independientes con P(B) = 0,6. */
export function checkIndependientes(ha: number, hn: number): Check {
  const pB = (4 * ha + 6 * hn) / 100;
  if (ha === 6 && hn === 6) return { ok: true, message: "Conseguido: P(B/A) = 0,6 = P(B). Saber que ha ocurrido A no cambia la probabilidad de B, y P(A ∩ B) = 0,4 · 0,6 = 0,24." };
  if (ha !== hn) return { ok: false, message: `P(B/A) = ${es(ha / 10)} y P(B/Aᶜ) = ${es(hn / 10)}: si son distintas, saber A cambia la probabilidad de B.` };
  return { ok: false, message: `Son independientes, pero P(B) = ${es(pB)} y tiene que ser 0,6.` };
}

/** n1b-97 · Dos incendios con P(I) = 0,6: «exactamente uno» son las hojas IN y NI. */
export function checkExactamenteUno(sel: string[]): Check {
  if (sameSet(sel, ["IN", "NI"])) return { ok: true, message: "Conseguido: dos caminos, 0,6 · 0,4 + 0,4 · 0,6 = 0,24 + 0,24 = 0,48. Se multiplica a lo largo de cada camino y se suman los caminos." };
  if (sel.includes("II")) return { ok: false, message: "II son dos intencionados, no exactamente uno." };
  if (sel.includes("NN")) return { ok: false, message: "NN es ninguno intencionado." };
  return { ok: false, message: "Falta un camino: el intencionado puede ser el primero o el segundo." };
}

/** n1b-98 · Tabla en décimas: V∩C = 3 (dado), P(V) = 0,5, P(C) = 0,6, total 1 → V∩U = 2, M∩C = 3, M∩U = 2. */
export function checkTabla(vu: number, mc: number, mu: number): Check {
  if (vu === 2 && mc === 3 && mu === 2) return { ok: true, message: "Conseguido: V ∩ U = 0,5 − 0,3 = 0,2; M ∩ C = 0,6 − 0,3 = 0,3; y M ∩ U = 1 − 0,8 = 0,2. Las filas y columnas suman sus márgenes." };
  if (3 + vu !== 5) return { ok: false, message: `La fila «con víctimas» suma ${es((3 + vu) / 10)} y tiene que sumar P(V) = 0,5.` };
  if (3 + mc !== 6) return { ok: false, message: `La columna «carretera» suma ${es((3 + mc) / 10)} y tiene que sumar P(C) = 0,6.` };
  return { ok: false, message: `La tabla entera suma ${es((3 + vu + mc + mu) / 10)}: tiene que sumar 1.` };
}

/** n1b-99 · Tabla 0,32 / 0,08 / 0,18 / 0,42 → árbol P(A) = 0,4, P(B/A) = 0,8, P(B/Aᶜ) = 0,3 (en décimas). */
export function checkArbolDesdeTabla(a: number, ba: number, bn: number): Check {
  if (a === 4 && ba === 8 && bn === 3) return { ok: true, message: "Conseguido: P(A) = 0,32 + 0,08 = 0,4; P(B/A) = 0,32/0,4 = 0,8 y P(B/Aᶜ) = 0,18/0,6 = 0,3." };
  if (a !== 4) return { ok: false, message: `P(A) es la suma de la columna A: 0,32 + 0,08, no ${es(a / 10)}.` };
  if (ba !== 8) return { ok: false, message: `P(B/A) = P(A ∩ B)/P(A) = 0,32/0,4, no ${es(ba / 10)}.` };
  return { ok: false, message: `P(B/Aᶜ) = P(Aᶜ ∩ B)/P(Aᶜ) = 0,18/0,6, no ${es(bn / 10)}.` };
}

/** n1b-100 · Moneda elige urna; urna 1 con 1 roja de 4. P(roja) = 1/2 exige que la urna 2 tenga 3/4 de rojas. */
export function checkTotal(r: number, b: number): Check {
  const n = r + b;
  if (n > 0 && 4 * r === 3 * n) return { ok: true, message: `Conseguido: P(roja) = ½ · ¼ + ½ · ${es(r)}/${es(n)} = ⅛ + ⅜ = ½.` };
  if (n === 0) return { ok: false, message: "La urna 2 está vacía: de ella no se puede sacar nada." };
  const p = 0.125 + (0.5 * r) / n;
  return { ok: false, message: `Ahora P(roja) = ½ · ¼ + ½ · ${es(r)}/${es(n)} ≈ ${es(p, 3)}. Tiene que salir ½.` };
}

/** n1b-101 · 10 % defectuosos, detector marca el 90 % de los defectuosos y el 10 % de los correctos: P(D/M) = 0,5. */
export function checkBayes(k: number): Check {
  if (k === 5) return { ok: true, message: "Conseguido: P(D ∩ M) = 0,1 · 0,9 = 0,09 y P(C ∩ M) = 0,9 · 0,1 = 0,09. P(D/M) = 0,09/0,18 = 0,5: solo la mitad de los marcados es defectuoso." };
  if (k === 9) return { ok: false, message: "0,9 es P(M/D), la probabilidad de marcar un defectuoso. Aquí se pide la condicionada al revés, P(D/M)." };
  return { ok: false, message: `P(D/M) = P(D ∩ M)/P(M), no ${es(k / 10)}. Mira qué parte de la barra de marcados es defectuosa.` };
}

/** n1b-102 · Méré: primera n con 1 − (35/36)ⁿ > 0,5 es 25. */
export const mere = (n: number) => 1 - (35 / 36) ** n;
export function checkMere(n: number): Check {
  if (n === 25) return { ok: true, message: `Conseguido: con 24 tiradas P ≈ ${es(mere(24), 4)} < 0,5 y con 25, P ≈ ${es(mere(25), 4)} > 0,5. La apuesta del caballero necesitaba una tirada más.` };
  if (n < 25) return { ok: false, message: `Con ${es(n)} tiradas, P ≈ ${es(mere(n), 4)}: todavía no pasa de 0,5.` };
  return { ok: false, message: `Con ${es(n)} tiradas ya pasa de 0,5, pero no es la primera: prueba con menos.` };
}
