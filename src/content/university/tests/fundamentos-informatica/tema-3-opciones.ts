import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 3 (Python II), en el orden de `options`. */
export const OPCIONES_TEMA_3: Record<string, OptionWhy> = {
  "i3-return": ["El print va detrás del return y no se ejecuta.", null, "Es el dato, no lo que devuelve la función.", "Después de return no se hace nada más."],
  "i3-none": ["Sería así si la función devolviera el doble.", "El 8 se escribe en la pantalla, pero no llega al programa.", "La llamada no vale 0: vale None, que no es un número.", null],
  "i3-ultimo": ["Es el último elemento, contando desde el final.", "Es el primer elemento.", null, "Es el último: con 6 elementos, la posición 5 existe."],
  "i3-append": [null, "Falta el elemento que añade append.", "Es la posición 0 la que toma el valor de la 2, no al revés.", "Copia la posición 1, y se pide la 2, que es la tercera."],
  "i3-suma-posiciones": ["Es la suma de las posiciones 0, 1 y 2.", null, "Es solo el último valor: s acumula los tres.", "El 0 es el valor inicial, antes del bucle."],
  "i3-return-for": ["Saldría así con el return fuera del for.", "El primer elemento ya es un 7, y se cuenta.", "Es la longitud de la lista, no las veces que sale el 7.", null],
  "i3-cambia-lista": [null, "La función trabaja con la misma lista, así que el cambio se ve.", "El cambio de n se queda dentro de la función.", "Es justo al revés: cambia la lista y no el número."],
  "i3-aux": ["Es lo que se quería, pero falta guardar el 5 antes de pisarlo.", "El que se pierde es el 5, no el 8.", null, "La primera línea ya cambia la lista."],
  "i3-lower": ["Haría falta guardar el resultado: s = s.upper().", null, "Nada pasa la cadena a minúsculas.", "La línea es correcta; solo que su resultado se pierde."],
  "i3-invertir": ["Saldría así con t + x.", "Se conserva lo anterior: t también está en la suma.", "Es lo que hay tras la primera vuelta.", null],
  "i3-matriz-indices": ["Es m[0][1]: los índices están cambiados.", "Es m[0][0]: la fila 1 es la segunda.", null, "Es m[1][1]: la columna 0 es la primera."],
  "i3-matriz-len": [null, "Es el número de columnas: len(m[0]).", "Es el número total de datos.", "Suma filas y columnas, y len solo cuenta filas."],
  "i3-fichero-texto": ["Haría falta convertir cada línea con int.", "Solo se unen textos entre sí, y s empieza siendo un número.", null, "No llega al print: se para antes."],
  "i3-split": ["También corta por el espacio, y solo se pide la coma.", "Además de cortar de más, split no convierte en números.", "Es lo que da split() sin separador.", null],
  "i3-modo": [null, "Borra las 10 líneas al abrir.", "Sin segundo dato se abre solo para leer.", "Con «r» se puede leer, pero no escribir."],
  "i3-llamar": ["Le pasa la lista completa, que tiene listas dentro.", null, "Con comillas es un texto, no la variable.", "Está al revés: la función va fuera y el dato, entre paréntesis."],
};
