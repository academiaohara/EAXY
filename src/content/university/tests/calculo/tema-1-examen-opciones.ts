import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen en las preguntas de exámenes del tema 1, en el orden de `options`. */
export const OPCIONES_TEMA_1_EXAMEN: Record<string, OptionWhy> = {
  "c1x-inversa-seno": [
    "El coseno no deshace el seno: cos(sen 0) = cos 0 = 1, no 0.",
    "En [0; π] el seno sube y luego baja: sen(π/6) = sen(5π/6) y no es inyectiva.",
    "En [0; 2π] el seno repite valores, por ejemplo sen 0 = sen π = 0.",
    null,
  ],
  "c1x-dominio-raiz": [
    "Incluye −2 y 2, donde la raíz vale 0 y queda dividir entre 0.",
    null,
    "Ahí x² − 4 es negativo: la raíz no existe.",
    "Ahí x² − 4 ≤ 0: o la raíz no existe o vale 0 en el denominador.",
  ],
  "c1x-rolle-coseno": [
    "0 es un extremo del intervalo, y Rolle da un c del interior.",
    "f′(π/2) = −sen(π/2) = −1, no 0: ahí el coseno está bajando.",
    null,
    "Sí las cumple: es continuo, derivable y cos 0 = cos 2π = 1.",
  ],
  "c1x-limite-exp": [
    "Los dos laterales existen y valen 1.",
    "Sí tiene límite, 1. No es continua porque f(0) no existe, no por el límite.",
    null,
    "En x = 0 el denominador se anula: f(0) no existe y no puede ser continua ahí.",
  ],
  "c1x-cubica-recta": [
    null,
    "g(0) = −2 y g(1) = 1: por Bolzano se cortan al menos una vez.",
    "Para tres cortes g′ tendría que anularse dos veces, y 3x² + 2 nunca vale 0.",
    "Entre dos cortes g′ se anularía por Rolle, y 3x² + 2 es siempre positiva.",
  ],
  "c1x-asintota-exp": [
    "Por la derecha f crece sin límite: no hay asíntota horizontal ahí.",
    null,
    "El eje OX es horizontal. La asíntota vertical es x = 0, el eje OY.",
    "Tiene dos: y = 0 por la izquierda y x = 0, vertical.",
  ],
  "c1x-raiz-cuartica": [
    null,
    "p es estrictamente creciente en (−1; 0): no puede volver a cortar.",
    "p(−1) = −4 y p(0) = 2: por Bolzano corta al menos una vez.",
    "La primera es correcta: Bolzano da la raíz y la monotonía la hace única.",
  ],
  "c1x-velocidad-media": [
    "t = −2 no está en el intervalo [1; 4].",
    null,
    "f′(1) = 4: en t = 1 va más deprisa que la media, que es 1.",
    "f′(3) = 4/9: en t = 3 va más despacio que la media, que es 1.",
  ],
  "c1x-seno-oscila": [
    "Que sen(1/x) no tenga límite no importa: va multiplicado por x, que lo aplasta hacia 0.",
    "El producto está entre −|x| y |x|: no puede bajar sin límite.",
    "El producto está entre −|x| y |x|: no puede crecer sin límite.",
    null,
  ],
  "c1x-weierstrass": [
    "Eso es Bolzano, que pide además f(a) y f(b) de signos opuestos: f(x) = 1 es continua y nunca vale 0.",
    "Continua no implica derivable: |x| es continua en [−1; 1] y no es derivable en 0.",
    null,
    "La tercera es cierta: es el teorema de Weierstrass.",
  ],
  "c1x-asintota-log": [
    "Cerca de 1, f tiende a 1/2: el límite es finito y no hay asíntota.",
    "En 1 el denominador se anula: f(1) no existe.",
    "f solo existe para x > 0: por la izquierda no hay a dónde irse sin límite.",
    null,
  ],
  "c1x-fermat": [
    "x² tiene derivada 0 en 0 y ahí tiene un mínimo, no una inflexión.",
    "x³ tiene derivada 0 en 0 y no tiene extremo ahí.",
    null,
    "La tercera es cierta: es el teorema de Fermat.",
  ],
  "c1x-rolle-racional": [
    null,
    "Sí se cumplen: 2 está fuera de [−2; 1] y f(−2) = f(1) = 1.",
    "Sí se cumplen las hipótesis: f es continua, derivable y f(−2) = f(1).",
    "La primera es cierta: se cumplen las hipótesis y el punto es c = 0.",
  ],
  "c1x-raiz-exp": [
    null,
    "f(0) = 1 y f(1) = 1/e − 1 < 0: por Bolzano hay raíz.",
    "f es estrictamente decreciente: no puede cortar dos veces.",
    "La primera es cierta: Bolzano da la raíz y la monotonía la hace única.",
  ],
  "c1x-infinito-log": [
    "Infinitésimo es tender a 0, y −ln x crece en valor absoluto sin límite.",
    null,
    "Cerca de 0 por la derecha, ln x baja sin límite y f crece sin límite: es un infinito.",
    "Lo es en dos sitios: cerca de 0 por la derecha y cuando x crece sin límite.",
  ],
  "c1x-inversa-tangente": [
    "En −π/2 y en π/2 la tangente no existe: el intervalo no puede ser cerrado.",
    null,
    "En π/2 la tangente no existe, y en [0; π] además repite valores.",
    "En (0; 2π) repite valores: tg(π/4) = tg(5π/4) = 1.",
  ],
  "c1x-dominio-log": [
    "Ahí x² − x es negativo: el logaritmo no existe.",
    "Ahí x² − x ≤ 0: en 0 y 1 vale 0 y en medio es negativo.",
    "En 0 y en 1 el argumento vale 0, y ln 0 no existe.",
    null,
  ],
  "c1x-lagrange": [
    null,
    "f′(3) = −12/9 = −4/3, no −3.",
    "−2 no está en el intervalo (1; 4).",
    "4 es un extremo del intervalo, y f′(4) = −3/4.",
  ],
  "c1x-limite-log": [
    "Los dos laterales existen y valen 6.",
    "Sí tiene límite, 6. No es continua porque f(0) no existe.",
    null,
    "f(0) no existe: el denominador vale ln 1 = 0.",
  ],
  "c1x-curvatura": [
    "Sí cambia: la segunda derivada pasa de negativa a positiva al cruzar 1.",
    "1 no está en el dominio: no hay punto de la gráfica en x = 1.",
    null,
    "La tercera es cierta: la curvatura cambia, pero en un punto fuera del dominio.",
  ],
  "c1x-dominio-cociente": [
    "Ahí 9 − x² es negativo, salvo en −3 y 3: la raíz no existe.",
    "Ahí 9 − x² es negativo: la raíz no existe.",
    "Deja fuera −3 y 3, donde la raíz vale 0 y f vale 0.",
    null,
  ],
  "c1x-limite-seno-cuadrado": [
    "Los dos laterales existen y valen 1.",
    "Sí tiene límite, 1. No es continua porque f(0) no existe.",
    null,
    "f(0) no existe: el denominador vale ln 1 = 0.",
  ],
  "c1x-raices-cubica": [
    "Con tres raíces p′ se anularía dos veces, y 3x² + 2 es siempre positiva.",
    null,
    "p(−1) < 0 < p(0): por Bolzano tiene al menos una raíz real.",
    "Entre dos raíces p′ se anularía por Rolle, y 3x² + 2 nunca vale 0.",
  ],
};
