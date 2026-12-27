import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 5 (diagonalización), en el orden de `options`. */
export const OPCIONES_TEMA_5: Record<string, OptionWhy> = {
  "a5-es-propio": [
    "A por (0, 1) da (1, 3), que no es múltiplo de (0, 1).",
    null,
    "A por (1, 2) da (4, 6), y los múltiplos de (1, 2) son de la forma (a, 2a).",
    "A por (1, −1) da (1, −3), que no es múltiplo de (1, −1).",
  ],
  "a5-suma-vf": [
    "Se suman los vectores, no los valores: con la identidad, u + v va a u + v, no a su doble.",
    "Sí lo es: los vectores propios de un mismo valor, junto con el 0, forman un subespacio.",
    "2u es propio, pero del mismo valor λ: T(2u) = 2λu = λ(2u).",
    null,
  ],
  "a5-polinomio": [
    null,
    "Esos son los de la diagonal, que solo valen si la matriz es triangular.",
    "Los signos están cambiados: la suma tiene que ser la traza, que es 7.",
    "Multiplican 10, pero suman 11, y la traza es 7.",
  ],
  "a5-singular-vf": [
    "La matriz diagonal con 0 y 1 tiene determinante 0 y ya es diagonal.",
    "Basta con que lo sea uno: la matriz diagonal con 0 y 1 también tiene el 1.",
    null,
    "Los vectores no nulos del núcleo son vectores propios de valor 0.",
  ],
  "a5-dimension": [
    "Has restado mal el rango: es 1, no 2, porque las tres filas son proporcionales.",
    null,
    "Tendría que ser nula toda la matriz A − 2I, y no lo es.",
    "El 2 es valor propio, así que su subespacio propio tiene al menos dimensión 1.",
  ],
  "a5-tope-vf": [
    "Solo pasa si A es diagonalizable; en general puede ser menor.",
    "No puede ser 0, porque todo valor propio tiene vectores propios, y también valen 1 y 2.",
    "Es al revés: 3 es el máximo, no el mínimo.",
    null,
  ],
  "a5-criterio": [
    "Tiene dos valores propios distintos, 1 y 2, así que es diagonalizable.",
    "Ya es diagonal: todos los vectores no nulos son propios de valor 4.",
    null,
    "Sus valores propios son 1 y −1, distintos, así que es diagonalizable.",
  ],
  "a5-criterio-vf": [
    null,
    "La identidad es diagonal y tiene un solo valor propio repetido.",
    "La matriz nula es diagonal y no es invertible.",
    "La matriz de filas (1, 1) y (0, 1) es invertible y no es diagonalizable.",
  ],
  "a5-pyd": [
    "Las columnas están en el orden 1 y 5, y D empieza por el 5.",
    "Los vectores propios están en filas, y van en columnas.",
    null,
    "Los vectores están en filas y, además, en el orden contrario al de D.",
  ],
  "a5-potencia": [
    "Los factores P del medio se cancelan: queda un solo P delante y una sola inversa detrás.",
    null,
    "Esa es la potencia de D; para volver a A hacen falta P y su inversa.",
    "Eso es 10 veces A, no A multiplicada por sí misma diez veces.",
  ],
  "a5-cuerpo": [
    null,
    "En los reales no tiene ningún valor propio: es un giro de 90°.",
    "Está al revés: los valores propios son i y −i, que no son reales.",
    "En los complejos tiene dos valores propios distintos, y con eso basta en orden 2.",
  ],
  "a5-conjugado": [
    "Un mismo vector propio no puede tener dos valores propios distintos.",
    "Has conjugado el vector, pero no el valor propio.",
    "Eso cambia de signo los números; conjugar solo cambia el signo de la parte imaginaria.",
    null,
  ],
  "a5-solucion": [
    "Esa es la primera componente; en la segunda, el vector (1, −2) aporta un −2.",
    null,
    "Los exponentes son los valores propios, 2 y −1, no sus opuestos cambiados de sitio.",
    "Los exponentes no son 2 y −1, y el 2 está en la constante equivocada.",
  ],
  "a5-inicial": [
    "Esos son los valores de Y(0), no las constantes: con ellas saldría (6, 4).",
    "Están cambiadas de sitio: la segunda componente daría 2 − 3 = −1.",
    null,
    "Son la suma y la resta de 5 y 1; falta dividir entre 2.",
  ],
  "a5-forma": [
    null,
    "La parte real y la imaginaria están cambiadas: la exponencial lleva la real.",
    "Serían las de dos valores propios reales, −1 y 3.",
    "Falta la exponencial de la parte real, que no es 0.",
  ],
  "a5-partes": [
    "El seno tiene el signo cambiado: viene de i por i, que es −1.",
    "Tiene cambiado el signo de la segunda componente: la parte imaginaria es (sen x, cos x).",
    "Correspondería a un valor propio real 1 con vector (1, 0).",
    null,
  ],
};
