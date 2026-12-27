import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 2 (Python I), en el orden de `options`. */
export const OPCIONES_TEMA_2: Record<string, OptionWhy> = {
  "i2-division": ["El valor es correcto, pero el tipo no: con / el resultado es float.", null, "Suma antes de dividir, como si pusiera 8 / (4 + 1).", "Se pueden sumar un float y un int."],
  "i2-prioridad": ["Solo resta el resto, 2, y olvida multiplicarlo por 3.", "Resta antes de multiplicar, y la resta va al final.", null, "Es lo que se resta, no el resultado."],
  "i2-repetir": [null, "Sería así con el número 5. Aquí s es texto.", "No multiplica y convierte: repite el texto.", "Una cadena se puede multiplicar por un entero."],
  "i2-convertir": ["Parte de un float y corta los decimales: da 7.", "Un texto con un entero se lee bien como float: da 7.0.", "Cualquier número se puede pasar a texto.", null],
  "i2-mezcla": ["No se suma una cadena con un int.", "Una cadena solo se repite un número entero de veces; 3.0 es float.", null, "Una cadena no se puede dividir."],
  "i2-elif": ["Con dos if saldrían las dos; con elif solo se entra en una rama.", "La condición se cumple, pero la primera va antes.", "Solo se llega al else si fallan todas las anteriores.", null],
  "i2-dos-if": ["Olvida el segundo if, que también se comprueba.", null, "Suma 10 al 4 inicial, sin restar antes 2.", "La primera condición se cumple, así que x cambia."],
  "i2-while-vueltas": ["Con x = 8 todavía se da una vuelta más.", "Cuenta también el valor inicial, 20.", null, "En cada vuelta x baja, así que acaba siendo menor que 5."],
  "i2-while-infinito": [null, "Saldría así si la última línea estuviera sangrada.", "El 4 no cumple la condición, y además i no cambia.", "El print está dentro del bucle, que se repite."],
  "i2-range": ["El 12 es el fin, y el fin no entra.", null, "Empieza en el inicio, 3, no en 0.", "Avanza de 1 en 1, y el paso es 3."],
  "i2-range-atras": ["Se queda en el 2: el fin, 1, no entra.", "Sin paso se suma 1, y 5 ya es mayor que 0: no da ninguna vuelta.", "Empieza en 1 y va hacia atrás, en contra del fin: no da ninguna vuelta.", null],
  "i2-for-while": ["Con i = 20 es falsa desde el principio.", "Incluye el 5, y el fin de range no entra.", null, "Aquí funciona porque i llega justo a 5, pero con otro fin podría saltárselo y no terminar."],
  "i2-anidados": [null, "Suma las vueltas de los dos bucles; hay que multiplicarlas.", "Cuenta cinco vueltas de j, pero de 1 a 4 son cuatro.", "Cuenta solo dos vueltas de i; de 0 a 2 son tres."],
  "i2-patron": ["Es la fila con la condición al revés, i <= j.", null, "Solo marca donde son iguales; falta donde i es mayor.", "Falta la columna 1: con >= también vale el igual."],
  "i2-input": ["Habría que convertir antes con int.", "Habría que convertir antes con float.", "Dos cadenas sí se pueden sumar: se unen.", null],
  "i2-centinela": [null, "El 2 no es mayor que 4, así que no se cuenta.", "Suma los valores 5 y 7, pero c añade 1 cada vez.", "Es la suma de todos los números."],
};
