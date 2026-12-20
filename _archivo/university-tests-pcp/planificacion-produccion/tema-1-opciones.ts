import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 1 (modelos lineales), en el orden de `options`. */
export const OPCIONES_TEMA_1: Record<string, OptionWhy> = {
  "p7-explicitas": [
    "Saldrían 9 sin ninguna condición, con todas las parejas posibles. La condición j > i deja solo tres.",
    "Saldrían 6 si se contaran las parejas en los dos órdenes. Con j > i, cada pareja aparece una sola vez.",
    null,
    "Con i = 1 ya salen dos (j = 2 y j = 3); falta la de i = 2 con j = 3.",
  ],
  "p7-vertice": [
    "En el centro siempre se puede mejorar moviéndose hacia el vector del objetivo.",
    null,
    "La distancia al origen no tiene nada que ver con el objetivo: depende de hacia dónde apunte el vector.",
    "Eso pasa solo si la recta de nivel es paralela a un lado; con solución única es una esquina.",
  ],
  "p7-holgura-precio": [
    null,
    "Las 2 unidades son lo que sobra, no lo que vale una unidad más.",
    "El precio sombra no es negativo por tener holgura: es cero, porque una unidad más no sirve de nada.",
    "El precio sombra mide cuánto cambia el objetivo, no es una parte de su valor.",
  ],
  "p7-precio-calculo": [
    "21 es el nuevo valor del objetivo; el precio sombra es lo que ha cambiado, 21 − 20.",
    "2 es el coeficiente de x en la restricción, no lo que cambia el objetivo.",
    "13 es el nuevo término de la derecha.",
    null,
  ],
  "p7-infinitas": [
    "Hay región factible: el óptimo se alcanza, solo que en muchos puntos a la vez.",
    "No acotado sería que la recta se pudiera empujar sin fin. Aquí la frena un lado de la región.",
    null,
    "Un objetivo paralelo a un lado no tiene un único óptimo, y nada lo lleva al origen.",
  ],
  "p7-mochila": [
    "El peso es un dato del objeto, no una decisión.",
    null,
    "Con un objeto de cada tipo no se decide cuántos: o se mete o no.",
    "Ese cociente sirve para ordenar los objetos a ojo, pero no es la variable del modelo.",
  ],
  "p7-transporte-variables": [
    "5 es el número de restricciones (2 almacenes y 3 clientes), no de variables.",
    null,
    "Hay una variable por ruta, no por cliente.",
    "Hay una variable por ruta, no por almacén.",
  ],
  "p7-coste-fijo": [
    "Con y = 1, x queda libre entre 0 y M; no se obliga a llegar a M.",
    "La restricción no obliga a nada cuando x = 0: y puede ser 0 o 1, y el coste la deja en 0.",
    null,
    "Es al revés: con y = 1 x puede ser positiva; con y = 0 es cuando tiene que ser 0.",
  ],
  "p7-elegir-m": [
    null,
    "Vale, pero hace la relajación muy floja y el solver tarda mucho más.",
    "Con M = 1, x no podría pasar de 1 aunque se pagase el coste fijo.",
    "Con M = 0, x tendría que ser siempre 0.",
  ],
  "p7-valor-absoluto": [
    null,
    "Con d por debajo de los dos números, d sería como mucho el menor, que puede ser negativo.",
    "Al maximizar, nada frena a d por arriba.",
    "Si x vale menos de 5, d sería negativo; el valor absoluto nunca lo es.",
  ],
  "p7-k-de-n": [
    "Eso permitiría exigir solo una o ninguna: limita por arriba, no por abajo.",
    "Exigiría exactamente una, y se piden al menos dos.",
    "Bastaría con una, y se piden al menos dos.",
    null,
  ],
  "p7-implicacion": [
    "Eso dice que no se pueden hacer los dos a la vez.",
    null,
    "Eso es al revés: si se hace B, se hace A.",
    "Eso obliga a hacer exactamente uno de los dos.",
  ],
  "p7-disyuncion-signo": [
    "Con y = 0 subiría el límite a b + M: la restricción sería imposible de cumplir, no se anularía.",
    "Rige cuando y = 0 y se anula cuando y = 1: justo al revés de lo que se pide.",
    null,
    "Cambia el sentido de la restricción: ya no es g(x) ≥ b.",
  ],
  "p7-dominado": [
    "A tiene la mayor f₁ salvo D y una f₂ menor que la de D: nadie lo supera en los dos.",
    "B tiene la menor f₂: nadie le iguala en ese objetivo.",
    null,
    "D tiene la mayor f₁: nadie le iguala en ese objetivo.",
  ],
  "p7-meta-desviacion": [
    "Quedarse por debajo de 150 es justo lo que se quiere.",
    "Minimizar n frenaría planes con menos stock, que son buenos.",
    null,
    "Si fuera dura no llevaría desviaciones: sería s ≤ 150.",
  ],
  "p7-coste-reducido": [
    "Si fuera por capacidad, lo diría el precio sombra de esa restricción, no el coste reducido.",
    "Es al revés: el signo menos dice que el objetivo bajaría.",
    "El precio sombra es de las restricciones; de las variables se lee el coste reducido.",
    null,
  ],
  "p7-libre": [
    null,
    "La parte positiva no puede valer −15: las dos partes son mayores o iguales que cero.",
    "Así la resta da +15, no −15.",
    "La parte negativa se escribe en positivo: es lo que se resta.",
  ],
  "p7-tramos-delta": [
    "Solo puede haber una binaria a 1, y x_1 = 100 con x_2 = 10 no cumple el tramo 2.",
    "En el tramo 2, x_2 tiene que estar entre 100 y 120: un 10 no cabe.",
    "La suma de las binarias tiene que ser 1.",
    null,
  ],
  "p7-tramos-binarias": [
    "Si las pendientes subieran, varios tramos irían sin binarias.",
    null,
    "Las cantidades pueden ser continuas; las binarias son solo las que eligen el tramo.",
    "Sin binarias hay solución, pero no es la de la función real.",
  ],
};
