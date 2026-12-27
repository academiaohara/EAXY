import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 5 lecciones del Tema 7 de Fundamentos de Informática, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const G01_DOUBTS: Pages = [
  [
    d("por-que-no-numeros", "¿Por qué no escribir =3*4?", "Porque si cambia el precio tendrías que buscar y corregir la fórmula.", "Con nombres de celda, el dato se cambia en un solo sitio."),
    d("sin-igual", "¿Y si olvido el signo =?", "La hoja lo toma como un texto y no calcula nada.", "Verías escrito B2*C2 en la celda."),
  ],
  [d("copiar-pegar", "¿Es igual copiar y pegar?", "Sí: las referencias se mueven igual que al arrastrar.", "Lo que cuenta es cuántas filas y columnas hay entre las dos celdas.")],
  [
    d("f4", "¿Hay que escribir los dólares a mano?", "No hace falta: con el cursor sobre la referencia, la tecla F4 los va poniendo.", "En algunos portátiles es Fn y F4 a la vez."),
    d("dolar-dinero", "¿El dólar tiene que ver con el dinero?", "Nada. Es solo el signo que se eligió para fijar.", "El formato de moneda se pone aparte, en la celda."),
  ],
  [d("fila-o-todo", "¿Pongo B$6 o $B$6?", "Si solo copias hacia abajo, las dos valen, porque la letra no cambia.", "Ante la duda, $B$6: la celda es siempre la misma.")],
  [d("d2-bien", "¿Por qué D2 sale bien desde el principio?", "Porque ahí la fórmula está donde se escribió, y nada se ha movido.", "Los fallos aparecen en las copias. Por eso hay que mirar la última.")],
];

export const G02_DOUBTS: Pages = [
  [d("con-mas", "¿Puedo usar =B2+B3+B4+B5?", "Da lo mismo, pero con muchas filas es largo y es fácil saltarse una.", "Con dos o tres celdas sueltas, sumar con + está bien.")],
  [
    d("cien", "¿Dónde está el por cien?", "Lo pone el formato: 0,1714 se ve como 17,14 %.", "La celda sigue valiendo 0,1714."),
    d("div0", "¿Qué es #¡DIV/0!?", "Que se ha dividido entre cero o entre una celda vacía.", "Al copiar, suele ser que el total no estaba fijado."),
  ],
  [d("enteros", "¿Y un número de alumnos?", "Es un entero: se deja sin decimales.", "Los dos decimales son para lo que los tiene, como un porcentaje.")],
  [d("subtotal-o-filas", "¿Sumo los subtotales o las filas?", "Lo que sea más corto, pero solo una de las dos cosas.", "Con tres apartados, tres subtotales.")],
  [d("mayusculas", "¿Qué filas son subtotales?", "Las escritas en mayúsculas: cada una suma los grados que tiene debajo.", "Derecho no tiene grados debajo: su fila es el dato.")],
];

export const G03_DOUBTS: Pages = [
  [
    d("comillas-num", "¿Pongo comillas en los números?", "No. Con comillas, 5 sería un texto y no se podría sumar bien.", "Comillas solo para los textos."),
    d("anidar", "¿Y si hay más de dos casos?", "Se mete otro SI en el sitio del «si no».", "Hay un ejercicio con tres casos."),
  ],
  [d("dividir", "¿Puedo dividir en vez de multiplicar?", "Sí: B2/C2>=2 dice lo mismo. Pero si C2 es 0, da un error.", "Con 2*C2 no hay ese problema.")],
  [
    d("fila-titulo", "¿Por qué sin el título?", "El enunciado pide solo las celdas calculadas.", "Aquí el título no se colorearía, pero en otra regla sí podría pasar."),
    d("texto-contiene", "¿Vale «Texto que contiene…»?", "También sirve. Con «Es igual a…» la celda tiene que contener justo ese texto.", "Las dos están en Reglas para resaltar celdas."),
  ],
  [d("acento", "¿Importa la tilde de SÍ?", "Sí: SI y SÍ son textos distintos. Escribe siempre el mismo.", "Las mayúsculas, en cambio, no importan.")],
  [d("al-reves", "¿Se puede preguntar al revés?", "Sí: 2*C2<=B2 es la misma condición.", "Lo que cuenta es el resultado de cada fila.")],
];

export const G04_DOUBTS: Pages = [
  [d("sumar-si", "¿Y si quiero sumar en vez de contar?", "Existe SUMAR.SI, que suma las celdas que cumplen el criterio.", "En esta prueba solo se pide contar.")],
  [
    d("borrar-nombre", "¿Cómo corrijo un nombre?", "En la pestaña Fórmulas, con el Administrador de nombres.", "Ahí se cambia el rango o se borra."),
    d("espacios", "¿Puede llevar espacios?", "No. Por eso se escribe GradosCIT, todo junto.", "Tampoco puede parecer una celda, como A1."),
  ],
  [
    d("empate", "¿Y si hay empate?", "Si el mínimo se repite, el segundo más pequeño es otra vez el mínimo.", "Entonces se ven los dos empatados."),
    d("cero", "¿Por qué no poner 0?", "Porque se vería un 0, y se pide que no se vea nada.", "Dos comillas juntas son un texto vacío."),
  ],
  [d("con-o", "¿Se puede hacer con MIN?", "Sí: O(B3=MIN(GradosCIT);B3=K.ESIMO.MENOR(GradosCIT;2)).", "Comparar con <= es más corto.")],
  [d("nombre-fijo", "¿GradosCIT no se mueve al copiar?", "No: un nombre señala siempre las mismas celdas.", "Con el rango escrito a mano harían falta los dólares.")],
];

export const G05_DOUBTS: Pages = [
  [d("total-fuera", "¿Por qué se deja fuera el total?", "Porque es mucho mayor y haría pequeñas las demás columnas.", "Además, el enunciado solo compara hombres y mujeres.")],
  [d("maximo-corta", "¿Y si el máximo es muy pequeño?", "Las columnas que lo pasan se cortan y el gráfico engaña.", "El máximo tiene que ser mayor que el dato más grande.")],
  [d("apilada", "¿Qué es «apilada»?", "Pone una serie encima de otra, en una sola columna.", "Para comparar dos series, mejor agrupada.")],
  [d("despues", "¿Puedo cambiar el rango después?", "Sí: con el botón derecho sobre el gráfico, Seleccionar datos.", "No hace falta borrarlo.")],
  [d("serie1", "¿De dónde sale «Serie1»?", "El programa inventa un nombre cuando no tiene el título de la columna.", "Está en la fila 1: márcala.")],
];
