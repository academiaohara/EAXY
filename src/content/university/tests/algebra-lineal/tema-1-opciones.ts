import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 1 (números reales y complejos), en el orden de `options`. */
export const OPCIONES_TEMA_1: Record<string, OptionWhy> = {
  "a1-dos-abs": [
    null,
    "Es justo al revés: entre −2 y 5 la suma de distancias es 7 o menos.",
    "Cerca de −1 y de 4 la suma vale poco más de 5, que no supera 7. Hay que salir hasta −2 y 5.",
    "En x = 0 la suma vale 1 + 4 = 5, que no es mayor que 7.",
  ],
  "a1-triangular": [
    "Falla con signos distintos: con 3 y −5, el primer lado vale 2 y el segundo 8.",
    null,
    "Con x = 0 e y = 1, el primer lado vale 1 y el segundo −1: ni siquiera es positivo.",
    "Con x = y = 3, el producto vale 9 y la suma solo 6.",
  ],
  "a1-producto": [
    "Es multiplicar solo parte real por parte real e imaginaria por imaginaria; faltan los productos cruzados.",
    null,
    "Sale de olvidar que i² = −1 y sumar −3 en lugar de 3.",
    "La parte imaginaria es −2i + 3i = i, positiva.",
  ],
  "a1-potencia-i": [
    "i es la potencia de exponente 1, 5, 9… El resto de 2027 entre 4 es 3, no 1.",
    "−1 corresponde a un resto 2.",
    null,
    "1 corresponde a un exponente múltiplo de 4.",
  ],
  "a1-cociente": [
    null,
    "Sale el signo cambiado: (1 − i)² = −2i, no 2i.",
    "Sería el cociente si numerador y denominador fueran iguales.",
    "Sale de dividir parte a parte, (1 entre 1) y (−i entre i), que no es como se dividen complejos.",
  ],
  "a1-argumento": [
    "π/4 es el ángulo de 1 + i, en el primer cuadrante; −1 − i es su opuesto.",
    "5π/4 es el mismo punto, pero queda fuera de (−π; π]: hay que restarle 2π.",
    null,
    "3π/4 apunta al segundo cuadrante, el de −1 + i.",
  ],
  "a1-exponencial": [
    "−π/3 es el ángulo de 1 − √3 i, en el cuarto cuadrante. z está en el segundo.",
    null,
    "El módulo es la raíz de 1 + 3, que es 2, no √2.",
    "π/3 es el ángulo de 1 + √3 i, en el primer cuadrante.",
  ],
  "a1-moivre": [
    "Sería un ángulo de π. El ángulo es 10·π/4, que equivale a π/2.",
    "Sería un ángulo de 0 o de 2π.",
    "Sería un ángulo de −π/2. Con 10·π/4 se acaba arriba, no abajo.",
    null,
  ],
  "a1-por-2i": [
    null,
    "Girar π es multiplicar por un número real negativo, como −2.",
    "Reflejar respecto del eje real es conjugar; eso no es una multiplicación.",
    "El argumento de 2i es +π/2: suma el ángulo, es decir, gira en sentido antihorario.",
  ],
  "a1-inverso": [
    "Solo pasa si |z| = 1. Con z = 2, el inverso es 1/2 y el conjugado es 2.",
    null,
    "El argumento cambia de signo: el de 1/z es −θ.",
    "El módulo del inverso es 1/|z|; solo coinciden si |z| = 1.",
  ],
  "a1-raices-cuartas": [
    "Las raíces cuartas son cuatro, una por cada k = 0, 1, 2, 3.",
    "Solo 2 es real; las otras dos tienen ángulo 2π/3 y −2π/3, fuera del eje real.",
    null,
    "El cuadrado de i es −1, no i. Las raíces cuadradas de i tienen ángulo π/4 y −3π/4.",
  ],
  "a1-cubicas": [
    "En los complejos un número no nulo tiene tres raíces cúbicas, no una.",
    null,
    "Esas son las raíces cúbicas de 8: el ángulo de partida es 0, no π.",
    "El cubo de 2 es 8, no −8, y el de 2i es −8i.",
  ],
  "a1-imaginario-puro": [
    "Con a = −6 la parte real vale −12: el cociente no es imaginario puro.",
    "Con a = −2/3 se anula la parte imaginaria: el cociente sería real.",
    "Con a = 3/2 la parte real vale −4,5: no se anula.",
    null,
  ],
  "a1-circunferencia": [
    "z − 1 + i es z − (1 − i): el centro es 1 − i, no −1 + i.",
    "El radio es el número de la derecha, 2; no se eleva al cuadrado.",
    null,
    "Con «=» solo están los puntos a distancia exactamente 2. El interior sería con «≤».",
  ],
  "a1-grado-impar": [
    "Es al revés: las no reales van de dos en dos, así que las reales son un número impar.",
    null,
    "El polinomio x elevado a 4 más 1 tiene grado 4 y ninguna raíz real.",
    "Con 2 + i también está 2 − i; el grado puede ser 2, que es par.",
  ],
  "a1-polinomio-i": [
    "Tiene la raíz i, pero p(0) = 5, no −5.",
    "p(0) = −5, pero p(i) = −i + i − 5 = −5: i no es raíz.",
    "Tiene la raíz i, pero sus coeficientes no son reales.",
    null,
  ],
};
