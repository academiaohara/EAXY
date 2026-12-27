import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 2 (sistemas y matrices), en el orden de `options`. */
export const OPCIONES_TEMA_2: Record<string, OptionWhy> = {
  "a2-tamano": [
    null,
    "Ese sería el tamaño de BA: las filas de B y las columnas de A.",
    "Es el tamaño de A. El resultado toma las filas de A y las columnas de B.",
    "Sí se puede: las 3 columnas de A coinciden con las 3 filas de B.",
  ],
  "a2-traspuesta": [
    "El producto de matrices no es conmutativo: con dos matrices 2 por 2 cualesquiera suele salir distinto.",
    "Al desarrollar sale AB + BA, que solo es 2AB si las matrices conmutan.",
    "El orden se invierte al trasponer; además, con matrices no cuadradas ni siquiera se podría multiplicar así.",
    null,
  ],
  "a2-det2": [
    "Sale de restar 2 en lugar de sumarlo: el producto de la otra diagonal es −2.",
    null,
    "Es el valor con el signo cambiado: se ha hecho bc − ad.",
    "Es solo el producto de la diagonal principal; falta restar el de la otra.",
  ],
  "a2-sarrus": [
    "Sale de restar el 12 en lugar de sumarlo: el producto 2·3·2 va con signo más.",
    "Es solo el producto de la diagonal principal; faltan los dos triángulos.",
    null,
    "No sale de ninguna combinación correcta de los seis productos.",
  ],
  "a2-det-ka": [
    "Sería multiplicar por 3 una sola fila; 3A multiplica las tres.",
    "Es multiplicar por 3 dos veces; la matriz tiene tres filas.",
    "Es elevar el determinante al cubo; lo que va al cubo es el 3.",
    null,
  ],
  "a2-det-inversa": [
    null,
    "La inversa no cambia el signo del determinante: lo invierte.",
    "Sería cierto para la traspuesta, no para la inversa.",
    "Es dividir entre 4 dos veces; basta con una.",
  ],
  "a2-adjunto": [
    "Es el menor, sin el signo: en la posición (1; 2) el adjunto lleva un menos delante.",
    null,
    "Es el menor de la posición (2; 1), no el de la (1; 2).",
    "Sale de sumar los productos del menor en lugar de restarlos.",
  ],
  "a2-rango": [
    "La tercera fila no es proporcional a la primera, así que aporta un pivote más.",
    "La segunda fila es el doble de la primera: no aporta rango.",
    null,
    "Solo la matriz nula tiene rango 0.",
  ],
  "a2-operacion": [
    "Intercambiar dos filas se deshace intercambiándolas otra vez: el rango no cambia.",
    "Se deshace restando 5 veces esa fila: el rango no cambia.",
    "Se deshace multiplicando por −1/3: el rango no cambia.",
    null,
  ],
  "a2-rouche": [
    "Para ser compatible, los dos rangos tienen que coincidir, y aquí no coinciden.",
    "Sería compatible indeterminado si los dos rangos fueran 2.",
    null,
    "Haría falta rango 1 en las dos matrices, y la ampliada tiene rango 3.",
  ],
  "a2-parametros": [
    "Para solución única el rango tendría que ser 4, igual que el número de incógnitas.",
    null,
    "Los dos rangos coinciden, así que tiene solución.",
    "Los parámetros son 4 − 2 = 2, no 1.",
  ],
  "a2-vf-cuadrado": [
    null,
    "Al revés: si es compatible determinado, el rango es n y el determinante no es 0.",
    "Un homogéneo compatible determinado solo tiene la nula, y eso pasa justo cuando el determinante no es 0.",
    "Con determinante 0 también puede ser compatible indeterminado: hay que mirar la ampliada.",
  ],
  "a2-incompatible": [
    "Si a no es 4, el determinante no es 0 y el sistema es compatible determinado.",
    "Con b = 6 la segunda ecuación es el doble de la primera: compatible indeterminado.",
    null,
    "Con a = 4 y b = 3, por ejemplo, las dos rectas son paralelas y distintas.",
  ],
  "a2-homogeneo": [
    "Un homogéneo puede tener infinitas soluciones: pasa cuando el rango es menor que el número de incógnitas.",
    "Si el determinante no es 0, el sistema es determinado y solo está la solución nula.",
    null,
    "Es justo al revés: con esos valores el determinante no es 0 y solo está la nula.",
  ],
  "a2-inversa": [
    "Es la traspuesta, no la inversa: al multiplicar por A no da la identidad.",
    "Es la propia matriz; A por A no da la identidad.",
    "Se han cambiado de signo los de la diagonal en lugar de los otros dos.",
    null,
  ],
  "a2-sin-inversa": [
    "Su determinante es 4 − 6 = −2, que no es 0: tiene inversa.",
    null,
    "Su determinante es −1: tiene inversa, que es ella misma.",
    "Su determinante es 6: su inversa tiene en la diagonal 1/2 y 1/3.",
  ],
};
