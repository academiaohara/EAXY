import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-algebra`
 * (`src/components/lesson/notebook/ejercicios/eso2/AlgebraEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_ALGEBRA: ExerciseDoubts[] = [
  /* 0 · «El triple de un número menos su mitad» → 3x − x/2. */
  {
    id: "e2e-algebra-lenguaje",
    setId: "e2e-algebra",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-len-x",
            question: "¿Por qué llamamos x al número?",
            steps: [{ say: "No sabemos cuál es, así que usamos una letra para nombrarlo." }],
            result: { say: "La x representa un número cualquiera." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-len-mitad",
            question: "¿Por qué la mitad se escribe x/2?",
            steps: [
              { say: "Calculamos la mitad dividiendo entre 2.", tex: String.raw`\frac{x}{2} = x : 2` },
              { say: "Lo comprobamos con 10: la mitad es 5, y 10/2 = 5." },
            ],
            result: { say: "La mitad es dividir entre 2." },
          },
          {
            id: "alg2-len-triple",
            question: "¿Y por qué el triple es 3x?",
            steps: [{ say: "Multiplicamos por 3: tres veces el número.", tex: String.raw`3x = x + x + x` }],
            result: { say: "Triple es por 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-len-orden-resta",
            question: "¿Importa el orden de la resta?",
            steps: [
              { say: "Leemos la frase: «el triple menos la mitad». Lo primero es el triple." },
              { say: "Probamos con x = 10 las dos órdenes.", tex: String.raw`30 - 5 = 25 \qquad 5 - 30 = -25` },
            ],
            result: { say: "Sí: en una resta el orden cambia el resultado." },
          },
          {
            id: "alg2-len-simplificar",
            question: "¿Se puede simplificar más?",
            steps: [
              { say: "Escribimos 3x en medios.", tex: String.raw`3x = \frac{6x}{2}` },
              { say: "Restamos.", tex: String.raw`\frac{6x}{2} - \frac{x}{2} = \frac{5x}{2}` },
            ],
            result: { say: "Sí: queda 5x/2, aunque el ejercicio solo pide escribirla." },
          },
        ],
      },
    ],
  },

  /* 1 · 5x² − 2x² + x² = 4x². */
  {
    id: "e2e-algebra-semejantes",
    setId: "e2e-algebra",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-sem-que-es",
            question: "¿Qué quiere decir semejantes?",
            steps: [
              { say: "Miramos la parte de las letras: la misma letra con el mismo exponente." },
              { say: "Comparamos: 5x² y 3x son distintos, porque una lleva x² y la otra x." },
            ],
            result: { say: "Semejantes son los que tienen la misma parte literal." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-sem-uno",
            question: "¿Por qué el último x² cuenta como 1?",
            steps: [{ say: "Leemos x² como 1 · x²: el 1 no se escribe.", tex: String.raw`x^2 = 1x^2` }],
            result: { say: "Si no hay número delante, es un 1." },
          },
          {
            id: "alg2-sem-exponente",
            question: "¿Por qué el exponente no cambia?",
            steps: [
              { say: "Lo pensamos como objetos: 5 cuadrados menos 2 cuadrados más 1 cuadrado." },
              { say: "Contamos cuadrados, no los cambiamos: siguen siendo x²." },
            ],
            result: { say: "Al sumar semejantes solo operamos los coeficientes." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-sem-4",
            question: "¿De dónde sale el 4?",
            steps: [{ say: "Operamos los coeficientes.", tex: String.raw`5 - 2 + 1 = 4` }],
            result: { say: "Cuatro cuadrados de lado x.", tex: String.raw`4x^2` },
          },
        ],
      },
    ],
  },

  /* 2 · P + Q = 4x² + 2x − 2. */
  {
    id: "e2e-algebra-sumar",
    setId: "e2e-algebra",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-sum-parentesis",
            question: "¿Se pueden quitar los paréntesis?",
            steps: [
              { say: "Miramos el signo de delante: es un más." },
              { say: "Con un más delante quitamos los paréntesis sin cambiar ningún signo." },
            ],
            result: { say: "Sí: al sumar, los signos se quedan igual." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-sum-mismo-grado",
            question: "¿Qué es «del mismo grado»?",
            steps: [{ say: "Agrupamos los términos con la misma potencia de x: x² con x², x con x, y números con números." }],
            result: { say: "Solo juntamos términos semejantes." },
          },
          {
            id: "alg2-sum-2x",
            question: "¿Por qué −2x + 4x da 2x?",
            steps: [{ say: "Sumamos los coeficientes: debemos 2 y tenemos 4, nos quedan 2.", tex: String.raw`-2 + 4 = 2` }],
            result: { say: "Queda +2x." },
          },
          {
            id: "alg2-sum-menos-2",
            question: "¿Por qué 5 − 7 da −2?",
            steps: [{ say: "Restamos: a 5 le quitamos 7 y nos pasamos 2 del cero.", tex: String.raw`5 - 7 = -2` }],
            result: { say: "Da negativo porque quitamos más de lo que hay." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-sum-ordenar",
            question: "¿Por qué hay que ordenarlo?",
            steps: [{ say: "Lo ordenamos de mayor a menor grado por costumbre: así se lee y se compara más fácil." }],
            result: { say: "No cambia el valor; es para escribirlo claro." },
          },
        ],
      },
    ],
  },

  /* 3 · (x + 3)(x + 2) = x² + 5x + 6. */
  {
    id: "e2e-algebra-multiplicar",
    setId: "e2e-algebra",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-mul-todos",
            question: "¿Por qué cuatro multiplicaciones?",
            steps: [
              { say: "Multiplicamos cada término del primero por cada uno del segundo." },
              { say: "Tenemos 2 términos por 2 términos: 4 productos.", tex: String.raw`2 \cdot 2 = 4` },
            ],
            result: { say: "Todo por todo: ninguno se queda sin multiplicar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-mul-rectangulo",
            question: "¿Qué tiene que ver con un rectángulo?",
            steps: [
              { say: "Dibujamos un rectángulo de lados x + 3 y x + 2: su área es el producto." },
              { say: "Lo partimos en cuatro piezas: x · x, x · 2, 3 · x y 3 · 2." },
            ],
            result: { say: "Cada producto es el área de una pieza." },
          },
          {
            id: "alg2-mul-x-por-x",
            question: "¿Por qué x · x es x²?",
            steps: [{ say: "Multiplicamos un número por sí mismo: eso es elevar al cuadrado.", tex: String.raw`x \cdot x = x^2` }],
            result: { say: "Es un cuadrado de lado x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-mul-5x",
            question: "¿Por qué 2x + 3x da 5x?",
            steps: [{ say: "Juntamos los términos semejantes.", tex: String.raw`2x + 3x = 5x` }],
            result: { say: "Son dos tiras de la misma forma: 2 más 3 son 5." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "alg2-mul-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Damos el valor x = 1 al producto.", tex: String.raw`(1 + 3)(1 + 2) = 4 \cdot 3 = 12` },
              { say: "Lo damos al resultado.", tex: String.raw`1 + 5 + 6 = 12` },
            ],
            result: { say: "Coinciden: está bien." },
          },
        ],
      },
    ],
  },

  /* 4 · P(−2) con P = 2x² − 3x + 1 → 15. */
  {
    id: "e2e-algebra-valor",
    setId: "e2e-algebra",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-val-parentesis",
            question: "¿Por qué hay que poner el −2 entre paréntesis?",
            steps: [
              { say: "Queremos elevar al cuadrado el −2 entero, con su signo.", tex: String.raw`(-2)^2 = 4` },
              { say: "Sin paréntesis solo elevamos el 2.", tex: String.raw`-2^2 = -4` },
            ],
            result: { say: "El paréntesis hace que el signo también cuente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-val-4",
            question: "¿Por qué (−2)² da 4 y no −4?",
            steps: [{ say: "Multiplicamos −2 por −2: menos por menos, más.", tex: String.raw`(-2) \cdot (-2) = 4` }],
            result: { say: "Un cuadrado no es negativo." },
          },
          {
            id: "alg2-val-6",
            question: "¿Por qué −3 · (−2) da +6?",
            steps: [{ say: "Aplicamos la regla de los signos: menos por menos, más.", tex: String.raw`-3 \cdot (-2) = 6` }],
            result: { say: "Da +6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-val-suma",
            question: "¿De dónde sale el 8?",
            steps: [{ say: "Multiplicamos el 2 por el 4.", tex: String.raw`2 \cdot 4 = 8` }],
            result: { say: "8 + 6 + 1 = 15." },
          },
        ],
      },
    ],
  },

  /* 5 · 6x³ − 9x² + 3x = 3x(2x² − 3x + 1). */
  {
    id: "e2e-algebra-factor",
    setId: "e2e-algebra",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg2-fac-mcd",
            question: "¿Por qué el m.c.d. es 3?",
            steps: [
              { say: "Buscamos el mayor número que divide a 6, a 9 y a 3." },
              { say: "Probamos: 3 divide a los tres, y no hay ninguno mayor.", tex: String.raw`6 = 3 \cdot 2 \qquad 9 = 3 \cdot 3 \qquad 3 = 3 \cdot 1` },
            ],
            result: { say: "El m.c.d. es 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg2-fac-menor",
            question: "¿Por qué la x con el menor exponente?",
            steps: [
              { say: "Buscamos lo que está en todos los términos: el último solo tiene una x." },
              { say: "No podemos sacar x², porque 3x no la tiene." },
            ],
            result: { say: "Sacamos lo que se repite en todos: una x." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg2-fac-dividir",
            question: "¿Cómo sale 2x²?",
            steps: [
              { say: "Dividimos los números: 6 entre 3.", tex: String.raw`6 : 3 = 2` },
              { say: "Dividimos las x: restamos exponentes.", tex: String.raw`x^3 : x = x^2` },
            ],
            result: { say: "6x³ entre 3x es 2x²." },
          },
          {
            id: "alg2-fac-uno",
            question: "¿Por qué 3x : 3x da 1 y no 0?",
            steps: [{ say: "Dividimos algo entre sí mismo: siempre da 1.", tex: String.raw`\frac{3x}{3x} = 1` }],
            result: { say: "Da 1, y ese 1 hay que escribirlo." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "alg2-fac-comprobar",
            question: "¿Cómo se comprueba multiplicando?",
            steps: [
              { say: "Multiplicamos 3x por cada término del paréntesis.", tex: String.raw`3x \cdot 2x^2 = 6x^3 \qquad 3x \cdot (-3x) = -9x^2 \qquad 3x \cdot 1 = 3x` },
            ],
            result: { say: "Vuelve a salir la expresión de partida." },
          },
        ],
      },
    ],
  },
];
