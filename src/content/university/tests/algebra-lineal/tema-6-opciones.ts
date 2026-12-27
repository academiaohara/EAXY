import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 6 (geometría euclídea), en el orden de `options`. */
export const OPCIONES_TEMA_6: Record<string, OptionWhy> = {
  "a6-condiciones": [
    "El cuadrado de (0, 1) es −1, y tendría que ser positivo.",
    "No es lineal: con x = 0 da 1, y tendría que dar 0.",
    null,
    "No es simétrica: con x = (1, 0), y = (0, 1) da 1, y al revés da 0.",
  ],
  "a6-cuadrado-suma": [
    "Has sumado los dos cuadrados, pero falta el doble del producto de u por v.",
    null,
    "Has sumado 4 en lugar de restarlo: el producto de u por v es negativo.",
    "El producto de u por v entra dos veces, no una.",
  ],
  "a6-gram": [
    null,
    "Con esa matriz el término cruzado sería 12: el 6 hay que repartirlo.",
    "Una matriz de Gram es simétrica, y esta no lo es.",
    "Los cuadrados están cambiados de sitio: el 1 es el de la primera coordenada.",
  ],
  "a6-producto-gram": [
    "Es el resultado con el producto usual, sin usar G.",
    "Solo has contado el término de las primeras componentes.",
    "Solo has contado el término de las segundas componentes.",
    null,
  ],
  "a6-cambio-base": [
    "Así cambia la matriz de un endomorfismo, no la de un producto escalar.",
    "La traspuesta va a la izquierda: C tiene la base nueva en columnas, no en filas.",
    null,
    "Falta multiplicar por la traspuesta; esta matriz ni siquiera tiene por qué ser simétrica.",
  ],
  "a6-criterio": [
    "Con a = 1 el determinante es −3, así que no basta con que a sea positivo.",
    null,
    "Entonces el determinante es negativo.",
    "Con a = 4 el determinante es 0, y hay un vector no nulo de cuadrado 0.",
  ],
  "a6-diagonal-vf": [
    "Con unos en la diagonal y doses fuera, (1, −1, 0) tiene cuadrado −2.",
    null,
    "La identidad tiene la diagonal positiva y es la matriz del producto usual.",
    "Con unos en la diagonal y doses fuera, el determinante es 5, pero (1, −1, 0) tiene cuadrado −2.",
  ],
  "a6-norma": [
    "Es la norma con el producto usual, sin usar G.",
    "Es el cuadrado de la norma: falta la raíz.",
    null,
    "Has sumado solo la diagonal de G: faltan los dos términos cruzados.",
  ],
  "a6-angulo": [
    "Su coseno es 1/2: falta el signo menos.",
    "Su coseno es positivo, y el producto es negativo.",
    "Su coseno es menos la raíz de 3 partida por 2, no −1/2.",
    null,
  ],
  "a6-pitagoras": [
    null,
    "Con (1, 0) y (0, 1), la norma de la suma es la raíz de 2, no 2.",
    "Es al revés: dos vectores no nulos y ortogonales son siempre independientes.",
    "La suma solo sería nula si uno fuera el opuesto del otro, y entonces no serían ortogonales.",
  ],
  "a6-gram-schmidt": [
    null,
    "Has restado u₁ una vez, y hay que restarlo 2 veces.",
    "Has sumado la parte de u₁ en lugar de restarla.",
    "No es ortogonal a u₁: el producto con (1, 1) es 2.",
  ],
  "a6-dimension": [
    "Es la dimensión de U, no la de su suplemento.",
    null,
    "Las dimensiones sumarían 5, y tienen que sumar 4.",
    "Solo el subespacio nulo tiene como suplemento todo el espacio.",
  ],
  "a6-suplemento": [
    "Es ortogonal con el producto usual; con G el producto es 1 − 2 = −1.",
    "Es el propio vector, y su cuadrado con G es 3, no 0.",
    "Son los coeficientes de la ecuación, no una solución.",
    null,
  ],
  "a6-proyeccion": [
    "Falta dividir entre el cuadrado de (1, 1), que es 2.",
    "Es la parte ortogonal, lo que queda al restar la proyección.",
    null,
    "Has dividido entre la norma en lugar de entre su cuadrado.",
  ],
  "a6-proyeccion-vf": [
    "Eso pasa con los vectores ortogonales a V, no con los de V.",
    null,
    "La proyección no cambia la norma de v, que puede ser cualquiera.",
    "La base solo sirve para calcularla: el resultado es siempre el mismo.",
  ],
  "a6-simetrico": [
    null,
    "Así A es simétrica, pero la base no es ortonormal: hay que mirar GA.",
    "Has dividido entre 2 en lugar de multiplicar: el 2 de G multiplica a la segunda fila de A.",
    "Entonces GA tiene un 0 y un 2 fuera de la diagonal.",
  ],
  "a6-propios-vf": [
    "Hace falta que T sea simétrico: hay operadores con (1, 0) y (1, 1) como vectores propios de valores distintos.",
    "En una matriz diagonal, los vectores de la base usual son propios y ortogonales.",
    "La norma no influye: el doble de un vector propio también es propio.",
    null,
  ],
  "a6-espectral-vf": [
    "La matriz diagonal con −1 y 2 es simétrica y tiene un valor negativo.",
    "La identidad es simétrica y todos sus valores propios son 1.",
    null,
    "Al multiplicar una columna de P por 2, sigue diagonalizando y ya no es ortogonal.",
  ],
  "a6-segundo-propio": [
    "Su producto con (1, 2) es 4, y tiene que ser 0.",
    null,
    "Es múltiplo de (1, 2), así que está en S(3).",
    "Su producto con (1, 2) es −3, y tiene que ser 0.",
  ],
};
