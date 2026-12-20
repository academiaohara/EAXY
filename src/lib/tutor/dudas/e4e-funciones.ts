import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º de ESO · Funciones. Características: dudas de alumno de cada ejercicio del cuaderno
 * `e4e-funciones` (`src/components/lesson/notebook/ejercicios/eso4/`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4E_FUNCIONES: ExerciseDoubts[] = [
  /* 0 · De la tabla a la gráfica: y = x² − 2x. */
  {
    id: "e4e-funciones-tabla",
    setId: "e4e-funciones",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun4-tabla-que-es",
            question: "¿Qué es una tabla de valores?",
            steps: [
              { say: "Elegimos unos cuantos valores de x." },
              { say: "Calculamos la y de cada uno con la fórmula y los apuntamos en dos filas." },
              { say: "Cada pareja (x, y) es un punto que dibujamos en los ejes." },
            ],
            result: { say: "Es una lista de puntos de la gráfica, sacados de la fórmula." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun4-tabla-menos-1",
            question: "¿Por qué con x = −1 sale 3?",
            steps: [
              { say: "Sustituimos x por −1, siempre entre paréntesis.", tex: String.raw`(-1)^2 - 2 \cdot (-1)` },
              { say: "Calculamos: −1 al cuadrado es 1, y menos por menos es más.", tex: String.raw`1 + 2 = 3` },
            ],
            result: { say: "Con el paréntesis los signos salen bien: y = 3." },
          },
          {
            id: "fun4-tabla-x1",
            question: "¿Y con x = 1, por qué sale −1?",
            steps: [
              { say: "Sustituimos x = 1.", tex: String.raw`1^2 - 2 \cdot 1 = 1 - 2 = -1` },
            ],
            result: { say: "Nos sale el punto (1, −1)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun4-tabla-se-repiten",
            question: "¿Por qué los valores se repiten a los dos lados de x = 1?",
            steps: [
              { say: "Comparamos x = 0 con x = 2, que están a 1 de distancia del 1: los dos dan 0." },
              { say: "Comparamos x = −1 con x = 3, a 2 de distancia: los dos dan 3." },
              { say: "Vemos que la gráfica es simétrica respecto de la recta vertical x = 1." },
            ],
            result: { say: "Las parábolas son simétricas respecto de la recta vertical que pasa por su vértice." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun4-tabla-vertice",
            question: "¿Cómo sé que el vértice es (1, −1)?",
            steps: [
              { say: "Buscamos el punto más bajo de la tabla: (1, −1)." },
              { say: "Comprobamos que está justo en el eje de simetría, x = 1." },
              { say: "Lo podemos calcular también con la fórmula del vértice.", tex: String.raw`x = \frac{-b}{2a} = \frac{2}{2} = 1` },
            ],
            result: { say: "El vértice es el punto más bajo, en el eje de simetría." },
          },
          {
            id: "fun4-tabla-curva",
            question: "¿Por qué unimos con una curva y no con rectas?",
            steps: [
              { say: "Calculamos un punto intermedio, x = 0,5.", tex: String.raw`0{,}25 - 1 = -0{,}75` },
              { say: "Vemos que no está en la recta que une (0, 0) y (1, −1), que daría −0,5 ahí." },
            ],
            result: { say: "Entre los puntos de la tabla la función sigue curvándose." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun4-tabla-cortes",
            question: "¿Dónde corta la parábola al eje X?",
            steps: [
              { say: "Buscamos en la tabla las x en las que y vale 0: x = 0 y x = 2." },
              { say: "Lo comprobamos resolviendo la ecuación.", tex: String.raw`x^2 - 2x = x\,(x - 2) = 0` },
            ],
            result: { say: "Corta al eje X en (0, 0) y (2, 0)." },
          },
        ],
      },
    ],
  },

  /* 1 · Dominio: 1/(x − 2) y √(x + 3). */
  {
    id: "e4e-funciones-dominio",
    setId: "e4e-funciones",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun4-dom-que-es",
            question: "¿Qué es el dominio de una función?",
            steps: [
              { say: "Llamamos dominio a los valores de x con los que podemos calcular y." },
              { say: "Buscamos las operaciones que dan problemas: dividir entre 0 y la raíz de un negativo." },
            ],
            result: { say: "Son las x que se pueden meter en la fórmula sin que falle nada." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun4-dom-dividir-cero",
            question: "¿Por qué no se puede dividir entre cero?",
            steps: [
              { say: "Buscamos un número que multiplicado por 0 dé 1." },
              { say: "Vemos que no existe: cualquier número por 0 da 0." },
            ],
            result: { say: "1 entre 0 no tiene resultado: por eso quitamos el 2." },
          },
          {
            id: "fun4-dom-por-que-2",
            question: "¿De dónde sale el 2?",
            steps: [
              { say: "Igualamos el denominador a 0 para ver cuándo falla.", tex: String.raw`x - 2 = 0 \to x = 2` },
              { say: "Lo comprobamos.", tex: String.raw`\frac{1}{2 - 2} = \frac{1}{0}` },
            ],
            result: { say: "El 2 es el valor que anula el denominador." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun4-dom-notacion",
            question: "¿Qué significa ℝ − {2}?",
            steps: [
              { say: "Leemos ℝ como el conjunto de todos los números reales." },
              { say: "Le quitamos el conjunto formado solo por el 2." },
            ],
            result: { say: "Todos los números menos el 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun4-dom-raiz",
            question: "¿Por qué lo de dentro de la raíz no puede ser negativo?",
            steps: [
              { say: "Buscamos la raíz de −4: un número que al cuadrado dé −4." },
              { say: "Vemos que cualquier número al cuadrado es positivo o 0.", tex: String.raw`2^2 = 4 \qquad (-2)^2 = 4` },
            ],
            result: { say: "No hay raíz cuadrada real de un número negativo." },
          },
          {
            id: "fun4-dom-corchete",
            question: "¿Por qué el −3 va con corchete?",
            steps: [
              { say: "Sustituimos x = −3: dentro de la raíz queda 0.", tex: String.raw`\sqrt{-3 + 3} = \sqrt{0} = 0` },
              { say: "Como sí se puede calcular, el −3 entra: lo indicamos con corchete." },
            ],
            result: { say: "Corchete: el extremo entra. Paréntesis: no entra." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun4-dom-comprobar",
            question: "¿Cómo compruebo los dominios?",
            steps: [
              { say: "Probamos x = −4 en la raíz: falla.", tex: String.raw`\sqrt{-4 + 3} = \sqrt{-1}` },
              { say: "Probamos x = 1: funciona.", tex: String.raw`\sqrt{1 + 3} = 2` },
            ],
            result: { say: "Los valores de dentro del dominio funcionan y los de fuera no." },
          },
        ],
      },
    ],
  },

  /* 2 · Función a trozos: x + 1 si x < 1, 3 si x ≥ 1. */
  {
    id: "e4e-funciones-trozos",
    setId: "e4e-funciones",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun4-trozos-como-se-lee",
            question: "¿Cómo se lee una función a trozos?",
            steps: [
              { say: "Miramos la condición de cada línea: nos dice qué fórmula usamos según la x." },
              { say: "Si x es menor que 1, calculamos x + 1. Si es 1 o mayor, la función vale 3." },
            ],
            result: { say: "Cada trozo tiene su fórmula y su zona de x." },
          },
          {
            id: "fun4-trozos-continua",
            question: "¿Qué significa que sea continua?",
            steps: [
              { say: "Imaginamos que dibujamos la gráfica con un lápiz." },
              { say: "Decimos que es continua si podemos hacerlo sin levantar el lápiz, sin saltos." },
            ],
            result: { say: "Continua es sin saltos ni agujeros." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun4-trozos-izquierda",
            question: "¿Por qué por la izquierda llega a 2?",
            steps: [
              { say: "Usamos x + 1, porque a la izquierda de 1 las x son menores que 1." },
              { say: "Probamos valores cada vez más cerca de 1.", tex: String.raw`0{,}9 + 1 = 1{,}9 \qquad 0{,}99 + 1 = 1{,}99` },
            ],
            result: { say: "La recta se acerca a la altura 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun4-trozos-f1",
            question: "¿Por qué f(1) = 3 y no 2?",
            steps: [
              { say: "Leemos la condición: el «mayor o igual» incluye el 1 en el segundo trozo." },
              { say: "Usamos ese trozo, que vale siempre 3.", tex: String.raw`f(1) = 3` },
            ],
            result: { say: "El 1 pertenece al segundo trozo, así que vale 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun4-trozos-salto",
            question: "¿Por qué hay un salto?",
            steps: [
              { say: "Comparamos: por la izquierda llegamos a altura 2, y en x = 1 la función está a altura 3." },
              { say: "Vemos que para seguir dibujando tenemos que levantar el lápiz y subir 1." },
            ],
            result: { say: "Las dos partes no se juntan: hay un salto de 2 a 3." },
          },
          {
            id: "fun4-trozos-arreglar",
            question: "¿Cómo tendría que ser para que fuese continua?",
            steps: [
              { say: "Cambiamos el 3 por un 2 en el segundo trozo." },
              { say: "Comprobamos: por la izquierda llegamos a 2 y en x = 1 vale 2, sin salto." },
            ],
            result: { say: "Con un 2 en lugar de un 3, los trozos se juntarían." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun4-trozos-dibujo",
            question: "¿Cómo se dibuja el punto x = 1?",
            steps: [
              { say: "Dibujamos un círculo vacío en (1, 2): la recta llega pero ese punto no es suyo." },
              { say: "Dibujamos un punto relleno en (1, 3): ese sí es el valor de la función." },
            ],
            result: { say: "Vacío donde no llega a estar, relleno donde está." },
          },
        ],
      },
    ],
  },

  /* 3 · Crecimiento y extremos de x³ − 3x. */
  {
    id: "e4e-funciones-crecimiento",
    setId: "e4e-funciones",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun4-crec-que-es",
            question: "¿Qué significa que una función crece?",
            steps: [
              { say: "Leemos la gráfica de izquierda a derecha, como un texto." },
              { say: "Decimos que crece si al avanzar sube, y que decrece si baja." },
            ],
            result: { say: "Crece cuando al aumentar x aumenta y." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun4-crec-intervalos-x",
            question: "¿Por qué los intervalos son de x y no de y?",
            steps: [
              { say: "Vemos que lo que queremos decir es en qué zona horizontal sube la curva." },
              { say: "Usamos por eso los valores de x: desde dónde hasta dónde avanzamos." },
            ],
            result: { say: "Crecimiento y decrecimiento se dan siempre con intervalos de x." },
          },
          {
            id: "fun4-crec-union",
            question: "¿Qué significa la U entre los dos intervalos?",
            steps: [
              { say: "Leemos el símbolo como «unión»: juntamos los dos trozos." },
              { say: "Lo usamos porque crece en dos zonas separadas: antes de −1 y después de 1." },
            ],
            result: { say: "Crece en cualquiera de los dos trozos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun4-crec-parentesis",
            question: "¿Por qué los intervalos van con paréntesis?",
            steps: [
              { say: "Vemos que en x = −1 y x = 1 la curva no sube ni baja: está justo en el cambio." },
              { say: "No incluimos esos puntos, así que usamos paréntesis." },
            ],
            result: { say: "En los extremos ni crece ni decrece: van con paréntesis." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun4-crec-maximo",
            question: "¿Cómo sé que (−1, 2) es un máximo?",
            steps: [
              { say: "Vemos que antes de −1 la curva sube y después baja: hace una cima." },
              { say: "Calculamos la altura.", tex: String.raw`f(-1) = (-1)^3 - 3 \cdot (-1) = -1 + 3 = 2` },
            ],
            result: { say: "Sube y luego baja: es un máximo, a altura 2." },
          },
          {
            id: "fun4-crec-minimo",
            question: "¿Y el mínimo, de dónde sale −2?",
            steps: [
              { say: "Vemos que en x = 1 la curva pasa de bajar a subir: hace un valle." },
              { say: "Calculamos la altura.", tex: String.raw`f(1) = 1 - 3 = -2` },
            ],
            result: { say: "Baja y luego sube: es un mínimo, a altura −2." },
          },
          {
            id: "fun4-crec-relativo",
            question: "¿Qué quiere decir «relativo»?",
            steps: [
              { say: "Calculamos f(3).", tex: String.raw`f(3) = 27 - 9 = 18` },
              { say: "Vemos que 18 es más que 2: el máximo no es el punto más alto de toda la gráfica." },
            ],
            result: { say: "Relativo: es el más alto solo de los puntos de su alrededor." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun4-crec-con-tabla",
            question: "¿Y si no tengo la gráfica?",
            steps: [
              { say: "Hacemos una tabla de valores alrededor de los puntos que nos interesan.", tex: String.raw`f(-2) = -2 \quad f(-1) = 2 \quad f(0) = 0 \quad f(1) = -2 \quad f(2) = 2` },
              { say: "Leemos: sube hasta −1, baja hasta 1 y vuelve a subir." },
            ],
            result: { say: "Con una tabla vemos lo mismo, aunque la gráfica lo hace más claro." },
          },
        ],
      },
    ],
  },

  /* 4 · Función periódica de periodo 4, f(1) = 3. */
  {
    id: "e4e-funciones-periodica",
    setId: "e4e-funciones",
    index: 6,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun4-per-que-es",
            question: "¿Qué es una función periódica de periodo 4?",
            steps: [
              { say: "Vemos que su gráfica se repite igual cada 4 unidades de x." },
              { say: "Así que si sumamos o restamos 4 a la x, la y no cambia.", tex: String.raw`f(x + 4) = f(x)` },
            ],
            result: { say: "Periódica de periodo 4: se repite cada 4." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun4-per-tres",
            question: "¿Cómo sé que son tres periodos?",
            steps: [
              { say: "Calculamos la distancia de 1 a 13.", tex: String.raw`13 - 1 = 12` },
              { say: "Dividimos entre el periodo.", tex: String.raw`12 : 4 = 3` },
            ],
            result: { say: "De 1 a 13 hay justo tres saltos de 4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun4-per-negativo",
            question: "¿Se puede ir hacia la izquierda?",
            steps: [
              { say: "Vemos que la gráfica se repite hacia los dos lados, así que restar 4 también vale." },
              { say: "Restamos de 4 en 4 desde 1.", tex: String.raw`1 - 4 = -3 \qquad -3 - 4 = -7` },
            ],
            result: { say: "Sí: dos saltos de 4 hacia la izquierda nos llevan de 1 a −7." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun4-per-mismo-valor",
            question: "¿Por qué los dos valen 3?",
            steps: [
              { say: "Vemos que 13 y −7 caen en el mismo sitio del dibujo que el 1, en otro periodo." },
              { say: "Usamos que la y se repite en ese mismo sitio." },
            ],
            result: { say: "Están a un número entero de periodos del 1: valen lo mismo que f(1)." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun4-per-no-multiplo",
            question: "¿Y si me pidieran f(12)?",
            steps: [
              { say: "Calculamos la distancia desde 1.", tex: String.raw`12 - 1 = 11` },
              { say: "Vemos que 11 no es múltiplo de 4: el 12 no cae en el mismo sitio que el 1." },
              { say: "Nos haría falta conocer otro valor, por ejemplo f(0), porque 12 = 0 + 3 · 4." },
            ],
            result: { say: "Solo sabemos los valores que están a un número entero de periodos de uno conocido." },
          },
        ],
      },
    ],
  },

  /* 5 · Interpretar una gráfica distancia-tiempo de una ciclista. */
  {
    id: "e4e-funciones-ciclista",
    setId: "e4e-funciones",
    index: 7,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fun4-cicl-ejes",
            question: "¿Qué representa cada eje?",
            steps: [
              { say: "Leemos el eje horizontal: el tiempo, en horas." },
              { say: "Leemos el eje vertical: la distancia a casa, en kilómetros." },
            ],
            result: { say: "Cada punto dice a qué distancia de casa está la ciclista en cada momento." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fun4-cicl-velocidad",
            question: "¿Cómo se calcula la velocidad?",
            steps: [
              { say: "Dividimos la distancia recorrida entre el tiempo empleado.", tex: String.raw`v = \frac{20\ \text{km}}{1\ \text{h}} = 20\ \text{km/h}` },
              { say: "Vemos que en la gráfica es la inclinación del tramo." },
            ],
            result: { say: "Velocidad = distancia entre tiempo." },
          },
          {
            id: "fun4-cicl-se-aleja",
            question: "¿Cómo sé que se aleja de casa?",
            steps: [
              { say: "Vemos que la distancia a casa aumenta: la línea sube." },
            ],
            result: { say: "Si la línea sube, cada vez está más lejos de casa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun4-cicl-parada",
            question: "¿Por qué un tramo horizontal significa que está parada?",
            steps: [
              { say: "Vemos que pasa el tiempo pero la distancia sigue siendo 20 km." },
              { say: "Calculamos la velocidad: 0 km en media hora.", tex: String.raw`\frac{0\ \text{km}}{0{,}5\ \text{h}} = 0\ \text{km/h}` },
            ],
            result: { say: "Tramo horizontal: no se mueve." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun4-cicl-vuelta",
            question: "¿Por qué la velocidad de vuelta no es negativa?",
            steps: [
              { say: "Vemos que la línea baja: la distancia a casa disminuye de 20 a 0." },
              { say: "Medimos la rapidez con lo que recorre: 20 km en 1 hora." },
            ],
            result: { say: "La bajada indica que vuelve; la rapidez son 20 km/h." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "fun4-cicl-total",
            question: "¿Cuántos kilómetros ha recorrido en total?",
            steps: [
              { say: "Sumamos la ida y la vuelta.", tex: String.raw`20 + 20 = 40\ \text{km}` },
              { say: "Vemos que la gráfica termina en 0 porque acaba en casa, no porque no haya recorrido nada." },
            ],
            result: { say: "Ha recorrido 40 km en 2,5 horas." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-funciones-cubica-tabla",
    setId: "e4e-funciones",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fun4-cubica-tabla-1a",
            question: "¿Cómo sale (3, 20)?",
            steps: [
              { say: "Sustituimos x = 3: 27 − 9 + 2 = 20." },
            ],
            result: { say: "Cada punto sale de la fórmula." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun4-cubica-tabla-2a",
            question: "¿Por qué no sigue la curva?",
            steps: [
              { say: "Respetamos el dominio que nos dan: de −2 a 3." },
            ],
            result: { say: "Fuera del intervalo no se dibuja." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun4-cubica-tabla-3a",
            question: "¿Y el máximo de x = −1?",
            steps: [
              { say: "Comparamos: 4 es un máximo relativo, pero en x = 3 la función llega más alto, a 20." },
            ],
            result: { say: "El recorrido va de 0 a 20." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-funciones-excursion",
    setId: "e4e-funciones",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fun4-excursion-1a",
            question: "¿Por qué 12 km/h?",
            steps: [
              { say: "Dividimos los 12 km entre la hora que tarda." },
            ],
            result: { say: "Mantiene esa velocidad todo el rato." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun4-excursion-2a",
            question: "¿De dónde sale el 2 de la vuelta?",
            steps: [
              { say: "Dividimos los 24 km de vuelta entre 12 km/h." },
            ],
            result: { say: "Vuelve en 2 horas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun4-excursion-3a",
            question: "¿Qué indican los tramos planos?",
            steps: [
              { say: "Vemos que la distancia a casa no cambia: está parado." },
            ],
            result: { say: "Paradas de media hora y de una hora." },
          },
        ],
      },
    ],
  },
  {
    id: "e4e-funciones-glucemia",
    setId: "e4e-funciones",
    index: 8,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fun4-glucemia-1a",
            question: "¿Por qué una curva suave?",
            steps: [
              { say: "Pensamos que la glucemia cambia poco a poco, sin saltos." },
            ],
            result: { say: "Por eso no la dibujamos con picos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fun4-glucemia-2a",
            question: "¿Por qué el mínimo es a las 4 horas?",
            steps: [
              { say: "Sumamos la hora de subida y las 3 de bajada." },
            ],
            result: { say: "Mínimo en t = 4." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fun4-glucemia-3a",
            question: "¿Qué es la tendencia?",
            steps: [
              { say: "Miramos a qué valor se acerca al pasar el tiempo." },
            ],
            result: { say: "Vuelve a 90 mg/dl." },
          },
        ],
      },
    ],
  },
];
