import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Funciones: dudas de alumno de cada ejercicio del cuaderno
 * `e1b-funciones` (`src/components/lesson/notebook/ejercicios/bach1/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1B_FUNCIONES: ExerciseDoubts[] = [
  /* 0 · Dominio con raíz y cociente: f(x) = √(x − 1)/(x − 3) → [1, 3) ∪ (3, +∞). */
  {
    id: "e1b-funciones-dominio",
    setId: "e1b-funciones",
    index: 0,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "funciones-dominio-que-es",
            question: "¿Qué es exactamente el dominio?",
            steps: [
              {
                say: "Llamamos dominio al conjunto de valores de x con los que podemos calcular f(x).",
              },
              {
                say: "Probamos con un valor que sí funciona: nos da un número real.",
                tex: String.raw`f(5) = \frac{\sqrt{5 - 1}}{5 - 3} = \frac{2}{2} = 1`,
              },
              {
                say: "Probamos con uno que no funciona: la cuenta no se puede hacer.",
                tex: String.raw`f(0) = \frac{\sqrt{-1}}{-3}`,
                note: "Ningún número real elevado al cuadrado da −1, así que f(0) no existe.",
              },
            ],
            result: { say: "El dominio son las x que podemos meter en la fórmula sin que ninguna operación falle." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "funciones-dominio-radicando-negativo",
            question: "¿Por qué lo de dentro de la raíz no puede ser negativo?",
            steps: [
              {
                say: "Buscamos la raíz cuadrada de −4: un número que, multiplicado por sí mismo, dé −4.",
                tex: String.raw`2 \cdot 2 = 4 \qquad (-2) \cdot (-2) = 4`,
              },
              {
                say: "Vemos que cualquier número al cuadrado sale positivo o 0, nunca negativo.",
              },
              {
                say: "Exigimos entonces que el radicando sea mayor o igual que 0.",
                tex: String.raw`x - 1 \geq 0`,
              },
            ],
            result: { say: "Las raíces cuadradas de números negativos no son números reales.", tex: String.raw`x \geq 1` },
          },
          {
            id: "funciones-dominio-igual-cero",
            question: "¿Por qué ponemos «mayor o igual» y no solo «mayor»?",
            steps: [
              { say: "Sustituimos x = 1: dentro de la raíz nos queda 0.", tex: String.raw`\sqrt{1 - 1} = \sqrt{0} = 0` },
              {
                say: "Vemos que la raíz de 0 existe y vale 0, así que en x = 1 la función sí se puede calcular.",
                tex: String.raw`f(1) = \frac{0}{1 - 3} = 0`,
              },
            ],
            result: { say: "El 0 dentro de la raíz está permitido: por eso el 1 entra en el dominio." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "funciones-dominio-dividir-cero",
            question: "¿Por qué no se puede dividir entre 0?",
            steps: [
              {
                say: "Recordamos que dividir es buscar el número que, multiplicado por el divisor, da el dividendo.",
                tex: String.raw`\frac{6}{2} = 3 \iff 3 \cdot 2 = 6`,
              },
              {
                say: "Intentamos lo mismo con 0 abajo: buscamos un número que por 0 dé 6.",
                tex: String.raw`\frac{6}{0} = \,? \iff ? \cdot 0 = 6`,
              },
              { say: "Vemos que no hay ninguno, porque cualquier número por 0 da 0." },
            ],
            result: { say: "La división entre 0 no tiene resultado: quitamos los x que anulan el denominador." },
          },
          {
            id: "funciones-dominio-raiz-abajo",
            question: "¿Y si la raíz estuviera en el denominador?",
            steps: [
              {
                say: "Imaginamos la función con la raíz abajo.",
                tex: String.raw`g(x) = \frac{1}{\sqrt{x - 1}}`,
              },
              {
                say: "Ahora tenemos dos condiciones a la vez: radicando no negativo y denominador distinto de 0.",
                tex: String.raw`x - 1 \geq 0 \qquad \sqrt{x - 1} \neq 0`,
              },
              { say: "Juntamos las dos: el radicando tiene que ser estrictamente positivo.", tex: String.raw`x - 1 > 0 \to x > 1` },
            ],
            result: { say: "Con la raíz abajo el 1 quedaría fuera: la condición pasa a ser x mayor que 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "funciones-dominio-corchetes",
            question: "¿Qué significan el corchete, el paréntesis y la U?",
            steps: [
              {
                say: "Usamos el corchete cuando el extremo entra en el conjunto: el 1 sí está.",
                tex: String.raw`[1,\ 3) : \ 1 \leq x < 3`,
              },
              { say: "Usamos el paréntesis cuando el extremo no entra: el 3 está quitado." },
              {
                say: "Ponemos siempre paréntesis junto al infinito, porque no es un número al que se llegue.",
                tex: String.raw`(3,\ +\infty) : \ x > 3`,
              },
              {
                say: "Unimos los dos trozos con el símbolo de unión: vale cualquier x de uno o del otro.",
                tex: String.raw`[1,\ 3) \cup (3,\ +\infty)`,
              },
            ],
            result: { say: "Es la semirrecta que empieza en 1, incluido, con el 3 quitado." },
          },
          {
            id: "funciones-dominio-por-que-partir",
            question: "¿Por qué hay que partir el intervalo en dos trozos?",
            steps: [
              { say: "Dibujamos la primera condición: todo lo que está a partir del 1.", tex: String.raw`x \geq 1` },
              { say: "Vemos que el 3 está dentro de esa semirrecta, pero la segunda condición lo prohíbe.", tex: String.raw`x \neq 3` },
              { say: "Quitamos solo ese punto, y la semirrecta nos queda cortada en dos trozos." },
            ],
            result: { say: "Partimos el intervalo para sacar el 3, que es el único punto que falla dentro de él." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "funciones-dominio-comprobar",
            question: "¿Cómo compruebo que el dominio está bien?",
            steps: [
              { say: "Probamos un valor fuera, a la izquierda del 1: falla la raíz.", tex: String.raw`x = 0 : \ \sqrt{-1}` },
              { say: "Probamos el 3: falla el denominador.", tex: String.raw`x = 3 : \ \frac{\sqrt{2}}{0}` },
              { say: "Probamos un valor dentro: sale un número.", tex: String.raw`x = 2 : \ \frac{\sqrt{1}}{-1} = -1` },
            ],
            result: { say: "Los valores de dentro funcionan y los de fuera no: el dominio está bien." },
          },
        ],
      },
    ],
  },

  /* 1 · Composición de funciones: f(x) = x², g(x) = x + 1. */
  {
    id: "e1b-funciones-composicion",
    setId: "e1b-funciones",
    index: 1,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "funciones-composicion-que-es",
            question: "¿Qué significa el circulito de f ∘ g?",
            steps: [
              {
                say: "Leemos f ∘ g como «f compuesta con g»: aplicamos una función al resultado de la otra.",
                tex: String.raw`(f \circ g)(x) = f\big(g(x)\big)`,
              },
              {
                say: "Lo vemos con un número: primero calculamos g(2) y luego metemos ese resultado en f.",
                tex: String.raw`g(2) = 3 \qquad f(3) = 9`,
              },
            ],
            result: { say: "Componer es encadenar: la salida de g es la entrada de f.", tex: String.raw`(f \circ g)(2) = 9` },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "funciones-composicion-orden",
            question: "¿Por qué se aplica primero g si f está escrita antes?",
            steps: [
              { say: "Miramos la definición: g está pegada a la x, por dentro.", tex: String.raw`f\big(g(x)\big)` },
              {
                say: "Calculamos siempre de dentro hacia fuera, como en los paréntesis: primero g(x), luego f.",
              },
              {
                say: "Leemos f ∘ g de derecha a izquierda: la última que escribimos es la primera que actúa.",
                note: "Pasa lo mismo con √(x + 1): primero sumamos 1 y luego hacemos la raíz.",
              },
            ],
            result: { say: "En f ∘ g actúa primero g, la que queda a la derecha, pegada a la x." },
          },
          {
            id: "funciones-composicion-sustituir",
            question: "¿Cómo se mete x + 1 dentro de f?",
            steps: [
              {
                say: "Vemos f como una máquina: eleva al cuadrado lo que le demos.",
                tex: String.raw`f(\ \square\ ) = \square^{\,2}`,
              },
              { say: "Le damos x + 1 entero, entre paréntesis.", tex: String.raw`f(x + 1) = (x + 1)^2` },
              {
                say: "Si queremos, desarrollamos el cuadrado.",
                tex: String.raw`(x + 1)^2 = x^2 + 2x + 1`,
                note: "No es x² + 1: falta el doble producto, 2x.",
              },
            ],
            result: { say: "Sustituimos la x de f por x + 1 completo, con paréntesis.", tex: String.raw`(f \circ g)(x) = (x + 1)^2` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "funciones-composicion-g-de-x2",
            question: "¿Por qué g(x²) da x² + 1?",
            steps: [
              { say: "Vemos lo que hace g: suma 1 a lo que reciba.", tex: String.raw`g(\ \square\ ) = \square + 1` },
              { say: "Ahora le damos x², que es lo que sale de f.", tex: String.raw`g(x^2) = x^2 + 1` },
            ],
            result: { say: "g solo suma 1, así que a x² le sumamos 1.", tex: String.raw`(g \circ f)(x) = x^2 + 1` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "funciones-composicion-distintas",
            question: "¿Cómo sé seguro que salen distintas?",
            steps: [
              { say: "Probamos con x = 1 en las dos.", tex: String.raw`(1 + 1)^2 = 4 \qquad 1^2 + 1 = 2` },
              { say: "Vemos que dan números distintos, así que no pueden ser la misma función." },
              {
                say: "Desarrollamos también la primera para compararlas como polinomios.",
                tex: String.raw`x^2 + 2x + 1 \neq x^2 + 1`,
              },
            ],
            result: { say: "Basta un x en el que no coincidan para saber que son distintas." },
          },
          {
            id: "funciones-composicion-coinciden",
            question: "¿Hay algún x en el que sí coincidan?",
            steps: [
              { say: "Igualamos las dos expresiones.", tex: String.raw`(x + 1)^2 = x^2 + 1` },
              { say: "Desarrollamos y simplificamos: los x² se van.", tex: String.raw`x^2 + 2x + 1 = x^2 + 1 \to 2x = 0` },
              { say: "Nos queda x = 0. Lo comprobamos.", tex: String.raw`(0 + 1)^2 = 1 \qquad 0^2 + 1 = 1` },
            ],
            result: { say: "Coinciden solo en x = 0: en un punto suelto, no como funciones." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "funciones-composicion-a-veces-conmutan",
            question: "¿Alguna vez f ∘ g y g ∘ f son iguales?",
            steps: [
              { say: "Probamos con dos funciones que solo suman.", tex: String.raw`f(x) = x + 2 \qquad g(x) = x + 3` },
              {
                say: "Componemos en los dos órdenes y nos sale lo mismo.",
                tex: String.raw`f\big(g(x)\big) = x + 5 \qquad g\big(f(x)\big) = x + 5`,
              },
            ],
            result: { say: "A veces coinciden, pero no siempre: por eso decimos que la composición no es conmutativa." },
          },
        ],
      },
    ],
  },

  /* 2 · Función inversa de f(x) = 2x − 3. */
  {
    id: "e1b-funciones-inversa",
    setId: "e1b-funciones",
    index: 3,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "funciones-inversa-que-es",
            question: "¿Qué es la función inversa?",
            steps: [
              { say: "Calculamos f(5): f multiplica por 2 y resta 3.", tex: String.raw`f(5) = 2 \cdot 5 - 3 = 7` },
              {
                say: "Buscamos la función que deshace el camino: si le damos 7, nos devuelve el 5.",
                tex: String.raw`f^{-1}(7) = 5`,
              },
              { say: "Para deshacer, invertimos las operaciones y su orden: sumamos 3 y dividimos entre 2." },
            ],
            result: { say: "La inversa deshace lo que hace f: lleva cada resultado de vuelta a su x." },
          },
          {
            id: "funciones-inversa-no-es-uno-entre",
            question: "¿El −1 de arriba significa 1 partido por f?",
            steps: [
              { say: "Calculamos 1 partido por f(5).", tex: String.raw`\frac{1}{f(5)} = \frac{1}{7}` },
              { say: "Lo comparamos con la inversa en 7, que vale 5: no tienen nada que ver.", tex: String.raw`f^{-1}(7) = 5` },
            ],
            result: { say: "No: en funciones, el −1 es solo un nombre para la inversa, no una potencia." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "funciones-inversa-despejar",
            question: "¿Cómo se despeja la x?",
            steps: [
              { say: "Partimos de la ecuación y queremos dejar x sola.", tex: String.raw`y = 2x - 3` },
              { say: "Sumamos 3 a los dos lados.", tex: String.raw`y + 3 = 2x` },
              { say: "Dividimos entre 2.", tex: String.raw`x = \frac{y + 3}{2}` },
            ],
            result: { say: "Deshacemos las operaciones de f en orden contrario y nos queda x en función de y." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "funciones-inversa-cambiar-letras",
            question: "¿Por qué cambiamos la y por la x al final?",
            steps: [
              { say: "Tenemos la fórmula que, dada una y, nos devuelve la x.", tex: String.raw`x = \frac{y + 3}{2}` },
              {
                say: "Escribimos la variable de entrada con x, como en cualquier función, para poder dibujarla en los mismos ejes.",
                tex: String.raw`f^{-1}(x) = \frac{x + 3}{2}`,
              },
            ],
            result: { say: "Cambiamos las letras por costumbre: la entrada de una función se llama x." },
          },
          {
            id: "funciones-inversa-comprobar",
            question: "¿Cómo compruebo que es de verdad la inversa?",
            steps: [
              { say: "Metemos la inversa dentro de f y simplificamos.", tex: String.raw`f\big(f^{-1}(x)\big) = 2 \cdot \frac{x + 3}{2} - 3` },
              { say: "El 2 se va con el 2 y nos queda la x de partida.", tex: String.raw`= x + 3 - 3 = x` },
              { say: "Lo probamos con un número.", tex: String.raw`f^{-1}(7) = \frac{7 + 3}{2} = 5 \qquad f(5) = 7` },
            ],
            result: { say: "Componerlas devuelve la x de partida: son inversas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "funciones-inversa-simetria",
            question: "¿Por qué las gráficas son simétricas respecto de y = x?",
            steps: [
              { say: "Tomamos un punto de f.", tex: String.raw`f(0) = -3 \to (0,\ -3)` },
              { say: "Como la inversa hace el camino al revés, nos da el punto con las coordenadas cambiadas.", tex: String.raw`f^{-1}(-3) = 0 \to (-3,\ 0)` },
              {
                say: "Vemos que cambiar x por y es reflejar el punto en la diagonal y = x.",
                note: "Pasa con todos los puntos, así que la gráfica entera se refleja.",
              },
            ],
            result: { say: "Cada punto (a, b) de f da el (b, a) de la inversa: son reflejos en la recta y = x." },
          },
          {
            id: "funciones-inversa-punto-3-3",
            question: "¿Qué es el punto (3, 3) donde se cortan?",
            steps: [
              { say: "Buscamos dónde f corta a la diagonal: f(x) = x.", tex: String.raw`2x - 3 = x \to x = 3` },
              { say: "Comprobamos que la inversa también pasa por él.", tex: String.raw`f^{-1}(3) = \frac{3 + 3}{2} = 3` },
            ],
            result: { say: "Es el punto que no se mueve al reflejar: está sobre la recta y = x." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "funciones-inversa-toda-funcion",
            question: "¿Toda función tiene inversa?",
            steps: [
              { say: "Probamos con f(x) = x²: dos x distintas dan el mismo resultado.", tex: String.raw`f(2) = 4 \qquad f(-2) = 4` },
              { say: "Intentamos deshacer desde 4 y no sabemos si volver al 2 o al −2." },
              { say: "Necesitamos que cada resultado venga de una sola x, como en 2x − 3, que siempre crece." },
            ],
            result: { say: "No: solo las funciones que no repiten valores tienen inversa." },
          },
        ],
      },
    ],
  },

  /* 3 · Función logarítmica y = log₂ x. */
  {
    id: "e1b-funciones-logaritmo",
    setId: "e1b-funciones",
    index: 4,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "funciones-log-que-es",
            question: "¿Qué significa el logaritmo en base 2?",
            steps: [
              { say: "Nos preguntamos a qué exponente hay que elevar el 2 para obtener el número.", tex: String.raw`2^{\,?} = 8` },
              { say: "Encontramos que es 3, así que el logaritmo vale 3.", tex: String.raw`\log_2 8 = 3 \iff 2^3 = 8` },
            ],
            result: { say: "El logaritmo en base 2 de x es el exponente al que elevamos 2 para que dé x." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "funciones-log-menos-uno",
            question: "¿Por qué el logaritmo de 1/2 da −1?",
            steps: [
              { say: "Recordamos que un exponente negativo da el inverso.", tex: String.raw`2^{-1} = \frac{1}{2}` },
              { say: "Leemos al revés: el exponente que da 1/2 es −1.", tex: String.raw`\log_2 \frac{1}{2} = -1` },
            ],
            result: { say: "Los números entre 0 y 1 tienen logaritmo negativo." },
          },
          {
            id: "funciones-log-de-uno",
            question: "¿Por qué el logaritmo de 1 es 0?",
            steps: [
              { say: "Recordamos que cualquier número elevado a 0 vale 1.", tex: String.raw`2^0 = 1` },
              { say: "Concluimos que el exponente que da 1 es el 0.", tex: String.raw`\log_2 1 = 0` },
            ],
            result: { say: "Por eso la gráfica pasa por (1, 0), sea cual sea la base." },
          },
          {
            id: "funciones-log-por-que-potencias",
            question: "¿Por qué elegimos potencias de 2 para la tabla?",
            steps: [
              { say: "Con una potencia de 2 sabemos el logaritmo de memoria.", tex: String.raw`\log_2 4 = 2` },
              {
                say: "Con otro número, como el 3, nos sale un decimal que no se calcula de cabeza.",
                tex: String.raw`\log_2 3 \approx 1{,}58`,
                note: "Lo comprobamos: 2 elevado a 1,58 da casi 3.",
              },
            ],
            result: { say: "Elegimos potencias de 2 para que los puntos de la tabla salgan exactos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "funciones-log-x-positivo",
            question: "¿Por qué solo existe para x positivo?",
            steps: [
              { say: "Buscamos el logaritmo de −4: un exponente que, con base 2, dé −4." },
              {
                say: "Probamos exponentes grandes, pequeños y negativos: siempre nos sale positivo.",
                tex: String.raw`2^{3} = 8 \qquad 2^{0} = 1 \qquad 2^{-3} = \frac{1}{8}`,
              },
              { say: "Vemos que 2 elevado a lo que sea nunca da 0 ni un negativo, así que no hay exponente que sirva." },
            ],
            result: { say: "El logaritmo solo existe para x mayor que 0.", tex: String.raw`\text{Dom} = (0,\ +\infty)` },
          },
          {
            id: "funciones-log-asintota",
            question: "¿Por qué se acerca al eje vertical sin tocarlo?",
            steps: [
              { say: "Tomamos x cada vez más cerca de 0.", tex: String.raw`\log_2 \frac{1}{8} = -3 \qquad \log_2 \frac{1}{1024} = -10` },
              { say: "Vemos que la y baja sin parar: cuanto más cerca de 0, más negativa." },
              { say: "Nunca llegamos a x = 0, porque ahí el logaritmo no existe." },
            ],
            result: { say: "El eje vertical, x = 0, es una asíntota de la gráfica." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "funciones-log-inversa-exp",
            question: "¿Por qué es la inversa de 2 elevado a x?",
            steps: [
              { say: "Calculamos con la exponencial: de 3 vamos a 8.", tex: String.raw`2^3 = 8` },
              { say: "El logaritmo hace el camino de vuelta: de 8 vamos a 3.", tex: String.raw`\log_2 8 = 3` },
              {
                say: "Cambiamos las coordenadas de cada punto, así que las gráficas se reflejan en y = x.",
                tex: String.raw`(3,\ 8) \to (8,\ 3)`,
              },
            ],
            result: { say: "Una deshace lo que hace la otra: son funciones inversas." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "funciones-log-creciente",
            question: "¿Todas las curvas de logaritmo son crecientes?",
            steps: [
              { say: "Miramos la base 2: es mayor que 1, y al crecer x crece el exponente.", tex: String.raw`\log_2 2 = 1 \qquad \log_2 4 = 2` },
              {
                say: "Probamos con la base 1/2: ahora al crecer x el logaritmo baja.",
                tex: String.raw`\log_{1/2} 2 = -1 \qquad \log_{1/2} 4 = -2`,
              },
            ],
            result: { say: "Con base mayor que 1 es creciente; con base entre 0 y 1, decreciente." },
          },
        ],
      },
    ],
  },

  /* 4 · Valor absoluto a trozos: |x − 2|. */
  {
    id: "e1b-funciones-valor-absoluto",
    setId: "e1b-funciones",
    index: 7,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "funciones-abs-que-hace",
            question: "¿Qué hace el valor absoluto?",
            steps: [
              { say: "Vemos que deja los números positivos como están.", tex: String.raw`\lvert 5 \rvert = 5` },
              { say: "Y vemos que a los negativos les quita el signo.", tex: String.raw`\lvert -5 \rvert = 5` },
              {
                say: "Lo entendemos como una distancia: |x − 2| es lo que separa x del 2 en la recta.",
                note: "Por eso nunca sale negativo.",
              },
            ],
            result: { say: "El valor absoluto devuelve siempre un número positivo o 0." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "funciones-abs-signo-de-dentro",
            question: "¿Por qué la condición es x − 2 mayor o igual que 0 y no x mayor o igual que 0?",
            steps: [
              { say: "Vemos que lo que decide si cambiamos el signo es lo de dentro de las barras, no la x sola." },
              {
                say: "Probamos con x = 1: la x es positiva, pero lo de dentro es negativo.",
                tex: String.raw`x - 2 = 1 - 2 = -1`,
              },
              { say: "Despejamos la condición: lo de dentro es positivo o 0 cuando x vale 2 o más.", tex: String.raw`x - 2 \geq 0 \to x \geq 2` },
            ],
            result: { say: "Miramos el signo de todo lo que hay dentro: el corte está en x = 2." },
          },
          {
            id: "funciones-abs-x-igual-2",
            question: "¿En qué trozo va el x = 2?",
            steps: [
              { say: "Calculamos con las dos fórmulas en x = 2.", tex: String.raw`2 - 2 = 0 \qquad 2 - 2 = 0` },
              { say: "Vemos que las dos dan 0, así que podemos ponerlo en cualquiera de los trozos, pero solo en uno." },
            ],
            result: { say: "Da igual dónde lo pongamos; lo habitual es meterlo con el «mayor o igual»." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "funciones-abs-de-donde-2-menos-x",
            question: "¿De dónde sale 2 − x?",
            steps: [
              { say: "Cambiamos el signo de lo de dentro: le ponemos un menos delante.", tex: String.raw`-(x - 2)` },
              { say: "Quitamos el paréntesis cambiando el signo de cada término.", tex: String.raw`-x + 2 = 2 - x` },
            ],
            result: { say: "Es lo de dentro con el signo cambiado.", tex: String.raw`-(x - 2) = 2 - x` },
          },
          {
            id: "funciones-abs-2-menos-x-negativo",
            question: "¿Y 2 − x no puede salir negativo?",
            steps: [
              { say: "Recordamos que este trozo solo vale para x menor que 2." },
              { say: "Probamos con valores de ese trozo.", tex: String.raw`x = 0 : \ 2 - 0 = 2 \qquad x = -3 : \ 2 + 3 = 5` },
              { say: "Vemos que si x es menor que 2, al restarlo de 2 nos queda siempre algo positivo." },
            ],
            result: { say: "En su trozo, 2 − x es siempre positivo, como debe dar un valor absoluto." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "funciones-abs-vertice",
            question: "¿Por qué el vértice está en (2, 0)?",
            steps: [
              { say: "Buscamos dónde lo de dentro vale 0: ahí cambia de fórmula.", tex: String.raw`x - 2 = 0 \to x = 2` },
              { say: "Calculamos la altura: el valor absoluto de 0 es 0.", tex: String.raw`f(2) = 0` },
            ],
            result: { say: "El vértice está donde se anula lo de dentro: es el punto más bajo." },
          },
          {
            id: "funciones-abs-forma-v",
            question: "¿Por qué la gráfica tiene forma de V?",
            steps: [
              { say: "Vemos que cada trozo es una recta: una de pendiente −1 y otra de pendiente 1.", tex: String.raw`y = 2 - x \qquad y = x - 2` },
              { say: "Vemos que la de la izquierda baja hasta (2, 0) y la de la derecha sube desde ahí." },
            ],
            result: { say: "Son dos rectas que se juntan en el vértice: por eso forman una V." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "funciones-abs-comprobar",
            question: "¿Cómo compruebo que los trozos están bien?",
            steps: [
              { say: "Probamos un x del primer trozo con el valor absoluto y con la fórmula.", tex: String.raw`\lvert -1 - 2 \rvert = 3 \qquad 2 - (-1) = 3` },
              { say: "Probamos uno del segundo trozo.", tex: String.raw`\lvert 5 - 2 \rvert = 3 \qquad 5 - 2 = 3` },
            ],
            result: { say: "En los dos casos coinciden: la función a trozos es la misma que |x − 2|." },
          },
        ],
      },
    ],
  },

  /* 5 · Trasladar una exponencial: y = 2^(x − 1) + 3. */
  {
    id: "e1b-funciones-traslacion",
    setId: "e1b-funciones",
    index: 8,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "funciones-trasl-asintota",
            question: "¿Qué es una asíntota horizontal?",
            steps: [
              { say: "Damos a 2 elevado a x valores de x muy negativos.", tex: String.raw`2^{-1} = \frac{1}{2} \qquad 2^{-5} = \frac{1}{32}` },
              { say: "Vemos que la y se acerca cada vez más a 0, pero nunca llega a ser 0." },
              { say: "Llamamos asíntota a esa recta, y = 0, a la que la curva se pega sin llegar a tocarla." },
            ],
            result: { say: "Una asíntota horizontal es una recta y = k a la que la gráfica se acerca por un extremo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "funciones-trasl-derecha",
            question: "¿Por qué restar 1 la mueve a la derecha y no a la izquierda?",
            steps: [
              { say: "Buscamos dónde vale 1 cada función.", tex: String.raw`2^{0} = 1 \qquad 2^{\,1 - 1} = 1` },
              { say: "Vemos que la original vale 1 en x = 0, y la nueva en x = 1: el punto se ha ido a la derecha." },
              {
                say: "Nos pasa con todos los puntos: la nueva necesita una x una unidad mayor para dar lo mismo.",
                note: "Regla práctica: lo que se hace dentro, junto a la x, va al revés de lo que parece.",
              },
            ],
            result: { say: "Restar 1 a la x retrasa todo una unidad: la gráfica se desplaza a la derecha." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "funciones-trasl-arriba",
            question: "¿Por qué sumar 3 fuera la sube?",
            steps: [
              { say: "Calculamos con y sin el +3 en el mismo x.", tex: String.raw`2^{\,1 - 1} = 1 \qquad 2^{\,1 - 1} + 3 = 4` },
              { say: "Vemos que cada altura aumenta 3, así que toda la gráfica sube 3 unidades." },
            ],
            result: { say: "Lo que sumamos fuera se suma a la y: la curva sube." },
          },
          {
            id: "funciones-trasl-orden",
            question: "¿Importa el orden en que hacemos los dos movimientos?",
            steps: [
              { say: "Vemos que un movimiento cambia solo las x y el otro solo las y." },
              { say: "Seguimos el punto (0, 1) de las dos formas y llegamos al mismo sitio.", tex: String.raw`(0,\ 1) \to (1,\ 1) \to (1,\ 4)` },
            ],
            result: { say: "No importa: un desplazamiento horizontal y otro vertical se pueden hacer en cualquier orden." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "funciones-trasl-asintota-3",
            question: "¿Por qué la asíntota pasa a ser y = 3?",
            steps: [
              { say: "Tomamos x muy negativo: la potencia se hace casi 0.", tex: String.raw`2^{-9 - 1} = \frac{1}{1024}` },
              { say: "Le sumamos 3 y nos queda casi 3, pero siempre un poco por encima.", tex: String.raw`\frac{1}{1024} + 3 \approx 3{,}001` },
            ],
            result: { say: "La curva se acerca a 3 sin llegar: la asíntota sube con ella.", tex: String.raw`y = 3` },
          },
          {
            id: "funciones-trasl-asintota-no-se-mueve",
            question: "¿Por qué la asíntota no se mueve a la derecha?",
            steps: [
              { say: "Recordamos que la asíntota es una recta horizontal, y = 0." },
              { say: "Movemos una recta horizontal a la derecha y nos queda la misma recta." },
            ],
            result: { say: "El desplazamiento horizontal no cambia una recta horizontal; solo la sube el +3." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "funciones-trasl-cortes",
            question: "¿Dónde corta la nueva curva a los ejes?",
            steps: [
              { say: "Sustituimos x = 0 para el eje vertical.", tex: String.raw`2^{-1} + 3 = 0{,}5 + 3 = 3{,}5` },
              { say: "Buscamos el eje horizontal: necesitaríamos y = 0, pero siempre estamos por encima de 3." },
            ],
            result: { say: "Corta al eje Y en (0; 3,5) y no corta nunca al eje X." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-funciones-dominio-log",
    setId: "e1b-funciones",
    index: 2,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fub1-dominio-log-1a",
            question: "¿Por qué mayor que cero?",
            steps: [
              { say: "Recordamos que ninguna potencia de e da cero ni un número negativo." },
            ],
            result: { say: "Argumento positivo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fub1-dominio-log-2a",
            question: "¿Para qué factorizar?",
            steps: [
              { say: "Buscamos dónde cambia de signo la expresión." },
            ],
            result: { say: "En 0 y en 4." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fub1-dominio-log-3a",
            question: "¿Cómo sé los signos?",
            steps: [
              { say: "Probamos un valor en cada trozo: con x = 2 sale 2 · (−2) < 0, y con x = 5, 5 · 1 > 0." },
            ],
            result: { say: "Positivo fuera." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-funciones-lanzamiento",
    setId: "e1b-funciones",
    index: 5,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fub1-lanzamiento-1a",
            question: "¿Por qué igualar a cero?",
            steps: [
              { say: "Pensamos que en el suelo la altura es 0." },
            ],
            result: { say: "Dos cortes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fub1-lanzamiento-2a",
            question: "¿Qué significa t = 0?",
            steps: [
              { say: "Interpretamos: es el momento del lanzamiento." },
            ],
            result: { say: "Vuelve en t = 6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fub1-lanzamiento-3a",
            question: "¿Por qué a la mitad?",
            steps: [
              { say: "Usamos la simetría de la parábola: sube y baja en el mismo tiempo." },
            ],
            result: { say: "h(3) = 45 m." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-funciones-mercado",
    setId: "e1b-funciones",
    index: 6,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fub1-mercado-1a",
            question: "¿Por qué igualar?",
            steps: [
              { say: "Buscamos el precio en el que no sobra ni falta producto." },
            ],
            result: { say: "Oferta = demanda." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fub1-mercado-2a",
            question: "¿Cómo sale 150?",
            steps: [
              { say: "Pasamos las p a un lado y los números al otro: 120 + 30 = 6p + 4p." },
            ],
            result: { say: "p = 15." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fub1-mercado-3a",
            question: "¿Puedo usar la oferta?",
            steps: [
              { say: "Calculamos O(15) = 90 − 30 = 60: sale lo mismo." },
            ],
            result: { say: "60 unidades." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-funciones-inversa-racional",
    setId: "e1b-funciones",
    index: 9,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fub1-inversa-racional-1a",
            question: "¿Por qué despejar x?",
            steps: [
              { say: "Buscamos la función que deshace f: a cada y le devuelve su x." },
            ],
            result: { say: "Despejamos x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fub1-inversa-racional-2a",
            question: "¿Para qué el factor común?",
            steps: [
              { say: "Juntamos las dos x en una sola para poder dividir." },
            ],
            result: { say: "x(y − 2)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fub1-inversa-racional-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos f(0) = −1/3 y metemos −1/3 en la inversa: arriba queda 3 · (−1/3) + 1 = 0." },
            ],
            result: { say: "Vuelve al 0." },
          },
        ],
      },
    ],
  },
];
