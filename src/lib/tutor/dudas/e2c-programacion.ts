import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º de Bachillerato CCSS: dudas de alumno de cada ejercicio del cuaderno `e2c-programacion`
 * (`src/components/lesson/notebook/ejercicios/ccss2/ProgramacionEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2C_PROGRAMACION: ExerciseDoubts[] = [
  /* 0 · Semiplano 2x + y ≤ 6. */
  {
    id: "e2c-programacion-semiplano",
    setId: "e2c-programacion",
    index: 0,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prog2c-semi-que-es",
            question: "¿Por qué la solución es una región y no una recta?",
            steps: [
              { say: "Vemos que la igualdad 2x + y = 6 la cumplen solo los puntos de una recta." },
              { say: "Vemos que la desigualdad la cumplen también todos los puntos de un lado de la recta: un semiplano entero." },
            ],
            result: { say: "Una inecuación con dos incógnitas tiene como solución un semiplano." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prog2c-semi-puntos",
            question: "¿Cómo salen (0, 6) y (3, 0)?",
            steps: [
              { say: "Hacemos x = 0 en la recta.", tex: String.raw`2 \cdot 0 + y = 6 \to y = 6` },
              { say: "Hacemos y = 0.", tex: String.raw`2x + 0 = 6 \to x = 3` },
            ],
            result: { say: "Son los cortes con los ejes, los puntos más fáciles de calcular." },
          },
          {
            id: "prog2c-semi-frontera",
            question: "¿Por qué se dibuja la recta si es una desigualdad?",
            steps: [
              { say: "Usamos la recta como frontera: separa los puntos que cumplen de los que no." },
              { say: "Primero la dibujamos y después decidimos con qué lado nos quedamos." },
            ],
            result: { say: "La recta es el borde de la región solución." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prog2c-semi-origen",
            question: "¿Por qué probamos con el origen?",
            steps: [
              { say: "Elegimos un punto que no esté en la recta y con el que las cuentas sean fáciles." },
              { say: "Sustituimos (0, 0).", tex: String.raw`2 \cdot 0 + 0 = 0 \leq 6` },
              { say: "Como cumple, nos quedamos con todo su lado." },
            ],
            result: { say: "Un punto de prueba nos dice qué lado es el bueno." },
          },
          {
            id: "prog2c-semi-origen-en-recta",
            question: "¿Y si la recta pasara por el origen?",
            steps: [
              { say: "No nos serviría: estaría en la frontera y no diría nada de ningún lado." },
              { say: "Probaríamos otro punto, como (1, 0) o (0, 1)." },
            ],
            result: { say: "Si el origen está en la recta, usamos otro punto de prueba." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prog2c-semi-incluida",
            question: "¿Por qué la recta está incluida?",
            steps: [
              { say: "Leemos el signo: «menor o igual»." },
              { say: "Comprobamos que los puntos de la recta dan justo 6, y 6 cumple «menor o igual que 6»." },
            ],
            result: { say: "Con «menor o igual» la recta entra; con «menor» estricto, no (se dibujaría discontinua)." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prog2c-semi-comprobar",
            question: "¿Cómo compruebo que he cogido el lado bueno?",
            steps: [
              { say: "Probamos un punto del otro lado, por ejemplo (4, 4).", tex: String.raw`2 \cdot 4 + 4 = 12` },
              { say: "Vemos que 12 no es menor o igual que 6: ese lado no cumple." },
            ],
            result: { say: "Los puntos del otro lado no cumplen: la región está bien elegida." },
          },
        ],
      },
    ],
  },

  /* 1 · Región factible: x + y ≤ 5, x ≤ 3, x, y ≥ 0 → (0, 0), (3, 0), (3, 2), (0, 5). */
  {
    id: "e2c-programacion-region",
    setId: "e2c-programacion",
    index: 1,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prog2c-reg-no-negativas",
            question: "¿Para qué sirven x mayor o igual que 0 e y mayor o igual que 0?",
            steps: [
              { say: "Nos quedamos solo con el primer cuadrante, donde las dos coordenadas son positivas o cero." },
              { say: "En los problemas reales x e y cuentan cosas: no podemos fabricar −3 mesas." },
            ],
            result: { say: "Limitan la región al primer cuadrante." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prog2c-reg-parte-comun",
            question: "¿Por qué la parte común?",
            steps: [
              { say: "Pedimos que se cumplan todas las restricciones a la vez." },
              { say: "Superponemos los semiplanos y nos quedamos con lo que está en todos." },
            ],
            result: { say: "La región factible son los puntos que cumplen todas las condiciones." },
          },
          {
            id: "prog2c-reg-x-3",
            question: "¿Cómo se dibuja x menor o igual que 3?",
            steps: [
              { say: "Dibujamos la recta x = 3: es vertical, pasa por (3, 0)." },
              { say: "Nos quedamos con su izquierda, donde x vale menos de 3." },
            ],
            result: { say: "Es la franja a la izquierda de la recta vertical x = 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prog2c-reg-corte",
            question: "¿Cómo sale (3, 2)?",
            steps: [
              { say: "Resolvemos el sistema de las dos rectas que se cortan ahí.", tex: String.raw`x = 3 \qquad x + y = 5` },
              { say: "Sustituimos x = 3 en la segunda.", tex: String.raw`3 + y = 5 \to y = 2` },
            ],
            result: { say: "Cada vértice es el corte de dos rectas frontera." },
          },
          {
            id: "prog2c-reg-que-rectas",
            question: "¿Cómo sé qué rectas cortar?",
            steps: [
              { say: "Miramos el dibujo: vemos qué dos bordes se juntan en cada esquina." },
              { say: "No nos valen todos los cortes: x = 3 corta a y = 0 en (3, 0), que sí está, pero x + y = 5 corta a y = 0 en (5, 0), que queda fuera." },
            ],
            result: { say: "Solo son vértices los cortes que están en la región." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prog2c-reg-cuatro",
            question: "¿De dónde salen los otros tres vértices?",
            steps: [
              { say: "Cortamos los ejes entre sí: el origen, (0, 0)." },
              { say: "Cortamos x = 3 con el eje x: (3, 0)." },
              { say: "Cortamos x + y = 5 con el eje y: (0, 5)." },
            ],
            result: { say: "Recorremos el borde y anotamos cada esquina." },
          },
          {
            id: "prog2c-reg-comprobar",
            question: "¿Cómo compruebo que un vértice es bueno?",
            steps: [
              { say: "Sustituimos (3, 2) en todas las restricciones.", tex: String.raw`3 + 2 = 5 \leq 5 \qquad 3 \leq 3` },
              { say: "Vemos que cumple todas, y dos con igualdad: está en la esquina." },
            ],
            result: { say: "Un vértice cumple todas las restricciones y está sobre dos fronteras." },
          },
        ],
      },
    ],
  },

  /* 2 · Maximizar F = 2x + 3y en la región x + y ≤ 5, x ≤ 3 → 15 en (0, 5). */
  {
    id: "e2c-programacion-vertices",
    setId: "e2c-programacion",
    index: 3,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prog2c-ver-funcion-objetivo",
            question: "¿Qué es F(x, y)?",
            steps: [
              { say: "La llamamos función objetivo: es lo que queremos hacer lo más grande posible." },
              { say: "A cada punto de la región le asignamos un valor; buscamos el punto con el valor mayor." },
            ],
            result: { say: "F es la cantidad que queremos maximizar." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prog2c-ver-por-que-vertice",
            question: "¿Por qué el máximo está en un vértice?",
            steps: [
              { say: "Pensamos en F como una pendiente: al movernos en una dirección, F sube siempre al mismo ritmo." },
              { say: "Nos movemos dentro de la región en la dirección en que F crece hasta chocar con el borde." },
              { say: "Seguimos por el borde mientras F crezca, hasta llegar a una esquina." },
            ],
            result: { say: "Una función lineal no tiene «cumbres» en el interior: su máximo está en el borde, en un vértice." },
          },
          {
            id: "prog2c-ver-acotada",
            question: "¿Qué significa región acotada?",
            steps: [{ say: "Decimos acotada si la podemos encerrar en un círculo: no se va al infinito por ningún lado." }],
            result: { say: "Si está acotada, seguro que hay máximo y mínimo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prog2c-ver-cuentas",
            question: "¿Cómo salen 6, 12 y 15?",
            steps: [
              { say: "Sustituimos (3, 0).", tex: String.raw`2 \cdot 3 + 3 \cdot 0 = 6` },
              { say: "Sustituimos (3, 2).", tex: String.raw`2 \cdot 3 + 3 \cdot 2 = 12` },
              { say: "Sustituimos (0, 5).", tex: String.raw`2 \cdot 0 + 3 \cdot 5 = 15` },
            ],
            result: { say: "Evaluamos F en cada vértice." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prog2c-ver-empate",
            question: "¿Y si dos vértices dieran el mismo máximo?",
            steps: [
              { say: "Vemos que entonces todo el lado que los une da ese valor." },
              { say: "Diríamos que hay infinitas soluciones: todos los puntos de ese segmento." },
            ],
            result: { say: "Con empate en dos vértices consecutivos, el máximo se alcanza en todo el lado." },
          },
          {
            id: "prog2c-ver-minimo",
            question: "¿Y el mínimo?",
            steps: [{ say: "Elegimos el menor de los valores: F = 0 en (0, 0)." }],
            result: { say: "La misma tabla da el mínimo: 0 en el origen." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prog2c-ver-intuicion",
            question: "¿Por qué gana (0, 5) y no (3, 2), que tiene x e y?",
            steps: [
              { say: "Comparamos coeficientes: cada unidad de y vale 3 y cada unidad de x vale 2." },
              { say: "Con x + y como mucho 5, nos conviene gastarlo todo en y, que da más." },
            ],
            result: { say: "Gana el vértice que más aprovecha la variable que más vale." },
          },
        ],
      },
    ],
  },

  /* 3 · Rectas de nivel 2x + 3y = k → máximo 15 en (0, 5). */
  {
    id: "e2c-programacion-nivel",
    setId: "e2c-programacion",
    index: 4,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "prog2c-niv-que-son",
            question: "¿Qué es una recta de nivel?",
            steps: [
              { say: "Fijamos un valor de F, por ejemplo 6, y dibujamos los puntos donde F vale eso.", tex: String.raw`2x + 3y = 6` },
              { say: "Nos sale una recta; para cada k, otra recta paralela." },
            ],
            result: { say: "Es la recta de puntos en los que F toma el mismo valor k." },
          },
          {
            id: "prog2c-niv-paralelas",
            question: "¿Por qué son paralelas?",
            steps: [
              { say: "Despejamos y.", tex: String.raw`y = \frac{k - 2x}{3} = \frac{k}{3} - \frac{2}{3}\,x` },
              { say: "Vemos que la pendiente es siempre −2/3; solo cambia la altura, k/3." },
            ],
            result: { say: "Misma pendiente para todo k: son paralelas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prog2c-niv-ultimo",
            question: "¿Por qué el último punto que toca es el máximo?",
            steps: [
              { say: "Subimos la recta y k aumenta." },
              { say: "Mientras la recta toque la región, tenemos puntos con ese valor de F." },
              { say: "Nos quedamos con el último k que aún toca la región: es el mayor posible." },
            ],
            result: { say: "Más allá ya no hay puntos de la región: ese es el máximo." },
          },
          {
            id: "prog2c-niv-direccion",
            question: "¿Cómo sé hacia dónde crece k?",
            steps: [
              { say: "Comparamos dos rectas: k = 0 pasa por el origen y k = 6 pasa por (3, 0) y (0, 2)." },
              { say: "Vemos que al alejarnos del origen hacia arriba y a la derecha k aumenta." },
            ],
            result: { say: "Con coeficientes positivos, k crece al alejarnos del origen." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prog2c-niv-comprobar",
            question: "¿Por qué la última pasa por (0, 5) y no por (3, 2)?",
            steps: [
              { say: "Calculamos F en los dos.", tex: String.raw`F(0,\ 5) = 15 \qquad F(3,\ 2) = 12` },
              { say: "Vemos que la recta de k = 12 aún tiene puntos de la región por encima; la de 15, ya no." },
            ],
            result: { say: "La recta de nivel 15 es la última: toca solo en (0, 5)." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prog2c-niv-para-que",
            question: "¿Para qué sirve este método si ya teníamos el resultado?",
            steps: [
              { say: "Lo usamos para ver el porqué en el dibujo, no solo la tabla de valores." },
              { say: "Además, nos avisa si la región no está acotada y la recta puede subir sin fin." },
            ],
            result: { say: "Confirma el resultado y explica por qué la solución está en un vértice." },
          },
        ],
      },
    ],
  },

  /* 4 · Mesas y sillas: max 30x + 20y con 2x + y ≤ 10, x + y ≤ 7 → (3, 4), 170 €. */
  {
    id: "e2c-programacion-mesas",
    setId: "e2c-programacion",
    index: 7,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "prog2c-mes-beneficio",
            question: "¿De dónde sale 30x + 20y?",
            steps: [
              { say: "Multiplicamos lo que deja cada mesa por el número de mesas.", tex: String.raw`30 \cdot x` },
              { say: "Hacemos lo mismo con las sillas y sumamos.", tex: String.raw`30x + 20y` },
            ],
            result: { say: "Es el beneficio total: lo que queremos maximizar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prog2c-mes-restricciones",
            question: "¿Cómo se escriben las restricciones?",
            steps: [
              { say: "Contamos las horas de carpintería: 2 por mesa y 1 por silla, y hay 10.", tex: String.raw`2x + y \leq 10` },
              { say: "Contamos las de pintura: 1 por mesa y 1 por silla, y hay 7.", tex: String.raw`x + y \leq 7` },
            ],
            result: { say: "Cada recurso limitado da una restricción: lo que gastamos no supera lo que hay." },
          },
          {
            id: "prog2c-mes-menor-igual",
            question: "¿Por qué menor o igual y no igual?",
            steps: [
              { say: "No estamos obligados a gastar todas las horas: puede sobrar alguna." },
              { say: "Lo único que no podemos es pasarnos." },
            ],
            result: { say: "«Hay 10 horas» significa «como mucho 10»." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prog2c-mes-3-4",
            question: "¿Cómo sale (3, 4)?",
            steps: [
              { say: "Restamos las dos rectas frontera.", tex: String.raw`(2x + y) - (x + y) = 10 - 7 \to x = 3` },
              { say: "Sustituimos en la segunda.", tex: String.raw`3 + y = 7 \to y = 4` },
            ],
            result: { say: "Es el corte de las dos restricciones de horas." },
          },
          {
            id: "prog2c-mes-5-0",
            question: "¿Por qué (5, 0) y no (7, 0)?",
            steps: [
              { say: "Calculamos dónde corta cada recta al eje x: la primera en 5, la segunda en 7." },
              { say: "Comprobamos (7, 0) en la primera: 14 horas de carpintería, y solo hay 10." },
            ],
            result: { say: "(7, 0) se pasa de carpintería; manda la restricción más estricta: (5, 0)." },
          },
          {
            id: "prog2c-mes-0-7",
            question: "¿Y por qué (0, 7) y no (0, 10)?",
            steps: [
              { say: "Comprobamos (0, 10) en la segunda: 10 horas de pintura, y solo hay 7." },
              { say: "En el eje y nos limita la de pintura: (0, 7)." },
            ],
            result: { say: "En cada eje vale el corte más cercano al origen." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "prog2c-mes-valores",
            question: "¿Cómo salen 150, 170 y 140?",
            steps: [
              { say: "Sustituimos cada vértice.", tex: String.raw`30 \cdot 5 = 150 \qquad 30 \cdot 3 + 20 \cdot 4 = 170 \qquad 20 \cdot 7 = 140` },
            ],
            result: { say: "El mayor es 170, en (3, 4)." },
          },
          {
            id: "prog2c-mes-horas-sobran",
            question: "¿Sobran horas con 3 mesas y 4 sillas?",
            steps: [
              { say: "Calculamos carpintería.", tex: String.raw`2 \cdot 3 + 4 = 10` },
              { say: "Calculamos pintura.", tex: String.raw`3 + 4 = 7` },
            ],
            result: { say: "No sobra nada: se usan todas las horas de los dos talleres." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prog2c-mes-enteros",
            question: "¿Y si el vértice saliera con decimales?",
            steps: [
              { say: "Vemos que no se pueden fabricar 2,5 mesas." },
              { say: "Probaríamos los puntos con coordenadas enteras de la región más cercanos al vértice." },
            ],
            result: { say: "Aquí no pasa: (3, 4) ya es entero." },
          },
        ],
      },
    ],
  },

  /* 5 · Dieta: min 3x + 2y con x + y ≥ 4, x + 3y ≥ 6 → 8 en (0, 4). */
  {
    id: "e2c-programacion-dieta",
    setId: "e2c-programacion",
    index: 8,
    course: "2.º de Bachillerato CCSS",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "prog2c-die-no-acotada",
            question: "¿Por qué la región no está acotada?",
            steps: [
              { say: "Leemos las restricciones: piden «mayor o igual», nos quedamos por encima de las rectas." },
              { say: "Nada nos impide aumentar x o y tanto como queramos: la región se abre hacia arriba y a la derecha." },
            ],
            result: { say: "Con solo cotas inferiores, la región no tiene techo." },
          },
          {
            id: "prog2c-die-hay-minimo",
            question: "¿Entonces puede no haber solución?",
            steps: [
              { say: "Comprobamos que el máximo no existe: C crece sin parar al alejarnos." },
              { say: "Vemos que el mínimo sí existe, porque C crece al alejarnos y la región tiene un borde por abajo." },
            ],
            result: { say: "Aquí sí hay mínimo; lo que no hay es máximo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prog2c-die-3-1",
            question: "¿Cómo sale (3, 1)?",
            steps: [
              { say: "Restamos las dos rectas.", tex: String.raw`(x + 3y) - (x + y) = 6 - 4 \to 2y = 2 \to y = 1` },
              { say: "Sustituimos.", tex: String.raw`x = 4 - 1 = 3` },
            ],
            result: { say: "Es el corte de las dos restricciones." },
          },
          {
            id: "prog2c-die-otros",
            question: "¿Por qué (0, 4) y (6, 0)?",
            steps: [
              { say: "En el eje y tomamos el corte más alto: x + y = 4 da (0, 4) y x + 3y = 6 da (0, 2), que no cumple x + y mayor o igual que 4." },
              { say: "En el eje x tomamos el más lejano: x + 3y = 6 da (6, 0); (4, 0) no cumple la segunda.", tex: String.raw`4 + 3 \cdot 0 = 4` },
            ],
            result: { say: "Con «mayor o igual», en cada eje manda el corte más alejado del origen." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prog2c-die-valores",
            question: "¿Cómo salen 8, 11 y 18?",
            steps: [
              { say: "Sustituimos cada vértice en C = 3x + 2y.", tex: String.raw`2 \cdot 4 = 8 \qquad 3 \cdot 3 + 2 \cdot 1 = 11 \qquad 3 \cdot 6 = 18` },
            ],
            result: { say: "El menor es 8, en (0, 4)." },
          },
          {
            id: "prog2c-die-crece",
            question: "¿Por qué el mínimo está en un vértice si la región es infinita?",
            steps: [
              { say: "Bajamos la recta de nivel 3x + 2y = k hacia el origen, donde k es menor." },
              { say: "Vemos que la última posición en que toca la región es un vértice: (0, 4)." },
            ],
            result: { say: "Con coeficientes positivos, el mínimo está en el borde de abajo, en un vértice." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prog2c-die-comprobar",
            question: "¿Cómo compruebo que (0, 4) cumple todo?",
            steps: [
              { say: "Sustituimos en las restricciones.", tex: String.raw`0 + 4 = 4 \geq 4 \qquad 0 + 3 \cdot 4 = 12 \geq 6` },
            ],
            result: { say: "Cumple las dos: es un punto válido con coste 8." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-programacion-punto-region",
    setId: "e2c-programacion",
    index: 2,
    course: "2.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "plc2-punto-region-1a",
            question: "¿Tienen que cumplirse todas?",
            steps: [
              { say: "Recordamos que la región es la parte común de todos los semiplanos." },
            ],
            result: { say: "Todas a la vez." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "plc2-punto-region-2a",
            question: "¿Basta con que falle una?",
            steps: [
              { say: "Comprobamos que si falla una, el punto queda fuera de ese semiplano." },
            ],
            result: { say: "(1, 4) está fuera." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-programacion-produccion",
    setId: "e2c-programacion",
    index: 5,
    course: "2.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "plc2-produccion-1a",
            question: "¿Qué son x e y?",
            steps: [
              { say: "Llamamos x a las piezas A e y a las B." },
            ],
            result: { say: "Las restricciones son las horas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "plc2-produccion-2a",
            question: "¿Cómo salen (30, 20)?",
            steps: [
              { say: "Despejamos y = 80 − 2x y sustituimos: x + 160 − 4x = 70." },
            ],
            result: { say: "x = 30, y = 20." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "plc2-produccion-3a",
            question: "¿Por qué en los vértices?",
            steps: [
              { say: "Usamos el teorema fundamental: si hay óptimo, está en un vértice de la región." },
            ],
            result: { say: "2 200 € en (30, 20)." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-programacion-infinitas",
    setId: "e2c-programacion",
    index: 6,
    course: "2.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "plc2-infinitas-1a",
            question: "¿Cómo sale (3, 2)?",
            steps: [
              { say: "Cortamos x = 3 con x + y = 5." },
            ],
            result: { say: "y = 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "plc2-infinitas-2a",
            question: "¿Por qué empata?",
            steps: [
              { say: "Comparamos: z = 2(x + y), y en ese lado x + y vale siempre 5." },
            ],
            result: { say: "La recta de nivel es paralela al lado." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "plc2-infinitas-3a",
            question: "¿Cuántas soluciones hay?",
            steps: [
              { say: "Contamos los puntos del segmento: infinitos." },
            ],
            result: { say: "Solución múltiple." },
          },
        ],
      },
    ],
  },
  {
    id: "e2c-programacion-transporte",
    setId: "e2c-programacion",
    index: 9,
    course: "2.º de Bachillerato (CCSS)",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "plc2-transporte-1a",
            question: "¿Por qué 20 + x?",
            steps: [
              { say: "Restamos lo que A ya lleva a la tienda 2: 60 − (40 − x)." },
            ],
            result: { say: "Todo depende de x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "plc2-transporte-2a",
            question: "¿Cómo sale 360 − 4x?",
            steps: [
              { say: "Sumamos los números: 200 + 120 + 40, y las x: 3 − 5 − 4 + 2 = −4." },
            ],
            result: { say: "360 − 4x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "plc2-transporte-3a",
            question: "¿Por qué hasta 30?",
            steps: [
              { say: "Comprobamos que B → 1 es 30 − x, que no puede ser negativo." },
            ],
            result: { say: "x entre 0 y 30." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "plc2-transporte-4a",
            question: "¿Tiene sentido?",
            steps: [
              { say: "Vemos que B → 2 es la ruta más barata: conviene usarla al máximo." },
            ],
            result: { say: "240 €." },
          },
        ],
      },
    ],
  },
];
