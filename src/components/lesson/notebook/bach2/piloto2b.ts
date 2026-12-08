/**
 * 2.º Bach y CCSS II · lecciones que abrían las libretas piloto
 * (`matrices` e `integrales`): n2b-163 y n2b-164. Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };

export const A163 = [
  [1, 2, 3],
  [4, 5, 6],
];
export const B163 = [
  [2, 1],
  [3, 2],
  [4, 1],
];
export const c163 = (i: number, j: number) => A163[i - 1]!.reduce((s, a, k) => s + a * B163[k]![j - 1]!, 0);

/** n2b-163 · c₂₁ de A·B sale de la fila 2 de A y la columna 1 de B: 4·2 + 5·3 + 6·4 = 47. */
export function checkFilaColumna(row: number, col: number): Check {
  if (row === 2 && col === 1) return { ok: true, message: "Conseguido: c₂₁ = 4 · 2 + 5 · 3 + 6 · 4 = 8 + 15 + 24 = 47. Fila 2 de A por columna 1 de B." };
  if (!row || !col) return { ok: false, message: "Elige una fila de A y una columna de B." };
  if (row === 1 && col === 2) return { ok: false, message: "Están cambiadas: el primer índice de c₂₁ es la fila de A y el segundo, la columna de B." };
  return { ok: false, message: `Fila ${es(row)} de A por columna ${es(col)} de B da c${["", "₁", "₂"][row]}${["", "₁", "₂"][col]} = ${es(c163(row, col))}, no c₂₁.` };
}

/** n2b-164 · f(x) = 2x en [0, 4]: ∫ = 16; rectángulo de igual área con altura 4 (valor medio). */
export function checkValorMedio(h: number): Check {
  if (h === 4) return { ok: true, message: "Conseguido: 4 · 4 = 16 = ∫₀⁴ 2x dx. El valor medio es 4 y se alcanza en c = 2, porque f(2) = 4." };
  return { ok: false, message: `El rectángulo tiene área 4 · ${es(h)} = ${es(4 * h)}, y el área bajo 2x entre 0 y 4 es 16.` };
}
