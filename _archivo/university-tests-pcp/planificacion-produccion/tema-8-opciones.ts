import type { OptionWhy } from "../types";
import { reorder } from "./tema-7";
import { TEMA_8_RAW, TEMA_8_TARGET } from "./tema-8";

/**
 * «¿por qué no?» de las opciones que no valen del test del tema 8 (Excel y bases de datos), escritos en el orden
 * original de `options` (la correcta, con null) y recolocados igual que las opciones.
 */
const WHY: Record<string, OptionWhy> = {
  "p8-mixta": [
    null,
    "Está al revés: las horas cambiarían de columna y no de fila, y la tarifa al contrario.",
    "Con todo fijo, todas las celdas darían las horas de la primera fila por la primera tarifa.",
    "Sin dólares, la fórmula copiada apunta a celdas de la propia tabla de resultados.",
  ],
  "p8-relativa": [
    null,
    "Eso sería con la referencia absoluta; aquí no lleva dólares.",
    "La fila se ha movido, pero también se ha movido una columna.",
    "La columna se ha movido, pero también se han movido dos filas.",
  ],
  "p8-nombre": [
    null,
    "Un nombre no se mueve al arrastrar: es como una referencia absoluta.",
    "No se mueve en ninguna dirección, ni en filas ni en columnas.",
    "Funciona igual en cualquier celda del libro.",
  ],
  "p8-exacta": [
    null,
    "Eso es con 1: la búsqueda aproximada.",
    "La columna que se devuelve la dice el tercer argumento.",
    "Siempre recorre la tabla de arriba abajo.",
  ],
  "p8-tramo": [
    null,
    "Ese es el tramo que empieza en 1000; 2000 ya entra en el siguiente.",
    "Ese es el tramo que empieza en 500.",
    "Ese es el primer tramo, para compras de menos de 500 €.",
  ],
  "p8-indice": [
    null,
    "Las dos necesitan un rango donde buscar.",
    "BUSCARV también puede buscar en otro libro.",
    "Cada una devuelve un solo dato.",
  ],
  "p8-sierror": [
    null,
    "El segundo argumento es un texto vacío, no un cero.",
    "Ese error es justo el que tapa SI.ERROR.",
    "Con búsqueda exacta no hay valor más cercano.",
  ],
  "p8-resto": [
    null,
    "Ese es el cociente entero, no el resto.",
    "Eso es 23 menos el resto.",
    "Ese es el cociente sin redondear.",
  ],
  "p8-extrae": [
    null,
    "EXTRAE no devuelve fechas: saca caracteres de un texto.",
    "No da error: devuelve el carácter, pero como texto.",
    "Devuelve solo los caracteres que se le piden.",
  ],
  "p8-limites": [
    null,
    "Esos son los límites superiores; la tabla lleva los inferiores.",
    "Esas son las probabilidades de cada demanda, sin acumular.",
    "Se ha acumulado desde la segunda demanda y no desde la primera.",
  ],
  "p8-replicas": [
    null,
    "Con el doble de réplicas el ancho solo baja a 0,71 veces.",
    "Con 200 el intervalo sería más estrecho de lo pedido.",
    "Con 75 el ancho baja a 0,58 veces, no a la mitad.",
  ],
  "p8-inferior": [
    null,
    "Eso pasaría con los límites superiores, y no es lo que hace.",
    "No mide distancias: se para en el último que no pasa.",
    "Eso es la búsqueda exacta, con 0 al final.",
  ],
  "p8-ajena": [
    null,
    "Esa es la clave primaria.",
    "Eso también es la clave primaria; la ajena sí se repite.",
    "Un campo calculado no relaciona tablas.",
  ],
  "p8-segunda": [
    null,
    "Cada campo tiene un solo valor: la primera se cumple.",
    "Antes que la tercera falla la segunda, por depender de parte de la clave.",
    "El nombre del producto depende solo de una parte de la clave.",
  ],
  "p8-tercera": [
    null,
    "El nombre del empleado sí depende del DNI.",
    "La clave ya es el DNI; ampliarla no quita la dependencia.",
    "Juntar campos rompería la primera forma normal.",
  ],
  "p8-donde": [
    null,
    "Eso es «Agrupar por».",
    "Eso es «Suma».",
    "Eso se hace en la fila Orden.",
  ],
  "p8-comodin": [
    null,
    'Eso sería Como "u*", sin el signo de interrogación.',
    'Eso sería Como "*u".',
    'Eso sería Como "*u*".',
  ],
};

/** «¿por qué no?» de cada pregunta, en el orden en que se muestran las opciones. */
export const OPCIONES_TEMA_8: Record<string, OptionWhy> = Object.fromEntries(
  TEMA_8_RAW.map((q, i) => [
    q.id,
    reorder(WHY[q.id]!, q.answer, TEMA_8_TARGET[i]!),
  ]),
);
