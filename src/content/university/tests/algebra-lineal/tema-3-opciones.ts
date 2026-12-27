import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 3 (espacios vectoriales), en el orden de `options`. */
export const OPCIONES_TEMA_3: Record<string, OptionWhy> = {
  "a3-subespacio-vf": [
    "El vector nulo da 0 = 2: no está en el conjunto, así que no es subespacio.",
    null,
    "(1, 1) cumple y = x², pero el doble, (2, 2), no: 2 no es 4.",
    "(1, 0) y (0, 1) cumplen xy = 0, pero su suma (1, 1) da 1.",
  ],
  "a3-dim-polinomios": [
    "Es el grado, pero falta contar el término independiente: la base 1, x, x², x³ tiene cuatro.",
    "No sale de ninguna cuenta: la base canónica tiene cuatro polinomios.",
    null,
    "Eso pasa con todos los polinomios juntos; con el grado limitado a 3 hay solo cuatro coeficientes.",
  ],
  "a3-combinacion": [
    null,
    "Con a = 3 la tercera componente debería ser 1 + 3 = 4, y es 3.",
    "Con a = 0 la tercera componente debería ser 1, y es 3.",
    "Sí hay un valor: la condición 1 + a = 3 tiene solución.",
  ],
  "a3-generador-vf": [
    "Una base es un sistema generador y tiene justo tantos vectores como la dimensión.",
    "Si los tres están en la misma recta, solo generan esa recta.",
    null,
    "Dos vectores generan como mucho un plano; el espacio de tres componentes tiene dimensión 3.",
  ],
  "a3-ligado-vf": [
    null,
    "Contraejemplo: si los dos primeros son iguales, el sistema es ligado y ellos dos también.",
    "Contraejemplo: (1, 0, 0, 0), (0, 1, 0, 0) y (1, 1, 0, 0): el tercero no es múltiplo de ninguno, pero es su suma.",
    "Con el nulo hay una combinación nula con coeficiente 1: el sistema es siempre ligado.",
  ],
  "a3-param-k": [
    "Con k = 1 el determinante vale −2, que no es 0: son libres.",
    null,
    "Con k = 0 el determinante vale −1: son libres.",
    "El determinante −1 − k se anula en k = −1.",
  ],
  "a3-polinomios-vf": [
    "Los tres polinomios son libres: en un subespacio de dimensión 2 no caben tres libres.",
    "Ni siquiera caben dos de ellos: no son proporcionales.",
    "Podría ser, pero no se asegura: también vale el subespacio que generan, de dimensión 3.",
    null,
  ],
  "a3-r4-vf": [
    null,
    "Estar en un espacio de dimensión 4 no limita a 2 la dimensión de V; lo que cuenta es cuántos son libres.",
    "Ninguno es combinación de los otros: al escalonar quedan tres filas no nulas.",
    "Tres vectores libres generan un subespacio de dimensión 3: V puede ser ese y no todo el espacio.",
  ],
  "a3-coordenadas": [
    "Son las coordenadas en la base canónica, no en B.",
    "Con (1, 2) en B sale (1, 1) más dos veces (−1, 1), que es (−1, 3).",
    null,
    "Con (−1, 2) en B sale (−3, 1): el signo de la primera está cambiado.",
  ],
  "a3-cambio": [
    "Eso son las columnas de la matriz que va al revés, de la canónica a B: la inversa de P.",
    null,
    "Las coordenadas cambian con el vector; las columnas de P son fijas.",
    "En filas daría la traspuesta, y P por las coordenadas ya no haría la combinación de los vectores de B.",
  ],
  "a3-cambio-polinomio": [
    "Son las coordenadas en la base canónica 1, x, x², no en B.",
    "Con (1, 1, 3) en B el coeficiente de x² saldría 3, y es 1.",
    "Con (2, 1, 1) en B el término independiente saldría 4, y es 3.",
    null,
  ],
  "a3-implicitas-n": [
    "2 es la dimensión del subespacio: las implícitas son lo que le falta hasta 5.",
    "Con cinco ecuaciones independientes solo quedaría el vector nulo.",
    null,
    "Es la suma 5 + 2; hay que restar.",
  ],
  "a3-implicita": [
    null,
    "(1, 0, 1) no la cumple: 1 + 0 + 1 = 2.",
    "(0, 1, 1) no la cumple: 0 − 1 no es 0.",
    "No es homogénea: el vector nulo no la cumple, y U es un subespacio.",
  ],
  "a3-grassmann": [
    "Con intersección nula la suma tendría dimensión 6, imposible en un espacio de dimensión 4.",
    "Con intersección de dimensión 1, la suma tendría dimensión 5.",
    "Entonces U y W serían el mismo y la suma tendría dimensión 3, no 4.",
    null,
  ],
  "a3-directa-vf": [
    "Dos rectas de un espacio de dimensión 3 que se cortan solo en el 0 suman un plano, no todo el espacio.",
    "Por Grassmann su intersección tiene dimensión al menos 2 + 2 − 3 = 1: nunca es solo el 0.",
    null,
    "Dos rectas distintas del plano: un vector de cada una suma uno que no está en ninguna.",
  ],
  "a3-interseccion": [
    "Una dimensión sería con tres ecuaciones independientes; aquí hay dos.",
    null,
    "Eso es cada uno de los dos por separado; la intersección cumple las dos ecuaciones.",
    "Las dos ecuaciones no bastan para dejar solo el vector nulo: (1, 1, 0, 0) está en los dos.",
  ],
};
