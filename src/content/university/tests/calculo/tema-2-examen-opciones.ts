import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen en las preguntas de exámenes del tema 2, en el orden de `options`. */
export const OPCIONES_TEMA_2_EXAMEN: Record<string, OptionWhy> = {
  "c2x-sumas": [
    null,
    "Toda suma superior es mayor o igual que la integral, 10: no puede ser 0 ni negativa.",
    "Las sumas inferiores quedan por debajo de la integral: s(f, P) ≤ 10, no al revés.",
    "Si f vale 10 en todo el intervalo, s(f, P) = 10, que pasa de 1.",
  ],
  "c2x-primitiva-cuadrado": [
    "Esa es la primitiva de 1/(x − 3), con exponente −1, no −2.",
    "Su derivada es 2/(x − 3), no 1/(x − 3)².",
    null,
    "Su derivada lleva (x − 3) elevado a 4 abajo: se ha bajado el exponente en vez de subirlo.",
  ],
};
