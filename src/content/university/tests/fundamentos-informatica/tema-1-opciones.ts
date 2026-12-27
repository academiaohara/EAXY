import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 1 (información y lógica), en el orden de `options`. */
export const OPCIONES_TEMA_1: Record<string, OptionWhy> = {
  "i1-bin-dec": ["Es la mitad: sale si se empieza por el peso 32 en lugar de 64 y se pierde el último 0.", null, "Suma el peso 32 en lugar del 16. El tercer bit por la izquierda es el que está a 1.", "Es el doble: el bit de la derecha pesa 1, no 2."],
  "i1-dec-bin": [null, "Son los restos leídos en el orden en que salen; hay que leerlos al revés.", "Vale 78: el bit de las unidades tiene que ser 1, porque 77 es impar.", "Vale 85: 64 + 16 + 4 + 1."],
  "i1-rango": ["Es el mayor con 9 bits, o con 10 bits si uno es el del signo.", "Es el número de combinaciones; al empezar en 0, el mayor es uno menos.", "Es 10 al cuadrado. Los bits van con potencias de 2.", null],
  "i1-hex-bin": ["Al 5 le falta su 0 de delante: 101 en lugar de 0101. Quedan siete bits.", "Tiene los grupos cambiados de orden: es 5A.", null, "El primer grupo es 1011, que es la B."],
  "i1-hex-dec": [null, "Pega el 2 y el 15, pero cada cifra hay que multiplicarla por su peso.", "Suma 2 + 15 sin multiplicar el 2 por 16.", "Es 2 por 15; los pesos son 16 y 1."],
  "i1-grupos": ["Agrupa desde la izquierda: 1111 y 010.", null, "Escribe 10 como dos cifras; en hexadecimal es una sola, la A.", "Añade el 0 a la derecha, y eso multiplica el número por 2."],
  "i1-c2-leer": ["Es su valor sin signo; en complemento a 2 el primer bit resta 128.", "Usa el primer bit solo como signo y lee los demás como un positivo.", null, "Invierte los bits pero olvida sumar 1."],
  "i1-c2-rango": ["Falta el −128, que se escribe 10000000.", "Serían 257 números y con 8 bits solo hay 256.", "Es el rango sin signo.", null],
  "i1-c2-escribir": ["Es 12 con el primer bit cambiado: vale −128 + 12 = −116.", null, "Falta sumar 1: tal como está vale −13.", "Vale −4: es el resultado de no completar bien los ceros antes de invertir."],
  "i1-prioridad": ["El or no va antes que el and si no hay paréntesis.", "El not solo afecta a lo que tiene justo detrás, la r.", null, "El not niega solo r, no el paréntesis q and r."],
  "i1-tabla": [null, "Son las filas con p verdadera, pero en una de ellas q y r son falsas.", "Es el número de filas en las que q or r es verdadera, sin mirar p.", "Es el número de filas de p or q or r."],
  "i1-morgan": ["El igual está cambiado de sitio: el 2 tiene que cumplir la negación y el 9 no.", "Falta cambiar el and. Ningún número es a la vez menor que 2 y mayor que 9.", "El 9 cumple la condición original, así que no puede cumplir la negación.", null],
  "i1-contradiccion": ["Es justo lo contrario: siempre verdadera, una tautología.", null, "Es verdadera para x = 5.", "Es verdadera para x = 6."],
  "i1-ni-ni": [null, "Con x = 1 e y = −1 sería verdadera, y la y es negativa.", "Solo excluye que lo sean los dos a la vez; uno sí podría serlo.", "Deja fuera el 0, que no es negativo."],
  "i1-impar-multiplo": ["Es para pares que no son múltiplos de 3.", "La barra divide y da el cociente. Para el resto se usa %.", null, "Con or basta una de las dos: el 6 la cumpliría, y es par."],
};
