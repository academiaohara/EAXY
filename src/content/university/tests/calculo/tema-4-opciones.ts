import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 4 (funciones de varias variables), en el orden de `options`. */
export const OPCIONES_TEMA_4: Record<string, OptionWhy> = {
  "c4-dominio": [
    null,
    "Deja fuera el borde, pero en él el radicando vale 0 y la raíz de 0 existe.",
    "Es lo contrario: fuera del disco el radicando es negativo.",
    "Confunde el radio con su cuadrado: el radio es 3 y su cuadrado, 9.",
  ],
  "c4-nivel": [
    "Saldrían con x² + y², que tiene los dos cuadrados con el mismo signo.",
    "Saldrían si f fuera lineal; aquí y está al cuadrado.",
    null,
    "Saldrían con xy o con x² − y²; aquí solo una variable va al cuadrado.",
  ],
  "c4-rectas": [
    "Es el valor por el eje x, donde y = 0; por la bisectriz el numerador se anula.",
    "Es lo que queda si se suman los cuadrados del numerador en vez de restarlos.",
    "Es el valor por el eje y, donde x = 0.",
    null,
  ],
  "c4-no-existe": [
    "Es solo el valor por el eje x; por la bisectriz sale 2/3.",
    "Es el valor cuando m crece mucho, pero cada recta da uno distinto.",
    null,
    "Las polares sirven para probar que existe; con dos valores distintos ya se sabe que no.",
  ],
  "c4-polares": [
    "Por el eje x vale x³/x² = x, que tiende a 0, no a 1.",
    null,
    "Por todas las rectas tiende a 0 y la cota en polares lo confirma.",
    "Ninguna recta da 1/2: el numerador es de grado mayor que el denominador.",
  ],
  "c4-parcial": [
    null,
    "Es la parcial de e elevado a y sin el factor x²; x² no se va al derivar respecto de y.",
    "Es x sin elevar al cuadrado.",
    "Es e elevado a 0 sin el factor x² = 4.",
  ],
  "c4-plano": [
    "Le falta la constante: con (1, 1) daría 4, no 2.",
    null,
    "Usa las pendientes 1 y 1, pero las parciales valen 2 y 2.",
    "Con (1, 1) daría 6: el signo de la constante está cambiado.",
  ],
  "c4-diferenciable": [
    "Una diferenciable es continua; esta no lo es.",
    "Tener plano tangente es ser diferenciable, y esta no lo es.",
    null,
    "Si lo fueran, f sería diferenciable y, por tanto, continua.",
  ],
  "c4-gradiente": [
    null,
    "Deriva y³ como y² y no suma x² en la segunda componente.",
    "Olvida el término x² de la segunda componente.",
    "La primera componente es 2xy, que vale 4, no 1.",
  ],
  "c4-direccional": [
    "Es la segunda componente: la del eje y.",
    "Es el módulo del gradiente: la derivada máxima, no la del eje x.",
    "Suma las componentes en vez de hacer el producto escalar con (1, 0).",
    null,
  ],
  "c4-maxima": [
    "Suma las componentes; la máxima es el módulo, la raíz de 9 + 16.",
    "Multiplica las componentes.",
    null,
    "Es el módulo al cuadrado: falta la raíz.",
  ],
  "c4-ortogonal": [
    "La tangente es la dirección en la que f no cambia; el gradiente es la de máximo cambio.",
    null,
    "Depende de la función: no tiene por qué ir por el eje x.",
    "Depende de la función: no tiene por qué ir por el eje y.",
  ],
  "c4-schwarz": [
    "Es fx: falta derivar respecto de y.",
    "Es fxx: deriva dos veces respecto de x.",
    "Es fyy: deriva dos veces respecto de y.",
    null,
  ],
  "c4-cadena": [
    null,
    "Olvida el 2t de y′ y deja solo 2y por 1.",
    "Solo cuenta el término de x.",
    "Suma las derivadas del camino sin multiplicar por las parciales.",
  ],
  "c4-implicita": [
    "Es la pendiente de la recta que va al punto, no la de la tangente.",
    null,
    "Le falta el signo: el arco de arriba baja al aumentar x.",
    "Invierte el cociente: es −Fy/Fx en lugar de −Fx/Fy.",
  ],
  "c4-hessiano": [
    "fxx positiva solo da mínimo si el hessiano es positivo; aquí es −3.",
    "Para un máximo harían falta hessiano positivo y fxx negativa.",
    null,
    "Solo no se sabe con hessiano 0; aquí es −3.",
  ],
  "c4-criticos": [
    "Tiene los dos signos cambiados.",
    "Son los coeficientes de x y de y con el signo cambiado, sin dividir entre 2.",
    "El signo de y está cambiado: 2y + 4 = 0 da y = −2.",
    null,
  ],
  "c4-absolutos": [
    "Es el valor en (1, 0) o en (0, 1), pero en (1, 1) vale 2.",
    null,
    "Es el mínimo, en (0, 0).",
    "Es el valor en el centro del cuadrado: el máximo está en una esquina.",
  ],
  "c4-lagrange": [
    "Es la x del punto al cuadrado, o el valor de x + y; f(2, 2) = 8.",
    "Es el valor en (4, 0): otro punto de la recta, pero no el mínimo.",
    "Es la coordenada del punto, no el valor de f.",
    null,
  ],
  "c4-multiplicador": [
    null,
    "Lo perpendicular es cada gradiente a su curva de nivel, no un gradiente al otro.",
    "λ puede ser cualquier número: los módulos no tienen por qué coincidir.",
    "Lagrange no pide que el gradiente de f se anule: eso sería un crítico libre.",
  ],
};
