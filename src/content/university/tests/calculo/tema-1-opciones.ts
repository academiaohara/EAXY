import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 1 (funciones de una variable), en el orden de `options`. */
export const OPCIONES_TEMA_1: Record<string, OptionWhy> = {
  "c1-valor-absoluto": [
    "La desigualdad es estricta: en 1 y en 5 la distancia al 3 es justo 2, que no es menor que 2.",
    "Ese sería |x| < 5. Aquí el centro es 3, no 0.",
    null,
    "Solo es la mitad izquierda del entorno: el 4, por ejemplo, también está a menos de 2 del 3.",
  ],
  "c1-acumulacion": [
    "Ningún entorno de 0 cabe dentro de A: entre dos puntos de A hay números que no son de A.",
    "Cerca de 1 no hay otros puntos de A: el más próximo es 1/2. Es un punto aislado.",
    null,
    "No contiene su punto de acumulación 0, así que no es cerrado.",
  ],
  "c1-impar": [
    "Cambiando x por −x no cambia nada: es par.",
    null,
    "Es par: al cambiar x por −x se intercambian los dos sumandos y la suma no cambia.",
    "El valor absoluto es par y x³ es impar: la suma no es ni par ni impar.",
  ],
  "c1-inyectiva": [
    "Entre 0 y 2 la parábola baja y después sube: f(1) = f(3).",
    "Contiene el vértice x = 2: a su izquierda y a su derecha repite valores, como f(1) = f(3).",
    "Contiene el vértice x = 2: f(1) = f(3) = 1.",
    null,
  ],
  "c1-arcoseno": [
    "El arcoseno solo devuelve ángulos entre −π/2 y π/2, y 3π/4 se sale.",
    null,
    "El seno de 3π/4 es positivo, así que su arcoseno es un ángulo positivo.",
    "Se sale del intervalo del arcoseno y, además, su seno es negativo.",
  ],
  "c1-hiperbolicas": [
    "Los términos en e elevado a 2x se cancelan, pero los dos 2 de los dobles productos se suman, no se van.",
    "El signo es al revés: se resta el seno hiperbólico, que es el menor de los dos al cuadrado.",
    "cosh 2x es la suma de los cuadrados, no la resta.",
    null,
  ],
  "c1-epsilon": [
    "Es al revés: el ε es la tolerancia que se pide y el δ se busca después para cumplirla.",
    null,
    "El δ se busca en función de ε y suele ser distinto: en el límite de 3x − 1 en 2, δ = ε/3.",
    "El límite no mira el valor en a; que coincida con L es la continuidad.",
  ],
  "c1-lateral": [
    "Es el límite por la derecha, donde |x| = x.",
    "El cociente vale −1 en todos los puntos a la izquierda de 0, no se acerca a 0.",
    "Lo que no existe es el límite sin lateral, porque los dos laterales son distintos.",
    null,
  ],
  "c1-equivalente": [
    "La u de la equivalencia es lo de dentro del logaritmo, 3x², no 3x.",
    null,
    "Se pierde el 3: el logaritmo de 1 + u se parece a u entero.",
    "Eso sería el cuadrado de 3x; el 3 no está elevado.",
  ],
  "c1-bolzano": [
    "Bolzano asegura al menos una raíz; podría haber tres o cinco.",
    "Puede subir y bajar dentro del intervalo; solo sabemos los valores en los extremos.",
    "El valor 4 está fuera de [−1; 3]: nada obliga a que f lo alcance.",
    null,
  ],
  "c1-weierstrass": [
    "Es continua en un cerrado: alcanza el máximo 4, en x = 2.",
    null,
    "Es continua en un cerrado: alcanza el máximo 1, en π/2.",
    "Es continua en un cerrado: alcanza el máximo 1, en x = 0.",
  ],
  "c1-pico": [
    null,
    "En 0 la función es la recta 1 − x, derivable con derivada −1.",
    "En −1 la función es la recta 1 − x, derivable con derivada −1.",
    "En 2 la función es la recta x − 1, derivable con derivada 1.",
  ],
  "c1-arcotangente": [
    "Falta multiplicar por la derivada de 2x, que es 2.",
    "Lo de dentro se eleva entero al cuadrado: (2x)² = 4x², no 2x².",
    null,
    "Esa raíz es de la derivada del arcoseno, no de la arcotangente.",
  ],
  "c1-valor-medio": [
    "La derivada en 1 vale 2, no 3.",
    "Ahí la derivada vale 0: es el mínimo, no el punto del valor medio.",
    "Es mayor que 2: se sale del intervalo.",
    null,
  ],
  "c1-lhopital": [
    null,
    "El numerador es de orden x³, igual que el denominador: el límite no es 0.",
    "Ese es el límite de (sen x − x cos x)/x³.",
    "Ese sería el límite de (1 − cos x)/x², que no es lo que se pide.",
  ],
  "c1-taylor": [
    "El x² de la exponencial y el del coseno se cancelan, no se suman.",
    null,
    "El término de grado 2 de la exponencial es x²/2, no 0.",
    "Falta el término −x²/2 que aporta el coseno.",
  ],
  "c1-resto": [
    "Esa es la cota del resto de grado 2, con x³/6.",
    "Falta dividir entre 4! = 24.",
    "Es 0,5 al cubo: ni es el resto de grado 3 ni lleva el factorial.",
    null,
  ],
  "c1-segunda": [
    "Para un mínimo, la segunda derivada tendría que ser positiva.",
    "En una inflexión cambia la curvatura y la segunda derivada se anula; aquí vale −3.",
    null,
    "La tercera derivada solo hace falta cuando la segunda es 0.",
  ],
  "c1-rectangulo": [
    "Su área es 24, menos que la del cuadrado de lado 5.",
    "Su área es 16, bastante menos que 25.",
    null,
    "Su área es 21, menos que 25.",
  ],
  "c1-inflexion": [
    "En 0 la segunda derivada vale −12 y no cambia de signo: es un máximo relativo.",
    "Ahí se anula la primera derivada: son los mínimos.",
    "Ahí se anula la función: son los cortes con el eje.",
    null,
  ],
  "c1-oblicua": [
    "Falta el 2x que se resta al calcular n: el numerador queda 3x, no x.",
    null,
    "La pendiente es el cociente de los coeficientes de mayor grado: 2, no 1.",
    "El signo de n es positivo: 3x entre x − 1 tiende a 3.",
  ],
};
