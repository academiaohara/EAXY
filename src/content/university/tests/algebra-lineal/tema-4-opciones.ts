import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 4 (aplicaciones lineales), en el orden de `options`. */
export const OPCIONES_TEMA_4: Record<string, OptionWhy> = {
  "a4-es-lineal": [
    "El 1 suelto hace que el vector nulo vaya a (1, 0), y una lineal lleva el 0 al 0.",
    "El producto xy no respeta los múltiplos: con el doble del vector, xy se multiplica por 4.",
    null,
    "El cuadrado no respeta las sumas: (1 + 1) al cuadrado es 4, y 1 + 1 es 2.",
  ],
  "a4-cero-vf": [
    "Es necesario, pero no basta: T(x, y) = (x², y) lleva el 0 al 0 y no es lineal.",
    null,
    "Con matrices 2 por 2, el determinante del doble de A es 4 veces el de A, no 2 veces.",
    "La traslación lleva el 0 a w, que no es nulo, así que no es lineal.",
  ],
  "a4-imagen-combinacion": [
    null,
    "Has sumado 2T(v) en vez de restarlo: el coeficiente de v es −2.",
    "Esa es solo 3T(u); falta restar 2T(v) = (0, −2), que suma 2 a la segunda componente.",
    "Esa es T(u) + T(v); los coeficientes son 3 y −2.",
  ],
  "a4-ligado-vf": [
    "La proyección sobre el eje x lleva los libres (1, 0) y (0, 1) a (1, 0) y (0, 0), que son ligados.",
    null,
    "Solo si esos dos vectores son base: con dos vectores alineados no se sabe qué pasa fuera de su recta.",
    "Si fueran ligados, sus imágenes también lo serían, y son libres.",
  ],
  "a4-desde-datos": [
    "Esa es T(1, 1) + T(1, −1), que es la imagen de (2, 0): hay que dividir entre 2.",
    "Ese vector no sale de los datos: e₁ es la semisuma de (1, 1) y (1, −1).",
    "Esa es la imagen de (1, 1), no la de e₁.",
    null,
  ],
  "a4-tamano": [
    "Está al revés: las filas son las coordenadas de llegada, que son 5.",
    null,
    "Solo es cuadrada si salida y llegada tienen la misma dimensión, y aquí son 3 y 5.",
    "Una matriz 3 por 3 sería de un endomorfismo de dimensión 3; T llega a dimensión 5.",
  ],
  "a4-matriz": [
    null,
    "Es la traspuesta: tiene las imágenes en filas, y van en columnas.",
    "Esa matriz da otra aplicación: su primera componente sería x − y, no x − z.",
    "Es 2 por 2, y T sale de un espacio de dimensión 3: necesita tres columnas.",
  ],
  "a4-cambio-base": [
    "P y Q cambian los papeles: P actúa sobre las coordenadas de salida, a la derecha de A.",
    "Las inversas están cambiadas: lo que hay que deshacer es el cambio de llegada, con la inversa de Q.",
    null,
    "P y Q cambian los papeles: Q es la de la llegada y tiene que ir invertida a la izquierda.",
  ],
  "a4-semejantes-vf": [
    "I y 2I son equivalentes, porque tienen el mismo rango, pero sus determinantes son 1 y 4.",
    "Es al revés: T actúa primero, así que su matriz va a la derecha.",
    "I y 2I tienen rango 2 y no son semejantes: cualquier semejante de I es la propia I.",
    null,
  ],
  "a4-composicion": [
    "Esa es la matriz de T sola; falta aplicar S, que intercambia las filas.",
    null,
    "Su primera fila no es nula, y la primera componente de S(T(v)) siempre es 0.",
    "Esa es la traspuesta del resultado: las imágenes van en columnas.",
  ],
  "a4-nucleo": [
    "T(1, 1, 1) = (2, 0), que no es nulo.",
    "T(1, −1, 0) = (0, −1), que no es nulo; además el núcleo tiene dimensión 3 − 2 = 1.",
    null,
    "El rango es 2 y hay tres incógnitas: el núcleo tiene dimensión 1, no 0.",
  ],
  "a4-dim-imagen": [
    null,
    "Las dos filas son proporcionales: el rango no llega a 2.",
    "La matriz tiene 2 filas, así que su rango no puede pasar de 2.",
    "Solo la matriz nula tiene rango 0, y esta tiene entradas no nulas.",
  ],
  "a4-dim-nucleo": [
    "Un núcleo nulo daría imagen de dimensión 5, y en un espacio de dimensión 3 no cabe.",
    "Esa es la dimensión de la imagen; el núcleo es lo que falta hasta 5.",
    null,
    "Núcleo de dimensión 5 sería la aplicación nula, cuya imagen es el 0: no sería suprayectiva.",
  ],
  "a4-inyectiva-vf": [
    "La imagen tiene como mucho dimensión 2, así que el núcleo tiene al menos dimensión 1.",
    "La imagen tiene como mucho dimensión 2 y no puede ser un espacio de dimensión 3.",
    null,
    "T(x, y) = (x, y, 0) tiene núcleo nulo y su imagen es solo un plano.",
  ],
  "a4-antiimagen": [
    "Esa recta es la antiimagen de (1, 2), pero (1, 3) no es de la forma (a, 2a).",
    "T(1, 0) = (1, 2), no (1, 3).",
    "En esa recta T vale (3, 6), no (1, 3).",
    null,
  ],
  "a4-antiimagen-vf": [
    "No contiene al vector nulo, que va al 0 y no a ese vector.",
    null,
    "Si el núcleo no es nulo, cada solución más un vector del núcleo es otra solución.",
    "Es un vector particular más el núcleo; solo coincide con el núcleo cuando w es el nulo.",
  ],
};
