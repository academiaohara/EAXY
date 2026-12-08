import type { ExerciseDoubts } from "../doubts";

/**
 * 4.º ESO: dudas de alumno de cada ejercicio del cuaderno `e4b-ecuaciones`
 * (`src/components/lesson/notebook/ejercicios/eso4b/EcuacionesEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E4B_ECUACIONES: ExerciseDoubts[] = [
  /* 0 · Ecuación factorizada: x(x − 2)(x + 3) = 0 → 0, 2, −3. */
  {
    id: "e4b-ecuaciones-factorizada",
    setId: "e4b-ecuaciones",
    index: 0,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec4b-fact-sin-multiplicar",
            question: "¿Por qué no multiplicamos los paréntesis?",
            steps: [
              { say: "Si multiplicamos, nos queda una ecuación de tercer grado, mucho más difícil.", tex: String.raw`x^3 + x^2 - 6x = 0` },
              { say: "Aprovechamos que ya está como producto: basta con que un factor sea cero." },
            ],
            result: { say: "Factorizada se resuelve mirando cada factor; multiplicada, habría que volver a factorizar." },
          },
          {
            id: "ec4b-fact-x-factor",
            question: "¿La x sola también cuenta como factor?",
            steps: [
              { say: "Leemos la ecuación como tres cosas multiplicadas: x, (x − 2) y (x + 3)." },
              { say: "Igualamos también la x a cero: x = 0 es una solución." },
            ],
            result: { say: "Sí: la x sola es un factor, y da la solución x = 0." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4b-fact-signo",
            question: "¿Por qué x + 3 da −3 y no 3?",
            steps: [
              { say: "Restamos 3 a los dos lados.", tex: String.raw`x + 3 = 0 \to x = -3` },
              { say: "Lo comprobamos: −3 + 3 = 0." },
            ],
            result: { say: "La solución tiene el signo contrario al número del paréntesis.", tex: String.raw`x = -3` },
          },
          {
            id: "ec4b-fact-cuantas",
            question: "¿Por qué tres soluciones?",
            steps: [
              { say: "Contamos los factores con x: hay tres, y cada uno da una solución." },
              { say: "Vemos que es una ecuación de grado 3, y como mucho tiene 3 soluciones." },
            ],
            result: { say: "Tres factores de primer grado, tres soluciones." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4b-fact-comprobar",
            question: "¿Cómo compruebo x = 2?",
            steps: [{ say: "Sustituimos: el factor del medio se anula.", tex: String.raw`2 \cdot (2 - 2) \cdot (2 + 3) = 2 \cdot 0 \cdot 5 = 0` }],
            result: { say: "Da 0: x = 2 es solución." },
          },
        ],
      },
    ],
  },

  /* 1 · x + 6/x = 5 → x = 3, x = 2. */
  {
    id: "e4b-ecuaciones-denominador-x",
    setId: "e4b-ecuaciones",
    index: 1,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec4b-den-por-x",
            question: "¿Cómo sale x² + 6 = 5x?",
            steps: [
              { say: "Multiplicamos cada término por x.", tex: String.raw`x \cdot x + x \cdot \frac{6}{x} = 5 \cdot x` },
              { say: "Simplificamos: la x de abajo se va con la que multiplica.", tex: String.raw`x^2 + 6 = 5x` },
            ],
            result: { say: "Multiplicamos todo por x para quitar el denominador." },
          },
          {
            id: "ec4b-den-no-cero",
            question: "¿Por qué x no puede valer 0?",
            steps: [
              { say: "Sustituimos x = 0 en 6/x: nos queda dividir entre 0, que no existe." },
              { say: "Por eso, si al final nos saliera 0, lo descartaríamos." },
            ],
            result: { say: "Con x = 0 el término 6/x no tiene sentido." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4b-den-ordenar",
            question: "¿Cómo se pasa a x² − 5x + 6 = 0?",
            steps: [{ say: "Restamos 5x a los dos lados para dejar 0 a la derecha.", tex: String.raw`x^2 - 5x + 6 = 0` }],
            result: { say: "Ordenamos para poder usar la fórmula." },
          },
          {
            id: "ec4b-den-formula",
            question: "¿De dónde sale (5 ± 1)/2?",
            steps: [
              { say: "Calculamos el discriminante con a = 1, b = −5 y c = 6.", tex: String.raw`25 - 24 = 1` },
              { say: "Aplicamos la fórmula: −b = 5 y la raíz de 1 es 1.", tex: String.raw`x = \frac{5 \pm 1}{2}` },
            ],
            result: { say: "Es la fórmula general con esos coeficientes." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4b-den-comprobar",
            question: "¿Cómo compruebo las soluciones?",
            steps: [
              { say: "Sustituimos x = 3.", tex: String.raw`3 + \frac{6}{3} = 3 + 2 = 5` },
              { say: "Sustituimos x = 2.", tex: String.raw`2 + \frac{6}{2} = 2 + 3 = 5` },
            ],
            result: { say: "Las dos dan 5 y ninguna es 0: las dos valen." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4b-den-suma-producto",
            question: "¿Hay alguna forma rápida de verlo?",
            steps: [
              { say: "Buscamos dos números que sumen 5 y multipliquen 6." },
              { say: "Probamos 2 y 3.", tex: String.raw`2 + 3 = 5 \qquad 2 \cdot 3 = 6` },
            ],
            result: { say: "Con a = 1, las soluciones suman −b y multiplican c: aquí 2 y 3." },
          },
        ],
      },
    ],
  },

  /* 2 · Irracional: √(x + 7) = x + 1 → x = 2. */
  {
    id: "e4b-ecuaciones-irracional",
    setId: "e4b-ecuaciones",
    index: 2,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec4b-irr-elevar",
            question: "¿Por qué elevamos al cuadrado?",
            steps: [
              { say: "Queremos quitar la raíz, y el cuadrado deshace la raíz cuadrada.", tex: String.raw`\left(\sqrt{x + 7}\right)^2 = x + 7` },
              { say: "Elevamos los dos lados para que la igualdad se mantenga." },
            ],
            result: { say: "El cuadrado es la operación contraria a la raíz." },
          },
          {
            id: "ec4b-irr-cuadrado-derecha",
            question: "¿Por qué (x + 1)² no es x² + 1?",
            steps: [
              { say: "Multiplicamos (x + 1) por sí mismo.", tex: String.raw`(x + 1)(x + 1) = x^2 + x + x + 1` },
              { say: "Juntamos los dos términos del medio.", tex: String.raw`x^2 + 2x + 1` },
            ],
            result: { say: "Falta el doble producto 2x: (a + b)² = a² + 2ab + b²." },
          },
          {
            id: "ec4b-irr-aislar",
            question: "¿Hay que dejar la raíz sola antes de elevar?",
            steps: [
              { say: "Comprobamos que aquí ya lo está: la raíz va sola en el lado izquierdo." },
              { say: "Si hubiera más términos con ella, primero los pasaríamos al otro lado; si no, la raíz no se nos va." },
            ],
            result: { say: "Sí: primero aislamos la raíz y después elevamos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4b-irr-ordenar",
            question: "¿Cómo sale x² + x − 6 = 0?",
            steps: [
              { say: "Pasamos todo a la derecha, donde está el x².", tex: String.raw`0 = x^2 + 2x + 1 - x - 7` },
              { say: "Reducimos.", tex: String.raw`x^2 + x - 6 = 0` },
            ],
            result: { say: "Juntamos todo en un lado y reducimos." },
          },
          {
            id: "ec4b-irr-factorizar",
            question: "¿Cómo se factoriza en (x − 2)(x + 3)?",
            steps: [
              { say: "Buscamos dos números que multiplicados den −6 y sumados den 1: −2 y 3.", tex: String.raw`(-2) \cdot 3 = -6 \qquad -2 + 3 = 1` },
              { say: "Comprobamos multiplicando.", tex: String.raw`(x - 2)(x + 3) = x^2 + x - 6` },
            ],
            result: { say: "También sale con la fórmula: x = 2 y x = −3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4b-irr-x-2",
            question: "¿Y x = 2, cumple?",
            steps: [
              { say: "Sustituimos en la ecuación original.", tex: String.raw`\sqrt{2 + 7} = \sqrt{9} = 3 \qquad 2 + 1 = 3` },
            ],
            result: { say: "Sí: los dos lados valen 3." },
          },
          {
            id: "ec4b-irr-de-donde-falsa",
            question: "¿De dónde sale la solución falsa?",
            steps: [
              { say: "Vemos que al elevar al cuadrado perdemos el signo: 2² y (−2)² dan lo mismo." },
              { say: "Por eso, al elevar, también recogemos el caso √(x + 7) = −(x + 1), que no es el nuestro." },
              { say: "Con x = −3 nos queda 2 = −2 en la original: falso." },
            ],
            result: { say: "Elevar al cuadrado mezcla un número con su opuesto; siempre hay que comprobar." },
          },
        ],
      },
    ],
  },

  /* 3 · Inecuación de segundo grado: x² − x − 6 < 0 → (−2, 3). */
  {
    id: "e4b-ecuaciones-inecuacion-2",
    setId: "e4b-ecuaciones",
    index: 3,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec4b-in2-por-que-igualar",
            question: "¿Por qué la resolvemos como si fuera una ecuación?",
            steps: [
              { say: "Buscamos los puntos donde la expresión pasa de positiva a negativa: allí vale 0." },
              { say: "Resolvemos la ecuación para encontrar esas fronteras.", tex: String.raw`x = \frac{1 \pm 5}{2} \to x = 3,\ x = -2` },
            ],
            result: { say: "Las raíces son las fronteras entre donde es positiva y donde es negativa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4b-in2-abre-arriba",
            question: "¿Cómo sé que la parábola abre hacia arriba?",
            steps: [
              { say: "Miramos el número que acompaña al x²: es 1, positivo." },
              { say: "Si fuera negativo, nos abriría hacia abajo." },
            ],
            result: { say: "Coeficiente de x² positivo: forma de U." },
          },
          {
            id: "ec4b-in2-sin-dibujo",
            question: "¿Se puede saber sin dibujar?",
            steps: [
              { say: "Probamos un número de cada trozo en la expresión x² − x − 6." },
              { say: "Con x = −3, de la izquierda, nos sale positivo.", tex: String.raw`9 + 3 - 6 = 6` },
              { say: "Con x = 0, del medio, nos sale negativo; y con x = 4, de la derecha, positivo.", tex: String.raw`-6 \qquad 16 - 4 - 6 = 6` },
            ],
            result: { say: "Solo es negativa en el trozo del medio, entre −2 y 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4b-in2-extremos",
            question: "¿Por qué no entran el −2 y el 3?",
            steps: [
              { say: "Sustituimos x = 3: la expresión vale 0.", tex: String.raw`9 - 3 - 6 = 0` },
              { say: "Pedimos menor que 0, y 0 no es menor que 0." },
            ],
            result: { say: "Los extremos dan 0, y la desigualdad es estricta: van con paréntesis." },
          },
          {
            id: "ec4b-in2-mayor",
            question: "¿Y si fuera mayor que 0?",
            steps: [{ say: "Tomamos los trozos donde la parábola está por encima del eje: los de fuera." }],
            result: { say: "Sería x menor que −2 o x mayor que 3." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4b-in2-punto-vs-intervalo",
            question: "¿(−2, 3) no es un punto?",
            steps: [
              { say: "Leemos el contexto: aquí es un intervalo, todos los números entre −2 y 3." },
              { say: "Lo distinguimos porque estamos en una recta, con una sola incógnita, no en el plano." },
            ],
            result: { say: "Es el intervalo de −2 a 3 sin los extremos." },
          },
        ],
      },
    ],
  },

  /* 4 · Sistema de inecuaciones: 2x − 1 > 3, x + 4 ≤ 10 → (2, 6]. */
  {
    id: "e4b-ecuaciones-sistema-ineq",
    setId: "e4b-ecuaciones",
    index: 4,
    course: "4.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ec4b-sin-primera",
            question: "¿Cómo sale x > 2?",
            steps: [
              { say: "Sumamos 1 a los dos lados.", tex: String.raw`2x > 4` },
              { say: "Dividimos entre 2, que es positivo: el signo no cambia.", tex: String.raw`x > 2` },
            ],
            result: { say: "Despejamos como en una ecuación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4b-sin-segunda",
            question: "¿Cómo sale x menor o igual que 6?",
            steps: [{ say: "Restamos 4 a los dos lados.", tex: String.raw`x \leq 10 - 4 = 6` }],
            result: { say: "Nos queda x menor o igual que 6.", tex: String.raw`x \leq 6` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4b-sin-parte-comun",
            question: "¿Por qué la parte común?",
            steps: [
              { say: "Pedimos que se cumplan las dos a la vez: eso es un sistema." },
              { say: "Dibujamos las dos en la misma recta y nos quedamos donde se solapan: mayor que 2 y hasta 6." },
            ],
            result: { say: "La solución son los números que cumplen las dos inecuaciones." },
          },
          {
            id: "ec4b-sin-corchete",
            question: "¿Por qué un paréntesis en el 2 y un corchete en el 6?",
            steps: [
              { say: "Miramos el 2: x > 2 no lo incluye, así que ponemos paréntesis." },
              { say: "Miramos el 6: x menor o igual que 6 sí lo incluye, así que ponemos corchete." },
            ],
            result: { say: "Paréntesis si el extremo no entra; corchete si entra.", tex: String.raw`(2,\ 6]` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4b-sin-sin-solucion",
            question: "¿Puede un sistema de inecuaciones no tener solución?",
            steps: [
              { say: "Imaginamos x > 6 y x menor que 2 a la vez." },
              { say: "No encontramos ningún número que sea las dos cosas: no se solapan." },
            ],
            result: { say: "Sí: si los intervalos no se solapan, no hay solución." },
          },
        ],
      },
    ],
  },

  /* 5 · Recta y circunferencia: x² + y² = 25, x − y = 1 → (4, 3), (−3, −4). */
  {
    id: "e4b-ecuaciones-recta-circ",
    setId: "e4b-ecuaciones",
    index: 5,
    course: "4.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ec4b-rc-circunferencia",
            question: "¿Por qué x² + y² = 25 es una circunferencia?",
            steps: [
              { say: "Usamos Pitágoras: la distancia de (x, y) al origen es la raíz de x² + y².", tex: String.raw`\sqrt{x^2 + y^2} = 5` },
              { say: "Vemos que pedimos los puntos a distancia 5 del origen: una circunferencia de radio 5." },
            ],
            result: { say: "Son los puntos a distancia 5 del centro (0, 0)." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ec4b-rc-despejar",
            question: "¿Por qué despejamos de la lineal?",
            steps: [
              { say: "Despejamos y de x − y = 1, que es fácil.", tex: String.raw`y = x - 1` },
              { say: "De la circunferencia nos saldría una raíz, mucho más incómoda." },
            ],
            result: { say: "Despejamos donde no salen raíces." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ec4b-rc-desarrollo",
            question: "¿Cómo se llega a x² − x − 12 = 0?",
            steps: [
              { say: "Desarrollamos el cuadrado.", tex: String.raw`x^2 + x^2 - 2x + 1 = 25` },
              { say: "Juntamos y pasamos el 25.", tex: String.raw`2x^2 - 2x - 24 = 0` },
              { say: "Dividimos todo entre 2.", tex: String.raw`x^2 - x - 12 = 0` },
            ],
            result: { say: "Desarrollamos, ordenamos y simplificamos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ec4b-rc-soluciones",
            question: "¿Cómo salen 4 y −3?",
            steps: [{ say: "Aplicamos la fórmula.", tex: String.raw`x = \frac{1 \pm \sqrt{1 + 48}}{2} = \frac{1 \pm 7}{2}` }],
            result: { say: "Salen x = 4 y x = −3." },
          },
          {
            id: "ec4b-rc-y",
            question: "¿Dónde calculo la y?",
            steps: [
              { say: "Usamos y = x − 1.", tex: String.raw`4 - 1 = 3 \qquad -3 - 1 = -4` },
              { say: "Si usáramos la circunferencia, nos saldrían dos y para cada x, y una de ellas sería falsa." },
            ],
            result: { say: "En la ecuación de la recta: así cada x tiene su única y." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "ec4b-rc-comprobar",
            question: "¿Cómo compruebo (−3, −4)?",
            steps: [
              { say: "Sustituimos en la circunferencia.", tex: String.raw`9 + 16 = 25` },
              { say: "Sustituimos en la recta.", tex: String.raw`-3 - (-4) = 1` },
            ],
            result: { say: "Cumple las dos: es un punto de corte." },
          },
        ],
      },
    ],
  },
];
